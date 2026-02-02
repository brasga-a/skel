import { Accordion as AccordionPrimitive } from "@ark-ui/solid";
import { ChevronDownIcon } from "lucide-solid";
import { splitProps } from "solid-js";
import { cn } from "../../lib/utils";

function Accordion(props: AccordionPrimitive.RootProps & { class?: string}) {
  const [local, rest] = splitProps(props, ['class']);
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      collapsible
      class={cn("flex w-96 max-w-[calc(100vw-8rem)] flex-col justify-center",local.class)}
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
      class={cn("w-full focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto data-[state=open]:**:data-[slot=accordion-trigger-icon]:rotate-180", local.class)}
      {...rest}
    >
      {local.children}
      <ChevronDownIcon data-slot="accordion-trigger-icon" class="h-4 w-4 shrink-0 data-[state=open]:text-blue-400 transition-transform duration-200" />
    </AccordionPrimitive.ItemTrigger>
  );
}

function AccordionContent(props: AccordionPrimitive.ItemContentProps & { class?: string }) {
  const [local, rest] = splitProps(props, ['children', 'class']);
  
  return (
    <AccordionPrimitive.ItemContent
      class={cn(
        "text-sm overflow-hidden transition-all",
        
        // Animações normais (sua config atual ou a que passei antes)
        "data-[state=open]:animate-accordion-down",
        "data-[state=closed]:animate-accordion-up",
        
        // --- O TRUQUE PARA LARGURA ESTÁVEL ---
        // Quando o Ark UI adiciona o atributo 'hidden', nós forçamos
        // o elemento a continuar ocupando espaço horizontal (block),
        // mas zeramos o espaço vertical (h-0).
        "[[hidden]]:block! [[hidden]]:h-0 [[hidden]]:invisible",
        
        // Se o conteúdo for texto corrido, precisamos impedir a quebra de linha
        // para que ele force a largura correta (opcional, depende do seu design)
        
        local.class
      )}
      {...rest}
    >
      <div class="pb-4 pt-0 px-1">
        {local.children}
      </div>
    </AccordionPrimitive.ItemContent>
  );
}

export {
  Accordion, AccordionContent, AccordionItem,
  AccordionTrigger
};

