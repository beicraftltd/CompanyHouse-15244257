# DemoBlaze E-commerce Website - Test Automation Assessment

## Overview

This repository contains an automated test suite for the DemoBlaze e-commerce website (https://www.demoblaze.com/index.html), developed as part of a Senior Test Engineer technical assessment. The project uses TypeScript with Playwright for modern, reliable test automation.

## Project Structure

```
.
├── README.md                    # This file
├── TestPlan.md                  # Comprehensive test plan
├── AutomatedTests.md            # Detailed test case documentation
├── IssueReport.md               # Defects and issues found
└── playwright/                  # TypeScript + Playwright implementation
    ├── package.json
    ├── playwright.config.ts
    ├── tsconfig.json
    └── tests/
        ├── auth.spec.ts
        ├── cart.spec.ts
        ├── purchase.spec.ts
        └── navigation.spec.ts
```

## Test Coverage

### Test Cases Implemented

| Test ID | Test Name | Priority | Status |
|---------|-----------|----------|--------|
| T1 | Sign up and Login (Happy Path) | High | ✅ |
| T2 | Add Product to Cart | High | ✅ |
| T3 | Cart Total Updates After Remove | Medium | ✅ |
| T4 | Place Order Success Path | High | ✅ |
| T5 | Category Navigation Consistency | Medium | ✅ |

### Additional Test Cases

- **Negative Testing:** Invalid login credentials, missing form fields
- **Edge Cases:** Multiple products in cart, empty cart scenarios
- **UI Validation:** Page loading, element visibility, navigation

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)
- Chrome browser (installed automatically by Playwright)

## Quick Start

1. **Navigate to Playwright directory:**
   ```bash
   cd playwright
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install browsers:**
   ```bash
   npm run install-browsers
   ```

4. **Run tests:**
   ```bash
   # Run all tests
   npm test
   ```
   ```bash
   # Run with UI (headed mode)
   npm run test:headed
   ```
   ```bash
   # Run in debug mode
   npm run test:debug
   ```
   ```bash
   # View test report
   npm run test:report
   ```

## Detailed Setup Instructions

1. **Install Node.js:**
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **Clone and setup:**
   ```bash
   git clone <repository-url>
   cd demoblaze-tests/playwright
   npm install
   npx playwright install
   ```

3. **Configuration:**
   - Edit `playwright.config.ts` for custom settings
   - Modify timeouts, browsers, or reporting as needed

## Test Execution

### Running Individual Test Suites

```bash
# Authentication tests only
npx playwright test auth.spec.ts

# Cart tests only
npx playwright test cart.spec.ts

# Specific test
npx playwright test auth.spec.ts -g "Sign up and login"
```

### Running with Different Browsers

```bash
# Chrome
npx playwright test --project=chromium

# Firefox
npx playwright test --project=firefox

# Safari
npx playwright test --project=webkit
```

## Test Reports

- **HTML Report:** `playwright-report/index.html`
- **JSON Report:** `test-results/results.json`
- **Screenshots:** `test-results/` (on failure)
- **Videos:** `test-results/` (on failure)

## Configuration

Key settings in `playwright.config.ts`:
- **Base URL:** https://www.demoblaze.com
- **Timeout:** 10 seconds for actions, 30 seconds for navigation
- **Retries:** 2 on CI, 0 locally
- **Screenshots:** On failure only
- **Videos:** On failure only

## Troubleshooting

### Common Issues

1. **Browser not found:**
   ```bash
   npx playwright install
   ```

2. **Timeout errors:**
   - Increase timeout values in configuration
   - Check network connectivity
   - Verify site availability

3. **Test failures:**
   - Check browser version compatibility
   - Verify test data requirements
   - Review error logs in reports

4. **Permission errors:**
   ```bash
   # Windows
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   
   # macOS/Linux
   chmod +x scripts/*.sh
   ```

### Debug Mode

```bash
npx playwright test --debug
```

## Test Data Management

### Username Generation
- **Format:** `user_<timestamp>`
- **Example:** `user_1695123456789`
- **Purpose:** Avoid conflicts between test runs

### Test Data Strategy
- **Dynamic:** Generated per test run
- **Isolated:** Each test creates its own data
- **Cleanup:** Automatic cleanup after test completion

## Continuous Integration

### GitHub Actions Example
```yaml
name: Test Suite
on: [push, pull_request]
jobs:
  playwright:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: cd playwright && npm install
      - run: cd playwright && npx playwright install
      - run: cd playwright && npm test
```

## Performance Considerations

### Test Execution Time
- **Playwright:** ~2-3 minutes for full suite
- **Parallel Execution:** Supported for faster execution

### Resource Usage
- **Memory:** ~200MB per browser instance
- **CPU:** Moderate usage during test execution
- **Network:** Minimal (site is lightweight)

## Best Practices

### Test Design
1. **Independent Tests:** Each test can run standalone
2. **Clear Assertions:** Specific, meaningful assertions
3. **Proper Waits:** Explicit waits for dynamic content
4. **Error Handling:** Graceful handling of failures

### Maintenance
1. **Regular Updates:** Keep dependencies current
2. **Code Review:** Review test code regularly
3. **Documentation:** Keep documentation updated
4. **Monitoring:** Monitor test stability

## Contributing

### Adding New Tests
1. Follow existing naming conventions
2. Add proper documentation
3. Include both positive and negative scenarios
4. Update test documentation

### Code Style
- **TypeScript:** ESLint configuration
- **Comments:** Clear, concise documentation

## Support

### Documentation
- **Test Plan:** See `TestPlan.md`
- **Test Cases:** See `AutomatedTests.md`
- **Issues:** See `IssueReport.md`

### Contact
- **Assessment:** Senior Test Engineer Technical Assessment
- **Date:** September 2025
- **Framework:** Playwright (TypeScript)

---

