import { Header } from "@/components/header";
import { LocaleProvider } from "@/components/locale-provider";

// The English pages: AU / GB / US spelling by the browser, no copy of any other language.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <Header />
      {children}
    </LocaleProvider>
  );
}
