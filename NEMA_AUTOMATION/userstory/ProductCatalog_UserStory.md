# Product Catalog & Storefront Management Specification

---

## Product Types

### User Story
As a developer, I need to know what product types are offered so that I can build and configure them correctly in store settings.

### Supported Product Types
- Standard
- Redline
- Amendment
- White Paper

### Behavior
- Product Type is selected from a dropdown list.
- During product creation, the admin user selects a **Type**.
- If `Type = Standard`, the product is treated as a primary Standard.
- If `Type ≠ Standard`, the product is treated as a **Supplemental Document** and must be associated with a parent Standard.

---

## Product Status Management

### User Story
As an Admin user, I want to assign a product status so that the catalog reflects current availability.

### Allowed Statuses
- Published
- Draft
- Archived

### Behavior
**Given** I am editing a Standard  
**When** I change the Status value  
**Then** the system updates visibility as follows:

- **Published**
  - Visible in storefront
  - Available for purchase
- **Draft**
  - Hidden from storefront search
  - Not purchasable
- **Archived**
  - Hidden from checkout
  - Displayed as *Not Available*

### Business Rules
- Only `Published` products are sellable.
- `Draft` and `Archived` products are excluded from public search and checkout.

---

## Create New Product

### User Story
As an Admin user, I need to create new products so that they can be managed and sold in the store.

### Entry Flow
**Given** an Admin is logged in  
**And** navigates to the Products page  
**When** the Admin clicks **Create Product**  
**Then** the system displays the product creation form

---

## Scenario A: Product Type = Standard

### General
- **Type** (single select)
  - Standard
  - Redline
  - Amendment
  - White Paper
- **Categories** (multi-select)
- **Tags** (multi-select)
  - Built Environment
  - Grid
  - Industrial Core
  - Mobility
  - Program Tags
    - Make It American
    - NEMA Motors

---

### Product Details
- **Product ID**
  - Auto-generated
  - Unique
  - Read-only
- **Document ID**
  - Input field
  - Mapped to relationship ID
  - Supports alphanumeric + special characters  
  - Example: `NEMA BC 1`
- **Product Subtitle / Short Title**
  - Example: `NEMA BC 1-2020`
- **Product Title**
  - High character limit (~120)
- **Short Description**
  - High character count input
- **Long Description**
  - Text area
  - Paragraphs supported
  - No rich text formatting required

---

### Metadata
- **Owner**
- **Account Code**
  - Example: `4300-0410-3050`
  - Fixed value for MVP
  - Stored in backend data model
  - Not required to display at product level
  - May move to global configuration in future phases
- **Publication Date** (date picker)
- **Modified Date**
  - Date picker
  - Hidden on initial creation
  - Visible only in edit mode
- **Number of Pages**
- **File Size**

---

### Variants
- **Format** (auto-populated)
  - PDF (Immediate Download)
  - Printed Edition (Ships in 2–5 Business Days)
- **Language** (auto-populated)
  - English (default)
  - Additional languages may be added manually

---

### Pricing Matrix
- Each variant has pricing for:
  - Members
  - Non-members
- Each variant includes toggles for:
  - Member Comp
  - Non-member Comp
- If variant price = `$0.00`
  - Comp toggle is automatically enabled

#### Nice-to-Have (Not Required for MVP)
- If a price is entered for English PDF, other language variants auto-populate the same price
- Manually entered prices are never overridden
- Final scope to be confirmed by PM

---

## Scenario B: Product Type ≠ Standard (Supplemental Documents)

- Product is treated as a **Supplemental Document**
- Category and Tag fields are hidden
- Admin must select a **Parent Standard** using Subtitle / Short Title
- Supplemental product inherits:
  - Categories
  - Tags
  from the parent Standard

### Included from Removed Story
- **Entity** and **Account Code** fields are read-only
- English language:
  - Active by default
- Spanish language:
  - Available but inactive by default

---

## Supplemental Documents – Admin Product Detail Page

### User Story
As an Admin, I want non-standard products to appear under their associated Standard.

### Rules
- If `Type ≠ Standard` **and** linked to a parent Standard:
  - Product appears in the parent’s **Supplemental Documents** section
- If `Type = Standard`:
  - Product does **not** appear in any Supplemental Documents section

### Empty State
If no supplemental documents exist, display:

> **No supplemental documents available**

### Supplemental Documents Table
Displayed **only** for Standard products.

Columns:
- Product Name
- Product Type (Amendment, White Paper, Redline)
- Product ID
- Status

---

## Regions – Geo Restrictions

### User Story
As an Admin, I need to define geo-restricted regions to control where products can be sold.

### Restricted Regions (Applied to All Products)
- Russia
- Belarus
- Iran
- Cuba
- North Korea
- Ukraine embargoed regions:
  - Crimea
  - Donetsk
  - Luhansk
  - Kherson
  - Zaporizhzhia

---

## Admin Product Detail Page

### User Story
As an Admin, I need to review and edit product details.

### Displayed Fields
- Product ID
- Document ID
  - If Supplemental Document, display Parent Standard ID
- Product Short Title
- Product Title
- Short Description
- Long Description

---

## Media

### Behavior
- When Admin selects **Add Media**
- System displays a modal allowing:
  - Preview Link
  - Thumbnail Link

---

## Options (Out-of-Box)

- **Format**
  - PDF (Immediate Download)
  - Printed Edition (Ships in 2–5 Business Days)
- **Language**
  - English

---

## Variants (Out-of-Box)
- Default Medusa variant behavior applies

---

## Custom Sections

### Supplemental Documents
- Displays non-standard products associated with this Standard
- Supplemental documents cannot have `Type = Standard`

### Related Products
- Allows assigning related products
- Products with `Status = Archived` cannot be related

### Sales Channels
- Hidden from UI

### Shipping Configuration
- Out-of-box functionality

---

## Organize Section
- Type
- Tags
- Categories

---

## Attributes Section
- Entity (e.g., NEMA, MITA, DICOM, ESFI)
- Account Code
- Publication Date
- Modified Date (edit mode only)
- Owner
- Number of Pages
- File Size

---

## Admin Product List Page

### User Story
As an Admin, I need to review all products in the catalog.

### Columns
- Product Short Title
- Product Type
- Product ID
- Status

---

## Storefront Visibility, Pricing & Catalog Management Enhancements

### Goal
Ensure consistent product lifecycle handling, accurate comped pricing, and improved admin experience.

---

## Acceptance Criteria

### Storefront Product Visibility
- Only products with `productStatus = Published` are visible
- Direct access to Draft or Archived products is blocked
- Product listing APIs exclude Draft and Archived products
- Related products exclude Archived supplements
- Blocked access returns appropriate error (404 or Forbidden)

---

### Admin Product List Management
- Replace default OOB list with custom widget
- Columns:
  - Product Short Title
  - Product Type
  - Product ID
  - Status
- Status column:
  - Badge display for Draft and Published
  - Filterable
- All columns sortable
- Pagination defaults to 20 items per page
- Widget displays `document_type` from metadata

---

### Comped Product Pricing Support
- Variants API accepts `$0.00` pricing
- Standards Product API includes `isNonMemberComped`
- Variant response includes:
  - `memberComped`
  - `nonMemberComped`
- Existing pricing behavior remains unchanged

---

### Admin Editing & Status Improvements
- Hide Medusa core fields:
  - Description
  - Subtitle
  - Handle
- Product status badge displays **Catalog Status (productStatus)**
- **Save as Draft** button:
  - Visible in create mode
  - Visible when editing Draft products
- Catalog Status is saved correctly on create/edit
- No regressions in existing Admin workflows

---