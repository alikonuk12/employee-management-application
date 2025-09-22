const LS_KEY = 'employees:v1';

function seed() {
  const base = [
    {
      firstName: 'Ahmet',
      lastName: 'Sourtimes',
      doe: '2022-09-23',
      dob: '1995-04-10',
      phone: '05321234567',
      email: 'ahmet@sourtimes.org',
      department: 'Analytics',
      position: 'Junior',
    },
    {
      firstName: 'Melis',
      lastName: 'K.',
      doe: '2023-03-10',
      dob: '1994-12-02',
      phone: '05554445566',
      email: 'melis@example.com',
      department: 'Tech',
      position: 'Medior',
    },
  ];

  // Ekstra dummy kayıt üretelim
  const extra = Array.from({length: 25}).map((_, i) => ({
    id: crypto.randomUUID(),
    firstName: `User${i + 1}`,
    lastName: `Test${i + 1}`,
    doe: '2021-01-01',
    dob: '1990-01-01',
    phone: `050000000${String(i).padStart(2, '0')}`,
    email: `user${i + 1}@example.com`,
    department: i % 2 === 0 ? 'Analytics' : 'Tech',
    position: ['Junior', 'Medior', 'Senior'][i % 3],
  }));

  return [
    {id: crypto.randomUUID(), ...base[0]},
    {id: crypto.randomUUID(), ...base[1]},
    ...extra,
  ];
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || seed();
  } catch {
    return seed();
  }
}
function save(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

let state = {employees: load()};
const listeners = new Set();

export const store = {
  getState() {
    return state;
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  _emit() {
    listeners.forEach((fn) => fn(state));
    save(state.employees);
  },

  add(emp) {
    state = {...state, employees: [emp, ...state.employees]};
    this._emit();
  },
  update(id, patch) {
    state = {
      ...state,
      employees: state.employees.map((e) =>
        e.id === id ? {...e, ...patch} : e
      ),
    };
    this._emit();
  },
  remove(id) {
    state = {...state, employees: state.employees.filter((e) => e.id !== id)};
    this._emit();
  },
  emailExists(email, exceptId = null) {
    return state.employees.some(
      (e) =>
        e.email.toLowerCase() === String(email).toLowerCase() &&
        e.id !== exceptId
    );
  },
};
