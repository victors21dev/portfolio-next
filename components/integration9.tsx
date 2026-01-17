import { cn } from "@/lib/utils";

const DATA = [
  {
    id: 1,
    icon: "https://cdn.simpleicons.org/react/61DAFB",
    title: "React",
    description:
      "Biblioteca para construção de interfaces de usuário modernas e reativas.",
  },
  {
    id: 3,
    icon: "https://cdn.simpleicons.org/vite/646CFF",
    title: "Vite",
    description:
      "Build tool ultrarrápida que otimiza o desenvolvimento frontend moderno.",
  },
  {
    id: 4,
    icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    title: "TailwindCss",
    description:
      "Framework CSS utilitário para estilização rápida e responsiva.",
  },
  {
    id: 5,
    icon: "https://cdn.simpleicons.org/shadcnui/000000",
    title: "Shadcn/ui",
    description:
      "Componentes reutilizáveis e acessíveis construídos com Radix UI e Tailwind.",
  },
  {
    id: 6,
    icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
    title: "NodeJS",
    description:
      "Ambiente de execução JavaScript focado em escalabilidade e performance no backend.",
  },
  {
    id: 7,
    icon: "https://cdn.simpleicons.org/django/092E20",
    title: "Django",
    description:
      "Framework Python de alto nível para desenvolvimento web rápido e seguro.",
  },
  {
    id: 8,
    icon: "https://cdn.simpleicons.org/prisma/2D3748",
    title: "Prisma ORM",
    description:
      "ORM de última geração para Node.js e TypeScript que facilita o acesso a dados.",
  },
  {
    id: 9,
    icon: "https://cdn.simpleicons.org/firebase/DD2C00",
    title: "Firebase",
    description:
      "Plataforma do Google com serviços de BaaS, como Auth e Realtime Database.",
  },
  {
    id: 10,
    icon: "https://cdn.simpleicons.org/postgresql/4169E1",
    title: "PostgreSQL",
    description:
      "O banco de dados relacional de código aberto mais avançado do mundo.",
  },
  {
    id: 11,
    icon: "https://cdn.simpleicons.org/mongodb/47A248",
    title: "MongoDB",
    description:
      "Banco de dados NoSQL orientado a documentos para aplicações flexíveis.",
  },
  {
    id: 12,
    icon: "https://cdn.simpleicons.org/git/F05032",
    title: "Git",
    description:
      "Sistema de controle de versão distribuído para rastrear mudanças no código.",
  },
  {
    id: 13,
    icon: "https://cdn.simpleicons.org/github/181717",
    title: "Github",
    description:
      "Plataforma de hospedagem de código e colaboração para desenvolvedores.",
  },
];

interface Integration9Props {
  title?: string;
  data?: typeof DATA;
  gridCols?: string;
  className?: string;
}

const Integration9 = ({
  title = "Tecnologias Dominantes",
  data = DATA,
  className,
}: Integration9Props) => {
  return (
    <section id="techs" className={cn("w-full", className)}>
      <div className="container sm:p-16 py-4 px-8">
        <h1 className="mb-8 text-left text-3xl font-semibold">{title}</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.map(({ id, icon, title, description }) => (
            <div
              key={id}
              className="flex min-h-[140px] flex-col items-start rounded-xl border bg-background p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                <img
                  src={icon}
                  alt={title}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div className="mb-1 text-base font-medium">{title}</div>
              <div className="text-xs leading-snug text-muted-foreground">
                {description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Integration9 };
