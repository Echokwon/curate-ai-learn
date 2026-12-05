import { ReactNode } from "react";
import { BranchHeader } from "./BranchHeader";
import { Footer } from "./Footer";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { RelatedBanners } from "./RelatedBanners";
import { LiveNotificationDialog } from "../live/LiveNotificationDialog";

interface BranchLayoutProps {
  children: ReactNode;
  branchName: string;
}

export const BranchLayout = ({ children, branchName }: BranchLayoutProps) => {
  return (
    <div className="kaec-site-shell flex min-h-screen flex-col">
      <BranchHeader branchName={branchName} />
      <main id="kaec-main" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
      <ScrollToTopButton />
      <RelatedBanners />
      <LiveNotificationDialog />
    </div>
  );
};
