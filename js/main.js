(function () {
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = a % b; a = b; b = t; }
    return a;
  }
  function egcd(a, b) {
    if (b === 0) return { g: a, x: 1, y: 0 };
    var q = Math.floor(a / b);
    var r = egcd(b, a % b);
    return { g: r.g, x: r.y, y: r.x - q * r.y };
  }
  function modinv(a, m) {
    var r = egcd(((a % m) + m) % m, m);
    if (r.g !== 1) return null;
    return ((r.x % m) + m) % m;
  }

  var form = document.getElementById('e-form');
  var input = document.getElementById('e-input');
  var out = document.getElementById('e-out');
  var Z = 300;

  function showE(e) {
    if (!out) return;
    if (!Number.isInteger(e) || e < 2) {
      out.className = 'out';
      out.textContent = 'Enter an integer e that is at least 2. In this classroom example, z = (31 − 1)(11 − 1) = 300.';
      return;
    }
    var g = gcd(e, Z);
    var even = e % 2 === 0;
    var d = modinv(e, Z);
    if (d === null) {
      out.className = 'out bad';
      out.innerHTML = 'e = ' + e + (even ? ' is even. ' : ' is odd, but ') +
        'gcd(' + e + ', 300) = ' + g + ' ≠ 1. No modular inverse exists, so a private exponent d cannot be formed.';
    } else {
      out.className = 'out good';
      out.innerHTML = 'e = ' + e + ' is odd, and gcd(' + e + ', 300) = 1. The inverse exists: d = ' + d +
        ' (because ' + e + ' × ' + d + ' ≡ 1 (mod 300)).' +
        (e === 7 ? ' This is the key pair used in question (3).' : '');
    }
  }

  if (form && input && out) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      showE(Number(input.value));
    });
    document.querySelectorAll('[data-e]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var e = Number(btn.getAttribute('data-e'));
        input.value = e;
        showE(e);
      });
    });
  }

  var steps = [
    'Start with the base 4 and square repeatedly, reducing modulo 341 each time.',
    '4¹ ≡ 4 (mod 341).',
    '4² ≡ 4 × 4 = 16 (mod 341).',
    '4⁴ ≡ 16 × 16 = 256 (mod 341).',
    'The exponent 7 is 111₂, so we need 4⁴ × 4² × 4¹.',
    '256 × 16 = 4096, and 4096 − 12 × 341 = 4096 − 4092 = 4.',
    '4 × 4 = 16. Therefore C = 4⁷ mod 341 = 16.'
  ];
  var stepI = 0;
  var stepEl = document.getElementById('sq-step');
  var stepNum = document.getElementById('sq-num');
  function renderStep() {
    if (!stepEl) return;
    stepEl.innerHTML = steps.map(function (s, i) {
      return '<div class="' + (i === stepI ? '' : 'dim') + '">' + (i + 1) + '. ' + s + '</div>';
    }).join('');
    if (stepNum) stepNum.textContent = 'Step ' + (stepI + 1) + ' of ' + steps.length;
  }
  var next = document.getElementById('sq-next');
  var prev = document.getElementById('sq-prev');
  var reset = document.getElementById('sq-reset');
  if (next && prev && reset) {
    next.addEventListener('click', function () { if (stepI < steps.length - 1) stepI += 1; renderStep(); });
    prev.addEventListener('click', function () { if (stepI > 0) stepI -= 1; renderStep(); });
    reset.addEventListener('click', function () { stepI = 0; renderStep(); });
    renderStep();
  }
})();
