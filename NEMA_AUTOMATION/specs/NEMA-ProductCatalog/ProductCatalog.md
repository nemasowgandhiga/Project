# NEMA Product Catalog & Storefront Management - E2E Test Plan

---

## User Story

**As an Admin user**, I want to manage products in the catalog and ensure they are visible in both the Admin portal and the Standards Store, **so that** customers can discover and purchase published products while maintaining proper visibility controls for draft and archived items.

---

## Acceptance Criteria

### AC1: Storefront Product Visibility
- Only products with `productStatus = Published` are visible in the storefront
- Direct access to Draft or Archived products is blocked
- Product listing APIs exclude Draft and Archived products
- Related products exclude Archived supplements
- Blocked access returns appropriate error (404 or Forbidden)

### AC2: Admin Product List Management
- Custom widget displays products with columns: Product Short Title, Product Type, Product ID, Status
- Status column displays badges for Draft and Published states
- Status column is filterable
- All columns are sortable
- Pagination defaults to 20 items per page
- Widget displays `document_type` from metadata

### AC3: Product Status Management
- Published products are visible in storefront and available for purchase
- Draft products are hidden from storefront search and not purchasable
- Archived products are hidden from checkout and displayed as "Not Available"
- Only Published products are sellable

### AC4: Create Product - Standard Type
- Admin can create a Standard product with all required fields
- Product Type can be set to Standard, Redline, Amendment, or White Paper
- Standard products display Categories and Tags fields
- Product ID is auto-generated and read-only
- Document ID supports alphanumeric and special characters

### AC5: Create Product - Supplemental Document Type
- Non-Standard products (Redline, Amendment, White Paper) must be associated with a parent Standard
- Category and Tag fields are hidden for Supplemental Documents
- Supplemental products inherit Categories and Tags from parent Standard
- Supplemental Documents appear in the parent Standard's "Supplemental Documents" section

### AC6: Product Variants and Pricing
- Each product has variants for Format (PDF, Printed Edition) and Language (English default)
- Each variant has pricing for Members and Non-members
- Each variant includes Member Comp and Non-member Comp toggles
- If variant price = $0.00, Comp toggle is automatically enabled

### AC7: Admin Product Detail Page
- Admin can review and edit product details
- All required fields are displayed and editable
- Supplemental Documents section displays associated non-standard products (for Standard products only)
- Product status badge displays Catalog Status (productStatus)
- "Save as Draft" button is visible in create mode and when editing Draft products

### AC8: Comped Product Pricing Support
- Variants API accepts $0.00 pricing
- Standards Product API includes `isNonMemberComped`
- Variant response includes `memberComped` and `nonMemberComped` flags
- Existing pricing behavior remains unchanged

### AC9: Storefront Search and Auto-suggestion
- Users can search for products in the Standards Store
- Auto-suggestion displays matching products as user types
- Clicking auto-suggestion navigates to the product details page
- Only Published products appear in search results

---

## Test Scenarios

### Category 1: Admin Authentication and Navigation

#### [TC001] Admin Login - Successful Authentication
**Covers:** Foundation for all admin test cases

**Preconditions:**
- Admin portal URL is accessible
- Valid admin credentials are available (username: sowgandhiga.nair@nema.org, password: cei#2025#)

**Steps:**
1. Navigate to Admin Portal URL
2. Enter username "sowgandhiga.nair@nema.org" in the username field
3. Enter password "cei#2025#" in the password field
4. Click the "Login" or "Sign In" button

**Expected Result:**
- User is successfully authenticated
- User is redirected to the Admin dashboard/home page
- Admin navigation menu is visible

---

### Category 2: Product Creation - Standard Type

#### [TC002] Create Standard Product with Published Status - Full Flow
**Covers:** AC4, AC6, AC7

**Preconditions:**
- Admin user is logged in
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "Standard" from dropdown
3. Select one or more Categories from multi-select dropdown
4. Select one or more Tags (e.g., "Built Environment", "Grid")
5. Enter Document ID: "NEMA BC 100"
6. Enter Product Subtitle/Short Title: "NEMA BC 100-2026"
7. Enter Product Title: "NEMA Busbar and Cable Specifications - Edition 100"
8. Enter Short Description: "Comprehensive specifications for busbar and cable systems"
9. Enter Long Description: "This standard provides detailed specifications, testing procedures, and safety requirements for busbar and cable systems used in industrial and commercial applications."
10. Enter Owner: "NEMA Engineering"
11. Select Publication Date using date picker
12. Enter Number of Pages: "150"
13. Enter File Size: "5.2 MB"
14. In Variants section, verify Format options display: "PDF (Immediate Download)" and "Printed Edition (Ships in 2-5 Business Days)"
15. In Variants section, verify Language is set to "English" (default)
16. Enter Member pricing for PDF variant: "$50.00"
17. Enter Non-member pricing for PDF variant: "$100.00"
18. Enter Member pricing for Printed Edition: "$75.00"
19. Enter Non-member pricing for Printed Edition: "$125.00"
20. Set Status to "Published"
21. Click "Save" or "Publish" button

**Expected Result:**
- Product is created successfully
- Confirmation message is displayed
- Product ID is auto-generated and visible (read-only)
- All entered data is saved correctly
- Product appears in the Admin Product List with Status badge showing "Published"

---

#### [TC003] Create Standard Product with Draft Status
**Covers:** AC4, AC7

**Preconditions:**
- Admin user is logged in
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "Standard"
3. Select at least one Category
4. Select at least one Tag
5. Enter Document ID: "NEMA DRAFT 001"
6. Enter Product Subtitle/Short Title: "NEMA DRAFT 001-2026"
7. Enter Product Title: "NEMA Draft Standard for Testing"
8. Enter Short Description: "Draft standard for testing purposes"
9. Enter Long Description: "This is a draft standard used for testing the product creation and visibility workflows."
10. Enter Owner: "NEMA Testing"
11. Select Publication Date
12. Enter Number of Pages: "50"
13. Enter File Size: "2.1 MB"
14. Enter pricing for both variants (Member and Non-member)
15. Set Status to "Draft"
16. Click "Save as Draft" button

**Expected Result:**
- Product is created successfully with Draft status
- "Save as Draft" button is visible and functional
- Product appears in Admin Product List with Status badge showing "Draft"
- Product is NOT visible in the storefront

---

#### [TC004] Create Standard Product with Comped Pricing (Zero Dollar)
**Covers:** AC4, AC6, AC8

**Preconditions:**
- Admin user is logged in
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "Standard"
3. Enter all required product details (Document ID, Title, Descriptions, etc.)
4. Select Categories and Tags
5. Enter Member pricing for PDF variant: "$0.00"
6. Verify Member Comp toggle is automatically enabled
7. Enter Non-member pricing for PDF variant: "$0.00"
8. Verify Non-member Comp toggle is automatically enabled
9. Enter Member pricing for Printed Edition: "$0.00"
10. Enter Non-member pricing for Printed Edition: "$0.00"
11. Verify all Comp toggles are automatically enabled
12. Set Status to "Published"
13. Click "Save" button

**Expected Result:**
- Product is created successfully
- All Comp toggles are automatically enabled when price is $0.00
- Product displays as free/comped in both admin and storefront
- `isNonMemberComped` flag is set correctly in API response
- Variant response includes `memberComped: true` and `nonMemberComped: true`

---

### Category 3: Product Creation - Supplemental Document Type

#### [TC005] Create Supplemental Document (Amendment) Linked to Parent Standard
**Covers:** AC5, AC7

**Preconditions:**
- Admin user is logged in
- At least one Published Standard product exists (e.g., "NEMA BC 100-2026")
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "Amendment"
3. Verify that Categories and Tags fields are hidden
4. Search for and select Parent Standard using Subtitle/Short Title: "NEMA BC 100-2026"
5. Enter Document ID: "NEMA BC 100 AMD 1"
6. Enter Product Subtitle/Short Title: "NEMA BC 100 Amendment 1"
7. Enter Product Title: "Amendment 1 to NEMA BC 100-2026"
8. Enter Short Description: "First amendment to NEMA BC 100 standard"
9. Enter Long Description: "This amendment updates section 5.3 of the base standard with revised safety requirements."
10. Enter Owner: "NEMA Engineering"
11. Select Publication Date
12. Enter Number of Pages: "10"
13. Enter File Size: "0.5 MB"
14. Enter pricing for variants
15. Set Status to "Published"
16. Click "Save" button

**Expected Result:**
- Supplemental Document is created successfully
- Categories and Tags fields are not displayed during creation
- Product inherits Categories and Tags from parent Standard "NEMA BC 100-2026"
- Amendment appears in the parent Standard's "Supplemental Documents" section
- Supplemental Documents table displays: Product Name, Product Type (Amendment), Product ID, Status

---

#### [TC006] Create Supplemental Document (White Paper) Linked to Parent Standard
**Covers:** AC5, AC7

**Preconditions:**
- Admin user is logged in
- At least one Published Standard product exists
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "White Paper"
3. Verify that Categories and Tags fields are hidden
4. Search for and select Parent Standard
5. Enter Document ID: "NEMA WP 001"
6. Enter Product Subtitle/Short Title: "NEMA White Paper 001"
7. Enter Product Title: "Best Practices for Implementation"
8. Enter Short Description: "White paper on implementation best practices"
9. Enter Long Description: "This white paper provides guidance and best practices for implementing the requirements of the associated standard."
10. Enter remaining required fields (Owner, Publication Date, Pages, File Size)
11. Enter pricing for variants
12. Set Status to "Published"
13. Click "Save" button

**Expected Result:**
- White Paper is created successfully and linked to parent Standard
- Product inherits Categories and Tags from parent
- White Paper appears in parent Standard's Supplemental Documents section

---

#### [TC007] Create Supplemental Document (Redline) Linked to Parent Standard
**Covers:** AC5, AC7

**Preconditions:**
- Admin user is logged in
- At least one Published Standard product exists
- Admin is on the Products page

**Steps:**
1. Click "Create Product" button
2. Select Type = "Redline"
3. Verify that Categories and Tags fields are hidden
4. Search for and select Parent Standard
5. Enter Document ID: "NEMA BC 100 REDLINE"
6. Enter Product Subtitle/Short Title: "NEMA BC 100 Redline Version"
7. Enter Product Title: "NEMA BC 100 with Tracked Changes"
8. Enter Short Description: "Redline version showing all changes"
9. Enter Long Description: "This redline document displays all changes made in the latest revision with markup annotations."
10. Enter remaining required fields
11. Enter pricing for variants
12. Set Status to "Published"
13. Click "Save" button

**Expected Result:**
- Redline document is created successfully and linked to parent Standard
- Product inherits Categories and Tags from parent
- Redline appears in parent Standard's Supplemental Documents section

---

### Category 4: Admin Product List Management

#### [TC008] View and Verify Admin Product List with All Columns
**Covers:** AC2

**Preconditions:**
- Admin user is logged in
- Multiple products exist with different types and statuses
- Admin navigates to Products page

**Steps:**
1. Navigate to the Products page in Admin portal
2. Verify the product list displays the following columns: Product Short Title, Product Type, Product ID, Status
3. Verify Status column displays badges for products
4. Identify a product with "Draft" status and verify badge color/styling
5. Identify a product with "Published" status and verify badge color/styling
6. Verify pagination is displayed
7. Check the default pagination setting (should be 20 items per page)

**Expected Result:**
- Product list displays custom widget (not default OOB list)
- All four columns are visible: Product Short Title, Product Type, Product ID, Status
- Status badges are displayed correctly for Draft and Published states
- Pagination shows 20 items per page by default
- Widget displays `document_type` from metadata in Product Type column

---

#### [TC009] Filter Products by Status
**Covers:** AC2

**Preconditions:**
- Admin user is logged in
- Products exist with different statuses (Draft, Published, Archived)
- Admin is on Products page

**Steps:**
1. Navigate to the Products page
2. Locate the Status column filter option
3. Apply filter to show only "Draft" products
4. Verify only Draft products are displayed
5. Clear the filter
6. Apply filter to show only "Published" products
7. Verify only Published products are displayed
8. Clear the filter
9. Apply filter to show only "Archived" products (if applicable)
10. Verify only Archived products are displayed

**Expected Result:**
- Status filter is functional and accessible
- Filtering by "Draft" shows only Draft products
- Filtering by "Published" shows only Published products
- Filtering by "Archived" shows only Archived products
- Product list updates correctly based on selected filter

---

#### [TC010] Sort Products by All Columns
**Covers:** AC2

**Preconditions:**
- Admin user is logged in
- Multiple products exist
- Admin is on Products page

**Steps:**
1. Navigate to the Products page
2. Click on "Product Short Title" column header to sort ascending
3. Verify products are sorted alphabetically A-Z by Short Title
4. Click "Product Short Title" column header again to sort descending
5. Verify products are sorted Z-A
6. Click "Product Type" column header to sort by type
7. Verify products are grouped/sorted by type
8. Click "Product ID" column header to sort by ID
9. Verify products are sorted by ID
10. Click "Status" column header to sort by status
11. Verify products are sorted by status (e.g., Archived, Draft, Published)

**Expected Result:**
- All columns are sortable (clickable column headers)
- Sorting works correctly for each column in both ascending and descending order
- Visual indicator (arrow/icon) shows current sort direction

---

### Category 5: Admin Product Detail Page

#### [TC011] View Product Details for Standard Product
**Covers:** AC7

**Preconditions:**
- Admin user is logged in
- A Standard product exists and is Published
- Admin is on Products page

**Steps:**
1. Navigate to Products page
2. Click on a Standard product from the list to open its detail page
3. Verify Product ID is displayed (read-only)
4. Verify Document ID is displayed
5. Verify Product Short Title is displayed
6. Verify Product Title is displayed
7. Verify Short Description is displayed
8. Verify Long Description is displayed
9. Verify Owner, Publication Date, Number of Pages, File Size are displayed
10. Verify Supplemental Documents section is visible
11. If supplemental documents exist, verify table displays: Product Name, Product Type, Product ID, Status
12. If no supplemental documents exist, verify message: "No supplemental documents available"
13. Verify product status badge displays "Published"
14. Verify Catalog Status (productStatus) is shown

**Expected Result:**
- All product details are displayed correctly
- Product ID is read-only
- Supplemental Documents section is visible for Standard products
- Status badge displays current status correctly
- All fields match the data entered during creation

---

#### [TC012] Edit Product Details and Verify Save
**Covers:** AC7

**Preconditions:**
- Admin user is logged in
- A product exists (any type)
- Admin is on Product Detail page for that product

**Steps:**
1. Navigate to a product's detail page
2. Click "Edit" button (if separate from detail view)
3. Modify Product Title by adding " - Updated"
4. Modify Short Description
5. Update Number of Pages
6. Verify Modified Date field is now visible (was hidden on initial creation)
7. Click "Save" button
8. Verify confirmation message is displayed

**Expected Result:**
- Product details are editable
- Modified Date field becomes visible in edit mode
- Changes are saved successfully
- Confirmation message confirms the save
- Updated values are displayed on the detail page

---

#### [TC013] View Supplemental Documents Section for Standard with Multiple Supplements
**Covers:** AC5, AC7

**Preconditions:**
- Admin user is logged in
- A Standard product exists with at least 2-3 supplemental documents (Amendment, White Paper, Redline)
- Admin is on Product Detail page for the Standard product

**Steps:**
1. Navigate to the Standard product's detail page
2. Scroll to the Supplemental Documents section
3. Verify the section header displays "Supplemental Documents"
4. Verify the table is displayed with columns: Product Name, Product Type, Product ID, Status
5. Count the number of supplemental documents listed
6. Verify each supplement shows correct Product Type (Amendment, White Paper, or Redline)
7. Verify each supplement shows correct Status
8. Click on one of the supplemental documents to navigate to its detail page
9. Verify the detail page displays the supplemental document information
10. Verify "Parent Standard ID" is displayed (instead of Document ID for supplementals)

**Expected Result:**
- Supplemental Documents section displays all associated non-standard products
- Table columns are correct and populated
- Product Types are displayed correctly (Amendment, White Paper, Redline)
- Status for each supplement is visible
- Navigation to supplement detail page works
- Supplemental document detail page shows Parent Standard ID

---

### Category 6: Product Status Management and Visibility

#### [TC014] Verify Published Product Visibility in Storefront
**Covers:** AC1, AC3, AC9

**Preconditions:**
- A Standard product exists with Status = "Published"
- Product has been saved in Admin portal
- User has access to Standards Store (public or member)

**Steps:**
1. Note the Product Short Title of the Published product from Admin portal
2. Navigate to the Standards Store (storefront) URL
3. Verify the homepage loads successfully
4. Locate the search bar
5. Enter a keyword from the Published product's title in the search bar
6. Verify auto-suggestion dropdown appears
7. Verify the Published product appears in auto-suggestions
8. Click on the auto-suggested product from the dropdown
9. Verify navigation to the product details page
10. Verify product title, description, and pricing are displayed
11. Verify "Add to Cart" or "Purchase" option is available

**Expected Result:**
- Published product is visible in storefront search
- Auto-suggestion displays the product as user types
- Clicking auto-suggestion navigates to correct product detail page
- Product is available for purchase
- All product details are displayed correctly on storefront

---

#### [TC015] Verify Draft Product is Hidden from Storefront
**Covers:** AC1, AC3

**Preconditions:**
- A Standard product exists with Status = "Draft"
- Product details are known (Product Short Title, Product ID)
- User has access to Standards Store

**Steps:**
1. Note the Product Short Title and Product ID of the Draft product
2. Navigate to the Standards Store (storefront) URL
3. Enter the exact product title in the search bar
4. Verify the Draft product does NOT appear in search results
5. Verify the Draft product does NOT appear in auto-suggestions
6. Attempt to access the product directly via URL (if URL pattern is known): `/products/{product-id}`
7. Verify access is blocked
8. Verify appropriate error message is displayed (404 Not Found or Forbidden)

**Expected Result:**
- Draft product is NOT visible in storefront search
- Draft product does NOT appear in auto-suggestions
- Direct URL access to Draft product is blocked
- Error message (404 or Forbidden) is displayed
- Product is not purchasable from storefront

---

#### [TC016] Verify Archived Product is Hidden from Checkout
**Covers:** AC1, AC3

**Preconditions:**
- A Standard product exists with Status = "Archived"
- Product details are known
- User has access to Standards Store

**Steps:**
1. Note the Product Short Title and Product ID of the Archived product
2. Navigate to the Standards Store
3. Search for the Archived product using keywords from its title
4. Verify the product does NOT appear in search results
5. Verify the product does NOT appear in auto-suggestions
6. Attempt direct URL access to the product (if applicable)
7. Verify product is displayed as "Not Available" (if accessible)
8. Verify "Add to Cart" button is disabled or not displayed
9. Verify product cannot be added to cart or purchased

**Expected Result:**
- Archived product is hidden from checkout flow
- Product is excluded from public search
- If product page is accessible, it displays "Not Available" status
- Product cannot be purchased
- Archived status prevents adding to cart

---

#### [TC017] Change Product Status from Draft to Published and Verify Visibility
**Covers:** AC3, AC7

**Preconditions:**
- Admin user is logged in
- A product exists with Status = "Draft"
- Admin is on the product's detail page

**Steps:**
1. Navigate to the Draft product's detail page in Admin portal
2. Verify current Status badge shows "Draft"
3. Click "Edit" button
4. Change Status from "Draft" to "Published"
5. Click "Save" or "Publish" button
6. Verify confirmation message
7. Verify Status badge now shows "Published"
8. Navigate to Standards Store (storefront)
9. Search for the product using its title
10. Verify the product now appears in search results
11. Verify the product appears in auto-suggestions
12. Click on the product to navigate to its detail page
13. Verify product is available for purchase

**Expected Result:**
- Status is successfully changed from Draft to Published
- Status badge updates to show "Published"
- Product becomes visible in storefront immediately after status change
- Product appears in search and auto-suggestions
- Product is available for purchase

---

#### [TC018] Change Product Status from Published to Archived and Verify Visibility
**Covers:** AC3, AC7

**Preconditions:**
- Admin user is logged in
- A product exists with Status = "Published"
- Admin is on the product's detail page

**Steps:**
1. Navigate to the Published product's detail page in Admin portal
2. Verify current Status badge shows "Published"
3. Click "Edit" button
4. Change Status from "Published" to "Archived"
5. Click "Save" button
6. Verify confirmation message
7. Verify Status badge now shows "Archived"
8. Navigate to Standards Store (storefront)
9. Search for the product using its title
10. Verify the product does NOT appear in search results
11. Attempt to access product via direct URL (if applicable)
12. Verify product is displayed as "Not Available" or access is blocked
13. Verify product cannot be purchased

**Expected Result:**
- Status is successfully changed from Published to Archived
- Status badge updates to show "Archived"
- Product is immediately hidden from storefront search
- Product displays "Not Available" status if accessible
- Product cannot be purchased

---

### Category 7: Storefront Search and Auto-Suggestion

#### [TC019] Search for Product in Storefront with Auto-Suggestion
**Covers:** AC9

**Preconditions:**
- Multiple Published products exist in the catalog
- User has access to Standards Store
- At least one product has "NEMA" in its title

**Steps:**
1. Navigate to Standards Store URL
2. Locate the search bar on the homepage or header
3. Click in the search bar to focus
4. Type "NEMA" character by character
5. Verify auto-suggestion dropdown appears after typing (after 2-3 characters)
6. Verify multiple product suggestions are displayed
7. Verify each suggestion shows product title or short title
8. Verify suggestions update as more characters are typed
9. Continue typing to narrow results: "NEMA BC"
10. Verify auto-suggestions are filtered to match "NEMA BC"
11. Observe the list of suggested products

**Expected Result:**
- Auto-suggestion dropdown appears as user types
- Suggestions display after typing 2-3 characters
- Multiple matching products are shown
- Suggestions update dynamically as user types more characters
- Only Published products appear in auto-suggestions
- Suggestions are relevant to the search query

---

#### [TC020] Click Auto-Suggestion to Navigate to Product Detail Page
**Covers:** AC9

**Preconditions:**
- Published products exist in the catalog
- User is on Standards Store
- Auto-suggestion feature is functional

**Steps:**
1. Navigate to Standards Store URL
2. Click in the search bar
3. Type a keyword that matches a Published product (e.g., "NEMA BC 100")
4. Wait for auto-suggestion dropdown to appear
5. Verify the target product "NEMA BC 100-2026" appears in the suggestions
6. Hover over the suggestion to highlight it
7. Click on the "NEMA BC 100-2026" suggestion
8. Verify navigation occurs to the product detail page
9. Verify the product detail page displays the correct product
10. Verify product title matches "NEMA BC 100-2026"
11. Verify product description is displayed
12. Verify pricing information is shown
13. Verify "Add to Cart" or "Purchase" button is available

**Expected Result:**
- Clicking auto-suggestion navigates to the product detail page
- Correct product detail page is loaded
- Product title, description, and pricing are displayed
- Product is available for purchase
- URL reflects the product detail page route

---

#### [TC021] Search for Non-Existent Product
**Covers:** AC9

**Preconditions:**
- User is on Standards Store
- User has access to search functionality

**Steps:**
1. Navigate to Standards Store URL
2. Click in the search bar
3. Type a search query that does not match any product: "XYZZZZZ12345"
4. Wait for auto-suggestion response
5. Verify auto-suggestion dropdown displays "No results found" or similar message
6. Press Enter to execute the search
7. Verify the search results page displays "No products found" or similar message

**Expected Result:**
- Auto-suggestion indicates no matching products
- Search results page shows appropriate "No results" message
- No products are displayed
- User is not presented with unrelated products

---

### Category 8: Related Products and Supplemental Document Rules

#### [TC022] Verify Archived Products Cannot Be Related
**Covers:** AC7 (Business Rule: Products with Status = Archived cannot be related)

**Preconditions:**
- Admin user is logged in
- A Standard product exists (Product A)
- Another product exists with Status = "Archived" (Product B)
- Admin is on Product A's detail page

**Steps:**
1. Navigate to Product A's detail page
2. Scroll to "Related Products" section
3. Click "Add Related Product" or similar button
4. Search for Product B (Archived product) in the related products picker
5. Verify Product B does NOT appear in the search results
6. Verify only Published or Draft products are available for selection
7. Cancel the related product addition

**Expected Result:**
- Archived products are excluded from the related products picker
- Only products with Status = Published or Draft can be selected as related
- System enforces the business rule preventing Archived products from being related

---

#### [TC023] Verify Standard Product Does Not Appear in Supplemental Documents Section
**Covers:** AC5 (Rule: If Type = Standard, product does not appear in any Supplemental Documents section)

**Preconditions:**
- Admin user is logged in
- Multiple Standard products exist (Product A and Product B)
- Admin is on Product A's detail page

**Steps:**
1. Navigate to Product A's detail page (Type = Standard)
2. Scroll to the Supplemental Documents section
3. Verify the section exists
4. Verify Product B (also Type = Standard) does NOT appear in this section
5. Verify only non-Standard products (Amendment, White Paper, Redline) appear
6. Navigate to Product B's detail page
7. Verify Product A does NOT appear in Product B's Supplemental Documents section

**Expected Result:**
- Standard products never appear in the Supplemental Documents section of other products
- Supplemental Documents section displays only non-Standard products (Type ≠ Standard)
- Business rule is enforced: Standard products cannot be supplemental documents

---

### Category 9: Comped Product Pricing Validation

#### [TC024] Verify Comped Product API Response
**Covers:** AC8

**Preconditions:**
- Admin user is logged in
- A product exists with $0.00 pricing for all variants
- Member Comp and Non-member Comp toggles are enabled
- Product is Published

**Steps:**
1. Create or identify a product with $0.00 pricing for all variants
2. Verify Member Comp and Non-member Comp toggles are enabled
3. Save the product
4. Access the product via Standards Product API endpoint (e.g., GET /api/products/{product-id})
5. Verify API response includes `isNonMemberComped` field
6. Verify `isNonMemberComped` value is `true`
7. Access the variants API endpoint (e.g., GET /api/products/{product-id}/variants)
8. For each variant in the response, verify the presence of `memberComped` field
9. Verify `memberComped` is set to `true`
10. For each variant, verify the presence of `nonMemberComped` field
11. Verify `nonMemberComped` is set to `true`

**Expected Result:**
- Standards Product API includes `isNonMemberComped: true`
- Variant API response includes `memberComped: true` for all variants
- Variant API response includes `nonMemberComped: true` for all variants
- API correctly reflects the comped pricing configuration

---

#### [TC025] Verify Non-Comped Product API Response
**Covers:** AC8

**Preconditions:**
- A product exists with non-zero pricing for variants
- Member Comp and Non-member Comp toggles are NOT enabled
- Product is Published

**Steps:**
1. Create or identify a product with standard pricing (e.g., Member: $50, Non-member: $100)
2. Verify Member Comp and Non-member Comp toggles are disabled
3. Save the product
4. Access the product via Standards Product API
5. Verify `isNonMemberComped` is `false` or not present
6. Access the variants API endpoint
7. For each variant, verify `memberComped` is `false`
8. For each variant, verify `nonMemberComped` is `false`
9. Verify pricing values are correctly returned (e.g., `memberPrice: 50.00`, `nonMemberPrice: 100.00`)

**Expected Result:**
- API correctly reflects non-comped pricing
- `isNonMemberComped` is `false` or not included
- `memberComped` is `false` for all variants
- `nonMemberComped` is `false` for all variants
- Pricing behavior remains unchanged for non-comped products

---

### Category 10: Admin UI Improvements

#### [TC026] Verify Medusa Core Fields Are Hidden
**Covers:** AC7 (Hide Medusa core fields: Description, Subtitle, Handle)

**Preconditions:**
- Admin user is logged in
- Admin is creating a new product or editing an existing product

**Steps:**
1. Navigate to the Create Product page or edit an existing product
2. Scroll through all visible fields on the form
3. Verify "Description" field (Medusa core) is NOT visible
4. Verify "Subtitle" field (Medusa core) is NOT visible
5. Verify "Handle" field (Medusa core) is NOT visible
6. Verify custom fields are visible: Product Short Title, Short Description, Long Description
7. Complete product creation/edit with available fields
8. Save the product

**Expected Result:**
- Medusa core fields (Description, Subtitle, Handle) are hidden from the UI
- Custom product fields (Product Short Title, Short Description, Long Description) are displayed
- No regressions in product creation/edit workflow
- All required fields are accessible and functional

---

#### [TC027] Verify Save as Draft Button Visibility
**Covers:** AC7 (Save as Draft button visible in create mode and when editing Draft products)

**Preconditions:**
- Admin user is logged in

**Steps:**
1. Navigate to Create Product page
2. Verify "Save as Draft" button is visible on the form
3. Enter minimum required fields for a product
4. Click "Save as Draft" button
5. Verify product is saved with Status = "Draft"
6. Navigate back to Products list
7. Open the Draft product for editing
8. Verify "Save as Draft" button is still visible in edit mode
9. Make a change to the product
10. Click "Save as Draft"
11. Verify changes are saved and Status remains "Draft"
12. Change Status to "Published" and save
13. Open the Published product for editing
14. Verify "Save as Draft" button behavior (may be replaced with "Save" or "Update")

**Expected Result:**
- "Save as Draft" button is visible in create mode
- "Save as Draft" button is visible when editing Draft products
- Button functions correctly to save products with Draft status
- Button behavior adjusts appropriately for Published products

---

### Category 11: End-to-End Complete Workflow

#### [TC028] Complete E2E Flow - Create Standard Product and Verify Storefront Visibility
**Covers:** AC1, AC3, AC4, AC6, AC7, AC9

**Preconditions:**
- Admin user has valid login credentials
- Standards Store URL is accessible

**Steps:**
1. Navigate to Admin Portal URL
2. Login with username: sowgandhiga.nair@nema.org and password: cei#2025#
3. Navigate to Products page
4. Click "Create Product"
5. Select Type = "Standard"
6. Select Categories: "Built Environment"
7. Select Tags: "Grid"
8. Enter Document ID: "NEMA E2E 001"
9. Enter Product Subtitle: "NEMA E2E 001-2026"
10. Enter Product Title: "NEMA End-to-End Test Product"
11. Enter Short Description: "Product created for E2E testing"
12. Enter Long Description: "This product validates the complete workflow from creation to storefront visibility."
13. Enter Owner: "NEMA QA"
14. Select Publication Date: Current date
15. Enter Number of Pages: "100"
16. Enter File Size: "3.5 MB"
17. Enter Member pricing for PDF: "$45.00"
18. Enter Non-member pricing for PDF: "$90.00"
19. Enter Member pricing for Printed Edition: "$65.00"
20. Enter Non-member pricing for Printed Edition: "$110.00"
21. Set Status to "Published"
22. Click "Save" button
23. Verify product is created and Product ID is generated
24. Navigate to Admin Product List
25. Verify product "NEMA E2E 001-2026" appears in the list
26. Verify Status badge shows "Published"
27. Click on the product to open Admin Product Detail Page
28. Verify all product details are displayed correctly
29. Open a new browser tab/window
30. Navigate to Standards Store URL
31. In the search bar, type "NEMA E2E"
32. Verify auto-suggestion dropdown appears
33. Verify "NEMA E2E 001-2026" appears in the suggestions
34. Click on the auto-suggestion for "NEMA E2E 001-2026"
35. Verify navigation to the product detail page
36. Verify product title, description, and pricing are displayed
37. Verify "Add to Cart" or "Purchase" button is available

**Expected Result:**
- Complete workflow executes successfully from login to storefront verification
- Product is created with all details
- Product appears in Admin Product List
- Product details are visible in Admin Product Detail Page
- Product is searchable and visible in Standards Store
- Auto-suggestion displays the product
- Product detail page is accessible from storefront
- Product is available for purchase

---

#### [TC029] Complete E2E Flow - Create Draft Product and Verify Hidden from Storefront
**Covers:** AC1, AC3, AC4, AC7

**Preconditions:**
- Admin user has valid login credentials
- Standards Store URL is accessible

**Steps:**
1. Navigate to Admin Portal URL
2. Login with username: sowgandhiga.nair@nema.org and password: cei#2025#
3. Navigate to Products page
4. Click "Create Product"
5. Select Type = "Standard"
6. Enter all required product details with Document ID: "NEMA DRAFT E2E"
7. Enter Product Subtitle: "NEMA DRAFT E2E-2026"
8. Enter Product Title: "NEMA Draft E2E Test Product"
9. Complete all other required fields
10. Set Status to "Draft"
11. Click "Save as Draft"
12. Verify product is created with Draft status
13. Navigate to Admin Product List
14. Verify "NEMA DRAFT E2E-2026" appears with Status badge "Draft"
15. Open a new browser tab/window
16. Navigate to Standards Store URL
17. In the search bar, type "NEMA DRAFT E2E"
18. Verify the Draft product does NOT appear in auto-suggestions
19. Press Enter to execute search
20. Verify the Draft product does NOT appear in search results

**Expected Result:**
- Draft product is created successfully
- Product appears in Admin Product List with Draft status
- Draft product is NOT visible in storefront search
- Draft product does NOT appear in auto-suggestions
- Visibility controls work correctly for Draft products

---

#### [TC030] Complete E2E Flow - Create Supplemental Document and Verify in Parent Standard
**Covers:** AC5, AC7

**Preconditions:**
- Admin user has valid login credentials
- A Published Standard product exists (e.g., "NEMA E2E 001-2026" from TC028)

**Steps:**
1. Navigate to Admin Portal URL
2. Login with username: sowgandhiga.nair@nema.org and password: cei#2025#
3. Navigate to Products page
4. Click "Create Product"
5. Select Type = "Amendment"
6. Search for and select Parent Standard: "NEMA E2E 001-2026"
7. Enter Document ID: "NEMA E2E 001 AMD"
8. Enter Product Subtitle: "NEMA E2E 001 Amendment"
9. Enter Product Title: "Amendment to NEMA E2E 001"
10. Enter Short Description: "Amendment for E2E testing"
11. Enter Long Description: "This amendment is created to test supplemental document workflows."
12. Complete all other required fields
13. Set Status to "Published"
14. Click "Save"
15. Verify Amendment is created successfully
16. Navigate to Admin Product List
17. Verify the Amendment appears in the list
18. Navigate to the parent Standard product "NEMA E2E 001-2026" detail page
19. Scroll to Supplemental Documents section
20. Verify the Amendment "NEMA E2E 001 Amendment" appears in the table
21. Verify table shows: Product Name, Product Type (Amendment), Product ID, Status (Published)

**Expected Result:**
- Supplemental Document (Amendment) is created successfully
- Amendment is linked to parent Standard
- Amendment inherits Categories and Tags from parent
- Amendment appears in parent Standard's Supplemental Documents section
- Supplemental Documents table displays correct information

---

## Traceability Matrix

| Test Case ID | Acceptance Criteria Covered |
|--------------|----------------------------|
| TC001 | Foundation for all admin scenarios |
| TC002 | AC4, AC6, AC7 |
| TC003 | AC4, AC7 |
| TC004 | AC4, AC6, AC8 |
| TC005 | AC5, AC7 |
| TC006 | AC5, AC7 |
| TC007 | AC5, AC7 |
| TC008 | AC2 |
| TC009 | AC2 |
| TC010 | AC2 |
| TC011 | AC7 |
| TC012 | AC7 |
| TC013 | AC5, AC7 |
| TC014 | AC1, AC3, AC9 |
| TC015 | AC1, AC3 |
| TC016 | AC1, AC3 |
| TC017 | AC3, AC7 |
| TC018 | AC3, AC7 |
| TC019 | AC9 |
| TC020 | AC9 |
| TC021 | AC9 |
| TC022 | AC7 (Business Rule) |
| TC023 | AC5 (Business Rule) |
| TC024 | AC8 |
| TC025 | AC8 |
| TC026 | AC7 (UI Improvement) |
| TC027 | AC7 (UI Improvement) |
| TC028 | AC1, AC3, AC4, AC6, AC7, AC9 |
| TC029 | AC1, AC3, AC4, AC7 |
| TC030 | AC5, AC7 |

---

## Test Data Requirements

- **Admin Credentials**: username: sowgandhiga.nair@nema.org, password: cei#2025#
- **Standard Product Data**: Varying product titles, descriptions, and metadata
- **Supplemental Document Data**: Amendments, White Papers, Redlines linked to parent Standards
- **Status Variations**: Products with Published, Draft, and Archived statuses
- **Pricing Variations**: Products with standard pricing and comped ($0.00) pricing

---

## Assumptions

1. Admin Portal URL is known and accessible
2. Standards Store URL is known and accessible
3. Test environment has required permissions for product creation and management
4. API endpoints are accessible for verification of comped pricing fields
5. Browser auto-suggestion feature is enabled and functional
6. Product creation form includes all specified fields

---

## Notes

- All test cases assume a fresh state unless explicitly stated in preconditions
- Test cases are designed to be independent and executable in any order
- Certain test cases (TC028, TC029, TC030) represent complete E2E workflows and may be prioritized for smoke testing
- API validation test cases (TC024, TC025) may require developer tools or API testing tools
- Test data should be maintained separately to avoid conflicts between test executions

---

## Questions / Open Items

1. What is the exact Admin Portal URL for the test environment?
2. What is the exact Standards Store URL for the test environment?
3. Are there any specific browser requirements for testing?
4. Should API testing be performed via direct API calls or through browser developer tools?
5. Are there any existing test data cleanup procedures to be followed?
6. What is the expected behavior if a user attempts to create a Supplemental Document without selecting a parent Standard?

---

**End of Test Plan**
