(function () {
  var map = document.getElementById('skillmap');
  if (!map) return;
  var svg = map.querySelector('.links'), card = document.getElementById('skillcard');
  var home = document.createComment('card'), wide = window.matchMedia('(min-width: 1100px)');
  var nodes = [].slice.call(map.querySelectorAll('.node')), active = null;
  card.parentNode.insertBefore(home, card);

  function link(a, b, on) {
    var m = map.getBoundingClientRect(), p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    var right = q.left > p.left;
    var x1 = (right ? p.right : p.left) - m.left, x2 = (right ? q.left : q.right) - m.left;
    var y2 = q.top + q.height / 2 - m.top, y1 = p.top + p.height / 2 - m.top, c = (x1 + x2) / 2;
    var e = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    e.setAttribute('d', 'M' + x1 + ' ' + y1 + 'C' + c + ' ' + y1 + ' ' + c + ' ' + y2 + ' ' + x2 + ' ' + y2);
    if (on) e.setAttribute('class', 'on');
    return e;
  }
  function draw() {
    svg.textContent = '';
    if (!wide.matches) return;
    var lit = [];
    [].forEach.call(map.querySelectorAll('.area'), function (area) {
      var hub = area.querySelector('.hub'), here = active && area.contains(active);
      if (here) lit.push(link(card, hub, true)); else svg.appendChild(link(card, hub));
      [].forEach.call(area.querySelectorAll('li .node'), function (n) {
        var on = here && (n === active || active === hub);
        var e = link(hub, n, on);
        if (on) lit.push(e); else svg.appendChild(e);
      });
    });
    lit.forEach(function (e) { svg.appendChild(e); });
  }
  function place() {
    if (wide.matches || !active) home.parentNode.insertBefore(card, home.nextSibling);
    else active.closest('.area').appendChild(card);
    draw();
  }
  function select(n) {
    active = n;
    nodes.forEach(function (o) { o.setAttribute('aria-pressed', o === n); });
    [].forEach.call(map.querySelectorAll('.area'), function (a) { a.classList.toggle('here', a.contains(n)); });
    var hub = n.closest('.area').querySelector('.hub'), go = card.querySelector('.go'), a = go.querySelector('a');
    card.querySelector('.where').textContent = n === hub ? '' : hub.textContent;
    card.querySelector('h3').textContent = n.textContent;
    card.querySelector('.text').textContent = n.dataset.text;
    go.hidden = !n.dataset.url;
    if (n.dataset.url) { a.href = n.dataset.url; a.textContent = 'Project: ' + n.dataset.project; }
    place();
  }
  nodes.forEach(function (n) { n.addEventListener('click', function () { select(n); }); });
  window.addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  place();
})();
