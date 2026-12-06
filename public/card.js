// Shareable story card, drawn on a 1080x1920 canvas. Cream card on an oxblood border, arch frame, lockup.
export async function drawCard(c, { name, line, quiz, pct, img, im = "I'M", find = 'find yours · aurelle.co' }) {
  await Promise.all(['40px "Instrument Serif"', 'italic 40px "Instrument Serif"', '40px "Pinyon Script"', '20px "IBM Plex Mono"', '20px Inter'].map(f => document.fonts.load(f).catch(() => {})));
  const g = c.getContext('2d'), W = 1080, H = 1920, OX = '#4E0B0E', CR = '#EFEAD8', INK = '#2A1313';
  g.fillStyle = OX; g.fillRect(0, 0, W, H);
  g.fillStyle = CR; g.fillRect(70, 110, W - 140, H - 300);
  g.strokeStyle = OX; g.lineWidth = 2; g.strokeRect(100, 140, W - 200, H - 360);
  // arch with double line
  const arch = (x, y, w, h, inset) => { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.stroke(); };
  g.strokeStyle = OX; g.lineWidth = 3; arch(290, 190, 500, 620); g.lineWidth = 1.5; arch(310, 210, 460, 600);
  // 4-point star in the arch
  const star = (cx, cy, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * .22 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fillStyle = OX; g.fill(); };
  if (img) {
    const im = new Image(); im.src = img; await im.decode().catch(() => {});
    if (im.naturalWidth) { g.save(); g.beginPath(); g.moveTo(310, 810); g.lineTo(310, 440); g.arc(540, 440, 230, Math.PI, 0); g.lineTo(770, 810); g.closePath(); g.clip();
      const s = Math.max(460 / im.naturalWidth, 600 / im.naturalHeight); g.drawImage(im, 540 - im.naturalWidth * s / 2, 210, im.naturalWidth * s, im.naturalHeight * s); g.restore(); }
    else star(540, 520, 120);
  } else star(540, 520, 120);
  g.textAlign = 'center'; g.fillStyle = INK;
  // lockup: I'M THE + name in script (as in the Figma story cards)
  const m = name.match(/^(The|La|Le|Les|El|Los|Las|L’|L')\s*(.+)$/i), lead = m ? `${im} ${m[1].toUpperCase()}` : im, nm = m ? m[2] : name;
  g.fillStyle = INK; g.font = '84px "Instrument Serif"'; g.fillText(lead, 540, 930);
  let fs = 150; g.font = `${fs}px "Pinyon Script"`;
  while (g.measureText(nm).width > 820 && fs > 70) { fs -= 6; g.font = `${fs}px "Pinyon Script"`; }
  g.fillStyle = OX; g.fillText(nm, 540, 1060);
  g.fillStyle = INK; g.font = 'italic 40px "Instrument Serif"';
  const words = line.split(' '), rows = []; let cur = '';
  for (const w of words) { if (g.measureText(cur + ' ' + w).width > 760) { rows.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  rows.push(cur.trim()); rows.slice(0, 5).forEach((r, i) => g.fillText(r, 540, 1170 + i * 52));
  g.font = '26px "IBM Plex Mono"'; g.fillStyle = '#5E4E48';
  g.fillText(`(${quiz.toLowerCase().slice(0, 50)})`, 540, 1520); if (pct != null) g.fillText(`(score ${pct}%)`, 540, 1562);
  g.font = '28px "IBM Plex Mono"'; g.fillStyle = INK; g.fillText(find, 540, 1650);
  g.font = '60px "Pinyon Script"'; g.fillStyle = CR; g.fillText('Aurelle', 540, 1860);
}
