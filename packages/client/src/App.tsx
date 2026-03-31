import { Suspense } from 'react';

function App() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900">
      <Suspense fallback={<div className="text-white text-xl">Loading everyCat...</div>}>
        <div className="text-white text-center">
          <h1 className="text-4xl font-bold mb-4">🐱 everyCat</h1>
          <p className="text-gray-400">나만의 고양이를 키워보세요!</p>
        </div>
      </Suspense>
    </div>
  );
}

export default App;
