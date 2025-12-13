import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

function Root() {
  const [appView, setAppView] = useState(false);

  return (
  <StrictMode>
      <div className={appView ? 'max-w-md mx-auto min-h-screen bg-black/5 flex' : ''}>
        <div
          className={
            appView
              ? 'flex-1 bg-white shadow-xl min-h-screen relative'
              : 'min-h-screen bg-white relative'
          }
        >
          <App appView={appView} />

          <button
            type="button"
            onClick={() => setAppView((prev) => !prev)}
            className="fixed bottom-4 right-4 z-50 px-3 py-2 rounded-full text-xs font-medium bg-black/70 text-white shadow-lg backdrop-blur"
          >
            {appView ? '웹 화면으로 보기' : '앱 화면으로 보기'}
          </button>
        </div>
      </div>
  </StrictMode>
);
}

createRoot(document.getElementById('root')!).render(<Root />);
