/* Vanta Mods — Starfield Generator */
(function () {
  const sf = document.getElementById('starfield');
  if (!sf) return;
  for (let i = 0; i < 200; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      --d:${2 + Math.random() * 4}s;
      --delay:${Math.random() * 5}s;
      opacity:${0.1 + Math.random() * 0.35};
    `;
    sf.appendChild(s);
  }
})();
