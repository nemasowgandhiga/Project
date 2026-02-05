# Cart Page – Populated State

## User Story
As a **Standard Purchaser**, I want to review the items currently in my cart so that I can confirm my selections, quantities, and total cost before checkout.

## Acceptance Criteria

### Primary Flow
**Given** I have one or more items in my cart  
**When** I click the cart icon or navigate to the Cart page  
**Then** I see a headline that says **“Your Cart (# items)”**  
**And** I see each item displayed as a card (see Story 2305)  
**And** the **Order Summary** panel displays line items for:
- Product Subtotal  
- Tax *(to be calculated at checkout)*  
- Shipping *(if applicable – Ground 2–5 business days – to be calculated at checkout)*  
- Credit card processing fee *(3% applied to the sum of the above items)*  
- Total  
- **Continue Shopping** button *(navigates to Store Homepage)*  
- **Checkout** button *(navigates to Checkout page)*  
**And** I see a **Suggested Products** section.

---

## Additional Flow – Quantity Adjustment (Printed Products Only)

**Given** I have a printed product in my cart  
**When** I adjust the quantity using the **+ / –** buttons  
**Then** the subtotal and total in the Order Summary update instantly  
**And** the updated totals persist on page refresh and during checkout.

---

## Additional Flow – Remove Items

**Given** an item is visible in my cart  
**When** I click the **Remove (trash)** icon  
**Then** the item is removed from the cart  
**And** the subtotal and total are recalculated accordingly  
**And** if no items remain, the **Empty State** is displayed.

---

## Business Rules
- Subtotal updates dynamically on any add, remove, or quantity change.
- Prices reflect the current membership discount when a Member ID is entered.
- Tax and shipping display **“Calculated at checkout.”**
- The **Checkout** button redirects to `/checkout`.

---

# Cart Page – Empty State

## User Story
As a **Standards Purchaser**, I want to see a clear message when my cart is empty so that I understand I haven’t added any products and can easily continue shopping.

## Acceptance Criteria

**Given** I have not added any items to my cart or have removed all items  
**When** I click the cart icon in the header  
**Then** I am taken to the Cart page  
**And** I see an icon and the message **“Your Cart is Empty”**  
**And** I see a **Continue Shopping** button linking to the Store Home  
**And** the Order Summary panel shows:
- Subtotal: **$0.00**
- Checkout button: **Disabled**

---

# Order Summary – Empty Cart State

## Scenario
Until the user adds a product to the cart:

- Product Subtotal displays **$0.00**
- Tax displays **“Calculated at checkout”**
- Shipping displays **“Calculated at checkout”**
- Total displays **$0.00**
- **Continue Shopping** button is enabled and returns the user to the Store Home
- **Checkout** button is disabled until at least one product is added

### Acceptance Criteria
- Clicking **Continue Shopping** navigates the user to the Store Homepage.

---

# Demo Feedback

## Credit Card Processing Fee Formatting
- Credit card processing fee formatting in the Order Summary must match **Product Subtotal** and **Tax**:
  - Dark blue background
  - White text

---

# Cart Flyout

## Cart Flyout – Title and Close Button
- Title displays **“Your Cart”**
- Includes a close (**X**) button

---

## Demo Feedback – Cart Flyout Enhancements

### Issue
When a user clicks the browser **Back** button and adds items again, the cart flyout incorrectly retains products from a previous add.

### Acceptance Criteria
Ensure the add-to-cart flyout:
- Supports variant selection
- Displays available languages
- Syncs correctly with cart quantities

---

## Cart Flyout – Triggered from Product Cards

### User Story
As a **Standard Purchaser**, I want to see the cart flyout after adding an item from a product card so that I can confirm the item was added and choose to checkout or continue shopping.

### Acceptance Criteria

**Given** I am on a page with product cards  
**When** I click **Add to Cart** on any card  
**Then** a cart flyout slides in from the right  
**And** it displays:
- Product subtitle
- Product title
- Formats
- Prices
- Quantity
- Language  
**And** it shows the current flyout subtotal and checkout controls  
**And** it allows me to remove the item or adjust quantity (if applicable)

---

## Additional Flow – Removing Items from Flyout

**Given** I have items in the cart flyout  
**When** I click **Remove From Cart** on an item  
**Then** the item is immediately removed  
**And** the subtotal updates automatically

---

## Additional Flow – Show / Hide All Available Languages

**Given** a standard has multiple language versions  
**When** I view the cart flyout  
**Then** I see a collapsed link labeled **“Show All Available Languages”**  
**And** clicking it expands a read-only list of other language SKUs  
**And** I can select one to add without leaving the page  
**And** the link text changes to **“Hide Available Languages”** when expanded

---

## Cart Flyout Rules
- Only **one product** can occupy the flyout at a time.
- The user must close the flyout to continue shopping.
- On subsequent add-to-cart actions, the flyout shows **only the most recently added product**.
- If quantity is **0**, the **–** button is disabled.
- If the product is already in the cart, display the message:  
  **“This product is already in cart”** in blue color **#0E24C5**.
