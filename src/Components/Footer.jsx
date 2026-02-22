import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';

const quickLinks = [
  { name: 'HOME', path: '/' },
  { name: 'PRODUCTS', path: '/products' },
  { name: 'SERVICES', path: '/services' },
  { name: 'HOW WE WORK', path: '/how-we-work' },
  { name: 'THINKERS LOG', path: '/thinkers-log' },
  { name: 'THE TEAM', path: '/team' },
  { name: 'CONTACT', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a0a22] text-white pt-20 pb-8 px-6 md:px-16 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Address & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Left: Company Name & Address */}
          <div className="md:col-span-7 lg:col-span-5 space-y-6">
            <Link to="/" className="text-3xl font-bold tracking-tighter inline-block mb-2">
              Khodiyar <span className="text-[#e57cd8]">eSolutions</span>
            </Link>
            
            <div className="space-y-4 text-gray-400 text-sm md:text-base leading-relaxed">
              <p className="font-semibold text-gray-300">Khodiyar eSolutions Private Limited</p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e57cd8] shrink-0 mt-0.5" />
                <p>
                  6th Floor, 611, The Link, <br />
                  Nr. Vijay Cross Road, Navrangpura, <br />
                  Ahmedabad, Gujarat - 380009, India
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Mail className="w-5 h-5 text-[#e57cd8] shrink-0" />
                <a href="mailto:hello@khodiyaresol.in" className="hover:text-white transition-colors">
                  hello@khodiyaresol.in
                </a>
              </div>
            </div>
          </div>

          {/* Middle: Quick Links */}
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-8">
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-y-4 gap-x-8">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-[#e57cd8] transition-colors text-sm font-semibold tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section: Divider, Copyright & Legal Links */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Khodiyar eSolutions Private Limited. All rights reserved.
          </p>
          
          {/* Legal Links (Privacy, Terms, Cookie, Disclaimer) */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-sm text-gray-500 font-medium">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}