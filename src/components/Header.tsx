import { Menu } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header = ({ activeTab, setActiveTab }: HeaderProps) => {
  return (
    <header className="w-full py-4 px-4 md:py-6 md:px-8 flex justify-between items-center fixed top-0 z-50 glass-panel" style={{ borderRadius: '0 0 20px 20px', borderTop: 'none' }}>
      <div 
        className="flex items-center gap-2 md:gap-3 cursor-pointer" 
        onClick={() => setActiveTab('scanner')}
      >
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg overflow-hidden border border-white/20 shadow-lg shadow-primary/30">
          <img src="/logo.png" alt="CattleScope Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-xl md:text-2xl font-bold glow-text">CattleScope</h1>
      </div>
      
      <nav className="hidden md:flex gap-8">
        <button 
          onClick={() => setActiveTab('scanner')}
          className={`transition-colors font-semibold ${activeTab === 'scanner' ? 'text-primary' : 'text-text-muted hover:text-white'}`}
        >
          Analyzer
        </button>
        <button 
          onClick={() => setActiveTab('library')}
          className={`transition-colors font-semibold ${activeTab === 'library' ? 'text-primary' : 'text-text-muted hover:text-white'}`}
        >
          Breed Library
        </button>
        <button 
          className="text-white/20 cursor-not-allowed font-semibold"
          title="Coming soon"
        >
          History
        </button>
      </nav>

      <button className="p-2 hover:bg-glass rounded-full md:hidden">
        <Menu className="w-6 h-6" />
      </button>
    </header>
  );
};
