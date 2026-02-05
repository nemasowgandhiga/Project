# NEMA Standards Store - UI Design Test Plan

## User Story

**Not explicitly provided in documentation**

The UI Design specifications describe visual and functional requirements for the NEMA Standards Store product card components, pagination, font standardization, and cart functionality.

---

## Acceptance Criteria

### Product Card Component (AC1-AC12)

**AC1:** Product cards display thumbnail images that download PDF previews when clicked  
**AC2:** Product cards show color tag attributes for Category (multiple), Version (Most Recent/Historical), and Program  
**AC3:** Product metadata includes Product Subtitle, Product Title, and Short Description (max 2 lines)  
**AC4:** Icon attributes display Publication Date, Languages (with hover tooltip), Other Editions (with hover tooltip), Amendments (with hover tooltip), and Redlines (with hover tooltip)  
**AC5:** Pricing information shows "Priced From" with non-member price (black) and member price (green) for logged-out users  
**AC6:** Pricing information shows "Priced From" with member price only for logged-in members  
**AC7:** Button group includes "ADD TO CART" (opens cart flyout from right) and "VIEW DETAILS" (navigates to PDP)  
**AC8:** Cart flyout displays only one product card at any time  
**AC9:** Yellow "New Version Available" banner is hidden on Most Recent editions  
**AC10:** Print + PDF Combo Edition is removed from all cards  
**AC11:** Geo-restriction red bar is removed from product cards on Cart page  
**AC12:** Font consistency maintained across Cart and Checkout review (short title = black bar, long title = white area)

### Other Edition (Historical) Cards (AC13-AC17)

**AC13:** Historical version cards hide Category tag attributes  
**AC14:** Historical version cards display "Historical Version" in Version tag  
**AC15:** Historical version cards hide Other Editions icon attribute  
**AC16:** Most Recent versions appear at top of the stack  
**AC17:** Other Editions section is completely hidden when no other editions exist (Cross-Sell section moves up)

### Cart Product Card (AC18-AC25)

**AC18:** Cart page displays Product Subtitle and Product Title  
**AC19:** Cart page includes Trash icon for item removal  
**AC20:** Cart page shows Geographic Restriction Banner and Updated Version Alert Banner when applicable  
**AC21:** Cart page displays Thumbnail with "Download Preview" link (downloads preview on click)  
**AC22:** Cart page shows attributes: Version, Published Date, Format, Language, Files & Size, Redlines (if applicable)  
**AC23:** Cart page displays non-member price and member price (member price shown below)  
**AC24:** Cart prices match Order Summary prices (subtotal and total must include decimals)  
**AC25:** Quantity selector updates Order Summary subtotal in real time

### Global Pagination (AC26-AC32)

**AC26:** Pagination controls appear at bottom of list when results exceed per-page limit  
**AC27:** Current page is highlighted in pagination controls  
**AC28:** Clicking Next/Previous buttons loads correct results and updates page indicator  
**AC29:** Clicking page number navigates to that page and updates indicator  
**AC30:** First page hides Previous button; Last page hides Next button  
**AC31:** Filters and sort order persist across page navigation  
**AC32:** Pagination is hidden when results fit on one page  

### Results Per Page (AC33)

**AC33:** Results per page dropdown offers options: 10, 25, 50, 100

### Global Font Size Standardization (AC34-AC36)

**AC34:** Minimum font size is 12px across all pages  
**AC35:** Key UI text uses 14-16px font size  
**AC36:** No text is rendered below 12px on any viewport; mobile text is readable without zooming

---

## Test Scenarios

### [TC001] Product Card - Thumbnail Image PDF Preview Download

**Acceptance Criteria:** AC1  
**Preconditions:** Browser is on NEMA Standards Store homepage with product cards displayed

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with Featured Products section displaying product cards
2. Identify a product card with a visible thumbnail image
   - **Expected:** Product thumbnail is displayed on the card
3. Click on the product thumbnail image
   - **Expected:** PDF preview file download is initiated
4. Verify the downloaded file is a valid PDF preview
   - **Expected:** File downloads successfully and can be opened as a PDF

#### Success Criteria
- Thumbnail click triggers PDF preview download
- Downloaded file is a valid PDF document

#### Failure Criteria
- Thumbnail does not respond to click
- Download does not initiate
- Downloaded file is corrupt or not a PDF

---

### [TC002] Product Card - Tag Attributes Display

**Acceptance Criteria:** AC2  
**Preconditions:** Browser is on NEMA Standards Store homepage

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
2. Locate a product card and identify tag attributes section
   - **Expected:** Tag attributes are visible at the top of the card
3. Verify Category tag(s) are displayed (multiple categories possible)
   - **Expected:** One or more category tags are shown (e.g., "Motors and Generators", "Arc Welding")
4. Verify Version tag displays either "Most Recent" or "Historical"
   - **Expected:** Version tag shows appropriate status
5. Verify Program tag is displayed when applicable
   - **Expected:** Program tag is shown if product belongs to a program

#### Success Criteria
- All three tag attribute types (Category, Version, Program) are visible when applicable
- Tags use color coding for visual distinction

#### Failure Criteria
- Tag attributes are missing or not visible
- Wrong tag information is displayed

---

### [TC003] Product Card - Product Metadata Display

**Acceptance Criteria:** AC3  
**Preconditions:** Browser is on NEMA Standards Store homepage

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
2. Select a product card and identify metadata section
   - **Expected:** Metadata section is visible below tags
3. Verify Product Subtitle is displayed (e.g., "ANSI/NEMA MG 00001-2024")
   - **Expected:** Product code/identifier is visible
4. Verify Product Title is displayed (e.g., "Motors & Generators – General Requirements")
   - **Expected:** Full product title is visible
5. Verify Short Description is displayed and truncated to maximum 2 lines
   - **Expected:** Brief summary is shown, truncated with ellipsis if exceeds 2 lines

#### Success Criteria
- All three metadata elements are present and readable
- Short description respects 2-line maximum

#### Failure Criteria
- Metadata elements are missing
- Short description exceeds 2 lines

---

### [TC004] Product Card - Icon Attributes and Tooltips

**Acceptance Criteria:** AC4  
**Preconditions:** Browser is on NEMA Standards Store homepage

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
2. Locate icon attributes section on a product card
   - **Expected:** Icon attributes are displayed horizontally
3. Verify Publication Date icon displays date in format "MMM YYYY" (e.g., "Jan 2025")
   - **Expected:** Publication date is shown in correct format
4. Hover over Languages icon
   - **Expected:** Tooltip appears listing all available languages (no duplicate English variants)
5. Hover over Other Editions icon (if enabled)
   - **Expected:** Tooltip displays links to other edition PDPs (or icon is disabled if none exist)
6. Hover over Amendments icon (if enabled)
   - **Expected:** Tooltip displays amendment links (or icon is disabled if none exist)
7. Hover over Redlines icon (if enabled)
   - **Expected:** Tooltip displays redline links (or icon is disabled if none exist)
8. Click a tooltip link
   - **Expected:** Link navigates to valid product detail page

#### Success Criteria
- All icon attributes are visible and functional
- Tooltips appear on hover with accurate information
- Tooltip links navigate to valid pages
- Icons are properly disabled when no data exists

#### Failure Criteria
- Icons do not display tooltips on hover
- Tooltip links are broken or navigate to incorrect pages
- Duplicate English language variants appear

---

### [TC005] Product Card - Pricing for Non-Member/Logged Out Users

**Acceptance Criteria:** AC5  
**Preconditions:** User is not logged in or is a non-member

#### Test Steps

1. Ensure user is logged out or logged in as a non-member
   - **Expected:** User session is in non-member state
2. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
3. Locate pricing information section on a product card
   - **Expected:** Pricing section is visible
4. Verify "Priced From" label is displayed
   - **Expected:** Label is shown as title of pricing section
5. Verify non-member price is displayed in black text
   - **Expected:** Price is shown in black color (e.g., "$815.00")
6. Verify member price is displayed in green text below non-member price
   - **Expected:** Discounted member price is shown in green (e.g., "Member: $715.00")

#### Success Criteria
- Both non-member and member prices are visible
- Correct color coding is applied (black for non-member, green for member)
- "Priced From" label is present

#### Failure Criteria
- Only one price is shown
- Colors are incorrect or missing
- Label is missing

---

### [TC006] Product Card - Pricing for Logged-In Members

**Acceptance Criteria:** AC6  
**Preconditions:** User is logged in as a member

#### Test Steps

1. Log in to NEMA Standards Store as a member
   - **Expected:** User is successfully authenticated as a member
2. Navigate to homepage with product cards
   - **Expected:** Homepage loads with product cards
3. Locate pricing information section on a product card
   - **Expected:** Pricing section is visible
4. Verify "Priced From" label is displayed
   - **Expected:** Label is shown as title of pricing section
5. Verify only member price is displayed
   - **Expected:** Single member price is shown (non-member price is hidden)

#### Success Criteria
- Member price is the only price displayed
- "Priced From" label is present
- Non-member price is not shown

#### Failure Criteria
- Both prices are shown
- Non-member price is displayed
- Label is missing

---

### [TC007] Product Card - Button Group Functionality

**Acceptance Criteria:** AC7, AC8  
**Preconditions:** Browser is on NEMA Standards Store homepage

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
2. Locate button group at bottom of a product card
   - **Expected:** Two buttons are visible: "ADD TO CART" and "VIEW DETAILS"
3. Click "VIEW DETAILS" button
   - **Expected:** Browser navigates to Product Detail Page (PDP) for the selected product
4. Navigate back to homepage
   - **Expected:** Homepage reloads
5. Click "ADD TO CART" button on a product card
   - **Expected:** Cart flyout slides in from right to left
6. Verify only one product card is displayed in the cart flyout
   - **Expected:** Cart flyout shows the added product card
7. Close cart flyout and add a different product
   - **Expected:** Cart flyout displays only the newly added product (replaces previous)

#### Success Criteria
- "VIEW DETAILS" navigates to correct PDP
- "ADD TO CART" opens cart flyout from right side
- Cart flyout displays only one product at a time
- Adding new product replaces previous product in flyout

#### Failure Criteria
- Buttons do not respond to clicks
- Cart flyout animation is incorrect
- Multiple products appear in flyout simultaneously

---

### [TC008] Product Card - Hide Yellow Banner on Most Recent Editions

**Acceptance Criteria:** AC9  
**Preconditions:** Browser is on NEMA Standards Store displaying Most Recent editions

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads with product cards
2. Filter or identify products tagged as "Most Recent"
   - **Expected:** Products with "Most Recent" version tag are visible
3. Inspect each Most Recent product card for yellow "New Version Available" banner
   - **Expected:** No yellow banner is present on Most Recent editions
4. Navigate to a Historical version product (if available)
   - **Expected:** Historical version card is displayed
5. Check if yellow "New Version Available" banner appears on Historical version
   - **Expected:** Banner may appear on Historical versions (but not on Most Recent)

#### Success Criteria
- Yellow "New Version Available" banner is not displayed on Most Recent edition cards
- Banner behavior is consistent across all Most Recent products

#### Failure Criteria
- Yellow banner appears on Most Recent edition cards
- Banner is missing on Historical editions where it should appear

---

### [TC009] Product Card - Remove Print + PDF Combo Edition

**Acceptance Criteria:** AC10  
**Preconditions:** Browser is on NEMA Standards Store with product listings

#### Test Steps

1. Navigate to NEMA Standards Store homepage or product listing page
   - **Expected:** Page loads with product cards
2. Inspect all displayed product cards
   - **Expected:** Product cards are visible
3. Verify no product card displays "Print + PDF Combo Edition" format option
   - **Expected:** Combo edition option is not present on any card
4. Navigate to Product Detail Page (PDP) for multiple products
   - **Expected:** PDP pages load
5. Verify format options on PDP do not include "Print + PDF Combo Edition"
   - **Expected:** Only individual format options (PDF, Printed Edition) are shown

#### Success Criteria
- "Print + PDF Combo Edition" is removed from all product cards
- Format options only show individual editions

#### Failure Criteria
- "Print + PDF Combo Edition" appears on any product card or PDP

---

### [TC010] Product Card - Remove Geo-Restriction Bar from Cart Page

**Acceptance Criteria:** AC11  
**Preconditions:** Product with geo-restriction is added to cart

#### Test Steps

1. Add a product with geographic restrictions to cart
   - **Expected:** Product is added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads with product card
3. Inspect product card on Cart page
   - **Expected:** Product details are displayed
4. Verify no geo-restriction red bar is displayed on the product card
   - **Expected:** Red bar is not present on Cart page product card
5. Compare with product card on other pages (PDP, product listing)
   - **Expected:** Geo-restriction information may be displayed differently on other pages

#### Success Criteria
- Geo-restriction red bar is removed from product cards on Cart page
- Product card displays all other required information

#### Failure Criteria
- Red geo-restriction bar appears on Cart page product card

---

### [TC011] Product Card - Font Consistency Across Cart and Checkout

**Acceptance Criteria:** AC12  
**Preconditions:** Products are added to cart

#### Test Steps

1. Add multiple products to cart (products with both short and long titles)
   - **Expected:** Products are added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads with product cards
3. Identify products with short titles on Cart page
   - **Expected:** Short titles are displayed in black bar area
4. Identify products with long titles on Cart page
   - **Expected:** Long titles are displayed in white area
5. Verify font size is consistent for all titles on Cart page
   - **Expected:** Font size remains constant regardless of title length
6. Proceed to Checkout review page
   - **Expected:** Checkout page loads with order summary
7. Compare font sizes on Checkout review with Cart page
   - **Expected:** Font sizes are identical between Cart and Checkout
8. Verify layout consistency (black bar for short, white area for long titles)
   - **Expected:** Layout rules are consistent across pages

#### Success Criteria
- Font size is consistent across Cart and Checkout pages
- Short titles use black bar; long titles use white area
- Layout consistency is maintained

#### Failure Criteria
- Font sizes differ between Cart and Checkout
- Layout rules are not consistent

---

### [TC012] Historical Edition Card - Tag Attribute Display on PDP

**Acceptance Criteria:** AC13, AC14, AC15  
**Preconditions:** User is viewing a historical version product on PDP

#### Test Steps

1. Navigate to Product Detail Page (PDP) for a historical version product
   - **Expected:** PDP loads for historical version
2. Scroll to "Other Editions" section
   - **Expected:** Other Editions section is visible
3. Inspect historical version cards in Other Editions section
   - **Expected:** Historical version cards are displayed
4. Verify Category tag attributes are hidden on historical version cards
   - **Expected:** No category tags are shown
5. Verify Version tag displays "Historical Version"
   - **Expected:** Version tag shows "Historical Version" text
6. Verify Other Editions icon attribute is hidden
   - **Expected:** Other Editions icon is not displayed

#### Success Criteria
- Category tags are not displayed on historical version cards
- Version tag correctly shows "Historical Version"
- Other Editions icon is hidden

#### Failure Criteria
- Category tags are visible
- Version tag is incorrect or missing
- Other Editions icon is displayed

---

### [TC013] Historical Edition Card - Card Stacking Order

**Acceptance Criteria:** AC16  
**Preconditions:** User is viewing a PDP with multiple editions

#### Test Steps

1. Navigate to Product Detail Page (PDP) for a product with multiple editions
   - **Expected:** PDP loads
2. Scroll to "Other Editions" section
   - **Expected:** Other Editions section displays edition cards
3. Verify Most Recent version appears at the top of the stack
   - **Expected:** Most Recent edition card is positioned first
4. Verify Historical versions are stacked below the Most Recent version
   - **Expected:** Historical versions appear in chronological order below Most Recent
5. Verify pricing information is displayed on all edition cards
   - **Expected:** Prices are visible on each card
6. Verify "Add to Cart" and "View Details" buttons are functional on all cards
   - **Expected:** Buttons respond to clicks

#### Success Criteria
- Most Recent version is at the top
- Historical versions are ordered chronologically below
- All cards display pricing and functional buttons

#### Failure Criteria
- Card order is incorrect
- Most Recent is not at top
- Buttons are non-functional

---

### [TC014] Historical Edition Card - Empty State for No Other Editions

**Acceptance Criteria:** AC17  
**Preconditions:** User is viewing a PDP for a product with no other editions

#### Test Steps

1. Navigate to Product Detail Page (PDP) for a product with no other editions
   - **Expected:** PDP loads
2. Scroll to where "Other Editions" section would typically appear
   - **Expected:** "Other Editions" section is not present
3. Verify "Other Editions" section is completely hidden
   - **Expected:** No heading, no cards, no placeholder is shown
4. Verify Cross-Sell section ("Customers who also bought…") is visible
   - **Expected:** Cross-Sell section appears in place of Other Editions
5. Verify Cross-Sell section has moved up to fill the space
   - **Expected:** No gap exists where Other Editions would have been

#### Success Criteria
- "Other Editions" section is completely hidden when no editions exist
- Cross-Sell section moves up to fill the space
- Page layout is seamless

#### Failure Criteria
- Empty "Other Editions" section is visible
- Cross-Sell section does not fill the space
- Layout gap is present

---

### [TC015] Cart Product Card - Display Product Information and Actions

**Acceptance Criteria:** AC18, AC19  
**Preconditions:** Product is added to cart

#### Test Steps

1. Add a product to cart via "ADD TO CART" button
   - **Expected:** Product is added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads with product card
3. Verify Product Subtitle is displayed (e.g., "NEMA 5g-1-2020")
   - **Expected:** Product code/identifier is visible
4. Verify Product Title is displayed (e.g., "5G Best Practices Technical Guidance Report")
   - **Expected:** Full product title is visible
5. Locate Trash icon on the product card
   - **Expected:** Trash icon is visible and labeled for removal
6. Click Trash icon
   - **Expected:** Product is removed from cart immediately

#### Success Criteria
- Product Subtitle and Title are displayed accurately
- Trash icon is visible and functional
- Clicking Trash removes item from cart

#### Failure Criteria
- Subtitle or Title is missing
- Trash icon does not remove product
- Incorrect product information is shown

---

### [TC016] Cart Product Card - Display Banners and Thumbnail

**Acceptance Criteria:** AC20, AC21  
**Preconditions:** Product with restrictions or available updates is in cart

#### Test Steps

1. Add a product with geographic restrictions to cart
   - **Expected:** Product is added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads
3. Verify Geographic Restriction Banner is displayed (if applicable)
   - **Expected:** Banner is visible on product card
4. Add or verify a product with an available updated version
   - **Expected:** Product with update is in cart
5. Verify Updated Version Alert Banner is displayed (if applicable)
   - **Expected:** Alert banner is visible
6. Locate product thumbnail on cart page
   - **Expected:** Thumbnail image is displayed
7. Verify "Download Preview" link or text is present near thumbnail
   - **Expected:** Link is visible
8. Click thumbnail or "Download Preview" link
   - **Expected:** PDF preview download is initiated

#### Success Criteria
- Geographic Restriction Banner displays when applicable
- Updated Version Alert Banner displays when applicable
- Thumbnail and "Download Preview" link are functional
- Clicking downloads PDF preview

#### Failure Criteria
- Banners do not appear when they should
- Thumbnail or link is missing
- Download does not initiate

---

### [TC017] Cart Product Card - Display Attributes

**Acceptance Criteria:** AC22  
**Preconditions:** Product is in cart

#### Test Steps

1. Add a product to cart
   - **Expected:** Product is added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads with product card
3. Verify Version attribute is displayed (Most Recent or Historical)
   - **Expected:** Version status is visible
4. Verify Published Date is displayed in format "MMM YYYY"
   - **Expected:** Publication date is shown (e.g., "Jan 2020")
5. Verify Format is displayed (e.g., "Secure PDF – Instant Download")
   - **Expected:** Format information is visible
6. Verify Language is displayed (e.g., "English")
   - **Expected:** Language is shown
7. Verify Files & Size is displayed (e.g., "#Files", "#MB")
   - **Expected:** File count and size are visible
8. If product has redlines, verify Redlines attribute is displayed
   - **Expected:** Redlines information is shown if applicable

#### Success Criteria
- All attributes are displayed accurately
- Format matches expected values
- Redlines appear only when applicable

#### Failure Criteria
- Attributes are missing or incorrect
- Format is unclear or wrong

---

### [TC018] Cart Product Card - Pricing Display and Matching

**Acceptance Criteria:** AC23, AC24  
**Preconditions:** Products are in cart

#### Test Steps

1. Add a product to cart as a non-member (logged out)
   - **Expected:** Product is added to cart
2. Navigate to Cart page
   - **Expected:** Cart page loads
3. Verify non-member price is displayed on product card
   - **Expected:** Non-member price is shown
4. Verify member price is displayed below non-member price
   - **Expected:** Member price is shown in green or highlighted
5. Note the cart product price
   - **Expected:** Price value is recorded
6. Scroll to Order Summary section
   - **Expected:** Order Summary is visible
7. Verify cart price matches the price in Order Summary
   - **Expected:** Prices are identical
8. Verify Subtotal and Total in Order Summary include decimals
   - **Expected:** Prices display with .00 decimal format (e.g., "$815.00")

#### Success Criteria
- Both non-member and member prices are displayed
- Cart product price matches Order Summary price
- Subtotal and Total include decimal points

#### Failure Criteria
- Prices do not match between card and summary
- Decimals are missing
- Only one price is shown when both should appear

---

### [TC019] Cart Product Card - Quantity Selector Real-Time Update

**Acceptance Criteria:** AC25  
**Preconditions:** Product is in cart

#### Test Steps

1. Add a product to cart
   - **Expected:** Product is added with quantity 1
2. Navigate to Cart page
   - **Expected:** Cart page loads with product card
3. Locate quantity selector on product card
   - **Expected:** Quantity selector is visible with current quantity
4. Note the current Order Summary subtotal
   - **Expected:** Subtotal value is recorded
5. Increase quantity using quantity selector (click + or type)
   - **Expected:** Quantity increases by 1
6. Observe Order Summary subtotal in real time
   - **Expected:** Subtotal updates immediately without page reload
7. Decrease quantity using quantity selector (click -)
   - **Expected:** Quantity decreases by 1
8. Verify Order Summary subtotal updates in real time again
   - **Expected:** Subtotal reflects new quantity immediately

#### Success Criteria
- Quantity selector adjusts product quantity
- Order Summary subtotal updates in real time (no page refresh needed)
- Calculations are accurate

#### Failure Criteria
- Subtotal does not update automatically
- Page requires refresh to show updated subtotal
- Calculations are incorrect

---

### [TC020] Global Pagination - Display and Navigation Controls

**Acceptance Criteria:** AC26, AC27, AC28, AC29  
**Preconditions:** Product listing page with results exceeding per-page limit

#### Test Steps

1. Navigate to Browse All Products or search results page
   - **Expected:** Page loads with product results
2. Scroll to bottom of product list
   - **Expected:** Pagination controls are visible at bottom
3. Verify pagination controls include Previous, page numbers, and Next buttons
   - **Expected:** All navigation elements are present
4. Verify current page is highlighted or visually distinct
   - **Expected:** Current page number has different styling
5. Click "Next" button
   - **Expected:** Next page of results loads
6. Verify page indicator updates to show current page number
   - **Expected:** Highlighted page number changes to reflect current page
7. Click a specific page number (e.g., page 3)
   - **Expected:** Selected page loads
8. Verify page indicator updates accordingly
   - **Expected:** Page number 3 is now highlighted
9. Click "Previous" button
   - **Expected:** Previous page loads
10. Verify page indicator updates correctly
    - **Expected:** Current page is highlighted accurately

#### Success Criteria
- Pagination controls appear when results exceed one page
- Current page is always highlighted
- Next/Previous and page number clicks load correct results
- Page indicator updates with each navigation action

#### Failure Criteria
- Pagination controls are missing
- Current page is not highlighted
- Navigation buttons load incorrect pages
- Page indicator does not update

---

### [TC021] Global Pagination - Boundary States

**Acceptance Criteria:** AC30  
**Preconditions:** Product listing page with multiple pages of results

#### Test Steps

1. Navigate to Browse All Products or search results page
   - **Expected:** Page loads with product results
2. Ensure you are on the first page of results
   - **Expected:** Page 1 is displayed
3. Scroll to pagination controls at bottom
   - **Expected:** Pagination controls are visible
4. Verify "Previous" button is hidden or disabled
   - **Expected:** "Previous" button does not appear or is grayed out
5. Navigate to the last page using "Next" or page number
   - **Expected:** Last page of results loads
6. Verify "Next" button is hidden or disabled on last page
   - **Expected:** "Next" button does not appear or is grayed out
7. Verify page numbers still allow navigation to other pages
   - **Expected:** Page number links remain functional

#### Success Criteria
- "Previous" button is hidden/disabled on first page
- "Next" button is hidden/disabled on last page
- Page navigation remains functional within boundaries

#### Failure Criteria
- "Previous" appears on first page
- "Next" appears on last page
- Clicking disabled buttons causes errors

---

### [TC022] Global Pagination - Persist Filters and Sort

**Acceptance Criteria:** AC31  
**Preconditions:** Product listing page with applied filters and sort options

#### Test Steps

1. Navigate to Browse All Products page
   - **Expected:** Page loads with product results
2. Apply one or more filters (e.g., Category = "Motors and Generators")
   - **Expected:** Results are filtered accordingly
3. Apply a sort option (e.g., Price: Low to High)
   - **Expected:** Results are sorted as specified
4. Navigate to page 2 using pagination controls
   - **Expected:** Page 2 loads
5. Verify applied filters remain active
   - **Expected:** Filters are still applied (e.g., only "Motors and Generators" products shown)
6. Verify sort order is maintained
   - **Expected:** Products are still sorted by selected criteria
7. Navigate to page 3
   - **Expected:** Page 3 loads
8. Confirm filters and sort persist on page 3
   - **Expected:** Filters and sort are retained

#### Success Criteria
- Filters persist across pagination
- Sort order persists across pagination
- No reset occurs when changing pages

#### Failure Criteria
- Filters are cleared on page change
- Sort order resets to default
- Results do not match filter/sort criteria

---

### [TC023] Global Pagination - Hide When Not Needed

**Acceptance Criteria:** AC32  
**Preconditions:** Product listing with results fitting on one page

#### Test Steps

1. Navigate to Browse All Products page
   - **Expected:** Page loads with product results
2. Apply filters to reduce results to fewer than per-page limit (e.g., 10 items)
   - **Expected:** Filtered results are displayed (fewer than 10, 25, 50, or 100 depending on setting)
3. Scroll to bottom of product list
   - **Expected:** Bottom of product list is reached
4. Verify pagination controls are not displayed
   - **Expected:** No pagination controls (Previous, Next, page numbers) are visible
5. Clear filters to display full product list (more than one page worth)
   - **Expected:** Full results are displayed
6. Verify pagination controls reappear
   - **Expected:** Pagination controls are now visible

#### Success Criteria
- Pagination controls are hidden when results fit on one page
- Pagination controls appear when results exceed one page
- Behavior is dynamic based on result count

#### Failure Criteria
- Pagination controls appear when not needed
- Pagination controls do not appear when needed

---

### [TC024] Global Pagination - Results Per Page Dropdown

**Acceptance Criteria:** AC33  
**Preconditions:** Product listing page with pagination enabled

#### Test Steps

1. Navigate to Browse All Products page
   - **Expected:** Page loads with product results
2. Locate "Results Per Page" dropdown control
   - **Expected:** Dropdown is visible near pagination controls
3. Click dropdown to expand options
   - **Expected:** Dropdown expands showing available options
4. Verify dropdown includes options: 10, 25, 50, 100
   - **Expected:** All four options are present
5. Select "10" option
   - **Expected:** Page reloads displaying 10 results per page
6. Verify pagination adjusts accordingly (more pages if applicable)
   - **Expected:** Pagination controls update to reflect 10 items per page
7. Select "100" option
   - **Expected:** Page reloads displaying up to 100 results per page
8. Verify pagination adjusts (fewer pages)
   - **Expected:** Pagination controls update or disappear if results fit on one page

#### Success Criteria
- Dropdown offers exactly 10, 25, 50, and 100 options
- Selecting an option updates results per page
- Pagination controls adjust dynamically

#### Failure Criteria
- Dropdown is missing or inaccessible
- Options are incorrect or incomplete
- Page does not respond to selection

---

### [TC025] Global Font Size - Minimum 12px Standard

**Acceptance Criteria:** AC34  
**Preconditions:** Browser is on NEMA Standards Store pages

#### Test Steps

1. Navigate to Global Navigation
   - **Expected:** Navigation bar is visible
2. Inspect font sizes of navigation text using browser DevTools
   - **Expected:** Font size is 12px or greater
3. Navigate to Homepage
   - **Expected:** Homepage loads
4. Inspect font sizes of key UI elements (buttons, labels, body text)
   - **Expected:** All text is 12px or greater
5. Navigate to Product Detail Page
   - **Expected:** PDP loads
6. Inspect font sizes on PDP (product metadata, descriptions, labels)
   - **Expected:** All text is 12px or greater
7. Navigate to Cart page
   - **Expected:** Cart page loads
8. Inspect font sizes on Cart (product titles, prices, helper text)
   - **Expected:** All text is 12px or greater
9. Navigate to Filters, labels, and helper text sections
   - **Expected:** Sections are visible
10. Inspect font sizes in filters and labels
    - **Expected:** All text is 12px or greater

#### Success Criteria
- No text anywhere on the site is rendered below 12px
- Font size consistency is maintained across all pages

#### Failure Criteria
- Any text is found to be smaller than 12px
- Inconsistent font sizing across pages

---

### [TC026] Global Font Size - Key UI Text 14-16px

**Acceptance Criteria:** AC35  
**Preconditions:** Browser is on NEMA Standards Store pages

#### Test Steps

1. Navigate to Homepage
   - **Expected:** Homepage loads
2. Identify key UI text elements (headings, primary buttons, important labels)
   - **Expected:** Key UI elements are visible
3. Inspect font sizes of key UI text using browser DevTools
   - **Expected:** Font sizes are 14px, 15px, or 16px
4. Navigate to Product Detail Page
   - **Expected:** PDP loads
5. Inspect key UI text on PDP (product title, section headings, button labels)
   - **Expected:** Font sizes are 14-16px
6. Navigate to Cart and Checkout pages
   - **Expected:** Cart and Checkout load
7. Inspect key UI text on Cart and Checkout (cart title, order summary labels, button text)
   - **Expected:** Font sizes are 14-16px
8. Verify header and navigation text is not 10px
   - **Expected:** Header/navigation font size is 12px or greater (preferably 14-16px)

#### Success Criteria
- Key UI text uses 14-16px font size
- Header and navigation text is not 10px
- Font sizing is appropriate for readability

#### Failure Criteria
- Key UI text uses sizes outside 14-16px range
- Header or navigation text is 10px

---

### [TC027] Global Font Size - Mobile Readability

**Acceptance Criteria:** AC36  
**Preconditions:** Browser is in mobile viewport or responsive design mode

#### Test Steps

1. Set browser to mobile viewport (e.g., 375px width)
   - **Expected:** Browser displays mobile version of site
2. Navigate to Homepage
   - **Expected:** Homepage loads in mobile view
3. Inspect font sizes of all text elements on mobile view
   - **Expected:** No text is below 12px
4. Attempt to read text without zooming
   - **Expected:** Text is legible without zooming
5. Navigate to Product Listing page
   - **Expected:** Product listing loads in mobile view
6. Inspect font sizes on product cards
   - **Expected:** All text is 12px or greater
7. Verify readability of product titles, descriptions, prices
   - **Expected:** All text is readable without zooming
8. Navigate to Product Detail Page in mobile view
   - **Expected:** PDP loads in mobile view
9. Verify font sizes and readability
   - **Expected:** All text is 12px or greater and readable without zoom
10. Navigate to Cart page in mobile view
    - **Expected:** Cart loads in mobile view
11. Verify font sizes and readability on Cart
    - **Expected:** All text is 12px or greater and readable without zoom

#### Success Criteria
- No text is rendered below 12px on any mobile viewport
- Mobile text is readable without zooming
- Responsive font sizing is implemented correctly

#### Failure Criteria
- Text smaller than 12px appears on mobile
- Text requires zooming to read
- Poor mobile font scaling

---

## Traceability Matrix

| Test Case | Acceptance Criteria Covered |
|-----------|----------------------------|
| TC001 | AC1 |
| TC002 | AC2 |
| TC003 | AC3 |
| TC004 | AC4 |
| TC005 | AC5 |
| TC006 | AC6 |
| TC007 | AC7, AC8 |
| TC008 | AC9 |
| TC009 | AC10 |
| TC010 | AC11 |
| TC011 | AC12 |
| TC012 | AC13, AC14, AC15 |
| TC013 | AC16 |
| TC014 | AC17 |
| TC015 | AC18, AC19 |
| TC016 | AC20, AC21 |
| TC017 | AC22 |
| TC018 | AC23, AC24 |
| TC019 | AC25 |
| TC020 | AC26, AC27, AC28, AC29 |
| TC021 | AC30 |
| TC022 | AC31 |
| TC023 | AC32 |
| TC024 | AC33 |
| TC025 | AC34 |
| TC026 | AC35 |
| TC027 | AC36 |

---

## Test Environment

- **Base URL:** https://fd-ep-ss-dev-eus-01-hbgpbba4hch8d9e2.a03.azurefd.net/us
- **Browsers:** Chrome, Firefox, Edge, Safari
- **Viewports:** Desktop (1920x1080), Tablet (768x1024), Mobile (375x667)
- **Test Data:** NEMA Standards Store Dev Environment Products

---

## Notes

- All test cases assume a fresh browser session unless otherwise specified
- Test data includes various product types with different attribute combinations
- Price values used in test cases are examples and may vary based on actual product data
- Font size verification requires browser DevTools inspection
- Some test cases may require specific products with certain attributes (e.g., geographic restrictions, available updates)
