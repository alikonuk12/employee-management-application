# Employee Management Application

## Features

- CRUD
  - List employees
  - Add employee
  - Edit employee
  - Delete employee
- Listing
  - Table view
  - Card view
  - Search
  - Pagination
- Validation
  - Required fields
  - Email format and uniqueness
  - Phone validation
  - Date of birth vs employment date
- Additional
  - Navigation menu
  - Vaadin Router (client-side routing)
  - LocalStorage persistence
  - i18n (English, Turkish) via `<html lang>`
  - Responsive design (no CSS frameworks)
  - Accessibility (A11y) attributes
  - Unit tests ≥85% coverage

## Setup

```bash
npm install
npx playwright install
```

## Development

```bash
npm run serve
npm run serve:prod
```

## Testing

```bash
npm test
npm run test:watch
npm run test:prod
```

- Coverage report: `coverage/lcov-report/index.html`

## Usage

- Switch language via flags (🇹🇷 / 🇺🇸)
- Add employee with “+ Add New”
- Edit or delete from list actions
- Search using the search bar
- Paginate using the pager

## Project Structure

```bash
src/
 ├─ app/
 │   ├─ store.js
 │   ├─ i18n.js
 │   ├─ validators.js
 │   ├─ nav-menu.js
 │   ├─ util.js
 │   └─ index.js
 ├─ components/
 │   ├─ employee-list.js
 │   └─ employee-form.js
 └─ index.html
```

## Routes

- `/employees`
- `/employees/new`
- `/employees/:id/edit`

## Accessibility

- `role="dialog"` and `aria-modal="true"` on modals
- `aria-label` on icon buttons
- `<label>` associated with inputs
