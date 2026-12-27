import Link from "next/link";
import { formatSingleCarePrice } from "@/lib/offers";
import { inlineLink } from "./styles";

interface ThenCarePlanProps {
  /** The monthly price in words. The default is the one for a single automation. */
  price?: string;
}

/**
 * The step after a sprint, said right beside the sprint's price on the pages that sell one kind of sprint.
 * One sprint is one automation, however many systems it connects, so the default names that price, not the
 * plan's range. /print-shops also uses it after a larger build, with the range (careRangeText).
 */
export function ThenCarePlan({ price = `${formatSingleCarePrice()} a month` }: ThenCarePlanProps) {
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
