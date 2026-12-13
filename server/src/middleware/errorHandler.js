// BUG FIX SV-003: Consistent JSON response for unknown API routes.
export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}
export function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = Number.isInteger(err.statusCode) ? err.statusCode : 500;
  res.status(status).json({ message: status >= 500 ? "Internal server error" : err.message });
}
