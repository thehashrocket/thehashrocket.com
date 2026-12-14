import type { Metadata } from "next";
import { LabSection } from "@/components/ui/LabSection";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Side projects, tools I use every day, and whatever I'm curious about this month.",
  alternates: { canonical: "https://www.jasonshultz.com/lab" },
  openGraph: {
    url: "https://www.jasonshultz.com/lab",
  },
};

export default function LabPage() {
  return <LabSection />;
}
