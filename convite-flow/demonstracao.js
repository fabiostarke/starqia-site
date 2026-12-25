// Gerado por starqia-video/exportar.py a partir do vídeo: não edite aqui. Todos os dados são fictícios.
export function demonstracao(canvas, nomes, { segundos = 5.2 } = {}) {
const PX = 0, PY = 0, PW = 940, PH = 960, W = PW, H = PH, x = canvas.getContext('2d'), titulo = () => {};
const K = { bg: '#0d0b05', sup: '#16130b', sup2: '#1e1a10', lin: '#332d1d', tx: '#f4f6f5', tx2: '#b3af9e', v: '#19d46b', ve: '#2f6b48', am: '#f2b632', az: '#8fb4ff', vm: '#ff7a6b' };
const M = (p, t) => `${p} ${t}px Montserrat`, S = t => `400 ${t}px "Space Mono"`;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), eo = t => 1 - (1 - cl(t)) ** 4, eio = t => (t = cl(t), t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mola = t => { t = cl(t); return t === 0 || t === 1 ? t : 1 + 2 ** (-9 * t) * Math.sin((t * 8 - .75) * 2.094); };
const real = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const D = 'M853 277.5H338.5A66 66 0 0 0 272.5 343.5V691H612A68.5 68.5 0 0 0 612 554H478A68.5 68.5 0 0 1 478 416.5H819V761A66 66 0 0 1 753 827H238', SIM = new Path2D(D);
const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', D); const LEN = pe.getTotalLength();

const com = (a, f, dy = 0, s = 1, cx = W / 2, cy = H / 2) => { if (a <= 0) return; x.save(); x.globalAlpha *= cl(a); x.translate(cx, cy + dy); x.scale(s, s); x.translate(-cx, -cy); f(); x.restore(); };
const caixa = (a, b, l, h, r, f, l2) => { x.beginPath(); x.roundRect(a, b, l, h, r); if (f) { x.fillStyle = f; x.fill(); } if (l2) { x.strokeStyle = l2; x.lineWidth = 2; x.stroke(); } };
const txt = (t, a, b, f, cor = K.tx, al = 'left') => { x.font = f; x.fillStyle = cor; x.textAlign = al; x.textBaseline = 'alphabetic'; x.fillText(t, a, b); };
function simbolo(cx, cy, t, cor, p = 1) { const e = t / 618; x.save(); x.translate(cx, cy); x.scale(e, e); x.translate(-545.5, -552); x.strokeStyle = cor; x.lineWidth = 68; x.lineCap = 'butt'; x.setLineDash([LEN * p, LEN]); if (p > 0) x.stroke(SIM); x.restore(); }
function certo(cx, cy, r, t, cor = K.v) { const s = mola(t); if (s <= 0) return; x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = cor; x.fill(); x.strokeStyle = K.bg; x.lineWidth = r * .24; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(-r * .42, r * .04); x.lineTo(-r * .1, r * .36); x.lineTo(r * .45, -r * .3); x.stroke(); x.restore(); }
const linhas = (t, f, l) => { x.font = f; const o = []; let a = ''; for (const p of t.split(' ')) { const n = a ? a + ' ' + p : p; if (x.measureText(n).width > l && a) { o.push(a); a = p; } else a = n; } return [...o, a]; };
const cartao = (a, b, l, h) => caixa(a, b, l, h, 28, K.sup, K.lin);

function cena2(s) {
  titulo('Faturamento, guias e notas em uma\u00a0tela\u00a0só', 'uma\u00a0tela\u00a0só', s);
  const g = 24, l = (PW - g) / 2, h = (PH - g) / 2, C = [['Faturamento', 42300, [.72, .8, 1], '+8,5% sobre outubro'], ['Guias do mês', 2086.8, [.82, .9, 1], '4 guias publicadas'], ['Notas emitidas', 42300, [.66, .86, 1], '3 notas em novembro']];
  for (let i = 0; i < 4; i++) {
    const a = PX + (i % 2) * (l + g), b = PY + (i >> 1) * (h + g), e = eo((s - .35 - i * .13) / .7), n = eo((s - .55 - i * .13) / 1.2);
    com(e, () => {
      cartao(a, b, l, h); if (i < 3) {
        const [nome, val, bar, sub] = C[i]; txt(nome, a + 34, b + 62, M(600, 28), K.tx2); txt(real(val * n), a + 34, b + 126, M(800, 49)); txt(sub, a + 34, b + 170, M(500, 27), K.tx2);
        const base = b + h - 66, alt = h - 290, w = (l - 68 - 36) / 3; bar.forEach((v, k) => { const q = alt * v * eo((s - .8 - i * .13 - k * .12) / .8); caixa(a + 34 + k * (w + 18), base - q, w, q, [10, 10, 0, 0], k === 2 ? K.v : K.ve); txt(['set', 'out', 'nov'][k], a + 34 + k * (w + 18) + w / 2, base + 36, M(600, 22), K.tx2, 'center'); });
      } else {
        const cx = a + l / 2, cy = b + h / 2 - 22, r = Math.min(l, h) * .29, q = eo((s - 1) / 1.6), N = 8; x.lineWidth = 26; x.lineCap = 'butt';
        for (let k = 0; k < N; k++) { const i0 = -Math.PI / 2 + k * 2 * Math.PI / N + .05, m = 2 * Math.PI / N - .1; x.strokeStyle = K.lin; x.beginPath(); x.arc(cx, cy, r, i0, i0 + m); x.stroke(); const z = cl(q * N - k); if (z > 0) { x.strokeStyle = k < 7 ? K.v : K.am; x.beginPath(); x.arc(cx, cy, r, i0, i0 + m * z); x.stroke(); } }
        txt(`${Math.min(7, Math.floor(q * 7.99))}/8`, cx, cy + 22, M(800, 62), K.tx, 'center'); txt('áreas em dia', cx, b + h - 34, M(600, 26), K.tx2, 'center');
      }
    }, (1 - e) * 70);
  }
}
function cena3(s) {
  titulo('Cada obrigação entregue, com data\u00a0e\u00a0protocolo', 'data\u00a0e\u00a0protocolo', s);
  const e = eo((s - .25) / .7), L = [['EFD-Contribuições', '14/12', '4F.21.0A.77'], ['Folha e eSocial', '11/12', '1.2.0148.332'], ['DCTFWeb', '15/12', '90.31.5C.08'], ['Balancete', '18/12', 'publicado']];
  com(e, () => {
    cartao(PX, PY, PW, PH); txt('Entregas da STARQIA', PX + 42, PY + 76, M(800, 38)); txt('Novembro', PX + 42, PY + 116, M(500, 25), K.tx2);
    const q = eio((s - .6) / 1.9); txt(`${Math.round(q * 100)}%`, PX + PW - 42, PY + 80, M(800, 40), K.v, 'right'); caixa(PX + 42, PY + 144, PW - 84, 12, 6, K.lin); if (q > .02) caixa(PX + 42, PY + 144, (PW - 84) * q, 12, 6, K.v);
    const y0 = PY + 184, h = (PH - 184 - 26) / 4;
    L.forEach(([n, d, p], i) => { const a = eo((s - .5 - i * .14) / .6), k = (s - .75 - i * .42) / .55, y = y0 + i * h; com(a, () => {
      caixa(PX + 30, y, PW - 60, h - 16, 20, K.sup2, k > .2 ? '#1f5a37' : K.lin); const cy = y + (h - 16) / 2; x.beginPath(); x.arc(PX + 92, cy, 32, 0, 7); x.strokeStyle = K.lin; x.lineWidth = 4; x.stroke(); certo(PX + 92, cy, 34, k);
      txt(n, PX + 152, cy - 6, M(700, 33)); com(eo(k), () => txt(p === 'publicado' ? 'Relatório publicado' : `Protocolo ${p}`, PX + 152, cy + 36, S(27), K.tx2)); com(eo(k), () => { txt('Entregue em', PX + PW - 62, cy - 12, M(500, 25), K.tx2, 'right'); txt(d, PX + PW - 62, cy + 28, M(800, 36), K.v, 'right'); }); }, (1 - a) * 40); });
  }, (1 - e) * 70);
}
function selo(t, dir, cy, cor) { x.font = M(700, 24); const l = x.measureText(t).width + 40; x.save(); x.globalAlpha *= .16; caixa(dir - l, cy - 24, l, 48, 24, cor); x.restore(); txt(t, dir - l / 2, cy + 9, M(700, 24), cor, 'center'); }
const ladrilho = (a, b, l, h, nome, val, cor, sub, bot, s) => { cartao(a, b, l, h); txt(nome, a + 36, b + 58, M(600, 28), K.tx2); txt(val, a + 36, b + 128, M(800, 56), cor); txt(sub, a + 36, b + 172, M(500, 27), K.tx2); com(eo(s), () => { x.font = M(700, 27); const w = x.measureText(bot).width + 56; caixa(a + 36, b + h - 90, w, 58, 29, K.v); txt(bot, a + 36 + w / 2, b + h - 51, M(700, 27), '#06140c', 'center'); }); };
function cenaMonitor(s) {
  titulo('Débitos e guias vencidas acompanhados de\u00a0perto', 'de\u00a0perto', s);
  const g = 24, l = (PW - g) / 2, h1 = 300, y2 = PY + h1 + g, h2 = PH - h1 - g, a = eo((s - .2) / .6), b = eo((s - .35) / .6), d = eo((s - .5) / .6);
  com(a, () => ladrilho(PX, PY, l, h1, 'Débitos em aberto', real(1840 * eo((s - .3) / 1)), K.am, 'Receita Federal', 'Quero parcelar', (s - 1.3) / .4), (1 - a) * 70);
  com(b, () => ladrilho(PX + l + g, PY, l, h1, 'Guias vencidas', '1 guia', K.vm, 'DAS de setembro', 'Abrir guia', (s - 1.45) / .4), (1 - b) * 70);
  com(d, () => {
    cartao(PX, y2, PW, h2); txt('Monitoramento fiscal', PX + 42, y2 + 68, M(800, 36)); const h = (h2 - 96 - 20) / 4;
    [['Receita Federal', 0], ['Estado', 1], ['Prefeitura', 1], ['FGTS', 1]].forEach(([n, ok], i) => { const cy = y2 + 96 + h * (i + .5), k = (s - .7 - i * .18) / .45; if (i) { x.fillStyle = K.lin; x.fillRect(PX + 42, cy - h / 2, PW - 84, 2); } if (ok) certo(PX + 70, cy, 26, k); else com(eo(k), () => { x.beginPath(); x.arc(PX + 70, cy, 26, 0, 7); x.fillStyle = K.am; x.fill(); txt('!', PX + 70, cy + 13, M(800, 36), K.bg, 'center'); }); txt(n, PX + 122, cy + 12, M(600, 33)); com(eo(k), () => selo(ok ? 'Em dia' : '1 pendência', PX + PW - 42, cy, ok ? K.v : K.am)); });
  }, (1 - d) * 70);
}
function cenaParcela(s) {
  titulo('Parcelamento de tributos sem\u00a0surpresa', 'sem\u00a0surpresa', s);
  const e = eo((s - .2) / .6), N = 24, P = 8;
  com(e, () => {
    cartao(PX, PY, PW, PH); txt('Simples Nacional', PX + 42, PY + 80, M(800, 40)); com(eo((s - 1.4) / .4), () => selo('Em dia', PX + PW - 42, PY + 66, K.v));
    const n = Math.min(P, Math.floor(cl((s - .5) / 1) * (P + .99))), yN = PY + 215; txt(String(n), PX + 42, yN, M(800, 118), K.v); x.font = M(800, 118); const w = x.measureText(String(n)).width; txt('de 24 parcelas pagas', PX + 42 + w + 24, yN - 6, M(600, 36), K.tx2);
    const g = 14, q = (PW - 84 - 7 * g) / 8, y0 = yN + 56; for (let i = 0; i < N; i++) { const a = PX + 42 + (i % 8) * (q + g), b = y0 + (i / 8 | 0) * (q + g), k = eo((s - .5 - i * .125) / .3); caixa(a, b, q, q, 14, K.sup2, K.lin); if (i < P) com(k, () => caixa(a, b, q, q, 14, K.v), 0, .6 + .4 * k, a + q / 2, b + q / 2); if (i === P) com(eo((s - 1.6) / .3), () => { x.beginPath(); x.roundRect(a, b, q, q, 14); x.strokeStyle = K.am; x.lineWidth = 5; x.stroke(); }); }
    const yb = y0 + 3 * q + 2 * g + 30, hb = PY + PH - 42 - yb, l = (PW - 84 - 24) / 2, z = eo((s - .9) / .5);
    com(z, () => [['Próxima parcela', 'R$ 412,30', K.tx], ['Vencimento', '30/12', K.am]].forEach(([a, b, c0], i) => { const xx = PX + 42 + i * (l + 24), m = yb + hb / 2; caixa(xx, yb, l, hb, 22, K.sup2, K.lin); txt(a, xx + 34, m - 26, M(600, 29), K.tx2); txt(b, xx + 34, m + 44, M(800, 56), c0); }), (1 - z) * 40);
  }, (1 - e) * 70);
}
function cenaDRE(s) {
  titulo('DRE e resultado do seu negócio, sem\u00a0complicação', 'sem\u00a0complicação', s);
  const e = eo((s - .2) / .6), L = [['Receita', 42300, 0, 1, K.v, ''], ['Impostos', 2086.8, .9507, .0493, K.ve, '− '], ['Custos e despesas', 24713.2, .3664, .5843, K.ve, '− ']];
  com(e, () => {
    cartao(PX, PY, PW, PH); txt('Resultado do mês', PX + 42, PY + 80, M(800, 40)); txt('Novembro', PX + PW - 42, PY + 78, M(500, 28), K.tx2, 'right');
    const hr = 230, y0 = PY + 112, h = (PH - 112 - hr - 42) / 3, w = PW - 84;
    L.forEach(([n, v, i0, t, c0, sin], i) => { const k = eo((s - .45 - i * .25) / .7), y = y0 + i * h, m = y + h / 2; com(eo((s - .35 - i * .25) / .4), () => { txt(n, PX + 42, m - 4, M(600, 32)); txt(sin + real(v * k), PX + PW - 42, m - 4, M(700, 34), K.tx, 'right'); caixa(PX + 42, m + 20, w, 26, 6, K.sup2); if (k > .02) caixa(PX + 42 + w * (i ? i0 + t * (1 - k) : 0), m + 20, w * t * k, 26, 6, c0); }); });
    const z = eo((s - 1.25) / .5), yr = PY + PH - 42 - hr; com(z, () => { caixa(PX + 42, yr, w, hr, 24, '#0f3a22', '#1f5a37'); txt('Resultado', PX + 80, yr + 66, M(600, 32), K.tx2); txt(real(15500 * eo((s - 1.3) / .7)), PX + 80, yr + 154, M(800, 78), K.v); txt('36,6% da receita', PX + 80, yr + 200, M(600, 28)); }, (1 - z) * 40);
  }, (1 - e) * 70);
}
function cenaChamado(s) {
  titulo('Chame a equipe, acompanhe\u00a0tudo', 'acompanhe\u00a0tudo', s);
  const e = eo((s - .2) / .6), T = [.55, 1.15, 1.75], et = T.filter(t => s > t).length;
  com(e, () => {
    cartao(PX, PY, PW, PH); txt('Pedido nº 1042', PX + 42, PY + 80, M(800, 40)); selo(['Aberto', 'Aberto', 'Em atendimento', 'Resolvido'][et], PX + PW - 42, PY + 66, et > 2 ? K.v : K.az);
    const y = PY + 170, xs = [PX + 130, PX + PW / 2, PX + PW - 130], p = cl((s - T[0]) / (T[2] - T[0])); x.lineCap = 'round'; x.lineWidth = 8; x.strokeStyle = K.lin; x.beginPath(); x.moveTo(xs[0], y); x.lineTo(xs[2], y); x.stroke(); if (p > 0) { x.strokeStyle = K.v; x.beginPath(); x.moveTo(xs[0], y); x.lineTo(xs[0] + (xs[2] - xs[0]) * p, y); x.stroke(); }
    ['Aberto', 'Em atendimento', 'Resolvido'].forEach((n, i) => { x.beginPath(); x.arc(xs[i], y, 30, 0, 7); x.fillStyle = K.sup2; x.fill(); x.strokeStyle = K.lin; x.lineWidth = 4; x.stroke(); certo(xs[i], y, 32, (s - T[i]) / .4); txt(n, xs[i], y + 76, M(600, 27), et > i ? K.tx : K.tx2, 'center'); });
    const yb = y + 118, ha = 130, bh = (PY + PH - 30 - ha - yb - 28) / 2, F = [['Você', 'Preciso de uma certidão', 0, .75], ['STARQIA', 'Pronto. Já foi emitida.', 1, 1.5]];
    F.forEach(([q, m, d, t], i) => { const k = eo((s - t) / .4), w = 610, a = d ? PX + PW - 42 - w : PX + 42, b = yb + i * (bh + 20); com(k, () => { caixa(a, b, w, bh, d ? [26, 26, 8, 26] : [26, 26, 26, 8], d ? '#0f3a22' : K.sup2, d ? '#1f5a37' : K.lin); txt(q, a + 34, b + bh / 2 - 16, M(700, 26), d ? K.v : K.tx2); txt(m, a + 34, b + bh / 2 + 32, M(600, 36)); }, (1 - k) * 30); });
    const z = eo((s - 2) / .4), ya = PY + PH - 30 - ha / 2; com(z, () => { txt('Avalie o atendimento', PX + 42, ya + 14, M(600, 31), K.tx2); for (let i = 0; i < 5; i++) { const k = mola((s - 2.05 - i * .08) / .4), cx = PX + PW - 340 + i * 68; if (k <= 0) continue; x.save(); x.translate(cx, ya); x.scale(k, k); x.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 11.5 : 27, u = -Math.PI / 2 + j * Math.PI / 5; x.lineTo(r * Math.cos(u), r * Math.sin(u)); } x.closePath(); x.fillStyle = K.am; x.fill(); x.restore(); } });
  }, (1 - e) * 70);
}
// O emissor ainda está em ambiente de testes (24/12/2026): a cena diz "Em breve" e não promete aviso nem envio ao tomador.
function cenaNota(s) {
  titulo('Emita sua nota em 4\u00a0passos, programada todo\u00a0mês', 'todo\u00a0mês', s);
  const e = eo((s - .2) / .6), L = ['Quem emite', 'Seu cliente', 'Serviço prestado', 'Valor e descrição'], hp = 250;
  com(e, () => {
    cartao(PX, PY, PW, PH); txt('Emitir NFS-e', PX + 42, PY + 80, M(800, 40)); selo('Em breve', PX + PW - 42, PY + 66, K.az);
    const y0 = PY + 116, h = (PH - 116 - hp - 66) / 4; L.forEach((n, i) => { const k = (s - .55 - i * .28) / .4, a = eo((s - .35 - i * .1) / .4), y = y0 + i * h, cy = y + (h - 14) / 2; com(a, () => { caixa(PX + 42, y, PW - 84, h - 14, 20, K.sup2, k > .2 ? '#1f5a37' : K.lin); x.beginPath(); x.arc(PX + 98, cy, 30, 0, 7); x.fillStyle = K.lin; x.fill(); txt(String(i + 1), PX + 98, cy + 11, M(800, 31), K.tx, 'center'); certo(PX + 98, cy, 32, k); txt(n, PX + 156, cy + 12, M(700, 34)); }, (1 - a) * 30); });
    const z = eo((s - 1.75) / .5), y = PY + PH - 42 - hp; com(z, () => {
      caixa(PX + 42, y, PW - 84, hp, 24, '#0f3a22', '#1f5a37'); const a = PX + 78, b = y + 45, t = 160; caixa(a, b, t, t, 22, K.tx); caixa(a, b, t, 48, [22, 22, 0, 0], K.v); txt('DIA', a + t / 2, b + 35, M(800, 27), '#06140c', 'center'); txt('5', a + t / 2, b + 132, M(800, 84), K.bg, 'center');
      txt('Programada todo mês', a + t + 40, y + 78, M(800, 37)); txt('No dia, ela aparece pronta.', a + t + 40, y + 122, M(500, 29), K.tx2); com(eo((s - 2.15) / .4), () => { caixa(a + t + 40, y + 150, 330, 62, 31, K.v); txt('Conferir e emitir', a + t + 40 + 165, y + 191, M(700, 29), '#06140c', 'center'); });
    }, (1 - z) * 40);
  }, (1 - e) * 70);
}
const CENAS = { visao: cena2, entregas: cena3, nota: cenaNota, debitos: cenaMonitor, parcelas: cenaParcela, dre: cenaDRE, equipe: cenaChamado };
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches; let visivel = false, ultimo = 0, inicio = null, pedido = 0;
function pinta(agora) {
  pedido = 0; if (!canvas.isConnected) { io.disconnect(); return; }
  if (parado || agora - ultimo > 30) {
    ultimo = agora; const l = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (l && canvas.width !== l) { canvas.width = l; canvas.height = Math.round(l * PH / PW); }
    // Com várias cenas, o relógio é o da página: redesenhar a tela não reinicia a demonstração.
    if (nomes.length > 1) inicio = 0; else inicio ??= agora;
    const t = parado ? segundos - 1 : (agora - inicio) / 1000, i = parado ? 0 : Math.floor(t / segundos) % nomes.length, s = parado ? t : t % segundos;
    x.setTransform(canvas.width / PW, 0, 0, canvas.width / PW, 0, 0); x.clearRect(0, 0, PW, PH); x.globalAlpha = 1;
    com(1 - eio((s - (segundos - .5)) / .5), () => CENAS[nomes[i]](s * 1.15));
  }
  if (visivel && !parado) pedido = requestAnimationFrame(pinta);
}
const io = new IntersectionObserver(e => { visivel = e.at(-1).isIntersecting; if (!visivel) inicio = null; else if (!pedido) pedido = requestAnimationFrame(pinta); }); io.observe(canvas);
Promise.all([600, 700, 800].map(p => document.fonts.load(`${p} 30px Montserrat`))).then(() => { if (parado) requestAnimationFrame(pinta); });
}
