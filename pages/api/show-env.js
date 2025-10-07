export default function handler(req, res) {
  const u = process.env.LOG_WEBHOOK || '(boş)';
  const masked = u.length > 30 ? u.slice(0,18) + '...' + u.slice(-12) : u;
  res.status(200).json({ LOG_WEBHOOK: masked });
}
