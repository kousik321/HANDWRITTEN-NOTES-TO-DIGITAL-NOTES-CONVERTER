import React, { useState } from 'react';

const FileUpload = () => {
  const [file, setFile] = useState(null);

  const handleFileUpload = (event) => {
    setFile(event.target.files[0]);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">File Upload</h1>
      <input
        type="file"
        onChange={handleFileUpload}
        className="p-2 border border-gray-300 rounded-lg"
      />
      {file && (
        <div className="text-gray-600">
          Uploaded File: <strong>{file.name}</strong>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
