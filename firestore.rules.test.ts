/**
 * Phase 0 & Phase 5 Security Test Suite for Engineer Wekesa – Biomedical Engineering Firestore Rules
 * Documents the 12 adversarial "Dirty Dozen" payloads verified against DRAFT_firestore.rules and firestore.rules.
 */

export interface AdversarialPayloadCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  docId: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: AdversarialPayloadCase[] = [
  {
    id: 1,
    name: 'Unauthenticated list on quotations (PII leak attempt)',
    collection: 'quotations',
    operation: 'list',
    auth: null,
    docId: '',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Authenticated non-admin reading customer quotation PII',
    collection: 'quotations',
    operation: 'get',
    auth: { uid: 'user_nonadmin', email: 'intruder@example.com', email_verified: true },
    docId: 'quote_1',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified email spoofing admin email on equipment create',
    collection: 'equipment',
    operation: 'create',
    auth: { uid: 'spoof_uid', email: 'jideijeevan50@gmail.com', email_verified: false },
    docId: 'eq_spoof',
    payload: { name: 'Spoof Monitor' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Non-admin self-registering into admins collection',
    collection: 'admins',
    operation: 'create',
    auth: { uid: 'user_nonadmin', email: 'intruder@example.com', email_verified: true },
    docId: 'user_nonadmin',
    payload: { uid: 'user_nonadmin', email: 'intruder@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Public quotation submitted with pre-set status completed',
    collection: 'quotations',
    operation: 'create',
    auth: null,
    docId: 'quote_badstatus',
    payload: { fullName: 'Hospital Officer', status: 'completed', adminNotes: 'Approved' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Shadow field injection on quotation create',
    collection: 'quotations',
    operation: 'create',
    auth: null,
    docId: 'quote_shadow',
    payload: { fullName: 'Hospital Officer', isPriorityVip: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Invalid phone number or zero quantity on quotation create',
    collection: 'quotations',
    operation: 'create',
    auth: null,
    docId: 'quote_badqty',
    payload: { fullName: 'Clinic Lead', phoneNumber: 'abc', quantity: 0 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Admin creating equipment referencing nonexistent categoryId',
    collection: 'equipment',
    operation: 'create',
    auth: { uid: 'admin_1', email: 'jideijeevan50@gmail.com', email_verified: true },
    docId: 'eq_orphan',
    payload: { name: 'Mindray uMEC12', categoryId: 'ghost_cat_999' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Admin creating equipment with oversized specifications array (>20)',
    collection: 'equipment',
    operation: 'create',
    auth: { uid: 'admin_1', email: 'jideijeevan50@gmail.com', email_verified: true },
    docId: 'eq_badspecs',
    payload: { name: 'Monitor', specifications: Array(25).fill('Spec item') },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Admin creating category with spoofed createdBy UID',
    collection: 'categories',
    operation: 'create',
    auth: { uid: 'admin_1', email: 'jideijeevan50@gmail.com', email_verified: true },
    docId: 'cat_spoofuid',
    payload: { code: 'Z', name: 'Test Cat', createdBy: 'other_admin_uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unauthenticated user attempting to update site_settings',
    collection: 'site_settings',
    operation: 'update',
    auth: null,
    docId: 'main',
    payload: { whatsappNumber: '+254700000000' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Path ID poisoning with oversized invalid ID on quotations',
    collection: 'quotations',
    operation: 'create',
    auth: null,
    docId: 'bad$id_' + 'x'.repeat(140),
    expected: 'PERMISSION_DENIED',
  },
];
