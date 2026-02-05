# Product Detail Page (PDP) Requirements & Acceptance Criteria

---

## PDP – Page Is No Longer Available (Update)

- Add **Short Title** to the header area.
- Purpose: Inform users that the product is no longer available if they navigate directly to the page.

---

## PDP – Other Editions Section

### Scenario: Other Editions Exist
**Given** a user views a Product Detail Page  
**When** the system detects other versions  
**Then**
- An **Other Editions** section is displayed
- Section title reads **“Other Editions”**
- Most recent version appears at the top
- User can click **View Details** or **Purchase** for any version

### Scenario: No Other Editions
**Given** there are no other versions  
**When** the user scrolls down  
**Then**
- The **Other Editions** section is not visible
- User continues scrolling directly to the **Cross-Sell** section

**Notes**
- Hide section entirely when no editions exist
- Clicking **View Details** navigates to that edition’s PDP

---

## PDP – Cross Sell (Customers Who Bought This…)

**Given** a user is viewing a Product Detail Page  
**When** the system identifies related products  
**Then**
- Display up to **6 related products**
- Section title: **“Customers Who Bought This Also Bought”**
- Each product:
  - Links to its PDP
  - Can be added to cart

---

## Supplemental Documents Section

### AC1 – Display When Documents Exist
**Given** a PDP with one or more linked supplemental documents  
**When** the page loads  
**Then**
- Display **Supplemental Documents** section
- Section appears in the gray product detail area
- Each document appears as a card

### AC2 – Hide When None Exist
**Given** no supplemental documents are linked  
**Then**
- Hide the Supplemental Documents section
- Page flows directly to the next visible section (Other Editions or Cross-Sell)

### AC3 – Card Content & Behavior
Each card displays:
- Product Subtitle
- Title
- Short description
- Publication date
- Language icon attribute
- Pricing options
- **Add to Cart** button
- **View Details** button

Additional rules:
- Cards sorted **newest → oldest**
- **View Details** opens the supplemental document PDP
- Supplemental documents:
  - Available in multiple languages
  - Do **not** have Other Editions

### AC4 – Purchasable Separately
**When** Add to Cart is clicked  
**Then**
- Added as an individual line item
- Can be purchased independently of the main product

### AC5 – Placement
- Appears **below main description**
- Appears **above Other Editions**

### AC6 – Visual Rules
- Uses standard product card styles
- Header text: **“Supplemental Documents”**
- No description text below header

### Business Rules
- Supplemental docs are separate SKUs
- Zero, one, or many per product
- Member/non-member pricing applies
- Section hidden if none exist

---

## Supplemental Document Product Detail Page

### AC – Load Details
**When** the page loads  
**Then**
- Display document card info in hero section
- Title clearly indicates **“Supplemental Document”**

### AC – View Parent Product
**Given** the document is linked via ProductID  
**Then**
- Show **“View Parent Document”** button
- Clicking navigates to parent PDP

### AC – Fallback (Parent Removed)
- Button remains visible
- Navigates to “Product No Longer Available” page

### AC – Purchase Behavior
- Added as its own SKU
- Parent product is **not** auto-added

### AC – Visual Consistency
- Layout, typography, pricing, and UI match main PDP

### Business Rules
- One-to-many ProductID relationship
- Parent link must be dynamic
- Fallback behavior required

---

## PDP – Pricing & Purchase Options

**Given** multiple purchase formats exist  
**Then**
- Display each format with:
  - Member & non-member pricing
  - Quantity picker
  - Language
- Show **“Show All Available Languages”** if >1 language
  - Toggle text changes to **“Hide Languages”**
- **Add to Cart** button:
  - Disabled until quantity ≥ 1
  - Opens flyout cart on click

### Restrictions & Rules
1. PDFs → restricted by **billing country**
2. Print → restricted by **shipping country**
3. Restricted countries configurable via `.env`
4. Disable Add to Cart if billing country is restricted
5. Preview PDFs download instantly (no email)
6. Logged-out users see both prices
7. Logged-in members see member price only

---

## PDP – Product Overview (Hero Section)

Displays:
- Product Version Tag
- Program Tag
- Subtitle
- Title
- Short Description
- Track It Toggle
- Publication Date
- Page Count
- File Count & Size
- Redline Count & Size
- Thumbnail preview download

Additional:
- Geo-restriction alert (if applicable)
- Newer version alert (if applicable)

**IDs**
- Document ID → shared across all versions
- Product ID → unique per version

---

## PDP – Description Section

**Given** a description exists  
**Then**
- Display a **“Description”** section
- Preserve rich text formatting (bold, italics, bullets, etc.)

---

## Demo Feedback

### Format Display
- `PDF (Immediate Download)`
- `Printed Edition (Ships in 2–3 Business Days)`

### Track It Toggle
**Logged Out**
- Toggle disabled
- Tooltip:
  > “Please sign in or create an account to utilize this feature.”

**Logged In**
- Toggle enabled
- Tooltip:
  > “Click here to receive email notifications when this product is updated, amended, withdrawn, or replaced.”

---

## Remove Version History
- Remove version history section below Description

---

## Quantity Rules

### PDF (Digital)
- Max quantity: **1**
- Disable `+` at quantity = 1
- Show message in blue `#0E24C5`:
  > “Only 1 downloadable product may be purchased per customer.”
- Prevent repurchase if already owned
- Message:
  > “You already own this and can download it from your My Downloads page.”

### Print
- Max quantity: **9,999**

### General
- Disable `-` when quantity = 0
- Ownership check occurs before Add to Cart
- Applies even if cart is empty

---

## Removed
- Combo Edition removed from UI
