import Link from "next/link";
import { formatCarePrice } from "@/lib/offers";
import { inlineLink } from "./styles";

/** The step after a sprint, said right beside the sprint's price on the pages that sell one kind of sprint. */
export function ThenCarePlan() {
  return (
    <>
      Then{" "}
      <Link href="/care-plan" className={inlineLink}>
        I keep it running
      </Link>{" "}
      for {formatCarePrice()} a month, if you want it.
    </>
  );
}
