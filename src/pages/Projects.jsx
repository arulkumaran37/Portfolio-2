const Projects = () => {
  const projects = [
    {
      title: "Taskify App",
      desc: "A productivity-focused task manager built with React and Tailwind CSS. Features dynamic lists and state management.",
      tech: ["React", "Tailwind", "LocalStorage"],
    },
    {
      title: "Java Console System",
      desc: "A back-end console application utilizing Java OOPs concepts and Data Structures for data processing.",
      tech: ["Java", "OOPs", "File Handling"],
    }
  ];

  return (
    <div className="bg-[#0a192f] min-h-[calc(100vh-80px)] text-gray-300 py-20 px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 border-b-2 border-cyan-400 w-fit">My Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, idx) => (
            <div key={idx} className="bg-[#112240] p-8 rounded-xl border border-transparent hover:border-cyan-400/50 transition-all duration-300 group">
              <h3 className="text-2xl font-bold text-gray-100 mb-4 group-hover:text-cyan-400 transition">{p.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-3">
                {p.tech.map(t => (
                  <span key={t} className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Projects;