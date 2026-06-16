// ─────────────────────────────────────────────
//  CARENEXUS HMS — Utility Functions
// ─────────────────────────────────────────────
import { AVATAR_COLORS } from '../constants/colors.js';

/** Format number as Pakistani Rupees */
export const fmtCurrency = (n) =>
  `Rs. ${Number(n).toLocaleString('en-PK')}`;

/** Format ISO date string as "05 May 2025" */
export const fmtDate = (s) =>
  s
    ? new Date(s).toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
      })
    : '—';

/** Get first two initials from a full name */
export const getInitials = (name) =>
  (name || '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

/** Deterministic avatar colour based on name */
export const getAvatarColor = (name) =>
  AVATAR_COLORS[(name || 'A').charCodeAt(0) % AVATAR_COLORS.length];

/** Generate a short random ID */
export const genId = (prefix = '') =>
  prefix + Math.random().toString(36).slice(2, 8).toUpperCase();

/** Pad numeric ID string: padId(3) → "003" */
export const padId = (n, len = 3) => String(n).padStart(len, '0');

/** Calculate age from date-of-birth */
export const calcAge = (dob) => {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
};

/** Clamp a number between min and max */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/** Debounce a function */
export const debounce = (fn, ms = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};

/** Check if a medicine is expiring within `days` */
export const isExpiringSoon = (expiryDateStr, days = 90) => {
  const exp = new Date(expiryDateStr);
  return exp < new Date(Date.now() + days * 86_400_000);
};

/** Simple form validator — returns error map */
export const validateRequired = (fields, values) => {
  const errors = {};
  fields.forEach((f) => {
    if (!values[f] || String(values[f]).trim() === '') {
      errors[f] = `${f} is required`;
    }
  });
  return errors;
};
