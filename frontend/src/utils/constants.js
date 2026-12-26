// Verified company facts strictly from docs/SRS.md (Sections 1.2, 3.1, 15).
// Do NOT add unverified phone numbers, emails, WhatsApp links, history, or claims.

export const VERIFIED_COMPANY = {
  name: 'Dramps Texspare Mfg Co.',
  shortName: 'DRAMPS',
  subtitle: 'TEXSPARE MFG CO.',
  businessType: 'Textile machinery spares and industrial supplies',
  address: '771 Choodikotta, Mahe – 673310, Kerala, India',
  targetCustomers: 'Textile mills, manufacturers and industrial buyers',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact Us', to: '/contact' },
];

export const SCOPE_GROUPS = [
  'All Categories',
  'Textile Machinery Spare Parts',
  'Industrial Packaging Supplies',
  'Adhesive Products',
];

// Normalized fallback mirror of SRS Section 3.1 (used only if the API is temporarily unreachable).
export const SRS_CATEGORIES_FALLBACK = [
  { id: 1, code: 'CAT01', name: 'Blow Room', slug: 'blow-room', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 2, code: 'CAT02', name: 'Carding', slug: 'carding', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 3, code: 'CAT03', name: 'Drawing', slug: 'drawing', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 4, code: 'CAT04', name: 'Comber', slug: 'comber', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 5, code: 'CAT05', name: 'Simplex', slug: 'simplex', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 6, code: 'CAT06', name: 'Ring Frames', slug: 'ring-frames', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 7, code: 'CAT07', name: 'Winding', slug: 'winding', scope_group: 'Textile machinery spare parts', is_featured: true, product_count: 0 },
  { id: 8, code: 'CAT08', name: 'Polythene Covers', slug: 'polythene-covers', scope_group: 'Industrial packaging supplies', is_featured: true, product_count: 0 },
  { id: 9, code: 'CAT09', name: 'HDPE/PP Sacks', slug: 'hdpe-pp-sacks', scope_group: 'Industrial packaging supplies', is_featured: true, product_count: 0 },
  { id: 10, code: 'CAT10', name: 'Polygrip Adhesives', slug: 'polygrip-adhesives', scope_group: 'Adhesive products', is_featured: true, product_count: 0 },
];
