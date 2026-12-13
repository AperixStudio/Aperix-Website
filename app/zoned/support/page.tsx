import type { Metadata } from "next";
import ZonedDocument, { ZonedMailLink } from "@/components/agency/ZonedDocument";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

const title = "Zoned support";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title,
    description:
      "Support for Zoned, a heart-rate zone app for running. It runs on your iPhone and does not use an account.",
    path: "/zoned/support",
  }),
  title: { absolute: title },
};

export default function ZonedSupportPage() {
  return (
    <ZonedDocument title={title}>
      <p>Zoned is a heart-rate zone app for running. It runs on your iPhone and does not use an account.</p>
      <p>
        Connect an Apple Watch through Apple Health, or a Bluetooth heart-rate
        monitor. On the run, a slow double beep means you are under your zone. A
        quick double beep means you are over it.
      </p>
      <p>
        You can try the app without a monitor by choosing “Practice with a simulated
        heart rate.”
      </p>
      <ZonedMailLink label="Questions:" />
    </ZonedDocument>
  );
}
