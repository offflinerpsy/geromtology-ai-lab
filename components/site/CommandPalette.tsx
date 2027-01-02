"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  BookOpen,
  Compass,
  HeartPulse,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  SEARCH_GROUPS,
  STATIC_SEARCH_ITEMS,
  mergeSearchItems,
  type SearchGroup,
  type SearchItem,
} from "@/lib/search-index";

function groupIcon(group: SearchGroup) {
  switch (group) {
    case "Calculators":
      return <Activity aria-hidden="true" />;
    case "Interactive":
      return <Sparkles aria-hidden="true" />;
    case "Health Check-Ins":
      return <HeartPulse aria-hidden="true" />;
    case "Hubs & Trust":
      return <Compass aria-hidden="true" />;
    case "Guides & Comparisons":
      return <BookOpen aria-hidden="true" />;
  }
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [dynamicGuides, setDynamicGuides] = useState<SearchItem[]>([]);
  const fetchedRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  // Restore focus to whichever element was active before the palette opened.
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    } else if (!open && wasOpenRef.current) {
      const target = returnFocusRef.current;
      returnFocusRef.current = null;
      if (target && target.isConnected) {
        window.requestAnimationFrame(() => target.focus());
      }
    }
    wasOpenRef.current = open;
  }, [open]);

  // Global Cmd/Ctrl + K shortcut — keyboard-initiated actions toggle instantaneously.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  // Lazy-load published scheduled guides once the palette is opened so
  // unpublished drafts are never bundled into client code.
  useEffect(() => {
    if (!open || fetchedRef.current) return;
    fetchedRef.current = true;
    const controller = new AbortController();
    fetch("/api/search-index", { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<{ guides?: SearchItem[] }>) : null))
      .then((payload) => {
        if (payload?.guides && Array.isArray(payload.guides)) {
          setDynamicGuides(payload.guides);
        }
      })
      .catch(() => {
        fetchedRef.current = false;
      });
    return () => controller.abort();
  }, [open]);

  const items = useMemo(
    () => mergeSearchItems([...STATIC_SEARCH_ITEMS], dynamicGuides),
    [dynamicGuides],
  );

  const grouped = useMemo(() => {
    const buckets = new Map<SearchGroup, SearchItem[]>();
    for (const group of SEARCH_GROUPS) {
      buckets.set(group, []);
    }
    for (const item of items) {
      buckets.get(item.group)?.push(item);
    }
    return buckets;
  }, [items]);

  const handleSelect = (href: string) => {
    onOpenChange(false);
    setQuery("");
    window.location.assign(href);
  };

  const trimmed = query.trim();

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery("");
        onOpenChange(next);
      }}
      title="Search ProAge Atlas"
      description="Jump to any calculator, health check-in, published guide, 3D Atlas, or Evidence Copilot."
      className="be-command-dialog"
      showCloseButton={true}
    >
      <div className="be-command-inner">
        <CommandInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search guides, calculators..."
          aria-label="Search guides, calculators, check-ins, or biomarkers"
        />
        <CommandList className="be-command-list">
          <CommandEmpty>
            No matching guides or tools found. Try asking Evidence Copilot below.
          </CommandEmpty>

          {SEARCH_GROUPS.map((group, groupIndex) => {
            const list = grouped.get(group) ?? [];
            if (list.length === 0) return null;
            return (
              <div key={group}>
                {groupIndex > 0 && <CommandSeparator />}
                <CommandGroup heading={group}>
                  {list.map((item) => (
                    <CommandItem
                      key={item.href}
                      value={`${item.title} ${item.summary} ${item.keywords ?? ""} ${item.href}`}
                      onSelect={() => handleSelect(item.href)}
                      className="be-command-item"
                    >
                      <span className="be-command-icon" aria-hidden="true">
                        {groupIcon(group)}
                      </span>
                      <span className="be-command-copy">
                        <span className="be-command-title">{item.title}</span>
                        <span className="be-command-summary">{item.summary}</span>
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </div>
            );
          })}

          {trimmed.length >= 2 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Ask PubMed Evidence">
                <CommandItem
                  value={`ask evidence copilot pubmed ${trimmed}`}
                  onSelect={() =>
                    handleSelect(`/laboratory/ask?q=${encodeURIComponent(trimmed)}`)
                  }
                  className="be-command-item be-command-ask"
                >
                  <span className="be-command-icon" aria-hidden="true">
                    <MessageSquareText />
                  </span>
                  <span className="be-command-copy">
                    <span className="be-command-title">
                      Ask Evidence Copilot: &ldquo;{trimmed}&rdquo;
                    </span>
                    <span className="be-command-summary">
                      Search PubMed-indexed abstracts with attached citations
                    </span>
                  </span>
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </CommandList>
        <div className="be-command-footer" aria-hidden="true">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
          <span className="be-command-count">{items.length} indexed</span>
        </div>
      </div>
    </CommandDialog>
  );
}
