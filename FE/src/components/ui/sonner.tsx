import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  Loader2,
} from "lucide-react";
import { useTheme } from "@/app/providers/theme-provider";

const Toaster = ({ ...props }: ToasterProps) => {
  // Đọc colorTheme để ép re-sync nếu cần, đồng thời luôn giữ toast ở nền sáng
  const { colorTheme } = useTheme();

  return (
    <Sonner
      key={colorTheme}
      theme="light"
      position="top-right"
      richColors={false}
      closeButton
      duration={3500}
      visibleToasts={4}
      gap={12}
      icons={{
        success: <CheckCircle2 className="size-5 text-emerald-600" />,
        info: <Info className="size-5 text-sky-600" />,
        warning: <AlertTriangle className="size-5 text-amber-600" />,
        error: <XCircle className="size-5 text-rose-600" />,
        loading: <Loader2 className="size-5 animate-spin text-primary" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-xl !border !border-border/70 !bg-popover !text-popover-foreground !shadow-lg !p-4 !gap-3",
          title: "!text-sm !font-semibold !leading-5",
          description: "!text-xs !text-muted-foreground !leading-relaxed",
          closeButton:
            "!rounded-full !border-border !bg-background !text-muted-foreground hover:!text-foreground",
          actionButton:
            "!rounded-lg !bg-primary !text-primary-foreground !font-medium",
          cancelButton:
            "!rounded-lg !bg-muted !text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };