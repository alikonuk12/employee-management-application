const messages = {
  en: {
    'nav.brand': 'Employee Management',
    'nav.employees': 'Employees',
    'nav.addNew': '+ Add New',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.search': 'Search...',
    'common.proceed': 'Proceed',
    'common.areYouSure': 'Are you sure?',
    'list.title': 'Employee List',
    'list.firstName': 'First Name',
    'list.lastName': 'Last Name',
    'list.doe': 'Date of Employment',
    'list.dob': 'Date of Birth',
    'list.phone': 'Phone',
    'list.email': 'Email',
    'list.department': 'Department',
    'list.position': 'Position',
    'list.actions': 'Actions',
    'list.edit': 'Edit',
    'list.delete': 'Delete',
    'list.deleteText': 'Selected Employee record of {name} will be deleted.',
    'form.addTitle': 'Add New Employee',
    'form.editTitle': 'Edit Employee',
    'form.firstName': 'First Name',
    'form.lastName': 'Last Name',
    'form.doe': 'Date of Employment',
    'form.dob': 'Date of Birth',
    'form.phone': 'Phone',
    'form.email': 'Email',
    'form.department': 'Department',
    'form.position': 'Position',
    'form.updateText': 'Selected Employee record of {name} will be updated.',
    'v.required': 'Required',
    'v.email': 'Invalid email',
    'v.uniqueEmail': 'Email must be unique',
    'v.phone': 'Invalid phone',
    'v.adult': 'Must be 18+',
    'v.dates': 'Employment must be after DoB',
  },

  tr: {
    'nav.brand': 'Çalışan Yönetimi',
    'nav.employees': 'Çalışanlar',
    'nav.addNew': '+ Yeni Ekle',
    'common.save': 'Kaydet',
    'common.cancel': 'İptal',
    'common.search': 'Ara...',
    'common.proceed': 'Onayla',
    'common.areYouSure': 'Emin misiniz?',
    'list.title': 'Çalışan Listesi',
    'list.firstName': 'Ad',
    'list.lastName': 'Soyad',
    'list.doe': 'İşe Başlama',
    'list.dob': 'Doğum Tarihi',
    'list.phone': 'Telefon',
    'list.email': 'E-posta',
    'list.department': 'Departman',
    'list.position': 'Pozisyon',
    'list.actions': 'Aksiyonlar',
    'list.edit': 'Düzenle',
    'list.delete': 'Sil',
    'list.deleteText': '{name} çalışan kaydı silinecek.',
    'form.addTitle': 'Yeni Çalışan Ekle',
    'form.editTitle': 'Çalışanı Düzenle',
    'form.firstName': 'Ad',
    'form.lastName': 'Soyad',
    'form.doe': 'İşe Başlama',
    'form.dob': 'Doğum Tarihi',
    'form.phone': 'Telefon',
    'form.email': 'E-posta',
    'form.department': 'Departman',
    'form.position': 'Pozisyon',
    'form.updateText': '{name} çalışan kaydı güncellenecek.',
    'v.required': 'Zorunlu',
    'v.email': 'Geçersiz e-posta',
    'v.uniqueEmail': 'E-posta benzersiz olmalı',
    'v.phone': 'Geçersiz telefon',
    'v.adult': '18+ olmalı',
    'v.dates': 'İşe başlama tarihi doğumdan sonra olmalı',
  },
};

function lang() {
  return (document.documentElement.getAttribute('lang') || 'en')
    .toLowerCase()
    .startsWith('tr')
    ? 'tr'
    : 'en';
}

function format(str, vars = {}) {
  return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

export function t(key, vars) {
  const dict = messages[lang()] || messages.en;
  return format(dict[key] ?? key, vars);
}

const subs = new Set();
const mo = new MutationObserver(() => subs.forEach((fn) => fn()));
mo.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['lang'],
});

export function subscribeLang(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}
export function setLang(l) {
  document.documentElement.setAttribute('lang', l);
}

export class I18nController {
  /** @param {import('lit').ReactiveControllerHost} host */
  constructor(host) {
    this.host = host;
    host.addController(this);
    this._unsub = null;
  }
  hostConnected() {
    this._unsub = subscribeLang(() => this.host.requestUpdate());
  }
  hostDisconnected() {
    this._unsub?.();
  }
  t(key, vars) {
    return t(key, vars);
  }
}
