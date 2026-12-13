import type { Metadata } from "next";
import ZonedDocument, { ZonedMailLink } from "@/components/agency/ZonedDocument";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

const title = "Zoned privacy policy";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title,
    description:
      "Zoned runs only on your iPhone. Heart rate, runs, age, and settings stay on the phone and are not uploaded.",
    path: "/zoned/privacy",
  }),
  title: { absolute: title },
};

export default function ZonedPrivacyPage() {
  return (
    <ZonedDocument title={title}>
      <p>Zoned runs only on your iPhone. There is no account and no server.</p>
      <p>
        The app reads your heart rate from Apple Health or a Bluetooth heart-rate
        monitor so it can tell you when you are under or over the zone you chose. It
        also stores the age you enter, your zone settings, and runs you save. A run
        includes the time and the heart-rate readings from that session. The newest
        30 runs stay on the phone.
      </p>
      <p>
        Zoned does not upload heart rate, runs, age, or settings. It does not sell
        or share them. It does not use them for advertising or tracking.
      </p>
      <p>
        Delete the app to delete what it stored. You can turn off Apple Health or
        Bluetooth access in iOS Settings.
      </p>
      <ZonedMailLink label="Contact:" />
    </ZonedDocument>
  );
}
