import { SPAM_TRAP_FIELD } from "@/lib/spam-trap";

/**
 * Hidden from people and screen readers; a bot that fills every field gives itself away
 * (see submitContact and submitScorecard). The data attributes ask 1Password, LastPass,
 * Bitwarden and Dashlane to leave it alone.
 */
export function SpamTrap() {
  return (
    <div className="sr-only" aria-hidden>
      <label htmlFor={SPAM_TRAP_FIELD}>Leave this field empty</label>
      <input
        type="text"
        id={SPAM_TRAP_FIELD}
        name={SPAM_TRAP_FIELD}
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore=""
        data-lpignore="true"
        data-bwignore=""
        data-form-type="other"
      />
    </div>
  );
}
