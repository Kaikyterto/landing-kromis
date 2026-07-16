const Features = () => {
  const featuresList = [
    {
      title: "Business Intelligence",
      description:
        "Acompanhe faturamento, gráficos de receita dos últimos 30 dias e métricas de ocupação diária em tempo real.",
      icon: (
        <svg
          className="h-6 w-6 text-indigo-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Agendamentos Simplificados",
      description:
        "Seus clientes escolhem profissional, data, horário e serviço em uma interface intuitiva e fluida.",
      icon: (
        <svg
          className="h-6 w-6 text-fuchsia-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Loja de Produtos",
      description:
        "Tenha uma loja virtual com descrições detalhadas e botão direto para o carrinho. Dinheiro cai direto na sua conta",
      icon: (
        <svg
          className="h-6 w-6 text-indigo-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      ),
    },
    {
      title: "Identidade e Cores",
      description:
        "Personalize o layout com a marca do negócio. Escolha as cores primárias, de fundo e veja a pré-visualização na hora.",
      icon: (
        <svg
          className="h-6 w-6 text-fuchsia-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="features"
      className="bg-zinc-950 py-20 md:py-28 border-t border-zinc-900"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Tudo o que seu negócio precisa para crescer
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            A Kromis une a potência de um software de Business Intelligence com
            a simplicidade que o seu cliente final exige.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuresList.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-zinc-900 bg-zinc-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-800 hover:bg-zinc-900"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-950 ring-1 ring-zinc-800 transition-colors group-hover:ring-zinc-700">
                {feature.icon}
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
