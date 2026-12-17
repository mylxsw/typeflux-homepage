import { expect, it } from 'vitest'
import { responseHeaders } from './response-headers.mjs'

it('accepts HTTP/2 symbol metadata and retains repeated robots directives', () => {
  const fields = Object.assign(Object.create(null), {
    [Symbol('sensitiveHeaders')]: [],
    'content-type': 'text/html',
    'x-robots-tag': ['noindex', 'nofollow'],
  })
  const headers = responseHeaders(fields)
  expect(headers.get('Content-Type')).toBe('text/html')
  expect(headers.get('X-Robots-Tag')).toBe('noindex, nofollow')
  expect(headers.has('sensitiveHeaders')).toBe(false)
})

it('still rejects malformed header fields', () => {
  expect(() => responseHeaders({ location: '/pricing\n/other' })).toThrow()
})
