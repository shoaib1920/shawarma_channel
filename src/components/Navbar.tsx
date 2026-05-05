import { Link } from 'react-router-dom';
import { MessageSquare, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_NUMBER, PHONE_NUMBER } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Deals', path: '/deals' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C+I+want+to+order+from+Shah+Jee+Restaurant`;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-serif font-black text-primary tracking-tighter">
              SHAWARMA <span className="text-accent">CHANNEL</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-semibold text-ink hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-3">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="bg-[#2B2D31] text-white px-5 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform"
              >
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 text-sm hover:scale-105 transition-transform"
              >
                <MessageSquare size={18} />
                Order Now
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-base font-semibold text-ink hover:bg-paper rounded-lg"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[#25D366] text-white px-4 py-4 rounded-lg font-bold text-center flex items-center justify-center gap-2"
          >
            <MessageSquare size={20} />
            Order on WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}
