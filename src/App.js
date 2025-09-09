import React from 'react';
import HandwritingRecognizer from './components/HandwritingRecognizer';
import FileUpload from './components/FileUpload';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center space-y-12 p-4">
      <HandwritingRecognizer />
      <div className="w-full border-t border-gray-300"></div>
    </div>
  );
};

export default App;
