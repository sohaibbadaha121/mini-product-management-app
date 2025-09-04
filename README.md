# Product Management App (Angular + Kendo UI + PrimeNG)

This project is a simple **Product Management App** built with **Angular**.  
It demonstrates how to:

- Display a list of products in a **Kendo Grid**.
- Add, edit, and delete products.
- Filter products by category using a **custom Angular pipe**.
- Navigate between pages using Angular Router.
- Use UI libraries like **Kendo UI** and **PrimeNG**.

---

## 🚀 Features

- **Product List View**:
  - Shows products in a Kendo Grid.
  - Each row has `Edit` and `Delete` actions.
- **Filtering**:
  - Dropdown list to filter products by category (`All`, `Electronics`, `Clothing`, `Food`, ...).
  - Custom `categorypipe` implemented for case-insensitive filtering.
- **Product Management**:
  - Add new products.
  - Edit existing products.
  - Delete products.
- **Navigation**:
  - Router-based navigation (`/products`, `/products/addform`, `/products/edit`).

---

## 🛠️ Technologies Used

- [Angular](https://angular.io/) (Standalone components)
- [Kendo UI for Angular](https://www.telerik.com/kendo-angular-ui/components/)
  - Grid
  - DropdownList
- [PrimeNG](https://primeng.org/) (`p-button`)
- TypeScript
- Custom Pipes

## Demo

[Watch the demo on Youtube](https://youtu.be/am3V8Plscsk).

# MiniProductManagementApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
