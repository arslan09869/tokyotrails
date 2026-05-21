import { Globe, Instagram, Facebook, Send } from 'lucide-react';

interface FooterSectionProps {
  onNavigate: (id: string) => void;
}

export default function FooterSection({ onNavigate }: FooterSectionProps) {
  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Included', id: 'included' },
    { label: 'Contacts', id: 'contact' },
  ];

  return (
    <footer className="relative bg-[#0A0A0A] py-10 px-6 md:px-10">
      {/* Top hairline */}
      <div className="absolute top-0 left-6 right-6 md:left-10 md:right-10 hairline-dark" />

      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Wordmark */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2 text-[#FAFAFA] hover:opacity-80 transition-opacity"
          data-cursor="pointer"
        >
          <Globe size={16} strokeWidth={1.5} />
          <span
            className="font-body font-medium text-sm"
            style={{ letterSpacing: '0.18em', textTransform: 'uppercase' }}
          >
            JAPAN TOURS
          </span>
        </button>

        {/* Center: Nav links */}
        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="font-body text-xs text-[#888] hover:text-[#FAFAFA] transition-colors duration-300"
              style={{ letterSpacing: '0.1em', textTransform: 'uppercase' }}
              data-cursor="pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right: Social icons */}
        <div className="flex items-center gap-4">
          {[Instagram, Facebook, Send].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="text-[#888] hover:text-[#FAFAFA] transition-colors duration-300"
              data-cursor="pointer"
            >
              <Icon size={18} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
