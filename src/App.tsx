import { useState } from 'react';
import { Header } from './components/Header';
import { Scanner } from './components/Scanner';
import { BreedLibrary } from './components/BreedLibrary';
import { motion } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('scanner');

  return (
    <div className="min-h-screen">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === 'scanner' ? (
        <main className="container mx-auto px-4 pt-12 pb-24">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mt-20 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
                Identify <span className="glow-text">Cattle</span> with <br />
                Precision AI.
              </h2>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
                CattleScope uses advanced computer vision to classify exotic and indigenous cattle breeds in seconds. Specialized for a wide variety of global cattle types.
              </p>
            </motion.div>
          </div>

          <Scanner />

          {/* Features / Why section */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Neural Vision', desc: 'Custom deep learning models trained on thousands of cattle specimens.' },
              { title: 'Field Ready', desc: 'Lightweight and optimized for use in remote agricultural environments.' },
              { title: 'Breed Insights', desc: 'Get detailed characteristics, origin, and milk profile data instantly.' }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-6"
              >
                <h4 className="text-primary font-bold mb-2">0{i+1}. {f.title}</h4>
                <p className="text-text-muted text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </main>
      ) : (
        <BreedLibrary />
      )}

      <footer className="relative py-12 border-t border-white/10 text-center text-text-muted text-sm mt-auto backdrop-blur-md bg-black/40">
        <p className="mb-2">© 2026 CattleScope Neural Labs. All rights reserved.</p>
        <p className="font-medium">
          Designed by{' '}
          <a 
            href="https://srijith.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-primary hover:text-white transition-colors duration-300 font-bold tracking-wide"
          >
            SRIJITH
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
