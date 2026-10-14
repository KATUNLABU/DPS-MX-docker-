import crypto from 'node:crypto';

/**
 * Genera un hash seguro con sal aleatoria usando el algoritmo nativo scrypt.
 * Devuelve formato 'salt:hash'
 */
export function hashPassword(password: string): string {
  if (!password) {
    throw new Error('La contraseña no puede estar vacía');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

/**
 * Verifica una contraseña en texto plano comparándola con el hash almacenado.
 * Utiliza comparación de tiempo constante para prevenir ataques de temporización.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    if (!password || !storedHash || !storedHash.includes(':')) {
      return false;
    }
    const [salt, key] = storedHash.split(':');
    if (!salt || !key) return false;

    const keyBuffer = Buffer.from(key, 'hex');
    const derivedKey = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(keyBuffer, derivedKey);
  } catch (err) {
    console.error('Error al verificar contraseña:', err);
    return false;
  }
}

/**
 * Genera una contraseña aleatoria legible, amigable pero segura.
 * Ejemplo: Katun*2026#7x
 */
export function generateRandomPassword(): string {
  const prefixes = ['Katun', 'Dps', 'Color', 'Print', 'Flexo', 'Digital', 'Press', 'Studio'];
  const symbols = ['!', '@', '#', '$', '*', '&'];
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const symbol = symbols[Math.floor(Math.random() * symbols.length)];
  const year = 2026;
  let suffix = '';
  for (let i = 0; i < 2; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return `${prefix}${symbol}${year}${suffix}`;
}

let migrationRun = false;

/**
 * Asegura que la columna password_hash exista en blog_profiles en PostgreSQL.
 */
export async function ensureUserTableMigration(sql: any): Promise<void> {
  if (!sql || migrationRun) return;
  try {
    await sql`ALTER TABLE blog_profiles ADD COLUMN IF NOT EXISTS password_hash TEXT;`;
    migrationRun = true;
  } catch (err) {
    // Si la base de datos local no está disponible, solo ignoramos para usar fallback
  }
}

export interface FallbackUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
  permissions: any;
  password_hash: string;
  is_active: boolean;
  created_at: string;
}

// Usuarios en memoria para desarrollo local cuando PostgreSQL no está activo
export const FALLBACK_USERS: FallbackUser[] = [
  {
    id: 'usr_superadmin',
    email: 'admin@katundps.com',
    full_name: 'Administrador Principal Katun',
    role: 'superadmin',
    permissions: { can_publish: true, can_delete: true, can_manage_users: true, can_edit_all: true },
    password_hash: hashPassword('AdminKatun2026!'),
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'usr_editor',
    email: 'editor@katundps.com',
    full_name: 'Editor DPS',
    role: 'editor',
    permissions: { can_publish: true, can_delete: false, can_manage_users: false, can_edit_all: true },
    password_hash: hashPassword('EditorKatun2026!'),
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'usr_author',
    email: 'autor@katundps.com',
    full_name: 'Ing. Roberto Katun DPS',
    role: 'author',
    permissions: { can_publish: false, can_delete: false, can_manage_users: false, can_edit_all: false },
    password_hash: hashPassword('AutorKatun2026!'),
    is_active: true,
    created_at: new Date().toISOString()
  }
];

export function findFallbackUser(email: string): FallbackUser | undefined {
  const clean = email.toLowerCase().trim();
  return FALLBACK_USERS.find(u => u.email.toLowerCase() === clean);
}

export function addFallbackUser(user: FallbackUser): void {
  const index = FALLBACK_USERS.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (index >= 0) {
    FALLBACK_USERS[index] = user;
  } else {
    FALLBACK_USERS.unshift(user);
  }
}

export function updateFallbackUser(idOrEmail: string, updates: Partial<FallbackUser>): boolean {
  const clean = idOrEmail.toLowerCase().trim();
  const user = FALLBACK_USERS.find(u => u.id === idOrEmail || u.email.toLowerCase() === clean);
  if (!user) return false;
  Object.assign(user, updates);
  return true;
}

export function deleteFallbackUser(idOrEmail: string): boolean {
  const clean = idOrEmail.toLowerCase().trim();
  const index = FALLBACK_USERS.findIndex(u => u.id === idOrEmail || u.email.toLowerCase() === clean);
  if (index >= 0) {
    FALLBACK_USERS.splice(index, 1);
    return true;
  }
  return false;
}

export function getFallbackProfiles(): any[] {
  return FALLBACK_USERS.map(({ password_hash, ...rest }) => rest);
}
