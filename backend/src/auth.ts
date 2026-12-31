// Mengubah teks menjadi format hexadecimal
function toHex(data: Uint8Array): string {
  return Array.from(data)
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

// Mengubah hexadecimal menjadi Uint8Array
function fromHex(hex: string): Uint8Array {
  const result = new Uint8Array(hex.length / 2)

  for (let i = 0; i < hex.length; i += 2) {
    result[i / 2] = parseInt(hex.slice(i, i + 2), 16)
  }

  return result
}

// Membuat hash password menggunakan PBKDF2
export async function hashPassword(
  password: string,
  salt?: string
) {
  const passwordSalt = salt
    ? fromHex(salt)
    : crypto.getRandomValues(new Uint8Array(16))

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )

  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: passwordSalt,
      iterations: 600000,
      hash: 'SHA-256'
    },
    key,
    256
  )

  return {
    hash: toHex(new Uint8Array(hash)),
    salt: toHex(passwordSalt)
  }
}

// Memeriksa password saat login
export async function verifyPassword(
  password: string,
  storedHash: string,
  storedSalt: string
): Promise<boolean> {
  const result = await hashPassword(password, storedSalt)

  const actual = fromHex(result.hash)
  const expected = fromHex(storedHash)

  if (actual.length !== expected.length) {
    return false
  }

  let difference = 0

  for (let i = 0; i < actual.length; i++) {
    difference |= actual[i] ^ expected[i]
  }

  return difference === 0
}

// Membuat token sesi acak
export function createSessionToken(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(32)))
}

// Mengubah token menjadi hash SHA-256
export async function hashToken(token: string): Promise<string> {
  const result = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(token)
  )

  return toHex(new Uint8Array(result))
}
// Memeriksa apakah token login masih valid
export async function getAuthenticatedUser(
  db: D1Database,
  token: string
): Promise<number | null> {
  if (!token) {
    return null
  }

  const tokenHash = await hashToken(token)

  const session = await db
    .prepare(
      `SELECT user_id
       FROM sesi
       WHERE token_hash = ?
       AND expires_at > ?`
    )
    .bind(tokenHash, Date.now())
    .first<{ user_id: number }>()

  return session?.user_id ?? null
}