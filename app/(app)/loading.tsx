import { ModuleLoadingSkeleton } from "@/components/ui/state-views";

export default function WorkspaceLoading() {
  return (
    <div className="space-y-6">
      <ModuleLoadingSkeleton cards={6} />
    </div>
  );
}
