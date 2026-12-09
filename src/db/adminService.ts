import crypto from 'crypto';
import { desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import { accessLogs, adminSettings, clinics, users } from './schema.ts';

const ADMIN_TOKEN_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const ADMIN_TOKEN_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours

function getEnvPasscode(): string {
  return (process.env.ADMIN_ACCESS_PASSCODE || '').trim();
}

function hashPasscodeScrypt(passcode: string, saltHex: string): string {
  return crypto.scryptSync(passcode, saltHex, 64).toString('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function issueAdminToken(uid: string): string {
  const payload = Buffer.from(
    JSON.stringify({ uid, exp: Date.now() + ADMIN_TOKEN_TTL_MS }),
    'utf8',
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', ADMIN_TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string, expectedUid: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return false;
    const [payload, sig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', ADMIN_TOKEN_SECRET)
      .update(payload)
      .digest('base64url');

    const sigBuf = Buffer.from(sig, 'utf8');
    const expSigBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expSigBuf.length) return false;
    if (!crypto.timingSafeEqual(sigBuf, expSigBuf)) return false;

    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as { uid?: string; exp?: number };
    if (!decoded.uid || !decoded.exp) return false;
    if (decoded.uid !== expectedUid) return false;
    return decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export async function getTrialPolicy() {
  try {
    const rows = await db.select().from(adminSettings).limit(1);
    if (rows.length === 0) {
      return {
        enforceTrialLimit: true,
        defaultTrialDays: 2,
      };
    }
    return {
      enforceTrialLimit: rows[0].enforceTrialLimit,
      defaultTrialDays: rows[0].defaultTrialDays,
    };
  } catch (error) {
    console.error('Failed to read trial policy:', error);
    return {
      enforceTrialLimit: true,
      defaultTrialDays: 2,
    };
  }
}

export async function getAdminPasscodeStatus() {
  try {
    const envCode = getEnvPasscode();
    if (envCode.length > 0) {
      return { configured: true, source: 'env' as const };
    }
    const rows = await db.select().from(adminSettings).limit(1);
    if (rows.length > 0 && rows[0].passcodeHash) {
      return { configured: true, source: 'db' as const };
    }
    return { configured: false, source: 'none' as const };
  } catch (error) {
    console.error('Failed to check admin passcode status:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function claimInitialAdminPasscode(passcode: string): Promise<boolean> {
  try {
    const envCode = getEnvPasscode();
    if (envCode.length > 0) {
      return false;
    }

    return await db.transaction(async (tx) => {
      const existing = await tx.select().from(adminSettings).limit(1);
      if (existing.length > 0 && existing[0].passcodeHash) {
        return false;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      const hash = hashPasscodeScrypt(passcode, salt);

      if (existing.length > 0) {
        await tx
          .update(adminSettings)
          .set({ passcodeHash: hash, passcodeSalt: salt, updatedAt: new Date() })
          .where(eq(adminSettings.id, existing[0].id));
      } else {
        await tx.insert(adminSettings).values({
          passcodeHash: hash,
          passcodeSalt: salt,
          defaultTrialDays: 2,
          enforceTrialLimit: true,
        });
      }
      return true;
    });
  } catch (error) {
    console.error('Failed to claim admin passcode:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function verifyAdminPasscode(candidate: string): Promise<boolean> {
  try {
    const envCode = getEnvPasscode();
    if (envCode.length > 0) {
      return safeEqualStrings(candidate, envCode);
    }

    const rows = await db.select().from(adminSettings).limit(1);
    if (rows.length === 0 || !rows[0].passcodeHash || !rows[0].passcodeSalt) {
      return false;
    }
    const derived = hashPasscodeScrypt(candidate, rows[0].passcodeSalt);
    const derivedBuf = Buffer.from(derived, 'hex');
    const storedBuf = Buffer.from(rows[0].passcodeHash, 'hex');
    if (derivedBuf.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derivedBuf, storedBuf);
  } catch (error) {
    console.error('Failed to verify admin passcode:', error);
    return false;
  }
}

export async function updateAdminConfig(updates: {
  enforceTrialLimit?: boolean;
  defaultTrialDays?: number;
  newPasscode?: string;
}) {
  try {
    const rows = await db.select().from(adminSettings).limit(1);
    const patch: Record<string, unknown> = { updatedAt: new Date() };
    if (typeof updates.enforceTrialLimit === 'boolean') {
      patch.enforceTrialLimit = updates.enforceTrialLimit;
    }
    if (
      typeof updates.defaultTrialDays === 'number' &&
      Number.isInteger(updates.defaultTrialDays) &&
      updates.defaultTrialDays >= 1 &&
      updates.defaultTrialDays <= 365
    ) {
      patch.defaultTrialDays = updates.defaultTrialDays;
    }
    if (
      typeof updates.newPasscode === 'string' &&
      updates.newPasscode.trim().length >= 4 &&
      getEnvPasscode().length === 0
    ) {
      const salt = crypto.randomBytes(16).toString('hex');
      patch.passcodeSalt = salt;
      patch.passcodeHash = hashPasscodeScrypt(updates.newPasscode.trim(), salt);
    }

    if (rows.length > 0) {
      await db
        .update(adminSettings)
        .set(patch)
        .where(eq(adminSettings.id, rows[0].id));
    } else {
      const salt = crypto.randomBytes(16).toString('hex');
      const code = updates.newPasscode?.trim() || crypto.randomBytes(16).toString('hex');
      await db.insert(adminSettings).values({
        passcodeSalt: salt,
        passcodeHash: hashPasscodeScrypt(code, salt),
        defaultTrialDays:
          typeof updates.defaultTrialDays === 'number' ? updates.defaultTrialDays : 2,
        enforceTrialLimit:
          typeof updates.enforceTrialLimit === 'boolean' ? updates.enforceTrialLimit : true,
      });
    }
  } catch (error) {
    console.error('Failed to update admin config:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function logAccessEvent(params: {
  userId: number;
  userEmail: string;
  userName?: string | null;
  clinicName?: string | null;
  action: string;
  userAgent?: string;
}) {
  try {
    await db.insert(accessLogs).values({
      userId: params.userId,
      userEmail: params.userEmail,
      userName: params.userName ?? '',
      clinicName: params.clinicName ?? '',
      action: params.action,
      userAgent: (params.userAgent || '').slice(0, 220),
    });
  } catch (error) {
    console.error('Failed to record access log:', error);
  }
}

export async function getAdminOverview() {
  try {
    const [policy, allUsers, allClinics, recentLogs] = await Promise.all([
      getTrialPolicy(),
      db.select().from(users).orderBy(desc(users.lastAccessAt)),
      db.select().from(clinics),
      db
        .select()
        .from(accessLogs)
        .orderBy(desc(accessLogs.accessedAt))
        .limit(200),
    ]);

    const clinicByOwner = new Map<number, string>();
    allClinics.forEach((c) => {
      if (!clinicByOwner.has(c.ownerUserId)) {
        clinicByOwner.set(c.ownerUserId, c.name);
      }
    });

    return {
      enforceTrialLimit: policy.enforceTrialLimit,
      defaultTrialDays: policy.defaultTrialDays,
      hasEnvPasscode: getEnvPasscode().length > 0,
      users: allUsers.map((u) => ({
        id: u.id,
        uid: u.uid,
        email: u.email,
        displayName: u.displayName,
        trialStartedAt: u.trialStartedAt.toISOString(),
        trialExpiresAt: u.trialExpiresAt.toISOString(),
        trialStatus: u.trialStatus,
        lastAccessAt: u.lastAccessAt.toISOString(),
        accessCount: u.accessCount,
        clinicName: clinicByOwner.get(u.id) || null,
      })),
      accessLogs: recentLogs.map((l) => ({
        id: l.id,
        userId: l.userId,
        userEmail: l.userEmail,
        userName: l.userName,
        clinicName: l.clinicName,
        action: l.action,
        userAgent: l.userAgent,
        accessedAt: l.accessedAt.toISOString(),
      })),
    };
  } catch (error) {
    console.error('Failed to fetch admin overview:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateUserTrialControl(
  targetUserId: number,
  mode: 'extend_2d' | 'exempt' | 'revoke' | 'activate',
  daysToGrant = 2,
) {
  try {
    const targetRows = await db
      .select()
      .from(users)
      .where(eq(users.id, targetUserId))
      .limit(1);

    if (targetRows.length === 0) return null;
    const target = targetRows[0];
    const now = new Date();
    const safeDays = Math.max(1, Math.min(365, daysToGrant));

    let nextStatus = target.trialStatus;
    let nextExpires = target.trialExpiresAt;
    let logAction = 'trial_extended';

    if (mode === 'extend_2d' || mode === 'activate') {
      nextStatus = 'active';
      const baseMs = Math.max(now.getTime(), target.trialExpiresAt.getTime());
      nextExpires = new Date(
        (mode === 'activate' ? now.getTime() : baseMs) + safeDays * 86400000,
      );
      logAction = 'trial_extended';
    } else if (mode === 'exempt') {
      nextStatus = 'exempt';
      logAction = 'trial_exempt';
    } else if (mode === 'revoke') {
      nextStatus = 'revoked';
      logAction = 'trial_revoked';
    }

    const updated = await db
      .update(users)
      .set({
        trialStatus: nextStatus,
        trialExpiresAt: nextExpires,
      })
      .where(eq(users.id, targetUserId))
      .returning();

    await logAccessEvent({
      userId: target.id,
      userEmail: target.email,
      userName: target.displayName,
      action: logAction,
    });

    return updated[0];
  } catch (error) {
    console.error('Failed to update user trial:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}
