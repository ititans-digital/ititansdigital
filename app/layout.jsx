import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { getContent } from "@/lib/content";
import { baseMeta } from "@/lib/metadata";

/** Pages are rebuilt every hour, so prices change by themselves when the offer ends. */
export const revalidate = 3600;

export const generateMetadata = () => baseMeta();

export const generateViewport = async () => ({ themeColor: (await getContent()).design.colors.mainColor });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
