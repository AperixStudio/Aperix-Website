import ZonedPageReady from "@/components/agency/ZonedPageReady";

export default function ZonedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ZonedPageReady />
      {children}
    </>
  );
}
