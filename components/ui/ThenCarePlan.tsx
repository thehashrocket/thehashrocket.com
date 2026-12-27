import Link from "next/link";
import { formatConnectedCarePrice } from "@/lib/offers";
import { inlineLink } from "./styles";

interface ThenCarePlanProps {
  /** The monthly price in words. The default is the one for two or three connected systems. */
  price?: string;
}

/**
 * The step after a sprint, said right beside the sprint's price on the pages that sell one kind of sprint.
 * Those pages connect at least two systems, so the default names the one price that applies, not the plan's
 * range. /print-shops also uses it after a larger build, with the range (careRangeText).
 */
export function ThenCarePlan({ price = `${formatConnectedCarePrice()} a month` }: ThenCarePlanProps) {
  return (
    <>
      Then{" "}
      <Link href="/care-plan" className={inlineLink}>
        I keep it running
      </Link>{" "}
      for {price}, if you want it.
    </>
  );
}
