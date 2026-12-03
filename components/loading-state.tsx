import { Spinner } from "@/components/ui/spinner";

export default function LoadingState({
  label = "Loading...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-48 items-center justify-center gap-3 text-sm text-[#59615d]"
    >
      <Spinner className="size-5 text-[#064b3c]" />
      {label}
    </div>
  );
}
