# Site Navigation

## Global Navigation

### User Story
As a standards purchaser, I want to see a clear top navigation bar with the NEMA logo and tagline on the left, and navigation items on the right (Store Home, Help & Support, Login or User Name, Cart, and Search), so that I can easily find the area of the site I need.

### Acceptance Criteria
- Navigation is responsive and displays consistently across devices.
- Navigation converts to a hamburger menu on mobile devices.
- All links route to their respective pages.
- The top navigation bar is sticky and remains visible while scrolling.
- The NEMA logo in the top bar links to **https://www.makeitelectric.org/**.

#### Authentication States
- **Given** I’m not logged in  
  **Then** I should see a navigation item called **“Login”**.  
- **When** I click the Login button  
  **Then** I should be prompted to enter my login credentials.  
- **After** successful login  
  **Then** the navigation item should change to display my first/last name with a profile icon.

#### Scenario: Hiding Search in the Navigation Bar
- **Given** I’m on the Homepage or the Search Results Page (or any page where a more prominent search bar is used)  
  **Then** the search icon/input in the navigation should not be visible.  
- **Else**  
  **Then** the search in the navigation should be visible.

---

# Global Footer & Newsletter Signup

## User Story
As a standards purchaser, I want to subscribe to the NEMA newsletter from the footer so that I can receive updates about new standards, certifications, and announcements directly in my inbox.

## Acceptance Criteria

### Scenario: Subscribing with a Valid Email
- **Given** I am on the homepage  
- **And** I see the **Subscribe to Newsletter** section  
- **When** I enter a valid email address  
- **And** I click the **Subscribe** button  
- **Then** I should see a confirmation message stating **“You are subscribed”**  
- **And** the email address should be stored in the mailing list system.

### Scenario: Subscribing with an Invalid Email
- **Given** I am on the homepage  
- **And** I see the **Subscribe to Newsletter** section  
- **When** I enter an invalid email format (e.g., `user@`)  
- **And** I click the **Subscribe** button  
- **Then** I should see an error message stating **“Please enter a valid email address”**  
- **And** my email should not be added to the mailing list.

### Scenario: Subscribing with a Duplicate Email
- **Given** I have already subscribed with my email address  
- **When** I enter the same email address again  
- **And** I click the **Subscribe** button  
- **Then** I should see a message stating **“This email is already subscribed”**  
- **And** my email should not be duplicated in the system.

### Scenario: Accessibility Compliance
- **Given** I am navigating using a screen reader  
- **When** I reach the newsletter subscription section  
- **Then** the input field and button must have accessible labels  
- **And** the focus order should allow me to complete the subscription without barriers.

---

## Footer Links

- **Contact Us**  
  https://www.nema.org/about/contact
- **Careers**  
  https://www.esfi.org/
- **Electrical Safety Resources**  
  https://www.esfi.org/
- **Member Login**  
  https://www.nema.org/Sitefinity/Authenticate/OpenID/login?signin=76530699fd9b5c9dc01e59808213f602

## Social Links
- **LinkedIn**  
  https://www.linkedin.com/company/nema/
- **X (Twitter)**  
  https://x.com/nemaupdates
- **YouTube**  
  https://www.youtube.com/NEMAVue

## Copyright
- Copyright © [Year] NEMA. All rights reserved.
- **Terms & Conditions**  
  https://www.makeitelectric.org/terms-conditions/
- **Privacy Policy**  
  https://www.makeitelectric.org/privacy-policy/
- **NEMA Logo** (links to Make It Electric)  
  https://www.makeitelectric.org/

---

# Homepage – Product Card Group 1

## User Story
As a standards purchaser, I want to see a group of product cards on the homepage so that I can quickly discover products that may be of interest to me.

## Acceptance Criteria
- Default title: **Featured Products**
- Default subtitle:  
  *“Discover our bestselling NEMA Standards & Specifications”*
- A dropdown filter is displayed opposite the title:
  - Label: **Category**
  - Default value: **Most Popular**
- When the user changes the **Category** selection:
  - The title and subtitle update to match the selected category.
- A text button labeled **Browse all Products** is available:
  - Links to a search results page listing all products.
  - Allows further filtering.
- Product cards on the homepage:
  - Hide all icon attributes except **Publication Date**.

### Category Options
- Arc Welding
- Batteries
- Busways and Accessories
- Carbon / Manufactured Graphite
- Communications and Signaling
- Conduits
- Connectors
- Distribution Equipment
- Enclosures
- Grounding Rods
- Industrial Automation Controls
- Industrial Imaging and Communications
- Insulation Products
- Lighting
- Make It American™
- Measuring and Metering
- Medical
- Motors and Generators
- Outlet and Switch Boxes
- Power Conversion
- Protective Devices
- Raceways
- Residential Controls
- Safety
- Transformers
- Transportation Management
- Wire and Cable
- Wiring Devices

---

# Homepage – Hero & Feature Banner Images

## User Story
As a UX/UI Designer, I want standardized image aspect ratios and responsive breakpoints for hero and feature banner images so that homepage visuals render consistently across devices while maintaining optimal focal point visibility.

## Acceptance Criteria

### Scenario 1: Desktop View
- **Given** the viewport is ≥1200px  
- **When** the hero image loads  
- **Then** it should display at a **3:1** aspect ratio  
- **And** the primary focal area (globe and headline) remains visible without distortion.

### Scenario 2: Tablet View
- **Given** the viewport is between **768px–1199px**  
- **When** the hero image loads  
- **Then** it should adjust to a **2:1** aspect ratio  
- **And** maintain visual focus in the center area.

### Scenario 3: Mobile View
- **Given** the viewport is ≤767px  
- **When** the hero image loads  
- **Then** a mobile-optimized version displays at approximately a **1:1** aspect ratio  
- **And** the image crops vertically to preserve the central focal point and title legibility.

## Business Rules
1. All hero and feature banner images must define a focal point for responsive cropping.
2. No text should be baked into images; all text must be overlaid using HTML/CSS for responsiveness and localization.

---

# Demo Feedback & Enhancements

## Demo 5 Feedback – Browse All Products Button
- Move the **Browse All Products** text button:
  - From the **top-right** of the Featured Products section  
  - To the **bottom-center** of the section.

## Demo Feedback – Product Editions
- Only display the **most recent edition** of a product:
  - On the homepage
  - In category listings
  - In product lists
