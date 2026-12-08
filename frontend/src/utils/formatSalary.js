const CURRENCY = "USD";
const LOCALE = "en-US";

const toNumber = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : null;
};

// Full form, e.g. "$85,000" or "$60,000 - $90,000".
export const formatAmount = (value) =>
  new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

// Short form for cards, e.g. "$85K" or "$1.2M".
export const formatCompact = (value) =>
  new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    notation: "compact",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);

/**
 * Turns a job's salary fields into display text.
 * Prefers fixedSalary; falls back to the salaryFrom/salaryTo range.
 * Pass { compact: true } for card-sized labels.
 */
export const formatSalary = (job, { compact = false } = {}) => {
  if (!job) return "Not specified";
  const format = compact ? formatCompact : formatAmount;

  const fixed = toNumber(job.fixedSalary);
  if (fixed) return format(fixed);

  const from = toNumber(job.salaryFrom);
  const to = toNumber(job.salaryTo);
  if (from && to) {
    const [low, high] = from <= to ? [from, to] : [to, from];
    return low === high ? format(low) : `${format(low)} - ${format(high)}`;
  }
  if (from) return `From ${format(from)}`;
  if (to) return `Up to ${format(to)}`;
  return "Not specified";
};

export default formatSalary;
