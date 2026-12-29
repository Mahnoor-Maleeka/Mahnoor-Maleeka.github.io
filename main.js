// Reveal sections as they scroll into view
(function () {
  var items = document.querySelectorAll('.reveal');
  if (location.search.indexOf('static=1') !== -1 || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();

// Top bar: border after scrolling, hide when scrolling down
(function () {
  var bar = document.getElementById('topbar');
  var last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    bar.classList.toggle('scrolled', y > 10);
    bar.classList.toggle('hide', y > last && y > 400);
    last = y;
  }, { passive: true });
})();

// Ticket card in the hero cycles through real problems I've fixed
(function () {
  var tickets = [
    {
      id: 'Forgotten Women · 01/05',
      problem: 'Gift Aid claims keep getting rejected because of missing postcodes.',
      fix: 'A check that flags bad addresses before the claim is built, and a screen to fix them in one place.',
      stack: 'Apex · LWC · HMRC XML'
    },
    {
      id: 'Forgotten Women · 02/05',
      problem: 'Nobody is sure which email and PDF each sponsor should get.',
      fix: 'Template rules stored as records. Admins edit them, the hub previews and sends in bulk.',
      stack: 'LWC · Batch Apex'
    },
    {
      id: 'Forgotten Women · 03/05',
      problem: 'Merging two contacts is quietly losing their donation history.',
      fix: 'Found the bug in the merge controller, fixed it and added tests so it stays fixed.',
      stack: 'Apex · Unit tests'
    },
    {
      id: 'Forgotten Women · 04/05',
      problem: 'Attendance and leave live on paper, so payroll takes days.',
      fix: 'A Salesforce Sites portal with PIN clock in, leave approvals and a payroll export.',
      stack: 'Salesforce Sites · Apex'
    },
    {
      id: 'S&P Global · 05/05',
      problem: 'Old Workflow Rules nobody wants to touch keep breaking data.',
      fix: 'Rebuilt them in Flow with proper validation, so they are readable and easy to change.',
      stack: 'Flow · Validation rules'
    }
  ];

  var card = document.getElementById('ticket');
  var dots = document.getElementById('ticket-dots');
  if (!card) return;
  var els = {
    id: document.getElementById('ticket-id'),
    problem: document.getElementById('ticket-problem'),
    fix: document.getElementById('ticket-fix'),
    stack: document.getElementById('ticket-stack')
  };
  var i = 0;
  var timer;

  tickets.forEach(function (_, n) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Show example ' + (n + 1));
    b.addEventListener('click', function () { show(n); restart(); });
    dots.appendChild(b);
  });

  function paint() {
    var t = tickets[i];
    els.id.textContent = t.id;
    els.problem.textContent = t.problem;
    els.fix.textContent = t.fix;
    els.stack.textContent = t.stack;
    Array.prototype.forEach.call(dots.children, function (d, n) {
      d.classList.toggle('on', n === i);
    });
  }

  function show(n) {
    card.classList.add('swap');
    setTimeout(function () {
      i = n;
      paint();
      card.classList.remove('swap');
    }, 300);
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { show((i + 1) % tickets.length); }, 5000);
  }

  paint();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) restart();
})();

// Problem picker
(function () {
  var picks = document.querySelectorAll('.pick');
  var answers = document.querySelectorAll('.answer');
  picks.forEach(function (p) {
    p.addEventListener('click', function () {
      var key = p.getAttribute('data-pick');
      picks.forEach(function (x) {
        var on = x === p;
        x.classList.toggle('active', on);
        x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      answers.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-answer') === key);
      });
    });
  });
})();
