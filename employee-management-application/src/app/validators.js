export const required = (v) => !!String(v || '').trim();
export const email = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ''));
export const phone = (v) => /^[0-9+()\-.\s]{8,}$/.test(String(v || ''));

export function isAdult(dob) {
  if (!dob) return false;
  const d = new Date(dob),
    t = new Date();
  const age =
    t.getFullYear() -
    d.getFullYear() -
    (t.getMonth() < d.getMonth() ||
    (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())
      ? 1
      : 0);
  return age >= 18;
}

export function employmentAfterDob(dob, doe) {
  return !!dob && !!doe && new Date(doe) > new Date(dob);
}
