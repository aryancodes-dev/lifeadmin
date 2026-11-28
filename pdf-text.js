/* StudySOS built-in PDF text extractor — backup reader used only when the
   full pdf.js library cannot load (e.g. no internet for the CDN copy).
   Plain JavaScript, no dynamic code evaluation.
   Handles text-based PDFs whose page content streams are uncompressed or
   FlateDecode-compressed with simple font encodings (the common case for
   typed syllabus PDFs). Scanned / image-only PDFs honestly yield "". */
(function () {
  "use strict";

  function bytesToLatin1(bytes) {
    var s = "";
    var CH = 8192;
    for (var i = 0; i < bytes.length; i += CH) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(bytes.length, i + CH)));
    }
    return s;
  }

  function inflate(bytes) {
    if (typeof DecompressionStream !== "function") return Promise.resolve(null);
    var formats = ["deflate", "deflate-raw"];
    var attempt = function (idx) {
      if (idx >= formats.length) return Promise.resolve(null);
      try {
        var ds = new DecompressionStream(formats[idx]);
        var stream = new Blob([bytes]).stream().pipeThrough(ds);
        return new Response(stream).arrayBuffer().then(function (buf) {
          return new Uint8Array(buf);
        }).catch(function () { return attempt(idx + 1); });
      } catch (e) {
        return attempt(idx + 1);
      }
    };
    return attempt(0);
  }

  /* Find every stream object: returns [{data:Uint8Array, dict:string}] */
  function findStreams(text, bytes) {
    var out = [];
    var pos = 0;
    while (true) {
      var idx = text.indexOf("stream", pos);
      if (idx < 0) break;
      // skip "endstream"
      if (idx >= 3 && text.slice(idx - 3, idx) === "end") { pos = idx + 6; continue; }
      var dataStart = idx + 6;
      if (text.charAt(dataStart) === "\r" && text.charAt(dataStart + 1) === "\n") dataStart += 2;
      else if (text.charAt(dataStart) === "\n" || text.charAt(dataStart) === "\r") dataStart += 1;
      // dictionary: the << ... >> right before this stream keyword
      var dictStart = text.lastIndexOf("<<", idx);
      var dict = dictStart >= 0 ? text.slice(dictStart, idx) : "";
      var lenMatch = /\/Length\s+(\d+)/.exec(dict);
      var dataEnd;
      if (lenMatch) {
        dataEnd = dataStart + parseInt(lenMatch[1], 10);
        if (dataEnd > bytes.length) dataEnd = bytes.length;
      } else {
        var endIdx = text.indexOf("endstream", dataStart);
        if (endIdx < 0) break;
        dataEnd = endIdx;
        while (dataEnd > dataStart && (text.charAt(dataEnd - 1) === "\n" || text.charAt(dataEnd - 1) === "\r")) dataEnd--;
      }
      out.push({ data: bytes.subarray(dataStart, dataEnd), dict: dict });
      pos = dataEnd + 9;
    }
    return out;
  }

  function unescapeLiteral(str) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str.charAt(i);
      if (c !== "\\") { out += c; continue; }
      var n = str.charAt(++i);
      if (n === "n") out += "\n";
      else if (n === "r") out += "\r";
      else if (n === "t") out += "\t";
      else if (n === "b") out += "\b";
      else if (n === "f") out += "\f";
      else if (n === "(" || n === ")" || n === "\\") out += n;
      else if (n === "\n") { /* line continuation */ }
      else if (n === "\r") { if (str.charAt(i + 1) === "\n") i++; }
      else if (n >= "0" && n <= "7") {
        var oct = n;
        for (var k = 0; k < 2; k++) {
          var d = str.charAt(i + 1);
          if (d >= "0" && d <= "7") { oct += d; i++; } else break;
        }
        out += String.fromCharCode(parseInt(oct, 8) & 0xff);
      } else if (n) out += n;
    }
    return out;
  }

  function hexToText(hex) {
    hex = hex.replace(/\s+/g, "");
    if (hex.length % 2) hex += "0";
    var out = "";
    for (var i = 0; i + 1 < hex.length; i += 2) {
      out += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return out;
  }

  /* Sequential tokenizer over a page content stream; emits shown text. */
  function extractFromContent(content) {
    var out = [];
    var operands = []; // strings: {t:"s", v}, numbers: {t:"n", v}, arrays: {t:"a", v:[...]}
    var i = 0, n = content.length;

    function readLiteral(start) {
      var depth = 1, j = start + 1, buf = "";
      while (j < n && depth > 0) {
        var c = content.charAt(j);
        if (c === "\\") { buf += c + (content.charAt(j + 1) || ""); j += 2; continue; }
        if (c === "(") { depth++; buf += c; j++; continue; }
        if (c === ")") { depth--; if (depth > 0) buf += c; j++; continue; }
        buf += c; j++;
      }
      return { value: unescapeLiteral(buf), next: j };
    }

    while (i < n) {
      var ch = content.charAt(i);
      if (ch === "(") {
        var lit = readLiteral(i);
        operands.push({ t: "s", v: lit.value });
        i = lit.next;
      } else if (ch === "<" && content.charAt(i + 1) !== "<") {
        var close = content.indexOf(">", i);
        if (close < 0) break;
        operands.push({ t: "s", v: hexToText(content.slice(i + 1, close)) });
        i = close + 1;
      } else if (ch === "<" && content.charAt(i + 1) === "<") {
        i += 2; // dict open inside content: rare, skip marker
      } else if (ch === "[" ) {
        var arr = [];
        var j2 = i + 1;
        while (j2 < n && content.charAt(j2) !== "]") {
          var cc = content.charAt(j2);
          if (cc === "(") {
            var lit2 = readLiteral(j2);
            arr.push({ t: "s", v: lit2.value });
            j2 = lit2.next;
          } else if (cc === "<" && content.charAt(j2 + 1) !== "<") {
            var cl2 = content.indexOf(">", j2);
            if (cl2 < 0) { j2 = n; break; }
            arr.push({ t: "s", v: hexToText(content.slice(j2 + 1, cl2)) });
            j2 = cl2 + 1;
          } else if (/[-+0-9.]/.test(cc)) {
            var m2 = /^[-+0-9.]+/.exec(content.slice(j2));
            arr.push({ t: "n", v: parseFloat(m2[0]) });
            j2 += m2[0].length;
          } else j2++;
        }
        operands.push({ t: "a", v: arr });
        i = j2 + 1;
      } else if (/[-+0-9.]/.test(ch) && !/[A-Za-z]/.test(content.charAt(i - 1) || "")) {
        var m = /^[-+0-9.]+/.exec(content.slice(i));
        if (m && /[0-9]/.test(m[0])) { operands.push({ t: "n", v: parseFloat(m[0]) }); i += m[0].length; }
        else i++;
      } else if (/[A-Za-z'"*]/.test(ch)) {
        var wm = /^[A-Za-z'"*]+/.exec(content.slice(i));
        var op = wm[0];
        i += op.length;
        if (op === "Tj" || op === "'" || op === '"') {
          for (var k = operands.length - 1; k >= 0; k--) {
            if (operands[k].t === "s") { out.push(operands[k].v); break; }
          }
          if (op !== "Tj") out.push("\n");
        } else if (op === "TJ") {
          for (var k2 = operands.length - 1; k2 >= 0; k2--) {
            if (operands[k2].t === "a") {
              operands[k2].v.forEach(function (part) {
                if (part.t === "s") out.push(part.v);
                else if (part.t === "n" && part.v < -150) out.push(" ");
              });
              break;
            }
          }
        } else if (op === "Td" || op === "TD" || op === "T*" || op === "Tm") {
          out.push("\n");
        }
        operands = [];
      } else {
        i++;
      }
    }
    return out.join("");
  }

  function extractPdfText(arrayBuffer) {
    var bytes = new Uint8Array(arrayBuffer);
    var text = bytesToLatin1(bytes);
    var streams = findStreams(text, bytes);
    var jobs = streams.map(function (s) {
      // Image XObjects (JPEG/JFIF, JPX, CCITT) hold picture bytes, not text.
      // Decoding them as text is exactly what produced "JFIF / stream"
      // garbage in the syllabus box — skip them entirely.
      if (/\/Subtype\s*\/Image/.test(s.dict) || /\/DCTDecode|\/JPXDecode|\/CCITTFaxDecode|\/JBIG2Decode/.test(s.dict)) {
        return Promise.resolve("");
      }
      if (/\/FlateDecode/.test(s.dict)) {
        return inflate(s.data).then(function (raw) { return raw ? bytesToLatin1(raw) : ""; });
      }
      return Promise.resolve(bytesToLatin1(s.data));
    });
    return Promise.all(jobs).then(function (contents) {
      var pages = [];
      contents.forEach(function (c) {
        if (c && c.indexOf("BT") >= 0 && (c.indexOf("Tj") >= 0 || c.indexOf("TJ") >= 0)) {
          var t = extractFromContent(c);
          if (t) pages.push(t);
        }
      });
      var joined = pages.join("\n");
      // If the decoded text is mostly non-printable, the fonts use custom
      // encodings this backup reader cannot map — report no text honestly.
      if (joined) {
        var printable = 0;
        for (var i = 0; i < joined.length; i++) {
          var code = joined.charCodeAt(i);
          if ((code >= 32 && code < 127) || code === 10 || code === 13 || code === 9) printable++;
        }
        if (printable / joined.length < 0.85) return "";
      }
      return joined;
    });
  }

  if (typeof window !== "undefined") window.extractPdfText = extractPdfText;
  if (typeof module !== "undefined" && module.exports) module.exports = { extractPdfText: extractPdfText };
})();
