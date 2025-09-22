export const nextTick = () => new Promise((r) => setTimeout(r, 0));

export function resetStorage(key = 'employees.v1') {
  localStorage.removeItem(key);
}
