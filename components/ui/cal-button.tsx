"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode, MouseEvent } from "react";
import { config } from "@/lib/config";

type CalButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function CalButton({ className, children, onClick, ...props }: CalButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Fire intent event when user clicks to open booking widget
    // Note: Actual booking confirmation is tracked via booking_confirmed event in init-cal-ui.ts
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "booking_intent",
        intent_source: "cal_button"
      });
    }

    // Call any additional onClick handler passed as prop
    onClick?.(e);
  };

  return (
    <button
      type="button"
      data-cal-link={config.calLink}
      data-cal-namespace="booking"
      data-cal-config='{"layout":"month_view"}'
      className={cn(className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
