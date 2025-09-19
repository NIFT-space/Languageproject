'use client'; // For Next.js app directory (remove if using pages directory)

import { useEffect, useState } from 'react';

export default function UploadedImages() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch('/api/images')
      .then((res) => res.json())
      .then((data) => setImages(data.images));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Uploaded Images</h2>

      {images.length === 0 ? (
        <p>No images uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="border rounded overflow-hidden shadow">
              <img
                src={`/uploads/${img}`}
                alt={img}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
