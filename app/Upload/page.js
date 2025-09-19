'use client'; // only if you're using the app directory

import { useState } from 'react';

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setStatus('Uploading...');

    const res = await fetch('/api/Upload', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      setStatus(`✅ Uploaded: ${data.filename}`);
    } else {
      setStatus('❌ Upload failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded max-w-md mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4">Upload File</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Upload
      </button>

      {status && <p className="mt-4">{status}</p>}
    </form>
  );
}
