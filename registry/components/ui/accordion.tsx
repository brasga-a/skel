import { Accordion as AccordionPrimitive } from "@ark-ui/solid";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-solid";
import { splitProps } from "solid-js";
import { cn } from "../../lib/utils";

function Accordion(props: AccordionPrimitive.RootProps & { class?: string}) {
  const [local, rest] = splitProps(props, ['class']);
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      class={cn("flex w-full flex-col",local.class)}
      {...rest}
    />
  );
}

function AccordionItem(props: AccordionPrimitive.ItemProps & { class?: string}) {
  const [local, rest] = splitProps(props, ['class']);
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      class={cn("not-last:border-b",local.class)}
      {...rest} 
    />
  );
}

function AccordionTrigger(props: AccordionPrimitive.ItemTriggerProps & { class?: string}) {
  const [local, rest] = splitProps(props, ['children', 'class']);
  return (
    <AccordionPrimitive.ItemTrigger
      data-slot="accordion-trigger"
      class={cn("focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground rounded-lg py-2.5 text-left text-sm font-medium hover:underline focus-visible:ring-[3px] **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-all outline-none disabled:pointer-events-none disabled:opacity-50", local.class)}
      {...rest} 
    >
      {local.children}
      <ChevronDownIcon data-slot="accordion-trigger-icon" class="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
      <ChevronUpIcon data-slot="accordion-trigger-icon" class="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
    </AccordionPrimitive.ItemTrigger>
  );
}

function AccordionContent(props: AccordionPrimitive.ItemContentProps & { class?: string }) {
  const [local, rest] = splitProps(props, ['children', 'class']);
  return (
    <AccordionPrimitive.ItemContent
      data-slot="accordion-content"
      class={"data-open:animate-accordion-down data-closed:animate-accordion-up text-sm overflow-hidden"}
      {...rest} 
    >
      <div
        class={cn("pt-0 pb-2.5 [&_a]:hover:text-foreground h-(--accordion-panel-height) data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4", local.class)}
      >
        {local.children}
      </div>
    </AccordionPrimitive.ItemContent>
  );
}

export {
  Accordion, AccordionContent, AccordionItem,
  AccordionTrigger
};

