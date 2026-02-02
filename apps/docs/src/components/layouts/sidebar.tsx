import { For } from "solid-js"

export function Sidebar(){
  return (
    <div class="fixed ml-8 my-30 h-[600px] w-[200px] p-4">
      <For each={sidebarItems}>
        {(item) => (
          <div class="flex flex-col mb-6">
            <h3 class="font-medium mb-1">{item.title}</h3>
            <For each={item.subItems}>
              {(subItem) => (
                <a href={subItem.src} class="text-md hover:underline text-muted-foreground">
                  {subItem.title}
                </a>
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  )
}

export const sidebarItems = [
  {
    title: "Getting Started",
    subItems: [
      { title: "Introduction", src: '#' },
      { title: "Installation", src: '#' },
      { title: "CLI", src: '#' }
    ]
  },
  {
    title: "Components",
    subItems: [
      { title: "Button", src: '#' },
      { title: "Input", src: '#' },
      { title: "Label", src: '#' },
      { title: "Select", src: '#' },
      { title: "Checkbox", src: '#' },
      { title: "Card", src: '#' },
      { title: "Dialog", src: '#' },
      { title: "Dropdown Menu", src: '#' },
    ]
  },
]