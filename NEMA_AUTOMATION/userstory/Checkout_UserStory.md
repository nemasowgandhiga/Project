# Checkout – Address, Shipping, Billing, Payment & Order Review Requirements

---

## Verify Address

### User Story
As a purchaser, I need a way to verify an address so that my information is accurate.

### Acceptance Criteria
1. When a user adds a new address or edits an existing address and the address cannot be verified, the system displays a modal with a side-by-side comparison of:
   - Entered Address  
   - Recommended Verified Address
2. The user can select either address from the modal.
3. The default selection is the Entered Address.
4. The modal provides a **Cancel** option that:
   - Closes the modal  
   - Returns the user to the address form  
   - Retains all previously entered values
5. When the user clicks **Continue**:
   - The modal closes  
   - The selected address is saved to the user’s Address Book
6. Upon successful save, a toast notification is displayed:
   - “Your address has been saved.”
7. The saved address is immediately available in the **Select an Address** modal.

---

## Verify Address – Digital-Only Checkout

### User Story
As a user purchasing only digital standards, I want to skip unnecessary checkout steps so that I can purchase quickly without entering shipping data.

### Acceptance Criteria
1. When the cart contains only digital items:
   - Shipping step is skipped  
   - Checkout starts at Billing or Payment
2. UI stepper updates automatically (e.g., Step 2 becomes Step 1 visually).
3. Billing information is pre-populated from the primary address.

---

## Shipping Information (Printed Products Only)

### User Story
As a registered user, I want my primary shipping address to pre-populate during checkout so that I can quickly confirm or edit it.

### Acceptance Criteria
1. On checkout start, the system checks the cart for printed products.
2. If printed products exist:
   - Step 1 (Shipping Information) is displayed.
3. Primary address is auto-populated in the form.
4. The user may:
   - Add a new address (opens editable address modal)
   - Use a saved address (opens saved address modal)
5. Invalid addresses (including PO Boxes) show inline error messages and block continuation.
6. User can cancel checkout and return to the cart page.

### Business Rules
- Shipping step is skipped for digital-only carts.
- Primary address is retrieved from the user profile record in Medusa.

---

## Shipping Method (Order Summary Display)

### User Story
As a purchaser buying printed products, I want to see the shipping method in the order summary so I understand delivery expectations.

### Checkout – Shipping Behavior Requirements

#### Requirement 1: Print Products
- Shipping method is displayed in Order Summary.
- Default method: **Standard Ground (2–5 business days)**.
- Delivery cost and timeframe are displayed.
- User cannot modify or select another shipping method.

#### Requirement 2: Digital Products Only
- No shipping method, cost, or delivery timeframe is shown.

#### Requirement 3: Print + Digital Products
- Shipping applies only to printed items.
- Default method: **Standard Ground (2–5 business days)**.
- Delivery cost and timeframe are displayed.

---

## Billing Address

### User Story
As a customer, I want to review and confirm my billing address to ensure it matches my payment method.

### Acceptance Criteria
1. Billing address defaults to:
   - Primary address on file, or  
   - Shipping address (if previously provided)
2. User can:
   - Select **Same as Shipping** (only if shipping was provided)
   - Use a saved address
   - Add a new address
3. New billing addresses must pass shipping address validation rules.
4. Billing changes do not overwrite the primary address unless explicitly chosen.
5. User can cancel checkout and return to cart.
6. User can continue to the next checkout step.

### Business Rules
- For digital-only purchases, billing auto-fills from profile and shipping is skipped.

---

## Payment Method – Credit Card

### User Story
As a customer, I want to securely enter my payment details to complete my purchase.

### Acceptance Criteria
1. Supported payment types:
   - Credit/Debit Card (MVP)
2. Required fields:
   - Cardholder name  
   - Card number  
   - Expiry month/year  
   - CVV
3. Payment data is tokenized and transmitted via SSL (no card data stored).
4. Validation messages appear for invalid or expired cards.
5. On successful authorization, checkout proceeds to the next step.

### Business Rules
- 3% processing fee for domestic card payments.
- Additional 1.5% fee for international cards (total 4.5%).
- Currency: USD only (Phase 1).
- Payment gateway returns a transaction ID for the order.

---

## Credit Card Processing Fee

### User Story
As a business, we want a single line item processing fee for credit card transactions.

### Acceptance Criteria
- Selecting Credit Card applies a 3% processing fee.
- Payment option displays text:
  - “A 3% service charge will be automatically applied for credit card transactions.”
- International purchases apply a 4.5% fee.

---

## Order Review & Confirmation

### User Story
As a purchaser, I want to review all order details before placing my order.

### Acceptance Criteria
1. Page displays:
   - Order items  
   - Updated order summary (taxes, shipping, discounts, fees, total)
2. Clicking **Place Order**:
   - Triggers Order Management System API
   - Creates the order
3. User is redirected to the order confirmation page.

---

## Member vs Non-Member Pricing

### Acceptance Criteria
- Logged-in members see member pricing applied automatically.
- Member price (green UI) displays **Member Savings**.
- Non-logged-in users see both member and non-member prices.

---

## EULA Modal (End User License Agreement)

### Scenario: Review and Accept
- Clicking **EULA** opens modal with full content.
- User must scroll to the bottom to enable **Accept & Place Order**.
- Modal does not navigate away from checkout.
- Modal can be closed before acceptance.

### Scenario: Review and Cancel
- User opens EULA modal.
- Clicking **Cancel** closes the modal.

### Scenario: Place Order Without Opening EULA
- Clicking **Place Order** opens EULA modal.
- User must scroll to enable **Accept & Place Order**.
- Accepting places the order and navigates to confirmation.

---

## Require Authentication Before Checkout

- Anonymous users can browse and add to cart.
- Checkout requires login.
- Cart state is preserved after authentication.
- Return URL is maintained through login.

---

## Medusa – “Attention To” Field

### Requirements
- “Attention To” field available for print orders during checkout.
- Field is editable in shipping and billing address forms.
- Value is saved with the order.
- Displayed in:
  - Order details  
  - Order confirmation  
  - Shipping/invoicing documents
- Field is optional.
- Field is not shown for digital-only orders.
