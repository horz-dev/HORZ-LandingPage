"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { CAL_BOOKING_URL, CAL_LINK, calEmbedReady, ensureCalEmbed } from "@/lib/cal";
import { CTA } from "./button";

/**
 * CalCTA — the button-shaped sibling of CalLink: a full CTA that opens the
 * Cal booking popup instead of navigating. Every "Talk to us" trigger on the
 * site is one of these; the conversation starts on the calendar, not in an
 * inbox. Same contract as CalLink — a real anchor to the hosted booking page,
 * with the click intercepted only once embed.js is live, so no-JS and
 * embed-blocked clicks still land on cal.eu in a new tab.
 */
export function CalCTA({
  variant = "secondary",
  size = "md",
  block = false,
  className = "",
  onClick,
  children,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
}) {
  useEffect(() => {
    ensureCalEmbed();
  }, []);

  return (
    <CTA
      href={CAL_BOOKING_URL}
      external
      variant={variant}
      size={size}
      block={block}
      className={className}
      data-cal-link={CAL_LINK}
      data-cal-namespace=""
      data-cal-config='{"layout":"month_view"}'
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        // the modal takes over only when it actually can; otherwise the href runs
        if (calEmbedReady()) e.preventDefault();
        onClick?.(e);
      }}
    >
      {children}
    </CTA>
  );
}
