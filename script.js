function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
import { c as _c } from "react/compiler-runtime";
import React, { useMemo, useState } from "react";

// LOB Business Health Dashboard (v3.8)
// New in this version:
//  • Executive Narrative now has a "How is this predicted? →" link
//  • New Prediction Math page with live, per‑product thresholds & weights
//  • Keeps Recommendations page, Drill‑down, Narratives, CSV exports, and tests

/** ---------------------- CSV PARSER ---------------------- **/
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
function parseCSV(text) {
  var clean = text.replace(/^\uFEFF/, "").trim();
  var lines = clean.split(/\r?\n/).filter(Boolean);
  if (!lines.length) return [];
  var first = lines[0];

  // Auto-detect delimiter: , ; \t |
  var cand = [",", ";", "\t", "|"];
  var delim = cand.map(function (d) {
    return {
      d: d,
      n: first.split(d).length
    };
  }).sort(function (a, b) {
    return b.n - a.n;
  })[0].d;
  var header = first.split(delim).map(function (h) {
    return h.trim();
  });
  var rows = [];
  var _loop = function _loop() {
    var cols = lines[i].split(delim);
    var obj = {};
    header.forEach(function (h, idx) {
      var _cols$idx;
      return obj[h] = ((_cols$idx = cols[idx]) !== null && _cols$idx !== void 0 ? _cols$idx : "").trim();
    });
    rows.push(obj);
  };
  for (var i = 1; i < lines.length; i++) {
    _loop();
  }
  return rows;
}
function toNum(v) {
  var d = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  if (v === undefined || v === null || v === "") return d;
  var x = Number(String(v).replace(/[^0-9.+-eE]/g, ""));
  return Number.isFinite(x) ? x : d;
}
function mean(arr) {
  var vals = arr.map(function (x) {
    return toNum(x);
  }).filter(function (x) {
    return Number.isFinite(x);
  });
  if (!vals.length) return null;
  return vals.reduce(function (a, b) {
    return a + b;
  }, 0) / vals.length;
}

/** ---------------------- STACK‑SAFE QUANTILES ---------------------- **/
function selectKth(arr, k) {
  var left = 0,
    right = arr.length - 1;
  while (left <= right) {
    var mid = left + right >> 1;
    var a = arr[left],
      b = arr[mid],
      c = arr[right];
    var pivot = a <= b ? b <= c ? b : a <= c ? c : a : a <= c ? a : b <= c ? c : b;
    var i = left,
      j = right;
    while (i <= j) {
      while (arr[i] < pivot) i++;
      while (arr[j] > pivot) j--;
      if (i <= j) {
        var t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
        i++;
        j--;
      }
    }
    if (k <= j) right = j;else if (k >= i) left = i;else return arr[k];
  }
  return arr[Math.min(Math.max(k, 0), arr.length - 1)];
}
function quantilesStackSafe(values) {
  var v = values.filter(function (x) {
    return Number.isFinite(x);
  });
  if (!v.length) return {
    q50: 0.5,
    q80: 0.8,
    q90: 0.9
  };
  var arr = v.slice();
  var rank = function rank(p) {
    return Math.max(0, Math.min(arr.length - 1, Math.floor(p * (arr.length - 1))));
  };
  var q50 = selectKth(arr, rank(0.5));
  var q80 = selectKth(arr, rank(0.8));
  var q90 = selectKth(arr, rank(0.9));
  return {
    q50: q50,
    q80: q80,
    q90: q90
  };
}

/** ---------------------- METRICS + RISK ---------------------- **/
var FEATURES = [{
  key: "utilization_ratio",
  label: "Utilization",
  invert: false,
  max: 1
}, {
  key: "dti",
  label: "DTI / DEBTINC",
  invert: false,
  max: 1
}, {
  key: "ltv",
  label: "LTV",
  invert: false,
  max: 1.2
}, {
  key: "inquiry_rate",
  label: "Inquiry Rate",
  invert: false,
  max: 0.5
}, {
  key: "derog",
  label: "DEROG",
  invert: false,
  max: 5
}, {
  key: "delinq",
  label: "DELINQ",
  invert: false,
  max: 5
}, {
  key: "fico",
  label: "FICO",
  invert: true,
  max: 850
}];
function normalize(values) {
  var invert = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var nums = values.map(function (v) {
    return toNum(v);
  }).filter(function (x) {
    return Number.isFinite(x);
  });
  if (!nums.length) return values.map(function () {
    return null;
  });
  var min = nums[0],
    max = nums[0];
  for (var i = 1; i < nums.length; i++) {
    var x = nums[i];
    if (x < min) min = x;
    if (x > max) max = x;
  }
  var rng = max - min || 1;
  var out = new Array(values.length);
  for (var _i = 0; _i < values.length; _i++) {
    var _x = toNum(values[_i], null);
    if (_x == null) {
      out[_i] = null;
      continue;
    }
    var z = (_x - min) / rng;
    if (invert) z = 1 - z;
    out[_i] = Math.max(0, Math.min(1, z));
  }
  return out;
}
function computeRiskBands(rows) {
  if (!rows.length) return {
    risk: [],
    bands: [],
    counts: {
      Low: 0,
      Medium: 0,
      High: 0,
      Critical: 0
    },
    thresholds: {}
  };
  var cols = Object.keys(rows[0]);
  var present = FEATURES.filter(function (f) {
    return cols.some(function (c) {
      return c.toLowerCase() === f.key.toLowerCase();
    });
  });
  var n = rows.length;
  var risk = new Array(n).fill(0);
  var weightsBase = {
    utilization_ratio: 0.25,
    dti: 0.20,
    ltv: 0.20,
    inquiry_rate: 0.10,
    derog: 0.10,
    delinq: 0.10,
    fico: 0.15
  };
  var wsum = present.reduce(function (s, f) {
    return s + (weightsBase[f.key] || 0);
  }, 0) || 1;
  var w = {};
  present.forEach(function (f) {
    return w[f.key] = (weightsBase[f.key] || 0) / wsum;
  });
  var vectors = {};
  var _iterator = _createForOfIteratorHelper(present),
    _step;
  try {
    var _loop2 = function _loop2() {
      var f = _step.value;
      var col = cols.find(function (c) {
        return c.toLowerCase() === f.key.toLowerCase();
      });
      var vec = normalize(rows.map(function (r) {
        return r[col];
      }), f.invert);
      vectors[f.key] = vec;
    };
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      _loop2();
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var _iterator2 = _createForOfIteratorHelper(present),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var f = _step2.value;
      var wk = w[f.key],
        vec = vectors[f.key];
      for (var _i2 = 0; _i2 < n; _i2++) {
        var z = vec[_i2];
        if (z != null) risk[_i2] += wk * z;
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  var thresholds = quantilesStackSafe(risk);
  var counts = {
    Low: 0,
    Medium: 0,
    High: 0,
    Critical: 0
  };
  var bands = new Array(n);
  for (var i = 0; i < n; i++) {
    var p = risk[i];
    if (!Number.isFinite(p)) {
      counts.Medium++;
      bands[i] = "Medium";
      continue;
    }
    if (p >= thresholds.q90) {
      counts.Critical++;
      bands[i] = "Critical";
      continue;
    }
    if (p >= thresholds.q80) {
      counts.High++;
      bands[i] = "High";
      continue;
    }
    if (p >= thresholds.q50) {
      counts.Medium++;
      bands[i] = "Medium";
      continue;
    }
    counts.Low++;
    bands[i] = "Low";
  }
  return {
    risk: risk,
    bands: bands,
    counts: counts,
    thresholds: thresholds,
    weights: w,
    presentFeatureKeys: present.map(function (p) {
      return p.key;
    })
  };
}
function detectDefaultRate(rows) {
  var col = Object.keys(rows[0] || {}).find(function (c) {
    return c.toLowerCase() === "default_flag";
  });
  if (!col) return null;
  var ones = 0,
    n = 0;
  for (var i = 0; i < rows.length; i++) {
    var _rows$i$col;
    var v = ((_rows$i$col = rows[i][col]) !== null && _rows$i$col !== void 0 ? _rows$i$col : "").toString().trim().toLowerCase();
    if (v === "") continue;
    if (["1", "true", "yes", "y", "bad", "default"].includes(v)) {
      ones++;
      n++;
    } else if (["0", "false", "no", "n", "good", "non-default"].includes(v)) {
      n++;
    } else {
      var x = Number(v);
      if (Number.isFinite(x)) {
        if (x > 0) ones++;
        n++;
      }
    }
  }
  return n > 0 ? ones / n : null;
}
function computeHealth(rows) {
  var cols = Object.keys(rows[0] || {});
  var getCol = function getCol(name) {
    return cols.find(function (c) {
      return c.toLowerCase() === name.toLowerCase();
    });
  };
  var arr = function arr(name) {
    var c = getCol(name);
    return c ? rows.map(function (r) {
      return r[c];
    }) : [];
  };
  var utilization = mean(arr("utilization_ratio"));
  var dti = mean(arr("dti"));
  var ltv = mean(arr("ltv"));
  var fico = mean(arr("fico"));
  var defRate = detectDefaultRate(rows);
  var cap = function cap(x, lo, hi) {
    return x == null ? null : Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  };
  var riskUtil = utilization != null ? cap(utilization, 0.2, 0.95) : null;
  var riskDTI = dti != null ? cap(dti, 0.2, 0.6) : null;
  var riskLTV = ltv != null ? cap(ltv, 0.6, 1.2) : null;
  var riskFICO = fico != null ? cap(850 - fico, 100, 350) : null;
  var parts = [defRate != null ? Math.max(0, Math.min(1, defRate / 0.25)) : null, riskDTI, riskLTV, riskUtil, riskFICO].filter(function (x) {
    return x != null;
  });
  var avgRisk = parts.length ? parts.reduce(function (a, b) {
    return a + b;
  }, 0) / parts.length : 0.5;
  var healthIndex = Math.round(100 * (1 - avgRisk));
  return {
    utilization: utilization,
    dti: dti,
    ltv: ltv,
    fico: fico,
    defaultRate: defRate,
    avgRisk: avgRisk,
    healthIndex: healthIndex
  };
}

/** ---------------------- UI HELPERS ---------------------- **/
function pct(x) {
  return Number.isFinite(x) ? "".concat((100 * x).toFixed(1), "%") : "—";
}
function Card(t0) {
  var $ = _c(2);
  var children = t0.children;
  var t1;
  if ($[0] !== children) {
    t1 = /*#__PURE__*/_jsx("div", {
      className: "bg-white border border-[#E7E2DD] rounded-2xl p-4",
      children: children
    });
    $[0] = children;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function BandsBar(t0) {
  var $ = _c(8);
  var counts = t0.counts;
  var order;
  var t1;
  if ($[0] !== counts) {
    order = ["Low", "Medium", "High", "Critical"];
    t1 = order.reduce(function (s, k) {
      return s + ((counts === null || counts === void 0 ? void 0 : counts[k]) || 0);
    }, 0) || 1;
    $[0] = counts;
    $[1] = order;
    $[2] = t1;
  } else {
    order = $[1];
    t1 = $[2];
  }
  var total = t1;
  var t2;
  if ($[3] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = {
      Low: "#CDECE7",
      Medium: "#F4E4C4",
      High: "#F7C6A3",
      Critical: "#F6A5A5"
    };
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  var colors = t2;
  var t3;
  if ($[4] !== counts || $[5] !== order || $[6] !== total) {
    t3 = /*#__PURE__*/_jsx("div", {
      className: "flex w-full h-3 rounded overflow-hidden border border-[#E7E2DD]",
      children: order.map(function (k_0) {
        return /*#__PURE__*/_jsx("div", {
          style: {
            width: 100 * ((counts === null || counts === void 0 ? void 0 : counts[k_0]) || 0) / total + "%",
            background: colors[k_0]
          },
          title: "".concat(k_0, ": ").concat((counts === null || counts === void 0 ? void 0 : counts[k_0]) || 0)
        }, k_0);
      })
    });
    $[4] = counts;
    $[5] = order;
    $[6] = total;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function Bar(t0) {
  var $ = _c(12);
  var label = t0.label,
    value = t0.value,
    t1 = t0.max;
  var max = t1 === undefined ? 1 : t1;
  var pc = Math.max(0, Math.min(100, 100 * (value !== null && value !== void 0 ? value : 0) / max));
  var t2;
  if ($[0] !== value) {
    t2 = value == null ? "\u2014" : value.toFixed(3);
    $[0] = value;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  var t3;
  if ($[2] !== t2) {
    t3 = /*#__PURE__*/_jsx("span", {
      className: "font-medium",
      children: t2
    });
    $[2] = t2;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var t4;
  if ($[4] !== label || $[5] !== t3) {
    t4 = /*#__PURE__*/_jsxs("div", {
      className: "text-xs text-[#665] mb-1",
      children: [label, ": ", t3]
    });
    $[4] = label;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  var t5 = pc + "%";
  var t6;
  if ($[7] !== t5) {
    t6 = /*#__PURE__*/_jsx("div", {
      className: "w-full h-2 bg-[#eee] rounded",
      children: /*#__PURE__*/_jsx("div", {
        className: "h-2 rounded",
        style: {
          width: t5,
          background: "linear-gradient(90deg,#8BD0C7,#0E4147)"
        }
      })
    });
    $[7] = t5;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  var t7;
  if ($[9] !== t4 || $[10] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      className: "mb-2",
      children: [t4, t6]
    });
    $[9] = t4;
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  return t7;
}
function BucketBar(t0) {
  var $ = _c(20);
  var values = t0.values,
    thresholds = t0.thresholds,
    labels = t0.labels;
  var t1;
  if ($[0] !== values) {
    t1 = values.map(_temp).filter(_temp2);
    $[0] = values;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  var nums = t1;
  var t2;
  var t3;
  if ($[2] !== labels || $[3] !== nums || $[4] !== thresholds) {
    var counts = new Array(labels.length).fill(0);
    for (var i = 0; i < nums.length; i++) {
      var x_0 = nums[i];
      for (var b = 0; b < labels.length; b++) {
        if (x_0 >= thresholds[b] && x_0 < thresholds[b + 1]) {
          counts[b] = counts[b] + 1;
          break;
        }
      }
    }
    var total = counts.reduce(_temp3, 0) || 1;
    t2 = "flex w-full h-3 rounded overflow-hidden border border-[#E7E2DD]";
    var _t;
    if ($[7] !== labels || $[8] !== total) {
      _t = function _t(c_0, idx) {
        return /*#__PURE__*/_jsx("div", {
          style: {
            width: 100 * c_0 / total + "%",
            background: idx % 2 ? "#DDE8FF" : "#C7D6FF"
          },
          title: "".concat(labels[idx], ": ").concat(c_0)
        }, idx);
      };
      $[7] = labels;
      $[8] = total;
      $[9] = _t;
    } else {
      _t = $[9];
    }
    t3 = counts.map(_t);
    $[2] = labels;
    $[3] = nums;
    $[4] = thresholds;
    $[5] = t2;
    $[6] = t3;
  } else {
    t2 = $[5];
    t3 = $[6];
  }
  var t4;
  if ($[10] !== t2 || $[11] !== t3) {
    t4 = /*#__PURE__*/_jsx("div", {
      className: t2,
      children: t3
    });
    $[10] = t2;
    $[11] = t3;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  var t5;
  if ($[13] !== labels) {
    t5 = labels.map(_temp4);
    $[13] = labels;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  var t6;
  if ($[15] !== t5) {
    t6 = /*#__PURE__*/_jsx("div", {
      className: "flex justify-between text-[10px] text-[#665] mt-1",
      children: t5
    });
    $[15] = t5;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  var t7;
  if ($[17] !== t4 || $[18] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      children: [t4, t6]
    });
    $[17] = t4;
    $[18] = t6;
    $[19] = t7;
  } else {
    t7 = $[19];
  }
  return t7;
}
function _temp4(l, idx_0) {
  return /*#__PURE__*/_jsx("span", {
    children: l
  }, idx_0);
}
function _temp3(s, c) {
  return s + c;
}
function _temp2(x) {
  return Number.isFinite(x);
}
function _temp(v) {
  return toNum(v);
}
function share(rows, col, predicate) {
  var vals = rows.map(function (r) {
    return toNum(r[col], null);
  });
  var n = 0,
    k = 0;
  for (var i = 0; i < vals.length; i++) {
    var v = vals[i];
    if (v == null) continue;
    n++;
    if (predicate(v)) k++;
  }
  return n ? k / n : null;
}
function findCol(rows, name) {
  var cols = Object.keys(rows[0] || {});
  return cols.find(function (c) {
    return c.toLowerCase() === name.toLowerCase();
  });
}

/** ---------------------- NARRATIVE HELPERS ---------------------- **/
function productNarrative(name, rows) {
  var rb = computeRiskBands(rows);
  var m = computeHealth(rows);
  var cols = Object.keys(rows[0] || {});
  var get = function get(key) {
    return cols.find(function (c) {
      return c.toLowerCase() === key.toLowerCase();
    });
  };
  var utilCol = get("utilization_ratio");
  var dtiCol = get("dti");
  var ltvCol = get("ltv");
  var hcshare = rows.length ? ((rb.counts.High || 0) + (rb.counts.Critical || 0)) / rows.length : null;
  var utilShare = utilCol ? share(rows, utilCol, function (v) {
    return v >= 0.80;
  }) : null;
  var dtiShare = dtiCol ? share(rows, dtiCol, function (v) {
    return v >= (name === "Mortgage" ? 0.43 : 0.45);
  }) : null;
  var ltvShare = ltvCol ? share(rows, ltvCol, function (v) {
    return v >= (name === "Vehicle Loan" ? 1.00 : 0.95);
  }) : null;
  var driver = null,
    driverPct = null;
  var candidates = [{
    key: "High utilization ≥80%",
    v: utilShare
  }, {
    key: "High DTI",
    v: dtiShare
  }, {
    key: "High LTV",
    v: ltvShare
  }].filter(function (x) {
    return x.v != null;
  });
  if (candidates.length) {
    candidates.sort(function (a, b) {
      return (b.v || 0) - (a.v || 0);
    });
    driver = candidates[0].key;
    driverPct = candidates[0].v;
  }
  var parts = [];
  parts.push("".concat(name, ": ").concat(hcshare == null ? "—" : (100 * hcshare).toFixed(1) + "%", " High+Critical."));
  if (driver) parts.push("Key driver: ".concat(driver, " at ").concat(driverPct == null ? "—" : (100 * driverPct).toFixed(1) + "%", " of book."));
  if (m.healthIndex != null) parts.push("Health ".concat(m.healthIndex, "."));
  if (m.defaultRate != null) parts.push("Observed default ".concat((100 * m.defaultRate).toFixed(1), "%."));
  return parts.join(" ");
}
function portfolioNarrative(byProduct, products) {
  if (!products.length) return "";
  var total = 0,
    hc = 0;
  var snippets = [];
  var worstP = null,
    worstShare = -1;
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var rows = byProduct[p] || [];
    if (!rows.length) continue;
    var rb = computeRiskBands(rows);
    var shareHC = rows.length ? ((rb.counts.High || 0) + (rb.counts.Critical || 0)) / rows.length : 0;
    var snip = productNarrative(p, rows);
    snippets.push(snip);
    total += rows.length;
    hc += (rb.counts.High || 0) + (rb.counts.Critical || 0);
    if (shareHC > worstShare) {
      worstShare = shareHC;
      worstP = p;
    }
  }
  var portfolioHC = total ? hc / total : null;
  var head = "We\u2019re estimating who is most likely to hit payment trouble soon using leading indicators (DTI, LTV, FICO, utilization, inquiries, derog/delinquency). Accounts are banded into Low/Medium/High/Critical within each product to prioritize action.";
  var tail = "Right now, High+Critical is ".concat(portfolioHC == null ? "—" : (100 * portfolioHC).toFixed(1) + "%", " across the portfolio").concat(worstP ? ", with the highest concentration in ".concat(worstP) : "", ".");
  return head + " " + tail + "\n• " + snippets.join("\n• ");
}

/** ---------------------- RECOMMENDATIONS ENGINE ---------------------- **/
function stressShares(rows) {
  var names = ["affordability_stress", "collateral_stress", "credit_stress", "inquiry_stress", "card_high_utilization", "pl_high_dti", "vehicle_high_ltv", "mortgage_high_ltv", "mortgage_high_debtinc"];
  var cols = Object.keys(rows[0] || {});
  var present = names.map(function (n) {
    return cols.find(function (c) {
      return c.toLowerCase() === n.toLowerCase();
    });
  }).filter(Boolean);
  var out = [];
  var _iterator3 = _createForOfIteratorHelper(present),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var c = _step3.value;
      var n = 0,
        k = 0;
      for (var i = 0; i < rows.length; i++) {
        var v = Number(rows[i][c]);
        if (Number.isFinite(v)) {
          n++;
          if (v >= 0.5) k++;
        }
      }
      out.push({
        name: c,
        share: n ? k / n : null
      });
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  out.sort(function (a, b) {
    var _b$share, _a$share;
    return ((_b$share = b.share) !== null && _b$share !== void 0 ? _b$share : -1) - ((_a$share = a.share) !== null && _a$share !== void 0 ? _a$share : -1);
  });
  return out;
}
function recommendFor(product, rows) {
  var shares = stressShares(rows);
  var top = shares.length ? shares[0] : null;
  var recs = [];
  var add = function add(title, when, actions, example, owners, kpis) {
    return recs.push({
      title: title,
      when: when,
      actions: actions,
      example: example,
      owners: owners,
      kpis: kpis
    });
  };
  function ex(line) {
    return "Agent: ".concat(line, "\nCustomer: *Yes, I can do that.*");
  }
  var is = function is(flag) {
    return !!(top && top.name.toLowerCase() === flag.toLowerCase());
  };
  if (product === "Credit Card") {
    if (is("card_high_utilization") || is("affordability_stress")) {
      add("Utilization relief & installment conversion", "High/Critical with utilization ≥80% or affordability stress", ["Temporary APR/fee relief (3–6mo)", "Convert part of balance to installment plan", "Autopay enrollment + due date alignment"], ex("We can reduce your interest and set a fixed monthly plan for the next few months to help you get back on track. Shall we review the plan that lowers your payment by ~20%?"), ["Cards Product", "Collections"], ["30/60D cure", "Utilization ↓", "NCL"]);
    }
    if (is("inquiry_stress") || is("credit_stress")) {
      add("ID/fraud hygiene + credit controls", "High inquiry spikes or recent FICO drop", ["Soft ID checks", "Pause line increases", "Behavioral alerts at 70/80/90% util"], ex("We noticed recent credit activity. For your safety, we’ll verify a few details and help set alerts to avoid over‑utilization."), ["Risk Ops", "Cards Product"], ["Fraud clears", "Complaints", "Utilization stability"]);
    }
  }
  if (product === "Personal Loan") {
    if (is("pl_high_dti") || is("affordability_stress")) {
      add("Payment relief & term extension", "High/Critical with DTI ≥45%", ["Skip‑a‑pay (1x)", "6–12mo term extension", "Temporary payment reduction"], ex("We can extend your term so your monthly payment drops for the next few months. Would a payment that’s ~$75 lower help right now?"), ["PL Servicing"], ["Cure %", "Roll→90+", "Severity"]);
    }
    add("Refi screen for stable payers", "Clean last 6 payments and income stable", ["Offer rate/term refi to reduce payment"], ex("You qualify to lower your monthly by refinancing to a longer term. Want me to run the numbers?"), ["Originations"], ["Refi uptake", "Payment‑to‑income"]);
  }
  if (product === "Vehicle Loan") {
    if (is("vehicle_high_ltv") || is("collateral_stress")) {
      add("Deferral/extension & collateral hygiene", "High/Critical with LTV ≥100%", ["1–2 month deferral", "Add months to back of term", "Insurance/GAP review"], ex("We can defer your next payment and add a month at the end of the loan. Shall we set that up today?"), ["Auto Servicing", "Loss‑Mit"], ["Repo avoidance", "Cure to current", "Severity"]);
    }
  }
  if (product === "Mortgage") {
    if (is("mortgage_high_debtinc") || is("mortgage_high_ltv") || is("affordability_stress")) {
      add("Loss‑mit waterfall (repay → forbear → mod)", "High/Critical with DTI ≥43–50% and/or LTV ≥95%", ["Short repayment plan", "3–6mo forbearance", "Rate/term modification; capitalized arrears"], ex("You may qualify for a short forbearance or a modification that lowers your payment. Can I evaluate you now?"), ["Mortgage Servicing", "Loss‑Mit"], ["90‑day cure", "Mod success", "Re‑default 6/12m"]);
      add("Escrow/shortage review", "Payment jump due to taxes/insurance", ["Escrow analysis", "Catch‑up schedule"], ex("We’ll review your escrow change and set a manageable catch‑up schedule so the payment fits your budget."), ["Servicing"], ["Complaints", "Cure %"]);
    }
  }
  if (!recs.length) {
    add("Monitor & light nudges", "Medium band without clear driver", ["Spending alerts", "Payment reminders"], ex("We’ll send helpful reminders ahead of due dates and spending alerts."), ["Servicing"], ["Engagement", "DPD reduction"]);
  }
  var driver = top ? {
    name: top.name,
    share: top.share
  } : null;
  return {
    driver: driver,
    recs: recs
  };
}
function suggestActionForRow(product, row) {
  var _get, _get2;
  var get = function get(name) {
    var c = Object.keys(row).find(function (k) {
      return k.toLowerCase() === name.toLowerCase();
    });
    return c ? Number(row[c]) : null;
  };
  var util = get("card_high_utilization");
  var dtiPL = (_get = get("pl_high_dti")) !== null && _get !== void 0 ? _get : get("mortgage_high_debtinc");
  var ltvAuto = (_get2 = get("vehicle_high_ltv")) !== null && _get2 !== void 0 ? _get2 : get("mortgage_high_ltv");
  var inq = get("inquiry_stress");
  var ficoStress = get("credit_stress");
  if (product === "Credit Card" && util >= 0.5) return "APR relief / Installment plan";
  if (product === "Personal Loan" && dtiPL >= 0.5) return "Skip‑a‑pay / Term extension";
  if (product === "Vehicle Loan" && ltvAuto >= 0.5) return "Deferral / Extension";
  if (product === "Mortgage" && (dtiPL >= 0.5 || ltvAuto >= 0.5)) return "Repay/Forbear/Mod eval";
  if (inq >= 0.5 || ficoStress >= 0.5) return "ID checks & controls";
  return "Monitor & nudge";
}

/** ---------------------- PRODUCT CARD ---------------------- **/
function ProductCard(_ref) {
  var _m$utilization, _mean, _m$dti, _mean2, _m$ltv, _m$fico, _m$ltv2, _m$dti2;
  var name = _ref.name,
    rows = _ref.rows,
    onDetail = _ref.onDetail,
    onReco = _ref.onReco;
  var risk = useMemo(function () {
    return computeRiskBands(rows);
  }, [rows]);
  var m = useMemo(function () {
    return computeHealth(rows);
  }, [rows]);
  var counts = risk.counts || {
    Low: 0,
    Medium: 0,
    High: 0,
    Critical: 0
  };
  var total = rows.length;
  var cols = Object.keys(rows[0] || {});
  var get = function get(key) {
    return cols.find(function (c) {
      return c.toLowerCase() === key.toLowerCase();
    });
  };
  var utilCol = get("utilization_ratio");
  var dtiCol = get("dti");
  var ltvCol = get("ltv");
  var ficoCol = get("fico");
  var inqCol = get("inquiry_rate") || get("ninq");
  var shareHighUtil = utilCol ? share(rows, utilCol, function (v) {
    return v >= 0.80;
  }) : null;
  var shareHighDTI = dtiCol ? share(rows, dtiCol, function (v_0) {
    return v_0 >= (name === "Mortgage" ? 0.43 : 0.45);
  }) : null;
  var shareHighLTV = ltvCol ? share(rows, ltvCol, function (v_1) {
    return v_1 >= (name === "Vehicle Loan" ? 1.00 : 0.95);
  }) : null;
  var dist = function () {
    if (name === "Credit Card" && utilCol) {
      var values = rows.map(function (r) {
        return r[utilCol];
      });
      return {
        label: "Utilization distribution",
        values: values,
        thresholds: [0, 0.2, 0.4, 0.6, 0.8, 1.0, Infinity],
        labels: ["<20%", "20–40", "40–60", "60–80", "80–100", "100%+"]
      };
    }
    if ((name === "Vehicle Loan" || name === "Mortgage") && ltvCol) {
      var values_0 = rows.map(function (r_0) {
        return r_0[ltvCol];
      });
      return {
        label: "LTV distribution",
        values: values_0,
        thresholds: [0, 0.6, 0.8, 0.9, 1.0, 1.2, Infinity],
        labels: ["<0.6", "0.6–0.8", "0.8–0.9", "0.9–1.0", "1.0–1.2", ">1.2"]
      };
    }
    if (dtiCol) {
      var values_1 = rows.map(function (r_1) {
        return r_1[dtiCol];
      });
      return {
        label: "DTI distribution",
        values: values_1,
        thresholds: [0, 0.2, 0.3, 0.4, 0.5, 0.6, Infinity],
        labels: ["<0.2", "0.2–0.3", "0.3–0.4", "0.4–0.5", "0.5–0.6", ">0.6"]
      };
    }
    return null;
  }();
  var narrative = useMemo(function () {
    return productNarrative(name, rows);
  }, [name, rows]);
  return /*#__PURE__*/_jsxs(Card, {
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between mb-2",
      children: [/*#__PURE__*/_jsx("div", {
        className: "text-lg font-semibold",
        children: name
      }), /*#__PURE__*/_jsxs("div", {
        className: "text-sm text-[#665]",
        children: ["Accounts: ", /*#__PURE__*/_jsx("b", {
          children: total.toLocaleString()
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-4 gap-3 mb-3",
      children: [/*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665]",
          children: "Health Index"
        }), /*#__PURE__*/_jsx("div", {
          className: "text-2xl",
          children: m.healthIndex
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665]",
          children: "Default Rate"
        }), /*#__PURE__*/_jsx("div", {
          className: "text-2xl",
          children: m.defaultRate == null ? "—" : (100 * m.defaultRate).toFixed(1) + "%"
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665]",
          children: "Avg DTI"
        }), /*#__PURE__*/_jsx("div", {
          className: "text-2xl",
          children: m.dti == null ? "—" : m.dti.toFixed(2)
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665]",
          children: "Avg FICO"
        }), /*#__PURE__*/_jsx("div", {
          className: "text-2xl",
          children: m.fico == null ? "—" : m.fico.toFixed(0)
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-2 gap-4",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-sm font-medium mb-1",
          children: "EWS\u2011style Band Mix"
        }), /*#__PURE__*/_jsx(BandsBar, {
          counts: counts
        }), /*#__PURE__*/_jsxs("div", {
          className: "text-xs text-[#665] mt-1",
          children: ["Low ", counts.Low || 0, " \u2022 Medium ", counts.Medium || 0, " \u2022 High ", counts.High || 0, " \u2022 Critical ", counts.Critical || 0]
        }), dist && /*#__PURE__*/_jsxs("div", {
          className: "mt-3",
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-sm font-medium mb-1",
            children: dist.label
          }), /*#__PURE__*/_jsx(BucketBar, {
            values: dist.values,
            thresholds: dist.thresholds,
            labels: dist.labels
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-sm font-medium mb-1",
          children: "Product\u2011specific Highlights"
        }), name === "Credit Card" && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(Bar, {
            label: "Avg Utilization",
            value: (_m$utilization = m.utilization) !== null && _m$utilization !== void 0 ? _m$utilization : null,
            max: 1
          }), inqCol && /*#__PURE__*/_jsx(Bar, {
            label: "Avg Inquiry Rate",
            value: (_mean = mean(rows.map(function (r_2) {
              return r_2[inqCol];
            }) || [])) !== null && _mean !== void 0 ? _mean : null,
            max: 0.5
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665] mt-1",
            children: ["High Utilization \u226580%: ", /*#__PURE__*/_jsx("b", {
              children: pct(shareHighUtil)
            })]
          })]
        }), name === "Personal Loan" && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(Bar, {
            label: "Avg DTI",
            value: (_m$dti = m.dti) !== null && _m$dti !== void 0 ? _m$dti : null,
            max: 1
          }), inqCol && /*#__PURE__*/_jsx(Bar, {
            label: "Avg Inquiry Rate",
            value: (_mean2 = mean(rows.map(function (r_3) {
              return r_3[inqCol];
            }) || [])) !== null && _mean2 !== void 0 ? _mean2 : null,
            max: 0.5
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665] mt-1",
            children: ["High DTI \u226545%: ", /*#__PURE__*/_jsx("b", {
              children: pct(shareHighDTI)
            })]
          })]
        }), name === "Vehicle Loan" && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(Bar, {
            label: "Avg LTV",
            value: (_m$ltv = m.ltv) !== null && _m$ltv !== void 0 ? _m$ltv : null,
            max: 1.2
          }), /*#__PURE__*/_jsx(Bar, {
            label: "Avg FICO",
            value: (_m$fico = m.fico) !== null && _m$fico !== void 0 ? _m$fico : null,
            max: 850
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665] mt-1",
            children: ["High LTV \u2265100%: ", /*#__PURE__*/_jsx("b", {
              children: pct(shareHighLTV)
            })]
          })]
        }), name === "Mortgage" && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(Bar, {
            label: "Avg LTV",
            value: (_m$ltv2 = m.ltv) !== null && _m$ltv2 !== void 0 ? _m$ltv2 : null,
            max: 1.2
          }), /*#__PURE__*/_jsx(Bar, {
            label: "Avg DTI (Debt\u2011to\u2011Income)",
            value: (_m$dti2 = m.dti) !== null && _m$dti2 !== void 0 ? _m$dti2 : null,
            max: 1
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665] mt-1",
            children: ["High LTV \u226595%: ", /*#__PURE__*/_jsx("b", {
              children: pct(shareHighLTV)
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665]",
            children: ["High DTI \u226543%: ", /*#__PURE__*/_jsx("b", {
              children: pct(shareHighDTI)
            })]
          })]
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "mt-3 bg-[#F9F8F6] border border-[#E7E2DD] rounded-xl p-3",
      children: [/*#__PURE__*/_jsx("div", {
        className: "text-sm font-medium mb-1",
        children: "Product Narrative"
      }), /*#__PURE__*/_jsx("div", {
        className: "text-sm text-[#333] leading-5",
        children: narrative
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex gap-2 mt-3",
      children: [/*#__PURE__*/_jsx("button", {
        onClick: onDetail,
        className: "text-xs underline text-[#0E4147]",
        children: "View details \u2192"
      }), /*#__PURE__*/_jsx("button", {
        onClick: onReco,
        className: "text-xs underline text-[#0E4147]",
        children: "Recommendations \u2192"
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "text-xs text-[#665] mt-3",
      children: "Bands are per\u2011product quantiles; distributions and thresholds are tailored to each product."
    })]
  });
}

/** ---------------------- DRILL‑DOWN (DETAIL) ---------------------- **/
function ProductDetail(t0) {
  var $ = _c(116);
  var name = t0.name,
    rows = t0.rows,
    onBack = t0.onBack;
  var t1;
  var t2;
  if ($[0] !== rows) {
    t2 = computeRiskBands(rows);
    $[0] = rows;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  t1 = t2;
  var rb = t1;
  var t3;
  var t4;
  if ($[2] !== rows) {
    t4 = computeHealth(rows);
    $[2] = rows;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  t3 = t4;
  var m = t3;
  var t5;
  if ($[4] !== rows) {
    t5 = findCol(rows, "utilization_ratio");
    $[4] = rows;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  var utilCol = t5;
  var t6;
  if ($[6] !== rows) {
    t6 = findCol(rows, "dti");
    $[6] = rows;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  var dtiCol = t6;
  var t7;
  if ($[8] !== rows) {
    t7 = findCol(rows, "ltv");
    $[8] = rows;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  var ltvCol = t7;
  var t8;
  if ($[10] !== rows) {
    t8 = findCol(rows, "fico");
    $[10] = rows;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  var ficoCol = t8;
  var hcshare = rows.length ? ((rb.counts.High || 0) + (rb.counts.Critical || 0)) / rows.length : null;
  stressShares(rows).slice(0, 5);
  var t9;
  if ($[12] !== name || $[13] !== rb.bands || $[14] !== rows) {
    t9 = function ExportProduct() {
      var cols = Object.keys(rows[0] || {});
      var header = ["account_id", "risk_band", "product"].concat(_toConsumableArray(cols.filter(_temp6)));
      var lines = [header.join(",")];
      var _loop3 = function _loop3() {
        var r = rows[i];
        lines.push([r[findCol(rows, "account_id")], rb.bands[i] || "", name].concat(_toConsumableArray(header.slice(3).map(function (c_0) {
          var _r$c_;
          return (_r$c_ = r[c_0]) !== null && _r$c_ !== void 0 ? _r$c_ : "";
        }))).join(","));
      };
      for (var i = 0; i < rows.length; i++) {
        _loop3();
      }
      var csv = lines.join("\n");
      var blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      var safe = name.toLowerCase().split(" ").join("_");
      a.download = "".concat(safe, "_detail.csv");
      a.click();
      URL.revokeObjectURL(url);
    };
    $[12] = name;
    $[13] = rb.bands;
    $[14] = rows;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  var ExportProduct = t9;
  var distBlocks;
  if ($[16] !== dtiCol || $[17] !== ficoCol || $[18] !== ltvCol || $[19] !== name || $[20] !== rows || $[21] !== utilCol) {
    distBlocks = [];
    if (name === "Credit Card" && utilCol) {
      var _t2;
      if ($[23] !== rows || $[24] !== utilCol) {
        var _t3;
        if ($[26] !== utilCol) {
          _t3 = function _t3(r_0) {
            return r_0[utilCol];
          };
          $[26] = utilCol;
          $[27] = _t3;
        } else {
          _t3 = $[27];
        }
        _t2 = rows.map(_t3);
        $[23] = rows;
        $[24] = utilCol;
        $[25] = _t2;
      } else {
        _t2 = $[25];
      }
      var _t4;
      var _t5;
      if ($[28] === Symbol["for"]("react.memo_cache_sentinel")) {
        _t4 = [0, 0.2, 0.4, 0.6, 0.8, 1, Infinity];
        _t5 = ["<20%", "20\u201340", "40\u201360", "60\u201380", "80\u2013100", "100%+"];
        $[28] = _t4;
        $[29] = _t5;
      } else {
        _t4 = $[28];
        _t5 = $[29];
      }
      var _t6;
      if ($[30] !== _t2) {
        _t6 = {
          label: "Utilization distribution",
          values: _t2,
          thresholds: _t4,
          labels: _t5
        };
        $[30] = _t2;
        $[31] = _t6;
      } else {
        _t6 = $[31];
      }
      distBlocks.push(_t6);
    }
    if ((name === "Vehicle Loan" || name === "Mortgage") && ltvCol) {
      var _t7;
      if ($[32] !== ltvCol || $[33] !== rows) {
        var _t8;
        if ($[35] !== ltvCol) {
          _t8 = function _t8(r_1) {
            return r_1[ltvCol];
          };
          $[35] = ltvCol;
          $[36] = _t8;
        } else {
          _t8 = $[36];
        }
        _t7 = rows.map(_t8);
        $[32] = ltvCol;
        $[33] = rows;
        $[34] = _t7;
      } else {
        _t7 = $[34];
      }
      var _t9;
      var _t10;
      if ($[37] === Symbol["for"]("react.memo_cache_sentinel")) {
        _t9 = [0, 0.6, 0.8, 0.9, 1, 1.2, Infinity];
        _t10 = ["<0.6", "0.6\u20130.8", "0.8\u20130.9", "0.9\u20131.0", "1.0\u20131.2", ">1.2"];
        $[37] = _t9;
        $[38] = _t10;
      } else {
        _t9 = $[37];
        _t10 = $[38];
      }
      var _t11;
      if ($[39] !== _t7) {
        _t11 = {
          label: "LTV distribution",
          values: _t7,
          thresholds: _t9,
          labels: _t10
        };
        $[39] = _t7;
        $[40] = _t11;
      } else {
        _t11 = $[40];
      }
      distBlocks.push(_t11);
    }
    if (dtiCol) {
      var _t12;
      if ($[41] !== dtiCol || $[42] !== rows) {
        var _t13;
        if ($[44] !== dtiCol) {
          _t13 = function _t13(r_2) {
            return r_2[dtiCol];
          };
          $[44] = dtiCol;
          $[45] = _t13;
        } else {
          _t13 = $[45];
        }
        _t12 = rows.map(_t13);
        $[41] = dtiCol;
        $[42] = rows;
        $[43] = _t12;
      } else {
        _t12 = $[43];
      }
      var _t14;
      var _t15;
      if ($[46] === Symbol["for"]("react.memo_cache_sentinel")) {
        _t14 = [0, 0.2, 0.3, 0.4, 0.5, 0.6, Infinity];
        _t15 = ["<0.2", "0.2\u20130.3", "0.3\u20130.4", "0.4\u20130.5", "0.5\u20130.6", ">0.6"];
        $[46] = _t14;
        $[47] = _t15;
      } else {
        _t14 = $[46];
        _t15 = $[47];
      }
      var _t16;
      if ($[48] !== _t12) {
        _t16 = {
          label: "DTI distribution",
          values: _t12,
          thresholds: _t14,
          labels: _t15
        };
        $[48] = _t12;
        $[49] = _t16;
      } else {
        _t16 = $[49];
      }
      distBlocks.push(_t16);
    }
    if (ficoCol) {
      var _t17;
      if ($[50] !== ficoCol || $[51] !== rows) {
        var _t18;
        if ($[53] !== ficoCol) {
          _t18 = function _t18(r_3) {
            return r_3[ficoCol];
          };
          $[53] = ficoCol;
          $[54] = _t18;
        } else {
          _t18 = $[54];
        }
        _t17 = rows.map(_t18);
        $[50] = ficoCol;
        $[51] = rows;
        $[52] = _t17;
      } else {
        _t17 = $[52];
      }
      var _t19;
      var _t20;
      if ($[55] === Symbol["for"]("react.memo_cache_sentinel")) {
        _t19 = [0, 580, 620, 660, 700, 740, 780, 1000];
        _t20 = ["<580", "580\u2013620", "620\u2013660", "660\u2013700", "700\u2013740", "740\u2013780", "780+"];
        $[55] = _t19;
        $[56] = _t20;
      } else {
        _t19 = $[55];
        _t20 = $[56];
      }
      var _t21;
      if ($[57] !== _t17) {
        _t21 = {
          label: "FICO distribution",
          values: _t17,
          thresholds: _t19,
          labels: _t20
        };
        $[57] = _t17;
        $[58] = _t21;
      } else {
        _t21 = $[58];
      }
      distBlocks.push(_t21);
    }
    $[16] = dtiCol;
    $[17] = ficoCol;
    $[18] = ltvCol;
    $[19] = name;
    $[20] = rows;
    $[21] = utilCol;
    $[22] = distBlocks;
  } else {
    distBlocks = $[22];
  }
  var t10;
  if ($[59] !== name) {
    t10 = /*#__PURE__*/_jsxs("div", {
      className: "text-xl font-semibold",
      children: [name, " \u2013 Drill\u2011down"]
    });
    $[59] = name;
    $[60] = t10;
  } else {
    t10 = $[60];
  }
  var t11;
  if ($[61] !== onBack) {
    t11 = /*#__PURE__*/_jsx("button", {
      className: "px-3 py-2 border rounded-xl bg-white",
      onClick: onBack,
      children: "\u2190 Back to overview"
    });
    $[61] = onBack;
    $[62] = t11;
  } else {
    t11 = $[62];
  }
  var t12;
  if ($[63] !== ExportProduct) {
    t12 = /*#__PURE__*/_jsx("button", {
      className: "px-3 py-2 border rounded-xl bg-white",
      onClick: ExportProduct,
      children: "Export detail CSV"
    });
    $[63] = ExportProduct;
    $[64] = t12;
  } else {
    t12 = $[64];
  }
  var t13;
  if ($[65] !== t11 || $[66] !== t12) {
    t13 = /*#__PURE__*/_jsxs("div", {
      className: "flex gap-2",
      children: [t11, t12]
    });
    $[65] = t11;
    $[66] = t12;
    $[67] = t13;
  } else {
    t13 = $[67];
  }
  var t14;
  if ($[68] !== t10 || $[69] !== t13) {
    t14 = /*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between mb-3",
      children: [t10, t13]
    });
    $[68] = t10;
    $[69] = t13;
    $[70] = t14;
  } else {
    t14 = $[70];
  }
  var t15;
  if ($[71] === Symbol["for"]("react.memo_cache_sentinel")) {
    t15 = /*#__PURE__*/_jsx("div", {
      className: "text-xs text-[#665]",
      children: "Accounts"
    });
    $[71] = t15;
  } else {
    t15 = $[71];
  }
  var t16;
  if ($[72] !== rows.length) {
    t16 = rows.length.toLocaleString();
    $[72] = rows.length;
    $[73] = t16;
  } else {
    t16 = $[73];
  }
  var t17;
  if ($[74] !== t16) {
    t17 = /*#__PURE__*/_jsxs(Card, {
      children: [t15, /*#__PURE__*/_jsx("div", {
        className: "text-2xl",
        children: t16
      })]
    });
    $[74] = t16;
    $[75] = t17;
  } else {
    t17 = $[75];
  }
  var t18;
  if ($[76] === Symbol["for"]("react.memo_cache_sentinel")) {
    t18 = /*#__PURE__*/_jsx("div", {
      className: "text-xs text-[#665]",
      children: "Health Index"
    });
    $[76] = t18;
  } else {
    t18 = $[76];
  }
  var t19 = m.healthIndex == null ? "\u2014" : m.healthIndex;
  var t20;
  if ($[77] !== t19) {
    t20 = /*#__PURE__*/_jsxs(Card, {
      children: [t18, /*#__PURE__*/_jsx("div", {
        className: "text-2xl",
        children: t19
      })]
    });
    $[77] = t19;
    $[78] = t20;
  } else {
    t20 = $[78];
  }
  var t21;
  if ($[79] === Symbol["for"]("react.memo_cache_sentinel")) {
    t21 = /*#__PURE__*/_jsx("div", {
      className: "text-xs text-[#665]",
      children: "High+Critical"
    });
    $[79] = t21;
  } else {
    t21 = $[79];
  }
  var t22 = hcshare == null ? "\u2014" : (100 * hcshare).toFixed(1) + "%";
  var t23;
  if ($[80] !== t22) {
    t23 = /*#__PURE__*/_jsxs(Card, {
      children: [t21, /*#__PURE__*/_jsx("div", {
        className: "text-2xl",
        children: t22
      })]
    });
    $[80] = t22;
    $[81] = t23;
  } else {
    t23 = $[81];
  }
  var t24;
  if ($[82] === Symbol["for"]("react.memo_cache_sentinel")) {
    t24 = /*#__PURE__*/_jsx("div", {
      className: "text-xs text-[#665]",
      children: "Observed Default"
    });
    $[82] = t24;
  } else {
    t24 = $[82];
  }
  var t25 = m.defaultRate == null ? "\u2014" : (100 * m.defaultRate).toFixed(1) + "%";
  var t26;
  if ($[83] !== t25) {
    t26 = /*#__PURE__*/_jsxs(Card, {
      children: [t24, /*#__PURE__*/_jsx("div", {
        className: "text-2xl",
        children: t25
      })]
    });
    $[83] = t25;
    $[84] = t26;
  } else {
    t26 = $[84];
  }
  var t27;
  if ($[85] !== t17 || $[86] !== t20 || $[87] !== t23 || $[88] !== t26) {
    t27 = /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-4 gap-3 mb-4",
      children: [t17, t20, t23, t26]
    });
    $[85] = t17;
    $[86] = t20;
    $[87] = t23;
    $[88] = t26;
    $[89] = t27;
  } else {
    t27 = $[89];
  }
  var t28;
  if ($[90] === Symbol["for"]("react.memo_cache_sentinel")) {
    t28 = /*#__PURE__*/_jsx("div", {
      className: "text-sm font-medium mb-1",
      children: "Risk band mix"
    });
    $[90] = t28;
  } else {
    t28 = $[90];
  }
  var t29;
  if ($[91] !== rb.counts) {
    t29 = /*#__PURE__*/_jsx(BandsBar, {
      counts: rb.counts
    });
    $[91] = rb.counts;
    $[92] = t29;
  } else {
    t29 = $[92];
  }
  var t30 = rb.counts.Low || 0;
  var t31 = rb.counts.Medium || 0;
  var t32 = rb.counts.High || 0;
  var t33 = rb.counts.Critical || 0;
  var t34;
  if ($[93] !== t30 || $[94] !== t31 || $[95] !== t32 || $[96] !== t33) {
    t34 = /*#__PURE__*/_jsxs("div", {
      className: "text-xs text-[#665] mt-1",
      children: ["Low ", t30, " \u2022 Medium ", t31, " \u2022 High ", t32, " \u2022 Critical ", t33]
    });
    $[93] = t30;
    $[94] = t31;
    $[95] = t32;
    $[96] = t33;
    $[97] = t34;
  } else {
    t34 = $[97];
  }
  var t35;
  if ($[98] !== t29 || $[99] !== t34) {
    t35 = /*#__PURE__*/_jsxs(Card, {
      children: [t28, t29, t34]
    });
    $[98] = t29;
    $[99] = t34;
    $[100] = t35;
  } else {
    t35 = $[100];
  }
  var t36;
  if ($[101] === Symbol["for"]("react.memo_cache_sentinel")) {
    t36 = /*#__PURE__*/_jsx("div", {
      className: "text-sm font-medium mb-1",
      children: "Top stress flags"
    });
    $[101] = t36;
  } else {
    t36 = $[101];
  }
  var t37;
  if ($[102] !== rows) {
    t37 = stressShares(rows).slice(0, 5).map(_temp7);
    $[102] = rows;
    $[103] = t37;
  } else {
    t37 = $[103];
  }
  var t38;
  if ($[104] !== t37) {
    t38 = /*#__PURE__*/_jsxs(Card, {
      children: [t36, /*#__PURE__*/_jsx("ul", {
        className: "text-sm",
        children: t37
      })]
    });
    $[104] = t37;
    $[105] = t38;
  } else {
    t38 = $[105];
  }
  var t39;
  if ($[106] !== t35 || $[107] !== t38) {
    t39 = /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",
      children: [t35, t38]
    });
    $[106] = t35;
    $[107] = t38;
    $[108] = t39;
  } else {
    t39 = $[108];
  }
  var t40;
  if ($[109] !== distBlocks) {
    t40 = /*#__PURE__*/_jsx("div", {
      className: "grid grid-cols-1 md:grid-cols-2 gap-4",
      children: distBlocks.map(_temp8)
    });
    $[109] = distBlocks;
    $[110] = t40;
  } else {
    t40 = $[110];
  }
  var t41;
  if ($[111] !== t14 || $[112] !== t27 || $[113] !== t39 || $[114] !== t40) {
    t41 = /*#__PURE__*/_jsxs("div", {
      children: [t14, t27, t39, t40]
    });
    $[111] = t14;
    $[112] = t27;
    $[113] = t39;
    $[114] = t40;
    $[115] = t41;
  } else {
    t41 = $[115];
  }
  return t41;
}

/** ---------------------- PREDICTION MATH PAGE ---------------------- **/
function _temp8(d, i_0) {
  return /*#__PURE__*/_jsxs(Card, {
    children: [/*#__PURE__*/_jsx("div", {
      className: "text-sm font-medium mb-1",
      children: d.label
    }), /*#__PURE__*/_jsx(BucketBar, {
      values: d.values,
      thresholds: d.thresholds,
      labels: d.labels
    })]
  }, i_0);
}
function _temp7(s, idx) {
  return /*#__PURE__*/_jsxs("li", {
    className: "flex justify-between border-b last:border-b-0 py-1",
    children: [/*#__PURE__*/_jsx("span", {
      className: "capitalize",
      children: s.name.replaceAll("_", " ")
    }), /*#__PURE__*/_jsx("b", {
      children: s.share == null ? "\u2014" : (100 * s.share).toFixed(1) + "%"
    })]
  }, idx);
}
function _temp6(c) {
  return !["account_id", "product"].includes(c);
}
function PredictionMathPage(_ref2) {
  var byProduct = _ref2.byProduct,
    products = _ref2.products,
    onBack = _ref2.onBack;
  // pick default product: one with highest High+Critical share, else first
  var _useState = useState(function () {
      var best = null,
        bestShare = -1;
      for (var i = 0; i < products.length; i++) {
        var name = products[i];
        var rows = byProduct[name] || [];
        var rb = computeRiskBands(rows);
        var n = rows.length || 1;
        var _share = ((rb.counts.High || 0) + (rb.counts.Critical || 0)) / n;
        if (_share > bestShare) {
          bestShare = _share;
          best = name;
        }
      }
      return best || products[0] || null;
    }),
    _useState2 = _slicedToArray(_useState, 2),
    p = _useState2[0],
    setP = _useState2[1];
  var rows_0 = p && byProduct[p] || [];
  var rb_0 = useMemo(function () {
    return computeRiskBands(rows_0);
  }, [rows_0]);
  var m = useMemo(function () {
    return computeHealth(rows_0);
  }, [rows_0]);
  var feats = rb_0.presentFeatureKeys || [];
  var weights = rb_0.weights || {};
  var eqn = "risk_i = \u2211_f w_f \xB7 z_{i,f}";
  return /*#__PURE__*/_jsxs("div", {
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between mb-3",
      children: [/*#__PURE__*/_jsx("div", {
        className: "text-xl font-semibold",
        children: "Prediction Math \u2013 Methodology"
      }), /*#__PURE__*/_jsx("button", {
        className: "px-3 py-2 border rounded-xl bg-white",
        onClick: onBack,
        children: "\u2190 Back"
      })]
    }), /*#__PURE__*/_jsx(Card, {
      children: /*#__PURE__*/_jsxs("div", {
        className: "text-sm leading-6",
        children: [/*#__PURE__*/_jsx("div", {
          className: "font-medium mb-1",
          children: "What we predict"
        }), "We compute a ", /*#__PURE__*/_jsx("b", {
          children: "risk score"
        }), " per account and band accounts into ", /*#__PURE__*/_jsx("b", {
          children: "Low/Medium/High/Critical"
        }), " ", /*#__PURE__*/_jsx("i", {
          children: "within each product"
        }), ". Higher bands are early warning signals (EWS) for likely payment stress.", /*#__PURE__*/_jsx("div", {
          className: "font-medium mt-3 mb-1",
          children: "How the score is built"
        }), /*#__PURE__*/_jsxs("ol", {
          className: "list-decimal ml-5",
          children: [/*#__PURE__*/_jsxs("li", {
            children: [/*#__PURE__*/_jsx("b", {
              children: "Feature scaling:"
            }), " each numeric driver (e.g., DTI, LTV, utilization, FICO) is scaled per product to a 0\u20131 range using min\u2013max. For protective metrics like FICO we invert after scaling.", /*#__PURE__*/_jsxs("div", {
              className: "text-xs text-[#665] mt-1",
              children: ["z", /*#__PURE__*/_jsx("sub", {
                children: "i,f"
              }), " = (x", /*#__PURE__*/_jsx("sub", {
                children: "i,f"
              }), " \u2212 min", /*#__PURE__*/_jsx("sub", {
                children: "f"
              }), ")/(max", /*#__PURE__*/_jsx("sub", {
                children: "f"
              }), " \u2212 min", /*#__PURE__*/_jsx("sub", {
                children: "f"
              }), "), then inverted for FICO."]
            })]
          }), /*#__PURE__*/_jsxs("li", {
            className: "mt-2",
            children: [/*#__PURE__*/_jsx("b", {
              children: "Weighted sum:"
            }), " the risk score is a weighted sum of scaled features. Only features present in your master file are used, and weights are re\u2011normalized to sum to 1.", /*#__PURE__*/_jsx("div", {
              className: "text-xs text-[#665] mt-1",
              children: /*#__PURE__*/_jsx("code", {
                children: eqn
              })
            })]
          }), /*#__PURE__*/_jsxs("li", {
            className: "mt-2",
            children: [/*#__PURE__*/_jsx("b", {
              children: "Banding by quantiles:"
            }), " per product, we set thresholds at the live 50th/80th/90th percentiles of risk.", /*#__PURE__*/_jsx("div", {
              className: "text-xs text-[#665] mt-1",
              children: "Low < q50 \u2264 Medium < q80 \u2264 High < q90 \u2264 Critical"
            })]
          }), /*#__PURE__*/_jsxs("li", {
            className: "mt-2",
            children: [/*#__PURE__*/_jsx("b", {
              children: "Health Index (0\u2013100):"
            }), " blend of default rate proxy and scaled drivers: Health = round(100 \xD7 (1 \u2212 average risk components))."]
          })]
        })]
      })
    }), p && /*#__PURE__*/_jsxs("div", {
      className: "mt-4",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "flex items-center justify-between mb-2",
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-sm font-medium",
          children: "Live parameters for"
        }), /*#__PURE__*/_jsx("select", {
          className: "border rounded px-2 py-1",
          value: p,
          onChange: function onChange(e) {
            return setP(e.target.value);
          },
          children: products.map(function (name_0) {
            return /*#__PURE__*/_jsx("option", {
              value: name_0,
              children: name_0
            }, name_0);
          })
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-3 gap-3 mb-3",
        children: [/*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "Health Index (avg)"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: m.healthIndex == null ? "—" : m.healthIndex.toFixed(0)
          })]
        }), /*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "q50 / q80 / q90 (risk)"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: [rb_0.thresholds.q50, rb_0.thresholds.q80, rb_0.thresholds.q90].map(function (x) {
              return x == null ? "—" : x.toFixed(3);
            }).join("  •  ")
          })]
        }), /*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "High+Critical share"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: function () {
              var n_0 = rows_0.length || 1;
              var c = (rb_0.counts.High || 0) + (rb_0.counts.Critical || 0);
              return (100 * c / n_0).toFixed(1) + "%";
            }()
          })]
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-sm font-medium mb-2",
          children: "Feature weights in use"
        }), /*#__PURE__*/_jsxs("table", {
          className: "w-full text-sm",
          children: [/*#__PURE__*/_jsx("thead", {
            children: /*#__PURE__*/_jsxs("tr", {
              className: "text-left text-xs text-[#665]",
              children: [/*#__PURE__*/_jsx("th", {
                className: "py-1",
                children: "Feature"
              }), /*#__PURE__*/_jsx("th", {
                className: "py-1",
                children: "Weight"
              })]
            })
          }), /*#__PURE__*/_jsxs("tbody", {
            children: [feats.sort(function (a, b) {
              return (weights[b] || 0) - (weights[a] || 0);
            }).map(function (k) {
              return /*#__PURE__*/_jsxs("tr", {
                className: "border-t",
                children: [/*#__PURE__*/_jsx("td", {
                  className: "py-1 capitalize",
                  children: k.replaceAll('_', ' ')
                }), /*#__PURE__*/_jsxs("td", {
                  className: "py-1",
                  children: [((weights[k] || 0) * 100).toFixed(1), "%"]
                })]
              }, k);
            }), !feats.length && /*#__PURE__*/_jsx("tr", {
              children: /*#__PURE__*/_jsx("td", {
                colSpan: 2,
                className: "py-2 text-[#665]",
                children: "No driver columns found for this product in your file."
              })
            })]
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665] mt-2",
          children: "Weights auto\u2011normalize based on which columns exist in your master file."
        })]
      })]
    })]
  });
}

/** ---------------------- RECOMMENDATIONS PAGE ---------------------- **/
function RecommendationsPage(t0) {
  var $ = _c(30);
  var name = t0.name,
    rows = t0.rows,
    onBack = t0.onBack;
  var t1;
  var t2;
  if ($[0] !== name || $[1] !== rows) {
    t2 = recommendFor(name, rows);
    $[0] = name;
    $[1] = rows;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  t1 = t2;
  var _t22 = t1,
    driver = _t22.driver,
    recs = _t22.recs;
  var t3;
  if ($[3] !== driver || $[4] !== name || $[5] !== rows) {
    t3 = function ExportCalls() {
      var rb = computeRiskBands(rows);
      var header = ["account_id", "product", "risk_band", "top_reason", "recommended_action"];
      var lines = [header.join(",")];
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var id = r[findCol(rows, "account_id")];
        var reason = driver && driver.name ? driver.name : "\u2014";
        var action = suggestActionForRow(name, r);
        lines.push([id, name, rb.bands[i] || "", reason, action].join(","));
      }
      var csv = lines.join("\n");
      var blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      var safe = name.toLowerCase().split(" ").join("_");
      a.download = "".concat(safe, "_recommended_call_list.csv");
      a.click();
      URL.revokeObjectURL(url);
    };
    $[3] = driver;
    $[4] = name;
    $[5] = rows;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var ExportCalls = t3;
  var t4;
  if ($[7] !== name) {
    t4 = /*#__PURE__*/_jsxs("div", {
      className: "text-xl font-semibold",
      children: [name, " \u2013 Recommendations"]
    });
    $[7] = name;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  var t5;
  if ($[9] !== onBack) {
    t5 = /*#__PURE__*/_jsx("button", {
      className: "px-3 py-2 border rounded-xl bg-white",
      onClick: onBack,
      children: "\u2190 Back to overview"
    });
    $[9] = onBack;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  var t6;
  if ($[11] !== ExportCalls) {
    t6 = /*#__PURE__*/_jsx("button", {
      className: "px-3 py-2 border rounded-xl bg-white",
      onClick: ExportCalls,
      children: "Export Recommended Call List"
    });
    $[11] = ExportCalls;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  var t7;
  if ($[13] !== t5 || $[14] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      className: "flex gap-2",
      children: [t5, t6]
    });
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  var t8;
  if ($[16] !== t4 || $[17] !== t7) {
    t8 = /*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between mb-3",
      children: [t4, t7]
    });
    $[16] = t4;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  var t9;
  if ($[19] !== driver || $[20] !== name) {
    t9 = /*#__PURE__*/_jsx(Card, {
      children: /*#__PURE__*/_jsx("div", {
        className: "text-sm text-[#333]",
        children: driver ? /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsxs("div", {
            className: "font-medium mb-1",
            children: ["Top driver right now: ", /*#__PURE__*/_jsx("span", {
              className: "capitalize",
              children: driver.name.replaceAll("_", " ")
            }), " (", pct(driver.share), ")"]
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-xs text-[#665]",
            children: ["Recommendations are tailored to this driver and the EWS banding for ", name, "."]
          })]
        }) : /*#__PURE__*/_jsx("div", {
          className: "text-xs text-[#665]",
          children: "No obvious driver found; showing general playbook."
        })
      })
    });
    $[19] = driver;
    $[20] = name;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  var t10;
  if ($[22] !== recs) {
    t10 = recs.map(_temp12);
    $[22] = recs;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  var t11;
  if ($[24] !== t10) {
    t11 = /*#__PURE__*/_jsx("div", {
      className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-3",
      children: t10
    });
    $[24] = t10;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  var t12;
  if ($[26] !== t11 || $[27] !== t8 || $[28] !== t9) {
    t12 = /*#__PURE__*/_jsxs("div", {
      children: [t8, t9, t11]
    });
    $[26] = t11;
    $[27] = t8;
    $[28] = t9;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  return t12;
}

/** ---------------------- DASHBOARD ROOT ---------------------- **/
function _temp12(r_0, idx) {
  return /*#__PURE__*/_jsxs(Card, {
    children: [/*#__PURE__*/_jsx("div", {
      className: "text-sm font-medium mb-1",
      children: r_0.title
    }), /*#__PURE__*/_jsxs("div", {
      className: "text-xs text-[#665] mb-2",
      children: ["When to use: ", r_0.when]
    }), /*#__PURE__*/_jsx("ul", {
      className: "list-disc ml-5 text-sm mb-2",
      children: r_0.actions.map(_temp11)
    }), /*#__PURE__*/_jsxs("div", {
      className: "bg-[#F9F8F6] border border-[#E7E2DD] rounded-lg p-2 text-sm mb-2",
      children: [/*#__PURE__*/_jsx("div", {
        className: "font-medium mb-1",
        children: "Example outreach"
      }), /*#__PURE__*/_jsx("pre", {
        className: "whitespace-pre-wrap text-xs",
        children: r_0.example
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "text-xs text-[#665]",
      children: ["Owners: ", /*#__PURE__*/_jsx("b", {
        children: r_0.owners.join(", ")
      }), " \u2022 KPIs: ", /*#__PURE__*/_jsx("b", {
        children: r_0.kpis.join(", ")
      })]
    })]
  }, idx);
}
function _temp11(a_0, i_0) {
  return /*#__PURE__*/_jsx("li", {
    children: a_0
  }, i_0);
}
export default function LOBHealthDashboardMaster() {
  var _useState3 = useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    master = _useState4[0],
    setMaster = _useState4[1];
  var _useState5 = useState({}),
    _useState6 = _slicedToArray(_useState5, 2),
    byProduct = _useState6[0],
    setByProduct = _useState6[1];
  var _useState7 = useState([]),
    _useState8 = _slicedToArray(_useState7, 2),
    products = _useState8[0],
    setProducts = _useState8[1];
  var _useState9 = useState(""),
    _useState10 = _slicedToArray(_useState9, 2),
    error = _useState10[0],
    setError = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    selected = _useState12[0],
    setSelected = _useState12[1]; // product name for detail/reco
  var _useState13 = useState('overview'),
    _useState14 = _slicedToArray(_useState13, 2),
    panel = _useState14[0],
    setPanel = _useState14[1]; // 'overview' | 'detail' | 'reco' | 'math'

  function onFile(e) {
    var _e$target$files;
    setError("");
    var f = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
    if (!f) return;
    f.text().then(function (txt) {
      try {
        var rows = parseCSV(txt);
        if (!rows.length) throw new Error("Empty CSV");
        var cols = Object.keys(rows[0]).map(function (c) {
          return c.toLowerCase();
        });
        if (!cols.includes("product") || !cols.includes("account_id") || !cols.includes("default_flag")) {
          throw new Error("Missing required columns: product, account_id, default_flag");
        }
        var map = {};
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          var prodKey = Object.keys(r).find(function (k) {
            return k.toLowerCase() === "product";
          });
          var prod = r[prodKey] || "Unknown";
          if (!map[prod]) map[prod] = [];
          map[prod].push(r);
        }
        setMaster(rows);
        setByProduct(map);
        setProducts(Object.keys(map));
        setSelected(null);
        setPanel('overview');
      } catch (err) {
        setError(err.message || "Could not parse CSV");
      }
    })["catch"](function () {
      return setError("Could not read file");
    });
  }
  var portfolio = useMemo(function () {
    if (!master.length) return {
      total: 0,
      healthIndex: null,
      hcShare: null
    };
    var total = 0,
      hc = 0,
      healthSum = 0;
    for (var i_0 = 0; i_0 < products.length; i_0++) {
      var p = products[i_0];
      var rows_0 = byProduct[p] || [];
      var rb = computeRiskBands(rows_0);
      var m = computeHealth(rows_0);
      total += rows_0.length;
      hc += (rb.counts.High || 0) + (rb.counts.Critical || 0);
      healthSum += (m.healthIndex || 0) * rows_0.length;
    }
    return {
      total: total,
      healthIndex: total ? healthSum / total : null,
      hcShare: total ? hc / total : null
    };
  }, [master, byProduct, products]);
  var execNarrative = useMemo(function () {
    return portfolioNarrative(byProduct, products);
  }, [byProduct, products]);
  function exportSummary() {
    if (!products.length) return;
    var header = ["Product", "Accounts", "HealthIndex", "DefaultRate", "HighCriticalShare"];
    var lines = [header.join(",")];
    for (var i_1 = 0; i_1 < products.length; i_1++) {
      var _m_0$defaultRate;
      var p_0 = products[i_1];
      var rows_1 = byProduct[p_0] || [];
      var rb_0 = computeRiskBands(rows_1);
      var m_0 = computeHealth(rows_1);
      var hcshare = rows_1.length ? ((rb_0.counts.High || 0) + (rb_0.counts.Critical || 0)) / rows_1.length : null;
      lines.push([p_0, rows_1.length, m_0.healthIndex, (_m_0$defaultRate = m_0.defaultRate) !== null && _m_0$defaultRate !== void 0 ? _m_0$defaultRate : "", hcshare !== null && hcshare !== void 0 ? hcshare : ""].join(","));
    }
    var csv = lines.join("\n");
    var blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "lob_business_health_summary.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "p-4",
    style: {
      background: "#F5F3F0"
    },
    children: [/*#__PURE__*/_jsxs("div", {
      className: "rounded-2xl p-5 mb-3",
      style: {
        background: "linear-gradient(180deg,#165E63,#0E4147)"
      },
      children: [/*#__PURE__*/_jsx("div", {
        className: "text-white text-xl font-semibold",
        children: "LOB Business Health \u2013 Master File"
      }), /*#__PURE__*/_jsx("div", {
        className: "text-[#E8FFFE] text-sm",
        children: "Upload a consolidated master CSV to populate the dashboard."
      })]
    }), /*#__PURE__*/_jsx(Card, {
      children: /*#__PURE__*/_jsxs("div", {
        className: "flex items-start justify-between gap-4",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex-1",
          children: [/*#__PURE__*/_jsx("div", {
            className: "font-medium mb-1",
            children: "Executive Narrative"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-sm text-[#333] leading-6 whitespace-pre-line",
            children: execNarrative || "Load a master file to generate narratives."
          }), /*#__PURE__*/_jsx("button", {
            className: "mt-2 text-xs underline text-[#0E4147]",
            onClick: function onClick() {
              return setPanel('math');
            },
            children: "How is this predicted? \u2192"
          })]
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsxs("label", {
            className: "cursor-pointer inline-block px-3 py-2 border rounded-xl bg-white",
            children: [/*#__PURE__*/_jsx("input", {
              type: "file",
              accept: ".csv",
              className: "hidden",
              onChange: onFile
            }), "Choose Master CSV"]
          }), error && /*#__PURE__*/_jsx("div", {
            className: "text-red-600 text-sm mt-2",
            children: error
          })]
        })]
      })
    }), panel === 'detail' && selected && products.includes(selected) && /*#__PURE__*/_jsx("div", {
      className: "mt-4",
      children: /*#__PURE__*/_jsx(ProductDetail, {
        name: selected,
        rows: byProduct[selected] || [],
        onBack: function onBack() {
          setSelected(null);
          setPanel('overview');
        }
      })
    }), panel === 'reco' && selected && products.includes(selected) && /*#__PURE__*/_jsx("div", {
      className: "mt-4",
      children: /*#__PURE__*/_jsx(RecommendationsPage, {
        name: selected,
        rows: byProduct[selected] || [],
        onBack: function onBack() {
          setSelected(null);
          setPanel('overview');
        }
      })
    }), panel === 'math' && products.length > 0 && /*#__PURE__*/_jsx("div", {
      className: "mt-4",
      children: /*#__PURE__*/_jsx(PredictionMathPage, {
        byProduct: byProduct,
        products: products,
        onBack: function onBack() {
          return setPanel('overview');
        }
      })
    }), panel === 'overview' && products.length > 0 && /*#__PURE__*/_jsxs("div", {
      className: "mt-4",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-3 gap-3 mb-3",
        children: [/*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "Accounts"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: portfolio.total.toLocaleString()
          })]
        }), /*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "Portfolio Health Index"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: portfolio.healthIndex == null ? "—" : portfolio.healthIndex.toFixed(0)
          })]
        }), /*#__PURE__*/_jsxs(Card, {
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-xs text-[#665]",
            children: "High+Critical Share"
          }), /*#__PURE__*/_jsx("div", {
            className: "text-2xl",
            children: portfolio.hcShare == null ? "—" : (100 * portfolio.hcShare).toFixed(1) + "%"
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center justify-between mb-2",
        children: [/*#__PURE__*/_jsx("div", {
          className: "text-sm text-[#333] font-medium",
          children: "Portfolio Overview"
        }), /*#__PURE__*/_jsx("button", {
          className: "px-3 py-2 border rounded-xl bg-white",
          onClick: exportSummary,
          children: "Export Summary CSV"
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
        children: products.map(function (p_1) {
          return /*#__PURE__*/_jsx("div", {
            className: "relative",
            children: /*#__PURE__*/_jsx(ProductCard, {
              name: p_1,
              rows: byProduct[p_1],
              onDetail: function onDetail() {
                setSelected(p_1);
                setPanel('detail');
              },
              onReco: function onReco() {
                setSelected(p_1);
                setPanel('reco');
              }
            })
          }, p_1);
        })
      })]
    }), SHOW_TESTS && /*#__PURE__*/_jsx("div", {
      className: "mt-4",
      children: /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("div", {
          className: "font-medium mb-2",
          children: "Dev Self-tests"
        }), /*#__PURE__*/_jsx("ul", {
          className: "list-disc ml-5 text-sm",
          children: TEST_RESULTS.map(function (t, i_2) {
            return /*#__PURE__*/_jsxs("li", {
              className: t.pass ? "text-green-700" : "text-red-700",
              children: [t.pass ? "PASS" : "FAIL", " \u2013 ", t.name, " ", /*#__PURE__*/_jsxs("span", {
                className: "text-[#665]",
                children: ["(", t.info, ")"]
              })]
            }, i_2);
          })
        }), /*#__PURE__*/_jsxs("div", {
          className: "text-xs text-[#665] mt-2",
          children: ["Tip: append ", /*#__PURE__*/_jsx("code", {
            children: "?devtests=1"
          }), " to the URL to toggle this panel."]
        })]
      })
    })]
  });
}

/** ---------------------- DEV SELF‑TESTS ---------------------- **/
function runSelfTests() {
  var results = [];
  try {
    // CSV splitting tests – escaped newlines
    var t1 = parseCSV("a,b\n1,2\n3,4\n");
    results.push({
      name: "parseCSV LF",
      pass: t1.length === 3,
      info: "rows=".concat(t1.length)
    });
    var t2 = parseCSV("a,b\r\n1,2\r\n3,4\r\n");
    results.push({
      name: "parseCSV CRLF",
      pass: t2.length === 3,
      info: "rows=".concat(t2.length)
    });

    // Risk bands count equals N
    var sample = [{
      product: "Credit Card",
      account_id: "1",
      default_flag: 1,
      dti: 0.5,
      ltv: 0.9,
      fico: 650,
      utilization_ratio: 0.85,
      card_high_utilization: 1
    }, {
      product: "Credit Card",
      account_id: "2",
      default_flag: 0,
      dti: 0.3,
      ltv: 0.7,
      fico: 710,
      utilization_ratio: 0.4,
      card_high_utilization: 0
    }, {
      product: "Credit Card",
      account_id: "3",
      default_flag: 0,
      dti: 0.6,
      ltv: 1.0,
      fico: 600,
      utilization_ratio: 0.9,
      card_high_utilization: 1
    }, {
      product: "Credit Card",
      account_id: "4",
      default_flag: 1,
      dti: 0.2,
      ltv: 0.8,
      fico: 720,
      utilization_ratio: 0.2,
      card_high_utilization: 0
    }];
    var rb = computeRiskBands(sample);
    var bandSum = (rb.counts.Low || 0) + (rb.counts.Medium || 0) + (rb.counts.High || 0) + (rb.counts.Critical || 0);
    results.push({
      name: "band sum equals N",
      pass: bandSum === sample.length,
      info: "sum=".concat(bandSum, ", n=").concat(sample.length)
    });

    // Default rate detection ~ 50%
    var dr = detectDefaultRate(sample);
    results.push({
      name: "default rate detection",
      pass: Math.abs(dr - 0.5) < 1e-9,
      info: "dr=".concat(dr)
    });

    // Bucket distribution totals = N
    var thresholds = [0, 0.2, 0.4, 0.6, 0.8, 1.0, Infinity];
    var labels = ["<20%", "20–40", "40–60", "60–80", "80–100", "100%+"];
    var nums = sample.map(function (r) {
      return r.utilization_ratio;
    });
    var cnt = new Array(labels.length).fill(0);
    for (var i = 0; i < nums.length; i++) {
      var x = nums[i];
      for (var b = 0; b < labels.length; b++) {
        if (x >= thresholds[b] && x < thresholds[b + 1]) {
          cnt[b]++;
          break;
        }
      }
    }
    var sumCnt = cnt.reduce(function (s, c) {
      return s + c;
    }, 0);
    results.push({
      name: "bucket sums equal N",
      pass: sumCnt === nums.length,
      info: "sum=".concat(sumCnt)
    });

    // Narrative strings are non-empty
    var pn = productNarrative("Credit Card", sample);
    results.push({
      name: "product narrative string",
      pass: typeof pn === 'string' && pn.length > 10,
      info: pn.slice(0, 40) + "..."
    });

    // CSV join sanity – ensure no unterminated strings
    var csvTest = ["h1,h2", "a,b"].join("\n");
    results.push({
      name: "csv join uses \n",
      pass: csvTest.indexOf("\n") > 0,
      info: csvTest
    });

    // Recommendations engine basic
    var rec = recommendFor("Credit Card", sample);
    results.push({
      name: "recommendations exist",
      pass: rec.recs.length > 0,
      info: rec.recs[0].title
    });
  } catch (e) {
    results.push({
      name: "tests crashed",
      pass: false,
      info: String(e)
    });
  }
  return results;
}
var SHOW_TESTS = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('devtests') === '1';
var TEST_RESULTS = runSelfTests();