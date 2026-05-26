import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-[#0a192f] min-h-[calc(100vh-80px)] flex flex-col justify-center items-center text-center px-4">
      <p className="text-cyan-400 font-mono mb-4 text-2xl">Hi, my name is</p>
      <h1 className="text-6xl md:text-8xl font-bold text-gray-100 mb-4">ARULKUMARAN R</h1>
      <h2 className="text-4xl md:text-6xl font-bold text-gray-400 mb-8">Full-Stack Developer</h2>
      <p className="max-w-2xl text-gray-400 text-lg mb-10 leading-relaxed">
        I specialize in building exceptional digital experiences. Currently, I’m focused on 
        mastering <span className="text-cyan-400">Java</span> and <span className="text-cyan-400">React.js</span>
      </p>
      <Link to="/projects" className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 rounded hover:bg-cyan-400/10 transition duration-300 font-bold uppercase tracking-widest text-sm">
        View My Work
      </Link>
    </div>
  );
};
export default Home;