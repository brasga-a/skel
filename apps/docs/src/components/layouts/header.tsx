import logo from '@/assets/logo_portrait_black.svg';
import { createEffect, createSignal } from "solid-js";

export default function Header() {
  const [scrolled, setScrolled] = createSignal(false);

  createEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  })
  
  return (
    <header 
      class="group sticky -z50 flex justify-center transition-all duration-300 md:mx-0 top-4 mx-0 data-[scrolled=true]:mx-4 data-[scrolled=true]:top-6"
      data-scrolled={scrolled()} >
      <div class="w-[70rem] transition-all duration-300 group-data-[scrolled=true]:w-[800px]">
         <div class='mx-auto max-w-7xl rounded-md transition-all duration-300 xl:px-0 px-7 shadow-none 
          group-data-[scrolled=true]:border 
          group-data-[scrolled=true]:border-border
          group-data-[scrolled=true]:bg-background/75 
          group-data-[scrolled=true]:px-1 
          group-data-[scrolled=true]:backdrop-blur-lg'>
          <div class="flex h-[56px] items-center justify-between p-4">
            <div class='flex gap-3 items-center justify-center'>
              <img src={logo} height={32} width={32} alt="logo"/>
              <h1 class='text-xl font-bold'>skel</h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}