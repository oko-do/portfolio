"use client";

import { track } from "@vercel/analytics";
import { useLocale } from "next-intl";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "onClick" | "onAuxClick"> &
  (
    | { event: "resume_downloaded"; placement: "hero" | "contact" }
    | {
        event: "contact_clicked";
        channel: "email" | "telegram" | "linkedin" | "behance" | "hh";
      }
  );

export function AnalyticsLink(props: Props) {
  const locale = useLocale();
  const { event, channel, placement, ...anchorProps } = props.event === "contact_clicked"
    ? { ...props, placement: undefined }
    : { ...props, channel: undefined };

  function recordClick() {
    if (event === "contact_clicked") {
      track(event, { channel, locale });
    } else {
      track(event, { placement, locale });
    }
  }

  return (
    <a
      {...anchorProps}
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
    />
  );
}
