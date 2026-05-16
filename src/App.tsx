import { useState } from 'react';
import { Header } from './components/Header';
import { ClosetPage } from './pages/ClosetPage';
import { RecommendPage } from './pages/RecommendPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'closet' | 'recommend'>('closet');

  return (
    <div className="app">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="main-content">
        {currentPage === 'closet' ? <ClosetPage /> : <RecommendPage />}
      </main>
    </div>
  );
}

export default App;
