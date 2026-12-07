# Engineer Wekesa – Biomedical Engineering Security Specification (Phase 0)

## 1. Data Invariants
1. **PII Isolation on Quotations**: Public visitors can `create` a `/quotations/{quotationId}` document with strict schema validation and initial status locked to `"new"`, empty `adminNotes`, and empty `followUpDate`. Public and non-admin authenticated users can NEVER `get`, `list`, `update`, or `delete` any `/quotations` document.
2. **Admin-Only Catalogue & Site Mutation**: `/categories`, `/equipment`, `/services`, and `/site_settings` are publicly readable (non-PII storefront data) and strictly writable only by verified administrators (`isAdmin()` requiring `request.auth.token.email_verified == true`).
3. **Referential Category Integrity**: Every `/equipment` document MUST reference an existing or same-batch created `/categories/{categoryId}` document via `exists(...) || existsAfter(...)`.
4. **No Shadow Fields**: Every collection enforces exact `keys().hasAll(...) && keys().hasOnly(...)` inside a standalone `isValid[Entity]` helper, and updates enforce `affectedKeys().hasOnly(...)`.
5. **Immutable Audit & Creation Fields**: `createdBy` and `createdAt` cannot be modified after creation; timestamps must equal `request.time`.
6. **Total Array Guarding**: `specifications` (max 20 strings) and `deliverables` (max 12 strings) enforce explicit size caps and element type checks.
7. **ID Poisoning & Payload Size Bounds**: All document IDs match `^[a-zA-Z0-9_\-]+$` (<= 128 chars), and every string/number enforces bounded length/range.

## 2. The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/quotations` (attempting to scrape customer emails/phones)
2. Authenticated non-admin `get` on `/quotations/{id}` (PII leak test)
3. Unverified email spoofing (`jideijeevan50@gmail.com` with `email_verified: false`) writing to `/equipment`
4. Non-admin creating a document in `/admins/{uid}` to escalate privileges
5. Public visitor creating `/quotations/{id}` with `status: "completed"` or pre-filled `adminNotes`
6. Public visitor injecting a shadow field (`isPriorityVip: true`) on `/quotations/{id}` create
7. Public visitor creating `/quotations/{id}` with invalid phone format or `quantity: 0` / `-5`
8. Admin creating `/equipment/{id}` referencing a non-existent `categoryId` (`"ghost_cat_999"`)
9. Admin creating `/equipment/{id}` with oversized `specifications` list (`> 20` items) or invalid `condition` enum
10. Admin creating `/categories/{id}` with `createdBy` spoofed to another UID
11. Unauthenticated user updating `/site_settings/main` to hijack `whatsappNumber` or `facebookUrl`
12. Path ID poisoning (`150+` char ID or `$` special characters) on `/quotations/{badId}`
