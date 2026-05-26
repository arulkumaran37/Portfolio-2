const About = () => {
  const skills = ["Java", "React JS", "Tailwind CSS", "C++", "Javascript", "DSA"];
  
  return (
    <div className="bg-[#0a192f] min-h-[calc(100vh-80px)] text-gray-300 py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 border-b-2 border-cyan-400 w-fit">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="text-gray-400 leading-relaxed text-lg">
            <p className="mb-4">
              Hello! I'm Arulkumaran, a developer who enjoys building things that live on the internet. 
              My interest in programming started with C++ and evolved into building full-scale 
              applications with Java and React.
            </p>
            <p>
              I focus on writing clean, efficient code and creating intuitive user interfaces.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-100 mb-6 font-mono tracking-widest text-cyan-400 uppercase">Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map(skill => (
                <div key={skill} className="flex items-center space-x-2 bg-[#112240] p-3 rounded shadow-lg border-l-4 border-cyan-400">
                  <span className="text-cyan-400">▹</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;