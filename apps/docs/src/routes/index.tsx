import { createFileRoute } from "@tanstack/solid-router";
import { Component, Github } from "lucide-solid";

export const Route = createFileRoute('/')({
  component: Index,
})

function Index(){
  return (
    <>
      <section class="w-full relative">
        <div class="relative flex flex-col items-center w-full px-6">
          <div class="relative z-10 pt-50 max-w-4xl mx-auto h-full w-full flex flex-col gap-10 items-center justify-center">
            <div class="flex flex-col items-center justify-center gap-5">
              <div class="border px-3 py-1 rounded-xl flex items-center justify-center gap-2">
                <div class="h-2 w-2 bg-green-400 rounded-full animate-pulse select-none"/> 
                <span>Alpha Version</span>
              </div>
              <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium tracking-tighter text-balance text-center text-primary">
                 The Open-Source UI Component Library for <a href="https://www.solidjs.com/">SolidJS</a>
              </h1>
              <span class="text-base md:text-lg text-center text-muted-foreground font-medium text-balance leading-relaxed tracking-tight">
                A set of components built to be customized, extended, and scaled.
                uild it your way. Open source and open code — forever.
              </span>
              <div class="flex space-x-4">
                <a href="#" class="bg-primary hover:bg-primary/85 text-secondary px-2 py-1 rounded-sm font-medium text-sm flex items-center justify-center"><Component size={16} class="mr-2"/> View Components</a>
                <a href="#" class="border px-2 py-1 rounded-sm font-medium text-sm flex items-center justify-center hover:bg-muted"><Github size={16} class="mr-2"/> View on Github</a>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}