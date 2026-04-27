import { Suspense } from 'react';
import GameCanvas from './scene/GameCanvas';

function LoadingScreen() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900">
      <div className="text-white text-center">
        <h1 className="text-4xl font-bold mb-4">🐱 everyCat</h1>
        <p className="text-gray-400">로딩 중...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="w-full h-full">
      <Suspense fallback={<LoadingScreen />}>
        <GameCanvas />
      </Suspense>
    </div>
  );
}

export default App;
