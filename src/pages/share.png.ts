import sharp from 'sharp';
import { resolve } from 'node:path';

export async function GET() {
  const card = await sharp(resolve('public/og-image.svg')).png().toBuffer();
  return new Response(card, {headers: {'Content-Type': 'image/png'}});
}
