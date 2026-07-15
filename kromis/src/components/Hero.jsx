import dashboardImg from "../assets/kromis-dashboard.jpeg";
import { NAVIGATION_LINKS } from "../constants/navigations";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 pb-20 pt-24 md:pb-32 md:pt-32">
      {/* EFEITOS DE BRILHO AO FUNDO */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-fuchsia-500 blur-3xl"></div>
        <div className="absolute top-2/3 -right-40 h-96 w-96 rounded-full bg-purple-600 blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col text-center lg:text-left">
            <h1 className="mt-6 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl md:text-6xl lg:leading-tight">
              Domine seu Negócio <br /> com a{" "}
              <span className="text-indigo-400">Kromis</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 lg:mx-0 lg:max-w-none">
              Controle agendamentos, finanças, equipe e vendas em uma única
              plamaforma moderna e fácil de usar. Esqueça as planilhas e foque
              no que você faz de melhor.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={NAVIGATION_LINKS.cta.primary.href}
                className="w-full rounded-full bg-indigo-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-indigo-500 sm:w-auto"
              >
                {NAVIGATION_LINKS.cta.primary.text}
              </a>
              <a
                href="#features"
                className="group flex w-full items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-medium text-white ring-1 ring-zinc-700 transition hover:bg-zinc-800 sm:w-auto"
              >
                Ver Funcionalidades
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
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

          <div className="relative mt-12 lg:mt-0">
            <div className="absolute inset-0 -m-6 rounded-3xl bg-indigo-500/20 blur-2xl"></div>

            <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900 p-2 shadow-2xl ring-1 ring-zinc-700/50">
              <img
                src={dashboardImg}
                alt="Dashboard de Business Intelligence do Kromis"
                className="rounded-xl shadow-inner"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
