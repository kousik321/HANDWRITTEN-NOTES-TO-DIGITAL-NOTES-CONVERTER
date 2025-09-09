import React, { useState } from 'react';
import Tesseract from 'tesseract.js';

const HandwritingRecognizer = () => {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (event) => {
    setImage(event.target.files[0]);
  };

  const recognizeText = () => {
    if (!image) return;
    setLoading(true);
    Tesseract.recognize(image, 'eng')
      .then(({ data: { text } }) => {
        setText(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">Handwriting Recognition</h1>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="p-2 border border-gray-300 rounded-lg"
      />
      <button
        onClick={recognizeText}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        {loading ? 'Processing...' : 'Recognize Handwriting'}
      </button>
      {text && (
        <textarea
          value={text}
          readOnly
          className="w-full h-40 p-4 border border-gray-300 rounded-lg"
        />
      )}
    </div>
  );
};

export default HandwritingRecognizer;
