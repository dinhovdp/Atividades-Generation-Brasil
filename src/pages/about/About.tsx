import sobreImage from '../../assets/sobre.png';

export default function About() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-24 md:flex-row md:py-32">
      <div className="flex-1">
        <img
          src={sobreImage}
          alt="Equipe TechNexus colaborando em um projeto"
          className="w-full rounded-2xl border border-slate-200 shadow-lg"
        />
      </div>

      <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
        <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Nossa <span className="text-brand-600">missão</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-500">
          A TechNexus nasceu com o propósito de simplificar a jornada de transformação
          digital de empresas de todos os tamanhos. Acreditamos que a tecnologia deve
          ser acessível, eficiente e centrada nas pessoas.
        </p>
        <p className="mt-4 max-w-xl text-lg text-slate-500">
          Nossos valores são construídos sobre três pilares: inovação constante,
          transparência em cada entrega e compromisso genuíno com o sucesso dos
          nossos clientes. Trabalhamos lado a lado com parceiros para criar soluções
          duradouras e escaláveis.
        </p>
      </div>
    </section>
  );
}
