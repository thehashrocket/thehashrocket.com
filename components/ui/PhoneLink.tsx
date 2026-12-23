"use client";

import { trackEvent } from "@/lib/analytics";
import type { Phone } from "@/lib/phone";

interface PhoneLinkProps {
  phone: Phone;
  /** Where on the site it sits, for the `phone_click` event. */
  placement: "contact" | "menu" | "footer";
  className: string;
  onClick?: () => void;
}

/** The phone number as a tap-to-call link. A click is intent, not a call: on a computer it may do nothing. */
export function PhoneLink({ phone, placement, className, onClick }: PhoneLinkProps) {
  return (
    <a
      href={`tel:${phone.e164}`}
      aria-label={`Call ${phone.display}`}
      className={`whitespace-nowrap tabular-nums ${className}`}
      onClick={() => {
        trackEvent("phone_click", { placement });
        onClick?.();
      }}
    >
      {phone.display}
    </a>
  );
}
