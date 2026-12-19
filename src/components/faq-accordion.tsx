"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import type { Faq } from "@/lib/content";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="item-0"
      className="grid gap-3"
    >
      {items.map((item, index) => (
        <AccordionItem key={item.question} value={`item-${index}`}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
