import { KaecHeader } from "./KaecHeader";

interface BranchHeaderProps {
  branchName: string;
}

/** Preserve the old component API while presenting one unified KAEC brand. */
export const BranchHeader = (_props: BranchHeaderProps) => <KaecHeader />;
