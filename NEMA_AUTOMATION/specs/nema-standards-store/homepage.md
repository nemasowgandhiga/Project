# NEMA Standards Store - Homepage E2E Test Plan

## Project Overview

This test plan covers end-to-end testing of the NEMA Standards Store homepage, ensuring all user-facing features work correctly across the entire system including navigation, product discovery, newsletter subscription, and responsive design elements.

---

## User Story

**As a** standards purchaser  
**I want** to browse the NEMA Standards Store homepage with clear navigation, product discovery options, and newsletter subscription  
**So that** I can easily find and access the standards I need while staying informed about updates

---

## Acceptance Criteria

### AC1: Navigation Bar Functionality
- Navigation is responsive and displays consistently across devices
- Navigation converts to a hamburger menu on mobile devices
- All links route to their respective pages
- The top navigation bar is sticky and remains visible while scrolling
- The NEMA logo in the top bar links to https://www.makeitelectric.org/

### AC2: Authentication State Display
- When not logged in, navigation displays "Login" button
- Clicking Login button prompts for credentials
- After successful login, navigation displays user's first/last name with profile icon

### AC3: Conditional Search Display
- Search is hidden on Homepage and Search Results Page
- Search is visible on all other pages

### AC4: Newsletter Subscription - Valid Email
- Valid email submission shows "You are subscribed" confirmation
- Email is stored in the mailing list system

### AC5: Newsletter Subscription - Invalid Email
- Invalid email format shows error message "Please enter a valid email address"
- Invalid email is not added to mailing list

### AC6: Newsletter Subscription - Duplicate Email
- Duplicate email shows message "This email is already subscribed"
- Duplicate email is not added to system

### AC7: Newsletter Subscription - Accessibility
- Input field and button have accessible labels
- Focus order allows subscription completion without barriers

### AC8: Footer Links Navigation
- All footer links (Contact Us, Careers, Electrical Safety Resources, Member Login) navigate correctly
- All social media links (LinkedIn, X/Twitter, YouTube) open correct pages
- Terms & Conditions, Privacy Policy, and NEMA Logo links work correctly

### AC9: Product Cards Display and Filtering
- Default display shows "Featured Products" with subtitle "Discover our bestselling NEMA Standards & Specifications"
- Category dropdown displays with "Most Popular" as default
- Category selection updates title and subtitle appropriately
- "Browse all Products" button links to search results page
- Product cards show only Publication Date icon attribute

### AC10: Hero Image Responsive Display
- Desktop (≥1200px): displays at 3:1 aspect ratio with focal area visible
- Tablet (768px-1199px): displays at 2:1 aspect ratio with centered focus
- Mobile (≤767px): displays at ~1:1 aspect ratio with preserved focal point

### AC11: Product Edition Display
- Only most recent edition of products is displayed on homepage, category listings, and product lists

---

## Traceability Matrix

| Test Case ID | Test Case Title | Covered AC |
|--------------|-----------------|------------|
| [TC001] | Verify Homepage Load and Navigation Bar Elements | AC1 |
| [TC002] | Verify Navigation Sticky Behavior on Scroll | AC1 |
| [TC003] | Verify NEMA Logo Navigation to Make It Electric | AC1 |
| [TC004] | Verify All Navigation Links Routing | AC1 |
| [TC005] | Verify Login Button Display When Not Authenticated | AC2 |
| [TC006] | Verify Login Button Triggers Credential Prompt | AC2 |
| [TC007] | Verify User Name Display After Login | AC2 |
| [TC008] | Verify Search Hidden on Homepage | AC3 |
| [TC009] | Verify Newsletter Subscription with Valid Email | AC4 |
| [TC010] | Verify Newsletter Subscription with Invalid Email | AC5 |
| [TC011] | Verify Newsletter Subscription with Duplicate Email | AC6 |
| [TC012] | Verify Newsletter Section Accessibility | AC7 |
| [TC013] | Verify Footer Navigation Links | AC8 |
| [TC014] | Verify Social Media Links | AC8 |
| [TC015] | Verify Legal Links in Footer | AC8 |
| [TC016] | Verify Featured Products Default Display | AC9 |
| [TC017] | Verify Product Category Filter Functionality | AC9 |
| [TC018] | Verify Browse All Products Button Navigation | AC9 |
| [TC019] | Verify Product Card Icon Attributes | AC9 |
| [TC020] | Verify Hero Image Desktop Responsive Display | AC10 |
| [TC021] | Verify Hero Image Tablet Responsive Display | AC10 |
| [TC022] | Verify Hero Image Mobile Responsive Display | AC10 |
| [TC023] | Verify Only Latest Product Edition Display | AC11 |

---

## Test Scenarios

### [TC001] Verify Homepage Load and Navigation Bar Elements

**Covers:** AC1

#### Preconditions
- Browser is open
- No user is logged in

#### Test Steps

1. Navigate to NEMA Standards Store homepage (https://nema-store-dev.medusajs.app/app/)
   - **Expected:** Homepage loads successfully

2. Verify NEMA logo is visible in the top-left of navigation bar
   - **Expected:** NEMA logo with tagline is displayed

3. Verify navigation items are visible on the right side: "Store Home", "Help & Support", "Login", "Cart", "Search"
   - **Expected:** All navigation items are present and properly aligned

4. Verify navigation bar has consistent styling and is fully visible
   - **Expected:** Navigation displays with proper branding and spacing

#### Success Criteria
- Homepage loads without errors
- All navigation elements are visible and properly positioned
- Navigation bar appears responsive and professional

---

### [TC002] Verify Navigation Sticky Behavior on Scroll

**Covers:** AC1

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Navigate to homepage and verify initial position of navigation bar
   - **Expected:** Navigation bar is visible at top of page

2. Scroll down the page 500 pixels
   - **Expected:** Navigation bar remains visible and stays at top of viewport

3. Scroll down to bottom of page
   - **Expected:** Navigation bar continues to remain visible (sticky)

4. Scroll back up to top of page
   - **Expected:** Navigation bar remains in place without flickering

#### Success Criteria
- Navigation bar remains sticky and visible during all scroll actions
- No layout shifts or visual glitches occur during scrolling

---

### [TC003] Verify NEMA Logo Navigation to Make It Electric

**Covers:** AC1

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Locate the NEMA logo in the top navigation bar
   - **Expected:** NEMA logo is visible

2. Click on the NEMA logo
   - **Expected:** New tab or current tab navigates to https://www.makeitelectric.org/

3. Verify the Make It Electric website loads successfully
   - **Expected:** Make It Electric homepage is displayed

#### Success Criteria
- NEMA logo is clickable
- Logo correctly navigates to Make It Electric website
- Link opens properly (either in new tab or current tab per design spec)

---

### [TC004] Verify All Navigation Links Routing

**Covers:** AC1

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Click "Store Home" navigation link
   - **Expected:** Page remains on or navigates to homepage

2. Click "Help & Support" navigation link
   - **Expected:** Help & Support page loads

3. Click "Cart" icon/link in navigation
   - **Expected:** Shopping cart page or overlay displays

4. Verify each link navigates to correct destination without errors
   - **Expected:** All navigation links are functional

#### Success Criteria
- All navigation links are clickable and functional
- Each link routes to its intended destination
- No broken links or 404 errors occur

---

### [TC005] Verify Login Button Display When Not Authenticated

**Covers:** AC2

#### Preconditions
- Browser is open
- User is NOT logged in
- Any existing session is cleared

#### Test Steps

1. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads successfully

2. Look at the top navigation bar
   - **Expected:** A navigation item labeled "Login" is visible

3. Verify no user name or profile icon is displayed
   - **Expected:** Only "Login" text/button is shown, no user identity displayed

#### Success Criteria
- "Login" navigation item is clearly visible
- No authenticated user information is shown
- Login button is positioned correctly in navigation bar

---

### [TC006] Verify Login Button Triggers Credential Prompt

**Covers:** AC2

#### Preconditions
- Browser is open
- User is NOT logged in
- User is on the homepage with "Login" button visible

#### Test Steps

1. Click the "Login" button in navigation bar
   - **Expected:** Login page or login modal appears

2. Verify login form contains email/username field
   - **Expected:** Email/username input field is present

3. Verify login form contains password field
   - **Expected:** Password input field is present

4. Verify "Continue with Email" or similar submit button is present
   - **Expected:** Login form is complete and ready for credential entry

#### Success Criteria
- Login button successfully triggers authentication flow
- Login form displays all required fields
- User can enter credentials in the form

---

### [TC007] Verify User Name Display After Login

**Covers:** AC2

#### Preconditions
- Browser is open
- User has valid login credentials
- User is on login page/modal

#### Test Steps

1. Enter valid email address in the email field
   - **Expected:** Email is accepted in field

2. Enter valid password in the password field
   - **Expected:** Password is masked and accepted

3. Click "Continue with Email" or login submit button
   - **Expected:** Login is processed

4. After successful authentication, observe the navigation bar
   - **Expected:** "Login" button is replaced with user's first/last name and profile icon

5. Verify user name is displayed correctly
   - **Expected:** Actual user name matches logged-in account

#### Success Criteria
- Login process completes successfully
- Navigation updates to show user name instead of "Login"
- Profile icon appears next to user name
- User identity is clearly visible in navigation

---

### [TC008] Verify Search Hidden on Homepage

**Covers:** AC3

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Navigate to the homepage
   - **Expected:** Homepage loads successfully

2. Examine the top navigation bar for search icon or search input field
   - **Expected:** Search icon/input is NOT visible in navigation bar (a more prominent search bar exists on the homepage itself)

3. Navigate to a non-homepage page (e.g., Help & Support or Product Detail page)
   - **Expected:** Different page loads

4. Examine the navigation bar on the non-homepage page
   - **Expected:** Search icon/input IS visible in navigation bar

#### Success Criteria
- Search is hidden from navigation on Homepage
- Search appears in navigation on non-homepage pages
- Prominent search bar exists on homepage (if applicable)

---

### [TC009] Verify Newsletter Subscription with Valid Email

**Covers:** AC4

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage
- Email address has NOT been previously subscribed

#### Test Steps

1. Scroll down to the footer section of the homepage
   - **Expected:** Footer with "Subscribe to Newsletter" section is visible

2. Locate the email input field in the newsletter subscription section
   - **Expected:** Email input field is present and empty

3. Enter a valid email address (e.g., testuser@example.com)
   - **Expected:** Email is entered successfully in the field

4. Click the "Subscribe" button
   - **Expected:** Subscription request is submitted

5. Observe the confirmation message
   - **Expected:** Confirmation message stating "You are subscribed" is displayed

6. Verify email is added to mailing list system (if backend verification is possible)
   - **Expected:** Email appears in mailing list

#### Success Criteria
- Valid email is accepted by the form
- "You are subscribed" confirmation message displays
- Email is successfully stored in the system

---

### [TC010] Verify Newsletter Subscription with Invalid Email

**Covers:** AC5

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Scroll down to the footer section of the homepage
   - **Expected:** Footer with "Subscribe to Newsletter" section is visible

2. Locate the email input field in the newsletter subscription section
   - **Expected:** Email input field is present

3. Enter an invalid email format (e.g., "user@" or "invalidemail")
   - **Expected:** Invalid email is entered in the field

4. Click the "Subscribe" button
   - **Expected:** Form validates the email format

5. Observe the error message
   - **Expected:** Error message stating "Please enter a valid email address" is displayed

6. Verify email is NOT added to mailing list (if backend verification is possible)
   - **Expected:** Invalid email is rejected and not stored

#### Success Criteria
- Invalid email format is detected by validation
- Error message clearly indicates the issue
- Invalid email is not added to mailing list system

---

### [TC011] Verify Newsletter Subscription with Duplicate Email

**Covers:** AC6

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage
- An email address has ALREADY been subscribed to the newsletter

#### Test Steps

1. Scroll down to the footer section of the homepage
   - **Expected:** Footer with "Subscribe to Newsletter" section is visible

2. Locate the email input field in the newsletter subscription section
   - **Expected:** Email input field is present

3. Enter an email address that is already subscribed (e.g., existing@example.com)
   - **Expected:** Email is entered in the field

4. Click the "Subscribe" button
   - **Expected:** System checks for duplicate

5. Observe the message displayed
   - **Expected:** Message stating "This email is already subscribed" is displayed

6. Verify email is NOT duplicated in the system (if backend verification is possible)
   - **Expected:** Only one instance of the email exists in mailing list

#### Success Criteria
- Duplicate email is detected by the system
- Appropriate message informs user email is already subscribed
- No duplicate entries are created in mailing list

---

### [TC012] Verify Newsletter Section Accessibility

**Covers:** AC7

#### Preconditions
- Browser is open
- Screen reader software is enabled (e.g., NVDA, JAWS, or VoiceOver)
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Navigate to the newsletter subscription section using keyboard/screen reader
   - **Expected:** Section is reachable via keyboard navigation

2. Verify the email input field has an accessible label
   - **Expected:** Screen reader announces a clear label for the input field (e.g., "Email address")

3. Verify the Subscribe button has an accessible label
   - **Expected:** Screen reader announces button purpose (e.g., "Subscribe" or "Submit")

4. Tab through the newsletter section to verify focus order
   - **Expected:** Focus moves logically from email field to Subscribe button

5. Attempt to complete newsletter subscription using only keyboard
   - **Expected:** User can enter email and submit without using a mouse

#### Success Criteria
- All form elements have proper accessible labels
- Focus order is logical and intuitive
- Newsletter subscription can be completed using keyboard only
- Screen reader provides clear announcements for all elements

---

### [TC013] Verify Footer Navigation Links

**Covers:** AC8

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Scroll to the footer section of the homepage
   - **Expected:** Footer section is visible

2. Click "Contact Us" link
   - **Expected:** Navigates to https://www.nema.org/about/contact

3. Return to homepage and click "Careers" link
   - **Expected:** Navigates to https://www.esfi.org/

4. Return to homepage and click "Electrical Safety Resources" link
   - **Expected:** Navigates to https://www.esfi.org/

5. Return to homepage and click "Member Login" link
   - **Expected:** Navigates to https://www.nema.org/Sitefinity/Authenticate/OpenID/login?signin=76530699fd9b5c9dc01e59808213f602

6. Verify each link opens correctly (new tab or same tab per design)
   - **Expected:** All links navigate to correct destinations without errors

#### Success Criteria
- All footer navigation links are clickable
- Each link navigates to the correct URL
- Links open in appropriate tab context (new or same)
- No broken links or 404 errors

---

### [TC014] Verify Social Media Links

**Covers:** AC8

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Scroll to the footer section of the homepage
   - **Expected:** Footer with social media icons/links is visible

2. Click "LinkedIn" social media link/icon
   - **Expected:** Opens https://www.linkedin.com/company/nema/ (typically in new tab)

3. Return to homepage and click "X (Twitter)" social media link/icon
   - **Expected:** Opens https://x.com/nemaupdates (typically in new tab)

4. Return to homepage and click "YouTube" social media link/icon
   - **Expected:** Opens https://www.youtube.com/NEMAVue (typically in new tab)

5. Verify each social media page loads correctly
   - **Expected:** Correct social media profile pages are displayed

#### Success Criteria
- All social media links are clickable and visible
- Each link opens the correct social media profile
- Links typically open in new tabs to preserve user's position on site
- No broken links

---

### [TC015] Verify Legal Links in Footer

**Covers:** AC8

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Scroll to the footer section of the homepage
   - **Expected:** Footer section with copyright and legal links is visible

2. Verify copyright text displays "Copyright © [Current Year] NEMA. All rights reserved."
   - **Expected:** Copyright text is present with current year

3. Click "Terms & Conditions" link
   - **Expected:** Navigates to https://www.makeitelectric.org/terms-conditions/

4. Return to homepage and click "Privacy Policy" link
   - **Expected:** Navigates to https://www.makeitelectric.org/privacy-policy/

5. Click the NEMA logo in footer (if present)
   - **Expected:** Navigates to https://www.makeitelectric.org/

#### Success Criteria
- Copyright text is accurate and displays current year
- Terms & Conditions link navigates correctly
- Privacy Policy link navigates correctly
- NEMA logo link (if in footer) navigates to Make It Electric
- All legal links open correctly

---

### [TC016] Verify Featured Products Default Display

**Covers:** AC9

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Navigate to the homepage
   - **Expected:** Homepage loads successfully

2. Locate the Featured Products section on the homepage
   - **Expected:** Featured Products section is visible

3. Verify the section title displays "Featured Products"
   - **Expected:** Title reads exactly "Featured Products"

4. Verify the subtitle displays "Discover our bestselling NEMA Standards & Specifications"
   - **Expected:** Subtitle text is correct

5. Locate the Category dropdown filter
   - **Expected:** Dropdown is visible opposite the title

6. Verify the dropdown label is "Category"
   - **Expected:** Dropdown has "Category" label

7. Verify the dropdown default value is "Most Popular"
   - **Expected:** "Most Popular" is selected by default

8. Verify product cards are displayed below the header
   - **Expected:** Multiple product cards are visible

#### Success Criteria
- Featured Products section displays with correct title and subtitle
- Category dropdown shows "Most Popular" as default
- Product cards are visible and properly formatted

---

### [TC017] Verify Product Category Filter Functionality

**Covers:** AC9

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage
- Featured Products section is visible with Category dropdown

#### Test Steps

1. Click on the Category dropdown in Featured Products section
   - **Expected:** Dropdown expands showing category options

2. Select a category from the dropdown (e.g., "Lighting" or "Motors and Generators")
   - **Expected:** Category is selected

3. Observe the section title and subtitle
   - **Expected:** Title and subtitle update to reflect the selected category

4. Verify product cards update to show products from selected category
   - **Expected:** Displayed products match the selected category

5. Select "Most Popular" from dropdown to return to default
   - **Expected:** Title, subtitle, and products return to default Featured Products display

#### Success Criteria
- Category dropdown is functional and responsive
- Title and subtitle update based on category selection
- Product cards filter correctly based on selected category
- Default state can be restored

---

### [TC018] Verify Browse All Products Button Navigation

**Covers:** AC9

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Locate the Featured Products section on the homepage
   - **Expected:** Featured Products section is visible

2. Locate the "Browse all Products" button (should be at bottom-center per Demo 5 feedback)
   - **Expected:** "Browse all Products" text button is visible at bottom-center of section

3. Click the "Browse all Products" button
   - **Expected:** Button click is registered

4. Verify navigation to a search results or product listing page
   - **Expected:** User is taken to a page showing all available products

5. Verify the products page allows filtering
   - **Expected:** Filter options are available on the products page

#### Success Criteria
- "Browse all Products" button is visible and positioned correctly (bottom-center)
- Button navigates to comprehensive product listing page
- Product listing page provides filtering functionality

---

### [TC019] Verify Product Card Icon Attributes

**Covers:** AC9

#### Preconditions
- Browser is open
- User is on the NEMA Standards Store homepage
- Featured Products section with product cards is visible

#### Test Steps

1. Locate product cards in the Featured Products section
   - **Expected:** Multiple product cards are displayed

2. Examine each product card for icon attributes/badges
   - **Expected:** Product cards show various information icons

3. Verify that ONLY the "Publication Date" icon attribute is visible on product cards
   - **Expected:** Publication Date icon is present

4. Verify that other icon attributes (if any) are hidden on homepage product cards
   - **Expected:** No additional icon attributes beyond Publication Date are shown

5. Check multiple product cards to ensure consistency
   - **Expected:** All homepage product cards follow the same icon attribute rule

#### Success Criteria
- Product cards display Publication Date icon attribute
- All other icon attributes are hidden on homepage
- Icon attribute display is consistent across all product cards

---

### [TC020] Verify Hero Image Desktop Responsive Display

**Covers:** AC10

#### Preconditions
- Browser is open
- Desktop viewport is set to ≥1200px width

#### Test Steps

1. Set browser viewport to desktop size (e.g., 1920x1080 or 1400x900)
   - **Expected:** Viewport is set to desktop dimensions

2. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads

3. Observe the hero banner/image at top of homepage
   - **Expected:** Hero image is visible

4. Verify hero image displays at approximately 3:1 aspect ratio
   - **Expected:** Image width is roughly 3 times the height

5. Verify primary focal area (globe and headline) is visible without distortion
   - **Expected:** Key visual elements are clear and properly positioned

6. Verify no text is baked into the image; all text is overlaid via HTML/CSS
   - **Expected:** Text is separate from background image

#### Success Criteria
- Hero image displays at 3:1 aspect ratio on desktop
- Focal area (globe/headline) is clearly visible
- No image distortion occurs
- Text overlay is properly rendered

---

### [TC021] Verify Hero Image Tablet Responsive Display

**Covers:** AC10

#### Preconditions
- Browser is open
- Tablet viewport is set between 768px and 1199px width

#### Test Steps

1. Set browser viewport to tablet size (e.g., 768x1024 or 1024x768)
   - **Expected:** Viewport is set to tablet dimensions

2. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads

3. Observe the hero banner/image at top of homepage
   - **Expected:** Hero image is visible

4. Verify hero image adjusts to approximately 2:1 aspect ratio
   - **Expected:** Image width is roughly 2 times the height

5. Verify visual focus is maintained in the center area
   - **Expected:** Key visual elements remain centered and visible

6. Verify text overlay adjusts appropriately for tablet view
   - **Expected:** Text remains readable and properly positioned

#### Success Criteria
- Hero image displays at 2:1 aspect ratio on tablet
- Central focal area is visible and centered
- Image adjusts responsively without distortion
- Text overlay is legible on tablet viewport

---

### [TC022] Verify Hero Image Mobile Responsive Display

**Covers:** AC10

#### Preconditions
- Browser is open
- Mobile viewport is set to ≤767px width

#### Test Steps

1. Set browser viewport to mobile size (e.g., 375x667 or 414x896)
   - **Expected:** Viewport is set to mobile dimensions

2. Navigate to NEMA Standards Store homepage
   - **Expected:** Homepage loads

3. Observe the hero banner/image at top of homepage
   - **Expected:** Hero image is visible

4. Verify mobile-optimized version displays at approximately 1:1 aspect ratio
   - **Expected:** Image height and width are roughly equal

5. Verify image crops vertically to preserve central focal point
   - **Expected:** Key visual elements (globe/headline) remain visible

6. Verify title/headline text legibility is preserved
   - **Expected:** Text is readable on small mobile screen

7. Verify text overlay scales appropriately for mobile
   - **Expected:** Text size and positioning are optimized for mobile

#### Success Criteria
- Hero image displays at ~1:1 aspect ratio on mobile
- Vertical cropping preserves focal point
- Title/headline remains legible
- Text overlay is properly scaled for mobile view
- No horizontal scrolling is required

---

### [TC023] Verify Only Latest Product Edition Display

**Covers:** AC11

#### Preconditions
- Browser is open
- Multiple editions of the same product exist in the system
- User is on the NEMA Standards Store homepage

#### Test Steps

1. Navigate to the homepage and locate Featured Products section
   - **Expected:** Featured Products with product cards are visible

2. Identify products that have multiple editions available
   - **Expected:** Products can be identified

3. Verify only the most recent edition of each product is displayed
   - **Expected:** Only latest edition shows on homepage

4. Navigate to a category listing page (via Category dropdown or Browse All Products)
   - **Expected:** Category listing page loads

5. Verify only the most recent edition of products is shown in category view
   - **Expected:** Only latest editions displayed

6. Navigate to a full product list view
   - **Expected:** Product list page loads

7. Verify only the most recent edition of each product appears in the list
   - **Expected:** Only latest editions are shown across all product views

#### Success Criteria
- Homepage displays only most recent product editions
- Category listings display only most recent editions
- Product list views display only most recent editions
- Older editions are not visible in these views (but may be accessible via product detail pages)

---

## Test Execution Notes

### Test Data Requirements
- Valid email addresses for newsletter subscription testing
- Invalid email formats for validation testing
- Previously subscribed email addresses for duplicate testing
- Valid user credentials for authentication testing
- Multiple viewport sizes/devices for responsive testing

### Environment Requirements
- Supported browsers: Chrome, Firefox, Safari, Edge (latest versions)
- Device viewports: Desktop (≥1200px), Tablet (768-1199px), Mobile (≤767px)
- Screen reader software for accessibility testing
- Network connectivity for external link verification

### Test Execution Order
- Tests can be executed independently in any order
- Each test assumes a fresh/clean state unless specified in preconditions
- Authentication state should be reset between relevant tests
- Browser cache may need clearing for certain newsletter subscription tests

### Known Constraints
- Demo feedback items (Browse All Products button position, Product Editions) are incorporated into test cases
- Search visibility logic requires testing across multiple page types
- Newsletter subscription backend verification may require system access
- Responsive testing requires browser developer tools or physical devices

---

## Questions / Assumptions

### Assumptions Made During Test Planning
1. **Newsletter Backend:** Assuming backend system provides feedback for duplicate email detection and storage confirmation
2. **Authentication:** Assuming test environment has accessible test user accounts with known credentials
3. **Product Editions:** Assuming system correctly filters to show only latest editions without manual intervention
4. **External Links:** Assuming external links (NEMA.org, ESFI, Make It Electric) are accessible and stable during testing
5. **Screen Reader Testing:** Assuming standard screen reader software compatibility (NVDA, JAWS, VoiceOver)

### Questions for Clarification
1. Should external links (footer, social media) open in new tabs or same tab?
2. Are there specific accessibility WCAG level requirements (A, AA, AAA)?
3. Should newsletter subscription persist across browser sessions/cookies?
4. What should happen if "Browse All Products" is clicked when no products exist?
5. Should responsive testing include specific device models or just viewport sizes?

---

## Test Plan Summary

**Total Test Cases:** 23  
**Coverage:** All 11 Acceptance Criteria are covered by one or more test cases  
**Test Types:** Functional, UI, Responsive Design, Accessibility, Navigation, Integration  
**Priority:** High - Homepage is the primary entry point for users  

This test plan ensures comprehensive E2E validation of all homepage functionalities, from navigation and authentication through product discovery and newsletter subscription, across all device types and user scenarios.
