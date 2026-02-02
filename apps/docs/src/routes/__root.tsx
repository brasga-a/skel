import { createRootRoute, Outlet } from '@tanstack/solid-router'
import Header from '../components/layouts/header'

export const Route = createRootRoute( { component: RootComponent})

function RootComponent() {
  return (
    <div class='max-w-7xl mx-auto border-x relative'>
      <div class="block w-px h-full border-l border-border absolute top-0 left-6 z-10"/>
      <div class="block w-px h-full border-r border-border absolute top-0 right-6 z-10"/>
      <Header/>
        <main class='flex flex-col items-center justify-start divide-y divide-border min-h-screen w-full'>
          <Outlet/>
        </main>
    </div>
  )
}