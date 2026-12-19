import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const scrypt = promisify(scryptCallback)
const keyLength = 64
const cost = 16_384

export async function hashPassword(password) {
  const salt = randomBytes(16)
  const key = await scrypt(password, salt, keyLength, { N: cost, r: 8, p: 1, maxmem: 64 * 1024 * 1024 })
  return `scrypt$${cost}$${salt.toString('hex')}$${key.toString('hex')}`
}

export async function verifyPassword(password, storedHash) {
  const [algorithm, costValue, saltHex, keyHex] = storedHash.split('$')
  if (algorithm !== 'scrypt' || !costValue || !saltHex || !keyHex) return false

  const salt = Buffer.from(saltHex, 'hex')
  const expected = Buffer.from(keyHex, 'hex')
  if (expected.length !== keyLength || salt.length !== 16) return false

  const actual = await scrypt(password, salt, expected.length, {
    N: Number(costValue), r: 8, p: 1, maxmem: 64 * 1024 * 1024,
  })
  return timingSafeEqual(expected, actual)
}
