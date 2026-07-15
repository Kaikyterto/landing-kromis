import { NAVIGATION_LINKS } from "../constants/navigations";

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="bg-zinc-950 py-20 md:py-28 border-t border-zinc-900"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Preço simples e transparente
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Tenha o controle total da sua empresa sem contratos abusivos de
            fidelidade ou custos adicionais ocultos.
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          {NAVIGATION_LINKS.plans.map((plan) => (
            <div
              key={plan.name}
              className="relative w-full max-w-lg rounded-2xl border bg-zinc-900 border-indigo-500 p-8 shadow-xl ring-1 ring-indigo-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
                Acesso Ilimitado
              </span>

              <div>
                <h3 className="text-2xl font-bold text-white text-center">
                  {plan.name}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 text-center">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline justify-center border-b border-zinc-800 pb-6">
                  <span className="text-5xl font-extrabold tracking-tight text-white">
                    {plan.price}
                  </span>
                  <span className="ml-1 text-base font-semibold text-zinc-500">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className="h-5 w-5 shrink-0 text-indigo-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={plan.href}
                  className="block w-full text-center rounded-full bg-indigo-600 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-indigo-500"
                >
                  {plan.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
