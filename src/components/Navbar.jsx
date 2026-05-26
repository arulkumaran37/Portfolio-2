import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-[#0a192f] text-gray-300 h-20 flex justify-between items-center px-8 border-b border-white/10 shadow-xl sticky top-0 z-50">
      <div className="text-2xl font-bold text-cyan-400 tracking-tighter">AK.</div>
      <ul className="flex gap-8">
        {links.map((link) => (
          <li key={link.path}>
            <Link 
              to={link.path} 
              className={`hover:text-cyan-400 transition-colors font-medium ${location.pathname === link.path ? 'text-cyan-400' : ''}`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;