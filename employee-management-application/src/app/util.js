export function paginate(arr, page = 1, per = 10) {
  const total = Math.max(1, Math.ceil(arr.length / per));
  const p = Math.min(Math.max(1, page), total);
  const start = (p - 1) * per;
  return {page: p, total, items: arr.slice(start, start + per)};
}

export function debounce(fn, ms = 250) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}
