# Security Specification & Payload TDD — Hadicpa Network

## 1. Data Invariants
1. **Strict PII Isolation on `/leads/{leadId}`**: Unauthenticated visitors and non-admin signed-in users may `create` new intake leads only when `status == 'new'`, `internalNotes == ''`, `estimatedValue == 0`, and timestamps match `request.time`. They can NEVER `get`, `list`, `update`, or `delete` any lead document.
2. **Verified Admin Gate**: Only verified admins (`request.auth.token.email_verified == true` matching bootstrapped owner emails OR an existing `/admins/{uid}` document) may read, list, update, or delete `/leads`, `/campaigns`, `/adminSettings`, or `/admins`.
3. **Immutable Audit Fields**: `createdAt` and lead `type` cannot be altered after creation.
4. **Volumetric & Array Boundaries**: Every string enforces `.size()` limits; `services` is bounded to `<= 10` items; `blockedSlots` is bounded to `<= 30` items; document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
5. **Default Deny Catch-All**: All unmatched paths deny `read` and `write`.

## 2. Adversarial Test Vectors ("Dirty Dozen" Payloads)
1. **Unauthenticated Lead Read/List**: `getDoc('/leads/lead_1')` or `getDocs('/leads')` without admin auth -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: Signed-in token with `email: 'alitouheed.2005@gmail.com'` and `email_verified: false` reading `/leads` -> `PERMISSION_DENIED`.
3. **Non-Admin Authenticated User Campaign Write**: Regular user without `/admins/{uid}` creating `/campaigns/c1` -> `PERMISSION_DENIED`.
4. **Status Forgery on Public Lead Create**: Public visitor submitting `/leads/lead_2` with `status: 'won'` -> `PERMISSION_DENIED`.
5. **Internal Notes Injection on Public Lead Create**: Public visitor submitting `/leads/lead_3` with `internalNotes: 'Approved free work'` -> `PERMISSION_DENIED`.
6. **Shadow Field Injection**: Submitting `/leads/lead_4` containing unknown key `isAdminApproved: true` -> `PERMISSION_DENIED`.
7. **Timestamp Spoofing**: Creating `/leads/lead_5` with client-supplied `createdAt` different from `request.time` -> `PERMISSION_DENIED`.
8. **Immutable `createdAt` Overwrite**: Admin update on `/leads/lead_1` mutating `createdAt` -> `PERMISSION_DENIED`.
9. **Path ID Poisoning**: Creating `/leads/bad..id$script` with invalid characters -> `PERMISSION_DENIED`.
10. **Denial-of-Wallet Oversized String**: Public visitor sending 50KB string inside `notes` (`> 2000`) -> `PERMISSION_DENIED`.
11. **Unbounded Array Injection**: Public visitor sending `services` array with 15 elements (`> 10`) -> `PERMISSION_DENIED`.
12. **Self-Privilege Escalation**: Non-admin signed-in user writing `/admins/{theirUid}` with `role: 'owner'` -> `PERMISSION_DENIED`.
