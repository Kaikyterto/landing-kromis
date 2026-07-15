import { NAVIGATION_LINKS } from "../constants/navigations";

const FooterCTA = () => {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-zinc-950 border-t border-zinc-900"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center md:py-28 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          Pronto para transformar a gestão <br className="hidden sm:inline" />
          do seu <span className="text-indigo-400">negócio</span>?
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          Junte-se aos empreendedores que automatizaram seus agendamentos,
          profissionalizaram suas marcas e multiplicaram seus resultados com a
          Kromis.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={NAVIGATION_LINKS.cta.primary.href}
            className="w-full rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-indigo-500 sm:w-auto"
          >
            {NAVIGATION_LINKS.cta.primary.text}
          </a>
          <a
            href={NAVIGATION_LINKS.cta.secondary.href}
            className="w-full rounded-full px-8 py-3.5 text-base font-medium text-white ring-1 ring-zinc-800 transition hover:bg-zinc-700 sm:w-auto"
          >
            {NAVIGATION_LINKS.cta.secondary.text}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl border-t border-zinc-900 px-4 py-8 md:flex md:items-center md:justify-between md:px-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:order-2">
          {NAVIGATION_LINKS.footer.legal.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-500 transition-colors hover:text-zinc-400"
            >
              {link.name}
            </a>
          ))}
          {NAVIGATION_LINKS.footer.socials?.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 transition-colors hover:text-indigo-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="mt-4 md:mt-0 md:order-1 text-center md:text-left">
          <p className="text-sm text-zinc-500">
            &copy; 2026 Kromis. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;
