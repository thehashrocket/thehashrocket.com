/**
 * @vitest-environment jsdom
 */
// Value: protects=the first click on a case-study card opens the case study, with or without WebGL;
//   fails_when=the card cancels the click to wait for a scene again; why_new=without WebGL no scene mounted, so
//   the first click did nothing, and with it the page opened three seconds later; seam=next/link renders a plain
//   anchor; no_claim=the client-side navigation itself (Next's Link)
import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { useSceneStore } from "@/lib/store";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

const { AtlasCard } = await import("@/components/ui/AtlasCard");

const defaultProps = {
  slug: "pharma-wms",
  title: "Pharma WMS",
  subtitle: "Test subtitle",
  accent: "#4ade80",
  tags: ["React"],
};

/** Clicks, reports whether the card cancelled it, and stops jsdom from trying to navigate. */
function cancelsClick(link: HTMLElement): boolean {
  let cancelled = false;
  document.addEventListener(
    "click",
    (event) => {
      cancelled = event.defaultPrevented;
      event.preventDefault();
    },
    { once: true },
  );
  fireEvent.click(link);
  return cancelled;
}

describe("AtlasCard", () => {
  it("lets the first click through to the case study, with no canvas mounted", () => {
    const { getByRole } = render(<AtlasCard {...defaultProps} />);
    const link = getByRole("link");
    expect(link.getAttribute("href")).toBe("/work/pharma-wms");
    expect(cancelsClick(link)).toBe(false);
  });

  it("tags a study only while it's in progress", () => {
    const { queryByText, rerender } = render(<AtlasCard {...defaultProps} status="In progress" />);
    expect(queryByText("In progress")).not.toBeNull();
    rerender(<AtlasCard {...defaultProps} status="Completed" />);
    expect(queryByText("In progress")).toBeNull();
  });

  it("leaves the scene to the case-study page", () => {
    const before = useSceneStore.getState();
    const { getByRole } = render(<AtlasCard {...defaultProps} />);
    cancelsClick(getByRole("link"));
    expect(useSceneStore.getState()).toEqual(before);
  });
});
