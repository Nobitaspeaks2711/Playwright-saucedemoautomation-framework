Here's a polished `README.md` suitable for your GitHub repository.

# Playwright SauceDemo Framework

A robust End-to-End (E2E) test automation framework built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** design pattern.

This project automates the core user journeys of the **SauceDemo** application, including login, inventory management, cart operations, and checkout.

---

## 📌 Features

* ✅ Playwright with TypeScript
* ✅ Page Object Model (POM)
* ✅ Custom Playwright Fixtures
* ✅ Environment Variable Support (`.env`)
* ✅ Authentication State Reuse (`auth.json`)
* ✅ Cross-browser Execution
* ✅ HTML Test Reports
* ✅ Clean & Maintainable Framework Structure
* ✅ Reusable Test Data
* ✅ Scalable Architecture

---

## 📂 Project Structure

```text
playwright-saucedemo-framework/
│
├── pages/
│   ├── basePage.ts
│   ├── loginPage.ts
│   ├── inventoryPage.ts
│   ├── cartPage.ts
│   └── checkoutPage.ts
│
├── tests/
│   ├── auth.setup.ts
│   └── e2e/
│       ├── login.spec.ts
│       ├── inventory.spec.ts
│       ├── cart.spec.ts
│       └── checkout.spec.ts
│
├── fixtures/
│   └── test.fixture.ts
│
├── test-data/
│   └── users.ts
│
├── utils/
│   └── env.ts
│
├── auth.json
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

# 🚀 Tech Stack

* Playwright
* TypeScript
* Node.js
* Dotenv
* Page Object Model (POM)

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-github-username>/playwright-saucedemo-framework.git
```

Navigate to the project

```bash
cd playwright-saucedemo-framework
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

Example:

```env
BASE_URL=https://www.saucedemo.com

TEST_USERNAME=standard_user
TEST_PASSWORD=secret_sauce
INVALID_PASSWORD=wrong_pass
```

The framework automatically loads these values through `utils/env.ts`.

---

# ▶️ Running Tests

Run all tests

```bash
npx playwright test
```

Run a specific test

```bash
npx playwright test tests/e2e/login.spec.ts
```

Run in headed mode

```bash
npx playwright test --headed
```

Debug tests

```bash
npx playwright test --debug
```

Run tests on Chromium only

```bash
npx playwright test --project=chromium
```

---

# 🔑 Authentication

The framework uses a Playwright setup project to authenticate once and reuse the session.

Authentication flow:

1. Open SauceDemo
2. Login using valid credentials
3. Save browser storage state
4. Generate `auth.json`
5. Reuse authenticated session in remaining tests

This significantly reduces execution time by avoiding repeated logins.

---

# 🧪 Test Scenarios

## Login

* Valid Login
* Invalid Login

## Inventory

* Add product to cart
* Sort products

## Cart

* Add multiple products
* Remove product
* Navigate to Checkout

## Checkout

* Complete checkout successfully

---

# 🏗 Framework Design

## Page Object Model (POM)

Each application page is represented by a dedicated Page Object class.

Examples:

* `BasePage`
* `LoginPage`
* `InventoryPage`
* `CartPage`
* `CheckoutPage`

This improves:

* Code Reusability
* Readability
* Maintainability
* Separation of Concerns

---

## Base Page

All pages inherit common functionality from `BasePage`.

Example:

```ts
export class BasePage {
  constructor(protected page: Page) {}

  async open(url: string) {
    await this.page.goto(url);
  }
}
```

---

## Custom Fixtures

The framework uses Playwright fixtures for dependency injection.

Example:

```ts
export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});
```

Benefits:

* Cleaner tests
* Reusable page objects
* Less boilerplate

---

## Test Data Management

Credentials are stored separately inside `test-data/users.ts`.

Example:

```ts
export const User = {
  validUser: {
    username: env.username,
    password: env.password,
  },

  invalidUser: {
    username: env.username,
    password: env.invalidPassword,
  },
};
```

Separating test data from test logic makes maintenance easier.

---

# 📊 Reports

Generate and open the Playwright HTML Report:

```bash
npx playwright show-report
```

---

# 💡 Best Practices Followed

* Page Object Model (POM)
* Base Page implementation
* Custom Playwright Fixtures
* Environment-based configuration
* Authentication reuse with Storage State
* Reusable test data
* Independent test execution
* Explicit Playwright assertions
* Clean project structure
* TypeScript type safety

---

# 📋 Useful Commands

| Command                                            | Description              |
| -------------------------------------------------- | ------------------------ |
| `npx playwright test`                              | Run all tests            |
| `npx playwright test --headed`                     | Run in headed mode       |
| `npx playwright test --debug`                      | Debug tests              |
| `npx playwright show-report`                       | Open HTML report         |
| `npx playwright install`                           | Install browsers         |
| `npx playwright codegen https://www.saucedemo.com` | Generate Playwright code |

---

# 👨‍💻 Author

**Vaibhav Auti**

* GitHub: [https://github.com/](https://github.com/)<Nobitaspeaks2711>
* Email: [vaibhavauti22@gmail.com](mailto:vaibhavauti22@gmail.com)

---

## ⭐ If you found this project useful, consider giving it a star on GitHub!

