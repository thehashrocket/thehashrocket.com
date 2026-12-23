/**
 * The hidden field that catches bots on both forms. Its name must not look like anything a
 * browser or password manager stores ("website", "company", "url"...): autofill would fill
 * it, and that visitor's real message would be dropped behind a "sent" confirmation.
 */
export const SPAM_TRAP_FIELD = "leave_empty";
