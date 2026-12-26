# Software Requirements Specification – Dramps Texspare Mfg Co.

**Professional B2B Company Website**  
**Product Catalogue & Customer Enquiry System**

- **Document Version:** 1.0
- **Date:** 26 December 2026
- **Development Environment:** Google Antigravity
- **Business Address:** 771 Choodikotta, Mahe – 673310, Kerala, India

## Document Control

| Item | Details |
| --- | --- |
| Document title | Software Requirements Specification – Dramps Texspare Mfg Co. |
| Version | 1.0 |
| Prepared for | Dramps Texspare Mfg Co. |
| Project type | Professional B2B company website with product catalogue and enquiries |
| Development environment | Google Antigravity |
| Status | Initial project specification – subject to business information confirmation |

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements, system architecture, user interface requirements, database design, testing expectations and implementation scope for the Dramps Texspare Mfg Co. website. It will serve as the primary reference for design and development.

### 1.2 Business Overview

| Field | Details |
| --- | --- |
| Business name | Dramps Texspare Mfg Co. |
| Business type | Textile machinery spares and industrial supplies |
| Address | 771 Choodikotta, Mahe – 673310, Kerala, India |
| Target customers | Textile mills, manufacturers and industrial buyers |
| Website type | Business-to-business (B2B) corporate website |
| Business model | Product enquiries and quotation requests |

### 1.3 Project Goals

- Establish a professional online presence for the business.
- Display products in a structured and searchable catalogue.
- Allow customers to browse categories and view product information.
- Generate enquiries and quotation requests from prospective customers.
- Provide direct WhatsApp, telephone and email contact options.
- Make company information accessible on desktop, tablet and mobile devices.
- Provide an administrator interface for maintaining products and enquiries.

### 1.4 Project Scope

#### Included in the initial release

- Corporate homepage
- About Us page
- Product catalogue and category pages
- Individual product detail pages
- Product search and category filtering
- Customer enquiry and quotation forms
- WhatsApp contact integration
- Contact page and location information
- Basic secure admin dashboard
- Product, category and enquiry management
- Database integration

#### Excluded from the initial release

- Shopping cart and online checkout
- Online payments
- Customer registration and customer accounts
- Automated order processing
- Inventory and warehouse management
- Delivery tracking

## 2. User Roles

### 2.1 Website Visitor / Customer

- Browse the company website and company information.
- Explore product categories and search for products.
- View product descriptions and available specifications.
- Submit product enquiries and quotation requests.
- Contact the company using available contact channels.

### 2.2 Administrator

- Log in through a protected administrator interface.
- Add, edit, deactivate or delete product listings.
- Upload and manage product images.
- Create and manage product categories.
- View customer enquiries and update their status.
- Manage configurable company contact information.

## 3. Functional Requirements

### FR-01: Homepage

- Display company logo and navigation.
- Provide a professional hero section and primary call to action.
- Show company introduction, featured categories and selected products.
- Include business highlights, enquiry call to action, contact information and footer.
- Allow visitors to navigate easily to products and contact information.

### FR-02: Navigation

- Provide consistent navigation across the website.
- Include Home, About Us, Products, Contact Us and Get a Quote destinations.
- Support desktop, tablet and mobile layouts.

### FR-03: Product Catalogue

- Display products under the business categories listed in Section 3.1.
- Show product image, name, category, short description and action links.
- Provide a category listing or filterable catalogue view.
- Do not display product prices in the initial release; customers request quotations.

### FR-04: Product Search and Filtering

- Allow search by product name.
- Allow filtering by product category.
- Provide a clear-filters action.
- Display matching products and a useful no-results message.
- Perform case-insensitive search.

### FR-05: Product Details

- Provide an individual detail view for each product.
- Display product name, image, category and description.
- Display technical specifications only when supplied and verified by the business.
- Provide a clear Enquire Now action.

### FR-06: Customer Enquiry Management

- Provide fields for customer name, email, phone, product of interest, subject and message.
- Validate required fields, email format and telephone input on the client and server.
- Store valid enquiries in the database.
- Display clear validation errors and submission confirmation.
- Apply reasonable duplicate-submission and abuse-prevention controls.

### FR-07: WhatsApp Integration

- Provide a visible WhatsApp contact option.
- Open WhatsApp using the verified business number.
- Support a pre-filled enquiry message where appropriate.
- Do not publish a placeholder phone number as a real contact.

### FR-08: About Us

- Present the company introduction and business background.
- Describe product and service categories.
- Explain business strengths and customer-service commitments.
- Do not invent company history, years of experience, certifications or customer relationships.

### FR-09: Contact Us

- Display the verified company name and address.
- Display verified telephone, email and WhatsApp details.
- Provide a location map when the location is confirmed.
- Provide a customer enquiry route or form.
- Keep unknown contact details as clearly identified configuration placeholders until confirmed.

### FR-10: Admin Dashboard

- Require administrator authentication.
- Provide dashboard sections for overview, products, categories, enquiries, settings and logout.
- Allow product and category management.
- Allow administrators to view enquiries and update their status.
- Use enquiry statuses: New, In Progress, Responded and Closed.

### 3.1 Initial Product Categories

| ID | Category | Initial catalogue scope |
| --- | --- | --- |
| CAT01 | Blow Room | Textile machinery spare parts |
| CAT02 | Carding | Textile machinery spare parts |
| CAT03 | Drawing | Textile machinery spare parts |
| CAT04 | Comber | Textile machinery spare parts |
| CAT05 | Simplex | Textile machinery spare parts |
| CAT06 | Ring Frames | Textile machinery spare parts |
| CAT07 | Winding | Textile machinery spare parts |
| CAT08 | Polythene Covers | Industrial packaging supplies |
| CAT09 | HDPE/PP Sacks | Industrial packaging supplies |
| CAT10 | Polygrip Adhesives | Adhesive products |

## 4. Non-Functional Requirements

### NFR-01: Performance

- Optimize images and static assets.
- Avoid unnecessary JavaScript and CSS.
- Use lazy loading or pagination if the catalogue grows.
- Keep API response times appropriate for a small business website.

### NFR-02: Responsiveness

- Support desktop, laptop, tablet, Android and iPhone screen sizes.
- Prevent unintended horizontal scrolling.
- Ensure navigation, forms and product cards work on touch devices.

### NFR-03: Security

- Hash administrator passwords using a suitable password-hashing algorithm.
- Validate and sanitize user input on the backend.
- Use parameterized database operations or ORM protections.
- Protect relevant form submissions against CSRF.
- Apply rate limiting to public enquiry endpoints.
- Keep credentials and secret keys out of frontend code and source control.
- Restrict administrative APIs to authenticated administrators.
- Use HTTPS in production.

### NFR-04: Usability and Accessibility

- Provide clear navigation and consistent page layouts.
- Use readable typography and sufficient colour contrast.
- Provide labels and clear validation messages for forms.
- Use meaningful alternative text for informative images.
- Ensure interactive controls are keyboard accessible.

### NFR-05: Maintainability

- Use reusable components and modular code.
- Separate frontend, backend, data and configuration concerns.
- Use consistent naming conventions.
- Document API endpoints and setup instructions.
- Use Git for source control.

### NFR-06: Search Engine Optimization

- Use meaningful page titles and meta descriptions.
- Use descriptive URLs and heading hierarchy.
- Provide image alt text.
- Generate sitemap.xml and robots.txt.
- Add appropriate structured data where applicable.

## 5. Technology Stack

| Layer | Proposed technology | Purpose |
| --- | --- | --- |
| Frontend | React.js | Website user interface |
| Build tool | Vite | Frontend development and build |
| Styling | Tailwind CSS | Responsive styling |
| Backend | Python Flask | Server-side logic and APIs |
| Database | SQLite initially | Application data storage |
| ORM | SQLAlchemy | Database models and operations |
| Authentication | Flask-Login / secure sessions | Administrator access |
| Image handling | Local uploads initially | Product image storage |
| Version control | Git and GitHub | Source control and collaboration |
| IDE | Google Antigravity | Development environment |

**Architecture decision:** React and Flask will communicate through REST APIs using JSON. SQLite is proposed for initial development. The database can be migrated to MySQL if future scale or hosting requirements justify it.

## 6. System Architecture

The system will use a layered client-server architecture:

- Presentation layer: React pages, reusable components, navigation and forms.
- API layer: HTTP endpoints exchanging JSON requests and responses.
- Application layer: Flask routes, business logic, validation and authentication.
- Data layer: SQLAlchemy models and SQLite database.
- Media layer: Product images and other approved static assets.

Typical customer enquiry flow: Customer submits the React form → frontend validates basic input → Flask API validates the request → enquiry is stored in the database → API returns a result → frontend displays confirmation or an error.

## 7. Database Design

### 7.1 Admin Table

| Column | Suggested type | Description |
| --- | --- | --- |
| id | Integer, primary key | Unique administrator ID |
| username | String, unique | Administrator username |
| password_hash | String | Securely hashed password |
| created_at | DateTime | Account creation timestamp |

### 7.2 Categories Table

| Column | Suggested type | Description |
| --- | --- | --- |
| id | Integer, primary key | Unique category ID |
| name | String | Category name |
| slug | String, unique | URL-friendly identifier |
| description | Text, nullable | Category description |
| is_active | Boolean | Category visibility |

### 7.3 Products Table

| Column | Suggested type | Description |
| --- | --- | --- |
| id | Integer, primary key | Unique product ID |
| name | String | Product name |
| slug | String, unique | URL-friendly identifier |
| category_id | Integer, foreign key | Associated category |
| description | Text | Product description |
| specifications | Text, nullable | Verified technical details |
| image_path | String, nullable | Product image location |
| is_active | Boolean | Product visibility |
| created_at | DateTime | Creation timestamp |

### 7.4 Enquiries Table

| Column | Suggested type | Description |
| --- | --- | --- |
| id | Integer, primary key | Unique enquiry ID |
| customer_name | String | Customer name |
| email | String | Customer email |
| phone | String | Customer phone number |
| product_id | Integer, nullable FK | Optional product reference |
| subject | String | Enquiry subject |
| message | Text | Customer message |
| status | String | New / In Progress / Responded / Closed |
| created_at | DateTime | Submission timestamp |

### 7.5 Database Relationships

- One category can contain multiple products.
- One product can be associated with multiple enquiries.
- An enquiry may exist without a specific product reference.

## 8. Website Sitemap

### Home
- Hero section
- Featured categories
- Featured products
- Company highlights

### About Us
- Company overview
- Business capabilities
- Why choose us

### Products
- All products
- Product categories
- Product details
- Search and filters

### Contact Us
- Contact information
- Location map
- Enquiry form
- WhatsApp contact

### Admin
- Login
- Dashboard
- Product management
- Category management
- Enquiry management
- Settings

## 9. UI/UX Design Requirements

### 9.1 Brand Identity

| Element | Proposed direction |
| --- | --- |
| Primary colour | Navy blue – #102B49 |
| Secondary colour | Steel blue – #244D70 |
| Accent colour | Gold – #D6A84B |
| Background | White and light grey |
| Typography | Modern, readable sans-serif |
| Visual style | Industrial, minimal and professional |

### 9.2 Homepage Layout

1. Header with logo and navigation.
2. Hero section with suitable industrial imagery and primary call to action.
3. Company introduction.
4. Product category grid.
5. Featured products.
6. Why Choose Us section.
7. Enquiry call to action.
8. Footer with verified company contact details.

### 9.3 Product Catalogue Layout

- Category navigation or filter controls.
- Product search field.
- Responsive product grid.
- Consistent product cards.
- Product detail and enquiry actions.

### 9.4 Design Principles

- Avoid cluttered layouts and excessive decorative effects.
- Use consistent spacing, typography and visual hierarchy.
- Use high-quality, authentic product photography when available.
- Use subtle hover and focus states.
- Prioritize product discovery and customer enquiries.

## 10. Proposed Project Folder Structure

```text
dramps-texspare/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   └── logo/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── services/
│       ├── hooks/
│       ├── assets/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   ├── utils/
│   │   └── __init__.py
│   ├── uploads/
│   ├── config.py
│   ├── run.py
│   └── requirements.txt
├── docs/
│   └── SRS.md
├── .gitignore
└── README.md
```

## 11. Testing Requirements

| Test ID | Test case | Expected result |
| --- | --- | --- |
| TC01 | Open homepage | Homepage loads correctly. |
| TC02 | Navigate to Products | Product catalogue opens. |
| TC03 | Search for a product | Matching products appear. |
| TC04 | Filter by category | Only matching category products appear. |
| TC05 | Open product details | Correct product information appears. |
| TC06 | Submit valid enquiry | Enquiry is saved and confirmation appears. |
| TC07 | Submit invalid email | Validation error appears; invalid data is rejected. |
| TC08 | Open WhatsApp | WhatsApp opens with the configured business contact. |
| TC09 | Valid admin login | Authorized administrator gains access. |
| TC10 | Invalid admin login | Access is denied. |
| TC11 | Add a product | Product is saved and appears in the catalogue. |
| TC12 | Test mobile layout | Layout adapts without unintended horizontal scrolling. |

## 12. Development Milestones

- **Milestone 1 – Project Initialization:** Set up React, Vite, Tailwind CSS, Flask and the development environment.
- **Milestone 2 – UI/UX Implementation:** Build homepage, header, footer, navigation and visual identity.
- **Milestone 3 – Product Catalogue:** Implement categories, product cards, search, filters and product details.
- **Milestone 4 – Customer Enquiries:** Develop enquiry forms, backend APIs, validation and WhatsApp integration.
- **Milestone 5 – Company Information:** Build About Us and Contact Us pages.
- **Milestone 6 – Admin Dashboard:** Implement authentication and product, category and enquiry management.
- **Milestone 7 – Testing and Optimization:** Test functionality, security, accessibility and responsiveness.
- **Milestone 8 – Deployment:** Configure domain, hosting, HTTPS and production database.

## 13. Acceptance Criteria

- All required public pages load and function correctly.
- Product categories are displayed accurately.
- Customers can search and filter products.
- Product detail pages show available, verified information.
- Customers can submit enquiries and receive clear confirmation.
- Valid enquiries are stored in the database.
- WhatsApp integration works with the verified business number.
- Administrators can securely manage products and enquiries.
- The website works on desktop and mobile devices.
- No known critical security vulnerabilities remain at release.
- The production website is deployed and accessible through its configured domain.

## 14. Instructions for Google Antigravity

Treat `docs/SRS.md` as the primary source of truth for this project.

Before implementation:

1. Read and understand the complete SRS.
2. Analyze the functional and non-functional requirements.
3. Identify missing business information and technical dependencies.
4. Prepare a detailed implementation plan.
5. Propose the initial frontend and backend architecture.
6. Identify reusable UI components.
7. Prepare a development task checklist organized by milestone.

IMPORTANT:

- Do not skip requirements.
- Do not invent company information.
- Do not generate fake product specifications.
- Do not implement everything in one step.
- Maintain clean, modular and maintainable code.
- Ask for approval before beginning implementation.

Our first implementation milestone will be project initialization and the homepage UI.

## 15. Information Required Before Production Launch

The following business information must be collected and verified before the website is published:

- Official company logo and brand assets.
- Business telephone number.
- Business WhatsApp number, including country code.
- Official business email address.
- Authentic product photographs for each category.
- Product names, descriptions and verified technical specifications.
- Company background and any approved business claims.
- Confirmation of the exact map location and address.
- Administrator account owner and secure credential setup.
- Preferred domain name and hosting provider.

Until these details are supplied, use clearly marked placeholders in development. Do not publish unverified contact details, images, product claims or company credentials.
