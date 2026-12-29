import fs from 'node:fs';
import path from 'node:path';

// Basta colocar a foto em /public com um destes nomes e publicar de novo.
const nomes = ['julio-de-lima.webp', 'julio-de-lima.png', 'julio-de-lima.jpg', 'julio-de-lima.jpeg'];

export function fotoDoJulio() {
  const nome = nomes.find((n) => fs.existsSync(path.join(process.cwd(), 'public', n)));
  return nome ? `/${nome}` : null;
}
