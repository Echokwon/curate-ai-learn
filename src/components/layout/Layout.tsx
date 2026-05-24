import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { BottomDock } from "./BottomDock";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { MiniPlayer } from "../radio/MiniPlayer";
import { LiveNotificationDialog } from "../live/LiveNotificationDialog";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MiniPlayer />
      <BottomDock />
      <ScrollToTopButton />
      <LiveNotificationDialog />
    </div>
  );
};
