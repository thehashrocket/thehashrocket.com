import Link from "next/link";
import { formatConnectedCarePrice } from "@/lib/offers";
import { inlineLink } from "./styles";

/**
 * The step after a sprint, said right beside the sprint's price on the pages that sell one kind of sprint.
 * Both pages connect at least two systems, so it names the one price that applies, not the plan's range.
 */
export function ThenCarePlan() {
  return (
    <>
      Then{" "}
      <Link href="/care-plan" className={inlineLink}>
        I keep it running
      </Link>{" "}
      for {formatConnectedCarePrice()} a month, if you want it.
    </>
  );
}
