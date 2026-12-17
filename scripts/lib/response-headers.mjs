// Undici can attach symbol metadata to HTTP/2 responses. Web Headers only
// accepts string keys. Keep every value when the server repeats a field.
export function responseHeaders(fields) {
  const headers = new Headers()
  for (const [name, values] of Object.entries(fields)) {
    for (const value of Array.isArray(values) ? values : [values]) headers.append(name, value)
  }
  return headers
}
