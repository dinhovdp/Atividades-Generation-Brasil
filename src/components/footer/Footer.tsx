import {
  FacebookLogo,
  InstagramLogo,
  XLogo,
  LinkedinLogo,
  YoutubeLogo,
} from '@phosphor-icons/react';

const socialLinks = [
  { icon: FacebookLogo, label: 'Facebook', href: '#' },
  { icon: InstagramLogo, label: 'Instagram', href: '#' },
  { icon: XLogo, label: 'X (Twitter)', href: '#' },
  { icon: LinkedinLogo, label: 'LinkedIn', href: '#' },
  { icon: YoutubeLogo, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} TechNexus. Todos os direitos reservados.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Este projeto tem fins exclusivamente educacionais.
          </p>
        </div>

        <ul className="flex items-center gap-5">
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="text-slate-400 transition-colors hover:text-brand-400"
              >
                <Icon size={22} weight="fill" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
