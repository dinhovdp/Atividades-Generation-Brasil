import { useState, type FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nomeCompleto: '',
    emailCorporativo: '',
    assunto: '',
    mensagem: '',
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Formulário enviado:', formData);
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <div className="text-center">
        <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Entre em <span className="text-brand-600">contato</span>
        </h1>
        <p className="mt-6 text-lg text-slate-500">
          Tem um projeto em mente ou alguma dúvida? Preencha o formulário abaixo e
          nossa equipe retornará o mais breve possível.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-12 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="nomeCompleto" className="text-sm font-medium text-slate-700">
            Nome Completo
          </label>
          <input
            id="nomeCompleto"
            name="nomeCompleto"
            type="text"
            required
            value={formData.nomeCompleto}
            onChange={handleChange}
            placeholder="Seu nome completo"
            className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="emailCorporativo" className="text-sm font-medium text-slate-700">
            Email Corporativo
          </label>
          <input
            id="emailCorporativo"
            name="emailCorporativo"
            type="email"
            required
            value={formData.emailCorporativo}
            onChange={handleChange}
            placeholder="voce@empresa.com"
            className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="assunto" className="text-sm font-medium text-slate-700">
            Assunto
          </label>
          <input
            id="assunto"
            name="assunto"
            type="text"
            required
            value={formData.assunto}
            onChange={handleChange}
            placeholder="Sobre o que você quer falar?"
            className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="mensagem" className="text-sm font-medium text-slate-700">
            Mensagem
          </label>
          <textarea
            id="mensagem"
            name="mensagem"
            required
            rows={5}
            value={formData.mensagem}
            onChange={handleChange}
            placeholder="Escreva sua mensagem aqui..."
            className="resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 md:w-fit"
        >
          Enviar Mensagem
        </button>
      </form>
    </section>
  );
}
