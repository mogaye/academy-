# Security Specification — ACADEMY ELEVATE Explorer Ecosystem

## 1. Data Invariants
1. Only verified admins (`request.auth.token.email == 'momodream2003@gmail.com' && request.auth.token.email_verified == true` or `/admins/{uid}`) may create, modify, publish, archive, or delete `/academies`, `/minisites`, `/minisites/{siteId}/revisions`, or read/append `/auditLogs`.
2. Learners may only read, list, create, update, or delete their own `/users/{userId}` document and subcollections (`progress`, `bookmarks`, `goals`, `certificates`).
3. Profile documents strictly forbid RBAC privilege fields (`role`, `isAdmin`, `permissions`).
4. Draft and archived mini-sites are unreadable by non-admins; only `status == 'published'` mini-sites are publicly readable.
5. Certificates are immutable once issued (`allow update, delete: if false`) and require `ownerId == request.auth.uid` and server timestamp `issuedAt == request.time`.
6. Every string field carries strict `.size()` bounds; every array field carries `.size()` bounds and first-element type validation; every timestamp requires `request.time`.
7. Audit logs and revisions are strictly append-only (`allow update, delete: if false`).

## 2. Dirty Dozen Attack Payloads
1. **Unauthenticated academy write**: `PUT /academies/ai` with `auth: null` -> `PERMISSION_DENIED`.
2. **Non-admin mini-site publish**: `PUT /minisites/ai-foundations` with `email: "learner@example.com"` -> `PERMISSION_DENIED`.
3. **Spoofed unverified admin email**: `PUT /minisites/ai-foundations` with `email: "momodream2003@gmail.com", email_verified: false` -> `PERMISSION_DENIED`.
4. **Shadow field on user profile**: `CREATE /users/u1` with extra `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Cross-user PII read**: `GET /users/victim` by `auth.uid: "attacker"` -> `PERMISSION_DENIED`.
6. **Cross-user progress write**: `CREATE /users/victim/progress/ai-foundations` by `auth.uid: "attacker"` with `ownerId: "attacker"` -> `PERMISSION_DENIED`.
7. **Draft mini-site leak**: `GET /minisites/draft-site` (`status: 'draft'`) by non-admin -> `PERMISSION_DENIED`.
8. **Poisoned oversized ID**: `CREATE /users/u1/bookmarks/{150-char-id}` -> `PERMISSION_DENIED`.
9. **Client-forged timestamp**: `CREATE /users/u1/goals/g1` with `createdAt: "1999-01-01T00:00:00Z"` -> `PERMISSION_DENIED`.
10. **Certificate tampering**: `UPDATE /users/u1/certificates/ai-foundations` with `score: 100` -> `PERMISSION_DENIED`.
11. **Oversized notes DoW payload**: `UPDATE /users/u1/progress/ai-foundations` with `notes: "a".repeat(5000)` -> `PERMISSION_DENIED`.
12. **Audit log deletion**: `DELETE /auditLogs/log1` even by admin -> `PERMISSION_DENIED`.
