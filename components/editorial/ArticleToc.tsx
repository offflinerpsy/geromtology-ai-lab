"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface ArticleTocItem {
  id: string;
  label: string;
}

export interface ArticleTocProps {
  items: ArticleTocItem[];
  resources?: ReactNode;
}

export default function ArticleToc({ items, resources }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string | null>(
    items[0]?.id ?? null,
  );

  useEffect(() => {
    if (items.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibleIds = new Set<string>();
    const orderedIds = items.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }

        if (visibleIds.size > 0) {
          const firstVisible = orderedIds.find((id) => visibleIds.has(id));
          if (firstVisible) {
            setActiveId(firstVisible);
          }
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      },
    );

    const targets: Element[] = [];
    for (const item of items) {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
        targets.push(element);
      }
    }

    return () => {
      for (const element of targets) {
        observer.unobserve(element);
      }
      observer.disconnect();
    };
  }, [items]);

  return (
    <aside className="article-nav ed-toc">
      <nav aria-label="Article contents">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
      {resources ? <div className="ed-toc-resources">{resources}</div> : null}
    </aside>
  );
}
