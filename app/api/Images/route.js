import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');

  fs.readdir(uploadsDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read uploads directory' });
    }

    // Return filenames only
    res.status(200).json({ images: files });
  });
}
