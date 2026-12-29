const validate = require('./validate');

function toCents(amount) {
  return Math.round(Number(amount) * 100);
}

function formatCents(cents, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
}

module.exports = { ...validate, toCents, formatCents };
