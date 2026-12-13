// BUG FIX SV-002: Express 4 does not forward rejected async route promises automatically.
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
