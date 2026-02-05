# NEMA Product Catalog Test Automation Suite

## Overview
This test automation suite validates the Product Catalog & Storefront Management functionality for the NEMA Standards Store. It uses Playwright for end-to-end testing and Faker.js for dynamic test data generation.

## Test Data Generation
The suite uses **faker.js** to generate unique product details for each test run, ensuring data independence and avoiding conflicts.

### ProductDataGenerator Class
Located in `Helpers/productDataGenerator.js`, this class provides methods to generate:
- **Standard Products**: Complete product details with random but realistic data
- **Supplemental Products**: Redline, Amendment, and White Paper products linked to parent standards
- **Draft Products**: Products with draft status for negative testing

### Example Usage
```javascript
const { ProductDataGenerator } = require('../../Helpers/productDataGenerator');

const generator = new ProductDataGenerator();
const productData = generator.generateStandardProduct();

// Generated data includes:
// - documentId: "NEMA ABC-123-2026"
// - productTitle: "Ergonomic Rubber Keyboard Standard for Garden 2026"
// - pricing: { pdfMember: "150", pdfNonMember: "225", ... }
// - category, tag, owner, publicationDate, etc.
```

## Project Structure

```
NEMA_AUTOMATION/
├── Helpers/
│   ├── dataHandler.js              # Test data loader
│   ├── productDataGenerator.js     # Faker-based product data generator
│   └── testDataHelper.js           # Data merging helper
├── locators/
│   ├── loginPage.js                # Login page selectors
│   ├── productsPage.js             # Products list page selectors
│   ├── productCreationPage.js      # Product creation form selectors
│   ├── productDetailPage.js        # Product detail page selectors
│   └── standardsStore.js           # Storefront selectors
├── main/web/
│   ├── commonFunctions/
│   │   └── webActions.js           # Reusable Playwright actions
│   └── pageFunctions/
│       ├── loginPage.js            # Login page object
│       ├── productsPage.js         # Products page object
│       ├── productCreationPage.js  # Product creation page object
│       ├── productDetailPage.js    # Product detail page object
│       └── standardsStorePage.js   # Standards store page object
├── testData/webTestData/
│   └── LoginPage/
│       └── LoginPage.js            # Login credentials
├── test/web/
│   ├── TC001-AdminLogin.spec.js
│   ├── TC002-CreateStandardProductAndVerifyFullE2EFlow.spec.js
│   ├── TC003-CreateStandardProductAndSaveAsDraft.spec.js
│   ├── TC004-CreateRedlineSupplementalProductLinkedToParentStandard.spec.js
│   ├── TC005-CreateAmendmentSupplementalProductLinkedToParentStandard.spec.js
│   ├── TC006-CreateWhitePaperSupplementalProductLinkedToParentStandard.spec.js
│   ├── TC007-ViewStandardProductDetailsPageInAdminPortal.spec.js
│   ├── TC008-ChangeProductStatusFromPublishedToArchived.spec.js
│   ├── TC009-SearchWithAutoSuggestionAndNavigateToProductInStorefront.spec.js
│   ├── TC010-CompleteE2EFlow-CreateStandardProductAndVerifyStorefrontVisibility.spec.js
│   ├── TC011-AdminProductListManagementAndFiltering.spec.js
│   ├── TC012-VerifySupplementalDocumentsCannotBeCreatedWithoutParentStandard.spec.js
│   └── TC013-VerifyCompedPricingFunctionality.spec.js
└── baseConfig.js                   # Environment configuration
```

## Test Cases

### TC001: Admin Login
Validates admin user authentication and navigation to the dashboard.

### TC002: Create Standard Product and Verify Full E2E Flow
- Creates a standard product with dynamically generated data
- Verifies product in admin portal
- Validates product visibility in storefront
- Confirms auto-suggestion search functionality
- Verifies product purchase availability

### TC003: Create Standard Product and Save as Draft
- Creates a draft product
- Verifies draft products are NOT visible in storefront
- Confirms draft status in admin portal

### TC004: Create Redline Supplemental Product
- Creates parent standard product
- Creates redline supplemental product linked to parent
- Verifies supplemental document relationship
- Confirms storefront visibility

### TC005: Create Amendment Supplemental Product
- Creates parent standard product
- Creates amendment supplemental product
- Validates parent-child relationship
- Verifies storefront visibility

### TC006: Create White Paper Supplemental Product
- Creates parent standard product
- Creates white paper supplemental product
- Verifies supplemental documents section
- Confirms storefront accessibility

### TC007: View Standard Product Details Page in Admin Portal
- Creates standard product with supplemental documents (Redline, Amendment, White Paper)
- Verifies all product information fields are displayed correctly
- Validates metadata section (Owner, Publication Date, Number of Pages, File Size)
- Confirms variants and pricing display
- Verifies supplemental documents table with all linked products
- Tests proper display of specific product types (not generic "Supplement")
- Confirms status badges are visible

### TC008: Change Product Status from Published to Archived
- Creates published product
- Changes status to archived
- Verifies archived products are NOT visible in storefront
- Confirms status change in admin portal

### TC009: Search with Auto-Suggestion
- Creates product
- Tests auto-suggestion functionality in storefront
- Validates navigation from auto-suggestion to product detail page

### TC010: Complete E2E Flow
- Comprehensive test covering entire product lifecycle
- Validates all fields and pricing variants
- Confirms end-to-end storefront integration

### TC011: Admin Product List Management and Filtering
- Creates multiple products with different statuses (Published, Draft, Archived)
- Verifies custom widget displays required columns (Product Short Title, Product Type, Product ID, Status)
- Tests column sorting functionality (ascending/descending)
- Validates status filtering with color-coded badges
- Confirms pagination defaults to 20 items per page
- Tests product type display accuracy (Standard vs Supplement)

### TC012: Verify Supplemental Documents Cannot Be Created Without Parent Standard
- Attempts to create supplemental product (Redline) without selecting parent standard
- Validates required field validation error message appears
- Confirms product is NOT saved/created without parent
- Creates parent standard product
- Successfully creates supplemental product after selecting parent
- Confirms validation enforcement and parent-child relationship

### TC013: Verify Comped Pricing Functionality
- Creates product with $0.00 pricing (fully comped product)
- Verifies automatic comp toggle activation when price is $0.00
- Tests manual comp toggle functionality with non-zero prices
- Creates product with partial comped pricing (some variants free, others paid)
- Validates comped pricing display in storefront (shows "Free" or "$0.00")
- Confirms proper handling of manually comped products with listed prices

## Running Tests

### Run All Tests
```bash
npm run fulltest
```

### Run Specific Test
```bash
npx playwright test test/web/TC001-AdminLogin.spec.js
```

### Run Tests in UI Mode
```bash
npx playwright test --ui
```

### Run Tests in Headed Mode
```bash
npx playwright test --headed
```

### Run Tests by Describe Block
```bash
npx playwright test --grep "Product Catalog"
```

### Run Multiple Specific Tests
```bash
npx playwright test test/web/TC001-AdminLogin.spec.js test/web/TC002-CreateStandardProductAndVerifyFullE2EFlow.spec.js
```

## Dynamic Test Data Benefits

1. **No Data Conflicts**: Each test run uses unique product identifiers
2. **Realistic Data**: Faker generates contextually appropriate data
3. **Test Independence**: Tests don't rely on pre-existing data
4. **Maintainability**: Easy to update data generation logic in one place
5. **Scalability**: Can generate thousands of unique test cases
6. **Parallel Execution**: Tests can run in parallel without conflicts

## Configuration

### Environment Variables
Set the environment using `ENV` variable:
```bash
ENV=dev npm run fulltest
ENV=test npm run fulltest
```

### Base URLs
Configured in `baseConfig.js`:
- **Admin Portal (dev)**: https://nema-store-dev.medusajs.app/app/
- **Standards Store (dev)**: https://fd-ep-ss-dev-eus-01-hbgpbba4hch8d9e2.a03.azurefd.net/us

## Page Object Model Architecture

The suite follows Page Object Model (POM) pattern:

1. **Locators**: Centralized selectors in `locators/` folder
2. **Page Functions**: Business logic in `main/web/pageFunctions/`
3. **Common Actions**: Reusable actions in `webActions.js`
4. **Test Data**: Dynamic generation via `ProductDataGenerator`
5. **Tests**: High-level orchestration in `test/web/`

## Best Practices

1. **Locators**: Never inline selectors; always use locator files
2. **Test Data**: Never hardcode test values; use `ProductDataGenerator`
3. **Page Functions**: Encapsulate page interactions in page objects
4. **Common Actions**: Use `webActions` for reusable Playwright operations
5. **Assertions**: Use Playwright's built-in expect assertions
6. **Dynamic Data**: Generate new product data for each test run
7. **Test Independence**: Each test should be runnable independently

## Test Coverage

The suite covers all acceptance criteria from the Product Catalog Management test plan:

- **AC1-AC5**: Product creation and management (TC002, TC003, TC007)
- **AC6-AC9**: Product status management (TC003, TC008)
- **AC10-AC12**: Admin product details (TC007)
- **AC13-AC15**: Admin product list (TC011)
- **AC16-AC20**: Storefront visibility (TC002, TC003, TC008, TC009, TC010)
- **Supplemental Products**: (TC004, TC005, TC006, TC012)
- **Comped Pricing**: (TC013)

## Troubleshooting

### Tests Failing Due to Timing Issues
- Page functions include appropriate waits
- Use Playwright's auto-waiting features
- Avoid explicit `waitForTimeout()` when possible

### Product Not Found in Storefront
- Verify product status is "Published"
- Check that product sync has completed
- Ensure search indexing is up to date

### Login Failures
- Verify credentials in `testData/webTestData/LoginPage/LoginPage.js`
- Check admin portal URL in `baseConfig.js`
- Ensure network connectivity to admin portal

### Locator Issues
- Locators may need adjustment based on actual application structure
- Use Playwright Inspector to identify correct selectors
- Update locator files as needed

## Dependencies

- **@playwright/test**: ^1.58.0
- **@faker-js/faker**: ^8.3.1
- **faker**: ^5.5.3

## Contributing

When adding new test cases:
1. Create locators in `locators/` folder first
2. Create/update page functions in `main/web/pageFunctions/`
3. Use `ProductDataGenerator` for dynamic test data
4. Follow naming convention: `TCXXX-TestCaseDescription.spec.js`
5. Auto-increment test case numbers from the highest existing number
6. Include test in appropriate describe block: "Product Catalog & Storefront Management"
7. Add documentation to this README

## Support

For questions or issues, contact the QA automation team.

---

**Last Updated**: February 3, 2026  
**Total Test Cases**: 13  
**Framework**: Playwright + JavaScript  
**Test Data**: Faker.js for dynamic generation
