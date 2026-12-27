(function (root) {
  'use strict';

  /**
   * MechDriveQR — Zero-dependency offline ISO/IEC 18004 QR Code generator (Versions 1–10).
   * Supports Byte mode (UTF-8), Error Correction Levels M (default) and L,
   * Reed-Solomon GF(256) error correction, all 8 mask patterns with penalty scoring,
   * SVG output (`createQrSvg`) and Canvas rendering (`drawQrOnCanvas`).
   */

  var ALIGNMENT_CENTERS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  // [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  var EC_TABLE_M = [
    null,
    [26, 10, 1, 16, 0, 0],
    [44, 16, 1, 28, 0, 0],
    [70, 26, 1, 44, 0, 0],
    [100, 18, 2, 32, 0, 0],
    [134, 24, 2, 43, 0, 0],
    [172, 16, 4, 27, 0, 0],
    [196, 18, 4, 31, 0, 0],
    [242, 22, 2, 38, 2, 39],
    [292, 22, 3, 36, 2, 37],
    [346, 26, 4, 43, 1, 44]
  ];

  var EC_TABLE_L = [
    null,
    [26, 7, 1, 19, 0, 0],
    [44, 10, 1, 34, 0, 0],
    [70, 15, 1, 55, 0, 0],
    [100, 20, 1, 80, 0, 0],
    [134, 26, 1, 108, 0, 0],
    [172, 18, 2, 68, 0, 0],
    [196, 20, 2, 78, 0, 0],
    [242, 24, 2, 97, 0, 0],
    [292, 30, 2, 116, 0, 0],
    [346, 18, 2, 68, 2, 69]
  ];

  // GF(256) lookup tables with primitive polynomial 0x11D
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGalois() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    var gen = rsGeneratorPoly(ecCount);
    var res = new Uint8Array(ecCount);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      for (var j = 0; j < ecCount - 1; j++) {
        res[j] = res[j + 1];
      }
      res[ecCount - 1] = 0;
      if (factor !== 0) {
        for (var k = 0; k < ecCount; k++) {
          res[k] ^= gfMul(gen[k + 1], factor);
        }
      }
    }
    return res;
  }

  function toUtf8Bytes(text) {
    var str = String(text == null ? '' : text);
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    var utf8 = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) {
        utf8.push(c);
      } else if (c < 0x800) {
        utf8.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c < 0xd800 || c >= 0xe000) {
        utf8.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      } else {
        i++;
        c = 0x10000 + (((c & 0x3ff) << 10) | (str.charCodeAt(i) & 0x3ff));
        utf8.push(
          0xf0 | (c >> 18),
          0x80 | ((c >> 12) & 0x3f),
          0x80 | ((c >> 6) & 0x3f),
          0x80 | (c & 0x3f)
        );
      }
    }
    return new Uint8Array(utf8);
  }

  function selectVersion(byteLen, preferredEcc) {
    var ecc = preferredEcc === 'L' ? 'L' : 'M';
    var table = ecc === 'L' ? EC_TABLE_L : EC_TABLE_M;
    for (var v = 1; v <= 10; v++) {
      var spec = table[v];
      var dataCap = spec[2] * spec[3] + spec[4] * spec[5];
      var headerBits = 4 + (v <= 9 ? 8 : 16);
      var availableBytes = Math.floor((dataCap * 8 - headerBits) / 8);
      if (byteLen <= availableBytes) {
        return { version: v, ecc: ecc, spec: spec, dataCap: dataCap };
      }
    }
    if (ecc === 'M') {
      return selectVersion(byteLen, 'L');
    }
    throw new Error('MechDriveQR: Input exceeds Version 10 capacity (' + byteLen + ' bytes)');
  }

  function buildDataCodewords(bytes, version, dataCap) {
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    // Mode: Byte (0100)
    pushBits(0x4, 4);
    // Character count indicator
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }

    var totalDataBits = dataCap * 8;
    var terminatorLen = Math.min(4, totalDataBits - bits.length);
    pushBits(0, terminatorLen);
    while (bits.length % 8 !== 0) {
      bits.push(0);
    }

    var codewords = new Uint8Array(dataCap);
    var idx = 0;
    for (var b = 0; b < bits.length; b += 8) {
      var byteVal = 0;
      for (var k = 0; k < 8; k++) {
        byteVal = (byteVal << 1) | bits[b + k];
      }
      codewords[idx++] = byteVal;
    }

    var padBytes = [0xec, 0x11];
    var padIdx = 0;
    while (idx < dataCap) {
      codewords[idx++] = padBytes[padIdx];
      padIdx ^= 1;
    }
    return codewords;
  }

  function interleaveBlocks(dataCodewords, spec) {
    var ecPerBlock = spec[1];
    var g1Blocks = spec[2];
    var g1Data = spec[3];
    var g2Blocks = spec[4];
    var g2Data = spec[5];

    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;

    for (var i = 0; i < g1Blocks; i++) {
      var blk1 = dataCodewords.subarray(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(blk1);
      ecBlocks.push(rsComputeRemainder(blk1, ecPerBlock));
    }
    for (var j = 0; j < g2Blocks; j++) {
      var blk2 = dataCodewords.subarray(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(blk2);
      ecBlocks.push(rsComputeRemainder(blk2, ecPerBlock));
    }

    var result = [];
    var maxDataLen = Math.max(g1Data, g2Data);
    for (var d = 0; d < maxDataLen; d++) {
      for (var b = 0; b < dataBlocks.length; b++) {
        if (d < dataBlocks[b].length) {
          result.push(dataBlocks[b][d]);
        }
      }
    }
    for (var e = 0; e < ecPerBlock; e++) {
      for (var eb = 0; eb < ecBlocks.length; eb++) {
        result.push(ecBlocks[eb][e]);
      }
    }
    return result;
  }

  function createEmptyMatrix(size) {
    var grid = new Array(size);
    var isFunc = new Array(size);
    for (var r = 0; r < size; r++) {
      grid[r] = new Uint8Array(size);
      isFunc[r] = new Uint8Array(size);
    }
    return { size: size, grid: grid, isFunc: isFunc };
  }

  function setFuncModule(m, r, c, dark) {
    m.grid[r][c] = dark ? 1 : 0;
    m.isFunc[r][c] = 1;
  }

  function drawFinder(m, top, left) {
    for (var r = -1; r <= 7; r++) {
      for (var c = -1; c <= 7; c++) {
        var rr = top + r;
        var cc = left + c;
        if (rr < 0 || rr >= m.size || cc < 0 || cc >= m.size) continue;
        var inBorder = r === -1 || r === 7 || c === -1 || c === 7;
        var isDark =
          !inBorder &&
          (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setFuncModule(m, rr, cc, isDark);
      }
    }
  }

  function drawAlignment(m, centerR, centerC) {
    for (var r = -2; r <= 2; r++) {
      for (var c = -2; c <= 2; c++) {
        var isDark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
        setFuncModule(m, centerR + r, centerC + c, isDark);
      }
    }
  }

  function drawFunctionPatterns(m, version) {
    var size = m.size;
    drawFinder(m, 0, 0);
    drawFinder(m, 0, size - 7);
    drawFinder(m, size - 7, 0);

    // Timing patterns
    for (var i = 8; i < size - 8; i++) {
      var dark = (i & 1) === 0;
      setFuncModule(m, 6, i, dark);
      setFuncModule(m, i, 6, dark);
    }

    // Alignment patterns
    var centers = ALIGNMENT_CENTERS[version];
    for (var rIdx = 0; rIdx < centers.length; rIdx++) {
      for (var cIdx = 0; cIdx < centers.length; cIdx++) {
        var cr = centers[rIdx];
        var cc = centers[cIdx];
        if (m.isFunc[cr][cc]) continue;
        drawAlignment(m, cr, cc);
      }
    }

    // Dark module
    setFuncModule(m, 4 * version + 9, 8, true);

    // Reserve format info cells
    for (var k = 0; k < 9; k++) {
      if (k !== 6) {
        m.isFunc[8][k] = 1;
        m.isFunc[k][8] = 1;
      }
    }
    for (var t = 0; t < 8; t++) {
      m.isFunc[8][size - 1 - t] = 1;
      if (t < 7) m.isFunc[size - 1 - t][8] = 1;
    }

    // Version info for Version >= 7
    if (version >= 7) {
      var rem = version;
      for (var b = 0; b < 12; b++) {
        rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      }
      var verBits = (version << 12) | rem;
      for (var vi = 0; vi < 18; vi++) {
        var bit = ((verBits >>> vi) & 1) === 1;
        var a = size - 11 + (vi % 3);
        var bCol = Math.floor(vi / 3);
        setFuncModule(m, a, bCol, bit);
        setFuncModule(m, bCol, a, bit);
      }
    }
  }

  function placeCodewords(m, codewords) {
    var size = m.size;
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    var upward = true;

    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var step = 0; step < size; step++) {
        var r = upward ? size - 1 - step : step;
        for (var j = 0; j < 2; j++) {
          var c = right - j;
          if (!m.isFunc[r][c]) {
            var bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            m.grid[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }
  }

  function maskCondition(mask, r, c) {
    switch (mask) {
      case 0: return ((r + c) & 1) === 0;
      case 1: return (r & 1) === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (((r >>> 1) + Math.floor(c / 3)) & 1) === 0;
      case 5: return ((r * c) & 1) + ((r * c) % 3) === 0;
      case 6: return ((((r * c) & 1) + ((r * c) % 3)) & 1) === 0;
      case 7: return ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0;
      default: return false;
    }
  }

  function applyFormatInfo(m, ecc, mask) {
    var eccBits = ecc === 'L' ? 1 : 0; // L=01, M=00
    var data = (eccBits << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    var bits = ((data << 10) | rem) ^ 0x5412;
    var size = m.size;

    for (var k = 0; k < 6; k++) {
      setFuncModule(m, 8, k, ((bits >>> k) & 1) === 1);
    }
    setFuncModule(m, 8, 7, ((bits >>> 6) & 1) === 1);
    setFuncModule(m, 8, 8, ((bits >>> 7) & 1) === 1);
    setFuncModule(m, 7, 8, ((bits >>> 8) & 1) === 1);
    for (var mIdx = 9; mIdx < 15; mIdx++) {
      setFuncModule(m, 14 - mIdx, 8, ((bits >>> mIdx) & 1) === 1);
    }

    for (var t = 0; t < 8; t++) {
      setFuncModule(m, 8, size - 1 - t, ((bits >>> t) & 1) === 1);
    }
    for (var u = 8; u < 15; u++) {
      setFuncModule(m, size - 15 + u, 8, ((bits >>> u) & 1) === 1);
    }
  }

  function computePenalty(grid) {
    var size = grid.length;
    var penalty = 0;
    var darkCount = 0;

    // Rule 1 & Rule 2
    for (var r = 0; r < size; r++) {
      var runColorH = grid[r][0];
      var runLenH = 1;
      var runColorV = grid[0][r];
      var runLenV = 1;

      for (var c = 0; c < size; c++) {
        if (grid[r][c]) darkCount++;
        if (c > 0) {
          if (grid[r][c] === runColorH) {
            runLenH++;
            if (runLenH === 5) penalty += 3;
            else if (runLenH > 5) penalty += 1;
          } else {
            runColorH = grid[r][c];
            runLenH = 1;
          }
          if (grid[c][r] === runColorV) {
            runLenV++;
            if (runLenV === 5) penalty += 3;
            else if (runLenV > 5) penalty += 1;
          } else {
            runColorV = grid[c][r];
            runLenV = 1;
          }
        }
        if (r < size - 1 && c < size - 1) {
          var sum = grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1];
          if (sum === 0 || sum === 4) penalty += 3;
        }
      }
    }

    // Rule 3: 1:1:3:1:1 finder-like patterns with 4 light modules on either side
    function countFinderPatterns(line) {
      var p = 0;
      for (var i = 0; i <= size - 11; i++) {
        if (
          line[i] === 1 && line[i + 1] === 0 && line[i + 2] === 1 &&
          line[i + 3] === 1 && line[i + 4] === 1 && line[i + 5] === 0 &&
          line[i + 6] === 1 && line[i + 7] === 0 && line[i + 8] === 0 &&
          line[i + 9] === 0 && line[i + 10] === 0
        ) {
          p += 40;
        }
        if (
          line[i] === 0 && line[i + 1] === 0 && line[i + 2] === 0 &&
          line[i + 3] === 0 && line[i + 4] === 1 && line[i + 5] === 0 &&
          line[i + 6] === 1 && line[i + 7] === 1 && line[i + 8] === 1 &&
          line[i + 9] === 0 && line[i + 10] === 1
        ) {
          p += 40;
        }
      }
      return p;
    }

    var colBuf = new Uint8Array(size);
    for (var row = 0; row < size; row++) {
      penalty += countFinderPatterns(grid[row]);
      for (var col = 0; col < size; col++) {
        colBuf[col] = grid[col][row];
      }
      penalty += countFinderPatterns(colBuf);
    }

    // Rule 4: Balance of dark modules
    var total = size * size;
    var pct = (darkCount * 100) / total;
    var k = Math.floor(Math.abs(pct - 50) / 5);
    penalty += k * 10;

    return penalty;
  }

  function applyMask(m, mask) {
    var size = m.size;
    var out = new Array(size);
    for (var r = 0; r < size; r++) {
      out[r] = new Uint8Array(m.grid[r]);
      for (var c = 0; c < size; c++) {
        if (!m.isFunc[r][c] && maskCondition(mask, r, c)) {
          out[r][c] ^= 1;
        }
      }
    }
    return out;
  }

  function encode(text, options) {
    var opts = options || {};
    var bytes = toUtf8Bytes(text);
    var selected = selectVersion(bytes.length, opts.ecc || 'M');
    var dataCodewords = buildDataCodewords(bytes, selected.version, selected.dataCap);
    var allCodewords = interleaveBlocks(dataCodewords, selected.spec);

    var size = selected.version * 4 + 17;
    var base = createEmptyMatrix(size);
    drawFunctionPatterns(base, selected.version);
    placeCodewords(base, allCodewords);

    var bestMask = 0;
    var bestPenalty = Infinity;
    var bestGrid = null;

    for (var mask = 0; mask < 8; mask++) {
      applyFormatInfo(base, selected.ecc, mask);
      var masked = applyMask(base, mask);
      var p = computePenalty(masked);
      if (p < bestPenalty) {
        bestPenalty = p;
        bestMask = mask;
        bestGrid = masked;
      }
    }

    return {
      version: selected.version,
      ecc: selected.ecc,
      mask: bestMask,
      size: size,
      matrix: bestGrid
    };
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Generates a crisp, self-contained SVG string for the given text/URL.
   * @param {string} text
   * @param {number} [size=120]
   * @param {object} [options] - { margin, fgColor, bgColor, ecc, ariaLabel }
   * @returns {string}
   */
  function createQrSvg(text, size, options) {
    var opts = options || {};
    var pxSize = Number(size) > 0 ? Number(size) : 120;
    var margin = typeof opts.margin === 'number' && opts.margin >= 0 ? opts.margin : 2;
    var fg = opts.fgColor || '#0f172a';
    var bg = opts.bgColor || '#ffffff';
    var encoded = encode(text, opts);
    var n = encoded.size;
    var total = n + margin * 2;
    var label = opts.ariaLabel || ('Mã QR xác thực: ' + String(text || ''));

    var parts = [];
    for (var r = 0; r < n; r++) {
      var row = encoded.matrix[r];
      var c = 0;
      while (c < n) {
        if (row[c]) {
          var start = c;
          while (c < n && row[c]) c++;
          var run = c - start;
          parts.push('M' + (start + margin) + ',' + (r + margin) + 'h' + run + 'v1h-' + run + 'z');
        } else {
          c++;
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      total +
      ' ' +
      total +
      '" width="' +
      pxSize +
      '" height="' +
      pxSize +
      '" shape-rendering="crispEdges" role="img" aria-label="' +
      escapeAttr(label) +
      '">' +
      '<rect width="' +
      total +
      '" height="' +
      total +
      '" fill="' +
      escapeAttr(bg) +
      '"/>' +
      '<path d="' +
      parts.join('') +
      '" fill="' +
      escapeAttr(fg) +
      '"/>' +
      '</svg>'
    );
  }

  /**
   * Draws a crisp QR code onto a 2D CanvasRenderingContext2D.
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text
   * @param {number} x
   * @param {number} y
   * @param {number} size
   * @param {object} [options] - { margin, fgColor, bgColor, ecc }
   */
  function drawQrOnCanvas(ctx, text, x, y, size, options) {
    if (!ctx) return;
    var opts = options || {};
    var pxSize = Number(size) > 0 ? Number(size) : 120;
    var margin = typeof opts.margin === 'number' && opts.margin >= 0 ? opts.margin : 2;
    var fg = opts.fgColor || '#0f172a';
    var bg = opts.bgColor || '#ffffff';
    var encoded = encode(text, opts);
    var n = encoded.size;
    var total = n + margin * 2;
    var cell = pxSize / total;

    ctx.save();
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, pxSize, pxSize);
    ctx.fillStyle = fg;

    for (var r = 0; r < n; r++) {
      var row = encoded.matrix[r];
      var ry = Math.floor(y + (r + margin) * cell);
      var rh = Math.ceil(y + (r + margin + 1) * cell) - ry;
      var c = 0;
      while (c < n) {
        if (row[c]) {
          var start = c;
          while (c < n && row[c]) c++;
          var rx = Math.floor(x + (start + margin) * cell);
          var rw = Math.ceil(x + (c + margin) * cell) - rx;
          ctx.fillRect(rx, ry, rw, rh);
        } else {
          c++;
        }
      }
    }
    ctx.restore();
  }

  var api = {
    encode: encode,
    createQrSvg: createQrSvg,
    drawQrOnCanvas: drawQrOnCanvas
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MechDriveQR = api;
  }
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
