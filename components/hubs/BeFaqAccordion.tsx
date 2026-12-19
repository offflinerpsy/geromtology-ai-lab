"use client";

import { BeAccordion, type BeAccordionItem } from "@/components/motion/BeAccordion";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BeFaqAccordionProps {
  items: readonly FaqEntry[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  className?: string;
}

export default function BeFaqAccordion({
  items,
  defaultOpenId = null,
  allowMultiple = false,
  className,
}: BeFaqAccordionProps) {
  const accordionItems: BeAccordionItem[] = items.map((item, index) => ({
    id: `faq-${index}`,
    title: item.question,
    content: <p>{item.answer}</p>,
  }));

  return (
    <BeAccordion
      items={accordionItems}
      defaultOpenId={defaultOpenId}
      allowMultiple={allowMultiple}
      className={className}
    />
  );
}
