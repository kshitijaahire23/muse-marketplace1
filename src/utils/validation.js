// Small, dependency-free validators shared by every form on the site, so
// "blank fields work too" stops being true anywhere.

export const isBlank = (v) => !v || !String(v).trim();

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());

export const isPhone = (v) => /^[6-9]\d{9}$/.test(String(v).trim()); // Indian mobile numbers

export const isPincode = (v) => /^\d{6}$/.test(String(v).trim());

export const isIFSC = (v) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(String(v).trim().toUpperCase());

export const isPAN = (v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(String(v).trim().toUpperCase());

export const isUPI = (v) => /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(String(v).trim());

export const isInstagramHandle = (v) => {
  const h = String(v).trim().replace(/^@/, '');
  return /^[a-zA-Z0-9._]{2,30}$/.test(h);
};

export const isCardNumber = (v) => /^\d{13,19}$/.test(String(v).replace(/\s/g, ''));

export const isExpiry = (v) => {
  const m = String(v).trim().match(/^(\d{2})\/(\d{2})$/);
  if (!m) return false;
  const month = Number(m[1]);
  if (month < 1 || month > 12) return false;
  const year = 2000 + Number(m[2]);
  const now = new Date();
  const expiry = new Date(year, month, 0);
  return expiry >= new Date(now.getFullYear(), now.getMonth(), 1);
};

export const isCVC = (v) => /^\d{3,4}$/.test(String(v).trim());

// Runs a { field: validatorFn } map against a values object and returns an
// { field: 'message' } errors object — only for fields that fail.
export function validate(values, rules) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const message = rule(values[field], values);
    if (message) errors[field] = message;
  }
  return errors;
}
