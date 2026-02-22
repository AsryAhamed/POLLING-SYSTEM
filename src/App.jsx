import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Polls from './pages/Polls';
import Results from './pages/Results';
import CreatePoll from './pages/CreatePoll';
import { generateSamplePolls } from './utils/localStorage';

function App() {
  useEffect(() => {
    // Generate sample polls on first load
    generateSamplePolls();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="pb-12">
          <Routes>
            <Route path="/" element={<Polls />} />
            <Route path="/results" element={<Results />} />
            <Route path="/create" element={<CreatePoll />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <p className="text-center text-gray-600 text-sm">
              Built with React 18 + Vite + Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
