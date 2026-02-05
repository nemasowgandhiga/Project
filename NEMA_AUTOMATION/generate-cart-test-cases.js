const ExcelJS = require('exceljs');
const path = require('path');

async function generateTestCasesExcel() {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Cart Test Cases');

  // Define columns
  worksheet.columns = [
    { header: 'ID', key: 'id', width: 10 },
    { header: 'Work Item Type', key: 'workItemType', width: 15 },
    { header: 'Title', key: 'title', width: 60 },
    { header: 'Test Step', key: 'testStep', width: 10 },
    { header: 'Step Action', key: 'stepAction', width: 80 },
    { header: 'Step Expected', key: 'stepExpected', width: 80 }
  ];

  // Style header row
  worksheet.getRow(1).font = { bold: true, size: 11 };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4472C4' }
  };
  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  worksheet.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };

  // Test cases data with steps
  const testCases = [
    {
      title: '[TC001] View Empty Cart State (Anonymous User)',
      steps: [
        {
          action: 'Navigate to NEMA Standards Store homepage: https://fd-ep-ss-dev-eus-01-hbgpbba4hch8d9e2.a03.azurefd.net/us',
          expected: 'Homepage loads successfully with product listings'
        },
        {
          action: 'Click on the "Cart" link in the navigation header',
          expected: 'Cart page loads with URL: /us/cart'
        },
        {
          action: 'Observe the cart page content',
          expected: 'Heading displays "Cart (0)", Empty cart icon is visible, Message "Your Cart is Empty" is displayed'
        },
        {
          action: 'Verify the Order Summary section',
          expected: 'Order Summary panel shows: Product Subtotal $0.00, Subtotal $0.00, "Continue Shopping" button enabled, "Checkout (0)" button disabled'
        },
        {
          action: 'Click the "Continue Shopping" button',
          expected: 'User is redirected to Store Homepage (/us)'
        }
      ]
    },
    {
      title: '[TC002] Add Single Product to Cart via Cart Flyout (Anonymous)',
      steps: [
        {
          action: 'From the Store Home page, locate a product card (e.g., "NEMA MG 1-2011 Condensed")',
          expected: 'Product card is visible with ADD TO CART button'
        },
        {
          action: 'Click the "ADD TO CART" button on the product card',
          expected: 'Cart flyout slides in from the right side of the screen'
        },
        {
          action: 'Verify the flyout header',
          expected: 'Flyout header displays "Your Cart", Close button (X) is visible'
        },
        {
          action: 'Observe the product details displayed in the flyout',
          expected: 'Product title, subtitle, formats (PDF, Printed), prices, quantity controls, and language are displayed'
        },
        {
          action: 'Verify quantity controls',
          expected: 'Both formats show quantity "0", minus button disabled, plus button enabled'
        },
        {
          action: 'Click the "+" button to increase quantity to 1 for PDF format',
          expected: 'Quantity changes to 1, minus button enabled, plus button disabled with message about download limit'
        },
        {
          action: 'Observe the Cart Subtotal update',
          expected: 'Cart Subtotal updates from $0.00 to $815.00'
        },
        {
          action: 'Click the "Add to Cart" button in the flyout footer',
          expected: 'Flyout closes, user remains on Store Home page'
        },
        {
          action: 'Verify the cart badge in the header',
          expected: 'Cart icon shows badge with "1", Cart link text shows "Cart 1"'
        }
      ]
    },
    {
      title: '[TC003] Add Multiple Products with Different Formats (Anonymous)',
      steps: [
        {
          action: 'Add first product (PDF format) to cart',
          expected: 'First product added, Cart shows "Cart 1"'
        },
        {
          action: 'Locate a different product (e.g., "NEMA 2026-1 Pipeline Mechanism") and click ADD TO CART',
          expected: 'Cart flyout opens showing the second product'
        },
        {
          action: 'In the flyout, increase the quantity for Printed Edition format to 2',
          expected: 'Quantity changes to 2, subtotal updates'
        },
        {
          action: 'Click "Add to Cart"',
          expected: 'Flyout closes, Cart badge shows "Cart 2"'
        },
        {
          action: 'Navigate to the Cart page by clicking the Cart link in header',
          expected: 'Cart page loads with URL /us/cart, heading displays "Cart (2)"'
        },
        {
          action: 'Verify each product is displayed as a card',
          expected: 'Both products display with complete information: title, image, details, price, quantity controls, remove button'
        },
        {
          action: 'Review the Order Summary panel details',
          expected: 'Order Summary shows: Product Subtotal (sum of products), Subtotal, Processing fee (3%), Total, Continue Shopping button, Checkout button'
        },
        {
          action: 'Verify the credit card processing fee formatting',
          expected: 'Processing fee has dark blue background with white text matching Product Subtotal formatting'
        }
      ]
    },
    {
      title: '[TC004] Adjust Product Quantity in Cart (Anonymous)',
      steps: [
        {
          action: 'Locate a printed product in the cart (e.g., "NEMA 2026-1" with Printed Edition)',
          expected: 'Printed product card located with quantity controls visible'
        },
        {
          action: 'Note the current quantity and subtotal',
          expected: 'Current quantity visible (e.g., 2), Order Summary shows corresponding subtotal'
        },
        {
          action: 'Click the "+" button to increase quantity by 1',
          expected: 'Quantity increases instantly, Order Summary updates without page refresh'
        },
        {
          action: 'Click the "+" button again to increase quantity to 3',
          expected: 'Quantity shows 3, all totals update instantly'
        },
        {
          action: 'Click the "–" button to decrease quantity to 2',
          expected: 'Quantity decreases to 2, Order Summary recalculates correctly'
        },
        {
          action: 'Refresh the page (F5 or browser refresh)',
          expected: 'Page reloads, quantity persists showing "2"'
        },
        {
          action: 'Click the "Checkout" button',
          expected: 'Checkout page loads (if accessible) with quantities maintained'
        }
      ]
    },
    {
      title: '[TC005] Remove Product from Cart (Anonymous)',
      steps: [
        {
          action: 'Note the current cart count in the header (e.g., "Cart 2") and Order Summary totals',
          expected: 'Cart badge shows count, Order Summary displays current totals'
        },
        {
          action: 'Locate the Remove button (trash icon) on the first product card',
          expected: 'Remove button visible next to product title'
        },
        {
          action: 'Click the Remove button',
          expected: 'Product card immediately removed, cart heading updates (e.g., "Cart (2)" to "Cart (1)"), Only remaining product visible'
        },
        {
          action: 'Verify the Order Summary recalculates',
          expected: 'Product Subtotal decreases, processing fee recalculates, Total updates'
        },
        {
          action: 'Verify the cart count updates in the header',
          expected: 'Cart badge updates (e.g., "Cart 2" to "Cart 1")'
        }
      ]
    },
    {
      title: '[TC006] Remove All Products to Return to Empty State (Anonymous)',
      steps: [
        {
          action: 'Verify cart shows "Cart (1)" with one product visible',
          expected: 'Cart heading shows "Cart (1)", one product card displayed'
        },
        {
          action: 'Verify Order Summary shows non-zero values',
          expected: 'Order Summary shows product price, subtotal, processing fee, and total'
        },
        {
          action: 'Click the Remove button (trash icon) on the last product',
          expected: 'Product disappears, cart heading changes to "Cart (0)", Empty cart icon appears, "Your Cart is Empty" message displayed'
        },
        {
          action: 'Verify the Order Summary updates to empty state',
          expected: 'Product Subtotal: $0.00, Subtotal: $0.00, Total: $0.00'
        },
        {
          action: 'Verify the Checkout button state',
          expected: '"Checkout (0)" button disabled, "Continue Shopping" button enabled'
        }
      ]
    },
    {
      title: '[TC007] Cart Flyout - Show/Hide Available Languages (Anonymous)',
      steps: [
        {
          action: 'Click "ADD TO CART" on a product with multiple language versions',
          expected: 'Cart flyout slides in from the right'
        },
        {
          action: 'Locate the "SHOW ALL LANGUAGES" button',
          expected: '"SHOW ALL LANGUAGES" button visible below product details in collapsed state'
        },
        {
          action: 'Click the "SHOW ALL LANGUAGES" button',
          expected: 'Language list expands showing multiple language SKUs (e.g., Spanish, French, German)'
        },
        {
          action: 'Observe the button text change',
          expected: 'Button text changes to "HIDE AVAILABLE LANGUAGES"'
        },
        {
          action: 'Click the button again to collapse the language list',
          expected: 'Language list collapses, button text reverts to "SHOW ALL LANGUAGES"'
        }
      ]
    },
    {
      title: '[TC008] Cart Flyout - Remove Item from Flyout (Anonymous)',
      steps: [
        {
          action: 'Add a product to cart and increase quantity to 1 in the flyout',
          expected: 'Cart flyout opens, quantity set to 1, Cart Subtotal shows product price (e.g., $815.00)'
        },
        {
          action: 'Locate the "Remove from Cart" button in the flyout',
          expected: '"Remove from Cart" button visible in the flyout'
        },
        {
          action: 'Click the "Remove from Cart" button',
          expected: 'Cart Subtotal immediately updates to $0.00, quantities reset to 0, minus buttons disabled'
        }
      ]
    },
    {
      title: '[TC009] Cart Flyout - Add Same Product Again (Anonymous)',
      steps: [
        {
          action: 'Verify product is already in cart (Cart badge shows "Cart 1")',
          expected: 'Cart badge shows at least "Cart 1"'
        },
        {
          action: 'Locate the same product card on Store Home and click "ADD TO CART"',
          expected: 'Cart flyout slides in from the right'
        },
        {
          action: 'Look for notification message about duplicate product',
          expected: 'Message displayed: "This product is already in cart" in blue color (#0E24C5)'
        }
      ]
    },
    {
      title: '[TC010] View Empty Cart State (Member User)',
      steps: [
        {
          action: 'Navigate to NEMA Standards Store homepage',
          expected: 'Homepage loads successfully'
        },
        {
          action: 'Click "Login" link and enter Member credentials (username: automation_member@maildrop.cc, password: Password@123)',
          expected: 'User logged in successfully, member profile visible'
        },
        {
          action: 'Click on the "Cart" link in navigation header',
          expected: 'Cart page loads with URL: /us/cart'
        },
        {
          action: 'Observe the cart page content',
          expected: 'Heading "Cart (0)", Empty cart icon, "Your Cart is Empty" message displayed'
        },
        {
          action: 'Verify Order Summary section',
          expected: 'Order Summary shows $0.00 values, Continue Shopping enabled, Checkout disabled'
        },
        {
          action: 'Click "Continue Shopping" button',
          expected: 'User redirected to Store Homepage'
        }
      ]
    },
    {
      title: '[TC011] Add Products to Cart with Member Pricing (Member User)',
      steps: [
        {
          action: 'Verify user is logged in as Member',
          expected: 'Member profile/name visible'
        },
        {
          action: 'Locate a product card (e.g., "NEMA MG 1-2011 Condensed") and note pricing',
          expected: 'Product shows regular price $815.00 and Member price $715.00'
        },
        {
          action: 'Click "ADD TO CART" button',
          expected: 'Cart flyout opens with both regular and member pricing displayed'
        },
        {
          action: 'Increase quantity to 1 for PDF format',
          expected: 'Cart Subtotal shows $715.00 (member price, not $815.00)'
        },
        {
          action: 'Click "Add to Cart"',
          expected: 'Item added, flyout closes'
        },
        {
          action: 'Navigate to Cart page',
          expected: 'Cart page loads showing product with member pricing applied'
        },
        {
          action: 'Verify Order Summary uses member pricing',
          expected: 'Product Subtotal: $715.00, Processing fee: 3% of $715.00, Total calculated with member pricing'
        }
      ]
    },
    {
      title: '[TC012] Add Multiple Products and Verify Member Discount Applied (Member User)',
      steps: [
        {
          action: 'Add first product with member pricing to cart',
          expected: 'First product added with member price'
        },
        {
          action: 'Add second product with member pricing',
          expected: 'Second product added with member price'
        },
        {
          action: 'Navigate to Cart page',
          expected: 'Both products visible'
        },
        {
          action: 'Verify each product shows member pricing',
          expected: 'Product 1: Member $715.00, Product 2: Member $0.00'
        },
        {
          action: 'Verify Product Subtotal is sum of member prices',
          expected: 'Product Subtotal: $715.00'
        },
        {
          action: 'Verify processing fee calculated on member subtotal',
          expected: 'Processing fee: 3% of $715.00 = $21.45'
        },
        {
          action: 'Verify Total includes member pricing',
          expected: 'Total: $715.00 + $21.45 = $736.45'
        }
      ]
    },
    {
      title: '[TC013] Adjust Quantity and Verify Member Pricing Persists (Member User)',
      steps: [
        {
          action: 'Locate printed product in cart with member pricing (e.g., regular $30.00, member $10.00)',
          expected: 'Product located showing member price $10.00 per unit'
        },
        {
          action: 'Click "+" to increase quantity to 2',
          expected: 'Quantity: 2, line total: $10.00 × 2 = $20.00 (member price)'
        },
        {
          action: 'Click "+" again to increase to 3',
          expected: 'Quantity: 3, line total: $30.00 (member price)'
        },
        {
          action: 'Click "–" to decrease to 2',
          expected: 'Quantity: 2, line total: $20.00 (member price maintained)'
        },
        {
          action: 'Refresh the page',
          expected: 'Quantity persists at 2, member pricing still applied'
        }
      ]
    },
    {
      title: '[TC014] Remove Products from Cart (Member User)',
      steps: [
        {
          action: 'Verify cart shows member pricing for all products',
          expected: 'All products display member pricing'
        },
        {
          action: 'Click Remove button on first product',
          expected: 'Product removed, cart count updates'
        },
        {
          action: 'Verify remaining products still show member pricing',
          expected: 'Remaining products maintain member pricing'
        },
        {
          action: 'Verify Order Summary recalculates with member pricing',
          expected: 'Subtotal, processing fee, and total recalculated using member prices'
        },
        {
          action: 'Remove all remaining products',
          expected: 'Empty cart state displayed, member still logged in'
        }
      ]
    },
    {
      title: '[TC015] Proceed to Checkout with Member Pricing (Member User)',
      steps: [
        {
          action: 'Verify cart shows products with member pricing',
          expected: 'Products display member pricing'
        },
        {
          action: 'Click "CHECKOUT" button',
          expected: 'Checkout page loads'
        },
        {
          action: 'Verify member pricing carries through to checkout',
          expected: 'Products show member prices, member status recognized, totals match cart'
        }
      ]
    },
    {
      title: '[TC016] View Empty Cart State (Non-Member User)',
      steps: [
        {
          action: 'Navigate to homepage and login with non-member credentials (username: automation_nonmember@maildrop.cc, password: Password@123)',
          expected: 'User logged in (not as member)'
        },
        {
          action: 'Click "Cart" link in navigation',
          expected: 'Cart page loads'
        },
        {
          action: 'Observe empty cart content',
          expected: 'Empty cart icon, "Your Cart is Empty" message, Order Summary $0.00, Checkout disabled'
        }
      ]
    },
    {
      title: '[TC017] Add Products to Cart without Member Pricing (Non-Member User)',
      steps: [
        {
          action: 'Verify user logged in as non-member',
          expected: 'User profile visible, no member indicator'
        },
        {
          action: 'Locate product and note pricing (regular $815.00, member $715.00 shown but not applied)',
          expected: 'Product shows both prices'
        },
        {
          action: 'Click "ADD TO CART" and increase quantity to 1',
          expected: 'Cart Subtotal shows $815.00 (standard price, NOT $715.00)'
        },
        {
          action: 'Add to cart and navigate to Cart page',
          expected: 'Cart page loads'
        },
        {
          action: 'Verify Order Summary uses standard pricing',
          expected: 'Product Subtotal: $815.00, Processing fee: $24.45, Total: $839.45'
        }
      ]
    },
    {
      title: '[TC018] Add Multiple Products and Verify Standard Pricing (Non-Member User)',
      steps: [
        {
          action: 'Add multiple products to cart',
          expected: 'Products added with standard pricing'
        },
        {
          action: 'Navigate to Cart page',
          expected: 'All products visible'
        },
        {
          action: 'Verify each product shows standard pricing (no member discount)',
          expected: 'Product 1: $815.00, Product 2: $45.00 (standard prices applied)'
        },
        {
          action: 'Verify Product Subtotal is sum of standard prices',
          expected: 'Product Subtotal: $860.00'
        },
        {
          action: 'Verify processing fee and total use standard pricing',
          expected: 'Processing fee: $25.80, Total: $885.80'
        }
      ]
    },
    {
      title: '[TC019] Adjust Quantity and Verify Standard Pricing (Non-Member User)',
      steps: [
        {
          action: 'Locate printed product with standard pricing (e.g., $30.00 standard, $10.00 member not applied)',
          expected: 'Product shows standard price $30.00 per unit'
        },
        {
          action: 'Increase quantity to 2',
          expected: 'Line total: $30.00 × 2 = $60.00 (standard price)'
        },
        {
          action: 'Increase to 3',
          expected: 'Line total: $90.00 (standard price)'
        },
        {
          action: 'Decrease to 2',
          expected: 'Line total: $60.00 (standard price maintained)'
        },
        {
          action: 'Refresh page',
          expected: 'Quantity persists, standard pricing maintained'
        }
      ]
    },
    {
      title: '[TC020] Remove Products from Cart (Non-Member User)',
      steps: [
        {
          action: 'Verify cart shows standard pricing for all products',
          expected: 'All products use standard pricing'
        },
        {
          action: 'Remove first product',
          expected: 'Product removed, cart updates'
        },
        {
          action: 'Verify remaining products maintain standard pricing',
          expected: 'Standard pricing preserved'
        },
        {
          action: 'Verify Order Summary recalculates with standard pricing',
          expected: 'Calculations use standard prices'
        },
        {
          action: 'Remove all products',
          expected: 'Empty cart state, user still logged in'
        }
      ]
    },
    {
      title: '[TC021] Cart Flyout - Variant Selection for Products (All Users)',
      steps: [
        {
          action: 'Click "ADD TO CART" on product with multiple variants (PDF, Printed Edition)',
          expected: 'Cart flyout opens displaying both variants'
        },
        {
          action: 'Verify each variant has separate pricing and quantity controls',
          expected: 'PDF: $815.00, Printed: $931.00, independent +/- buttons'
        },
        {
          action: 'Increase PDF quantity to 1',
          expected: 'Only PDF quantity changes to 1'
        },
        {
          action: 'Increase Printed Edition quantity to 2',
          expected: 'Printed quantity: 2, Cart Subtotal sums both variants'
        },
        {
          action: 'Click "Add to Cart"',
          expected: 'Both variants added to cart'
        }
      ]
    },
    {
      title: '[TC022] Cart Flyout - Language Display and Selection (All Users)',
      steps: [
        {
          action: 'Click "ADD TO CART" on product with multiple languages',
          expected: 'Cart flyout opens showing default language (English)'
        },
        {
          action: 'Click "SHOW ALL LANGUAGES" button',
          expected: 'Language list expands showing available languages (Spanish, French, German)'
        },
        {
          action: 'Verify button text changes',
          expected: 'Button text: "HIDE AVAILABLE LANGUAGES"'
        },
        {
          action: 'Click button again to collapse',
          expected: 'Language list collapses, button text: "SHOW ALL LANGUAGES"'
        }
      ]
    },
    {
      title: '[TC023] Cart Flyout - Multiple Product Additions (All Users)',
      steps: [
        {
          action: 'Add Product A to cart via flyout',
          expected: 'Product A added, flyout closes, Cart: 1'
        },
        {
          action: 'Click "ADD TO CART" on Product B',
          expected: 'Flyout opens showing only Product B (not Product A)'
        },
        {
          action: 'Add Product B to cart',
          expected: 'Product B added, Cart: 2'
        },
        {
          action: 'Verify cart badge',
          expected: 'Cart badge shows "Cart 2", both products in cart'
        }
      ]
    },
    {
      title: '[TC024] Cart Flyout - Close and Reopen Behavior (All Users)',
      steps: [
        {
          action: 'Click "ADD TO CART", increase quantity to 1, then click close (X) button',
          expected: 'Flyout closes, cart still shows "Cart 0" (item not added)'
        },
        {
          action: 'Click "ADD TO CART" on same product again',
          expected: 'Flyout reopens with quantity reset to 0 (no stale state)'
        },
        {
          action: 'Add product to cart successfully',
          expected: 'Product added, Cart: 1'
        },
        {
          action: 'Use browser back button, then add another product',
          expected: 'Flyout shows only new product (no stale data from back button)'
        }
      ]
    },
    {
      title: '[TC025] Verify Order Summary Calculations (Anonymous User)',
      steps: [
        {
          action: 'Add multiple products to cart (e.g., $815.00 + $45.00)',
          expected: 'Products added'
        },
        {
          action: 'Navigate to Cart page and locate Order Summary',
          expected: 'Order Summary panel visible'
        },
        {
          action: 'Verify Product Subtotal',
          expected: 'Product Subtotal: $860.00 (sum of products)'
        },
        {
          action: 'Verify Tax and Shipping display',
          expected: 'Tax: "Calculated at checkout", Shipping: "Calculated at checkout"'
        },
        {
          action: 'Verify Credit Card Processing Fee',
          expected: 'Processing fee: $25.80 (3% of $860.00), dark blue background, white text'
        },
        {
          action: 'Verify Total calculation',
          expected: 'Total: $885.80 ($860.00 + $25.80)'
        }
      ]
    },
    {
      title: '[TC026] Continue Shopping from Cart Page (All Users)',
      steps: [
        {
          action: 'Navigate to Cart page (empty or with products)',
          expected: 'Cart page loads'
        },
        {
          action: 'Locate "CONTINUE SHOPPING" button in Order Summary',
          expected: 'Button visible and enabled'
        },
        {
          action: 'Click "CONTINUE SHOPPING"',
          expected: 'User redirected to Store Homepage (/us), cart state preserved'
        }
      ]
    },
    {
      title: '[TC027] Verify Tax and Shipping Display as Calculated at checkout (All Users)',
      steps: [
        {
          action: 'Add product to cart and navigate to Cart page',
          expected: 'Cart page with products'
        },
        {
          action: 'Look for Tax line item in Order Summary',
          expected: 'If displayed, Tax shows: "Calculated at checkout" (no numerical amount)'
        },
        {
          action: 'Look for Shipping line item in Order Summary',
          expected: 'If displayed, Shipping shows: "Calculated at checkout" (no numerical amount)'
        }
      ]
    },
    {
      title: '[TC028] Suggested Products Section Display (All Users)',
      steps: [
        {
          action: 'Add product to cart and navigate to Cart page',
          expected: 'Cart page loads with products'
        },
        {
          action: 'Scroll down below cart items and Order Summary',
          expected: '"Suggested Products" section visible'
        },
        {
          action: 'Verify product recommendations are displayed',
          expected: 'Multiple products shown with image, title, price, and ADD TO CART button'
        },
        {
          action: 'Click on a suggested product',
          expected: 'Navigation to product detail page or flyout opens'
        }
      ]
    }
  ];

  let currentRow = 2; // Start after header

  // Add test cases
  testCases.forEach(testCase => {
    testCase.steps.forEach((step, index) => {
      const row = worksheet.addRow({
        id: '',
        workItemType: index === 0 ? 'Test Case' : '',
        title: index === 0 ? testCase.title : '',
        testStep: (index + 1).toString(),
        stepAction: step.action,
        stepExpected: step.expected
      });

      // Apply alternating row colors for readability
      if (Math.floor((currentRow - 2) / testCase.steps.length) % 2 === 0) {
        row.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFF2F2F2' }
        };
      }

      // Wrap text and align
      row.eachCell((cell) => {
        cell.alignment = { vertical: 'top', horizontal: 'left', wrapText: true };
      });

      // Make title and work item type bold for first row of test case
      if (index === 0) {
        row.getCell('title').font = { bold: true };
        row.getCell('workItemType').font = { bold: true };
      }

      currentRow++;
    });
  });

  // Auto-fit row heights
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber > 1) {
      row.height = undefined; // Auto height
    }
  });

  // Freeze header row
  worksheet.views = [
    { state: 'frozen', xSplit: 0, ySplit: 1 }
  ];

  // Save file
  const filePath = path.join(__dirname, 'scenarios', 'nema-standards-store', 'cart.xlsx');
  await workbook.xlsx.writeFile(filePath);
  
  console.log(`Test cases Excel file generated successfully: ${filePath}`);
  console.log(`Total test cases: ${testCases.length}`);
  console.log(`Total test steps: ${testCases.reduce((sum, tc) => sum + tc.steps.length, 0)}`);
}

// Run the function
generateTestCasesExcel().catch(console.error);
