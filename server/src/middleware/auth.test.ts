import { describe, it, expect, vi, afterEach } from 'vitest'
import { authenticate, type AuthRequest } from './auth'
import type { Response } from 'express'
import jwt from 'jsonwebtoken'

function mockRes() {
  const res: Partial<Response> = {}
  res.status = vi.fn().mockReturnValue(res)
  res.json = vi.fn().mockReturnValue(res)
  return res as Response
}

describe('authenticate middleware', () => {
  const originalSecret = process.env.JWT_SECRET

  afterEach(() => {
    process.env.JWT_SECRET = originalSecret
  })

  it('rejects requests with no token', () => {
    const req = { headers: {} } as AuthRequest
    const res = mockRes()
    const next = vi.fn()

    authenticate(req, res, next)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(next).not.toHaveBeenCalled()
  })

  it('throws if JWT_SECRET is not set, even with a token present', () => {
    delete process.env.JWT_SECRET
    const req = {
      headers: { authorization: 'Bearer sometoken' },
    } as AuthRequest
    const res = mockRes()
    const next = vi.fn()

    authenticate(req, res, next)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(next).not.toHaveBeenCalled()
  })

  it('accepts a valid token signed with the configured secret', () => {
    process.env.JWT_SECRET = 'test-secret-for-unit-tests-only'
    const token = jwt.sign({ userId: 'user123' }, process.env.JWT_SECRET)
    const req = {
      headers: { authorization: `Bearer ${token}` },
    } as AuthRequest
    const res = mockRes()
    const next = vi.fn()

    authenticate(req, res, next)

    expect(next).toHaveBeenCalled()
    expect(req.userId).toBe('user123')
  })

  it('rejects a token signed with a different secret', () => {
    process.env.JWT_SECRET = 'correct-secret'
    const badToken = jwt.sign({ userId: 'user123' }, 'wrong-secret')
    const req = {
      headers: { authorization: `Bearer ${badToken}` },
    } as AuthRequest
    const res = mockRes()
    const next = vi.fn()

    authenticate(req, res, next)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(next).not.toHaveBeenCalled()
  })
})
