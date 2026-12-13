import type { ReactNode } from "react";
import { SITE_EMAIL } from "@/lib/site";

export const ZONED_SUPPORT_EMAIL = SITE_EMAIL;

/** Plain reading page for the Zoned iPhone app. Copy stays about the app only. */
export default function ZonedDocument({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main
      id="main-content"
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-6 pt-64 pb-36 sm:px-8 sm:pt-56 lg:pt-48"
    >
      <h1 className="max-w-[16ch] font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl">
        {title}
      </h1>
      <div className="mt-8 max-w-[62ch] space-y-5 text-base font-medium leading-7 text-[#f4f7fb] sm:text-[1.0625rem]">
        {children}
      </div>
    </main>
  );
}

export function ZonedMailLink({ label }: { label: string }) {
  return (
    <p>
      {label}{" "}
      <a
        href={`mailto:${ZONED_SUPPORT_EMAIL}`}
        className="text-[#7dd3fc] underline decoration-[#7dd3fc]/50 underline-offset-4 transition-colors hover:text-white"
      >
        {ZONED_SUPPORT_EMAIL}
      </a>
    </p>
  );
}
