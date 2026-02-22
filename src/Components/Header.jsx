import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from "../assets/logo.png"

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'PRODUCTS', path: '/products' },
  { name: 'SERVICES', path: '/services' },
  { name: 'HOW WE WORK', path: '/how-we-work' },
  { name: 'THINKERS LOG', path: '/thinkers-log' },
  { name: 'THE TEAM', path: '/team' },
  { name: 'CONTACT', path: '/contact' },
];

export default function Header() {
  return (
    <header className="flex justify-between items-center py-6 px-6 md:px-12 lg:px-16 bg-[#2c1338] text-white relative z-50 shadow-sm border-b border-white/5">
      
      {/* Logo + Company Name */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }} 
        animate={{ opacity: 1, x: 0 }} 
        className="flex items-center gap-3 shrink-0"
      >
        <Link to="/" className="flex items-center gap-3">
          
          {/* Logo Image */}
          <img 
            src={logo} 
            alt="Khodiyar eSolutions Logo" 
            className="h-10 w-auto object-contain"
          />

          {/* Company Name */}
          <h1 className="text-2xl font-bold tracking-tight">
            Khodiyar <span className="text-[#e57cd8]">eSolutions</span>
          </h1>

        </Link>
      </motion.div>

      {/* Navigation */}
      <nav className="hidden lg:flex gap-6 xl:gap-8">
        {navLinks.map((link, i) => (
          <motion.div 
            key={link.name} 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
          >
            <Link 
              to={link.path} 
              className="text-sm font-semibold tracking-wide hover:text-[#e57cd8] transition-colors relative group whitespace-nowrap"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#e57cd8] transition-all duration-300 group-hover:w-full" />
            </Link>
          </motion.div>
        ))}
      </nav>
    </header>
  );
}