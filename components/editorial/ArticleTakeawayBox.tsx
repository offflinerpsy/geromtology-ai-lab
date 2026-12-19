import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

export interface ArticleTakeawayBoxProps {
  label?: string;
  children: ReactNode;
}

export default function ArticleTakeawayBox({
  label = "Key Takeaway",
  children,
}: ArticleTakeawayBoxProps) {
  return (
    <aside className="ed-takeaway" aria-label={label}>
      <div className="ed-takeaway-pill">
        <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="ed-takeaway-body">{children}</div>
    </aside>
  );
}
