# Issue Report - DemoBlaze E-commerce Website

## Summary

- **Environment:** Public DemoBlaze site (https://www.demoblaze.com/index.html)
- **Browsers:** Chromium (Playwright), Chrome, Firefox
- **Date of test run:** September 18, 2025
- **Test Engineer:** Senior Test Engineer Assessment

---

## Issues Found

### DEF-001 — Alert Dialog Handling Inconsistency

**Area:** Product detail → Add to cart  
**Severity:** Medium  
**Priority:** Medium  

**Description:**  
The "Add to cart" functionality shows inconsistent behavior with alert dialogs. Sometimes alerts appear immediately, sometimes with a delay, and occasionally not at all.

**Steps to Reproduce:**
1. Navigate to any product detail page
2. Click "Add to cart" button
3. Observe alert dialog behavior

**Expected:**  
Browser alert should appear consistently within 1-2 seconds confirming product addition.

**Actual:**  
- Alert appears inconsistently (sometimes immediately, sometimes delayed)
- Occasional timeout where no alert appears
- Alert text varies between "Product added" and "Product added to cart"

**Evidence:**  
- Test automation shows intermittent failures due to alert timing
- Manual testing confirms inconsistent behavior across different products

**Impact on Testing:**  
- Requires robust alert handling in automation (explicit waits, retries)
- May cause false test failures if not handled properly
- Affects user experience feedback

**Test Approach Adjustment:**  
- Implement explicit waits for alert presence
- Add retry mechanism for alert handling
- Use more robust dialog detection in automation

---

### DEF-002 — Cart Total Calculation Delay

**Area:** Cart management  
**Severity:** Low  
**Priority:** Low  

**Description:**  
Cart total does not update immediately after adding/removing items. There's a noticeable delay before the total reflects changes.

**Steps to Reproduce:**
1. Add a product to cart
2. Navigate to cart
3. Add another product
4. Observe total calculation timing

**Expected:**  
Cart total should update immediately when items are added/removed.

**Actual:**  
- Total updates with 1-2 second delay
- Visual feedback is not immediate
- May cause confusion for users

**Evidence:**  
- Manual testing shows consistent delay
- Automation tests need explicit waits for total updates

**Impact on Testing:**  
- Requires additional wait times in automation
- May affect user experience perception
- Not critical but affects polish

**Test Approach Adjustment:**  
- Add explicit waits for total updates in automation
- Consider this delay in test assertions
- Document as known limitation

---

### DEF-003 — Login Modal Validation Issues

**Area:** Authentication → Login  
**Severity:** High  
**Priority:** High  

**Description:**  
Login modal accepts empty credentials and shows inconsistent error messages. The validation is not robust enough.

**Steps to Reproduce:**
1. Click "Log in" button
2. Leave username and password fields empty
3. Click "Log in" button
4. Observe validation behavior

**Expected:**  
- Clear validation error for empty fields
- Consistent error messaging
- Proper field highlighting

**Actual:**  
- Sometimes accepts empty credentials
- Inconsistent error messages
- No visual indication of required fields
- Server-side validation appears to be the only check

**Evidence:**  
- Manual testing confirms inconsistent behavior
- Error messages vary between "User does not exist" and "Please fill out Username and Password"

**Impact on Testing:**  
- Critical security concern
- Affects user experience significantly
- Requires negative test cases for validation

**Test Approach Adjustment:**  
- Add comprehensive negative test cases
- Test various invalid input combinations
- Document as high-priority defect

---

### DEF-004 — Product Category Filtering Inconsistency

**Area:** Product navigation  
**Severity:** Medium  
**Priority:** Medium  

**Description:**  
Product categories sometimes show products from other categories, particularly when navigating quickly between categories.

**Steps to Reproduce:**
1. Click on "Phones" category
2. Quickly click on "Laptops" category
3. Observe if any phone products appear in laptop category

**Expected:**  
Each category should only show products belonging to that category.

**Actual:**  
- Occasional cross-category product display
- More noticeable when navigating quickly
- Products may persist from previous category

**Evidence:**  
- Manual testing shows intermittent occurrence
- More frequent on slower connections
- Affects product browsing experience

**Impact on Testing:**  
- May cause false test failures
- Affects user experience
- Requires careful test design

**Test Approach Adjustment:**  
- Add explicit waits between category navigation
- Verify category-specific content in tests
- Consider this in test stability

---

### DEF-005 — Place Order Form Field Validation

**Area:** Purchase flow → Place Order  
**Severity:** Medium  
**Priority:** Medium  

**Description:**  
Place Order form has inconsistent client-side validation. Some required fields are not properly validated before submission.

**Steps to Reproduce:**
1. Add product to cart
2. Click "Place Order"
3. Leave some required fields empty
4. Click "Purchase"
5. Observe validation behavior

**Expected:**  
- Clear validation errors for empty required fields
- Consistent validation across all fields
- Proper field highlighting

**Actual:**  
- Inconsistent validation behavior
- Some fields validated, others not
- Error messages vary
- Server-side validation appears inconsistent

**Evidence:**  
- Manual testing shows inconsistent behavior
- Different fields show different validation patterns
- Error messages are not user-friendly

**Impact on Testing:**  
- Affects purchase flow testing
- May cause user frustration
- Requires comprehensive validation testing

**Test Approach Adjustment:**  
- Add negative test cases for form validation
- Test all field combinations
- Document validation requirements

---

## Summary of Impact on Testing Approach

### High Priority Adjustments
1. **Robust Alert Handling:** Implement explicit waits and retry mechanisms for all alert interactions
2. **Enhanced Validation Testing:** Add comprehensive negative test cases for login and purchase forms
3. **Timing Considerations:** Account for delays in cart updates and category filtering

### Medium Priority Adjustments
1. **Wait Strategy:** Implement more sophisticated wait strategies for dynamic content
2. **Error Message Validation:** Test for consistent error messaging across the application
3. **Cross-Category Testing:** Add specific tests to verify category filtering integrity

### Low Priority Adjustments
1. **Performance Considerations:** Document timing issues for future performance testing
2. **User Experience Notes:** Document UX issues for product team consideration

## Recommendations

1. **Immediate Actions:**
   - Fix login validation issues (high priority)
   - Implement consistent alert handling
   - Add proper client-side validation to forms

2. **Testing Improvements:**
   - Add more robust wait strategies
   - Implement retry mechanisms for flaky elements
   - Create comprehensive negative test suites

3. **Long-term Considerations:**
   - Consider implementing proper error handling
   - Add user feedback mechanisms
   - Improve overall application responsiveness

## Test Environment Notes

- All issues were reproducible across both Chrome and Chromium browsers
- Issues appear to be consistent across different test runs
- Network conditions may affect some timing-related issues
- Site appears to be a demo/educational site, so some issues may be intentional

---

*This report documents issues found during the assessment period. All issues have been considered in the test automation design and approach.*
