export interface Phone {
  /** As a person reads it: "(209) 555-0142". */
  display: string;
  /** As phones and search engines read it: "+12095550142". */
  e164: string;
}

/** Reads a US number typed any usual way. Null for anything else, so a typo hides the number instead of showing a dead link. */
export function parsePhone(value: string): Phone | null {
  const match = /^1?([2-9]\d{2})([2-9]\d{2})(\d{4})$/.exec(value.replace(/[\s().+-]/g, ""));
  if (!match) return null;
  const [, area, exchange, line] = match;
  return { display: `(${area}) ${exchange}-${line}`, e164: `+1${area}${exchange}${line}` };
}

/**
 * The number to show, or null while it isn't set. This is the only reader of
 * NEXT_PUBLIC_CONTACT_PHONE, a Vercel environment variable: the repo is public and git keeps
 * every old value, so the number itself never goes in the code. Unset, the number and every
 * line about calling stay off the whole site. A change shows after the next deploy.
 */
export function getContactPhone(): Phone | null {
  return parsePhone(process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "209-555-0142");
}
