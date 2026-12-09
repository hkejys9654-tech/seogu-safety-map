/* 함께가게: 결과 저장 시 축하 효과 (색종이 + 안내 카드) */
(function () {
  "use strict";
  const COLORS = ["#a9cff0", "#efd47f", "#9dd9c2", "#f0b8ca", "#c9b8f0", "#ffd2a8"];

  function host() {
    return document.querySelector("dialog[open]") || document.body;
  }

  function reducedMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; }
  }

  function confetti(parent, count, duration) {
    const canvas = document.createElement("canvas");
    canvas.className = "hk-confetti";
    canvas.setAttribute("aria-hidden", "true");
    parent.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const w = window.innerWidth;
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * window.innerHeight * 0.5,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 2.2 + Math.random() * 3.2,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      round: Math.random() < 0.3
    }));
    const start = performance.now();
    function frame(now) {
      const t = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const fade = t > duration - 500 ? Math.max(0, (duration - t) / 500) : 1;
      ctx.globalAlpha = fade;
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });
      if (t < duration) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function card(parent, message, sub, big) {
    const el = document.createElement("div");
    el.className = `hk-cheer${big ? " is-big" : ""}`;
    el.setAttribute("role", "status");
    el.innerHTML = `<strong></strong>${sub ? "<span></span>" : ""}`;
    el.querySelector("strong").textContent = message;
    if (sub) el.querySelector("span").textContent = sub;
    parent.appendChild(el);
    setTimeout(() => el.classList.add("is-out"), big ? 2600 : 1700);
    setTimeout(() => el.remove(), big ? 3100 : 2200);
  }

  function celebrate(options) {
    const opts = options || {};
    const parent = host();
    const big = !!opts.big;
    const small = !!opts.small;
    if (!reducedMotion()) confetti(parent, big ? 200 : small ? 40 : 120, big ? 2600 : small ? 1200 : 1800);
    if (opts.message) card(parent, opts.message, opts.sub || "", big);
  }

  window.HamkkeCelebrate = { celebrate };
})();
