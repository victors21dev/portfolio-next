import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface Hero34Props {
  className?: string;
}

const Hero34 = ({ className }: Hero34Props) => {
  return (
    <section id="home" className={cn("w-full", className)}>
      <div className="bg-muted sm:p-16 py-8 px-6">
        <div className="container sm:grid items-center gap-8 sm:grid-cols-2 flex flex-col-reverse">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="lg:text-xl text-primary/90">Olá, sou Victor Santos</p>
            <h1 className="my-6 text-4xl font-bold text-pretty lg:text-6xl ">
              Desenvolvedor Front-End
            </h1>
            <p className="mb-8 max-w-xl text-muted-foreground lg:text-xl">
              Desenvolvedor de Software focado em ecossistemas Modern
              JavaScript. Transformando ideias em aplicações reais com React,
              Node.js e arquiteturas de banco de dados eficientes.
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <Button>
                Github
                <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline">LinkedIn</Button>
            </div>
          </div>
          <div className="flex w-full justify-center">
            <div className="relative w-full lg:w-1/2 sm:aspect-[4/5] max-w-md sm:block hidden">
              <Image
                className="object-cover sm:rounded-2xl rounded-full"
                src="/20220225_164715.jpg"
                alt="photo_VictorSantos"
                fill
                priority
              />
            </div>
            <div className="relative w-full lg:w-1/2 sm:aspect-[4/5] max-w-md sm:hidden block">
              <div className="flex w-full justify-center">
                <Image
                  className="object-cover sm:rounded-2xl rounded-full"
                  src="/20220225_164715[quadrado].jpg"
                  alt="photo_VictorSantos"
                  width={180}
                  height={180}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero34 };
