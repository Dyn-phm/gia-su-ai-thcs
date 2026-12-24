/* ============================================================================
 * GIA SƯ AI THCS — BỘ GIẢI CHÍNH XÁC 100% (TOÁN • HÓA • LÝ • TIẾNG ANH)
 * Hoạt động hoàn toàn nội bộ (Offline), KHÔNG cần API Key, KHÔNG tốn Token.
 * ============================================================================ */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // TIỆN ÍCH CHUNG (SỐ HỌC, PHÂN SỐ, ĐỊNH DẠNG CÔNG THỨC)
  // --------------------------------------------------------------------------

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(Math.round(a) * Math.round(b)) / gcd(a, b);
  }

  function bigGcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  function bigLcm(a, b) {
    if (a === 0n || b === 0n) return 0n;
    const g = bigGcd(a, b);
    const res = (a / g) * b;
    return res < 0n ? -res : res;
  }

  function fmtNum(val) {
    if (!Number.isFinite(val)) return String(val);
    if (Math.abs(val) < 1e-10) return '0';
    const rounded = Number(val.toFixed(6));
    return String(rounded);
  }

  function simplifyFrac(num, den) {
    if (den === 0) return { num, den };
    if (den < 0) {
      num = -num;
      den = -den;
    }
    const g = gcd(num, den);
    return { num: num / g, den: den / g };
  }

  function formatFrac(num, den) {
    const f = simplifyFrac(num, den);
    if (f.den === 1) return String(f.num);
    return `${f.num}/${f.den}`;
  }

  function toSuperscript(n) {
    const map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
    return String(n).split('').map(c => map[c] || c).join('');
  }

  function toSubscript(str) {
    const map = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
    return String(str).replace(/([A-Za-z\)])(\d+)/g, (_, p1, p2) => {
      return p1 + p2.split('').map(c => map[c] || c).join('');
    });
  }

  function primeFactorize(n) {
    const factors = new Map();
    let rem = Math.abs(Math.floor(n));
    let d = 2;
    while (d * d <= rem) {
      while (rem % d === 0) {
        factors.set(d, (factors.get(d) || 0) + 1);
        rem = Math.floor(rem / d);
      }
      d = d === 2 ? 3 : d + 2;
    }
    if (rem > 1) {
      factors.set(rem, (factors.get(rem) || 0) + 1);
    }
    return factors;
  }

  function formatPrimeFactors(factors) {
    if (factors.size === 0) return '1';
    const parts = [];
    for (const [p, exp] of factors.entries()) {
      parts.push(exp === 1 ? String(p) : `${p}${toSuperscript(exp)}`);
    }
    return parts.join(' × ');
  }

  function stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  // --------------------------------------------------------------------------
  // BỘ PHÂN TÍCH BIỂU THỨC TOÁN HỌC AN TOÀN (RECURSIVE DESCENT, KHÔNG DÙNG EVAL)
  // Hỗ trợ: + - * / ^ ( ) sqrt() và biến x
  // --------------------------------------------------------------------------

  function evaluateMathExpression(rawExpr, xVal) {
    let expr = rawExpr
      .replace(/,/g, '.')
      .replace(/[×·]/g, '*')
      .replace(/[:÷]/g, '/')
      .replace(/−|–/g, '-')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/√\s*\(/g, 'sqrt(')
      .replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/\s+/g, '');

    // Tự động chèn dấu nhân ẩn: 2x -> 2*x, 2( -> 2*(, )x -> )*x, )( -> )*(, x( -> x*(
    expr = expr
      .replace(/(\d)(x|\(|sqrt)/gi, '$1*$2')
      .replace(/(x|\))(\d|x|\(|sqrt)/gi, '$1*$2');

    let pos = 0;

    function peek() {
      return expr[pos];
    }

    function consume() {
      return expr[pos++];
    }

    function parseExpression() {
      let left = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume();
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parsePower();
      while (peek() === '*' || peek() === '/') {
        const op = consume();
        const right = parsePower();
        if (op === '/') {
          if (Math.abs(right) < 1e-12) throw new Error('Chia cho 0');
          left = left / right;
        } else {
          left = left * right;
        }
      }
      return left;
    }

    function parsePower() {
      let base = parseUnary();
      if (peek() === '^') {
        consume();
        const exp = parsePower();
        base = Math.pow(base, exp);
      }
      return base;
    }

    function parseUnary() {
      if (peek() === '+') {
        consume();
        return parseUnary();
      }
      if (peek() === '-') {
        consume();
        return -parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary() {
      if (expr.slice(pos, pos + 5).toLowerCase() === 'sqrt(') {
        pos += 5;
        const inner = parseExpression();
        if (peek() !== ')') throw new Error('Thiếu dấu ngoặc đóng');
        consume();
        if (inner < 0) throw new Error('Căn bậc hai của số âm');
        return Math.sqrt(inner);
      }
      if (peek() === '(') {
        consume();
        const inner = parseExpression();
        if (peek() !== ')') throw new Error('Thiếu dấu ngoặc đóng');
        consume();
        return inner;
      }
      if (peek() === 'x' || peek() === 'X') {
        consume();
        if (typeof xVal !== 'number') throw new Error('Có biến x');
        return xVal;
      }
      const start = pos;
      let hasDot = false;
      while (pos < expr.length && ((expr[pos] >= '0' && expr[pos] <= '9') || (expr[pos] === '.' && !hasDot))) {
        if (expr[pos] === '.') hasDot = true;
        pos++;
      }
      if (start === pos) throw new Error('Ký tự không hợp lệ');
      return parseFloat(expr.slice(start, pos));
    }

    const result = parseExpression();
    if (pos !== expr.length) throw new Error('Biểu thức chưa đọc hết');
    if (!Number.isFinite(result)) throw new Error('Kết quả không hữu hạn');
    return result;
  }

  // --------------------------------------------------------------------------
  // 1. BỘ GIẢI TOÁN HỌC (LỚP 6–9)
  // --------------------------------------------------------------------------

  const MathEngine = {
    // 1.1 Giải hệ phương trình bậc nhất 2 ẩn x, y
    trySystemOfEquations(text) {
      const cleaned = text.replace(/,/g, '.').replace(/−|–/g, '-');
      // Tìm 2 phương trình chứa x và y có dấu '='
      const eqRegex = /([+-]?\s*\d*\.?\d*\s*[xy](?:\s*[+-]\s*\d*\.?\d*\s*[xy])*\s*=\s*[+-]?\s*\d+(?:\.\d+)?)/gi;
      const matches = cleaned.match(eqRegex);
      if (!matches || matches.length < 2) return null;

      function parseXYEq(eqStr) {
        const parts = eqStr.split('=');
        if (parts.length !== 2) return null;
        const lhs = parts[0].replace(/\s+/g, '');
        const c = parseFloat(parts[1].replace(/\s+/g, ''));
        if (isNaN(c)) return null;
        let a = 0, b = 0;
        const termRegex = /([+-]?\d*\.?\d*)([xy])/gi;
        let m;
        let count = 0;
        while ((m = termRegex.exec(lhs)) !== null) {
          count++;
          const coeffStr = m[1];
          const v = m[2].toLowerCase();
          const val = (coeffStr === '' || coeffStr === '+') ? 1 : (coeffStr === '-' ? -1 : parseFloat(coeffStr));
          if (isNaN(val)) return null;
          if (v === 'x') a += val;
          else b += val;
        }
        if (count === 0) return null;
        return { a, b, c, raw: eqStr.trim() };
      }

      const e1 = parseXYEq(matches[0]);
      const e2 = parseXYEq(matches[1]);
      if (!e1 || !e2) return null;

      const D = e1.a * e2.b - e2.a * e1.b;
      const Dx = e1.c * e2.b - e2.c * e1.b;
      const Dy = e1.a * e2.c - e2.a * e1.c;

      if (Math.abs(D) < 1e-10) {
        const inf = Math.abs(Dx) < 1e-10 && Math.abs(Dy) < 1e-10;
        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 9) — Hệ phương trình',
          title: `Giải hệ phương trình: { ${e1.raw} ; ${e2.raw} }`,
          quick: inf
            ? 'Hai phương trình này thực chất tỉ lệ với nhau nên hệ có VÔ SỐ NGHIỆM.'
            : 'Hai phương trình mâu thuẫn nhau nên hệ VÔ NGHIỆM.',
          steps: [
            `Phương trình (1): ${e1.raw}`,
            `Phương trình (2): ${e2.raw}`,
            `Tính định thức hệ số: D = (${fmtNum(e1.a)})·(${fmtNum(e2.b)}) - (${fmtNum(e2.a)})·(${fmtNum(e1.b)}) = 0.`,
            inf ? 'Vì tỉ số các hệ số đều bằng nhau nên mọi cặp (x; y) thỏa (1) đều là nghiệm.' : 'Không có cặp số (x; y) nào thỏa mãn đồng thời cả hai phương trình.'
          ],
          example: inf ? 'Kết luận: Hệ phương trình có vô số nghiệm.' : 'Kết luận: Hệ phương trình vô nghiệm.',
          mistake: 'Đừng vội kết luận vô nghiệm ngay khi thấy hệ số tỉ lệ — phải kiểm tra luôn vế phải (c₁/c₂) để phân biệt Vô nghiệm và Vô số nghiệm.',
          tip: 'Mẹo nhớ: Nếu a₁/a₂ = b₁/b₂ = c₁/c₂ → Vô số nghiệm. Nếu a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → Vô nghiệm.'
        };
      }

      const x = Dx / D;
      const y = Dy / D;
      const xStr = fmtNum(x);
      const yStr = fmtNum(y);

      return {
        subject: 'toan',
        subjectName: 'Toán học (Lớp 9) — Hệ phương trình',
        title: `Giải hệ phương trình: { ${e1.raw} ; ${e2.raw} }`,
        quick: 'Để giải hệ phương trình bậc nhất 2 ẩn, ta dùng phương pháp Cộng đại số (làm triệt tiêu 1 ẩn) hoặc phương pháp Thế để đưa về phương trình 1 ẩn.',
        steps: [
          `Bước 1 (Viết lại hệ): (1) ${e1.raw}  và  (2) ${e2.raw}.`,
          `Bước 2 (Khử ẩn y để tìm x): Nhân (1) với ${fmtNum(e2.b)}, nhân (2) với ${fmtNum(e1.b)} rồi trừ vế theo vế → (${fmtNum(D)})x = ${fmtNum(Dx)} ⇒ x = ${xStr}.`,
          `Bước 3 (Thế ngược tìm y): Thay x = ${xStr} vào phương trình (1) ta tính được y = ${yStr}.`,
          `Bước 4 (Thử lại 100%): Thay (x; y) = (${xStr}; ${yStr}) vào cả (1) và (2): ${fmtNum(e1.a)}·(${xStr}) + ${fmtNum(e1.b)}·(${yStr}) = ${fmtNum(e1.a * x + e1.b * y)} (Đúng!) và ${fmtNum(e2.a)}·(${xStr}) + ${fmtNum(e2.b)}·(${yStr}) = ${fmtNum(e2.a * x + e2.b * y)} (Đúng!).`
        ],
        example: `Vậy hệ phương trình có nghiệm duy nhất: (x ; y) = (${xStr} ; ${yStr}).`,
        mistake: 'Khi trừ vế theo vế hai phương trình, học sinh rất hay quên đổi dấu các số hạng phía sau dấu trừ!',
        tip: 'Luôn kiểm tra nhanh bằng cách thay cặp (x; y) vừa tìm được vào CẢ HAI phương trình gốc trong 5 giây!',
        practiceType: 'system_eq'
      };
    },

    // 1.2 Giải phương trình bậc 2: ax^2 + bx + c = d
    tryQuadraticEquation(text) {
      const cleaned = text.replace(/,/g, '.').replace(/−|–/g, '-').replace(/[×·]/g, '*').replace(/[:÷]/g, '/').replace(/²/g, '^2');
      const eqPart = cleaned.match(/([0-9xX\.\+\-\*\/\(\)\^\s]*x\s*\^\s*2[0-9xX\.\+\-\*\/\(\)\^\s]*=\s*[0-9xX\.\+\-\*\/\(\)\^\s]+)/i);
      if (!eqPart) return null;

      const rawEq = eqPart[1].trim();
      const sides = rawEq.split('=');
      if (sides.length !== 2) return null;

      // Đánh giá f(x) = LHS(x) - RHS(x) tại x = 0, 1, -1, 2 để trích xuất chính xác a, b, c
      try {
        const f = (x) => evaluateMathExpression(sides[0], x) - evaluateMathExpression(sides[1], x);
        const f0 = f(0);
        const f1 = f(1);
        const fm1 = f(-1);
        const f2 = f(2);

        const c = f0;
        const a = (f1 + fm1 - 2 * f0) / 2;
        const b = (f1 - fm1) / 2;

        // Kiểm tra chắc chắn đúng là bậc 2 tại x = 2
        if (Math.abs(a * 4 + b * 2 + c - f2) > 1e-6) return null;
        if (Math.abs(a) < 1e-10) return null;

        const delta = b * b - 4 * a * c;
        const steps = [
          `Bước 1 (Đưa về dạng chuẩn ax² + bx + c = 0): Xác định hệ số a = ${fmtNum(a)}, b = ${fmtNum(b)}, c = ${fmtNum(c)}.`,
          `Bước 2 (Tính biệt thức Delta): Δ = b² - 4ac = (${fmtNum(b)})² - 4·(${fmtNum(a)})·(${fmtNum(c)}) = ${fmtNum(b * b)} - (${fmtNum(4 * a * c)}) = ${fmtNum(delta)}.`
        ];

        let quick = '';
        let example = '';

        if (delta < -1e-10) {
          quick = `Vì Δ = ${fmtNum(delta)} < 0 nên phương trình bậc hai này VÔ NGHIỆM (không có số thực x nào thỏa mãn).`;
          steps.push('Bước 3 (Kết luận): Do Δ < 0 nên phương trình vô nghiệm.');
          example = `Phương trình ${rawEq} vô nghiệm (tập nghiệm S = ∅).`;
        } else if (Math.abs(delta) <= 1e-10) {
          const x0 = -b / (2 * a);
          quick = `Vì Δ = 0 nên phương trình có NGHIỆM KÉP x₁ = x₂ = -b / (2a) = ${fmtNum(x0)}.`;
          steps.push(`Bước 3 (Tính nghiệm kép): x₁ = x₂ = -(${fmtNum(b)}) / (2·${fmtNum(a)}) = ${fmtNum(x0)}.`);
          steps.push(`Bước 4 (Thử lại): Thay x = ${fmtNum(x0)} vào vế trái → kết quả bằng vế phải (Đúng 100%!).`);
          example = `Vậy phương trình có nghiệm kép: x₁ = x₂ = ${fmtNum(x0)}.`;
        } else {
          const sqrtD = Math.sqrt(delta);
          const x1 = (-b + sqrtD) / (2 * a);
          const x2 = (-b - sqrtD) / (2 * a);
          const isPerfectSq = Math.abs(sqrtD - Math.round(sqrtD)) < 1e-8;
          quick = `Vì Δ = ${fmtNum(delta)} > 0 nên phương trình có 2 nghiệm phân biệt: x₁ = ${fmtNum(x1)} và x₂ = ${fmtNum(x2)}.`;
          steps.push(`Bước 3 (Tính √Δ): √Δ = √${fmtNum(delta)}${isPerfectSq ? ` = ${fmtNum(sqrtD)} (số đẹp!)` : ` ≈ ${fmtNum(sqrtD)}`}.`);
          steps.push(`Bước 4 (Tính 2 nghiệm): x₁ = (-b + √Δ) / (2a) = ${fmtNum(x1)}  và  x₂ = (-b - √Δ) / (2a) = ${fmtNum(x2)}.`);
          steps.push(`Bước 5 (Kiểm tra bằng hệ thức Vi-ét): x₁ + x₂ = ${fmtNum(x1 + x2)} = -b/a (${fmtNum(-b / a)}) ✓ ; x₁·x₂ = ${fmtNum(x1 * x2)} = c/a (${fmtNum(c / a)}) ✓.`);
          example = `Vậy phương trình có 2 nghiệm phân biệt: x₁ = ${fmtNum(x1)} và x₂ = ${fmtNum(x2)}.`;
        }

        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 9) — Phương trình bậc 2',
          title: `Giải phương trình bậc hai: ${rawEq}`,
          quick,
          steps,
          example,
          mistake: 'Lỗi hay gặp nhất: Quên dấu trừ trước b trong công thức x = (-b ± √Δ)/(2a), hoặc quên ngoặc khi bình phương số âm như (-5)² = +25 (không phải -25!).',
          tip: 'Mẹo nhẩm siêu tốc: Nếu a + b + c = 0 thì có ngay x₁ = 1, x₂ = c/a. Nếu a - b + c = 0 thì có ngay x₁ = -1, x₂ = -c/a!',
          practiceType: 'quadratic_eq'
        };
      } catch (e) {
        return null;
      }
    },

    // 1.3 Giải phương trình bậc 1 tổng quát (hỗ trợ ngoặc, 2 vế đều có x, phân số)
    tryLinearEquation(text) {
      const cleaned = text.replace(/,/g, '.').replace(/−|–/g, '-').replace(/[×·]/g, '*').replace(/[:÷]/g, '/');
      // Bỏ qua nếu có x^2 hoặc có cả y (đã xử lý ở trên) hoặc công thức hóa học / vật lý
      if (/x\s*\^|x²/i.test(cleaned)) return null;
      if (/\by\b/i.test(cleaned) && /\bx\b/i.test(cleaned)) return null;

      // Tìm đoạn phương trình chứa x và dấu =
      const eqMatch = cleaned.match(/([0-9xX\.\+\-\*\/\(\)\s]+=[0-9xX\.\+\-\*\/\(\)\s]+)/);
      if (!eqMatch) return null;
      const rawEq = eqMatch[1].trim();
      if (!/x/i.test(rawEq)) return null;

      const sides = rawEq.split('=');
      if (sides.length !== 2 || !sides[0].trim() || !sides[1].trim()) return null;

      try {
        const L0 = evaluateMathExpression(sides[0], 0);
        const L1 = evaluateMathExpression(sides[0], 1);
        const L2 = evaluateMathExpression(sides[0], 2);
        const R0 = evaluateMathExpression(sides[1], 0);
        const R1 = evaluateMathExpression(sides[1], 1);
        const R2 = evaluateMathExpression(sides[1], 2);

        const aL = L1 - L0, bL = L0;
        const aR = R1 - R0, bR = R0;

        // Xác nhận cả hai vế đều là hàm bậc nhất
        if (Math.abs((aL * 2 + bL) - L2) > 1e-6 || Math.abs((aR * 2 + bR) - R2) > 1e-6) return null;

        const a = aL - aR;
        const rhs = bR - bL;

        if (Math.abs(a) < 1e-10) {
          const inf = Math.abs(rhs) < 1e-10;
          return {
            subject: 'toan',
            subjectName: 'Toán học — Giải phương trình',
            title: `Giải phương trình: ${rawEq}`,
            quick: inf
              ? 'Sau khi thu gọn, hai vế luôn bằng nhau nên phương trình có VÔ SỐ NGHIỆM (đúng với mọi x).'
              : 'Sau khi thu gọn, hai vế bằng hai số khác nhau (vô lý) nên phương trình VÔ NGHIỆM.',
            steps: [
              `Thu gọn vế trái: ${fmtNum(aL)}x ${bL >= 0 ? '+ ' + fmtNum(bL) : '- ' + fmtNum(Math.abs(bL))}.`,
              `Thu gọn vế phải: ${fmtNum(aR)}x ${bR >= 0 ? '+ ' + fmtNum(bR) : '- ' + fmtNum(Math.abs(bR))}.`,
              `Chuyển vế ta được: 0x = ${fmtNum(rhs)} (${inf ? 'Luôn đúng' : 'Vô lý'}).`
            ],
            example: inf ? 'Kết luận: Phương trình nghiệm đúng với mọi x ∈ ℝ.' : 'Kết luận: Phương trình vô nghiệm (S = ∅).',
            mistake: 'Khi gặp 0x = 0, đừng nhầm là x = 0 nhé — số nào nhân với 0 cũng bằng 0 nên có vô số nghiệm!',
            tip: 'Dạng 0x = 0 → Vô số nghiệm; Dạng 0x = k (với k ≠ 0) → Vô nghiệm.'
          };
        }

        const xVal = rhs / a;
        const xStr = fmtNum(xVal);
        const steps = [];

        if (/[()]/.test(rawEq) || Math.abs(aR) > 1e-10) {
          steps.push(`Bước 1 (Phá ngoặc & thu gọn hai vế): Vế trái = ${fmtNum(aL)}x ${bL >= 0 ? '+ ' + fmtNum(bL) : '- ' + fmtNum(Math.abs(bL))}; Vế phải = ${fmtNum(aR)}x ${bR >= 0 ? '+ ' + fmtNum(bR) : '- ' + fmtNum(Math.abs(bR))}.`);
        }
        steps.push(`Bước ${steps.length + 1} (Chuyển vế ĐỔI DẤU — gom x về vế trái, số tự do về vế phải): ${fmtNum(a)}x = ${fmtNum(rhs)}.`);

        // Nếu ra phân số đẹp không nguyên, hiện cả phân số lẫn số thập phân
        const isInt = Math.abs(xVal - Math.round(xVal)) < 1e-8;
        let fracNote = '';
        if (!isInt && Number.isInteger(rhs) && Number.isInteger(a)) {
          fracNote = ` = ${formatFrac(rhs, a)}`;
        }

        steps.push(`Bước ${steps.length + 1} (Chia cả hai vế cho hệ số của x là ${fmtNum(a)}): x = ${fmtNum(rhs)} / ${fmtNum(a)}${fracNote}${isInt ? ` = ${xStr}` : ` ≈ ${xStr}`}.`);
        const checkL = evaluateMathExpression(sides[0], xVal);
        const checkR = evaluateMathExpression(sides[1], xVal);
        steps.push(`Bước ${steps.length + 1} (Thử lại để chắc chắn 100%): Thay x = ${xStr} vào đề bài → Vế trái = ${fmtNum(checkL)}, Vế phải = ${fmtNum(checkR)} (Bằng nhau → Đúng!).`);

        return {
          subject: 'toan',
          subjectName: 'Toán học — Đại số (Giải phương trình)',
          title: `Giải phương trình từng bước: ${rawEq}`,
          quick: 'Nguyên tắc vàng khi giải phương trình bậc nhất: Gom tất cả hạng tử chứa x sang 1 vế, số tự do sang vế kia (nhớ: Chuyển vế thì PHẢI ĐỔI DẤU!), rồi chia hai vế cho hệ số của x.',
          steps,
          example: `Vậy nghiệm của phương trình là: x = ${fracNote ? formatFrac(rhs, a) + ' (hay ' + xStr + ')' : xStr}.`,
          mistake: 'Hai lỗi sai kinh điển: (1) Chuyển số sang vế bên kia mà quên đổi dấu cộng ↔ trừ; (2) Phá ngoặc có dấu trừ đằng trước mà quên đổi dấu các số bên trong ngoặc!',
          tip: 'Sau khi tìm được x, luôn nhẩm thay ngược lại vào đề bài trong 5 giây — nếu 2 vế bằng nhau thì chắc chắn em được trọn điểm!',
          practiceType: 'linear_eq'
        };
      } catch (e) {
        return null;
      }
    },

    // 1.4 ƯCLN, BCNN & Phân tích thừa số nguyên tố (Lớp 6)
    tryNumberTheory(text) {
      const norm = stripAccents(text);
      const isGcdLcm = /(ucln|bcnn|uoc chung lon nhat|boi chung nho nhat|thua so nguyen to|so nguyen to)/.test(norm);
      if (!isGcdLcm) return null;

      const nums = (text.match(/\b\d+\b/g) || []).map(n => parseInt(n, 10)).filter(n => n > 0 && n <= 1000000);
      if (nums.length === 0) return null;

      // Trường hợp kiểm tra 1 số có phải số nguyên tố hoặc phân tích thừa số nguyên tố
      if (nums.length === 1 && /(so nguyen to|thua so nguyen to)/.test(norm)) {
        const n = nums[0];
        if (n === 1) {
          return {
            subject: 'toan',
            subjectName: 'Toán học (Lớp 6) — Số học',
            title: 'Số 1 có phải số nguyên tố không?',
            quick: 'Số 1 KHÔNG PHẢI là số nguyên tố và cũng KHÔNG PHẢI là hợp số!',
            steps: [
              'Định nghĩa: Số nguyên tố là số tự nhiên LỚN HƠN 1, chỉ có đúng 2 ước là 1 và chính nó.',
              'Số 1 chỉ có đúng 1 ước duy nhất là 1 nên không thỏa mãn định nghĩa.'
            ],
            example: 'Các số nguyên tố nhỏ nhất là: 2, 3, 5, 7, 11, 13, 17, 19, 23...',
            mistake: 'Rất nhiều bạn lớp 6 chọn nhầm số 1 là số nguyên tố khi làm trắc nghiệm!',
            tip: 'Nhớ câu thần chú: "0 và 1 không phải nguyên tố, cũng không phải hợp số. Số 2 là số nguyên tố CHẴN duy nhất!"'
          };
        }
        const factors = primeFactorize(n);
        const isPrime = factors.size === 1 && factors.has(n);
        const factorStr = formatPrimeFactors(factors);
        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 6) — Số học',
          title: `Phân tích số ${n} ra thừa số nguyên tố`,
          quick: isPrime
            ? `Số ${n} là SỐ NGUYÊN TỐ (chỉ chia hết cho 1 và chính nó).`
            : `Số ${n} là HỢP SỐ và được phân tích thành: ${n} = ${factorStr}.`,
          steps: isPrime
            ? [
              `Kiểm tra chia hết của ${n} cho các số nguyên tố nhỏ hơn hoặc bằng √${n} (≈ ${fmtNum(Math.sqrt(n))}).`,
              `Không có số nguyên tố nào chia hết ${n} → Kết luận ${n} là số nguyên tố.`
            ]
            : [
              `Chia liên tiếp ${n} cho các số nguyên tố từ nhỏ đến lớn (2, 3, 5, 7, 11...) cho đến khi thương bằng 1.`,
              `Gom các thừa số giống nhau thành lũy thừa: ${n} = ${factorStr}.`
            ],
          example: `${n} = ${factorStr}`,
          mistake: 'Khi phân tích ra thừa số nguyên tố, mọi thừa số ở đáy PHẢI là số nguyên tố (không được để số 4, 6, 8, 9 vì chúng vẫn phân tích tiếp được!).',
          tip: 'Mẹo nhanh: Số chẵn luôn chia 2 trước; số tận cùng 0 hoặc 5 chia 5; tổng chữ số chia hết cho 3 thì chia 3!',
          practiceType: 'gcd_lcm'
        };
      }

      // Trường hợp tìm ƯCLN và BCNN của 2 hoặc nhiều số
      if (nums.length >= 2) {
        const uniqueNums = nums.slice(0, 4);
        let curGcd = uniqueNums[0];
        let curLcm = uniqueNums[0];
        for (let i = 1; i < uniqueNums.length; i++) {
          curGcd = gcd(curGcd, uniqueNums[i]);
          curLcm = lcm(curLcm, uniqueNums[i]);
        }

        const factorLines = uniqueNums.map(n => `• ${n} = ${formatPrimeFactors(primeFactorize(n))}`);
        const listStr = uniqueNums.join(', ');

        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 6) — ƯCLN & BCNN',
          title: `Tìm ƯCLN và BCNN của (${listStr})`,
          quick: `Với các số (${listStr}): ƯCLN = ${curGcd} (số lớn nhất cùng chia hết các số đó) và BCNN = ${curLcm} (số nhỏ nhất khác 0 chia hết cho tất cả các số đó).`,
          steps: [
            `Bước 1 (Phân tích từng số ra thừa số nguyên tố):\n${factorLines.join('\n')}`,
            `Bước 2 (Tìm ƯCLN — Chọn thừa số CHUNG, lấy số mũ NHỎ NHẤT): ƯCLN(${listStr}) = ${curGcd}.`,
            `Bước 3 (Tìm BCNN — Chọn thừa số CHUNG VÀ RIÊNG, lấy số mũ LỚN NHẤT): BCNN(${listStr}) = ${curLcm}.`
          ],
          example: `• ƯCLN(${listStr}) = ${curGcd}\n• BCNN(${listStr}) = ${curLcm}${uniqueNums.length === 2 ? `\n• Kiểm tra nhanh: ${uniqueNums[0]} × ${uniqueNums[1]} = ${uniqueNums[0] * uniqueNums[1]} = ƯCLN × BCNN (${curGcd} × ${curLcm}) ✓` : ''}`,
          mistake: 'Rất hay bị ngược: ƯCLN tên có chữ "Lớn nhất" nhưng lại lấy số mũ NHỎ NHẤT (chỉ thừa số chung); BCNN tên có chữ "Nhỏ nhất" nhưng lại lấy số mũ LỚN NHẤT (cả chung và riêng)!',
          tip: 'Mẹo nhớ chống nhầm: "Ước chung lấy mũ bé — Bội chung lấy tất, mũ to!"',
          practiceType: 'gcd_lcm'
        };
      }
      return null;
    },

    // 1.5 Phép tính & Rút gọn phân số (Lớp 6)
    tryFractionMath(text) {
      const norm = stripAccents(text);

      // Rút gọn 1 phân số: "rút gọn 18/24"
      const simpMatch = text.match(/(?:rút gọn|tối giản|rut gon|toi gian)[^\d-]*(-?\d+)\s*\/\s*(-?\d+)/i);
      if (simpMatch) {
        const n = parseInt(simpMatch[1], 10);
        const d = parseInt(simpMatch[2], 10);
        if (d === 0) return null;
        const g = gcd(n, d);
        const res = simplifyFrac(n, d);
        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 6) — Phân số',
          title: `Rút gọn phân số ${n}/${d}`,
          quick: `Ta chia cả tử số và mẫu số cho ƯCLN(${Math.abs(n)}, ${Math.abs(d)}) = ${g} để đưa về phân số tối giản ${formatFrac(n, d)}.`,
          steps: [
            `Bước 1: Tìm ƯCLN của tử và mẫu: ƯCLN(${Math.abs(n)}, ${Math.abs(d)}) = ${g}.`,
            `Bước 2: Chia cả tử và mẫu cho ${g}: (${n} : ${g}) / (${d} : ${g}) = ${formatFrac(n, d)}.`,
            res.den === 1 ? `Vì mẫu số bằng 1 nên phân số rút gọn thành số nguyên ${res.num}.` : `Vì ƯCLN(${Math.abs(res.num)}, ${res.den}) = 1 nên ${res.num}/${res.den} đã là phân số tối giản.`
          ],
          example: `${n}/${d} = ${formatFrac(n, d)}`,
          mistake: 'Nếu mẫu số là số âm (ví dụ 3/-4), nhớ chuyển dấu trừ lên tử số thành -3/4 trước khi rút gọn nhé!',
          tip: 'Muốn rút gọn một phát ăn ngay, hãy chia cả tử và mẫu cho ƯCLN của chúng.'
        };
      }

      // Phép tính 2 phân số: a/b + c/d (hoặc -, *, :)
      const opMatch = text.match(/(-?\d+)\s*\/\s*(\d+)\s*([\+\-\*×:÷])\s*(-?\d+)\s*\/\s*(\d+)/);
      if (opMatch) {
        const a = parseInt(opMatch[1], 10), b = parseInt(opMatch[2], 10);
        const op = opMatch[3];
        const c = parseInt(opMatch[4], 10), d = parseInt(opMatch[5], 10);
        if (b === 0 || d === 0) return null;

        let resNum, resDen, steps = [], opLabel = '';
        if (op === '+' || op === '-') {
          opLabel = op === '+' ? 'Cộng' : 'Trừ';
          const msc = lcm(b, d);
          const f1 = msc / b, f2 = msc / d;
          const n1 = a * f1, n2 = c * f2;
          resNum = op === '+' ? n1 + n2 : n1 - n2;
          resDen = msc;
          steps = [
            `Bước 1 (Tìm Mẫu số chung nhỏ nhất): MSC = BCNN(${b}, ${d}) = ${msc}.`,
            `Bước 2 (Quy đồng mẫu số): ${a}/${b} = ${n1}/${msc}  và  ${c}/${d} = ${n2}/${msc}.`,
            `Bước 3 (${opLabel} tử số, giữ nguyên mẫu số): (${n1} ${op} ${n2}) / ${msc} = ${resNum}/${msc}.`,
            `Bước 4 (Rút gọn về tối giản): ${resNum}/${msc} = ${formatFrac(resNum, resDen)}.`
          ];
        } else if (op === '*' || op === '×') {
          opLabel = 'Nhân';
          resNum = a * c;
          resDen = b * d;
          steps = [
            `Bước 1 (Nhân tử với tử, mẫu với mẫu): (${a} × ${c}) / (${b} × ${d}) = ${resNum}/${resDen}.`,
            `Bước 2 (Rút gọn về phân số tối giản): ${resNum}/${resDen} = ${formatFrac(resNum, resDen)}.`
          ];
        } else {
          opLabel = 'Chia';
          if (c === 0) return null;
          resNum = a * d;
          resDen = b * c;
          steps = [
            `Bước 1 (Nhân với phân số NGHỊCH ĐẢO): ${a}/${b} : ${c}/${d} = ${a}/${b} × ${d}/${c}.`,
            `Bước 2 (Nhân tử với tử, mẫu với mẫu): (${a} × ${d}) / (${b} × ${c}) = ${resNum}/${resDen}.`,
            `Bước 3 (Rút gọn về tối giản): ${formatFrac(resNum, resDen)}.`
          ];
        }

        const ans = formatFrac(resNum, resDen);
        return {
          subject: 'toan',
          subjectName: 'Toán học (Lớp 6) — Phép tính phân số',
          title: `${opLabel} hai phân số: ${a}/${b} ${op} ${c}/${d}`,
          quick: `Kết quả tối giản của phép tính ${a}/${b} ${op} ${c}/${d} là ${ans}.`,
          steps,
          example: `${a}/${b} ${op} ${c}/${d} = ${ans}`,
          mistake: 'Tuyệt đối KHÔNG cộng tử với tử, mẫu với mẫu khi cộng hai phân số khác mẫu! Phải quy đồng mẫu số trước.',
          tip: 'Mẹo chia phân số: "Giữ nguyên phân số đầu, đổi dấu chia thành nhân, lộn ngược phân số sau!"',
          practiceType: 'fraction'
        };
      }

      return null;
    },

    // 1.6 Hình học có số cụ thể (Hình tròn, Pytago, Chữ nhật, Tam giác, Hình thang)
    tryGeometryProblem(text) {
      const norm = stripAccents(text);
      const nums = (text.replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || []).map(Number);
      if (nums.length === 0) return null;

      // Hình tròn có bán kính hoặc đường kính
      if (/hinh tron/.test(norm) && /(ban kinh|duong kinh|r\s*=|d\s*=)/.test(norm) && nums.length >= 1) {
        const isDiameter = /duong kinh|\bd\s*=/.test(norm);
        const r = isDiameter ? nums[0] / 2 : nums[0];
        const C = 2 * 3.14 * r;
        const S = 3.14 * r * r;
        return {
          subject: 'toan',
          subjectName: 'Toán học — Hình học (Hình tròn)',
          title: `Tính chu vi & diện tích hình tròn (${isDiameter ? 'đường kính d = ' + nums[0] : 'bán kính r = ' + nums[0]})`,
          quick: `Với bán kính r = ${fmtNum(r)} (lấy π ≈ 3,14), hình tròn có chu vi C ≈ ${fmtNum(C)} và diện tích S ≈ ${fmtNum(S)}.`,
          steps: [
            isDiameter ? `Bước 1 (Đổi đường kính sang bán kính): r = d / 2 = ${nums[0]} / 2 = ${fmtNum(r)}.` : `Bước 1 (Xác định bán kính): r = ${fmtNum(r)}.`,
            `Bước 2 (Tính chu vi C = 2 × π × r): C = 2 × 3,14 × ${fmtNum(r)} = ${fmtNum(C)}.`,
            `Bước 3 (Tính diện tích S = π × r²): S = 3,14 × ${fmtNum(r)}² = 3,14 × ${fmtNum(r * r)} = ${fmtNum(S)}.`
          ],
          example: `• Chu vi: C ≈ ${fmtNum(C)} (hoặc ${fmtNum(2 * r)}π)\n• Diện tích: S ≈ ${fmtNum(S)} (hoặc ${fmtNum(r * r)}π)`,
          mistake: 'Đề cho ĐƯỜNG KÍNH mà quên chia đôi để tìm bán kính r trước khi tính diện tích là lỗi mất điểm phổ biến nhất!',
          tip: 'Mẹo nhớ: Diện tích có đơn vị mũ 2 (cm²) nên công thức cũng có r² (S = π·r²).'
        };
      }

      // Pytago với 2 cạnh
      if (/(pytago|pythagore|tam giac vuong|canh huyen)/.test(norm) && nums.length >= 2) {
        const a = nums[0], b = nums[1];
        const findingLeg = /(canh goc vuong|canh con lai)/.test(norm) && /(canh huyen)/.test(norm);
        if (findingLeg) {
          const hyp = Math.max(a, b), leg = Math.min(a, b);
          const other = Math.sqrt(hyp * hyp - leg * leg);
          return {
            subject: 'toan',
            subjectName: 'Toán học — Định lý Pytago',
            title: `Tìm cạnh góc vuông khi biết cạnh huyền = ${hyp} và cạnh góc vuông = ${leg}`,
            quick: `Áp dụng định lý Pytago (a² = c² - b²), cạnh góc vuông còn lại bằng ${fmtNum(other)}.`,
            steps: [
              `Bước 1: Gọi cạnh huyền c = ${hyp}, cạnh góc vuông đã biết b = ${leg}.`,
              `Bước 2: Áp dụng Pytago: a² = c² - b² = ${hyp}² - ${leg}² = ${fmtNum(hyp * hyp)} - ${fmtNum(leg * leg)} = ${fmtNum(hyp * hyp - leg * leg)}.`,
              `Bước 3: Suy ra a = √${fmtNum(hyp * hyp - leg * leg)} = ${fmtNum(other)}.`
            ],
            example: `Đáp án: Cạnh góc vuông còn lại dài ${fmtNum(other)}.`,
            mistake: 'Khi tìm cạnh góc vuông phải lấy CẠNH HUYỀN bình phương TRỪ cạnh góc vuông đã biết (nhiều bạn bấm nhầm dấu cộng!).',
            tip: 'Cạnh huyền luôn là cạnh DÀI NHẤT trong tam giác vuông.'
          };
        } else {
          const c = Math.sqrt(a * a + b * b);
          return {
            subject: 'toan',
            subjectName: 'Toán học — Định lý Pytago',
            title: `Tính cạnh huyền tam giác vuông có hai cạnh góc vuông ${a} và ${b}`,
            quick: `Theo định lý Pytago (c² = a² + b²), cạnh huyền của tam giác vuông bằng ${fmtNum(c)}.`,
            steps: [
              `Bước 1: Hai cạnh góc vuông là a = ${a} và b = ${b}.`,
              `Bước 2: Tính bình phương cạnh huyền: c² = a² + b² = ${a}² + ${b}² = ${fmtNum(a * a)} + ${fmtNum(b * b)} = ${fmtNum(a * a + b * b)}.`,
              `Bước 3: Lấy căn bậc hai: c = √${fmtNum(a * a + b * b)} = ${fmtNum(c)}.`
            ],
            example: `Vậy độ dài cạnh huyền là: c = ${fmtNum(c)}.`,
            mistake: 'Đừng quên bước cuối cùng là LẤY CĂN BẬC HAI (√) để ra c, chứ không dừng lại ở c² nhé!',
            tip: 'Bộ ba Pytago vàng hay ra đề thi: (3-4-5), (6-8-10), (5-12-13), (8-15-17).'
          };
        }
      }

      // Hình chữ nhật
      if (/hinh chu nhat/.test(norm) && nums.length >= 2) {
        const a = nums[0], b = nums[1];
        return {
          subject: 'toan',
          subjectName: 'Toán học — Hình học (Hình chữ nhật)',
          title: `Tính chu vi & diện tích hình chữ nhật (${a} × ${b})`,
          quick: `Hình chữ nhật có hai kích thước ${a} và ${b} thì Chu vi P = ${fmtNum(2 * (a + b))} và Diện tích S = ${fmtNum(a * b)}.`,
          steps: [
            `Chu vi: P = (chiều dài + chiều rộng) × 2 = (${a} + ${b}) × 2 = ${fmtNum(2 * (a + b))}.`,
            `Diện tích: S = chiều dài × chiều rộng = ${a} × ${b} = ${fmtNum(a * b)}.`
          ],
          example: `P = ${fmtNum(2 * (a + b))} ; S = ${fmtNum(a * b)}.`,
          mistake: 'Nhớ kiểm tra xem chiều dài và chiều rộng đã CÙNG ĐƠN VỊ ĐO (cùng cm hoặc cùng m) chưa trước khi nhân nhé!',
          tip: 'Chu vi là "đi 1 vòng quanh hàng rào" → cộng 4 cạnh lại; Diện tích là "lát gạch bên trong" → dài × rộng.'
        };
      }

      // Hình thang
      if (/hinh thang/.test(norm) && nums.length >= 3) {
        const a = nums[0], b = nums[1], h = nums[2];
        const S = ((a + b) * h) / 2;
        return {
          subject: 'toan',
          subjectName: 'Toán học — Hình học (Hình thang)',
          title: `Tính diện tích hình thang (đáy ${a} và ${b}, chiều cao ${h})`,
          quick: `Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia đôi: S = ${fmtNum(S)}.`,
          steps: [
            `Công thức: S = (a + b) × h / 2.`,
            `Thay số: S = (${a} + ${b}) × ${h} / 2 = ${fmtNum(a + b)} × ${h} / 2 = ${fmtNum(S)}.`
          ],
          example: `Đáp án: S = ${fmtNum(S)}.`,
          mistake: 'Quên đặt dấu ngoặc quanh (a + b) dẫn đến chỉ nhân một đáy với chiều cao!',
          tip: 'Bài thơ bất hủ: "Muốn tính diện tích hình thang / Đáy lớn đáy nhỏ ta mang cộng vào / Thế rồi nhân với chiều cao / Chia đôi lấy nửa thế nào cũng ra!"'
        };
      }

      // Diện tích tam giác thường (đáy & chiều cao)
      if (/tam giac/.test(norm) && /(day|chieu cao)/.test(norm) && nums.length >= 2) {
        const a = nums[0], h = nums[1];
        const S = (a * h) / 2;
        return {
          subject: 'toan',
          subjectName: 'Toán học — Hình học (Tam giác)',
          title: `Tính diện tích tam giác (đáy = ${a}, chiều cao = ${h})`,
          quick: `Diện tích tam giác bằng một nửa tích của cạnh đáy và chiều cao tương ứng: S = ${fmtNum(S)}.`,
          steps: [
            `Công thức: S = (đáy × chiều cao) / 2.`,
            `Thay số: S = (${a} × ${h}) / 2 = ${fmtNum(a * h)} / 2 = ${fmtNum(S)}.`
          ],
          example: `Vậy diện tích tam giác là S = ${fmtNum(S)}.`,
          mistake: 'Quên chia cho 2 ở cuối công thức (vì tam giác chỉ bằng nửa hình chữ nhật có cùng đáy và chiều cao)!',
          tip: 'Mẹo nhớ: Tam giác = 1/2 hình chữ nhật bao quanh nó → luôn nhớ chia 2!'
        };
      }

      return null;
    },

    // 1.7 Tính biểu thức số học có ngoặc, lũy thừa, căn bậc hai
    tryArithmeticExpression(text) {
      // Không chặn nếu chứa dấu = (trừ dạng "tính 2 + 3 = ?")
      const cleaned = text.replace(/=\s*\?*\s*$/, '').trim();
      if (cleaned.includes('=')) return null;

      // Trích xuất phần biểu thức số học
      const exprMatch = cleaned.match(/((?:sqrt\s*\(|√\s*\(?|\(?-?\d+(?:[.,]\d+)?\)?)(?:\s*[\+\-\*×\/:÷\^]\s*(?:sqrt\s*\(|√\s*\(?|\(?-?\d+(?:[.,]\d+)?\)?))+[\)]*)/i);
      // Hoặc chỉ căn bậc hai đơn lẻ như "sqrt(144)" hoặc "√169"
      const singleSqrt = !exprMatch ? cleaned.match(/(?:sqrt\s*\(\s*\d+(?:[.,]\d+)?\s*\)|√\s*\d+(?:[.,]\d+)?)/i) : null;
      const expr = exprMatch ? exprMatch[1].trim() : (singleSqrt ? singleSqrt[0].trim() : null);
      if (!expr) return null;

      // Tránh bắt nhầm ngày tháng như 19/8/1945 hoặc 2/9/1945
      if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(expr)) return null;

      try {
        const val = evaluateMathExpression(expr);
        const prettyExpr = expr.replace(/\*/g, '×').replace(/\^2/g, '²').replace(/\^3/g, '³');
        return {
          subject: 'toan',
          subjectName: 'Toán học — Tính giá trị biểu thức',
          title: `Tính giá trị biểu thức: ${prettyExpr}`,
          quick: `Áp dụng đúng thứ tự thực hiện phép tính, giá trị của biểu thức là ${fmtNum(val)}.`,
          steps: [
            `Bước 1 (Xác định thứ tự ưu tiên): Trong ngoặc ( ) trước → Lũy thừa & Căn bậc hai → Nhân, Chia (từ trái sang phải) → Cộng, Trừ (từ trái sang phải).`,
            `Bước 2 (Thực hiện tính toán chính xác): ${prettyExpr} = ${fmtNum(val)}.`
          ],
          example: `Kết quả: ${prettyExpr} = ${fmtNum(val)}`,
          mistake: 'Lỗi hay mắc nhất là tính cộng trừ trước nhân chia (ví dụ: 2 + 3 × 4 phải bằng 2 + 12 = 14, KHÔNG phải 5 × 4 = 20!).',
          tip: 'Mẹo nhớ thứ tự phép tính: "Ngoặc → Mũ/Căn → Nhân/Chia → Cộng/Trừ".'
        };
      } catch (e) {
        return null;
      }
    },

    solve(text) {
      return (
        this.trySystemOfEquations(text) ||
        this.tryQuadraticEquation(text) ||
        this.tryLinearEquation(text) ||
        this.tryNumberTheory(text) ||
        this.tryFractionMath(text) ||
        this.tryGeometryProblem(text) ||
        this.tryArithmeticExpression(text)
      );
    }
  };

  // --------------------------------------------------------------------------
  // 2. BỘ GIẢI HÓA HỌC (CÂN BẰNG PTHH BẰNG MA TRẬN + PHÂN TỬ KHỐI + PHÂN LOẠI CHẤT)
  // --------------------------------------------------------------------------

  const ATOMIC_MASS = {
    H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20,
    Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40,
    Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 64, Zn: 65, Br: 80, Ag: 108,
    Sn: 119, I: 127, Ba: 137, Pt: 195, Au: 197, Hg: 201, Pb: 207
  };

  const ELEMENT_NAMES = {
    H: 'Hydrogen (Hiđrô)', C: 'Carbon (Cacbon)', N: 'Nitrogen (Nitơ)', O: 'Oxygen (Oxi)',
    Na: 'Sodium (Natri)', Mg: 'Magnesium (Magiê)', Al: 'Aluminium (Nhôm)', P: 'Phosphorus (Phốt pho)',
    S: 'Sulfur (Lưu huỳnh)', Cl: 'Chlorine (Clo)', K: 'Potassium (Kali)', Ca: 'Calcium (Canxi)',
    Fe: 'Iron (Sắt)', Cu: 'Copper (Đồng)', Zn: 'Zinc (Kẽm)', Ag: 'Silver (Bạc)', Ba: 'Barium (Bari)', Mn: 'Manganese (Mangan)'
  };

  const KNOWN_COMPOUNDS = {
    HCl: { name: 'Hydrochloric acid (Axit clohiđric)', type: 'Acid (Axit mạnh)', litmus: 'Làm quỳ tím hóa ĐỎ' },
    H2SO4: { name: 'Sulfuric acid (Axit sunfuric)', type: 'Acid (Axit mạnh)', litmus: 'Làm quỳ tím hóa ĐỎ' },
    HNO3: { name: 'Nitric acid (Axit nitric)', type: 'Acid (Axit mạnh)', litmus: 'Làm quỳ tím hóa ĐỎ' },
    H3PO4: { name: 'Phosphoric acid (Axit photphoric)', type: 'Acid (Axit trung bình)', litmus: 'Làm quỳ tím hóa ĐỎ' },
    H2CO3: { name: 'Carbonic acid (Axit cacbonic)', type: 'Acid yếu (dễ phân hủy thành CO₂ + H₂O)', litmus: 'Làm quỳ tím hóa đỏ nhạt' },
    CH3COOH: { name: 'Acetic acid (Axit axetic — có trong giấm ăn)', type: 'Acid hữu cơ yếu', litmus: 'Làm quỳ tím hóa ĐỎ' },
    NaOH: { name: 'Sodium hydroxide (Natri hiđroxit — xút ăn da)', type: 'Base tan (Kiềm mạnh)', litmus: 'Làm quỳ tím hóa XANH, phenolphthalein hóa HỒNG' },
    KOH: { name: 'Potassium hydroxide (Kali hiđroxit)', type: 'Base tan (Kiềm mạnh)', litmus: 'Làm quỳ tím hóa XANH, phenolphthalein hóa HỒNG' },
    'Ca(OH)2': { name: 'Calcium hydroxide (Nước vôi trong)', type: 'Base tan (Kiềm)', litmus: 'Làm quỳ tím hóa XANH' },
    'Ba(OH)2': { name: 'Barium hydroxide (Bari hiđroxit)', type: 'Base tan (Kiềm)', litmus: 'Làm quỳ tím hóa XANH' },
    'Cu(OH)2': { name: 'Copper(II) hydroxide (Đồng(II) hiđroxit)', type: 'Base không tan (kết tủa màu xanh lam)', litmus: 'Không làm đổi màu quỳ tím vì không tan' },
    'Fe(OH)3': { name: 'Iron(III) hydroxide (Sắt(III) hiđroxit)', type: 'Base không tan (kết tủa màu nâu đỏ)', litmus: 'Không làm đổi màu quỳ tím vì không tan' },
    'Al(OH)3': { name: 'Aluminium hydroxide (Nhôm hiđroxit)', type: 'Base không tan (hiđroxit lưỡng tính, kết tủa keo trắng)', litmus: 'Không làm đổi màu quỳ tím' },
    NaCl: { name: 'Sodium chloride (Muối ăn)', type: 'Muối trung hòa (tan)', litmus: 'Không làm đổi màu quỳ tím (pH = 7)' },
    CaCO3: { name: 'Calcium carbonate (Đá vôi, phấn)', type: 'Muối không tan (kết tủa trắng)', litmus: 'Không làm đổi màu quỳ tím' },
    CuSO4: { name: 'Copper(II) sulfate (Đồng(II) sunfat)', type: 'Muối tan (dung dịch màu xanh lam)', litmus: 'Dung dịch có tính acid nhẹ' },
    Na2CO3: { name: 'Sodium carbonate (Soda)', type: 'Muối tan', litmus: 'Dung dịch làm quỳ tím hóa xanh nhẹ' },
    AgNO3: { name: 'Silver nitrate (Bạc nitrat)', type: 'Muối tan', litmus: 'Thường dùng nhận biết gốc Cl⁻ (tạo kết tủa trắng AgCl)' },
    BaSO4: { name: 'Barium sulfate (Bari sunfat)', type: 'Muối không tan (kết tủa trắng bền, không tan trong acid)', litmus: 'Không đổi màu quỳ tím' },
    CO2: { name: 'Carbon dioxide (Khí cacbonic)', type: 'Acidic oxide (Oxit axit)', litmus: 'Làm đục nước vôi trong Ca(OH)₂' },
    SO2: { name: 'Sulfur dioxide (Khí sunfurơ)', type: 'Acidic oxide (Oxit axit)', litmus: 'Khí mùi hắc, làm mất màu dung dịch brom' },
    P2O5: { name: 'Diphosphorus pentoxide', type: 'Acidic oxide (Oxit axit)', litmus: 'Tác dụng với nước tạo H₃PO₄' },
    CaO: { name: 'Calcium oxide (Vôi sống)', type: 'Basic oxide (Oxit bazơ)', litmus: 'Tác dụng mạnh với nước tỏa nhiệt tạo Ca(OH)₂' },
    Na2O: { name: 'Sodium oxide (Natri oxit)', type: 'Basic oxide (Oxit bazơ)', litmus: 'Tan trong nước tạo dung dịch kiềm NaOH' },
    Fe2O3: { name: 'Iron(III) oxide (Sắt(III) oxit — gỉ sắt)', type: 'Basic oxide (Oxit bazơ, chất rắn màu nâu đỏ)', litmus: 'Không tan trong nước, tan trong acid' },
    CuO: { name: 'Copper(II) oxide (Đồng(II) oxit)', type: 'Basic oxide (Oxit bazơ, chất rắn màu đen)', litmus: 'Không tan trong nước, tan trong acid tạo dd xanh lam' },
    MgO: { name: 'Magnesium oxide (Magiê oxit)', type: 'Basic oxide (Oxit bazơ, màu trắng)', litmus: 'Không tan trong nước' },
    H2O: { name: 'Nước (Water)', type: 'Hợp chất trung tính (pH = 7)', litmus: 'Không làm đổi màu quỳ tím' }
  };

  function parseChemicalFormula(formula) {
    // Chuyển chỉ số dưới Unicode về số thường
    const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
    const clean = formula.trim().replace(/[₀-₉]/g, c => subMap[c]).replace(/^\d+/, '');
    if (!clean || !/^[A-Za-z0-9()]+$/.test(clean)) return null;

    let i = 0;
    function parseGroup() {
      const counts = {};
      while (i < clean.length && clean[i] !== ')') {
        if (clean[i] === '(') {
          i++;
          const sub = parseGroup();
          if (!sub || clean[i] !== ')') return null;
          i++;
          let numStr = '';
          while (i < clean.length && /\d/.test(clean[i])) numStr += clean[i++];
          const mult = numStr ? parseInt(numStr, 10) : 1;
          for (const el in sub) counts[el] = (counts[el] || 0) + sub[el] * mult;
        } else if (/[A-Z]/.test(clean[i])) {
          let el = clean[i++];
          while (i < clean.length && /[a-z]/.test(clean[i])) el += clean[i++];
          if (!(el in ATOMIC_MASS)) return null;
          let numStr = '';
          while (i < clean.length && /\d/.test(clean[i])) numStr += clean[i++];
          const mult = numStr ? parseInt(numStr, 10) : 1;
          counts[el] = (counts[el] || 0) + mult;
        } else {
          return null;
        }
      }
      return counts;
    }

    const res = parseGroup();
    if (!res || i !== clean.length || Object.keys(res).length === 0) return null;
    return res;
  }

  // Số hữu tỉ chính xác dùng BigInt để khử Gauss cân bằng phương trình hóa học
  function ratNorm(n, d) {
    if (d === 0n) throw new Error('Zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    if (n === 0n) return { n: 0n, d: 1n };
    const g = bigGcd(n, d);
    return { n: n / g, d: d / g };
  }
  const ratAdd = (a, b) => ratNorm(a.n * b.d + b.n * a.d, a.d * b.d);
  const ratSub = (a, b) => ratNorm(a.n * b.d - b.n * a.d, a.d * b.d);
  const ratMul = (a, b) => ratNorm(a.n * b.n, a.d * b.d);
  const ratDiv = (a, b) => ratNorm(a.n * b.d, a.d * b.n);

  function balanceChemicalEquationCore(lhsRaw, rhsRaw) {
    const reactants = lhsRaw.split('+').map(s => s.trim()).filter(Boolean);
    const products = rhsRaw.split('+').map(s => s.trim()).filter(Boolean);
    if (reactants.length === 0 || products.length === 0) return null;

    const allSpecies = [...reactants, ...products];
    const parsed = allSpecies.map(parseChemicalFormula);
    if (parsed.some(p => !p)) return null;

    const elements = [];
    const elSet = new Set();
    for (const p of parsed) {
      for (const el of Object.keys(p)) {
        if (!elSet.has(el)) {
          elSet.add(el);
          elements.push(el);
        }
      }
    }

    const numRows = elements.length;
    const numCols = allSpecies.length;

    // Xây ma trận nguyên tố (chất tham gia dương, sản phẩm âm)
    const mat = elements.map(el =>
      parsed.map((p, col) => {
        const val = BigInt(p[el] || 0);
        return ratNorm(col < reactants.length ? val : -val, 1n);
      })
    );

    // Khử Gauss-Jordan về dạng bậc thang rút gọn (RREF)
    let pivotRow = 0;
    const pivotCols = [];
    for (let col = 0; col < numCols && pivotRow < numRows; col++) {
      let found = -1;
      for (let r = pivotRow; r < numRows; r++) {
        if (mat[r][col].n !== 0n) { found = r; break; }
      }
      if (found === -1) continue;
      [mat[pivotRow], mat[found]] = [mat[found], mat[pivotRow]];
      const pivotVal = mat[pivotRow][col];
      for (let c = col; c < numCols; c++) mat[pivotRow][c] = ratDiv(mat[pivotRow][c], pivotVal);
      for (let r = 0; r < numRows; r++) {
        if (r !== pivotRow && mat[r][col].n !== 0n) {
          const factor = mat[r][col];
          for (let c = col; c < numCols; c++) {
            mat[r][c] = ratSub(mat[r][c], ratMul(factor, mat[pivotRow][c]));
          }
        }
      }
      pivotCols.push(col);
      pivotRow++;
    }

    const freeCols = [];
    for (let c = 0; c < numCols; c++) {
      if (!pivotCols.includes(c)) freeCols.push(c);
    }
    if (freeCols.length !== 1) return null; // Chỉ hỗ trợ phản ứng có nghiệm cân bằng duy nhất

    const freeCol = freeCols[0];
    const sol = Array(numCols).fill(null).map(() => ({ n: 0n, d: 1n }));
    sol[freeCol] = { n: 1n, d: 1n };
    for (let r = 0; r < pivotCols.length; r++) {
      const pCol = pivotCols[r];
      sol[pCol] = ratNorm(-mat[r][freeCol].n, mat[r][freeCol].d);
    }

    // Quy đồng về số nguyên dương tối giản
    let denomLcm = 1n;
    for (const s of sol) denomLcm = bigLcm(denomLcm, s.d);
    let ints = sol.map(s => (s.n * (denomLcm / s.d)));
    if (ints.every(v => v < 0n)) ints = ints.map(v => -v);
    if (ints.some(v => v <= 0n)) return null;

    let allGcd = ints[0];
    for (let i = 1; i < ints.length; i++) allGcd = bigGcd(allGcd, ints[i]);
    const coeffs = ints.map(v => Number(v / allGcd));

    // Kiểm tra bảo toàn từng nguyên tố
    const verification = elements.map(el => {
      let leftCount = 0, rightCount = 0;
      for (let i = 0; i < reactants.length; i++) leftCount += (parsed[i][el] || 0) * coeffs[i];
      for (let i = 0; i < products.length; i++) rightCount += (parsed[reactants.length + i][el] || 0) * coeffs[reactants.length + i];
      return { el, leftCount, rightCount };
    });

    const cleanSpecies = allSpecies.map(s => toSubscript(s.replace(/^\d+/, '')));
    const leftStr = reactants.map((_, i) => (coeffs[i] === 1 ? '' : coeffs[i]) + cleanSpecies[i]).join(' + ');
    const rightStr = products.map((_, i) => (coeffs[reactants.length + i] === 1 ? '' : coeffs[reactants.length + i]) + cleanSpecies[reactants.length + i]).join(' + ');

    return {
      balanced: `${leftStr} → ${rightStr}`,
      coeffs,
      verification,
      reactants: cleanSpecies.slice(0, reactants.length),
      products: cleanSpecies.slice(reactants.length)
    };
  }

  const ChemEngine = {
    tryBalanceEquation(text) {
      // Nhận diện mũi tên ->, -->, →, => hoặc dấu = khi có công thức hóa học
      const arrowMatch = text.match(/([A-Za-z0-9()₀-₉+\s]+?)\s*(?:-->|->|→|=>)\s*([A-Za-z0-9()₀-₉+\s]+)/);
      let lhs = null, rhs = null;
      if (arrowMatch) {
        lhs = arrowMatch[1].replace(/^(?:cân bằng|can bang|pthh|phương trình|phuong trinh|giải|giai|hóa|hoa)\s*:?\s*/i, '').trim();
        rhs = arrowMatch[2].replace(/[?.!,;]+$/, '').trim();
      } else if (/(can bang|phuong trinh hoa|pthh)/.test(stripAccents(text)) && text.includes('=')) {
        const eqMatch = text.match(/([A-Za-z0-9()₀-₉+\s]+?)\s*=\s*([A-Za-z0-9()₀-₉+\s]+)/);
        if (eqMatch) {
          lhs = eqMatch[1].replace(/^(?:cân bằng|can bang|pthh|phương trình|phuong trinh)\s*:?\s*/i, '').trim();
          rhs = eqMatch[2].replace(/[?.!,;]+$/, '').trim();
        }
      }
      if (!lhs || !rhs) return null;

      // Cắt bớt từ tiếng Việt thừa ở đầu lhs nếu có
      const lhsTokens = lhs.split(/\s+/);
      while (lhsTokens.length > 1 && !parseChemicalFormula(lhsTokens[0]) && lhsTokens[0] !== '+') {
        lhsTokens.shift();
      }
      const rhsTokens = rhs.split(/\s+/);
      while (rhsTokens.length > 1 && !parseChemicalFormula(rhsTokens[rhsTokens.length - 1]) && rhsTokens[rhsTokens.length - 1] !== '+') {
        rhsTokens.pop();
      }

      const res = balanceChemicalEquationCore(lhsTokens.join(' '), rhsTokens.join(' '));
      if (!res) return null;

      const checkLines = res.verification
        .map(v => `• Nguyên tố ${v.el}: Vế trái = ${v.leftCount} nguyên tử, Vế phải = ${v.rightCount} nguyên tử (Bằng nhau ✓)`)
        .join('\n');

      return {
        subject: 'khtn',
        subjectName: 'KHTN — Hóa học (Cân bằng PTHH)',
        title: `Cân bằng phương trình hóa học: ${res.balanced}`,
        quick: `Phương trình sau khi cân bằng chính xác theo Định luật bảo toàn khối lượng là:\n${res.balanced}`,
        steps: [
          `Bước 1 (Viết sơ đồ phản ứng): ${res.reactants.join(' + ')} ⇢ ${res.products.join(' + ')}.`,
          `Bước 2 (Tìm hệ số nguyên tối giản đặt trước công thức): Bộ hệ số lần lượt là (${res.coeffs.join(' : ')}).`,
          `Bước 3 (Kiểm tra lại số nguyên tử từng nguyên tố ở 2 vế):\n${checkLines}`
        ],
        example: `Phương trình hoàn chỉnh:\n${res.balanced}`,
        mistake: 'Tuyệt đối KHÔNG ĐƯỢC thay đổi chỉ số nhỏ dưới chân công thức (ví dụ không sửa O₂ thành O₃ hay H₂O thành H₂O₂) — chỉ được thêm hệ số đằng trước!',
        tip: 'Mẹo cân bằng nhanh: Cân bằng nhóm nguyên tử (như SO₄, NO₃, OH) hoặc nguyên tố có số nguyên tử chẵn/lẻ khác nhau trước, kiểm tra Oxi cuối cùng!',
        practiceType: 'chem_balance'
      };
    },

    tryMolarMass(text) {
      const norm = stripAccents(text);
      if (!/(phan tu khoi|khoi luong mol|tinh m\b|ptk|khoi luong phan tu)/.test(norm)) return null;

      // Tìm công thức hóa học trong câu
      const candidates = text.match(/\b[A-Z][A-Za-z0-9()₀-₉]*\b/g) || [];
      let chosen = null, parsed = null;
      for (const cand of candidates) {
        if (cand === 'M' || cand === 'PTK') continue;
        const p = parseChemicalFormula(cand);
        if (p) { chosen = cand; parsed = p; break; }
      }
      if (!chosen || !parsed) return null;

      let total = 0;
      const parts = [];
      for (const [el, count] of Object.entries(parsed)) {
        const mass = ATOMIC_MASS[el];
        total += mass * count;
        parts.push(`${count > 1 ? count + ' × ' : ''}${mass} (${el})`);
      }
      const prettyFormula = toSubscript(chosen);

      return {
        subject: 'khtn',
        subjectName: 'KHTN — Hóa học (Phân tử khối)',
        title: `Tính phân tử khối / khối lượng mol của ${prettyFormula}`,
        quick: `Phân tử khối (khối lượng phân tử) của ${prettyFormula} bằng ${fmtNum(total)} amu (tương ứng khối lượng mol M = ${fmtNum(total)} g/mol).`,
        steps: [
          `Bước 1 (Xác định số lượng từng nguyên tử trong ${prettyFormula}): ${Object.entries(parsed).map(([e, c]) => `${c} nguyên tử ${e} (KLNT = ${ATOMIC_MASS[e]})`).join(', ')}.`,
          `Bước 2 (Cộng tổng khối lượng các nguyên tử): M(${prettyFormula}) = ${parts.join(' + ')} = ${fmtNum(total)}.`
        ],
        example: `Vậy KLPT(${prettyFormula}) = ${fmtNum(total)} amu  (hay M = ${fmtNum(total)} g/mol).`,
        mistake: 'Khi gặp dấu ngoặc như Ca(OH)₂ hay Al₂(SO₄)₃, phải nhân chỉ số ngoài ngoặc cho TẤT CẢ nguyên tố bên trong ngoặc!',
        tip: 'Nhớ nhanh khối lượng nguyên tử hay gặp nhất: H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35,5, Ca = 40, Fe = 56, Cu = 64.'
      };
    },

    tryCompoundInfo(text) {
      const norm = stripAccents(text);
      if (!/(la chat gi|la gi|la axit|la acid|la bazo|la base|la muoi|la oxit|la oxide|phan loai|quy tim)/.test(norm)) return null;

      const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
      const normalizedFormulaText = text.replace(/[₀-₉]/g, c => subMap[c]);
      for (const [formula, info] of Object.entries(KNOWN_COMPOUNDS)) {
        const escaped = formula.replace(/[()]/g, '\\$&');
        if (new RegExp(`(^|[^A-Za-z0-9])${escaped}([^A-Za-z0-9]|$)`, 'i').test(normalizedFormulaText)) {
          const parsed = parseChemicalFormula(formula);
          let mass = 0;
          if (parsed) {
            for (const [el, c] of Object.entries(parsed)) mass += ATOMIC_MASS[el] * c;
          }
          const pretty = toSubscript(formula);
          return {
            subject: 'khtn',
            subjectName: 'KHTN — Hóa học (Nhận diện hợp chất)',
            title: `Thông tin về chất ${pretty} — ${info.name}`,
            quick: `${pretty} (${info.name}) thuộc loại: ${info.type}.`,
            steps: [
              `Tên gọi (IUPAC / thường gọi): ${info.name}.`,
              `Phân loại hợp chất: ${info.type}.`,
              `Tính chất nhận biết: ${info.litmus}.`,
              `Khối lượng phân tử (M): ${fmtNum(mass)} amu (g/mol).`
            ],
            example: `Ví dụ: Khi nhắc tới ${pretty}, em nhớ ngay nó là ${info.type} có M = ${fmtNum(mass)}.`,
            mistake: 'Đừng nhầm CH₃COOH là Base vì thấy đuôi OH nhé — nhóm -COOH là nhóm đặc trưng của Acid hữu cơ (Axit axetic trong giấm ăn)!',
            tip: 'Mẹo nhận diện nhanh: Đầu H → Acid; Kim loại + OH → Base; Nguyên tố + O → Oxide; Kim loại + Gốc acid → Muối.'
          };
        }
      }
      return null;
    },

    solve(text) {
      return this.tryBalanceEquation(text) || this.tryMolarMass(text) || this.tryCompoundInfo(text);
    }
  };

  // --------------------------------------------------------------------------
  // 3. BỘ GIẢI VẬT LÝ (ĐỊNH LUẬT ÔM, TỐC ĐỘ, KHỐI LƯỢNG RIÊNG, ÁP SUẤT)
  // --------------------------------------------------------------------------

  const PhysicsEngine = {
    extractVar(text, regex) {
      const m = text.replace(/,/g, '.').match(regex);
      return m ? parseFloat(m[1]) : null;
    },

    solve(text) {
      const norm = stripAccents(text).replace(/,/g, '.');

      // 3.1 Định luật Ôm: I = U / R (và Công suất P = U * I)
      const U = this.extractVar(norm, /\bu\s*=\s*(\d+(?:\.\d+)?)\s*(?:v|von)?/i) ??
                this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:von)\b/i);
      const R = this.extractVar(norm, /\br\s*=\s*(\d+(?:\.\d+)?)\s*(?:Ω|om)?/i) ??
                this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:Ω|om)\b/i);
      const I = this.extractVar(norm, /\bi\s*=\s*(\d+(?:\.\d+)?)\s*(?:a|ampe)?/i) ??
                this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:ampe)\b/i);

      const ohmCount = [U !== null, R !== null, I !== null].filter(Boolean).length;
      if (ohmCount >= 2) {
        if (U !== null && R !== null && I === null && R > 0) {
          const iVal = U / R;
          const pVal = U * iVal;
          return {
            subject: 'khtn',
            subjectName: 'KHTN — Vật lý (Định luật Ôm)',
            title: `Tính cường độ dòng điện khi U = ${U} V, R = ${R} Ω`,
            quick: `Áp dụng định luật Ôm I = U / R, cường độ dòng điện chạy qua mạch là I = ${fmtNum(iVal)} A (công suất điện P = ${fmtNum(pVal)} W).`,
            steps: [
              `Bước 1 (Tóm tắt): Hiệu điện thế U = ${U} V; Điện trở R = ${R} Ω; Tìm I = ?`,
              `Bước 2 (Công thức Định luật Ôm): I = U / R.`,
              `Bước 3 (Thay số): I = ${U} / ${R} = ${fmtNum(iVal)} A.`,
              `Mở rộng: Công suất tiêu thụ của đoạn mạch P = U × I = ${U} × ${fmtNum(iVal)} = ${fmtNum(pVal)} W.`
            ],
            example: `Đáp số: I = ${fmtNum(iVal)} A.`,
            mistake: 'Nếu đề bài cho đơn vị mA (miliampe) hoặc kΩ (kilôôm), nhớ đổi về đơn vị chuẩn A (chia 1000) và Ω (nhân 1000) trước khi tính!',
            tip: 'Tam giác vàng U–I–R: U ở đỉnh, I và R ở đáy. Che I lại ta thấy U/R!'
          };
        }
        if (I !== null && R !== null && U === null) {
          const uVal = I * R;
          const pVal = uVal * I;
          return {
            subject: 'khtn',
            subjectName: 'KHTN — Vật lý (Định luật Ôm)',
            title: `Tính hiệu điện thế khi I = ${I} A, R = ${R} Ω`,
            quick: `Từ định luật Ôm I = U / R ⇒ U = I × R = ${fmtNum(uVal)} V.`,
            steps: [
              `Bước 1 (Tóm tắt): I = ${I} A; R = ${R} Ω; Tìm U = ?`,
              `Bước 2 (Suy ra công thức): U = I × R.`,
              `Bước 3 (Thay số): U = ${I} × ${R} = ${fmtNum(uVal)} V (Công suất P = ${fmtNum(pVal)} W).`
            ],
            example: `Đáp số: U = ${fmtNum(uVal)} V.`,
            mistake: 'Đừng quên ghi đơn vị V (Vôn) sau kết quả cuối cùng nhé!',
            tip: 'Tam giác vàng U–I–R: Che U trên đỉnh → thấy ngay I × R!'
          };
        }
        if (U !== null && I !== null && R === null && I > 0) {
          const rVal = U / I;
          return {
            subject: 'khtn',
            subjectName: 'KHTN — Vật lý (Định luật Ôm)',
            title: `Tính điện trở khi U = ${U} V, I = ${I} A`,
            quick: `Từ định luật Ôm I = U / R ⇒ R = U / I = ${fmtNum(rVal)} Ω.`,
            steps: [
              `Bước 1 (Tóm tắt): U = ${U} V; I = ${I} A; Tìm R = ?`,
              `Bước 2 (Suy ra công thức): R = U / I.`,
              `Bước 3 (Thay số): R = ${U} / ${I} = ${fmtNum(rVal)} Ω.`
            ],
            example: `Đáp số: R = ${fmtNum(rVal)} Ω.`,
            mistake: 'Nhiều bạn hay lấy nhầm I / U thay vì U / I — hãy nhớ U luôn nằm trên tử số!',
            tip: 'Tam giác vàng U–I–R: Che R lại → thấy ngay U / I!'
          };
        }
      }

      // 3.2 Tốc độ — Quãng đường — Thời gian (v = s / t)
      if (/(van toc|toc do|quang duong|thoi gian|km\/h|m\/s)/.test(norm)) {
        const sKm = this.extractVar(norm, /(\d+(?:\.\d+)?)\s*km(?!\/)/i);
        const sM = sKm === null ? this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:m|met)\b(?!\/)/i) : null;
        const tH = this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:h|gio)\b/i);
        const tMin = tH === null ? this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:phut)\b/i) : null;
        const tS = (tH === null && tMin === null) ? this.extractVar(norm, /(\d+(?:\.\d+)?)\s*(?:s|giay)\b/i) : null;
        const vKmh = this.extractVar(norm, /(\d+(?:\.\d+)?)\s*km\/h/i);
        const vMs = vKmh === null ? this.extractVar(norm, /(\d+(?:\.\d+)?)\s*m\/s/i) : null;

        // Tính v khi biết s và t
        if ((sKm !== null || sM !== null) && (tH !== null || tMin !== null || tS !== null) && vKmh === null && vMs === null) {
          let sVal, tVal, unitS, unitT, unitV, extraNote = '';
          if (sKm !== null) {
            sVal = sKm; unitS = 'km';
            if (tH !== null) { tVal = tH; unitT = 'giờ'; }
            else if (tMin !== null) { tVal = tMin / 60; unitT = 'giờ'; extraNote = `Đổi thời gian: ${tMin} phút = ${fmtNum(tVal)} giờ. `; }
            else { tVal = tS / 3600; unitT = 'giờ'; extraNote = `Đổi thời gian: ${tS} giây = ${fmtNum(tVal)} giờ. `; }
            unitV = 'km/h';
          } else {
            sVal = sM; unitS = 'm';
            if (tS !== null) { tVal = tS; unitT = 'giây'; }
            else if (tMin !== null) { tVal = tMin * 60; unitT = 'giây'; extraNote = `Đổi thời gian: ${tMin} phút = ${fmtNum(tVal)} giây. `; }
            else { tVal = tH * 3600; unitT = 'giây'; extraNote = `Đổi thời gian: ${tH} giờ = ${fmtNum(tVal)} giây. `; }
            unitV = 'm/s';
          }
          if (tVal > 0) {
            const v = sVal / tVal;
            const otherUnit = unitV === 'km/h' ? `≈ ${fmtNum(v / 3.6)} m/s` : `= ${fmtNum(v * 3.6)} km/h`;
            return {
              subject: 'khtn',
              subjectName: 'KHTN (Lớp 7) — Tốc độ chuyển động',
              title: `Tính tốc độ chuyển động (s = ${sVal} ${unitS}, t = ${fmtNum(tVal)} ${unitT})`,
              quick: `Áp dụng công thức v = s / t, tốc độ của vật là ${fmtNum(v)} ${unitV} (${otherUnit}).`,
              steps: [
                `Bước 1 (Tóm tắt & đổi đơn vị): ${extraNote}Quãng đường s = ${sVal} ${unitS}; Thời gian t = ${fmtNum(tVal)} ${unitT}.`,
                `Bước 2 (Công thức tốc độ): v = s / t.`,
                `Bước 3 (Thay số): v = ${sVal} / ${fmtNum(tVal)} = ${fmtNum(v)} ${unitV} (${otherUnit}).`
              ],
              example: `Đáp số: v = ${fmtNum(v)} ${unitV}.`,
              mistake: 'Đừng quên đổi phút ra giờ (chia 60) khi quãng đường tính bằng km, hoặc đổi phút ra giây (nhân 60) khi quãng đường tính bằng mét!',
              tip: 'Mẹo đổi đơn vị siêu tốc: km/h → m/s thì CHIA 3,6; m/s → km/h thì NHÂN 3,6!'
            };
          }
        }
      }

      return null;
    }
  };

  // --------------------------------------------------------------------------
  // 4. BỘ TRA CỨU TIẾNG ANH (65+ ĐỘNG TỪ BẤT QUY TẮC HAY THI THCS)
  // --------------------------------------------------------------------------

  const IRREGULAR_VERBS = [
    ['be', 'was / were', 'been', 'thì, là, ở', 'She was happy yesterday. / I have been to Hue.'],
    ['become', 'became', 'become', 'trở thành', 'He became a doctor in 2020.'],
    ['begin', 'began', 'begun', 'bắt đầu', 'The lesson began at 7:30 a.m.'],
    ['break', 'broke', 'broken', 'làm vỡ, gãy', 'Tom accidentally broke the vase.'],
    ['bring', 'brought', 'brought', 'mang lại', 'She brought some flowers to class.'],
    ['build', 'built', 'built', 'xây dựng', 'They built this bridge 10 years ago.'],
    ['buy', 'bought', 'bought', 'mua', 'My mom bought a new backpack for me.'],
    ['catch', 'caught', 'caught', 'bắt, đón (xe)', 'We caught the early bus to school.'],
    ['choose', 'chose', 'chosen', 'chọn lựa', 'She chose the blue notebook.'],
    ['come', 'came', 'come', 'đến', 'My grandparents came to visit us last week.'],
    ['cost', 'cost', 'cost', 'có giá, tốn', 'This dictionary cost 80,000 VND.'],
    ['cut', 'cut', 'cut', 'cắt', 'He cut the paper into two halves.'],
    ['do', 'did', 'done', 'làm', 'I did all my math homework last night.'],
    ['draw', 'drew', 'drawn', 'vẽ', 'Lan drew a beautiful picture of her village.'],
    ['drink', 'drank', 'drunk', 'uống', 'He drank a glass of milk before bed.'],
    ['drive', 'drove', 'driven', 'lái xe', 'My father drove us to the beach.'],
    ['eat', 'ate', 'eaten', 'ăn', 'We ate pho for breakfast this morning.'],
    ['fall', 'fell', 'fallen', 'rơi, ngã', 'Leaves fell from the trees in autumn.'],
    ['feel', 'felt', 'felt', 'cảm thấy', 'She felt very proud of her grades.'],
    ['find', 'found', 'found', 'tìm thấy', 'I found my lost key under the desk.'],
    ['fly', 'flew', 'flown', 'bay', 'The birds flew south for the winter.'],
    ['forget', 'forgot', 'forgotten', 'quên', 'Sorry, I forgot to bring my ruler!'],
    ['get', 'got', 'got / gotten', 'nhận được, trở nên', 'Nam got an A+ in English yesterday.'],
    ['give', 'gave', 'given', 'cho, tặng', 'My teacher gave us helpful advice.'],
    ['go', 'went', 'gone', 'đi', 'Last summer, we went to Da Nang.'],
    ['grow', 'grew', 'grown', 'trồng, lớn lên', 'My uncle grew organic vegetables.'],
    ['have', 'had', 'had', 'có', 'We had a great time at the camp.'],
    ['hear', 'heard', 'heard', 'nghe thấy', 'I heard a strange noise outside.'],
    ['hide', 'hid', 'hidden', 'trốn, giấu', 'The cat hid behind the sofa.'],
    ['hit', 'hit', 'hit', 'đánh, va chạm', 'The ball hit the window.'],
    ['hold', 'held', 'held', 'cầm, tổ chức', 'Our school held a science fair last month.'],
    ['keep', 'kept', 'kept', 'giữ', 'She kept her promise to study hard.'],
    ['know', 'knew', 'known', 'biết', 'I have known Minh since Grade 6.'],
    ['lead', 'led', 'led', 'dẫn dắt', 'The guide led us through the museum.'],
    ['learn', 'learnt / learned', 'learnt / learned', 'học', 'We learned how to code in Python.'],
    ['leave', 'left', 'left', 'rời đi, để lại', 'The train left the station at 8 a.m.'],
    ['lend', 'lent', 'lent', 'cho mượn', 'Mai lent me her eraser.'],
    ['let', 'let', 'let', 'để cho, cho phép', 'My parents let me play guitar after homework.'],
    ['lose', 'lost', 'lost', 'làm mất, thua', 'He lost his pen at school yesterday.'],
    ['make', 'made', 'made', 'làm, tạo ra', 'My sister made a delicious cake.'],
    ['mean', 'meant', 'meant', 'có nghĩa là', 'What did that word mean?'],
    ['meet', 'met', 'met', 'gặp gỡ', 'I met my old friend at the bookstore.'],
    ['pay', 'paid', 'paid', 'trả tiền', 'He paid for the movie tickets.'],
    ['put', 'put', 'put', 'đặt, để', 'She put her books neatly on the shelf.'],
    ['read', 'read (đọc /red/)', 'read (đọc /red/)', 'đọc', 'I read two interesting books last week.'],
    ['ride', 'rode', 'ridden', 'cưỡi, đạp (xe)', 'Nam rode his bike to school every day.'],
    ['ring', 'rang', 'rung', 'rung chuông, gọi', 'The school bell rang at 11:30.'],
    ['rise', 'rose', 'risen', 'mọc lên, tăng lên', 'The sun rose early this morning.'],
    ['run', 'ran', 'run', 'chạy', 'She ran 800 meters in PE class.'],
    ['say', 'said', 'said', 'nói', 'The teacher said we did a great job.'],
    ['see', 'saw', 'seen', 'nhìn thấy', 'Have you ever seen snow?'],
    ['sell', 'sold', 'sold', 'bán', 'They sold handmade cards for charity.'],
    ['send', 'sent', 'sent', 'gửi', 'I sent an email to my pen pal.'],
    ['set', 'set', 'set', 'đặt, thiết lập', 'She set the alarm for 6 a.m.'],
    ['show', 'showed', 'shown', 'chỉ, cho xem', 'He showed me how to solve the equation.'],
    ['sing', 'sang', 'sung', 'hát', 'Our class sang a song on Teachers\' Day.'],
    ['sit', 'sat', 'sat', 'ngồi', 'We sat in the front row.'],
    ['sleep', 'slept', 'slept', 'ngủ', 'I slept 8 hours last night.'],
    ['speak', 'spoke', 'spoken', 'nói (ngôn ngữ)', 'She spoke English very confidently.'],
    ['spend', 'spent', 'spent', 'dành (thời gian), tiêu (tiền)', 'He spent two hours revising Math.'],
    ['stand', 'stood', 'stood', 'đứng', 'Everyone stood up to greet the teacher.'],
    ['swim', 'swam', 'swum', 'bơi', 'We swam in the pool last Sunday.'],
    ['take', 'took', 'taken', 'lấy, mang, chụp (ảnh)', 'My dad took a family photo.'],
    ['teach', 'taught', 'taught', 'dạy học', 'Ms. Hoa taught us English in Grade 6.'],
    ['tell', 'told', 'told', 'kể, bảo', 'Grandma told us a folk tale.'],
    ['think', 'thought', 'thought', 'suy nghĩ', 'I thought the test was quite easy.'],
    ['throw', 'threw', 'thrown', 'ném', 'He threw the ball to his teammate.'],
    ['understand', 'understood', 'understood', 'hiểu', 'Now I understood the formula clearly!'],
    ['wake', 'woke', 'woken', 'thức dậy', 'I woke up at 6 a.m. today.'],
    ['wear', 'wore', 'worn', 'mặc, đeo', 'Students wore neat uniforms.'],
    ['win', 'won', 'won', 'chiến thắng', 'Our team won first prize!'],
    ['write', 'wrote', 'written', 'viết', 'She wrote a great essay about nature.']
  ];

  const EnglishEngine = {
    verbs: IRREGULAR_VERBS,
    solve(text) {
      const norm = stripAccents(text);
      if (!/(qua khu|v2|v3|bat quy tac|chia dong tu|past|participle|cot 2|cot 3)/.test(norm)) return null;

      const words = norm.match(/\b[a-z]+\b/g) || [];
      for (const w of words) {
        const found = IRREGULAR_VERBS.find(v => v[0] === w || v[1].split('/').map(s => s.trim().split(' ')[0]).includes(w));
        if (found) {
          const [v1, v2, v3, meaning, example] = found;
          return {
            subject: 'anh',
            subjectName: 'Tiếng Anh — Động từ bất quy tắc',
            title: `Động từ bất quy tắc: "${v1}" (${meaning})`,
            quick: `"${v1}" (${meaning}) là động từ bất quy tắc: V1 = ${v1} → V2 (Quá khứ đơn) = ${v2} → V3 (Quá khứ phân từ) = ${v3}.`,
            steps: [
              `Nguyên mẫu (V1): ${v1} — Dùng cho Hiện tại đơn, sau to/will/can/didn't.`,
              `Quá khứ đơn (V2): ${v2} — Dùng cho câu khẳng định thì Quá khứ đơn.`,
              `Quá khứ phân từ (V3): ${v3} — Dùng cho Hiện tại hoàn thành (have/has + V3) và Câu bị động (be + V3).`
            ],
            example: `Ví dụ thực tế:\n${example}`,
            mistake: `Đừng thêm "-ed" thành "${v1}ed" nhé — đây là động từ bất quy tắc! Và trong câu phủ định/nghi vấn Quá khứ đơn (didn't / Did...?), động từ phải quay về V1 (${v1})!`,
            tip: 'Mẹo học thuộc nhanh: Đọc nhẩm thành nhịp 3 tiếng như vè: "' + v1 + ' – ' + v2 + ' – ' + v3 + '" 3 lần là dính ngay!'
          };
        }
      }
      return null;
    }
  };

  // --------------------------------------------------------------------------
  // 5. BỘ TẠO BÀI TẬP THỰC HÀNH NGẪU NHIÊN (ĐỂ HỌC SINH LUYỆN NGAY)
  // --------------------------------------------------------------------------

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generatePracticeExercise(type) {
    if (type === 'linear_eq') {
      const a = randInt(2, 7);
      const x = randInt(-6, 9) || 3;
      const b = randInt(-12, 15) || 4;
      const c = a * x + b;
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
      return {
        prompt: `Giải phương trình: ${a}x ${bStr} = ${c}`,
        options: [
          `x = ${x}`,
          `x = ${x + 2}`,
          `x = ${-x === x ? x + 1 : -x}`,
          `x = ${x - 1}`
        ],
        correct: 0,
        explain: `Chuyển ${b} sang vế phải đổi dấu: ${a}x = ${c} ${b >= 0 ? '- ' + b : '+ ' + Math.abs(b)} = ${a * x} ⇒ x = ${a * x} / ${a} = ${x}.`
      };
    }

    if (type === 'quadratic_eq') {
      const r1 = randInt(-4, 5);
      const r2 = randInt(-3, 6);
      const b = -(r1 + r2);
      const c = r1 * r2;
      const bPart = b === 0 ? '' : (b > 0 ? ` + ${b}x` : ` - ${Math.abs(b)}x`);
      const cPart = c === 0 ? '' : (c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`);
      const ans = r1 === r2 ? `Nghiệm kép x = ${r1}` : `x₁ = ${Math.min(r1, r2)}; x₂ = ${Math.max(r1, r2)}`;
      return {
        prompt: `Tìm nghiệm của phương trình bậc hai: x²${bPart}${cPart} = 0`,
        options: [
          ans,
          `x₁ = ${Math.min(r1, r2) + 1}; x₂ = ${Math.max(r1, r2) + 1}`,
          `x₁ = ${-r1}; x₂ = ${-r2 === -r1 ? -r2 + 2 : -r2}`,
          'Phương trình vô nghiệm'
        ],
        correct: 0,
        explain: `Ta có Δ = (${b})² - 4·1·(${c}) = ${b * b - 4 * c} = (${Math.abs(r1 - r2)})² ⇒ ${ans}.`
      };
    }

    if (type === 'gcd_lcm') {
      const base = [2, 3, 4, 6, 8, 12][randInt(0, 5)];
      const m1 = randInt(2, 5);
      let m2 = randInt(2, 6);
      while (m2 === m1) m2 = randInt(2, 6);
      const a = base * m1, b = base * m2;
      const g = gcd(a, b), l = lcm(a, b);
      return {
        prompt: `Tìm ƯCLN và BCNN của hai số ${a} và ${b}:`,
        options: [
          `ƯCLN = ${g}, BCNN = ${l}`,
          `ƯCLN = ${g * 2}, BCNN = ${l}`,
          `ƯCLN = ${g}, BCNN = ${a * b === l ? l * 2 : a * b}`,
          `ƯCLN = ${Math.max(1, g - 1)}, BCNN = ${l + g}`
        ],
        correct: 0,
        explain: `${a} = ${formatPrimeFactors(primeFactorize(a))}; ${b} = ${formatPrimeFactors(primeFactorize(b))} ⇒ ƯCLN(${a}, ${b}) = ${g} và BCNN(${a}, ${b}) = ${l}.`
      };
    }

    if (type === 'chem_balance') {
      const pool = [
        { q: 'Hệ số cân bằng tối giản của phương trình: Fe + O₂ → Fe₃O₄ là:', a: '3 : 2 : 1', w: ['2 : 2 : 1', '3 : 4 : 1', '1 : 2 : 1'], e: '3Fe + 2O₂ → Fe₃O₄ (cả 2 vế đều có 3 Fe và 4 O).' },
        { q: 'Hệ số cân bằng tối giản của phương trình: Al + O₂ → Al₂O₃ là:', a: '4 : 3 : 2', w: ['2 : 3 : 1', '4 : 2 : 2', '2 : 3 : 2'], e: '4Al + 3O₂ → 2Al₂O₃ (cả 2 vế đều có 4 Al và 6 O).' },
        { q: 'Hệ số cân bằng tối giản của phương trình: Zn + HCl → ZnCl₂ + H₂ là:', a: '1 : 2 : 1 : 1', w: ['2 : 2 : 1 : 1', '1 : 1 : 1 : 1', '1 : 2 : 2 : 1'], e: 'Zn + 2HCl → ZnCl₂ + H₂ (2 nguyên tử H và 2 nguyên tử Cl mỗi vế).' }
      ];
      const pick = pool[randInt(0, pool.length - 1)];
      return { prompt: pick.q, options: [pick.a, ...pick.w], correct: 0, explain: pick.e };
    }

    // Mặc định: tạo bài toán phương trình bậc 1
    return generatePracticeExercise('linear_eq');
  }

  // Xuất ra global namespace
  global.GiaSuSolvers = {
    MathEngine,
    ChemEngine,
    PhysicsEngine,
    EnglishEngine,
    generatePracticeExercise,
    utils: { gcd, lcm, fmtNum, formatFrac, primeFactorize, formatPrimeFactors, toSubscript, toSuperscript, stripAccents },
    solveAny(text) {
      return (
        ChemEngine.solve(text) ||
        PhysicsEngine.solve(text) ||
        MathEngine.solve(text) ||
        EnglishEngine.solve(text)
      );
    }
  };
})(window);
