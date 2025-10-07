import { NextResponse } from 'next/server'

const REALM = 'Restricted'

export async function middleware(req) {
  const url = new URL(req.url)
  const passPaths = [/^\/_next\//, /^\/favicon\.ico$/, /^\/api\/log$/]
  if (passPaths.some(r => r.test(url.pathname))) return NextResponse.next()

  const usersRaw = process.env.BASIC_AUTH_USERS || ''
  const pairs = usersRaw.split(',').map(s => s.trim()).filter(Boolean)
  const users = Object.fromEntries(pairs.map(p => {
    const [u, ...rest] = p.split(':')
    return [u, rest.join(':')]
  }))

  const unauthorized = async (reason) => {
    try {
      await fetch(process.env.LOG_WEBHOOK, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          success:false, reason, path: url.pathname,
          ip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '',
          ua: req.headers.get('user-agent') || ''
        })
      })
    } catch {}
    return new NextResponse('Auth required', {
      status: 401,
      headers: { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"` }
    })
  }

  const auth = req.headers.get('authorization') || ''
  if (!auth.startsWith('Basic ')) return unauthorized('no_header')

  const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8')
  const i = decoded.indexOf(':')
  if (i === -1) return unauthorized('bad_header')

  const u = decoded.slice(0, i)
  const p = decoded.slice(i + 1)

  if (!users[u] || users[u] !== p) return unauthorized('invalid_creds')

  try {
    await fetch(process.env.LOG_WEBHOOK, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        success:true, email: u, path: url.pathname,
        ip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '',
        ua: req.headers.get('user-agent') || ''
      })
    })
  } catch {}

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico|api/log).*)']
}
