// Skill map: a click shows the details, and hovering pushes the other skills away.
(function () {
  var map = document.getElementById('skillmap');
  if (!map) return;
  var svg = map.querySelector('.links'), card = document.getElementById('skillcard');
  var home = document.createComment('card'), wide = window.matchMedia('(min-width: 1200px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var active = null, near = null, frame = 0, last = 0, leave = 0;
  var LAG = .2, FLOW = .3; // seconds: higher values make the movement slower and thicker
  card.parentNode.insertBefore(home, card);

  // every moving part has a resting place (x, y), an offset (dx, dy) and a size s
  function part(el) { return { el: el, dx: 0, dy: 0, s: 1, gx: 0, gy: 0, gs: 1 }; }
  var centre = part(card), parts = [centre], links = [];
  [].forEach.call(map.querySelectorAll('.area'), function (area) {
    var hub = part(area.querySelector('.hub'));
    hub.hub = hub; parts.push(hub); links.push({ a: centre, b: hub });
    [].forEach.call(area.querySelectorAll('li .node'), function (n) {
      var p = part(n); p.hub = hub; parts.push(p); links.push({ a: hub, b: p });
    });
  });
  var nodes = parts.slice(1);
  links.forEach(function (l) {
    l.path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svg.appendChild(l.path);
  });

  function measure() {
    parts.forEach(function (p) {
      p.w = p.el.offsetWidth; p.h = p.el.offsetHeight;
      p.x = p.el.offsetLeft + p.w / 2; p.y = p.el.offsetTop + p.h / 2; p.bend = 0;
    });
    var half = map.offsetHeight / 2;
    nodes.forEach(function (p) {
      // bend both sides around the centre, and each group around its area
      var side = p.x < centre.x ? 1 : -1, t = Math.min(1, Math.abs(p.y - half) / half);
      p.bend = side * 95 * (1 - Math.sqrt(1 - .8 * t * t));
      if (p !== p.hub) { var u = (p.y - p.hub.y) / 110; p.bend += side * 13 * u * u; }
    });
    nodes.forEach(function (p) { p.x += p.bend; });
  }
  function target(p) {
    var g = { x: 0, y: 0, s: p.el === active ? 1.08 : 1 };
    if (!near) return g;
    if (p === near) {
      if (p === p.hub) { g.s = 1.12; return g; }
      g.s = 1.22; g.x = (p.x < centre.x ? -1 : 1) * p.w * .11; // grow outwards, away from the circle
      return g;
    }
    var x = p.x - near.x, y = p.y - near.y, d = Math.sqrt(x * x + y * y) || 1;
    var push = (p === centre ? 7 : 24) * Math.exp(-(p === centre ? 0 : d) / 170);
    g.x = push * x / d * .6; g.y = push * y / d;
    return g;
  }
  function draw() {
    parts.forEach(function (p) {
      p.el.style.transform = 'translate(' + ((p.bend || 0) + p.dx).toFixed(2) + 'px,' + p.dy.toFixed(2) + 'px) scale(' + p.s.toFixed(3) + ')';
    });
    links.forEach(function (l) {
      var x1 = l.a.x + l.a.dx, y1 = l.a.y + l.a.dy, x2 = l.b.x + l.b.dx, y2 = l.b.y + l.b.dy;
      if (l.a !== centre) x2 += (x2 > x1 ? -1 : 1) * l.b.w * l.b.s / 2;
      var c = l.a === centre ? (x1 + x2) / 2 : x1 + (x2 - x1) * .72;
      l.path.setAttribute('d', 'M' + [x1, y1].join(' ') + 'C' + [c, y1, c, y2, x2, y2].join(' '));
    });
  }
  function step() {
    // the goal follows the pointer slowly and each part follows its goal slowly:
    // a soft start and a soft stop without any bounce, at the same speed on every screen
    var now = performance.now(), dt = Math.min(.05, (now - last) / 1000), moving = false;
    last = now;
    var a = 1 - Math.exp(-dt / LAG), b = 1 - Math.exp(-dt / FLOW);
    parts.forEach(function (p) {
      var g = target(p);
      if (calm.matches) { p.dx = p.dy = 0; p.s = p === near ? 1.1 : 1; return; }
      p.gx += (g.x - p.gx) * a; p.dx += (p.gx - p.dx) * b;
      p.gy += (g.y - p.gy) * a; p.dy += (p.gy - p.dy) * b;
      p.gs += (g.s - p.gs) * a; p.s += (p.gs - p.s) * b;
      if (Math.abs(g.x - p.dx) + Math.abs(g.y - p.dy) > .05 || Math.abs(g.s - p.s) > .001) moving = true;
    });
    draw();
    map.classList.toggle('moving', moving);
    frame = moving ? requestAnimationFrame(step) : 0;
  }
  function wake() { if (wide.matches && !frame) { last = performance.now(); frame = requestAnimationFrame(step); } }
  function setNear(p) {
    clearTimeout(leave);
    if (p === near) return;
    // wait a moment in the gaps between two skills, so that the map does not twitch
    if (!p) { leave = setTimeout(function () { change(null); }, 220); return; }
    change(p);
  }
  function change(p) {
    if (near) near.el.style.zIndex = '';
    near = p;
    if (near) near.el.style.zIndex = 2;
    wake();
  }
  function find(e) {
    // compare with the resting places, so that a skill does not run away from the pointer
    var m = map.getBoundingClientRect(), x = e.clientX - m.left, y = e.clientY - m.top, best = null, min = 9;
    nodes.forEach(function (p) {
      var a = Math.max(0, Math.abs(x - p.x) - p.w / 2), b = Math.max(0, Math.abs(y - p.y) - p.h / 2), d = Math.sqrt(a * a + b * b);
      if (d < min) { min = d; best = p; }
    });
    return best;
  }
  function paint() {
    var hub = active && active.closest('.area').querySelector('.hub');
    links.forEach(function (l) {
      var on = active && (l.b.el === hub || (l.a.el === hub && (l.b.el === active || active === hub)));
      l.path.setAttribute('class', on ? 'on' : '');
      if (on) svg.appendChild(l.path);
    });
  }
  function place() {
    if (wide.matches || !active) home.parentNode.insertBefore(card, home.nextSibling);
    else active.closest('.area').appendChild(card);
    if (wide.matches) { measure(); draw(); wake(); }
    else { cancelAnimationFrame(frame); frame = 0; near = null; parts.forEach(function (p) { p.el.style.transform = ''; }); }
  }
  function select(n) {
    active = n;
    nodes.forEach(function (p) { p.el.setAttribute('aria-pressed', p.el === n); });
    var hub = n.closest('.area').querySelector('.hub'), go = card.querySelector('.go'), a = go.querySelector('a');
    card.classList.add('picked');
    card.querySelector('.where').textContent = n === hub ? '' : hub.textContent;
    card.querySelector('h3').textContent = n.textContent;
    card.querySelector('.text').textContent = n.dataset.text;
    go.hidden = !n.dataset.url;
    if (n.dataset.url) { a.href = n.dataset.url; a.textContent = 'Project: ' + n.dataset.project; }
    paint(); place();
  }
  nodes.forEach(function (p) {
    p.el.addEventListener('click', function () { select(p.el); });
    p.el.addEventListener('focus', function () { if (p.el.matches(':focus-visible')) setNear(p); });
    p.el.addEventListener('blur', function () { setNear(null); });
  });
  map.addEventListener('pointermove', function (e) { if (wide.matches && e.pointerType !== 'touch') setNear(find(e)); });
  map.addEventListener('pointerleave', function () { setNear(null); });
  window.addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  place();
})();
