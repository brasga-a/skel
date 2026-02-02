import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/components/accordion')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div class='mx-auto flex  max-w-[40rem] min-w-0  flex-col gap-6 px-4 py-6 text-neutral-800 md:px-0 lg:py-8 dark:text-neutral-300'>
      <div class='flex flex-col gap-2'>
        <span class='text-3xl font-semibold'>Accordion</span>
        <span class='text-muted-foreground'>A vertically stacked collection of collapsible sections, where each heading can be expanded to reveal its content.
        </span>
      </div>
      <div class='group relative mt-4 mb-12 flex flex-col overflow-hidden rounded-xl border'>
        <div class='preview relative flex w-full justify-center p-10 items-start h-[300px]'>
        <Accordion class="max-w-xs">
          <AccordionItem value="item 1">
            <AccordionTrigger>
              What is Skel UI?
            </AccordionTrigger>
            <AccordionContent>
              Skel UI is a library of high-quality, styled Ark UI components for SolidJS applications.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item 2">
            <AccordionTrigger>
              How do I get started?
            </AccordionTrigger>
            <AccordionContent>
             Head to the “Quick start” guide in the docs.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item 3">
            <AccordionTrigger>
              Can I use it for my project?
            </AccordionTrigger>
            <AccordionContent>
             Yes, Skel UI is free and open source.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        </div>
      </div>
    </div>
  )
}
