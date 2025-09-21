# Test Plan - DemoBlaze E-commerce Website

## 1. Context & Objective

This test plan defines the approach to functionally test **DemoBlaze** (https://www.demoblaze.com/index.html), focusing on core e-commerce flows (browse → add to cart → purchase) and key account actions (sign up, login). The aim is to validate that primary user journeys work reliably and are resilient to obvious regressions.

**Assessment focus:** Test planning and automation testing. Deliver up to five high-value automated tests plus clear defect reporting.

## 2. Scope

### In Scope
- Home page loading & category navigation (Phones, Laptops, Monitors)
- Product details (open product, verify title/price)
- Cart operations (add, view, remove, total calculation)
- Sign up & login (modal flows)
- Purchase flow (Cart → Place Order modal → confirmation)
- Basic UI responsiveness and element visibility

### Out of Scope (for this assessment)
- Non-functional testing (performance, security, accessibility)
- Payment integration beyond DemoBlaze's mock confirmation
- Localization, full cross-browser matrix (basic sanity only)
- Mobile-specific testing
- API testing (focus on UI functionality)

## 3. Test Types & Prioritisation

1. **Smoke tests** – Basic availability and navigation (fast feedback)
2. **Critical path E2E** – Add-to-cart and Place Order (highest user value)
3. **Validation/Boundary** – Negative login, required fields on purchase modal
4. **UI/Content checks** – Category filters display expected products
5. **Regression candidates** – Cart total integrity after add/remove

**Rationale:** Prioritise the **shortest path to core value** (browsing → purchase), followed by account flows that unlock personalised journeys, then validation scenarios to harden reliability.

## 4. Approach

- **Exploratory pass** to map behaviours, data needs, and quick risks
- **Automate 5 scenarios** that:
  - are stable, critical, and repeatable
  - provide strong ROI in CI
  - reduce manual regression effort
- **Data strategy:** Generate **unique usernames** per run for sign-up (timestamp suffix). Use a small product set (first item in category) to keep tests deterministic

## 5. Environments & Test Data

- **Environment:** Public DemoBlaze site
- **Browsers:** Chromium (primary via Playwright), Chrome, Firefox
- **Accounts:** Created dynamically during tests
- **Test Data:** 
  - Usernames: `user_<timestamp>` format
  - Passwords: Standard test password
  - Products: First available item in each category

## 6. Tooling & Frameworks

### TypeScript + Playwright
- **Pros:** Fast, auto-waits, robust selectors, built-in reporter & trace, easy GitHub Actions
- **Cons:** Newer framework, less enterprise adoption

### Build/CI
- Node.js & npm for Playwright
- **GitHub Actions** to run test suite on push/PR

## 7. Test Design Heuristics

- Prefer **role/aria/text** selectors or stable attributes
- Avoid brittle CSS tied to layout
- Keep tests **independent**; reset state per test where possible
- **Arrange-Act-Assert** (AAA) or **Given-When-Then** structure in code comments
- Use explicit waits for dynamic content
- Handle alerts and modals appropriately

## 8. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Volatile demo site content | High | Target first visible item; assert patterns (price format) rather than hardcoded IDs |
| Flaky modals/toasts | Medium | Use Playwright auto-waits and explicit waits |
| Network hiccups | Medium | Add timeouts and retry on critical navigation |
| Site downtime | High | Implement health checks before test execution |
| Browser compatibility | Low | Focus on Chromium/Chrome; add Firefox smoke test |

## 9. Entry / Exit Criteria

### Entry Criteria
- Site is reachable and responsive
- Basic smoke tests pass
- Test environment is properly configured

### Exit Criteria
- All five automated tests pass consistently
- No **critical** unresolved defects on core purchase flow
- Test documentation is complete and clear
- TypeScript implementation is functional

## 10. Test Cases Overview

| Test ID | Test Name | Priority | Type | Automation |
|---------|-----------|----------|------|------------|
| T1 | Sign up and Login (Happy Path) | High | Functional | Yes |
| T2 | Add Product to Cart | High | Functional | Yes |
| T3 | Cart Total Updates After Remove | Medium | Functional | Yes |
| T4 | Place Order Success Path | High | E2E | Yes |
| T5 | Category Navigation Consistency | Medium | UI/Functional | Yes |

## 11. Deliverables

- `TestPlan.md` (this file)
- `tests/` with Playwright (TS) specs
- `IssueReport.md` with defects (steps, actual vs expected, severity, evidence)
- `README.md` with setup and run instructions
- `playwright/` directory with TypeScript implementation

## 12. Success Metrics

- **Test Coverage:** 5 critical user journeys automated
- **Reliability:** >95% pass rate for automated tests
- **Maintainability:** Clear, readable test code with good documentation
- **Defect Detection:** Identify and document any functional issues found
- **Time Efficiency:** Tests complete within reasonable time frame

## 13. Assumptions & Dependencies

- DemoBlaze site remains accessible during testing period
- No major site updates during assessment
- Standard browser versions are available
- Network connectivity is stable
- Test data can be created dynamically

## 14. Test Environment Setup

### Prerequisites
- Node.js (v16+) for Playwright
- Chrome/Chromium browser
- Git for version control

### Configuration
- Playwright: `playwright.config.ts`
- Test data: Environment variables or config files
- Reporting: Built-in reporters for Playwright
