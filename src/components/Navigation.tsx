import { useEffect, useState } from 'react';
import { Globe, Instagram, Facebook, Send, Menu, X } from 'lucide-react';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      const sections = ['hero', 'about', 'included', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Included', id: 'included' },
    { label: 'Contacts', id: 'contact' },
  ];

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-10 transition-all duration-500 ease-smooth ${
        scrolled
          ? 'bg-[rgba(10,10,10,0.85)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      {/* Left: Wordmark */}
      <button
        onClick={() => handleClick('hero')}
        className="flex items-center gap-2 text-[#FAFAFA] hover:opacity-80 transition-opacity"
        data-cursor="pointer"
      >
        <Globe size={16} strokeWidth={1.5} />
        <span className="tracked-caps">JAPAN TOURS</span>
      </button>

      {/* Center: Nav Links (desktop) */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => handleClick(link.id)}
            className={`nav-underline tracked-caps transition-colors duration-300 ${
              activeSection === link.id ? 'text-[#D4F87A]' : 'text-[#FAFAFA]'
            }`}
            data-cursor="pointer"
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Right: Book button + socials (desktop) */}
      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={() => handleClick('contact')}
          className="tracked-caps px-6 py-2 rounded-full border border-[rgba(255,255,255,0.1)] text-[#FAFAFA] hover:border-[#D4F87A] hover:text-[#D4F87A] transition-all duration-300"
          data-cursor="pointer"
        >
          Book
        </button>
      </div>

      {/* Social icons - vertical on right edge */}
      <div className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 flex-col gap-4 z-50">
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

      {/* Mobile menu button */}
      <button
        className="md:hidden text-[#FAFAFA]"
        onClick={() => setMobileOpen(!mobileOpen)}
        data-cursor="pointer"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-16 left-0 right-0 bg-[rgba(10,10,10,0.95)] backdrop-blur-xl md:hidden flex flex-col items-center gap-6 py-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className="tracked-caps text-[#FAFAFA]"
              data-cursor="pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleClick('contact')}
            className="tracked-caps px-6 py-2 rounded-full border border-[rgba(255,255,255,0.1)] text-[#FAFAFA]"
            data-cursor="pointer"
          >
            Book
          </button>
        </div>
      )}
    </nav>
  );
}
