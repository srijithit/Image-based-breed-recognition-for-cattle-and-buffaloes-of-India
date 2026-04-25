import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, CheckCircle, Info } from 'lucide-react';
import { CATTLE_BREEDS } from '../types';

export const BreedLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const breedsList = Object.values(CATTLE_BREEDS);

  const filteredBreeds = breedsList.filter(breed => 
    breed.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    breed.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 mt-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-bold mb-2 glow-text"
          >
            Breed Library
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-lg max-w-xl"
          >
            Explore our comprehensive database of cattle and livestock breeds from across the globe.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative w-full md:w-72"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or origin..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-white/30 text-white"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredBreeds.map((breed, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              key={breed.id}
              className="glass-panel p-6 flex flex-col h-full hover:border-primary/30 transition-colors group cursor-pointer"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{breed.name}</h3>
                <p className="text-primary/70 italic text-sm">{breed.scientificName}</p>
              </div>

              <div className="flex items-center gap-2 mb-4 text-accent/80 text-sm font-semibold uppercase tracking-wider backdrop-blur-md bg-accent/5 w-fit px-3 py-1 rounded">
                <MapPin size={14} />
                <span>{breed.origin}</span>
              </div>

              <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                {breed.description}
              </p>

              <div>
                <h4 className="text-[10px] uppercase font-bold text-white/30 mb-2 border-b border-white/5 pb-2">Primary Traits</h4>
                <div className="flex flex-wrap gap-2">
                  {breed.characteristics.map((char, index) => (
                    <span 
                      key={index} 
                      className="text-[11px] bg-white/5 border border-white/5 px-2 py-1 rounded flex items-center gap-1.5 whitespace-nowrap text-white/80"
                    >
                      <CheckCircle size={10} className="text-primary/70" />
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredBreeds.length === 0 && (
        <div className="text-center py-20 text-text-muted">
          <Info className="w-12 h-12 mx-auto opacity-20 mb-4" />
          <p className="text-xl">No breeds found for "{searchTerm}"</p>
          <p className="text-sm mt-2 opacity-60">Try searching for "India", "Angus", or "Dairy"</p>
        </div>
      )}
    </div>
  );
};
