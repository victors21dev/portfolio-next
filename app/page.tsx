import { Navbar5 } from "@/components/navbar5";
import { Hero34 } from "@/components/hero34";
import { Integration9 } from "@/components/integration9";

export default function Home() {
  return (
    <div className="flex w-full flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <div className="sticky top-0 glasseffect z-100">
          <Navbar5 />
        </div>
        <Hero34 />
        <Integration9 />
      </main>
    </div>
  );
}
