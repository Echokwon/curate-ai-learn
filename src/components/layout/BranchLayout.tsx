import { ReactNode } from "react";
import { BranchHeader } from "./BranchHeader";
import { Footer } from "./Footer";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { LiveNotificationDialog } from "../live/LiveNotificationDialog";

interface BranchLayoutProps {
  children: ReactNode;
  branchName: string;
}

export const BranchLayout = ({ children, branchName }: BranchLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <BranchHeader branchName={branchName} />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTopButton />
      <LiveNotificationDialog />
    </div>
  );
};
