import { useState, useEffect } from "react";
import workersimg from "../assets/kromis-workers.jpeg";
import designimg from "../assets/kromis-design.jpeg";
import integrationsimg from "../assets/kromis-integrations.jpeg";

const DashboardShowcase = () => {
  const [activeTab, setActiveTab] = useState("equipe");

  const tabs = [
    {
      id: "equipe",
      label: "Gestão de Equipe",
      title: "Controle de profissionais e horários flexíveis",
      description:
        "Defina os dias de trabalho, configure horários de atendimento específicos para cada membro do time e vincule quais serviços cada profissional realiza de maneira visual e prática.",
      image: workersimg,
    },
    {
      id: "design",
      label: "Identidade Visual",
      title: "A plataforma com a cara da sua marca",
      description:
        "Personalize totalmente as cores primárias, de destaque e de fundo do sistema. Acompanhe uma pré-visualização fiel e em tempo real de como o aplicativo mobile aparecerá para os seus clientes finais.",
      image: designimg,
    },
    {
      id: "pagamentos",
      label: "Integrações",
      title: "Receba pagamentos direto pela plataforma",
      description:
        "Conecte sua conta do Mercado Pago em poucos cliques para receber pelos produtos e serviços vendidos na sua loja. Monitore planos de assinatura e o recebimento de produtos de forma totalmente integrada.",
      image: integrationsimg,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prevTab) => {
        const currentIndex = tabs.findIndex((tab) => tab.id === prevTab);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex].id;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [tabs.length]);

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="bg-zinc-950 py-20 md:py-28 border-t border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Feito para a realidade do seu negócio
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Explore por dentro as ferramentas que vão automatizar sua rotina e
            otimizar a produtividade da sua equipe.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col text-center lg:text-left">
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {currentTab.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {currentTab.description}
            </p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href="#register"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
              >
                Experimentar essa ferramenta
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-fuchsia-500/10 blur-2xl"></div>
            <div className="relative rounded-xl border border-zinc-800 bg-zinc-900 p-2 shadow-2xl">
              <img
                src={currentTab.image}
                alt={currentTab.label}
                className="w-full rounded-lg shadow-inner object-cover transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardShowcase;
