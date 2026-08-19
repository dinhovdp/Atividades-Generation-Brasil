import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero.jpg';

export default function Home() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-24 md:flex-row md:py-32">
      <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
        <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Transformando ideias em{' '}
          <span className="text-brand-600">soluções tecnológicas</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-500">
          Na TechNexus, unimos inovação e tecnologia de ponta para ajudar empresas a
          crescerem no mundo digital. Desenvolvemos produtos sob medida que conectam
          pessoas, dados e resultados.
        </p>
        <Link
          to="/contact"
          className="mt-8 rounded-lg bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
        >
          Fale Conosco
        </Link>
      </div>

      <div className="flex-1">
        <img
          src={heroImage}
          alt="Ilustração da equipe TechNexus trabalhando em soluções tecnológicas"
          className="w-full rounded-2xl border border-slate-200 shadow-lg"
        />
      </div>
    </section>
  );
}
