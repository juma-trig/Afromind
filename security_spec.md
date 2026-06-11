# Afrominds Firebase Security Specification

## Data Invariants
1. A user can only modify their own profile.
2. Posts require a valid author ID matching the authenticated user.
3. Apprenticeship listings are read-only for most users (only admins or creators can modify).
4. Applications can only be created by the user applying.
5. Messages are privately held within conversations.

## The "Dirty Dozen" Payloads (Denial Tests)
1. **User Spoofing**: Attempting to update another user's `greencoins`.
2. **Identity Poisoning**: Creating a post with a long, malicious string as `authorId`.
3. **Shadow Update**: Adding a `role: 'admin'` field to a user profile update.
4. **Relationship Orphan**: Creating a message in a conversation that doesn't exist.
5. **State Shortcut**: Updating an application status from `pending` to `accepted` as the applicant.
6. **Immutable Violation**: Changing the `createdAt` timestamp on an existing post.
7. **Resource exhaustion**: Posting a 1MB string as a bio.
8. **Unauthorized Query**: Listing all users' private contact info.
9. **Email Spoofing**: Accessing data with an unverified email when verification is required.
10. **Cross-Tenant Attack**: Accessing data across different project contexts.
11. **Negative Coinage**: Setting `greencoins` to a negative value.
12. **Double Apply**: Creating multiple applications for the same apprenticeship listing if forbidden.

## Relationship Mapping
- **Users**: `/users/{userId}` -> Owner: `userId == request.auth.uid`.
- **Posts**: `/posts/{postId}` -> Owner: `data.authorId == request.auth.uid`.
- **Apprenticeships**: `/apprenticeships/{id}` -> Public Read, Admin Write.
- **Applications**: `/apprenticeships/{id}/applications/{appId}` -> Creator Read/Write, Job Owner Read/Update Status.
- **Conversations**: `/conversations/{id}` -> Member only.
- **Messages**: `/conversations/{id}/messages/{msgId}` -> Inherit from Conversation members.
