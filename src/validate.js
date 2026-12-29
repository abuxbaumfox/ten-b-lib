const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function isEmail(value) {
  return typeof value === 'string' && EMAIL_RE.test(value);
}

function clampInt(value, min, max, fallback) {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

function requireFields(obj, fields) {
  const missing = fields.filter((f) => obj[f] === undefined || obj[f] === null);
  if (missing.length) throw new Error(`missing fields: ${missing.join(', ')}`);
  return true;
}

module.exports = { isEmail, clampInt, requireFields };
