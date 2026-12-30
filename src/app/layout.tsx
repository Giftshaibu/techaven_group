import "@fontsource-variable/public-sans/index.css";
import "./globals.css";
import { ThemeProvider } from "next-themes";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          storageKey="techaven-theme"
          defaultTheme="system"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
