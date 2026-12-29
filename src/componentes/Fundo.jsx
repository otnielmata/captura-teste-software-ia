'use client';

import { useEffect, useRef } from 'react';

// Fundos desenhados em código, um por modelo:
// malha = superfície de dados | ondas = filamentos da arte do evento
// codigo = arquivo de código sendo varrido por um teste | circuito = trilhas com sinais dos agentes
const mistura = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const AZUL = [79, 116, 255];
const ROSA = [255, 102, 196];
const cor = (t, alfa) => `rgba(${mistura(AZUL, ROSA, Math.min(1, Math.max(0, t))).join()},${alfa})`;

function semente(n) {
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}

function malha(c, l, a, t) {
  const linhas = 26;
  const passos = Math.min(70, Math.round(l / 18));
  for (let i = 0; i < linhas; i++) {
    const z = i / (linhas - 1);
    const base = a * (0.42 + 0.62 * z * z);
    const alt = 14 + 58 * z;
    const larg = l * (1 + 0.5 * z);
    const g = c.createLinearGradient(0, 0, l, 0);
    g.addColorStop(0, cor(0, 0.1 + 0.5 * z));
    g.addColorStop(0.6, cor(0.45, 0.1 + 0.5 * z));
    g.addColorStop(1, cor(1, 0.1 + 0.5 * z));
    c.strokeStyle = g;
    c.fillStyle = g;
    c.lineWidth = 0.5 + z * 0.8;
    c.beginPath();
    for (let j = 0; j <= passos; j++) {
      const u = j / passos;
      const x = (u - 0.5) * larg + l / 2;
      const y = base + alt * (Math.sin(u * 7 + t * 0.35 + z * 3.2) * 0.6 + Math.sin(u * 13 - t * 0.25 + z * 6) * 0.3);
      j ? c.lineTo(x, y) : c.moveTo(x, y);
      if (i % 2 === 0 && j % 2 === 0) c.fillRect(x - z * 1.3, y - z * 1.3, z * 2.6, z * 2.6);
    }
    c.stroke();
  }
}

function ondas(c, l, a, t) {
  const feixes = [
    { n: 34, y: 0.62, abre: 0.5, f: 1.1, de: [79, 116, 255], ate: [55, 170, 215] },
    { n: 26, y: 0.3, abre: 0.34, f: 1.7, de: [55, 170, 215], ate: [255, 130, 190] },
  ];
  c.lineWidth = 0.8;
  for (const [k, b] of feixes.entries()) {
    for (let i = 0; i < b.n; i++) {
      const v = i / b.n;
      const g = c.createLinearGradient(0, 0, l, 0);
      g.addColorStop(0, `rgba(${b.de.join()},0.05)`);
      g.addColorStop(0.5, `rgba(${b.de.join()},0.3)`);
      g.addColorStop(1, `rgba(${b.ate.join()},0.42)`);
      c.strokeStyle = g;
      c.beginPath();
      for (let x = -20; x <= l + 20; x += 22) {
        const u = x / l;
        const no = Math.sin(u * Math.PI * b.f + 0.6 + k * 2 + t * 0.12); // os fios se juntam e se abrem
        const y = a * b.y + (v - 0.5) * a * b.abre * no * 1.5 + Math.sin(u * 4 + t * 0.22 + v * 1.6 + k) * a * 0.09;
        x < 0 ? c.moveTo(x, y) : c.lineTo(x, y);
      }
      c.stroke();
    }
  }
}

function codigo(c, l, a, t) {
  const r = semente(77);
  const h = 17;
  const colunas = Math.max(1, Math.round(l / 460));
  const larg = l / colunas;
  const varre = ((t * 0.07) % 1.3) * a;
  for (let k = 0; k < colunas; k++) {
    let recuo = 0;
    for (let y = 14; y < a; y += h) {
      const s = r();
      recuo = Math.max(0, Math.min(4, recuo + (s < 0.3 ? 1 : s > 0.68 ? -1 : 0)));
      const vazio = r() < 0.12;
      let x = k * larg + 40 + recuo * 20;
      const n = 2 + Math.floor(r() * 4);
      const perto = Math.max(0, 1 - Math.abs(varre - y) / 130);
      const passou = y < varre ? 0.07 : 0;
      for (let i = 0; i < n; i++) {
        const w = 14 + r() * 62;
        const tom = r();
        if (vazio || x + w > (k + 1) * larg - 20) continue;
        c.fillStyle = tom > 0.62 ? cor(tom > 0.85 ? 1 : 0.15, 0.13 + passou + perto * 0.75) : `rgba(150,170,230,${0.08 + passou + perto * 0.35})`;
        c.fillRect(x, y, w, 5);
        x += w + 8;
      }
    }
  }
  const g = c.createLinearGradient(0, varre - 130, 0, varre + 4);
  g.addColorStop(0, 'rgba(79,116,255,0)');
  g.addColorStop(1, 'rgba(79,116,255,0.09)');
  c.fillStyle = g;
  c.fillRect(0, varre - 130, l, 134);
}

function circuito(c, l, a, t) {
  const r = semente(41);
  const p = 34;
  c.fillStyle = 'rgba(80,50,170,0.13)';
  for (let x = p / 2; x < l; x += p) for (let y = p / 2; y < a; y += p) c.fillRect(x, y, 1.6, 1.6);
  const trilhas = Math.round((l * a) / 34000);
  for (let i = 0; i < trilhas; i++) {
    let x = Math.floor(r() * (l / p)) * p + p / 2;
    let y = Math.floor(r() * (a / p)) * p + p / 2;
    const pts = [[x, y]];
    let total = 0;
    for (let k = 0; k < 3; k++) {
      const n = (2 + Math.floor(r() * 4)) * p;
      const sinal = r() < 0.5 ? -1 : 1;
      if (k % 2) {
        x += p * 1; y += p * sinal; // curva a 45 graus
        total += p * Math.SQRT2;
      } else {
        x += n; total += n;
      }
      pts.push([x, y]);
    }
    const tom = r();
    c.strokeStyle = cor(tom, 0.34);
    c.lineWidth = 1.4;
    c.beginPath();
    pts.forEach(([px, py], k) => (k ? c.lineTo(px, py) : c.moveTo(px, py)));
    c.stroke();
    for (const [px, py] of [pts[0], pts.at(-1)]) {
      c.beginPath();
      c.arc(px, py, 3.4, 0, 7);
      c.fillStyle = '#fff';
      c.fill();
      c.stroke();
    }
    let d = ((t * 70 + r() * 900) % (total + 500));
    for (let k = 1; k < pts.length && d >= 0; k++) {
      const [x0, y0] = pts[k - 1];
      const [x1, y1] = pts[k];
      const seg = Math.hypot(x1 - x0, y1 - y0);
      if (d <= seg) {
        const u = d / seg;
        c.beginPath();
        c.arc(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 3.6, 0, 7);
        c.fillStyle = cor(tom, 1);
        c.fill();
        break;
      }
      d -= seg;
    }
  }
}

const desenhos = { malha, ondas, codigo, circuito };

export default function Fundo({ tipo }) {
  const ref = useRef(null);

  useEffect(() => {
    const tela = ref.current;
    const c = tela.getContext('2d');
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let l = 0;
    let a = 0;
    let visivel = true;
    let quadro;
    let ultimo = 0;

    const pintar = (t) => {
      c.clearRect(0, 0, l, a);
      desenhos[tipo](c, l, a, t);
    };
    const medir = () => {
      const e = Math.min(window.devicePixelRatio || 1, 1.5);
      l = tela.clientWidth;
      a = tela.clientHeight;
      tela.width = l * e;
      tela.height = a * e;
      c.setTransform(e, 0, 0, e, 0, 0);
      pintar(parado ? 6 : ultimo / 1000 + 6);
    };
    const girar = (ms) => {
      quadro = requestAnimationFrame(girar);
      if (!visivel || ms - ultimo < 33) return; // até 30 quadros por segundo, e só quando aparece na tela
      ultimo = ms;
      pintar(ms / 1000 + 6);
    };
    const tamanho = new ResizeObserver(medir);
    const olho = new IntersectionObserver(([x]) => (visivel = x.isIntersecting));
    tamanho.observe(tela);
    olho.observe(tela);
    if (!parado) quadro = requestAnimationFrame(girar);
    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      olho.disconnect();
    };
  }, [tipo]);

  return <canvas ref={ref} className={`fundo fundo-${tipo}`} aria-hidden="true" />;
}
