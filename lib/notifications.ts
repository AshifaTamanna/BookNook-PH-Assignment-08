import { toast } from "@/components/ui/toast";

export function notify(title: string, type: "success" | "error") {
  toast.add({ title, type });
}
