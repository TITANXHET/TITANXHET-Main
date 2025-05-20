import { useState } from 'react';

function App() {
  const [active, setActive] = useState('about');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <div className="bg-gradient-to-b from-black to-gray-900 text-white min-h-screen font-sans">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black py-4 flex justify-center space-x-6 shadow-md">
        <button onClick={() => scrollTo('about')} className={`${active === 'about' ? 'text-yellow-300' : 'text-white'} hover:text-yellow-300`}>About</button>
        <button onClick={() => scrollTo('projects')} className={`${active === 'projects' ? 'text-yellow-300' : 'text-white'} hover:text-yellow-300`}>Projects</button>
        <button onClick={() => scrollTo('contact')} className={`${active === 'contact' ? 'text-yellow-300' : 'text-white'} hover:text-yellow-300`}>Contact</button>
      </nav>

      {/* About Section */}
      <section id="about" className="px-6 py-16 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-6">Hey, I'm Het 👋</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          I’m a tech enthusiast, passionate about web development, automation,
          and building futuristic AI-powered tools.
        </p>
        <div className="mt-6 text-gray-400 space-y-2">
          <p>📍 Hamilton, Canada</p>
          <p>💻 Learning React + Tailwind</p>
          <p>🎯 Building my personal assistant website</p>
        </div>
      </section>

      {/* Projects Section (Placeholder) */}
      <section id="projects" className="px-6 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Projects</h2>
        <p className="text-gray-400">Coming soon...</p>
      </section>

      {/* Contact Section (Placeholder) */}
      <section id="contact" className="px-6 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Contact</h2>
        <p className="text-gray-400">Let’s connect soon...</p>
      </section>
    </div>
  );
}

export default App;
