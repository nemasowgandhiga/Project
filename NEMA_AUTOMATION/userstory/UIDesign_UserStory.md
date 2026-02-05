# Product Card Component (UI Only)

## Overview
- Responsive product cards that stack **horizontally or vertically** based on screen size.
- Card elements may be **shown or hidden per screen** to optimize space and context.
- Used across product list pages, PDP, cart, checkout, and flyouts.

---

## Base Product Card Contents

### 1. Thumbnail Image
- Displays product thumbnail.
- **Click action:** Downloads the product **PDF Preview** file.

---

### 2. Tag Attributes (Color Tags)
Tag attributes visually classify the product.

- **Category (multiple)**
  - Identifies all categories the product belongs to.
- **Version**
  - Indicates whether the product is:
    - *Most Recent*
    - *Historical*
- **Program**
  - Identifies the program the product belongs to.

---

### 3. Product Metadata
- **Product Subtitle**
  - Product code / standard identifier  
  - Example: `ANSI/NEMA MG 00001-2024`
- **Product Title**
  - Full product title  
  - Example: `Motors & Generators – General Requirements`
- **Short Description**
  - Brief summary of the product
  - Truncated to **maximum 2 lines per card**

---

### 4. Icon Attributes
Icon attributes provide quick, scannable information.

- **Publication Date**
  - Display format: `Jan 2025`, `Oct 2024`, etc.

- **Languages**
  - Hover tooltip lists all available languages.
  - Duplicate English variants must be removed.

- **Other (Historical) Editions**
  - Disabled if no editions exist.
  - If available:
    - Hover tooltip lists links to other edition PDPs.

- **Amendments**
  - Disabled if none exist.
  - If available:
    - Hover tooltip lists amendment links.

- **Redlines**
  - Disabled if none exist.
  - If available:
    - Hover tooltip lists redline links.

> All tooltip links must navigate to valid product detail pages.

---

### 5. Pricing Information

#### Non-Member / Logged Out User
- **Title:** `Priced From`
- **Price (black text):** Non-member price
- **Member Price (green text):** Discounted member price

#### Logged-In Member
- **Title:** `Priced From`
- **Price:** Member price only

---

### 6. Button Group
- **ADD TO CART**
  - Opens cart flyout
  - Flyout slides in from **right → left**
- **VIEW DETAILS**
  - Navigates to Product Detail Page (PDP)

**Behavior Notes**
- Clicking *Add to Cart* always opens the cart flyout.
- Only **one product card** may appear in the cart flyout at any time.

---

## Global Product Card Rules
- Hide yellow **“New Version Available”** banner on *Most Recent* editions.
- Remove **Print + PDF Combo Edition** from all cards.
- Remove **geo-restriction red bar** on product cards when viewed on the Cart page.
- Maintain layout consistency:
  - Short title → **black bar**
  - Long title → **white area**
  - Font size must remain consistent across:
    - Cart
    - Checkout review
- Remove unnecessary content and align styling with:
  - Product list pages
  - Product detail pages

---

## Other Edition (Historical) Card Component

### Scenario: Viewing a Historical Version on PDP
**Given**
- User is on a PDP for an older/historical version

**When**
- User scrolls to the *Other Editions* section

**Then**
- Category tag attributes are **hidden**
- Version tag displays **“Historical Version”**
- Icon attribute for **Other Editions** is hidden
- Cards are stacked with the **Most Recent version on top**
- Pricing information is displayed
- User can:
  - Add a historical version to cart
  - View details

---

### Scenario: Viewing the Most Recent Version on PDP
**Rules**
- Do **not** show the *Most Recent* card at the top of the stack

**Behavior**
- Category tag attributes are hidden
- Version tag reads **“Historical Version”**
- Other Editions icon attribute is hidden
- Most recent versions appear at the top of the stack
- Pricing information is displayed
- Buttons remain functional

---

### Empty State Behavior
- If a product has **no other editions**:
  - The *Other Editions* section is completely hidden
  - Cross-Sell section (*“Customers who also bought…”*) moves up to fill the space

---

## Cart Product Card

### Scenario: Cart Page Review
**Given**
- User is on the Cart page

**Then each product card displays:**
- **Product Subtitle**
  - Example: `NEMA 5g-1-2020`
- **Product Title**
  - Example: `5G Best Practices Technical Guidance Report`
- **Trash Icon**
  - Removes item from cart
- **Geographic Restriction Banner** (if applicable)
- **Updated Version Alert Banner** (if applicable)
- **Thumbnail + “Download Preview”**
  - Clicking thumbnail or text downloads preview
- **Attributes**
  - Version (Most Recent / Historical)
  - Published Date (e.g., `Jan 2020`)
  - Format (e.g., Secure PDF – Instant Download)
  - Language (English)
  - Files & Size (`#Files`, `#MB`)
  - Redlines (if applicable)
- **Price**
  - Non-member price shown
  - Member price displayed below
  - Cart price must match Order Summary
  - Subtotal and total must include decimals
- **Quantity Selector**
  - Adjusting quantity updates Order Summary subtotal in real time

---

## Global Pagination

### AC – Display Controls
- Pagination appears when results exceed per-page limit
- Controls appear at bottom of list
- Current page is highlighted

### AC – Navigate Next / Previous
- Clicking *Next* or *Previous* loads correct results
- Current page indicator updates

### AC – Jump to Page
- Clicking page number navigates to that page
- Page indicator updates accordingly

### AC – Boundary States
- First page:
  - *Previous* button hidden
- Last page:
  - *Next* button hidden

### AC – Retain Filters & Sort
- Filters and sort order persist across page navigation

### AC – Hide Pagination When Not Needed
- Pagination hidden when results ≤ one page

### AC – Results Per Page
- Dropdown options:
  - 10
  - 25
  - 50
  - 100

---

## Global Font Size Standardization

### Requirements
- Minimum font size: **12px**
- Preferred size for key UI text: **14–16px**
- Header and navigation text must not be 10px

### Pages Impacted
- Global navigation
- Home page
- Product detail page
- Cart
- Filters, labels, helper text, metadata

### Acceptance Cues
- No text rendered below **12px** on any viewport
- Mobile text readable without zooming
