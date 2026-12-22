# Product Catalog – Test Cases

## TC-CAT-01-01 – Display products with basic information

**Requirement:** CAT-01  
**Priority:** High  
**Type:** Positive

**Preconditions:**
- The application is available.

**Test Data:**
- N/A

**Steps:**
1. Open the application.
2. Navigate to the product catalog (if not displayed automatically).

**Expected Result:**
- Products are displayed in the catalog.
- Each product displays its basic information, including its name and price.

## TC-CAT-01-02 – Navigate between catalog pages

**Requirement:** CAT-01  
**Priority:** High  
**Type:** Positive

**Preconditions:**
- The application is available.
- The product catalog contains enough products to display multiple pages.

**Test Data:**
- N/A

**Steps:**
1. Open the application.
2. Navigate to the product catalog.
3. Select the next page using the pagination controls.

**Expected Result:**
- Products are displayed on the selected page.
- The displayed products correspond to the selected page.
- Each product displays its basic information, including its name and price.

## TC-CAT-02-01 – Search existing product

**Requirement:** CAT-02  
**Priority:** High  
**Type:** Positive

**Preconditions:**
- The application is available.
- Product "Combination Pliers" exists in the catalog.

**Test Data:**
- Search query: `combination`

**Steps:**
1. Open the application.
2. Locate the product search field.
3. Enter `combination`.
4. Click the Search button.

**Expected Result:**
- Product "Combination Pliers" is displayed in the search results.

---

## TC-CAT-02-02 – Search nonexistent product

**Requirement:** CAT-02, CAT-06  
**Priority:** Medium  
**Type:** Negative

**Preconditions:**
- The application is available.
- Product `XYZ123` does not exist in the catalog.

**Test Data:**
- Search query: `xyz123`

**Steps:**
1. Open the application.
2. Locate the product search field.
3. Enter `xyz123`.
4. Click the Search button.

**Expected Result:**
- No products are displayed in the results.
- The application informs the user that no matching products were found.

---

## TC-CAT-02-03 – Case-insensitive product search

**Requirement:** CAT-02  
**Priority:** Medium  
**Type:** Positive

**Preconditions:**
- The application is available.
- Product "Combination Pliers" exists in the catalog.

**Test Data:**
- Search query: `cOmBiNaTiOn`

**Steps:**
1. Open the application.
2. Locate the product search field.
3. Enter `cOmBiNaTiOn`.
4. Click the Search button.

**Expected Result:**
- Product "Combination Pliers" is displayed.
- Search results are independent of letter case.

---

## Test Case Template

**ID:**  
**Requirement:**  
**Priority:**  
**Type:**  

**Preconditions:**

**Test Data:**

**Steps:**
1.

**Expected Result:**
