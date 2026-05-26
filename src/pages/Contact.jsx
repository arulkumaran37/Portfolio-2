import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
   
    alert("Message sent! (This is a demo)");
    console.log(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#0a192f] min-h-[calc(100vh-80px)] text-gray-300 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4 border-b-2 border-cyan-400 w-fit">Get In Touch</h2>
          <p className="text-gray-400 max-w-md">
            I'm currently looking for new opportunities or collaborations. 
            Whether you have a question or just want to say hi, my inbox is always open!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h3 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-2">Email Me</h3>
              <a href="mailto:arul8142y@email.com" className="text-2xl font-bold hover:text-cyan-400 transition">
                arul8142y@email.com
              </a>
            </div>

            <div>
              <h3 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-2">Location</h3>
              <p className="text-xl">Tamil Nadu, India</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">Socials</h3>
              <div className="flex space-x-6">
                <a href="https://github.com/arulkumaran37" className="hover:text-cyan-400 transition transform hover:-translate-y-1">GitHub</a>
                <a href="#" className="hover:text-cyan-400 transition transform hover:-translate-y-1">LinkedIn</a>
                <a href="#" className="hover:text-cyan-400 transition transform hover:-translate-y-1">Twitter</a>
              </div>
            </div>

            <div className="bg-[#112240] p-6 rounded-lg border border-cyan-400/20">
              <div className="flex items-center space-x-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <p className="text-sm font-medium">Available for freelance work</p>
              </div>
            </div>
          </div>

     
          <form onSubmit={handleSubmit} className="bg-[#112240] p-8 rounded-xl shadow-2xl space-y-6">
            <div>
              <label className="block text-sm font-mono text-gray-400 mb-2">Your Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#0a192f] border border-gray-700 rounded-md py-3 px-4 outline-none focus:border-cyan-400 transition"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-mono text-gray-400 mb-2">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0a192f] border border-gray-700 rounded-md py-3 px-4 outline-none focus:border-cyan-400 transition"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-mono text-gray-400 mb-2">Message</label>
              <textarea 
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-[#0a192f] border border-gray-700 rounded-md py-3 px-4 outline-none focus:border-cyan-400 transition resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold rounded hover:bg-cyan-400 hover:text-[#0a192f] transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;