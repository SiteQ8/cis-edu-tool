// Asks for the control behind a question, one question at a time. A wrong answer is told which question that control does answer.
(function () {
  'use strict';
  var box = document.getElementById('match');
  if (!box) return;
  var ar = document.documentElement.lang === 'ar';
  var t = box.dataset;
  var find = function (s) { return box.querySelector(s); };
  var all = {};
  Array.prototype.forEach.call(document.querySelectorAll('#asks li'), function (li) {
    all[li.dataset.n] = { q: li.querySelector('b').textContent, name: li.querySelector('.name').textContent, g: li.dataset.g.split(',').map(Number), or: li.dataset.or.split(',') };
  });
  var order = t.order.split(',');
  var big = find('.big'), picks = find('.picks'), says = find('.says'), next = find('.on button'), score = find('.score'), missed = find('.missed'), list = find('.missed ul');
  var at = 0, right = 0, asked = 0;

  function safeguards(n) {
    if (n === 1) return t.one;
    return n + ' ' + (n % 100 > 2 && n % 100 < 11 ? t.few : t.many);
  }

  function ask(move) {
    var n = order[at];
    var three = [n].concat(all[n].or);
    var turn = (Number(n) + at) % 3;                       // the right one changes its place, and is in the same place every time
    three = three.slice(turn).concat(three.slice(0, turn));
    big.textContent = all[n].q;
    says.textContent = '';
    next.hidden = true;
    picks.classList.remove('done');
    picks.textContent = '';
    three.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.n = m;
      b.textContent = all[m].name;
      picks.appendChild(b);
    });
    if (move) big.focus({ preventScroll: true });
  }
  function mark(b, cls, word) {
    var s = document.createElement('small');
    s.textContent = word;
    b.className = cls;
    b.appendChild(s);
  }

  picks.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || picks.classList.contains('done')) return;
    var n = order[at], c = all[n], hit = b.dataset.n === n;
    picks.classList.add('done');
    asked += 1;
    mark(picks.querySelector('[data-n="' + n + '"]'), 'right', t.right);
    if (hit) {
      right += 1;
      says.textContent = (c.g[0] > 1 ? t.yes : c.g[0] ? t.single : t.none).replace('{n}', safeguards(c.g[0] + c.g[1] + c.g[2])).replace('{k}', c.g[0]);
    } else {
      mark(b, 'wrong', t.wrong);
      var other = all[b.dataset.n];
      says.textContent = t.no.replace('{c}', other.name).replace('{q}', other.q);
      var li = document.createElement('li'), q = document.createElement('b'), name = document.createElement('span');
      q.textContent = c.q;
      name.textContent = n + '\u00a0 ' + c.name;
      li.appendChild(q);
      li.appendChild(name);
      list.appendChild(li);
      missed.hidden = false;
    }
    score.textContent = t.score.replace('{a}', right).replace('{b}', asked) + (asked === order.length ? (ar ? '، ' : '. ') + t.end : '');
    next.textContent = asked === order.length ? t.again : t.next;
    next.hidden = false;
  });

  next.addEventListener('click', function () {
    if (asked === order.length) { at = -1; right = 0; asked = 0; list.textContent = ''; missed.hidden = true; score.textContent = ''; }
    at += 1;
    ask(true);
  });

  big.tabIndex = -1;
  box.hidden = false;
  ask(false);
})();
