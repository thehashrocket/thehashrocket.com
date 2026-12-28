import { formatSingleCarePrice, formatSprintPrice } from "@/lib/offers";
import { TrackedLink } from "./TrackedLink";
import { inlineLink } from "./styles";

/**
 * The path in one sentence, sprint then care plan, for pages that show the work rather than sell an offer:
 * some case study endings, /about and /work. One sprint is one automation, so it names that price, not the
 * plan's range. Each page opens it in its own words.
 */
export function SprintThenCare({ placement }: { placement: string }) {
  return (
    <>
      An{" "}
      <TrackedLink href="/automation-sprint" placement={placement} className={inlineLink}>
        automation sprint
      </TrackedLink>{" "}
      takes on one process for {formatSprintPrice()}, and{" "}
      <TrackedLink href="/care-plan" placement={placement} className={inlineLink}>
        the care plan
      </TrackedLink>{" "}
      keeps it running after that for {formatSingleCarePrice()} a month, if you want it.
    </>
  );
}
