// app/api/upload/route.js

import { writeFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get('file'); // must match input name

  if (!file) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadsDir = path.join(process.cwd(), 'public/uploads');
  const filePath = path.join(uploadsDir, file.name);

  try {
    await writeFile(filePath, buffer);
    return NextResponse.json({ message: 'File uploaded', filename: file.name });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to save file' }, { status: 500 });
  }
}
