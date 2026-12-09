var yg = Object.defineProperty;
var xg = (o, z, M) => z in o ? yg(o, z, { enumerable: !0, configurable: !0, writable: !0, value: M }) : o[z] = M;
var Zn = (o, z, M) => xg(o, typeof z != "symbol" ? z + "" : z, M);
function pg(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var cr = { exports: {} }, $i = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sh;
function _g() {
  if (Sh) return $i;
  Sh = 1;
  var o = Symbol.for("react.transitional.element"), z = Symbol.for("react.fragment");
  function M(f, Z, te) {
    var se = null;
    if (te !== void 0 && (se = "" + te), Z.key !== void 0 && (se = "" + Z.key), "key" in Z) {
      te = {};
      for (var ce in Z)
        ce !== "key" && (te[ce] = Z[ce]);
    } else te = Z;
    return Z = te.ref, {
      $$typeof: o,
      type: f,
      key: se,
      ref: Z !== void 0 ? Z : null,
      props: te
    };
  }
  return $i.Fragment = z, $i.jsx = M, $i.jsxs = M, $i;
}
var jh;
function bg() {
  return jh || (jh = 1, cr.exports = _g()), cr.exports;
}
var u = bg(), or = { exports: {} }, pe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nh;
function Sg() {
  if (Nh) return pe;
  Nh = 1;
  var o = Symbol.for("react.transitional.element"), z = Symbol.for("react.portal"), M = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), Z = Symbol.for("react.profiler"), te = Symbol.for("react.consumer"), se = Symbol.for("react.context"), ce = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), K = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), k = Symbol.for("react.view_transition"), ye = Symbol.iterator;
  function q(d) {
    return d === null || typeof d != "object" ? null : (d = ye && d[ye] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var W = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, X = Object.assign, ne = {};
  function ve(d, T, G) {
    this.props = d, this.context = T, this.refs = ne, this.updater = G || W;
  }
  ve.prototype.isReactComponent = {}, ve.prototype.setState = function(d, T) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, T, "setState");
  }, ve.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = ve.prototype;
  function ue(d, T, G) {
    this.props = d, this.context = T, this.refs = ne, this.updater = G || W;
  }
  var de = ue.prototype = new ge();
  de.constructor = ue, X(de, ve.prototype), de.isPureReactComponent = !0;
  var V = Array.isArray;
  function B() {
  }
  var F = { H: null, A: null, T: null, S: null }, Oe = Object.prototype.hasOwnProperty;
  function P(d, T, G) {
    var Q = G.ref;
    return {
      $$typeof: o,
      type: d,
      key: T,
      ref: Q !== void 0 ? Q : null,
      props: G
    };
  }
  function ze(d, T) {
    return P(d.type, T, d.props);
  }
  function S(d) {
    return typeof d == "object" && d !== null && d.$$typeof === o;
  }
  function ie(d) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(G) {
      return T[G];
    });
  }
  var xe = /\/+/g;
  function $(d, T) {
    return typeof d == "object" && d !== null && d.key != null ? ie("" + d.key) : T.toString(36);
  }
  function O(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(B, B) : (d.status = "pending", d.then(
          function(T) {
            d.status === "pending" && (d.status = "fulfilled", d.value = T);
          },
          function(T) {
            d.status === "pending" && (d.status = "rejected", d.reason = T);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function H(d, T, G, Q, fe) {
    var L = typeof d;
    (L === "undefined" || L === "boolean") && (d = null);
    var ae = !1;
    if (d === null) ae = !0;
    else
      switch (L) {
        case "bigint":
        case "string":
        case "number":
          ae = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case o:
            case z:
              ae = !0;
              break;
            case E:
              return ae = d._init, H(
                ae(d._payload),
                T,
                G,
                Q,
                fe
              );
          }
      }
    if (ae)
      return fe = fe(d), ae = Q === "" ? "." + $(d, 0) : Q, V(fe) ? (G = "", ae != null && (G = ae.replace(xe, "$&/") + "/"), H(fe, T, G, "", function(it) {
        return it;
      })) : fe != null && (S(fe) && (fe = ze(
        fe,
        G + (fe.key == null || d && d.key === fe.key ? "" : ("" + fe.key).replace(
          xe,
          "$&/"
        ) + "/") + ae
      )), T.push(fe)), 1;
    ae = 0;
    var R = Q === "" ? "." : Q + ":";
    if (V(d))
      for (var ee = 0; ee < d.length; ee++)
        Q = d[ee], L = R + $(Q, ee), ae += H(
          Q,
          T,
          G,
          L,
          fe
        );
    else if (ee = q(d), typeof ee == "function")
      for (d = ee.call(d), ee = 0; !(Q = d.next()).done; )
        Q = Q.value, L = R + $(Q, ee++), ae += H(
          Q,
          T,
          G,
          L,
          fe
        );
    else if (L === "object") {
      if (typeof d.then == "function")
        return H(
          O(d),
          T,
          G,
          Q,
          fe
        );
      throw T = String(d), Error(
        "Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ae;
  }
  function C(d, T, G) {
    if (d == null) return d;
    var Q = [], fe = 0;
    return H(d, Q, "", "", function(L) {
      return T.call(G, L, fe++);
    }), Q;
  }
  function le(d) {
    if (d._status === -1) {
      var T = d._result, G = T();
      G.then(
        function(Q) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = Q, G.status === void 0 && (G.status = "fulfilled", G.value = Q));
        },
        function(Q) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = Q, G.status === void 0 && (G.status = "rejected", G.reason = Q));
        }
      ), d._status === -1 && (d._status = 0, d._result = G);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var me = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var T = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(T)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function Ke(d) {
    var T = F.T, G = {};
    G.types = T !== null ? T.types : null, F.T = G;
    try {
      var Q = d(), fe = F.S;
      fe !== null && fe(G, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(B, me);
    } catch (L) {
      me(L);
    } finally {
      T !== null && G.types !== null && (T.types = G.types), F.T = T;
    }
  }
  function We(d) {
    var T = F.T;
    if (T !== null) {
      var G = T.types;
      G === null ? T.types = [d] : G.indexOf(d) === -1 && G.push(d);
    } else Ke(We.bind(null, d));
  }
  var Le = {
    map: C,
    forEach: function(d, T, G) {
      C(
        d,
        function() {
          T.apply(this, arguments);
        },
        G
      );
    },
    count: function(d) {
      var T = 0;
      return C(d, function() {
        T++;
      }), T;
    },
    toArray: function(d) {
      return C(d, function(T) {
        return T;
      }) || [];
    },
    only: function(d) {
      if (!S(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return pe.Activity = x, pe.Children = Le, pe.Component = ve, pe.Fragment = M, pe.Profiler = Z, pe.PureComponent = ue, pe.StrictMode = f, pe.Suspense = Y, pe.ViewTransition = k, pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F, pe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return F.H.useMemoCache(d);
    }
  }, pe.addTransitionType = We, pe.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, pe.cacheSignal = function() {
    return null;
  }, pe.cloneElement = function(d, T, G) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var Q = X({}, d.props), fe = d.key;
    if (T != null)
      for (L in T.key !== void 0 && (fe = "" + T.key), T)
        !Oe.call(T, L) || L === "key" || L === "__self" || L === "__source" || L === "ref" && T.ref === void 0 || (Q[L] = T[L]);
    var L = arguments.length - 2;
    if (L === 1) Q.children = G;
    else if (1 < L) {
      for (var ae = Array(L), R = 0; R < L; R++)
        ae[R] = arguments[R + 2];
      Q.children = ae;
    }
    return P(d.type, fe, Q);
  }, pe.createContext = function(d) {
    return d = {
      $$typeof: se,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: te,
      _context: d
    }, d;
  }, pe.createElement = function(d, T, G) {
    var Q, fe = {}, L = null;
    if (T != null)
      for (Q in T.key !== void 0 && (L = "" + T.key), T)
        Oe.call(T, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (fe[Q] = T[Q]);
    var ae = arguments.length - 2;
    if (ae === 1) fe.children = G;
    else if (1 < ae) {
      for (var R = Array(ae), ee = 0; ee < ae; ee++)
        R[ee] = arguments[ee + 2];
      fe.children = R;
    }
    if (d && d.defaultProps)
      for (Q in ae = d.defaultProps, ae)
        fe[Q] === void 0 && (fe[Q] = ae[Q]);
    return P(d, L, fe);
  }, pe.createRef = function() {
    return { current: null };
  }, pe.forwardRef = function(d) {
    return { $$typeof: ce, render: d };
  }, pe.isValidElement = S, pe.lazy = function(d) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: d },
      _init: le
    };
  }, pe.memo = function(d, T) {
    return {
      $$typeof: K,
      type: d,
      compare: T === void 0 ? null : T
    };
  }, pe.startTransition = Ke, pe.unstable_useCacheRefresh = function() {
    return F.H.useCacheRefresh();
  }, pe.use = function(d) {
    return F.H.use(d);
  }, pe.useActionState = function(d, T, G) {
    return F.H.useActionState(d, T, G);
  }, pe.useCallback = function(d, T) {
    return F.H.useCallback(d, T);
  }, pe.useContext = function(d) {
    return F.H.useContext(d);
  }, pe.useDebugValue = function() {
  }, pe.useDeferredValue = function(d, T) {
    return F.H.useDeferredValue(d, T);
  }, pe.useEffect = function(d, T) {
    return F.H.useEffect(d, T);
  }, pe.useEffectEvent = function(d) {
    return F.H.useEffectEvent(d);
  }, pe.useId = function() {
    return F.H.useId();
  }, pe.useImperativeHandle = function(d, T, G) {
    return F.H.useImperativeHandle(d, T, G);
  }, pe.useInsertionEffect = function(d, T) {
    return F.H.useInsertionEffect(d, T);
  }, pe.useLayoutEffect = function(d, T) {
    return F.H.useLayoutEffect(d, T);
  }, pe.useMemo = function(d, T) {
    return F.H.useMemo(d, T);
  }, pe.useOptimistic = function(d, T) {
    return F.H.useOptimistic(d, T);
  }, pe.useReducer = function(d, T, G) {
    return F.H.useReducer(d, T, G);
  }, pe.useRef = function(d) {
    return F.H.useRef(d);
  }, pe.useState = function(d) {
    return F.H.useState(d);
  }, pe.useSyncExternalStore = function(d, T, G) {
    return F.H.useSyncExternalStore(
      d,
      T,
      G
    );
  }, pe.useTransition = function() {
    return F.H.useTransition();
  }, pe.version = "19.3.1", pe;
}
var zh;
function hr() {
  return zh || (zh = 1, or.exports = Sg()), or.exports;
}
var Fe = hr();
const jg = /* @__PURE__ */ pg(Fe);
var rr = { exports: {} }, Ii = {}, fr = { exports: {} }, dr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Th;
function Ng() {
  return Th || (Th = 1, (function(o) {
    function z(O, H) {
      var C = O.length;
      O.push(H);
      e: for (; 0 < C; ) {
        var le = C - 1 >>> 1, me = O[le];
        if (0 < Z(me, H))
          O[le] = H, O[C] = me, C = le;
        else break e;
      }
    }
    function M(O) {
      return O.length === 0 ? null : O[0];
    }
    function f(O) {
      if (O.length === 0) return null;
      var H = O[0], C = O.pop();
      if (C !== H) {
        O[0] = C;
        e: for (var le = 0, me = O.length, Ke = me >>> 1; le < Ke; ) {
          var We = 2 * (le + 1) - 1, Le = O[We], d = We + 1, T = O[d];
          if (0 > Z(Le, C))
            d < me && 0 > Z(T, Le) ? (O[le] = T, O[d] = C, le = d) : (O[le] = Le, O[We] = C, le = We);
          else if (d < me && 0 > Z(T, C))
            O[le] = T, O[d] = C, le = d;
          else break e;
        }
      }
      return H;
    }
    function Z(O, H) {
      var C = O.sortIndex - H.sortIndex;
      return C !== 0 ? C : O.id - H.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var te = performance;
      o.unstable_now = function() {
        return te.now();
      };
    } else {
      var se = Date, ce = se.now();
      o.unstable_now = function() {
        return se.now() - ce;
      };
    }
    var Y = [], K = [], E = 1, x = null, k = 3, ye = !1, q = !1, W = !1, X = !1, ne = typeof setTimeout == "function" ? setTimeout : null, ve = typeof clearTimeout == "function" ? clearTimeout : null, ge = typeof setImmediate < "u" ? setImmediate : null;
    function ue(O) {
      for (var H = M(K); H !== null; ) {
        if (H.callback === null) f(K);
        else if (H.startTime <= O)
          f(K), H.sortIndex = H.expirationTime, z(Y, H);
        else break;
        H = M(K);
      }
    }
    function de(O) {
      if (W = !1, ue(O), !q)
        if (M(Y) !== null)
          q = !0, V || (V = !0, S());
        else {
          var H = M(K);
          H !== null && $(de, H.startTime - O);
        }
    }
    var V = !1, B = -1, F = 5, Oe = -1;
    function P() {
      return X ? !0 : !(o.unstable_now() - Oe < F);
    }
    function ze() {
      if (X = !1, V) {
        var O = o.unstable_now();
        Oe = O;
        var H = !0;
        try {
          e: {
            q = !1, W && (W = !1, ve(B), B = -1), ye = !0;
            var C = k;
            try {
              t: {
                for (ue(O), x = M(Y); x !== null && !(x.expirationTime > O && P()); ) {
                  var le = x.callback;
                  if (typeof le == "function") {
                    x.callback = null, k = x.priorityLevel;
                    var me = le(
                      x.expirationTime <= O
                    );
                    if (O = o.unstable_now(), typeof me == "function") {
                      x.callback = me, ue(O), H = !0;
                      break t;
                    }
                    x === M(Y) && f(Y), ue(O);
                  } else f(Y);
                  x = M(Y);
                }
                if (x !== null) H = !0;
                else {
                  var Ke = M(K);
                  Ke !== null && $(
                    de,
                    Ke.startTime - O
                  ), H = !1;
                }
              }
              break e;
            } finally {
              x = null, k = C, ye = !1;
            }
            H = void 0;
          }
        } finally {
          H ? S() : V = !1;
        }
      }
    }
    var S;
    if (typeof ge == "function")
      S = function() {
        ge(ze);
      };
    else if (typeof MessageChannel < "u") {
      var ie = new MessageChannel(), xe = ie.port2;
      ie.port1.onmessage = ze, S = function() {
        xe.postMessage(null);
      };
    } else
      S = function() {
        ne(ze, 0);
      };
    function $(O, H) {
      B = ne(function() {
        O(o.unstable_now());
      }, H);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, o.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : F = 0 < O ? Math.floor(1e3 / O) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, o.unstable_next = function(O) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = k;
      }
      var C = k;
      k = H;
      try {
        return O();
      } finally {
        k = C;
      }
    }, o.unstable_requestPaint = function() {
      X = !0;
    }, o.unstable_runWithPriority = function(O, H) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var C = k;
      k = O;
      try {
        return H();
      } finally {
        k = C;
      }
    }, o.unstable_scheduleCallback = function(O, H, C) {
      var le = o.unstable_now();
      switch (typeof C == "object" && C !== null ? (C = C.delay, C = typeof C == "number" && 0 < C ? le + C : le) : C = le, O) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = C + me, O = {
        id: E++,
        callback: H,
        priorityLevel: O,
        startTime: C,
        expirationTime: me,
        sortIndex: -1
      }, C > le ? (O.sortIndex = C, z(K, O), M(Y) === null && O === M(K) && (W ? (ve(B), B = -1) : W = !0, $(de, C - le))) : (O.sortIndex = me, z(Y, O), q || ye || (q = !0, V || (V = !0, S()))), O;
    }, o.unstable_shouldYield = P, o.unstable_wrapCallback = function(O) {
      var H = k;
      return function() {
        var C = k;
        k = H;
        try {
          return O.apply(this, arguments);
        } finally {
          k = C;
        }
      };
    };
  })(dr)), dr;
}
var Eh;
function zg() {
  return Eh || (Eh = 1, fr.exports = Ng()), fr.exports;
}
var mr = { exports: {} }, zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mh;
function Tg() {
  if (Mh) return zt;
  Mh = 1;
  var o = hr();
  function z(E) {
    var x = "https://react.dev/errors/" + E;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var k = 2; k < arguments.length; k++)
        x += "&args[]=" + encodeURIComponent(arguments[k]);
    }
    return "Minified React error #" + E + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function M() {
  }
  var f = {
    d: {
      f: M,
      r: function() {
        throw Error(z(522));
      },
      D: M,
      C: M,
      L: M,
      m: M,
      X: M,
      S: M,
      M
    },
    p: 0,
    findDOMNode: null
  }, Z = Symbol.for("react.portal"), te = Symbol.for("react.recoverable"), se = Symbol.for("react.optimistic_key");
  function ce(E, x, k) {
    var ye = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Z,
      key: ye == null ? null : ye === se ? se : "" + ye,
      children: E,
      containerInfo: x,
      implementation: k
    };
  }
  var Y = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function K(E, x) {
    if (E === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, zt.browser = function(E) {
    return { $$typeof: te, _reason: E };
  }, zt.createPortal = function(E, x) {
    var k = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(z(299));
    return ce(E, x, null, k);
  }, zt.flushSync = function(E) {
    var x = Y.T, k = f.p;
    try {
      if (Y.T = null, f.p = 2, E) return E();
    } finally {
      Y.T = x, f.p = k, f.d.f();
    }
  }, zt.preconnect = function(E, x) {
    typeof E == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, f.d.C(E, x));
  }, zt.prefetchDNS = function(E) {
    typeof E == "string" && f.d.D(E);
  }, zt.preinit = function(E, x) {
    if (typeof E == "string" && x && typeof x.as == "string") {
      var k = x.as, ye = K(k, x.crossOrigin), q = typeof x.integrity == "string" ? x.integrity : void 0, W = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      k === "style" ? f.d.S(
        E,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: ye,
          integrity: q,
          fetchPriority: W
        }
      ) : k === "script" && f.d.X(E, {
        crossOrigin: ye,
        integrity: q,
        fetchPriority: W,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, zt.preinitModule = function(E, x) {
    if (typeof E == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var k = K(
            x.as,
            x.crossOrigin
          );
          f.d.M(E, {
            crossOrigin: k,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && f.d.M(E);
  }, zt.preload = function(E, x) {
    if (typeof E == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var k = x.as, ye = K(k, x.crossOrigin);
      f.d.L(E, k, {
        crossOrigin: ye,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0,
        type: typeof x.type == "string" ? x.type : void 0,
        fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
        referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
        imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
        imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
        media: typeof x.media == "string" ? x.media : void 0
      });
    }
  }, zt.preloadModule = function(E, x) {
    if (typeof E == "string")
      if (x) {
        var k = K(x.as, x.crossOrigin);
        f.d.m(E, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: k,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else f.d.m(E);
  }, zt.requestFormReset = function(E) {
    f.d.r(E);
  }, zt.unstable_batchedUpdates = function(E, x) {
    return E(x);
  }, zt.useFormState = function(E, x, k) {
    return Y.H.useFormState(E, x, k);
  }, zt.useFormStatus = function() {
    return Y.H.useHostTransitionStatus();
  }, zt.version = "19.3.1", zt;
}
var Ah;
function Eg() {
  if (Ah) return mr.exports;
  Ah = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (z) {
        console.error(z);
      }
  }
  return o(), mr.exports = Tg(), mr.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oh;
function Mg() {
  if (Oh) return Ii;
  Oh = 1;
  var o = zg(), z = hr(), M = Eg();
  function f(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Z(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function te(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function se(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ce(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Y(e) {
    if (te(e) !== e)
      throw Error(f(188));
  }
  function K(e) {
    var t = e.alternate;
    if (!t) {
      if (t = te(e), t === null) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return Y(n), e;
          if (i === a) return Y(n), t;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, c = n.child; c; ) {
          if (c === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (c === a) {
            s = !0, a = n, l = i;
            break;
          }
          c = c.sibling;
        }
        if (!s) {
          for (c = i.child; c; ) {
            if (c === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (c === a) {
              s = !0, a = i, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!s) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? e : t;
  }
  function E(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = E(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function x(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && x(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function k(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function ye(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function q(e) {
    var t = [null, null], l = k(e);
    return l === null || W(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function W(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && W(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function X(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var ne = null, ve = null;
  function ge(e, t, l) {
    return e === l ? !0 : e === t ? (ne = e, !0) : !1;
  }
  function ue(e, t, l) {
    return e === l ? (ve = e, !1) : e === t ? (ve !== null && (ne = e), !0) : !1;
  }
  function de(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function V(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var B = Object.assign, F = Symbol.for("react.element"), Oe = Symbol.for("react.transitional.element"), P = Symbol.for("react.portal"), ze = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), ie = Symbol.for("react.profiler"), xe = Symbol.for("react.consumer"), $ = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), C = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), Ke = Symbol.for("react.activity"), We = Symbol.for("react.legacy_hidden"), Le = Symbol.for("react.memo_cache_sentinel"), d = Symbol.for("react.view_transition"), T = Symbol.for("react.recoverable"), G = Symbol.iterator;
  function Q(e) {
    return e === null || typeof e != "object" ? null : (e = G && e[G] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var fe = Symbol.for("react.client.reference");
  function L(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === fe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ze:
        return "Fragment";
      case ie:
        return "Profiler";
      case S:
        return "StrictMode";
      case H:
        return "Suspense";
      case C:
        return "SuspenseList";
      case Ke:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case P:
          return "Portal";
        case $:
          return e.displayName || "Context";
        case xe:
          return (e._context.displayName || "Context") + ".Consumer";
        case O:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case le:
          return t = e.displayName || null, t !== null ? t : L(e.type) || "Memo";
        case me:
          t = e._payload, e = e._init;
          try {
            return L(e(t));
          } catch {
          }
      }
    return null;
  }
  var ae = Array.isArray, R = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, it = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, be = [], _e = -1;
  function b(e) {
    return { current: e };
  }
  function w(e) {
    0 > _e || (e.current = be[_e], be[_e] = null, _e--);
  }
  function re(e, t) {
    _e++, be[_e] = e.current, e.current = t;
  }
  var He = b(null), At = b(null), lt = b(null), ft = b(null);
  function Yt(e, t) {
    switch (re(lt, t), re(At, e), re(He, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? wm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = wm(t), e = Cm(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    w(He), re(He, e);
  }
  function D() {
    w(He), w(At), w(lt);
  }
  function Ee(e) {
    var t = e.memoizedState;
    t !== null && (Ln._currentValue = t.memoizedState, re(ft, e)), t = He.current;
    var l = Cm(t, e.type);
    t !== l && (re(At, e), re(He, l));
  }
  function Ft(e) {
    At.current === e && (w(He), w(At)), ft.current === e && (w(ft), Ln._currentValue = it);
  }
  var Wl, tu;
  function hl(e) {
    if (Wl === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Wl = t && t[1] || "", tu = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Wl + e + tu;
  }
  var Wn = !1;
  function Pa(e, t) {
    if (!e || Wn) return "";
    Wn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (U) {
                  var h = U;
                }
                Reflect.construct(e, [], N);
              } else {
                try {
                  N.call();
                } catch (U) {
                  h = U;
                }
                N = !1;
                try {
                  var p = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), N = !0, new e();
                } finally {
                  N && (p !== void 0 ? Object.defineProperty(e.prototype, "props", p) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                h = U;
              }
              (N = e()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (U) {
            if (U && h && typeof U.stack == "string")
              return [U.stack, h.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = a.DetermineComponentFrameRoot(), s = i[0], c = i[1];
      if (s && c) {
        var r = s.split(`
`), g = c.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < g.length && !g[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === g.length)
          for (a = r.length - 1, n = g.length - 1; 1 <= a && 0 <= n && r[a] !== g[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== g[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== g[n]) {
                  var _ = `
` + r[a].replace(" at new ", " at ");
                  return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Wn = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? hl(l) : "";
  }
  function Hs(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return hl(e.type);
      case 16:
        return hl("Lazy");
      case 13:
        return e.child !== t && t !== null ? hl("Suspense Fallback") : hl("Suspense");
      case 19:
        return hl("SuspenseList");
      case 0:
      case 15:
        return Pa(e.type, !1);
      case 11:
        return Pa(e.type.render, !1);
      case 1:
        return Pa(e.type, !0);
      case 31:
        return hl("Activity");
      case 30:
        return hl("ViewTransition");
      default:
        return "";
    }
  }
  function lu(e) {
    try {
      var t = "", l = null;
      do
        t += Hs(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Al = Object.prototype.hasOwnProperty, vl = o.unstable_scheduleCallback, en = o.unstable_cancelCallback, Us = o.unstable_shouldYield, tn = o.unstable_requestPaint, Tt = o.unstable_now, au = o.unstable_getCurrentPriorityLevel, Jn = o.unstable_ImmediatePriority, Fn = o.unstable_UserBlockingPriority, Ta = o.unstable_NormalPriority, nu = o.unstable_LowPriority, $n = o.unstable_IdlePriority, iu = o.log, uu = o.unstable_setDisableYieldValue, Jl = null, Et = null;
  function sl(e) {
    if (typeof iu == "function" && uu(e), Et && typeof Et.setStrictMode == "function")
      try {
        Et.setStrictMode(Jl, e);
      } catch {
      }
  }
  var ht = Math.clz32 ? Math.clz32 : cu, ln = Math.log, su = Math.LN2;
  function cu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ln(e) / su | 0) | 0;
  }
  var Ea = 256, Ma = 262144, Aa = 4194304;
  function Ol(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Rt(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~i, a !== 0 ? n = Ol(a) : (s &= c, s !== 0 ? n = Ol(s) : l || (l = c & ~e, l !== 0 && (n = Ol(l))))) : (c = a & ~i, c !== 0 ? n = Ol(c) : s !== 0 ? n = Ol(s) : l || (l = a & ~e, l !== 0 && (n = Ol(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function dt(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ie(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - ht(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function In(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ou() {
    var e = Aa;
    return Aa <<= 1, (Aa & 62914560) === 0 && (Aa = 4194304), e;
  }
  function an(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Fl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ru(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, r = e.expirationTimes, g = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var _ = 31 - ht(l), N = 1 << _;
      c[_] = 0, r[_] = -1;
      var h = g[_];
      if (h !== null)
        for (g[_] = null, _ = 0; _ < h.length; _++) {
          var p = h[_];
          p !== null && (p.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Pn(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function Pn(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - ht(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function ei(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - ht(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function ti(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : nn(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function nn(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function un(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function li() {
    var e = ee.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : vh(e.type));
  }
  function ai(e, t) {
    var l = ee.p;
    try {
      return ee.p = e, t();
    } finally {
      ee.p = l;
    }
  }
  var $t = Math.random().toString(36).slice(2), ut = "__reactFiber$" + $t, xt = "__reactProps$" + $t, wl = "__reactContainer$" + $t, ni = "__reactEvents$" + $t, fu = "__reactListeners$" + $t, du = "__reactHandles$" + $t, ii = "__reactResources$" + $t, $l = "__reactMarker$" + $t, Oa = "__reactLoad$" + $t;
  function wa(e) {
    delete e[ut], delete e[xt], delete e[fu], delete e[du];
  }
  function gl(e) {
    var t;
    if (t = e[ut]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[wl] || l[ut]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Jm(e); e !== null; ) {
            if (l = e[ut]) return l;
            e = Jm(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Cl(e) {
    if (e = e[ut] || e[wl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Il(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(f(33));
  }
  function Dl(e) {
    var t = e[ii];
    return t || (t = e[ii] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function at(e) {
    e[$l] = !0;
  }
  function ui(e) {
    e[Oa] = void 0;
  }
  var si = /* @__PURE__ */ new Set(), ci = {};
  function yl(e, t) {
    A(e, t), A(e + "Capture", t);
  }
  function A(e, t) {
    for (ci[e] = t, e = 0; e < t.length; e++)
      si.add(t[e]);
  }
  var pt = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ne = {}, mu = {};
  function Uh(e) {
    return Al.call(mu, e) ? !0 : Al.call(Ne, e) ? !1 : pt.test(e) ? mu[e] = !0 : (Ne[e] = !0, !1);
  }
  var Re = !1;
  function gr() {
    var e = Re;
    return Re = !1, e;
  }
  function hu(e, t, l) {
    if (Uh(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function vu(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function Rl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function qt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function yr(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function kh(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ks(e) {
    if (!e._valueTracker) {
      var t = yr(e) ? "checked" : "value";
      e._valueTracker = kh(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function xr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = yr(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Bh = /[\n"\\]/g;
  function It(e) {
    return e.replace(
      Bh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Bs(e, t, l, a, n, i, s, c) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + qt(t)) : e.value !== "" + qt(t) && (e.value = "" + qt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Gs(e, qt(e.value)) : Gs(e, qt(t)) : l != null ? Gs(e, qt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + qt(c) : e.removeAttribute("name");
  }
  function pr(e, t, l, a, n, i, s, c) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        ks(e);
        return;
      }
      l = l != null ? "" + qt(l) : "", t = t != null ? "" + qt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ks(e);
  }
  function Gs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function sn(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + qt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _r(e, t, l) {
    if (t != null && (t = "" + qt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + qt(l) : "";
  }
  function br(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (ae(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = qt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), ks(e);
  }
  function cn(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Gh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Sr(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Gh.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function jr(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(f(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Re = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Sr(e, n, a), Re = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Sr(e, i, t[i]);
  }
  function Ys(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Yh = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), qh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function gu(e) {
    return qh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function xl() {
  }
  var qs = null;
  function Vs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var on = null, rn = null;
  function Nr(e) {
    var t = Cl(e);
    if (t && (e = t.stateNode)) {
      var l = e[xt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Bs(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + It(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[xt] || null;
                if (!n) throw Error(f(90));
                Bs(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && xr(a);
          }
          break e;
        case "textarea":
          _r(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && sn(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ls = !1;
  function zr(e, t, l) {
    if (Ls) return e(t, l);
    Ls = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ls = !1, (on !== null || rn !== null) && (gs(), on && (t = on, e = rn, rn = on = null, Nr(t), e)))
        for (t = 0; t < e.length; t++) Nr(e[t]);
    }
  }
  function oi(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[xt] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, t, typeof l)
      );
    return l;
  }
  var Hl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Xs = !1;
  if (Hl)
    try {
      var ri = {};
      Object.defineProperty(ri, "passive", {
        get: function() {
          Xs = !0;
        }
      }), window.addEventListener("test", ri, ri), window.removeEventListener("test", ri, ri);
    } catch {
      Xs = !1;
    }
  var Pl = null, Qs = null, yu = null;
  function Tr() {
    if (yu) return yu;
    var e, t = Qs, l = t.length, a, n = "value" in Pl ? Pl.value : Pl.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return yu = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function xu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function pu() {
    return !0;
  }
  function Er() {
    return !1;
  }
  function Ot(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(i) : i[c]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? pu : Er, this.isPropagationStopped = Er, this;
    }
    return B(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = pu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = pu);
      },
      persist: function() {
      },
      isPersistent: pu
    }), t;
  }
  var ea = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _u = Ot(ea), fi = B({}, ea, { view: 0, detail: 0 }), Vh = Ot(fi), Zs, Ks, di, bu = B({}, fi, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Js,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== di && (di && e.type === "mousemove" ? (Zs = e.screenX - di.screenX, Ks = e.screenY - di.screenY) : Ks = Zs = 0, di = e), Zs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ks;
    }
  }), Mr = Ot(bu), Lh = B({}, bu, { dataTransfer: 0 }), Xh = Ot(Lh), Qh = B({}, fi, { relatedTarget: 0 }), Ws = Ot(Qh), Zh = B({}, ea, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Kh = Ot(Zh), Wh = B({}, ea, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Jh = Ot(Wh), Fh = B({}, ea, { data: 0 }), Ar = Ot(Fh), $h = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Ih = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Ph = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function e0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ph[e]) ? !!t[e] : !1;
  }
  function Js() {
    return e0;
  }
  var t0 = B({}, fi, {
    key: function(e) {
      if (e.key) {
        var t = $h[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = xu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ih[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Js,
    charCode: function(e) {
      return e.type === "keypress" ? xu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? xu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), l0 = Ot(t0), a0 = B({}, bu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Or = Ot(a0), n0 = B({}, ea, { submitter: 0 }), i0 = Ot(n0), u0 = B({}, fi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Js
  }), s0 = Ot(u0), c0 = B({}, ea, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), o0 = Ot(c0), r0 = B({}, bu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f0 = Ot(r0), d0 = B({}, ea, {
    newState: 0,
    oldState: 0,
    source: 0
  }), m0 = Ot(d0), h0 = [9, 13, 27, 32], Fs = Hl && "CompositionEvent" in window, mi = null;
  Hl && "documentMode" in document && (mi = document.documentMode);
  var v0 = Hl && "TextEvent" in window && !mi, wr = Hl && (!Fs || mi && 8 < mi && 11 >= mi), Cr = " ", Dr = !1;
  function Rr(e, t) {
    switch (e) {
      case "keyup":
        return h0.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Hr(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fn = !1;
  function g0(e, t) {
    switch (e) {
      case "compositionend":
        return Hr(t);
      case "keypress":
        return t.which !== 32 ? null : (Dr = !0, Cr);
      case "textInput":
        return e = t.data, e === Cr && Dr ? null : e;
      default:
        return null;
    }
  }
  function y0(e, t) {
    if (fn)
      return e === "compositionend" || !Fs && Rr(e, t) ? (e = Tr(), yu = Qs = Pl = null, fn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return wr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var x0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Ur(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!x0[e.type] : t === "textarea";
  }
  function kr(e, t, l, a) {
    on ? rn ? rn.push(a) : rn = [a] : on = a, t = Ss(t, "onChange"), 0 < t.length && (l = new _u(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var hi = null, vi = null;
  function p0(e) {
    zm(e, 0);
  }
  function Su(e) {
    var t = Il(e);
    if (xr(t)) return e;
  }
  function Br(e, t) {
    if (e === "change") return t;
  }
  var Gr = !1;
  if (Hl) {
    var $s;
    if (Hl) {
      var Is = "oninput" in document;
      if (!Is) {
        var Yr = document.createElement("div");
        Yr.setAttribute("oninput", "return;"), Is = typeof Yr.oninput == "function";
      }
      $s = Is;
    } else $s = !1;
    Gr = $s && (!document.documentMode || 9 < document.documentMode);
  }
  function qr() {
    hi && (hi.detachEvent("onpropertychange", Vr), vi = hi = null);
  }
  function Vr(e) {
    if (e.propertyName === "value" && Su(vi)) {
      var t = [];
      kr(
        t,
        vi,
        e,
        Vs(e)
      ), zr(p0, t);
    }
  }
  function _0(e, t, l) {
    e === "focusin" ? (qr(), hi = t, vi = l, hi.attachEvent("onpropertychange", Vr)) : e === "focusout" && qr();
  }
  function b0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Su(vi);
  }
  function S0(e, t) {
    if (e === "click") return Su(t);
  }
  function j0(e, t) {
    if (e === "input" || e === "change")
      return Su(t);
  }
  function N0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Vt = typeof Object.is == "function" ? Object.is : N0;
  function gi(e, t) {
    if (Vt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Al.call(t, n) || !Vt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ps(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Lr(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Xr(e, t) {
    var l = Lr(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Lr(l);
    }
  }
  function Qr(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Qr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Zr(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ps(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Ps(e.document);
    }
    return t;
  }
  function ec(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var z0 = Hl && "documentMode" in document && 11 >= document.documentMode, dn = null, tc = null, yi = null, lc = !1;
  function Kr(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    lc || dn == null || dn !== Ps(a) || (a = dn, "selectionStart" in a && ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), yi && gi(yi, a) || (yi = a, a = Ss(tc, "onSelect"), 0 < a.length && (t = new _u(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = dn)));
  }
  function Ca(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var mn = {
    animationend: Ca("Animation", "AnimationEnd"),
    animationiteration: Ca("Animation", "AnimationIteration"),
    animationstart: Ca("Animation", "AnimationStart"),
    transitionrun: Ca("Transition", "TransitionRun"),
    transitionstart: Ca("Transition", "TransitionStart"),
    transitioncancel: Ca("Transition", "TransitionCancel"),
    transitionend: Ca("Transition", "TransitionEnd")
  }, ac = {}, Wr = {};
  Hl && (Wr = document.createElement("div").style, "AnimationEvent" in window || (delete mn.animationend.animation, delete mn.animationiteration.animation, delete mn.animationstart.animation), "TransitionEvent" in window || delete mn.transitionend.transition);
  function Da(e) {
    if (ac[e]) return ac[e];
    if (!mn[e]) return e;
    var t = mn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Wr)
        return ac[e] = t[l];
    return e;
  }
  var Jr = Da("animationend"), Fr = Da("animationiteration"), $r = Da("animationstart"), T0 = Da("transitionrun"), E0 = Da("transitionstart"), M0 = Da("transitioncancel"), Ir = Da("transitionend"), Pr = /* @__PURE__ */ new Map(), nc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  nc.push("scrollEnd");
  function cl(e, t) {
    Pr.set(e, t), yl(t, [e]);
  }
  var A0 = 0;
  function Ul(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = dl.identifierPrefix;
    var l = A0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function ef(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Dn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function kl(e, t) {
    return e = ef(e), t = ef(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ju = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Pt = [], hn = 0, ic = 0;
  function Nu() {
    for (var e = hn, t = ic = hn = 0; t < e; ) {
      var l = Pt[t];
      Pt[t++] = null;
      var a = Pt[t];
      Pt[t++] = null;
      var n = Pt[t];
      Pt[t++] = null;
      var i = Pt[t];
      if (Pt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && tf(l, n, i);
    }
  }
  function zu(e, t, l, a) {
    Pt[hn++] = e, Pt[hn++] = t, Pt[hn++] = l, Pt[hn++] = a, ic |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function uc(e, t, l, a) {
    return zu(e, t, l, a), Tu(e);
  }
  function Ra(e, t) {
    return zu(e, null, null, t), Tu(e);
  }
  function tf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - ht(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Tu(e) {
    if (50 < Gi)
      throw Gi = 0, vs = null, Error(f(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var vn = {};
  function O0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ht(e, t, l, a) {
    return new O0(e, t, l, a);
  }
  function sc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Bl(e, t) {
    var l = e.alternate;
    return l === null ? (l = Ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function lf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Eu(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") sc(a) && (s = 1);
    else if (typeof a == "string")
      s = ng(
        e,
        l,
        He.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ke:
          return e = Ht(31, l, t, n), e.elementType = Ke, e.lanes = i, e;
        case ze:
          return Ha(l.children, n, i, t);
        case S:
          s = 8, n |= 24;
          break;
        case ie:
          return e = Ht(12, l, t, n | 2), e.elementType = ie, e.lanes = i, e;
        case H:
          return e = Ht(13, l, t, n), e.elementType = H, e.lanes = i, e;
        case C:
          return e = Ht(19, l, t, n), e.elementType = C, e.lanes = i, e;
        case We:
        case d:
          return e = n | 32, e = Ht(30, l, t, e), e.elementType = d, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case $:
                s = 10;
                break e;
              case xe:
                s = 9;
                break e;
              case O:
                s = 11;
                break e;
              case le:
                s = 14;
                break e;
              case me:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            f(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Ht(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function Ha(e, t, l, a) {
    return e = Ht(7, e, a, t), e.lanes = l, e;
  }
  function cc(e, t, l) {
    return e = Ht(6, e, null, t), e.lanes = l, e;
  }
  function af(e) {
    var t = Ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function oc(e, t, l) {
    return t = Ht(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var nf = /* @__PURE__ */ new WeakMap();
  function el(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = nf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: lu(t)
      }, nf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: lu(t)
    };
  }
  var gn = [], yn = 0, Mu = null, xi = 0, tl = [], ll = 0, ta = null, pl = 1, _l = "";
  function Gl(e, t) {
    gn[yn++] = xi, gn[yn++] = Mu, Mu = e, xi = t;
  }
  function uf(e, t, l) {
    tl[ll++] = pl, tl[ll++] = _l, tl[ll++] = ta, ta = e;
    var a = pl;
    e = _l;
    var n = 32 - ht(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - ht(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, pl = 1 << 32 - ht(t) + n | l << n | a, _l = i + e;
    } else
      pl = 1 << i | l << n | a, _l = e;
  }
  function Au(e) {
    e.return !== null && (Gl(e, 1), uf(e, 1, 0));
  }
  function rc(e) {
    for (; e === Mu; )
      Mu = gn[--yn], gn[yn] = null, xi = gn[--yn], gn[yn] = null;
    for (; e === ta; )
      ta = tl[--ll], tl[ll] = null, _l = tl[--ll], tl[ll] = null, pl = tl[--ll], tl[ll] = null;
  }
  function sf(e, t) {
    tl[ll++] = pl, tl[ll++] = _l, tl[ll++] = ta, pl = t.id, _l = t.overflow, ta = e;
  }
  var vt = null, Xe = null, Te = !1, la = null, al = !1, fc = Error(f(519));
  function aa(e) {
    var t = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw pi(el(t, e)), fc;
  }
  function cf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[ut] = e, t[xt] = a, l) {
      case "dialog":
        Ae("cancel", t), Ae("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ae("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < qi.length; l++)
          Ae(qi[l], t);
        break;
      case "source":
        Ae("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ae("error", t), Ae("load", t);
        break;
      case "details":
        Ae("toggle", t);
        break;
      case "input":
        Ae("invalid", t), pr(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Ae("invalid", t);
        break;
      case "textarea":
        Ae("invalid", t), br(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Am(t.textContent, l) ? (a.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), a.onScroll != null && Ae("scroll", t), a.onScrollEnd != null && Ae("scrollend", t), a.onClick != null && (t.onclick = xl), t = !0) : t = !1, t || aa(e, !0);
  }
  function Ou(e) {
    for (vt = e.return; vt; )
      switch (vt.tag) {
        case 5:
        case 31:
        case 13:
          al = !1;
          return;
        case 27:
        case 3:
          al = !0;
          return;
        default:
          vt = vt.return;
      }
  }
  function xn(e) {
    if (e !== vt) return !1;
    if (!Te) return Ou(e), Te = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Vo(e.type, e.memoizedProps)), l = !l), l && Xe && aa(e), Ou(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
      Xe = Wm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
      Xe = Wm(e);
    } else
      t === 27 ? (t = Xe, pa(e.type) ? (e = $o, $o = null, Xe = e) : Xe = t) : Xe = vt ? il(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ua() {
    Xe = vt = null, Te = !1;
  }
  function dc() {
    var e = la;
    return e !== null && (Bt === null ? Bt = e : Bt.push.apply(
      Bt,
      e
    ), la = null), e;
  }
  function pi(e) {
    la === null ? la = [e] : la.push(e);
  }
  var mc = b(null), ka = null, Yl = null;
  function na(e, t, l) {
    re(mc, t._currentValue), t._currentValue = l;
  }
  function ql(e) {
    e._currentValue = mc.current, w(mc);
  }
  function wu(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function hc(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var c = i;
          i = n;
          for (var r = 0; r < t.length; r++)
            if (c.context === t[r]) {
              i.lanes |= l, c = i.alternate, c !== null && (c.lanes |= l), wu(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = c.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(f(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), wu(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), wu(
          n.return,
          l,
          e
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function Ba(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(f(387));
        if (s = s.memoizedProps, s !== null) {
          var c = n.type;
          Vt(n.pendingProps.value, s.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === ft.current) {
        if (s = n.alternate, s === null) throw Error(f(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Ln) : e = [Ln]);
      }
      n = n.return;
    }
    return e !== null && hc(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Cu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Vt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ga(e) {
    ka = e, Yl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function _t(e) {
    return of(ka, e);
  }
  function Du(e, t) {
    return ka === null && Ga(e), of(e, t);
  }
  function of(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Yl === null) {
      if (e === null) throw Error(f(308));
      Yl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Yl = Yl.next = t;
    return l;
  }
  var w0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, C0 = o.unstable_scheduleCallback, D0 = o.unstable_NormalPriority, st = {
    $$typeof: $,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function vc() {
    return {
      controller: new w0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function _i(e) {
    e.refCount--, e.refCount === 0 && C0(D0, function() {
      e.controller.abort();
    });
  }
  function rf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var bi = null;
  function R0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Si = null, gc = 0, Ya = 0, pn = null;
  function H0(e, t) {
    if (Si === null) {
      var l = Si = [];
      gc = 0, Ya = Do(), pn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return gc++, t.then(ff, ff), t;
  }
  function ff() {
    if (--gc === 0 && (bi = null, Si !== null)) {
      pn !== null && (pn.status = "fulfilled");
      var e = Si;
      Si = null, Ya = 0, pn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function U0(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var df = R.S;
  R.S = function(e, t) {
    if (nm = Tt(), typeof t == "object" && t !== null && typeof t.then == "function" && H0(e, t), bi !== null)
      for (var l = kn; l !== null; )
        rf(l, bi), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = kn; a !== null; )
        rf(a, l), a = a.next;
      if (Ya !== 0) {
        a = bi, a === null && (a = bi = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    df !== null && df(e, t);
  };
  var qa = b(null);
  function yc() {
    var e = qa.current;
    return e !== null ? e : Ve.pooledCache;
  }
  function Ru(e, t) {
    t === null ? re(qa, qa.current) : re(qa, t.pool);
  }
  function mf() {
    var e = yc();
    return e === null ? null : { parent: st._currentValue, pool: e };
  }
  var _n = Error(f(460)), xc = Error(f(474)), Hu = Error(f(542)), Uu = { then: function() {
  } };
  function hf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function vf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(xl, xl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, yf(e), e === void 0 && !("reason" in t) ? Error(f(600)) : e;
      default:
        if (typeof t.status == "string") t.then(xl, xl);
        else {
          if (e = Ve, e !== null && 100 < e.shellSuspendCounter)
            throw Error(f(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, yf(e), e;
        }
        throw La = t, _n;
    }
  }
  function Va(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (La = l, _n) : l;
    }
  }
  var La = null;
  function gf() {
    if (La === null) throw Error(f(459));
    var e = La;
    return La = null, e;
  }
  function yf(e) {
    if (e === _n || e === Hu)
      throw Error(f(483));
  }
  var bn = null, ji = 0;
  function ku(e) {
    var t = ji;
    return ji += 1, bn === null && (bn = []), vf(bn, e, t);
  }
  function ia(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Bu(e, t) {
    throw t.$$typeof === F ? Error(f(525)) : (e = Object.prototype.toString.call(t), Error(
      f(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function xf(e) {
    function t(v, m) {
      if (e) {
        var y = v.deletions;
        y === null ? (v.deletions = [m], v.flags |= 16) : y.push(m);
      }
    }
    function l(v, m) {
      if (!e) return null;
      for (; m !== null; )
        t(v, m), m = m.sibling;
      return null;
    }
    function a(v) {
      for (var m = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? m.set(v.index, v) : m.set(v.key, v), v = v.sibling;
      return m;
    }
    function n(v, m) {
      return v = Bl(v, m), v.index = 0, v.sibling = null, v;
    }
    function i(v, m, y) {
      return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < m ? (v.flags |= 2, m) : y) : (v.flags |= 134217730, m)) : (v.flags |= 1048576, m);
    }
    function s(v) {
      return e && v.alternate === null && (v.flags |= 134217730), v;
    }
    function c(v, m, y, j) {
      return m === null || m.tag !== 6 ? (m = cc(y, v.mode, j), m.return = v, m) : (m = n(m, y), m.return = v, m);
    }
    function r(v, m, y, j) {
      var J = y.type;
      return J === ze ? (v = _(
        v,
        m,
        y.props.children,
        j,
        y.key
      ), ia(v, y), v) : m !== null && (m.elementType === J || typeof J == "object" && J !== null && J.$$typeof === me && Va(J) === m.type) ? (m = n(m, y.props), ia(m, y), m.return = v, m) : (m = Eu(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        j
      ), ia(m, y), m.return = v, m);
    }
    function g(v, m, y, j) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== y.containerInfo || m.stateNode.implementation !== y.implementation ? (m = oc(y, v.mode, j), m.return = v, m) : (m = n(m, y.children || []), m.return = v, m);
    }
    function _(v, m, y, j, J) {
      return m === null || m.tag !== 7 ? (m = Ha(
        y,
        v.mode,
        j,
        J
      ), m.return = v, m) : (m = n(m, y), m.return = v, m);
    }
    function N(v, m, y) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = cc(
          "" + m,
          v.mode,
          y
        ), m.return = v, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Oe:
            return y = Eu(
              m.type,
              m.key,
              m.props,
              null,
              v.mode,
              y
            ), ia(y, m), y.return = v, y;
          case P:
            return m = oc(
              m,
              v.mode,
              y
            ), m.return = v, m;
          case me:
            return m = Va(m), N(v, m, y);
        }
        if (ae(m) || Q(m))
          return m = Ha(
            m,
            v.mode,
            y,
            null
          ), m.return = v, m;
        if (typeof m.then == "function")
          return N(v, ku(m), y);
        if (m.$$typeof === $)
          return N(
            v,
            Du(v, m),
            y
          );
        Bu(v, m);
      }
      return null;
    }
    function h(v, m, y, j) {
      var J = m !== null ? m.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return J !== null ? null : c(v, m, "" + y, j);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Oe:
            return y.key === J ? r(v, m, y, j) : null;
          case P:
            return y.key === J ? g(v, m, y, j) : null;
          case me:
            return y = Va(y), h(v, m, y, j);
        }
        if (ae(y) || Q(y))
          return J !== null ? null : _(v, m, y, j, null);
        if (typeof y.then == "function")
          return h(
            v,
            m,
            ku(y),
            j
          );
        if (y.$$typeof === $)
          return h(
            v,
            m,
            Du(v, y),
            j
          );
        Bu(v, y);
      }
      return null;
    }
    function p(v, m, y, j, J) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return v = v.get(y) || null, c(m, v, "" + j, J);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Oe:
            return v = v.get(
              j.key === null ? y : j.key
            ) || null, r(m, v, j, J);
          case P:
            return v = v.get(
              j.key === null ? y : j.key
            ) || null, g(m, v, j, J);
          case me:
            return j = Va(j), p(
              v,
              m,
              y,
              j,
              J
            );
        }
        if (ae(j) || Q(j))
          return v = v.get(y) || null, _(m, v, j, J, null);
        if (typeof j.then == "function")
          return p(
            v,
            m,
            y,
            ku(j),
            J
          );
        if (j.$$typeof === $)
          return p(
            v,
            m,
            y,
            Du(m, j),
            J
          );
        Bu(m, j);
      }
      return null;
    }
    function U(v, m, y, j) {
      for (var J = null, Ce = null, oe = m, he = m = 0, rt = null; oe !== null && he < y.length; he++) {
        oe.index > he ? (rt = oe, oe = null) : rt = oe.sibling;
        var De = h(
          v,
          oe,
          y[he],
          j
        );
        if (De === null) {
          oe === null && (oe = rt);
          break;
        }
        e && oe && De.alternate === null && t(v, oe), m = i(De, m, he), Ce === null ? J = De : Ce.sibling = De, Ce = De, oe = rt;
      }
      if (he === y.length)
        return l(v, oe), Te && Gl(v, he), J;
      if (oe === null) {
        for (; he < y.length; he++)
          oe = N(v, y[he], j), oe !== null && (m = i(
            oe,
            m,
            he
          ), Ce === null ? J = oe : Ce.sibling = oe, Ce = oe);
        return Te && Gl(v, he), J;
      }
      for (oe = a(oe); he < y.length; he++)
        rt = p(
          oe,
          v,
          he,
          y[he],
          j
        ), rt !== null && (e && (De = rt.alternate, De !== null && oe.delete(De.key === null ? he : De.key)), m = i(
          rt,
          m,
          he
        ), Ce === null ? J = rt : Ce.sibling = rt, Ce = rt);
      return e && oe.forEach(function(Na) {
        return t(v, Na);
      }), Te && Gl(v, he), J;
    }
    function I(v, m, y, j) {
      if (y == null) throw Error(f(151));
      for (var J = null, Ce = null, oe = m, he = m = 0, rt = null, De = y.next(); oe !== null && !De.done; he++, De = y.next()) {
        oe.index > he ? (rt = oe, oe = null) : rt = oe.sibling;
        var Na = h(v, oe, De.value, j);
        if (Na === null) {
          oe === null && (oe = rt);
          break;
        }
        e && oe && Na.alternate === null && t(v, oe), m = i(Na, m, he), Ce === null ? J = Na : Ce.sibling = Na, Ce = Na, oe = rt;
      }
      if (De.done)
        return l(v, oe), Te && Gl(v, he), J;
      if (oe === null) {
        for (; !De.done; he++, De = y.next())
          De = N(v, De.value, j), De !== null && (m = i(De, m, he), Ce === null ? J = De : Ce.sibling = De, Ce = De);
        return Te && Gl(v, he), J;
      }
      for (oe = a(oe); !De.done; he++, De = y.next())
        De = p(oe, v, he, De.value, j), De !== null && (e && (rt = De.alternate, rt !== null && oe.delete(
          rt.key === null ? he : rt.key
        )), m = i(De, m, he), Ce === null ? J = De : Ce.sibling = De, Ce = De);
      return e && oe.forEach(function(gg) {
        return t(v, gg);
      }), Te && Gl(v, he), J;
    }
    function je(v, m, y, j) {
      if (typeof y == "object" && y !== null && y.type === ze && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Oe:
            e: {
              for (var J = y.key; m !== null; ) {
                if (m.key === J) {
                  if (J = y.type, J === ze) {
                    if (m.tag === 7) {
                      l(
                        v,
                        m.sibling
                      ), j = n(
                        m,
                        y.props.children
                      ), ia(j, y), j.return = v, v = j;
                      break e;
                    }
                  } else if (m.elementType === J || typeof J == "object" && J !== null && J.$$typeof === me && Va(J) === m.type) {
                    l(
                      v,
                      m.sibling
                    ), j = n(m, y.props), ia(j, y), j.return = v, v = j;
                    break e;
                  }
                  l(v, m);
                  break;
                } else t(v, m);
                m = m.sibling;
              }
              y.type === ze ? (j = Ha(
                y.props.children,
                v.mode,
                j,
                y.key
              ), ia(j, y), j.return = v, v = j) : (j = Eu(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                j
              ), ia(j, y), j.return = v, v = j);
            }
            return s(v);
          case P:
            e: {
              for (J = y.key; m !== null; ) {
                if (m.key === J)
                  if (m.tag === 4 && m.stateNode.containerInfo === y.containerInfo && m.stateNode.implementation === y.implementation) {
                    l(
                      v,
                      m.sibling
                    ), j = n(m, y.children || []), j.return = v, v = j;
                    break e;
                  } else {
                    l(v, m);
                    break;
                  }
                else t(v, m);
                m = m.sibling;
              }
              j = oc(y, v.mode, j), j.return = v, v = j;
            }
            return s(v);
          case me:
            return y = Va(y), je(
              v,
              m,
              y,
              j
            );
        }
        if (ae(y))
          return U(
            v,
            m,
            y,
            j
          );
        if (Q(y)) {
          if (J = Q(y), typeof J != "function") throw Error(f(150));
          return y = J.call(y), I(
            v,
            m,
            y,
            j
          );
        }
        if (typeof y.then == "function")
          return je(
            v,
            m,
            ku(y),
            j
          );
        if (y.$$typeof === $)
          return je(
            v,
            m,
            Du(v, y),
            j
          );
        Bu(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, m !== null && m.tag === 6 ? (l(v, m.sibling), j = n(m, y), j.return = v, v = j) : (l(v, m), j = cc(y, v.mode, j), j.return = v, v = j), s(v)) : l(v, m);
    }
    return function(v, m, y, j) {
      try {
        ji = 0;
        var J = je(
          v,
          m,
          y,
          j
        );
        return bn = null, J;
      } catch (oe) {
        if (oe === _n || oe === Hu) throw oe;
        var Ce = Ht(29, oe, null, v.mode);
        return Ce.lanes = j, Ce.return = v, Ce;
      } finally {
      }
    };
  }
  var Xa = xf(!0), pf = xf(!1), ua = !1;
  function pc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function _c(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function sa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ca(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ue & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Tu(e), tf(e, null, l), t;
    }
    return zu(e, a, t, l), Tu(e);
  }
  function Ni(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, ei(e, l);
    }
  }
  function bc(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
        } while (l !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var Sc = !1;
  function zi() {
    if (Sc) {
      var e = pn;
      if (e !== null) throw e;
    }
  }
  function Ti(e, t, l, a) {
    Sc = !1;
    var n = e.updateQueue;
    ua = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c, g = r.next;
      r.next = null, s === null ? i = g : s.next = g, s = r;
      var _ = e.alternate;
      _ !== null && (_ = _.updateQueue, c = _.lastBaseUpdate, c !== s && (c === null ? _.firstBaseUpdate = g : c.next = g, _.lastBaseUpdate = r));
    }
    if (i !== null) {
      var N = n.baseState;
      s = 0, _ = g = r = null, c = i;
      do {
        var h = c.lane & -536870913, p = h !== c.lane;
        if (p ? (we & h) === h : (a & h) === h) {
          h !== 0 && h === Ya && (Sc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var U = e, I = c;
            h = t;
            var je = l;
            switch (I.tag) {
              case 1:
                if (U = I.payload, typeof U == "function") {
                  N = U.call(je, N, h);
                  break e;
                }
                N = U;
                break e;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = I.payload, h = typeof U == "function" ? U.call(je, N, h) : U, h == null) break e;
                N = B({}, N, h);
                break e;
              case 2:
                ua = !0;
            }
          }
          h = c.callback, h !== null && (e.flags |= 64, p && (e.flags |= 8192), p = n.callbacks, p === null ? n.callbacks = [h] : p.push(h));
        } else
          p = {
            lane: h,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, _ === null ? (g = _ = p, r = N) : _ = _.next = p, s |= h;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          p = c, c = p.next, p.next = null, n.lastBaseUpdate = p, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (r = N), n.baseState = r, n.firstBaseUpdate = g, n.lastBaseUpdate = _, i === null && (n.shared.lanes = 0), va |= s, e.lanes = s, e.memoizedState = N;
    }
  }
  function _f(e, t) {
    if (typeof e != "function")
      throw Error(f(191, e));
    e.call(t);
  }
  function bf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        _f(l[e], t);
  }
  var oa = b(null), Gu = b(0);
  function Sf(e, t) {
    e = Zl, re(Gu, e), re(oa, t), Zl = e | t.baseLanes;
  }
  function jc() {
    re(Gu, Zl), re(oa, oa.current);
  }
  function Nc() {
    Zl = Gu.current, w(oa), w(Gu);
  }
  var bt = b(null), Mt = null;
  function ra(e) {
    var t = e.alternate;
    re(St, St.current & 1), re(bt, e), Mt === null && (t === null || oa.current !== null || t.memoizedState !== null) && (Mt = e);
  }
  function zc(e) {
    re(St, St.current), re(bt, e), Mt === null && (Mt = e);
  }
  function jf(e) {
    e.tag === 22 ? (re(St, St.current), re(bt, e), Mt === null && (Mt = e)) : fa();
  }
  function fa() {
    re(St, St.current), re(bt, bt.current);
  }
  function Lt(e) {
    w(bt), Mt === e && (Mt = null), w(St);
  }
  var St = b(0);
  function Ei(e, t) {
    re(bt, bt.current), re(St, t);
  }
  function Tc(e) {
    w(St), w(bt), Mt === e && (Mt = null);
  }
  function Yu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Jo(l) || Fo(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Vl = 0, Se = null, qe = null, ct = null, qu = !1, Sn = !1, Qa = !1, Vu = 0, Mi = 0, jn = null, k0 = 0;
  function Pe() {
    throw Error(f(321));
  }
  function Ec(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Vt(e[l], t[l])) return !1;
    return !0;
  }
  function Mc(e, t, l, a, n, i) {
    return Vl = i, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e === null || e.memoizedState === null ? ud : sd, Qa = !1, i = l(a, n), Qa = !1, Sn && (i = zf(
      t,
      l,
      a,
      n
    )), Nf(e), i;
  }
  function Nf(e) {
    R.H = Ju;
    var t = qe !== null && qe.next !== null;
    if (Vl = 0, ct = qe = Se = null, qu = !1, Mi = 0, jn = null, t) throw Error(f(300));
    e === null || ot || (e = e.dependencies, e !== null && Cu(e) && (ot = !0));
  }
  function zf(e, t, l, a) {
    Se = e;
    var n = 0;
    do {
      if (Sn && (jn = null), Mi = 0, Sn = !1, 25 <= n) throw Error(f(301));
      if (n += 1, ct = qe = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      R.H = Q0, i = t(l, a);
    } while (Sn);
    return i;
  }
  function B0() {
    var e = R.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ai(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function Ac() {
    var e = Vu !== 0;
    return Vu = 0, e;
  }
  function Oc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function wc(e) {
    if (qu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      qu = !1;
    }
    Vl = 0, ct = qe = Se = null, Sn = !1, Mi = Vu = 0, jn = null;
  }
  function wt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ct === null ? Se.memoizedState = ct = e : ct = ct.next = e, ct;
  }
  function nt() {
    if (qe === null) {
      var e = Se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = ct === null ? Se.memoizedState : ct.next;
    if (t !== null)
      ct = t, qe = e;
    else {
      if (e === null)
        throw Se.alternate === null ? Error(f(467)) : Error(f(310));
      qe = e, e = {
        memoizedState: qe.memoizedState,
        baseState: qe.baseState,
        baseQueue: qe.baseQueue,
        queue: qe.queue,
        next: null
      }, ct === null ? Se.memoizedState = ct = e : ct = ct.next = e;
    }
    return ct;
  }
  function Lu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ai(e) {
    var t = Mi;
    return Mi += 1, jn === null && (jn = []), e = vf(jn, e, t), t = Se, (ct === null ? t.memoizedState : ct.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? ud : sd), e;
  }
  function Xu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ai(e);
      if (e.$$typeof === T) return;
      if (e.$$typeof === $) return _t(e);
    }
    throw Error(f(438, String(e)));
  }
  function Cc(e) {
    var t = null, l = Se.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = Se.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Lu(), Se.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Le;
    return t.index++, l;
  }
  function Ll(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Qu(e) {
    var t = nt();
    return Dc(t, qe, e);
  }
  function Dc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var c = s = null, r = null, g = t, _ = !1;
      do {
        var N = g.lane & -536870913;
        if (N !== g.lane ? (we & N) === N : (Vl & N) === N) {
          var h = g.revertLane;
          if (h === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), N === Ya && (_ = !0);
          else if ((Vl & h) === h) {
            g = g.next, h === Ya && (_ = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, r === null ? (c = r = N, s = i) : r = r.next = N, Se.lanes |= h, va |= h;
          N = g.action, Qa && l(i, N), i = g.hasEagerState ? g.eagerState : l(i, N);
        } else
          h = {
            lane: N,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, r === null ? (c = r = h, s = i) : r = r.next = h, Se.lanes |= N, va |= N;
        g = g.next;
      } while (g !== null && g !== t);
      if (r === null ? s = i : r.next = c, !Vt(i, e.memoizedState) && (ot = !0, _ && (l = pn, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = r, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Rc(e) {
    var t = nt(), l = t.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Vt(i, t.memoizedState) || (ot = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Tf(e, t, l) {
    var a = Se, n = nt(), i = Te;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = t();
    var s = !Vt(
      (qe || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, ot = !0), n = n.queue, kc(Af.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || ct !== null && (ct.memoizedState.tag & 1) !== 0, Nn(
      e ? 9 : 8,
      { destroy: void 0 },
      Mf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Ve === null) throw Error(f(349));
      i || (Vl & 127) !== 0 || Ef(a, t, l);
    }
    return l;
  }
  function Ef(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Se.updateQueue, t === null ? (t = Lu(), Se.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Mf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Of(t) && wf(e);
  }
  function Af(e, t, l) {
    return l(function() {
      Of(t) && wf(e);
    });
  }
  function Of(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Vt(e, l);
    } catch {
      return !0;
    }
  }
  function wf(e) {
    var t = Ra(e, 2);
    t !== null && Gt(t, e, 2);
  }
  function Hc(e) {
    var t = wt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Qa) {
        sl(!0);
        try {
          l();
        } finally {
          sl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ll,
      lastRenderedState: e
    }, t;
  }
  function Cf(e, t, l, a) {
    return e.baseState = l, Dc(
      e,
      qe,
      typeof a == "function" ? a : Ll
    );
  }
  function G0(e, t, l, a, n) {
    if (Wu(e)) throw Error(f(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      R.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Df(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Df(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = R.T, s = {};
      s.types = i !== null ? i.types : null, R.T = s;
      try {
        var c = l(n, a), r = R.S;
        r !== null && r(s, c), Rf(e, t, c);
      } catch (g) {
        Uc(e, t, g);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), R.T = i;
      }
    } else
      try {
        i = l(n, a), Rf(e, t, i);
      } catch (g) {
        Uc(e, t, g);
      }
  }
  function Rf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Hf(e, t, a);
      },
      function(a) {
        return Uc(e, t, a);
      }
    ) : Hf(e, t, l);
  }
  function Hf(e, t, l) {
    t.status = "fulfilled", t.value = l, Uf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Df(e, l)));
  }
  function Uc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Uf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Uf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function kf(e, t) {
    return t;
  }
  function Bf(e, t) {
    if (Te) {
      var l = Ve.formState;
      if (l !== null) {
        e: {
          var a = Se;
          if (Te) {
            if (Xe) {
              t: {
                for (var n = Xe, i = al; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = il(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Xe = il(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            aa(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = wt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: kf,
      lastRenderedState: t
    }, l.queue = a, l = ad.bind(
      null,
      Se,
      a
    ), a.dispatch = l, a = Hc(!1), i = Vc.bind(
      null,
      Se,
      !1,
      a.queue
    ), a = wt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = G0.bind(
      null,
      Se,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Gf(e) {
    var t = nt();
    return Yf(t, qe, e);
  }
  function Yf(e, t, l) {
    if (t = Dc(
      e,
      t,
      kf
    )[0], e = Qu(Ll)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ai(t);
      } catch (s) {
        throw s === _n ? Hu : s;
      }
    else a = t;
    t = nt();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (Se.flags |= 2048, Nn(
      9,
      { destroy: void 0 },
      Y0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function Y0(e, t) {
    e.action = t;
  }
  function qf(e) {
    var t = nt(), l = qe;
    if (l !== null)
      return Yf(t, l, e);
    nt(), t = t.memoizedState, l = nt();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Nn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = Se.updateQueue, t === null && (t = Lu(), Se.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Vf() {
    return nt().memoizedState;
  }
  function Zu(e, t, l, a) {
    var n = wt();
    Se.flags |= e, n.memoizedState = Nn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Ku(e, t, l, a) {
    var n = nt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    qe !== null && a !== null && Ec(a, qe.memoizedState.deps) ? n.memoizedState = Nn(t, i, l, a) : (Se.flags |= e, n.memoizedState = Nn(
      1 | t,
      i,
      l,
      a
    ));
  }
  function Lf(e, t) {
    Zu(8390656, 8, e, t);
  }
  function kc(e, t) {
    Ku(2048, 8, e, t);
  }
  function q0(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = Lu(), Se.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Xf(e) {
    var t = nt().memoizedState;
    return q0({ ref: t, nextImpl: e }), function() {
      if ((Ue & 2) !== 0) throw Error(f(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Qf(e, t) {
    return Ku(4, 2, e, t);
  }
  function Zf(e, t) {
    return Ku(4, 4, e, t);
  }
  function Kf(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Wf(e, t, l) {
    l = l != null ? l.concat([e]) : null, Ku(4, 4, Kf.bind(null, t, e), l);
  }
  function Bc() {
  }
  function Jf(e, t) {
    var l = nt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Ec(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Ff(e, t) {
    var l = nt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Ec(t, a[1]))
      return a[0];
    if (a = e(), Qa) {
      sl(!0);
      try {
        e();
      } finally {
        sl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Gc(e, t, l) {
    return l === void 0 || (Vl & 1073741824) !== 0 && (we & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = um(), Se.lanes |= e, va |= e, l);
  }
  function $f(e, t, l, a) {
    return Vt(l, t) ? l : oa.current !== null ? (e = Gc(e, l, a), Vt(e, t) || (ot = !0), e) : (Vl & 106) === 0 || (Vl & 1073741824) !== 0 && (we & 261930) === 0 ? (ot = !0, e.memoizedState = l) : (e = um(), Se.lanes |= e, va |= e, t);
  }
  function If(e, t, l, a, n) {
    var i = ee.p;
    ee.p = i !== 0 && 8 > i ? i : 8;
    var s = R.T, c = {};
    c.types = s !== null ? s.types : null, R.T = c, Vc(e, !1, t, l);
    try {
      var r = n(), g = R.S;
      if (g !== null && g(c, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var _ = U0(
          r,
          a
        );
        Oi(
          e,
          t,
          _,
          Kt(e)
        );
      } else
        Oi(
          e,
          t,
          a,
          Kt(e)
        );
    } catch (N) {
      Oi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        Kt()
      );
    } finally {
      ee.p = i, s !== null && c.types !== null && (s.types = c.types), R.T = s;
    }
  }
  function V0() {
  }
  function Yc(e, t, l, a) {
    if (e.tag !== 5) throw Error(f(476));
    var n = Pf(e).queue;
    If(
      e,
      n,
      t,
      it,
      l === null ? V0 : function() {
        return ed(e), l(a);
      }
    );
  }
  function Pf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: it,
      baseState: it,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ll,
        lastRenderedState: it
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ll,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function ed(e) {
    var t = Pf(e);
    t.next === null && (t = e.alternate.memoizedState), Oi(
      e,
      t.next.queue,
      {},
      Kt()
    );
  }
  function qc() {
    return _t(Ln);
  }
  function td() {
    return nt().memoizedState;
  }
  function ld() {
    return nt().memoizedState;
  }
  function L0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Kt();
          e = sa(l);
          var a = ca(t, e, l);
          a !== null && (Gt(a, t, l), Ni(a, t, l)), t = { cache: vc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function X0(e, t, l) {
    var a = Kt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wu(e) ? nd(t, l) : (l = uc(e, t, l, a), l !== null && (Gt(l, e, a), id(l, t, a)));
  }
  function ad(e, t, l) {
    var a = Kt();
    Oi(e, t, l, a);
  }
  function Oi(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Wu(e)) nd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, c = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = c, Vt(c, s))
            return zu(e, t, n, 0), Ve === null && Nu(), !1;
        } catch {
        } finally {
        }
      if (l = uc(e, t, n, a), l !== null)
        return Gt(l, e, a), id(l, t, a), !0;
    }
    return !1;
  }
  function Vc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: Do(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wu(e)) {
      if (t) throw Error(f(479));
    } else
      t = uc(
        e,
        l,
        a,
        2
      ), t !== null && Gt(t, e, 2);
  }
  function Wu(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function nd(e, t) {
    Sn = qu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function id(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, ei(e, l);
    }
  }
  var Ju = {
    readContext: _t,
    use: Xu,
    useCallback: Pe,
    useContext: Pe,
    useEffect: Pe,
    useImperativeHandle: Pe,
    useLayoutEffect: Pe,
    useInsertionEffect: Pe,
    useMemo: Pe,
    useReducer: Pe,
    useRef: Pe,
    useState: Pe,
    useDebugValue: Pe,
    useDeferredValue: Pe,
    useTransition: Pe,
    useSyncExternalStore: Pe,
    useId: Pe,
    useHostTransitionStatus: Pe,
    useFormState: Pe,
    useActionState: Pe,
    useOptimistic: Pe,
    useMemoCache: Pe,
    useCacheRefresh: Pe,
    useEffectEvent: Pe
  }, ud = {
    readContext: _t,
    use: Xu,
    useCallback: function(e, t) {
      return wt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: _t,
    useEffect: Lf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Zu(
        4194308,
        4,
        Kf.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Zu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Zu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = wt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Qa) {
        sl(!0);
        try {
          e();
        } finally {
          sl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = wt();
      if (l !== void 0) {
        var n = l(t);
        if (Qa) {
          sl(!0);
          try {
            l(t);
          } finally {
            sl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = X0.bind(
        null,
        Se,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = wt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Hc(e);
      var t = e.queue, l = ad.bind(null, Se, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = wt();
      return Gc(l, e, t);
    },
    useTransition: function() {
      var e = Hc(!1);
      return e = If.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), wt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = Se, n = wt();
      if (Te) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = t(), Ve === null)
          throw Error(f(349));
        (we & 127) !== 0 || Ef(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, Lf(Af.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, Nn(
        9,
        { destroy: void 0 },
        Mf.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = wt(), t = Ve.identifierPrefix;
      if (Te) {
        var l = _l, a = pl;
        l = (a & ~(1 << 32 - ht(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Vu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = k0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: qc,
    useFormState: Bf,
    useActionState: Bf,
    useOptimistic: function(e) {
      var t = wt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Vc.bind(
        null,
        Se,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Cc,
    useCacheRefresh: function() {
      return wt().memoizedState = L0.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = wt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ue & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: _t,
    use: Xu,
    useCallback: Jf,
    useContext: _t,
    useEffect: kc,
    useImperativeHandle: Wf,
    useInsertionEffect: Qf,
    useLayoutEffect: Zf,
    useMemo: Ff,
    useReducer: Qu,
    useRef: Vf,
    useState: function() {
      return Qu(Ll);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = nt();
      return $f(
        l,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Qu(Ll)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        t
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: qc,
    useFormState: Gf,
    useActionState: Gf,
    useOptimistic: function(e, t) {
      var l = nt();
      return Cf(l, qe, e, t);
    },
    useMemoCache: Cc,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  }, Q0 = {
    readContext: _t,
    use: Xu,
    useCallback: Jf,
    useContext: _t,
    useEffect: kc,
    useImperativeHandle: Wf,
    useInsertionEffect: Qf,
    useLayoutEffect: Zf,
    useMemo: Ff,
    useReducer: Rc,
    useRef: Vf,
    useState: function() {
      return Rc(Ll);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = nt();
      return qe === null ? Gc(l, e, t) : $f(
        l,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Rc(Ll)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        t
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: qc,
    useFormState: qf,
    useActionState: qf,
    useOptimistic: function(e, t) {
      var l = nt();
      return qe !== null ? Cf(l, qe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Cc,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  };
  function Lc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : B({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Xc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Kt(), n = sa(a);
      n.payload = t, l != null && (n.callback = l), t = ca(e, n, a), t !== null && (Gt(t, e, a), Ni(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Kt(), n = sa(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = ca(e, n, a), t !== null && (Gt(t, e, a), Ni(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Kt(), a = sa(l);
      a.tag = 2, t != null && (a.callback = t), t = ca(e, a, l), t !== null && (Gt(t, e, l), Ni(t, e, l));
    }
  };
  function cd(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !gi(l, a) || !gi(n, i) : !0;
  }
  function od(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Xc.enqueueReplaceState(t, t.state, null);
  }
  function Za(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = B({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function rd(e) {
    ju(e);
  }
  function fd(e) {
    console.error(e);
  }
  function dd(e) {
    ju(e);
  }
  function Fu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function md(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Qc(e, t, l) {
    return l = sa(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Fu(e, t);
    }, l;
  }
  function hd(e) {
    return e = sa(e), e.tag = 3, e;
  }
  function vd(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        md(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      md(t, l, a), typeof n != "function" && (ga === null ? ga = /* @__PURE__ */ new Set([this]) : ga.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Z0(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Ba(
        t,
        l,
        n,
        !0
      ), l = bt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Mt === null ? ys() : l.alternate === null && et === 0 && (et = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Uu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Oo(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Uu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Oo(e, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Oo(e, a, n), ys(), !1;
    }
    if (Te)
      return t = bt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== fc && (e = Error(f(422), { cause: a }), pi(el(e, l)))) : (a !== fc && (t = Error(f(423), {
        cause: a
      }), pi(
        el(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = el(a, l), n = Qc(
        e.stateNode,
        a,
        n
      ), bc(e, n), et !== 4 && (et = 2)), !1;
    var i = Error(f(520), { cause: a });
    if (i = el(i, l), Bi === null ? Bi = [i] : Bi.push(i), et !== 4 && (et = 2), t === null) return !0;
    a = el(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Qc(l.stateNode, a, e), bc(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (ga === null || !ga.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = hd(n), vd(
              n,
              e,
              l,
              a
            ), bc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Zc = Error(f(461)), ot = !1;
  function mt(e, t, l, a) {
    t.child = e === null ? pf(t, null, l, a) : Xa(
      t,
      e.child,
      l,
      a
    );
  }
  function gd(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var c in a)
        c !== "ref" && (s[c] = a[c]);
    } else s = a;
    return Ga(t), a = Mc(
      e,
      t,
      l,
      s,
      i,
      n
    ), c = Ac(), e !== null && !ot ? (Oc(e, t, n), Xl(e, t, n)) : (Te && c && Au(t), t.flags |= 1, mt(e, t, a, n), t.child);
  }
  function yd(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !sc(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, xd(
        e,
        t,
        i,
        a,
        n
      )) : (e = Eu(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !eo(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : gi, l(s, a) && e.ref === t.ref)
        return Xl(e, t, n);
    }
    return t.flags |= 1, e = Bl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function xd(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (gi(i, a) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = a = i, eo(e, n))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, Xl(e, t, n);
    }
    return Kc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function pd(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return _d(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ru(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Sf(t, i) : jc(), jf(t);
      else
        return a = t.lanes = 536870912, _d(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (Ru(t, i.cachePool), Sf(t, i), fa(), t.memoizedState = null) : (e !== null && Ru(t, null), jc(), fa());
    return mt(e, t, n, l), t.child;
  }
  function wi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function _d(e, t, l, a, n) {
    var i = yc();
    return i = i === null ? null : { parent: st._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && Ru(t, null), jc(), jf(t), e !== null && Ba(e, t, a, !0), t.childLanes = n, null;
  }
  function $u(e, t) {
    return t = Iu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function bd(e, t, l) {
    return Xa(t, e.child, null, l), e = $u(t, t.pendingProps), e.flags |= 2, Lt(t), t.memoizedState = null, e;
  }
  function K0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Te) {
        if (a.mode === "hidden")
          return e = $u(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, wi(null, e);
        if (zc(t), (e = Xe) ? (e = Km(
          e,
          al
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: pl, overflow: _l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(e), l.return = t, t.child = l, vt = t, Xe = null)) : e = null, e === null) throw aa(t);
        return t.lanes = 536870912, null;
      }
      return $u(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (zc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = bd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(f(558));
      else if (ot || Ba(e, t, l, !1), n = (l & e.childLanes) !== 0, ot || n) {
        if (oa.current === null) {
          if (a = Ve, a !== null && (s = ti(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, Ra(e, s), Gt(a, e, s), Zc;
          ys();
        }
        t = bd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Xe = il(s.nextSibling), vt = t, Te = !0, la = null, al = !1, e !== null && sf(t, e), t = $u(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Bl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function zn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Kc(e, t, l, a, n) {
    return Ga(t), l = Mc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = Ac(), e !== null && !ot ? (Oc(e, t, n), Xl(e, t, n)) : (Te && a && Au(t), t.flags |= 1, mt(e, t, l, n), t.child);
  }
  function Sd(e, t, l, a, n, i) {
    return Ga(t), t.updateQueue = null, l = zf(
      t,
      a,
      l,
      n
    ), Nf(e), a = Ac(), e !== null && !ot ? (Oc(e, t, i), Xl(e, t, i)) : (Te && a && Au(t), t.flags |= 1, mt(e, t, l, i), t.child);
  }
  function jd(e, t, l, a, n) {
    if (Ga(t), t.stateNode === null) {
      var i = vn, s = l.contextType;
      typeof s == "object" && s !== null && (i = _t(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Xc, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, pc(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? _t(s) : vn, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Lc(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Xc.enqueueReplaceState(i, i.state, null), Ti(t, a, i, n), zi(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var c = t.memoizedProps, r = Za(l, c);
      i.props = r;
      var g = i.context, _ = l.contextType;
      s = vn, typeof _ == "object" && _ !== null && (s = _t(_));
      var N = l.getDerivedStateFromProps;
      _ = typeof N == "function" || typeof i.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, _ || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c || g !== s) && od(
        t,
        i,
        a,
        s
      ), ua = !1;
      var h = t.memoizedState;
      i.state = h, Ti(t, a, i, n), zi(), g = t.memoizedState, c || h !== g || ua ? (typeof N == "function" && (Lc(
        t,
        l,
        N,
        a
      ), g = t.memoizedState), (r = ua || cd(
        t,
        l,
        r,
        a,
        h,
        g,
        s
      )) ? (_ || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), i.props = a, i.state = g, i.context = s, a = r) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, _c(e, t), s = t.memoizedProps, _ = Za(l, s), i.props = _, N = t.pendingProps, h = i.context, g = l.contextType, r = vn, typeof g == "object" && g !== null && (r = _t(g)), c = l.getDerivedStateFromProps, (g = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== N || h !== r) && od(
        t,
        i,
        a,
        r
      ), ua = !1, h = t.memoizedState, i.state = h, Ti(t, a, i, n), zi();
      var p = t.memoizedState;
      s !== N || h !== p || ua || e !== null && e.dependencies !== null && Cu(e.dependencies) ? (typeof c == "function" && (Lc(
        t,
        l,
        c,
        a
      ), p = t.memoizedState), (_ = ua || cd(
        t,
        l,
        _,
        a,
        h,
        p,
        r
      ) || e !== null && e.dependencies !== null && Cu(e.dependencies)) ? (g || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, p, r), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        p,
        r
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = p), i.props = a, i.state = p, i.context = r, a = _) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, zn(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = Xa(
      t,
      e.child,
      null,
      n
    ), t.child = Xa(
      t,
      null,
      l,
      n
    )) : mt(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Xl(
      e,
      t,
      n
    ), e;
  }
  function Nd(e, t, l, a) {
    return Ua(), t.flags |= 256, mt(e, t, l, a), t.child;
  }
  var Wc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Jc(e) {
    return { baseLanes: e, cachePool: mf() };
  }
  function Fc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Zt), e;
  }
  function zd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (St.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Te) {
        if (n ? ra(t) : fa(), (e = Xe) ? (e = Km(
          e,
          al
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: pl, overflow: _l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(e), l.return = t, t.child = l, vt = t, Xe = null)) : e = null, e === null) throw aa(t);
        return Fo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (fa(), n = t.mode, i = Iu(
        { mode: "hidden", children: i },
        n
      ), a = Ha(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = Jc(l), a.childLanes = Fc(
        e,
        s,
        l
      ), t.memoizedState = Wc, wi(null, a)) : (ra(t), $c(t, i));
    }
    var c = e.memoizedState;
    if (c !== null) {
      var r = c.dehydrated;
      if (r !== null)
        return W0(
          e,
          t,
          i,
          s,
          a,
          r,
          c,
          l
        );
    }
    return n ? (fa(), n = a.fallback, i = t.mode, c = e.child, r = c.sibling, a = Bl(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, r !== null ? n = Bl(r, n) : (n = Ha(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, wi(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Jc(l) : (i = n.cachePool, i !== null ? (c = st._currentValue, i = i.parent !== c ? { parent: c, pool: c } : i) : i = mf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Fc(
      e,
      s,
      l
    ), t.memoizedState = Wc, wi(e.child, a)) : (ra(t), l = e.child, e = l.sibling, l = Bl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function $c(e, t) {
    return t = Iu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Iu(e, t) {
    return e = Ht(22, e, null, t), e.lanes = 0, e;
  }
  function Pu(e, t, l) {
    return Xa(t, e.child, null, l), e = $c(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function W0(e, t, l, a, n, i, s, c) {
    if (l)
      return t.flags & 256 ? (ra(t), t.flags &= -257, Pu(
        e,
        t,
        c
      )) : t.memoizedState !== null ? (fa(), t.child = e.child, t.flags |= 128, null) : (fa(), i = n.fallback, s = t.mode, n = Iu(
        { mode: "visible", children: n.children },
        s
      ), i = Ha(
        i,
        s,
        c,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, Xa(t, e.child, null, c), n = t.child, n.memoizedState = Jc(c), n.childLanes = Fc(
        e,
        a,
        c
      ), t.memoizedState = Wc, wi(null, n));
    if (ra(t), Fo(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var r = a.dgst;
      return a = r, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, pi({ value: n, source: null, stack: null })), Pu(
        e,
        t,
        c
      );
    }
    if (ot || Ba(e, t, c, !1), a = (c & e.childLanes) !== 0, ot || a) {
      if (oa.current !== null)
        return Pu(
          e,
          t,
          c
        );
      if (a = Ve, a !== null && (n = ti(
        a,
        c
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, Ra(e, n), Gt(a, e, n), Zc;
      return Jo(i) || ys(), Pu(
        e,
        t,
        c
      );
    }
    return Jo(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Xe = il(i.nextSibling), vt = t, Te = !0, la = null, al = !1, e !== null && sf(t, e), t = $c(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Td(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), wu(e.return, t, l);
  }
  function Ed(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Yu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function es(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function Ic(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Pc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = St.current;
    if (t.flags & 128)
      return Ei(t, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Ei(t, s), n === "backwards" && e !== null ? (Ic(e), mt(e, t, a, l), Ic(e)) : mt(e, t, a, l), a = Te ? xi : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Td(e, l, t);
        else if (e.tag === 19)
          Td(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        l = Ed(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Ic(t)), es(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Yu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        es(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        es(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Ed(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), es(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function Md(e, t, l) {
    var a = t.pendingProps;
    return na(t, t.type, a.value), mt(e, t, a.children, l), t.child;
  }
  function Xl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), va |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Ba(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(f(153));
    if (t.child !== null) {
      for (e = t.child, l = Bl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Bl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function eo(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Cu(e)));
  }
  function J0(e, t, l) {
    switch (t.tag) {
      case 3:
        Yt(t, t.stateNode.containerInfo), na(t, st, e.memoizedState.cache), Ua();
        break;
      case 27:
      case 5:
        Ee(t);
        break;
      case 4:
        Yt(t, t.stateNode.containerInfo);
        break;
      case 10:
        na(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, zc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ra(t), t.flags |= 128, null;
          a = Ba(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? zd(e, t, l) : (ra(t), e = Xl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        ra(t);
        break;
      case 19:
        if (t.flags & 128)
          return Pc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (Ba(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Pc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Ei(t, St.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, pd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        na(t, st, e.memoizedState.cache);
    }
    return Xl(e, t, l);
  }
  function Ad(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!eo(e, l) && (t.flags & 128) === 0)
          return ot = !1, J0(
            e,
            t,
            l
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, Te && (t.flags & 1048576) !== 0 && uf(t, xi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Va(t.elementType), t.type = e, typeof e == "function")
            sc(e) ? (a = Za(e, a), t.tag = 1, t = jd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Kc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === O) {
                t.tag = 11, t = gd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === le) {
                t.tag = 14, t = yd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === $) {
                t.tag = 10, t.type = e, t = Md(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = L(e) || e, Error(f(306, t, ""));
          }
        }
        return t;
      case 0:
        return Kc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Za(
          a,
          t.pendingProps
        ), jd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Yt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(f(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, _c(e, t), Ti(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, na(t, st, a), a !== i.cache && hc(
            t,
            [st],
            l,
            !0
          ), zi(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Nd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = el(
                Error(f(424)),
                t
              ), pi(n), t = Nd(
                e,
                t,
                a,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Xe = il(e.firstChild), vt = t, Te = !0, la = null, al = !0, l = pf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ua(), a === n) {
              t = Xl(
                e,
                t,
                l
              );
              break e;
            }
            mt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return zn(e, t), e === null ? (l = eh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Te || (t.stateNode = Dm(
          t.type,
          t.pendingProps,
          lt.current,
          t
        )) : t.memoizedState = eh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ee(t), e === null && Te && (a = t.stateNode = Fm(
          t.type,
          t.pendingProps,
          lt.current
        ), vt = t, al = !0, n = Xe, pa(t.type) ? ($o = n, Xe = il(a.firstChild)) : Xe = n), mt(
          e,
          t,
          t.pendingProps.children,
          l
        ), zn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Te && ((n = a = Xe) && (a = Lv(
          a,
          t.type,
          t.pendingProps,
          al
        ), a !== null ? (t.stateNode = a, vt = t, Xe = il(a.firstChild), al = !1, n = !0) : n = !1), n || aa(t)), Ee(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Vo(n, i) ? a = null : s !== null && Vo(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = Mc(
          e,
          t,
          B0,
          null,
          null,
          l
        ), Ln._currentValue = n), zn(e, t), mt(e, t, a, l), t.child;
      case 6:
        return e === null && Te && ((e = l = Xe) && (l = Xv(
          l,
          t.pendingProps,
          al
        ), l !== null ? (t.stateNode = l, vt = t, Xe = null, e = !0) : e = !1), e || aa(t)), null;
      case 13:
        return zd(e, t, l);
      case 4:
        return Yt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Xa(
          t,
          null,
          a,
          l
        ) : mt(e, t, a, l), t.child;
      case 11:
        return gd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, zn(e, t), mt(e, t, a, l), t.child;
      case 8:
        return mt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return mt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Md(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Ga(t), n = _t(n), a = a(n), t.flags |= 1, mt(e, t, a, l), t.child;
      case 14:
        return yd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return xd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Pc(e, t, l);
      case 31:
        return K0(e, t, l);
      case 22:
        return pd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Ga(t), a = _t(st), e === null ? (n = yc(), n === null && (n = Ve, i = vc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, pc(t), na(t, st, n)) : ((e.lanes & l) !== 0 && (_c(e, t), Ti(t, null, null, l), zi()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), na(t, st, a)) : (a = i.cache, na(t, st, a), a !== n.cache && hc(
          t,
          [st],
          l,
          !0
        ))), mt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Te && Au(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : zn(e, t), mt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(f(156, t.tag));
  }
  function Ql(e) {
    e.flags |= 4;
  }
  function to(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? nh(t, a) : nh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (rm()) e.flags |= 8192;
        else
          throw La = Uu, xc;
    } else e.flags &= -16777217;
  }
  function Od(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ih(t))
      if (rm()) e.flags |= 8192;
      else
        throw La = Uu, xc;
  }
  function ts(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ou() : 536870912, e.lanes |= t, On |= t);
  }
  function Ci(e, t) {
    if (!Te)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function F0(e, t, l) {
    var a = t.pendingProps;
    switch (rc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ql(st), D(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (xn(t) ? Ql(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, dc())), Qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Ql(t), i !== null ? (Qe(t), Od(t, i)) : (Qe(t), to(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Ql(t), Qe(t), Od(t, i)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ql(t), Qe(t), to(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ft(t), l = lt.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ql(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(f(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = He.current, xn(t) ? cf(t) : (e = Fm(n, a, l), t.stateNode = e, Ql(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ft(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ql(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(f(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = He.current, xn(t))
            cf(t);
          else {
            var s = Li(
              lt.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            i[ut] = t, i[xt] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (Nt(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ql(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, to(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Ql(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(f(166));
          if (e = lt.current, xn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = vt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[ut] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Am(e.nodeValue, l)), e || aa(t, !0);
          } else
            e = Li(e).createTextNode(
              a
            ), e[ut] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = xn(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(f(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(557));
              e[ut] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            l = dc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = xn(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(f(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[ut] = t;
            } else
              Ua(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), n = !1;
          } else
            n = dc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
        }
        return Lt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), ts(t, t.updateQueue), Qe(t), null);
      case 4:
        return D(), e === null && ko(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return ql(t.type), Qe(t), null;
      case 19:
        if (Tc(t), a = t.memoizedState, a === null) return Qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Ci(a, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = Yu(e), i !== null) {
                  for (t.flags |= 128, Ci(a, !1), e = i.updateQueue, t.updateQueue = e, ts(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    lf(l, e), l = l.sibling;
                  return Ei(
                    t,
                    St.current & 1 | 2
                  ), Te && Gl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Tt() > ms && (t.flags |= 128, n = !0, Ci(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Yu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, ts(t, e), Ci(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !Te)
                return Qe(t), null;
            } else
              2 * Tt() - a.renderingStartTime > ms && l !== 536870912 && (t.flags |= 128, n = !0, Ci(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Tt(), e.sibling = null, i = St.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Te ? Ei(t, i) : (l = i, re(bt, t), re(St, l), Mt === null && (Mt = t)), Te && Gl(t, a.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return Lt(t), Nc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), l = t.updateQueue, l !== null && ts(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && w(qa), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ql(st), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(f(156, t.tag));
  }
  function $0(e, t) {
    switch (rc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ql(st), D(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ft(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Lt(t), t.alternate === null)
            throw Error(f(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Lt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(f(340));
          Ua();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Tc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return D(), null;
      case 10:
        return ql(t.type), null;
      case 22:
      case 23:
        return Lt(t), Nc(), e !== null && w(qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ql(st), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wd(e, t) {
    switch (rc(t), t.tag) {
      case 3:
        ql(st), D();
        break;
      case 26:
      case 27:
      case 5:
        Ft(t);
        break;
      case 4:
        D();
        break;
      case 31:
        t.memoizedState !== null && Lt(t);
        break;
      case 13:
        Lt(t);
        break;
      case 19:
        Tc(t);
        break;
      case 10:
        ql(t.type);
        break;
      case 22:
      case 23:
        Lt(t), Nc(), e !== null && w(qa);
        break;
      case 24:
        ql(st);
    }
  }
  function Di(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Ge(t, t.return, c);
    }
  }
  function da(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, n = t;
              var r = l, g = c;
              try {
                g();
              } catch (_) {
                Ge(
                  n,
                  r,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (_) {
      Ge(t, t.return, _);
    }
  }
  function Cd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        bf(t, l);
      } catch (a) {
        Ge(e, e.return, a);
      }
    }
  }
  function Dd(e, t, l) {
    l.props = Za(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ge(e, t, a);
    }
  }
  function bl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = Ul(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Ym(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Wt(e);
              x(
                e.child,
                !1,
                qv,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (c) {
      Ge(e, t, c);
    }
  }
  function jt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ge(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ge(e, t, n);
        }
      else l.current = null;
  }
  function ls(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        Zm(
          e.stateNode,
          t[l]
        );
  }
  function Rd(e) {
    for (var t = e.return; t !== null && (ao(t) && Zm(e.stateNode, t.stateNode), !lo(t)); )
      t = t.return;
  }
  function Ri(e) {
    for (var t = e.return; t !== null && (ao(t) && Vv(e.stateNode, t.stateNode), !lo(t)); )
      t = t.return;
  }
  function lo(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ao(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function no(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  function io(e, t, l) {
    try {
      var a = e.stateNode;
      jv(a, e.type, l, t), a[xt] = t;
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  function Hd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && pa(e.type) || e.tag === 4;
  }
  function uo(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && pa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function so(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = xl)), ls(e, a), Re = !0;
    else if (n !== 4 && (n === 27 && (ls(e, a), a = null, pa(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (so(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        so(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function as(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), ls(e, a), Re = !0;
    else if (n !== 4 && (n === 27 && (ls(e, a), a = null, pa(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (as(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        as(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Ud(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      Nt(t, a, l), t[ut] = e, t[xt] = l;
    } catch (i) {
      Ge(e, e.return, i);
    }
  }
  var ns = !1, Xt = null;
  function kd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ns = !0);
  }
  var Sl = null;
  function Bd() {
    var e = Sl;
    return Sl = null, e;
  }
  var Ut = 0;
  function Tn(e, t, l, a, n) {
    return Ut = 0, Gd(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Gd(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var c = Qo(s);
          a.push(c), c.view && (i = !0);
        } else
          i || Qo(s).view && (i = !0);
        ns = !0, Bm(
          s,
          Ut === 0 ? t : t + "_" + Ut,
          l
        ), Ut++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Gd(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function jl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Gm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || jl(
        e.child,
        t
      )), e = e.sibling;
  }
  function is(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (is(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(f(544));
          var l = t.name;
          t = kl(t.default, t.share), t !== "none" && (Tn(
            e,
            l,
            t,
            null,
            !1
          ) || jl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function co(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = Ul(a, l), i = kl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Tn(e, n, i, null, !1) ? (is(e), l.paired || t || Rn(e, a.onEnter)) : jl(e.child, !1) : is(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        co(e, t), e = e.sibling;
    else is(e);
  }
  function oo(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = kl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Tn(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, Rn(e, l.onShare)) : jl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            oo(e);
          }
          e = e.sibling;
        }
    }
  }
  function ro(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Ul(t, e.stateNode), a = Xt !== null ? Xt.get(l) : void 0, n = kl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Tn(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Xt.delete(l), Rn(e, t.onShare)) : Rn(e, t.onExit) : jl(e.child, !1)), Xt !== null && oo(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ro(e), e = e.sibling;
    else
      Xt !== null && oo(e);
  }
  function Yd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Ul(t, e.stateNode);
        t = kl(t.default, t.update), e.flags &= -5, t !== "none" && Tn(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Yd(e);
      e = e.sibling;
    }
  }
  function fo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, jl(e.child, !1));
          }
          fo(e);
        }
        e = e.sibling;
      }
  }
  function us(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, jl(e.child, !1), fo(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        us(e), e = e.sibling;
    else fo(e);
  }
  function qd(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? jl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && qd(e), e = e.sibling;
  }
  function mo(e, t, l, a, n, i, s) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var r = t.stateNode;
        if (i !== null && Ut < i.length) {
          var g = i[Ut], _ = Qo(r);
          (g.view || _.view) && (c = !0);
          var N;
          if (N = (e.flags & 4) === 0)
            if (_.clip) N = !0;
            else {
              N = g.rect;
              var h = _.rect;
              N = N.y !== h.y || N.x !== h.x || N.height !== h.height || N.width !== h.width;
            }
          N && (e.flags |= 4), _.abs ? _ = !g.abs : (g = g.rect, _ = _.rect, _ = g.height !== _.height || g.width !== _.width), _ && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Bm(
          r,
          Ut === 0 ? l : l + "_" + Ut,
          n
        ), c && (e.flags & 4) !== 0 || (Sl === null && (Sl = []), Sl.push(
          r,
          Ut === 0 ? a : a + "_" + Ut,
          t.memoizedProps
        )), Ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : mo(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Vd(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = Ul(l, a), i = kl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var c = e.child;
        Ut = 0, n = mo(
          a,
          c,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && Rn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Vd(e);
      e = e.sibling;
    }
  }
  var gt = !1, ke = !1, Nl = !1, ho = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, yt = null, zl = !1, Hi = !1, ss = !1, vo = !1;
  function I0(e, t, l) {
    if (e = e.containerInfo, Yo = Xn, e = Zr(e), ec(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var c = 0, r = -1, g = -1, _ = 0, N = 0, h = e, p = null;
            t: for (; ; ) {
              for (var U; h !== a || i !== 0 && h.nodeType !== 3 || (r = c + i), h !== s || n !== 0 && h.nodeType !== 3 || (g = c + n), h.nodeType === 3 && (c += h.nodeValue.length), (U = h.firstChild) !== null; )
                p = h, h = U;
              for (; ; ) {
                if (h === e) break t;
                if (p === a && ++_ === i && (r = c), p === s && ++N === n && (g = c), (U = h.nextSibling) !== null) break;
                h = p, p = h.parentNode;
              }
              h = U;
            }
            a = r === -1 || g === -1 ? null : { start: r, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (qo = { focusedElem: e, selectionRange: a }, Xn = !1, l = (l & 335544064) === l, yt = t, t = l ? 9270 : 1024; yt !== null; ) {
      if (e = yt, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && ro(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && kd(e), cs(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && ro(a), cs(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && kd(e), cs(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, yt = a) : (l && Yd(e), cs(l));
      }
    }
    Xt = null;
  }
  function cs(e) {
    for (; yt !== null; ) {
      var t = yt, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var s = Za(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              Ge(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Wo(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Wo(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = Ul(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = kl(n.default, n.update), n !== "none" && Tn(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, yt = a;
        break;
      }
      yt = t.return;
    }
  }
  function Xd(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Tl(e, l), a & 4 && Di(5, l);
        break;
      case 1:
        if (Tl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Ge(l, l.return, s);
            }
          else {
            var n = Za(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Ge(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Cd(l), a & 512 && bl(l, l.return);
        break;
      case 3:
        if (Tl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            bf(e, t);
          } catch (s) {
            Ge(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ud(l);
      case 26:
      case 5:
        Tl(e, l), t === null && a & 4 && no(l), a & 512 && bl(l, l.return);
        break;
      case 12:
        Tl(e, l);
        break;
      case 31:
        Tl(e, l), a & 4 && Wd(e, l);
        break;
      case 13:
        Tl(e, l), a & 4 && Jd(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = rv.bind(
          null,
          l
        ), Qv(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || gt, !a) {
          var i = t !== null && t.memoizedState !== null || ke;
          t = gt, n = ke, gt = a, (ke = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), fl(
            e,
            l,
            a
          )) : Tl(e, l), gt = t, ke = n;
        }
        break;
      case 30:
        Tl(e, l), a & 512 && bl(l, l.return);
        break;
      case 7:
        a & 512 && bl(l, l.return);
      default:
        Tl(e, l);
    }
  }
  function go(e, t) {
    for (e = e.child; e !== null; )
      Qd(e, t), e = e.sibling;
  }
  function Qd(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (r) {
          Ge(e, e.return, r);
        }
        yo(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Re = !0;
        } catch (r) {
          Ge(e, e.return, r);
        }
        break;
      case 18:
        try {
          var c = e.stateNode;
          t ? km(c, !0) : km(e.stateNode, !1);
        } catch (r) {
          Ge(e, e.return, r);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && go(e, t);
        break;
      default:
        go(e, t);
    }
  }
  function yo(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              Qd(l, a);
              break e;
            case 22:
              l.memoizedState === null && yo(l, a);
              break e;
            default:
              yo(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Zd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Zd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && wa(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Je = null, kt = !1;
  function ol(e, t, l) {
    for (l = l.child; l !== null; )
      Kd(e, t, l), l = l.sibling;
  }
  function Kd(e, t, l) {
    if (Et && typeof Et.onCommitFiberUnmount == "function")
      try {
        Et.onCommitFiberUnmount(Jl, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        ke || jt(l, t), ol(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !ke && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        ke || jt(l, t), Ri(l);
        var a = Je, n = kt;
        pa(l.type) && (Je = l.stateNode, kt = !1), ol(
          e,
          t,
          l
        ), $m(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Je = a, kt = n;
        break;
      case 5:
        ke || jt(l, t), Ri(l);
      case 6:
        if (l.tag === 6 && Ri(l), a = Je, n = kt, Je = null, ol(
          e,
          t,
          l
        ), Je = a, kt = n, Je !== null)
          if (kt)
            try {
              (Je.nodeType === 9 ? Je.body : Je.nodeName === "HTML" ? Je.ownerDocument.body : Je).removeChild(l.stateNode), Re = !0;
            } catch (i) {
              Ge(
                l,
                t,
                i
              );
            }
          else
            try {
              Je.removeChild(l.stateNode), Re = !0;
            } catch (i) {
              Ge(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Je !== null && (kt ? (e = Je, Um(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Qn(e)) : Um(Je, l.stateNode));
        break;
      case 4:
        a = Je, n = kt, Je = l.stateNode.containerInfo, kt = !0, ol(
          e,
          t,
          l
        ), Je = a, kt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        da(2, l, t), ke || da(4, l, t), ol(
          e,
          t,
          l
        );
        break;
      case 1:
        ke || (jt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
          l,
          t,
          a
        )), ol(
          e,
          t,
          l
        );
        break;
      case 21:
        ol(
          e,
          t,
          l
        );
        break;
      case 22:
        ke = (a = ke) || l.memoizedState !== null, ol(
          e,
          t,
          l
        ), ke = a;
        break;
      case 30:
        jt(l, t), ol(
          e,
          t,
          l
        );
        break;
      case 7:
        ke || jt(l, t), ol(
          e,
          t,
          l
        );
        break;
      default:
        ol(
          e,
          t,
          l
        );
    }
  }
  function Wd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Qn(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
    }
  }
  function Jd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Qn(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
  }
  function P0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Ld()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Ld()), t;
      default:
        throw Error(f(435, e.tag));
    }
  }
  function os(e, t) {
    var l = P0(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = fv.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function Ct(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, c = t, r = c;
        e: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (pa(r.type)) {
                Je = r.stateNode, kt = !1;
                break e;
              }
              break;
            case 5:
              Je = r.stateNode, kt = !1;
              break e;
            case 3:
            case 4:
              Je = r.stateNode.containerInfo, kt = !0;
              break e;
          }
          r = r.return;
        }
        if (Je === null) throw Error(f(160));
        Kd(s, c, i), Je = null, kt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Fd(t, e, l), t = t.sibling;
  }
  var rl = null;
  function Fd(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        Ct(t, e, l), Dt(e), n & 4 && (da(3, e, e.return), Di(3, e), da(5, e, e.return));
        break;
      case 1:
        Ct(t, e, l), Dt(e), n & 512 && (ke || a === null || jt(a, a.return)), n & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = rl, Ct(t, e, l), Dt(e), n & 512 && (ke || a === null || jt(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = Dm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[$l] || a[ut] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), Nt(a, t, l), a[ut] = e, at(a), t = a;
                        break e;
                      case "link":
                        if (i = ah(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), Nt(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = ah(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), Nt(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, t));
                    }
                    a[ut] = e, at(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                gt || tr(i, e.type, e.stateNode);
            else
              e.stateNode = lh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || ke || t.parentNode.removeChild(t)) : n.count--, l === null ? gt || tr(i, e.type, e.stateNode) : lh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && io(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ct(t, e, l), Dt(e), n & 512 && (ke || a === null || jt(a, a.return)), a !== null && n & 4 && io(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = Nl, Nl = !1, Ct(t, e, l), Nl = i, Dt(e), n & 512 && (ke || a === null || jt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            cn(t, ""), Re = !0;
          } catch (_) {
            Ge(e, e.return, _);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, io(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (ho = !0);
        break;
      case 6:
        if (Ct(t, e, l), Dt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(f(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Re = !0;
          } catch (_) {
            Ge(e, e.return, _);
          }
        }
        break;
      case 3:
        if (Re = !1, Ns = null, i = rl, rl = Xi(t.containerInfo), Ct(t, e, l), rl = i, Dt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Qn(t.containerInfo);
          } catch (_) {
            Ge(e, e.return, _);
          }
        ho && (ho = !1, $d(e)), Re = !1;
        break;
      case 4:
        n = Nl, Nl = gt, a = gr(), i = rl, rl = Xi(
          e.stateNode.containerInfo
        ), Ct(t, e, l), Dt(e), rl = i, Re && Hi && (ss = !0), Re = a, Nl = n;
        break;
      case 12:
        Ct(t, e, l), Dt(e);
        break;
      case 31:
        Ct(t, e, l), Dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, os(e, t)));
        break;
      case 13:
        Ct(t, e, l), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ds = Tt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, os(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var c = gt, r = ke, g = Nl;
        gt = c || i, Nl = g || i, ke = r || s, Ct(t, e, l), ke = r, Nl = g, gt = c, Dt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || gt || ke || (t = s || ke, l = gt, a = ke, gt = i || gt, ke = t, ma(e, 2), gt = l, ke = a), !i && Nl || go(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, os(e, l))));
        break;
      case 19:
        Ct(t, e, l), Dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, os(e, t)));
        break;
      case 30:
        n & 512 && (ke || a === null || jt(a, a.return)), n = gr(), i = Hi, s = (l & 335544064) === l, c = e.memoizedProps, Hi = s && kl(
          c.default,
          c.update
        ) !== "none", Ct(t, e, l), Dt(e), s && a !== null && Re && (e.flags |= 4), Hi = i, Re = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (ke || a === null || jt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Ct(t, e, l), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Hd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (ao(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (lo(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, r = uo(e);
            as(
              e,
              r,
              c,
              s
            );
            break;
          case 5:
            var g = l.stateNode;
            l.flags & 32 && (cn(g, ""), l.flags &= -33);
            var _ = uo(e);
            as(
              e,
              _,
              g,
              s
            );
            break;
          case 3:
          case 4:
            var N = l.stateNode.containerInfo, h = uo(e);
            so(
              e,
              h,
              N,
              s
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (p) {
        Ge(e, e.return, p);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function $d(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        $d(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Xn = !0, t.reset(), Xn = !1), e = e.sibling;
      }
  }
  function En(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Id(t, e), t = t.sibling;
    else Vd(t);
  }
  function Id(e, t) {
    var l = e.alternate;
    if (l === null) co(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (vo = zl = !1, Bd(), En(t, e), !zl && !ss) {
            if (e = Sl, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Gm(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), vo = !0;
          }
          Sl = null;
          break;
        case 5:
          En(t, e);
          break;
        case 4:
          a = zl, zl = !1, En(t, e), zl && (ss = !0), zl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? co(e, !1) : En(t, e));
          break;
        case 30:
          a = zl, n = Bd(), zl = !1, En(t, e), zl && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = Ul(i, s), s = Ul(l.memoizedProps, s);
          var c = kl(i.default, i.update);
          c === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, Ut = 0, t = mo(
            e,
            l,
            t,
            s,
            c,
            i,
            !0
          ), Ut !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Rn(
            e,
            e.memoizedProps.onUpdate
          ), Sl = n) : n !== null && (n.push.apply(n, Sl), Sl = n), zl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          En(t, e);
      }
  }
  function Tl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Xd(e, t.alternate, t), t = t.sibling;
  }
  function ma(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          da(4, l, l.return), ma(
            l,
            a
          );
          break;
        case 1:
          jt(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Dd(
            l,
            l.return,
            n
          ), ma(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && $m(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          jt(l, l.return), l.tag !== 5 && l.tag !== 27 || Ri(l), ma(
            l,
            a
          );
          break;
        case 6:
          Ri(l);
          break;
        case 26:
          jt(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || ke || n.parentNode.removeChild(n), ma(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && ma(
            l,
            a
          );
          break;
        case 30:
          jt(l, l.return), ma(
            l,
            a
          );
          break;
        case 7:
          jt(l, l.return);
        default:
          ma(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function fl(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, c = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          fl(
            n,
            i,
            l
          ), Di(4, i);
          break;
        case 1:
          if (fl(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (_) {
              Ge(a, a.return, _);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var r = a.stateNode;
            try {
              var g = n.shared.hiddenCallbacks;
              if (g !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < g.length; n++)
                  _f(g[n], r);
            } catch (_) {
              Ge(a, a.return, _);
            }
          }
          c && s & 64 && Cd(i), bl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Ud(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Rd(i), fl(
            n,
            i,
            l
          ), c && a === null && s & 4 && no(i), bl(i, i.return);
          break;
        case 6:
          Rd(i);
          break;
        case 26:
          r = i.stateNode, i.memoizedState !== null || r === null || gt || tr(
            Xi(r.ownerDocument),
            i.type,
            r
          ), fl(
            n,
            i,
            l
          ), c && a === null && s & 4 && no(i), bl(i, i.return);
          break;
        case 12:
          fl(
            n,
            i,
            l
          );
          break;
        case 31:
          fl(
            n,
            i,
            l
          ), c && s & 4 && Wd(n, i);
          break;
        case 13:
          fl(
            n,
            i,
            l
          ), c && s & 4 && Jd(n, i);
          break;
        case 22:
          i.memoizedState === null && fl(
            n,
            i,
            l
          ), bl(i, i.return);
          break;
        case 30:
          fl(
            n,
            i,
            l
          ), bl(i, i.return);
          break;
        case 7:
          bl(i, i.return);
        default:
          fl(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function xo(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && _i(l));
  }
  function po(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && _i(e));
  }
  function nl(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Pd(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && qd(t);
  }
  function Pd(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && us(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        nl(
          e,
          t,
          l,
          a
        ), i & 2048 && Di(9, t);
        break;
      case 1:
        nl(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        nl(
          e,
          t,
          l,
          a
        ), n && vo && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && _i(i)));
        break;
      case 12:
        if (i & 2048) {
          nl(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, c = s.id, r = s.onPostCommit;
            typeof r == "function" && r(
              c,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (g) {
            Ge(t, t.return, g);
          }
        } else
          nl(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        nl(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        nl(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, c = t.alternate, t.memoizedState !== null ? (n && c !== null && c.memoizedState === null && us(c), s._visibility & 2 ? nl(
          e,
          t,
          l,
          a
        ) : Ui(
          e,
          t
        )) : (n && c !== null && c.memoizedState !== null && us(t), s._visibility & 2 ? nl(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, Mn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && xo(c, t);
        break;
      case 24:
        nl(
          e,
          t,
          l,
          a
        ), i & 2048 && po(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (jl(i.child, !0), jl(t.child, !0))), nl(
          e,
          t,
          l,
          a
        );
        break;
      default:
        nl(
          e,
          t,
          l,
          a
        );
    }
  }
  function Mn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, c = l, r = a, g = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Mn(
            i,
            s,
            c,
            r,
            n
          ), Di(8, s);
          break;
        case 23:
          break;
        case 22:
          var _ = s.stateNode;
          s.memoizedState !== null ? _._visibility & 2 ? Mn(
            i,
            s,
            c,
            r,
            n
          ) : Ui(
            i,
            s
          ) : (_._visibility |= 2, Mn(
            i,
            s,
            c,
            r,
            n
          )), n && g & 2048 && xo(
            s.alternate,
            s
          );
          break;
        case 24:
          Mn(
            i,
            s,
            c,
            r,
            n
          ), n && g & 2048 && po(s.alternate, s);
          break;
        default:
          Mn(
            i,
            s,
            c,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Ui(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Ui(l, a), n & 2048 && xo(
              a.alternate,
              a
            );
            break;
          case 24:
            Ui(l, a), n & 2048 && po(a.alternate, a);
            break;
          default:
            Ui(l, a);
        }
        t = t.sibling;
      }
  }
  var Ka = 8192;
  function Wa(e, t, l) {
    if (e.subtreeFlags & Ka)
      for (e = e.child; e !== null; )
        em(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function em(e, t, l) {
    switch (e.tag) {
      case 26:
        Wa(
          e,
          t,
          l
        ), e.flags & Ka && (e.memoizedState !== null ? ig(
          l,
          rl,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && sh(l, e)));
        break;
      case 5:
        Wa(
          e,
          t,
          l
        ), e.flags & Ka && (e = e.stateNode, (t & 335544128) === t && sh(l, e));
        break;
      case 3:
      case 4:
        var a = rl;
        rl = Xi(e.stateNode.containerInfo), Wa(
          e,
          t,
          l
        ), rl = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Ka, Ka = 16777216, Wa(
          e,
          t,
          l
        ), Ka = a) : Wa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ka) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(a, n);
        }
        Wa(
          e,
          t,
          l
        );
        break;
      default:
        Wa(
          e,
          t,
          l
        );
    }
  }
  function tm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ki(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          yt = a, am(
            a,
            e
          );
        }
      tm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        lm(e), e = e.sibling;
  }
  function lm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ki(e), e.flags & 2048 && da(9, e, e.return);
        break;
      case 3:
        ki(e);
        break;
      case 12:
        ki(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, rs(e)) : ki(e);
        break;
      default:
        ki(e);
    }
  }
  function rs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          yt = a, am(
            a,
            e
          );
        }
      tm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          da(8, t, t.return), rs(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, rs(t));
          break;
        default:
          rs(t);
      }
      e = e.sibling;
    }
  }
  function am(e, t) {
    for (; yt !== null; ) {
      var l = yt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          da(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          _i(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, yt = a;
      else
        e: for (l = e; yt !== null; ) {
          a = yt;
          var n = a.sibling, i = a.return;
          if (Zd(a), a === l) {
            yt = null;
            break e;
          }
          if (n !== null) {
            n.return = i, yt = n;
            break e;
          }
          yt = i;
        }
    }
  }
  var ev = {
    getCacheForType: function(e) {
      var t = _t(st), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return _t(st).controller.signal;
    }
  }, tv = typeof WeakMap == "function" ? WeakMap : Map, Ue = 0, Ve = null, Me = null, we = 0, Be = 0, Qt = null, ha = !1, An = !1, _o = !1, Zl = 0, et = 0, va = 0, Ja = 0, fs = 0, Zt = 0, On = 0, Bi = null, Bt = null, bo = !1, ds = 0, nm = 0, ms = 1 / 0, hs = null, ga = null, $e = 0, dl = null, Fa = null, El = 0, So = 0, jo = null, im = null, wn = null, Cn = null, Dn = null, Gi = 0, vs = null;
  function Kt() {
    return (Ue & 2) !== 0 && we !== 0 ? we & -we : R.T !== null ? Do() : li();
  }
  function um() {
    if (Zt === 0)
      if ((we & 536870912) === 0 || Te) {
        var e = Ma;
        Ma <<= 1, (Ma & 3932160) === 0 && (Ma = 262144), Zt = e;
      } else Zt = 536870912;
    return e = bt.current, e !== null && (e.flags |= 32), Zt;
  }
  function Rn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Ym(
        Ul(e.memoizedProps, l)
      )), Cn === null && (Cn = []), Cn.push(t.bind(null, a));
    }
  }
  function Gt(e, t, l) {
    (e === Ve && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Hn(e, 0), ya(
      e,
      we,
      Zt,
      !1
    )), Fl(e, l), ((Ue & 2) === 0 || e !== Ve) && (e === Ve && ((Ue & 2) === 0 && (Ja |= l), et === 4 && ya(
      e,
      we,
      Zt,
      !1
    )), Ml(e));
  }
  function sm(e, t, l) {
    if ((Ue & 6) !== 0) throw Error(f(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || dt(e, t), n = a ? nv(e, t) : zo(e, t, !0), i = a;
    do {
      if (n === 0) {
        An && !a && ya(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !lv(l)) {
          n = zo(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var c = e;
              n = Bi;
              var r = c.current.memoizedState.isDehydrated;
              if (r && (Hn(c, s).flags |= 256), s = zo(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (_o && !r) {
                  c.errorRecoveryDisabledLanes |= i, Ja |= i, n = 4;
                  break e;
                }
                i = Bt, Bt = n, i !== null && (Bt === null ? Bt = i : Bt.push.apply(
                  Bt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Hn(e, 0), ya(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ya(
                a,
                t,
                Zt,
                !ha
              );
              break e;
            case 2:
              Bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((t & 62914560) === t && (n = ds + 300 - Tt(), 10 < n)) {
            if (ya(
              a,
              t,
              Zt,
              !ha
            ), Rt(a, 0, !0) !== 0) break e;
            El = t, a.timeoutHandle = Xo(
              cm.bind(
                null,
                a,
                l,
                Bt,
                hs,
                bo,
                t,
                Zt,
                Ja,
                On,
                ha,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          cm(
            a,
            l,
            Bt,
            hs,
            bo,
            t,
            Zt,
            Ja,
            On,
            ha,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ml(e);
  }
  function cm(e, t, l, a, n, i, s, c, r, g, _, N, h, p) {
    e.timeoutHandle = -1;
    var U = t.subtreeFlags, I = (i & 335544064) === i;
    if (N = null, (I || U & 8192 || (U & 16785408) === 16785408) && (N = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: xl
    }, Xt = null, em(
      t,
      i,
      N
    ), I && (U = N, I = e.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (U.count++, U.waitingForViewTransition = !0, U = Ki.bind(U), I.finished.then(U, U))), U = (i & 62914560) === i ? ds - Tt() : (i & 4194048) === i ? nm - Tt() : 0, U = ug(
      N,
      U
    ), U !== null)) {
      El = i, e.cancelPendingCommit = U(
        gm.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          c,
          r,
          g,
          _,
          N,
          null,
          h,
          p
        )
      ), ya(e, i, s, !g);
      return;
    }
    gm(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      c,
      r,
      g,
      _,
      N
    );
  }
  function lv(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Vt(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ya(e, t, l, a) {
    t = Ie(e, t), t &= ~fs, t &= ~Ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - ht(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && Pn(e, l, t);
  }
  function gs() {
    return (Ue & 6) === 0 ? (Yi(0), !1) : !0;
  }
  function No() {
    if (Me !== null) {
      if (Be === 0)
        var e = Me.return;
      else
        e = Me, Yl = ka = null, wc(e), bn = null, ji = 0, e = Me;
      for (; e !== null; )
        wd(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function Hn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Tv(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), El = 0, No(), Ve = e, Me = l = Bl(e.current, null), we = t, Be = 0, Qt = null, ha = !1, An = dt(e, t), _o = !1, On = Zt = fs = Ja = va = et = 0, Bt = Bi = null, bo = !1, Zl = Ie(e, t), Nu(), l;
  }
  function om(e, t) {
    Se = null, R.H = Ju, t === _n || t === Hu ? (t = gf(), Be = 3) : t === xc ? (t = gf(), Be = 4) : Be = t === Zc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Qt = t, Me === null && (et = 1, Fu(
      e,
      el(t, e.current)
    ));
  }
  function rm() {
    var e = bt.current;
    return e === null ? !0 : (we & 4194048) === we ? Mt === null : (we & 62914560) === we || (we & 536870912) !== 0 ? e === Mt : !1;
  }
  function fm() {
    var e = R.H;
    return R.H = Ju, e === null ? Ju : e;
  }
  function dm() {
    var e = R.A;
    return R.A = ev, e;
  }
  function ys() {
    et = 4, ha || (we & 4194048) !== we && bt.current !== null || (An = !0), (va & 134217727) === 0 && (Ja & 134217727) === 0 || Ve === null || ya(
      Ve,
      we,
      Zt,
      !1
    );
  }
  function zo(e, t, l) {
    var a = Ue;
    Ue |= 2;
    var n = fm(), i = dm();
    (Ve !== e || we !== t) && (hs = null, Hn(e, t)), t = !1;
    var s = et;
    e: do
      try {
        if (Be !== 0 && Me !== null) {
          var c = Me, r = Qt;
          switch (Be) {
            case 8:
              No(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              bt.current === null && (t = !0);
              var g = Be;
              if (Be = 0, Qt = null, Un(e, c, r, g), l && An) {
                s = 0;
                break e;
              }
              break;
            default:
              g = Be, Be = 0, Qt = null, Un(e, c, r, g);
          }
        }
        av(), s = et;
        break;
      } catch (_) {
        om(e, _);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Yl = ka = null, Ue = a, R.H = n, R.A = i, Me === null && (Ve = null, we = 0, Nu()), s;
  }
  function av() {
    for (; Me !== null; ) mm(Me);
  }
  function nv(e, t) {
    var l = Ue;
    Ue |= 2;
    var a = fm(), n = dm();
    Ve !== e || we !== t ? (hs = null, ms = Tt() + 500, Hn(e, t)) : An = dt(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Me !== null) {
          t = Me;
          var i = Qt;
          t: switch (Be) {
            case 1:
              Be = 0, Qt = null, Un(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (hf(i)) {
                Be = 0, Qt = null, hm(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Ve !== e || (Be = 7), Ml(e);
              }, i.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              hf(i) ? (Be = 0, Qt = null, hm(t)) : (Be = 0, Qt = null, Un(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Me.tag) {
                case 26:
                  s = Me.memoizedState;
                case 5:
                case 27:
                  var c = Me;
                  if (s ? ih(s) : c.stateNode.complete) {
                    Be = 0, Qt = null;
                    var r = c.sibling;
                    if (r !== null) Me = r;
                    else {
                      var g = c.return;
                      g !== null ? (Me = g, xs(g)) : Me = null;
                    }
                    break t;
                  }
              }
              Be = 0, Qt = null, Un(e, t, i, 5);
              break;
            case 6:
              Be = 0, Qt = null, Un(e, t, i, 6);
              break;
            case 8:
              No(), et = 6;
              break e;
            default:
              throw Error(f(462));
          }
        }
        iv();
        break;
      } catch (_) {
        om(e, _);
      }
    while (!0);
    return Yl = ka = null, R.H = a, R.A = n, Ue = l, Me !== null ? 0 : (Ve = null, we = 0, Nu(), et);
  }
  function iv() {
    for (; Me !== null && !Us(); )
      mm(Me);
  }
  function mm(e) {
    var t = Ad(e.alternate, e, Zl);
    e.memoizedProps = e.pendingProps, t === null ? xs(e) : Me = t;
  }
  function hm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Sd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          we
        );
        break;
      case 11:
        t = Sd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          we
        );
        break;
      case 5:
        wc(t);
        var a = t;
        a === vt && (Te ? (Ou(a), a.tag === 5 && a.stateNode != null && (Xe = a.stateNode)) : (Ou(a), Te = !0));
      default:
        wd(l, t), t = Me = lf(t, Zl), t = Ad(l, t, Zl);
    }
    e.memoizedProps = e.pendingProps, t === null ? xs(e) : Me = t;
  }
  function Un(e, t, l, a) {
    Yl = ka = null, wc(t), bn = null, ji = 0;
    var n = t.return;
    try {
      if (Z0(
        e,
        n,
        t,
        l,
        we
      )) {
        et = 1, Fu(
          e,
          el(l, e.current)
        ), Me = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Me = n, i;
      et = 1, Fu(
        e,
        el(l, e.current)
      ), Me = null;
      return;
    }
    t.flags & 32768 ? (Te || a === 1 ? e = !0 : An || (we & 536870912) !== 0 ? e = !1 : (ha = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = bt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), vm(t, e)) : xs(t);
  }
  function xs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        vm(
          t,
          ha
        );
        return;
      }
      e = t.return;
      var l = F0(
        t.alternate,
        t,
        Zl
      );
      if (l !== null) {
        Me = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function vm(e, t) {
    do {
      var l = $0(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Me = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Me = e;
        return;
      }
      Me = e = l;
    } while (e !== null);
    et = 6, Me = null;
  }
  function gm(e, t, l, a, n, i, s, c, r, g, _, N) {
    e.cancelPendingCommit = null;
    do
      ps();
    while ($e !== 0);
    if ((Ue & 6) !== 0) throw Error(f(327));
    if (t !== null) {
      if (t === e.current) throw Error(f(177));
      e === Ve && (Me = Ve = null, we = 0), Fa = t, dl = e, El = l, jo = n, im = a, uv(
        e,
        t,
        l,
        s,
        c,
        r,
        N
      );
    }
  }
  function uv(e, t, l, a, n, i, s) {
    var c = t.lanes | t.childLanes;
    if (So = c, c |= ic, ru(
      e,
      l,
      c,
      a,
      n,
      i
    ), Cn = null, (l & 335544064) === l ? (Dn = R0(e), a = 10262) : (Dn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, dv(Ta, function() {
      return Ao(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ns = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = R.T, R.T = null, n = ee.p, ee.p = 2, i = Ue, Ue |= 4;
      try {
        I0(e, t, l);
      } finally {
        Ue = i, ee.p = n, R.T = a;
      }
    }
    $e = 1, ns ? wn = Cv(
      s,
      e.containerInfo,
      Dn,
      To,
      Eo,
      cv,
      Mo,
      Ao,
      sv
    ) : (To(), Eo(), Mo());
  }
  function sv(e) {
    if ($e !== 0) {
      var t = dl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function cv() {
    $e === 3 && ($e = 0, Id(Fa, dl), $e = 4);
  }
  function To() {
    if ($e === 1) {
      $e = 0;
      var e = dl, t = Fa, l = El, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = R.T, R.T = null;
        var n = ee.p;
        ee.p = 2;
        var i = Ue;
        Ue |= 4;
        try {
          Hi = ss = !1, Fd(t, e, l), l = qo;
          var s = Zr(e.containerInfo), c = l.focusedElem, r = l.selectionRange;
          if (s !== c && c && c.ownerDocument && Qr(
            c.ownerDocument.documentElement,
            c
          )) {
            if (r !== null && ec(c)) {
              var g = r.start, _ = r.end;
              if (_ === void 0 && (_ = g), "selectionStart" in c)
                c.selectionStart = g, c.selectionEnd = Math.min(
                  _,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, h = N && N.defaultView || window;
                if (h.getSelection) {
                  var p = h.getSelection(), U = c.textContent.length, I = Math.min(r.start, U), je = r.end === void 0 ? I : Math.min(r.end, U);
                  !p.extend && I > je && (s = je, je = I, I = s);
                  var v = Xr(
                    c,
                    I
                  ), m = Xr(
                    c,
                    je
                  );
                  if (v && m && (p.rangeCount !== 1 || p.anchorNode !== v.node || p.anchorOffset !== v.offset || p.focusNode !== m.node || p.focusOffset !== m.offset)) {
                    var y = N.createRange();
                    y.setStart(v.node, v.offset), p.removeAllRanges(), I > je ? (p.addRange(y), p.extend(m.node, m.offset)) : (y.setEnd(m.node, m.offset), p.addRange(y));
                  }
                }
              }
            }
            for (N = [], p = c; p = p.parentNode; )
              p.nodeType === 1 && N.push({
                element: p,
                left: p.scrollLeft,
                top: p.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < N.length; c++) {
              var j = N[c];
              j.element.scrollLeft = j.left, j.element.scrollTop = j.top;
            }
          }
          Xn = !!Yo, qo = Yo = null;
        } finally {
          Ue = i, ee.p = n, R.T = a;
        }
      }
      e.current = t, $e = 2;
    }
  }
  function Eo() {
    if ($e === 2) {
      $e = 0;
      var e = dl, t = Fa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = R.T, R.T = null;
        var a = ee.p;
        ee.p = 2;
        var n = Ue;
        Ue |= 4;
        try {
          Xd(e, t.alternate, t);
        } finally {
          Ue = n, ee.p = a, R.T = l;
        }
      }
      $e = 3;
    }
  }
  function Mo() {
    if ($e === 4 || $e === 3) {
      $e = 0;
      var e = wn;
      wn = null, tn();
      var t = dl, l = Fa, a = El, n = im, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? $e = 5 : ($e = 0, Fa = dl = null, ym(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (ga = null), un(a), l = l.stateNode, Et && typeof Et.onCommitFiberRoot == "function")
        try {
          Et.onCommitFiberRoot(
            Jl,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = R.T, i = ee.p, ee.p = 2, R.T = null;
        try {
          for (var s = t.onRecoverableError, c = 0; c < n.length; c++) {
            var r = n[c];
            s(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          R.T = l, ee.p = i;
        }
      }
      if (n = Cn, s = Dn, Dn = null, n !== null && (Cn = null, s === null && (s = []), e !== null))
        for (r = 0; r < n.length; r++)
          l = (0, n[r])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (El & 3) !== 0 && ps(), Ml(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === vs ? Gi++ : (Gi = 0, vs = t) : (Gi = 0, vs = null), Yi(0);
    }
  }
  function ym(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, _i(t)));
  }
  function ps() {
    return wn !== null && (wn.skipTransition(), wn = null), To(), Eo(), Mo(), Ao();
  }
  function Ao() {
    if ($e !== 5) return !1;
    var e = dl, t = So;
    So = 0;
    var l = un(El), a = R.T, n = ee.p;
    try {
      ee.p = 32 > l ? 32 : l, R.T = null, l = jo, jo = null;
      var i = dl, s = El;
      if ($e = 0, Fa = dl = null, El = 0, (Ue & 6) !== 0) throw Error(f(331));
      var c = Ue;
      if (Ue |= 4, lm(i.current), Pd(
        i,
        i.current,
        s,
        l
      ), Ue = c, Yi(0, !1), Et && typeof Et.onPostCommitFiberRoot == "function")
        try {
          Et.onPostCommitFiberRoot(Jl, i);
        } catch {
        }
      return !0;
    } finally {
      ee.p = n, R.T = a, ym(e, t);
    }
  }
  function xm(e, t, l) {
    t = el(l, t), t = Qc(e.stateNode, t, 2), e = ca(e, t, 2), e !== null && (Fl(e, 2), Ml(e));
  }
  function Ge(e, t, l) {
    if (e.tag === 3)
      xm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          xm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ga === null || !ga.has(a))) {
            e = el(l, e), l = hd(2), a = ca(t, l, 2), a !== null && (vd(
              l,
              a,
              t,
              e
            ), Fl(a, 2), Ml(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Oo(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new tv();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (_o = !0, n.add(l), e = ov.bind(null, e, t, l), t.then(e, e));
  }
  function ov(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ve === e && (we & l) === l && ((et === 4 || et === 3 && (we & 62914560) === we && 300 > Tt() - ds) && (Ue & 2) === 0 ? Hn(e, 0) : fs |= l, On === we && (On = 0)), Ml(e);
  }
  function pm(e, t) {
    t === 0 && (t = ou()), e = Ra(e, t), e !== null && (Fl(e, t), Ml(e));
  }
  function rv(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), pm(e, l);
  }
  function fv(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(t), pm(e, l);
  }
  function dv(e, t) {
    return vl(e, t);
  }
  var kn = null, Bn = null, wo = !1, _s = !1, Co = !1, xa = 0;
  function Ml(e) {
    e !== Bn && e.next === null && (Bn === null ? kn = Bn = e : Bn = Bn.next = e), _s = !0, wo || (wo = !0, hv());
  }
  function Yi(e, t) {
    if (!Co && _s) {
      Co = !0;
      do
        for (var l = !1, a = kn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, c = a.pingedLanes;
              i = (1 << 31 - ht(42 | e) + 1) - 1, i &= n & ~(s & ~c), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, jm(a, i));
          } else
            i = we, i = Rt(
              a,
              a === Ve ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || dt(a, i) || (l = !0, jm(a, i));
          a = a.next;
        }
      while (l);
      Co = !1;
    }
  }
  function mv() {
    _m();
  }
  function _m() {
    _s = wo = !1;
    var e = 0;
    xa !== 0 && zv() && (e = xa);
    for (var t = Tt(), l = null, a = kn; a !== null; ) {
      var n = a.next, i = bm(a, t);
      i === 0 ? (a.next = null, l === null ? kn = n : l.next = n, n === null && (Bn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (_s = !0)), a = n;
    }
    $e !== 0 && $e !== 5 || Yi(e), xa !== 0 && (xa = 0);
  }
  function bm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - ht(i), c = 1 << s, r = n[s];
      r === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[s] = In(c, t)) : r <= t && (e.expiredLanes |= c), i &= ~c;
    }
    if (t = Ve, l = we, l = Rt(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && en(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || dt(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && en(a), un(l)) {
        case 2:
        case 8:
          l = Fn;
          break;
        case 32:
          l = Ta;
          break;
        case 268435456:
          l = $n;
          break;
        default:
          l = Ta;
      }
      return a = Sm.bind(null, e), l = vl(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && en(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Sm(e, t) {
    if ($e !== 0 && $e !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (ps() && e.callbackNode !== l)
      return null;
    var a = we;
    return a = Rt(
      e,
      e === Ve ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (sm(e, a, t), bm(e, Tt()), e.callbackNode != null && e.callbackNode === l ? Sm.bind(null, e) : null);
  }
  function jm(e, t) {
    if (ps()) return null;
    sm(e, t, !0);
  }
  function hv() {
    Ev(function() {
      (Ue & 6) !== 0 ? vl(
        Jn,
        mv
      ) : _m();
    });
  }
  function Do() {
    if (xa === 0) {
      var e = Ya;
      e === 0 && (e = Ea, Ea <<= 1, (Ea & 261888) === 0 && (Ea = 256)), xa = e;
    }
    return xa;
  }
  function Nm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : gu(e);
  }
  function vv(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Nm(
        (n[xt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[xt] || null) ? Nm(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var c = new _u(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (xa !== 0) {
                  var r = new FormData(n, s);
                  Yc(
                    l,
                    {
                      pending: !0,
                      data: r,
                      method: n.method,
                      action: i
                    },
                    null,
                    r
                  );
                }
              } else
                typeof i == "function" && (c.preventDefault(), r = new FormData(n, s), Yc(
                  l,
                  {
                    pending: !0,
                    data: r,
                    method: n.method,
                    action: i
                  },
                  i,
                  r
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Ro = 0; Ro < nc.length; Ro++) {
    var Ho = nc[Ro], gv = Ho.toLowerCase(), yv = Ho[0].toUpperCase() + Ho.slice(1);
    cl(
      gv,
      "on" + yv
    );
  }
  cl(Jr, "onAnimationEnd"), cl(Fr, "onAnimationIteration"), cl($r, "onAnimationStart"), cl("dblclick", "onDoubleClick"), cl("focusin", "onFocus"), cl("focusout", "onBlur"), cl(T0, "onTransitionRun"), cl(E0, "onTransitionStart"), cl(M0, "onTransitionCancel"), cl(Ir, "onTransitionEnd"), A("onMouseEnter", ["mouseout", "mouseover"]), A("onMouseLeave", ["mouseout", "mouseover"]), A("onPointerEnter", ["pointerout", "pointerover"]), A("onPointerLeave", ["pointerout", "pointerover"]), yl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), yl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), yl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), yl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), yl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), yl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var qi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), xv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qi)
  );
  function zm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var c = a[s], r = c.instance, g = c.currentTarget;
            if (c = c.listener, r !== i && n.isPropagationStopped())
              break e;
            i = c, n.currentTarget = g;
            try {
              i(n);
            } catch (_) {
              ju(_);
            }
            n.currentTarget = null, i = r;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (c = a[s], r = c.instance, g = c.currentTarget, c = c.listener, r !== i && n.isPropagationStopped())
              break e;
            i = c, n.currentTarget = g;
            try {
              i(n);
            } catch (_) {
              ju(_);
            }
            n.currentTarget = null, i = r;
          }
      }
    }
  }
  function Ae(e, t) {
    var l = t[ni];
    l === void 0 && (l = t[ni] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Tm(t, e, 2, !1), l.add(a));
  }
  function Uo(e, t, l) {
    var a = 0;
    t && (a |= 4), Tm(
      l,
      e,
      a,
      t
    );
  }
  var bs = "_reactListening" + Math.random().toString(36).slice(2);
  function ko(e) {
    if (!e[bs]) {
      e[bs] = !0, si.forEach(function(l) {
        l !== "selectionchange" && (xv.has(l) || Uo(l, !1, e), Uo(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[bs] || (t[bs] = !0, Uo("selectionchange", !1, t));
    }
  }
  function Tm(e, t, l, a) {
    switch (vh(t)) {
      case 2:
        var n = rg;
        break;
      case 8:
        n = fg;
        break;
      default:
        n = ar;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function Bo(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var r = s.tag;
              if ((r === 3 || r === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = gl(c), s === null) return;
            if (r = s.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = i = s;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    zr(function() {
      var g = i, _ = Vs(l), N = [];
      e: {
        var h = Pr.get(e);
        if (h !== void 0) {
          var p = _u, U = e;
          switch (e) {
            case "keypress":
              if (xu(l) === 0) break e;
            case "keydown":
            case "keyup":
              p = l0;
              break;
            case "focusin":
              U = "focus", p = Ws;
              break;
            case "focusout":
              U = "blur", p = Ws;
              break;
            case "beforeblur":
            case "afterblur":
              p = Ws;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = Mr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = Xh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = s0;
              break;
            case Jr:
            case Fr:
            case $r:
              p = Kh;
              break;
            case Ir:
              p = o0;
              break;
            case "scroll":
            case "scrollend":
              p = Vh;
              break;
            case "wheel":
              p = f0;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = Jh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = Or;
              break;
            case "submit":
              p = i0;
              break;
            case "toggle":
            case "beforetoggle":
              p = m0;
          }
          var I = (t & 4) !== 0, je = !I && (e === "scroll" || e === "scrollend"), v = I ? h !== null ? h + "Capture" : null : h;
          I = [];
          for (var m = g, y; m !== null; ) {
            var j = m;
            if (y = j.stateNode, j = j.tag, j !== 5 && j !== 26 && j !== 27 || y === null || v === null || (j = oi(m, v), j != null && I.push(
              Vi(m, j, y)
            )), je) break;
            m = m.return;
          }
          0 < I.length && (h = new p(
            h,
            U,
            null,
            l,
            _
          ), N.push({ event: h, listeners: I }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (p = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", p && l !== qs && (U = l.relatedTarget || l.fromElement) && (gl(U) || U[wl]))
            break e;
          (h || p) && (U = _.window === _ ? _ : (p = _.ownerDocument) ? p.defaultView || p.parentWindow : window, h ? (p = l.relatedTarget || l.toElement, h = g, p = p ? gl(p) : null, p !== null && (je = te(p), I = p.tag, p !== je || I !== 5 && I !== 27 && I !== 6) && (p = null)) : (h = null, p = g), h !== p && (I = Mr, j = "onMouseLeave", v = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (I = Or, j = "onPointerLeave", v = "onPointerEnter", m = "pointer"), je = h == null ? U : Il(h), y = p == null ? U : Il(p), U = new I(
            j,
            m + "leave",
            h,
            l,
            _
          ), U.target = je, U.relatedTarget = y, j = null, gl(_) === g && (I = new I(
            v,
            m + "enter",
            p,
            l,
            _
          ), I.target = y, I.relatedTarget = je, j = I), je = j, I = h && p ? V(
            h,
            p,
            pv
          ) : null, h !== null && Em(
            N,
            U,
            h,
            I,
            !1
          ), p !== null && je !== null && Em(
            N,
            je,
            p,
            I,
            !0
          )));
        }
        e: {
          if (h = g ? Il(g) : window, p = h.nodeName && h.nodeName.toLowerCase(), p === "select" || p === "input" && h.type === "file")
            var J = Br;
          else if (Ur(h))
            if (Gr)
              J = j0;
            else {
              J = b0;
              var Ce = _0;
            }
          else
            p = h.nodeName, !p || p.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? g && Ys(g.elementType) && (J = Br) : J = S0;
          if (J && (J = J(e, g))) {
            kr(
              N,
              J,
              l,
              _
            );
            break e;
          }
          Ce && Ce(e, h, g);
        }
        switch (Ce = g ? Il(g) : window, e) {
          case "focusin":
            (Ur(Ce) || Ce.contentEditable === "true") && (dn = Ce, tc = g, yi = null);
            break;
          case "focusout":
            yi = tc = dn = null;
            break;
          case "mousedown":
            lc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lc = !1, Kr(N, l, _);
            break;
          case "selectionchange":
            if (z0) break;
          case "keydown":
          case "keyup":
            Kr(N, l, _);
        }
        var oe;
        if (Fs)
          e: {
            switch (e) {
              case "compositionstart":
                var he = "onCompositionStart";
                break e;
              case "compositionend":
                he = "onCompositionEnd";
                break e;
              case "compositionupdate":
                he = "onCompositionUpdate";
                break e;
            }
            he = void 0;
          }
        else
          fn ? Rr(e, l) && (he = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (he = "onCompositionStart");
        he && (wr && l.locale !== "ko" && (fn || he !== "onCompositionStart" ? he === "onCompositionEnd" && fn && (oe = Tr()) : (Pl = _, Qs = "value" in Pl ? Pl.value : Pl.textContent, fn = !0)), Ce = Ss(g, he), 0 < Ce.length && (he = new Ar(
          he,
          e,
          null,
          l,
          _
        ), N.push({ event: he, listeners: Ce }), oe ? he.data = oe : (oe = Hr(l), oe !== null && (he.data = oe)))), (oe = v0 ? g0(e, l) : y0(e, l)) && (he = Ss(g, "onBeforeInput"), 0 < he.length && (Ce = new Ar(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), N.push({
          event: Ce,
          listeners: he
        }), Ce.data = oe)), vv(
          N,
          e,
          g,
          l,
          _
        );
      }
      zm(N, t);
    });
  }
  function Vi(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Ss(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = oi(e, l), n != null && a.unshift(
        Vi(e, n, i)
      ), n = oi(e, t), n != null && a.push(
        Vi(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function pv(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Em(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var c = l, r = c.alternate, g = c.stateNode;
      if (c = c.tag, r !== null && r === a) break;
      c !== 5 && c !== 26 && c !== 27 || g === null || (r = g, n ? (g = oi(l, i), g != null && s.unshift(
        Vi(l, g, r)
      )) : n || (g = oi(l, i), g != null && s.push(
        Vi(l, g, r)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var _v = /\r\n?/g, bv = /\u0000|\uFFFD/g;
  function Mm(e) {
    return (typeof e == "string" ? e : "" + e).replace(_v, `
`).replace(bv, "");
  }
  function Am(e, t) {
    return t = Mm(t), Mm(e) === t;
  }
  function Ye(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || cn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && cn(e, "" + a);
        else return;
        break;
      case "className":
        vu(e, "class", a);
        break;
      case "tabIndex":
        vu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        vu(e, l, a);
        break;
      case "style":
        jr(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          vu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = gu(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Ye(e, t, "name", n.name, n, null), Ye(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ye(e, t, "encType", n.encType, n, null), Ye(e, t, "method", n.method, n, null), Ye(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = gu(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = xl);
        return;
      case "onScroll":
        a != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ae("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = gu(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        Ae("beforetoggle", e), Ae("toggle", e), hu(e, "popover", a);
        break;
      case "xlinkActuate":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        hu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Yh.get(l) || l, hu(e, l, a);
        else return;
    }
    Re = !0;
  }
  function Go(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        jr(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") cn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          cn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ae("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = xl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!ci.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[xt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            Re = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : hu(e, l, a);
          }
        return;
    }
    Re = !0;
  }
  function Nt(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ae("error", e), Ae("load", e);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, t));
                default:
                  Ye(e, t, i, s, l, null);
              }
          }
        n && Ye(e, t, "srcSet", l.srcSet, l, null), a && Ye(e, t, "src", l.src, l, null);
        return;
      case "input":
        Ae("invalid", e);
        var c = i = s = n = null, r = null, g = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  s = _;
                  break;
                case "checked":
                  r = _;
                  break;
                case "defaultChecked":
                  g = _;
                  break;
                case "value":
                  i = _;
                  break;
                case "defaultValue":
                  c = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(f(137, t));
                  break;
                default:
                  Ye(e, t, a, _, l, null);
              }
          }
        pr(
          e,
          i,
          c,
          r,
          g,
          s,
          n,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                i = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                a = c;
              default:
                Ye(e, t, n, c, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? sn(e, !!a, t, !1) : l != null && sn(e, !!a, l, !0);
        return;
      case "textarea":
        Ae("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (c = l[s], c != null))
            switch (s) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                i = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(f(91));
                break;
              default:
                Ye(e, t, s, c, l, null);
            }
        br(e, a, n, i);
        return;
      case "option":
        for (r in l)
          if (l.hasOwnProperty(r) && (a = l[r], a != null))
            switch (r) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ye(e, t, r, a, l, null);
            }
        return;
      case "dialog":
        Ae("beforetoggle", e), Ae("toggle", e), Ae("cancel", e), Ae("close", e);
        break;
      case "iframe":
      case "object":
        Ae("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < qi.length; a++)
          Ae(qi[a], e);
        break;
      case "image":
        Ae("error", e), Ae("load", e);
        break;
      case "details":
        Ae("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ae("error", e), Ae("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (g in l)
          if (l.hasOwnProperty(g) && (a = l[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, t));
              default:
                Ye(e, t, g, a, l, null);
            }
        return;
      default:
        if (Ys(t)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && Go(
              e,
              t,
              _,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Ye(e, t, c, a, l, null));
  }
  var Sv = {};
  function jv(e, t, l, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, s = null, c = null, r = null, g = null, _ = null;
        for (p in l) {
          var N = l[p];
          if (l.hasOwnProperty(p) && N != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = N;
              default:
                a.hasOwnProperty(p) || Ye(e, t, p, null, a, N);
            }
        }
        for (var h in a) {
          var p = a[h];
          if (N = l[h], a.hasOwnProperty(h) && (p != null || N != null))
            switch (h) {
              case "type":
                p !== N && (Re = !0), i = p;
                break;
              case "name":
                p !== N && (Re = !0), n = p;
                break;
              case "checked":
                p !== N && (Re = !0), g = p;
                break;
              case "defaultChecked":
                p !== N && (Re = !0), _ = p;
                break;
              case "value":
                p !== N && (Re = !0), s = p;
                break;
              case "defaultValue":
                p !== N && (Re = !0), c = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, t));
                break;
              default:
                p !== N && Ye(
                  e,
                  t,
                  h,
                  p,
                  a,
                  N
                );
            }
        }
        Bs(
          e,
          s,
          c,
          r,
          g,
          _,
          i,
          n
        );
        return;
      case "select":
        p = s = c = h = null;
        for (i in l)
          if (r = l[i], l.hasOwnProperty(i) && r != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                p = r;
              default:
                a.hasOwnProperty(i) || Ye(
                  e,
                  t,
                  i,
                  null,
                  a,
                  r
                );
            }
        for (n in a)
          if (i = a[n], r = l[n], a.hasOwnProperty(n) && (i != null || r != null))
            switch (n) {
              case "value":
                i !== r && (Re = !0), h = i;
                break;
              case "defaultValue":
                i !== r && (Re = !0), c = i;
                break;
              case "multiple":
                i !== r && (Re = !0), s = i;
              default:
                i !== r && Ye(
                  e,
                  t,
                  n,
                  i,
                  a,
                  r
                );
            }
        t = c, l = s, a = p, h != null ? sn(e, !!l, h, !1) : !!a != !!l && (t != null ? sn(e, !!l, t, !0) : sn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        p = h = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, c, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (Re = !0), h = n;
                break;
              case "defaultValue":
                n !== i && (Re = !0), p = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== i && Ye(e, t, s, n, a, i);
            }
        _r(e, h, p);
        return;
      case "option":
        for (var U in l)
          if (h = l[U], l.hasOwnProperty(U) && h != null && !a.hasOwnProperty(U))
            switch (U) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  U,
                  null,
                  a,
                  h
                );
            }
        for (r in a)
          if (h = a[r], p = l[r], a.hasOwnProperty(r) && h !== p && (h != null || p != null))
            switch (r) {
              case "selected":
                h !== p && (Re = !0), e.selected = h && typeof h != "function" && typeof h != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  r,
                  h,
                  a,
                  p
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var I in l)
          h = l[I], l.hasOwnProperty(I) && h != null && !a.hasOwnProperty(I) && Ye(e, t, I, null, a, h);
        for (g in a)
          if (h = a[g], p = l[g], a.hasOwnProperty(g) && h !== p && (h != null || p != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(f(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  g,
                  h,
                  a,
                  p
                );
            }
        return;
      default:
        if (Ys(t)) {
          for (var je in l)
            h = l[je], l.hasOwnProperty(je) && h !== void 0 && !a.hasOwnProperty(je) && Go(
              e,
              t,
              je,
              void 0,
              a,
              h
            );
          for (_ in a)
            h = a[_], p = l[_], !a.hasOwnProperty(_) || h === p || h === void 0 && p === void 0 || Go(
              e,
              t,
              _,
              h,
              a,
              p
            );
          return;
        }
    }
    for (var v in l)
      h = l[v], l.hasOwnProperty(v) && h != null && !a.hasOwnProperty(v) && Ye(e, t, v, null, a, h);
    for (N in a)
      h = a[N], p = l[N], !a.hasOwnProperty(N) || h === p || h == null && p == null || Ye(e, t, N, h, a, p);
  }
  function Om(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Nv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, c = n.duration;
        if (i && c && Om(s)) {
          for (s = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], g = r.startTime;
            if (g > c) break;
            var _ = r.transferSize, N = r.initiatorType;
            _ && Om(N) && (r = r.responseEnd, s += _ * (r < c ? 1 : (c - g) / (r - g)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Yo = null, qo = null;
  function Li(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function wm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Cm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Dm(e, t, l, a) {
    return l = Li(
      l
    ).createElement(e), l[ut] = a, l[xt] = t, Nt(l, e, t), at(l), l;
  }
  function Vo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Lo = null;
  function zv() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Lo ? !1 : (Lo = e, !0) : (Lo = null, !1);
  }
  var Xo = typeof setTimeout == "function" ? setTimeout : void 0, Tv = typeof clearTimeout == "function" ? clearTimeout : void 0, Rm = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Xo, Ev = typeof queueMicrotask == "function" ? queueMicrotask : typeof Rm < "u" ? function(e) {
    return Rm.resolve(null).then(e).catch(Mv);
  } : Xo;
  function Mv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function pa(e) {
    return e === "head";
  }
  function Um(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Qn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Io(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Io(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, c = i.nodeName;
            i[$l] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Io(e.ownerDocument.body);
      l = n;
    } while (l);
    Qn(t);
  }
  function km(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function Bm(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Gm(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Av(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Qo(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Av(t, l, e);
  }
  function Ov(e) {
    return e.documentElement.clientHeight;
  }
  function wv(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Cv(e, t, l, a, n, i, s, c, r) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var _ = g.startViewTransition({
        update: function() {
          var h = g.defaultView, p = h.navigation && h.navigation.transition, U = g.fonts.status;
          a();
          var I = [];
          if (U === "loaded" && (Ov(g), g.fonts.status === "loading" && I.push(g.fonts.ready)), U = I.length, e !== null)
            for (var je = e.suspenseyImages, v = 0, m = 0; m < je.length; m++) {
              var y = je[m];
              if (!y.complete) {
                var j = y.getBoundingClientRect();
                if (0 < j.bottom && 0 < j.right && j.top < h.innerHeight && j.left < h.innerWidth) {
                  if (v += uh(y), v > zs) {
                    I.length = U;
                    break;
                  }
                  y = new Promise(
                    wv.bind(y)
                  ), I.push(y);
                }
              }
            }
          if (0 < I.length)
            return h = Promise.race([
              Promise.all(I),
              new Promise(function(J) {
                return setTimeout(J, 500);
              })
            ]).then(n, n), (p ? Promise.allSettled([p.finished, h]) : h).then(i, i);
          if (n(), p)
            return p.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      g.__reactViewTransition = _;
      var N = [];
      return _.ready.then(
        function() {
          for (var h = g.documentElement.getAnimations({
            subtree: !0
          }), p = 0; p < h.length; p++) {
            var U = h[p], I = U.effect, je = I.pseudoElement;
            if (je != null && je.startsWith("::view-transition")) {
              N.push(U), U = I.getKeyframes();
              for (var v = je = void 0, m = !0, y = 0; y < U.length; y++) {
                var j = U[y], J = j.width;
                if (je === void 0) je = J;
                else if (je !== J) {
                  m = !1;
                  break;
                }
                if (J = j.height, v === void 0) v = J;
                else if (v !== J) {
                  m = !1;
                  break;
                }
                delete j.width, delete j.height, j.transform === "none" && delete j.transform;
              }
              m && je !== void 0 && v !== void 0 && (I.setKeyframes(U), m = getComputedStyle(
                I.target,
                I.pseudoElement
              ), m.width !== je || m.height !== v) && (m = U[0], m.width = je, m.height = v, m = U[U.length - 1], m.width = je, m.height = v, I.setKeyframes(U));
            }
          }
          s();
        },
        function(h) {
          g.__reactViewTransition === _ && (g.__reactViewTransition = null);
          try {
            if (typeof h == "object" && h !== null)
              switch (h.name) {
                case "InvalidStateError":
                  (h.message === "View transition was skipped because document visibility state is hidden." || h.message === "Skipping view transition because document visibility state has become hidden." || h.message === "Skipping view transition because viewport size changed." || h.message === "Transition was aborted because of invalid state") && (h = null);
              }
            h !== null && r(h);
          } finally {
            a(), n(), s();
          }
        }
      ), _.finished.finally(function() {
        for (var h = 0; h < N.length; h++)
          N[h].cancel();
        g.__reactViewTransition === _ && (g.__reactViewTransition = null), c();
      }), _;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function $a(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  $a.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : B({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, $a.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, $a.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ym(e) {
    return {
      name: e,
      group: new $a("group", e),
      imagePair: new $a("image-pair", e),
      old: new $a("old", e),
      new: new $a("new", e)
    };
  }
  function Wt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Wt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Vm(i, e, t, l) === -1) {
        var s = this, c = t;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(r) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = Gn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          Dv,
          e,
          c,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Dv(e, t, l, a) {
    return X(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Wt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = Vm(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = Gn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        Rv,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Rv(e, t, l, a) {
    return X(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Gn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function qm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Vm(e, t, l, a) {
    if (e.length === 0) return -1;
    a = qm(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && qm(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Wt.prototype.dispatchEvent = function(e) {
    var t = k(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = X(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            Gn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            Gn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Wt.prototype.focus = function(e) {
    x(
      this._fragmentFiber.child,
      !0,
      Lm,
      e,
      void 0,
      void 0
    );
  };
  function Lm(e, t) {
    return e.tag === 6 ? !1 : (e = X(e), Zv(e, t));
  }
  Wt.prototype.focusLast = function(e) {
    var t = [];
    x(
      this._fragmentFiber.child,
      !0,
      Zo,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !Lm(t[l], e); l--) ;
  };
  function Zo(e, t) {
    return t.push(e), !1;
  }
  Wt.prototype.blur = function() {
    var e = k(
      this._fragmentFiber
    );
    e !== null && (e = X(e), e = Li(e).activeElement, e !== null && x(
      this._fragmentFiber.child,
      !1,
      Hv,
      e,
      void 0,
      void 0
    ));
  };
  function Hv(e, t) {
    return e.tag === 6 ? !1 : (e = X(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Wt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), x(
      this._fragmentFiber.child,
      !1,
      Uv,
      e,
      void 0,
      void 0
    );
  };
  function Uv(e, t) {
    return e.tag === 6 || (e = X(e), t.observe(e)), !1;
  }
  Wt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), x(
        this._fragmentFiber.child,
        !1,
        kv,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < ml.length; l++) {
        var a = ml[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : ml[t++] = a;
      }
      ml.length = t;
    }
  };
  function kv(e, t) {
    return e.tag === 6 || (e = X(e), t.unobserve(e)), !1;
  }
  var ml = [], Ko = !1;
  function Bv(e, t, l) {
    ml.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Ko || (Ko = !0, Kv(function() {
      Ko = !1;
      var a = ml;
      ml = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Wt.prototype.getClientRects = function() {
    var e = [];
    return x(
      this._fragmentFiber.child,
      !1,
      Gv,
      e,
      void 0,
      void 0
    ), e;
  };
  function Gv(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = X(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Wt.prototype.getRootNode = function(e) {
    var t = k(
      this._fragmentFiber
    );
    return t === null ? this : X(t).getRootNode(e);
  }, Wt.prototype.compareDocumentPosition = function(e) {
    var t = k(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      Zo,
      l,
      void 0,
      void 0
    );
    var a = X(t);
    if (l.length === 0) {
      if (l = a, ye(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = q(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = X(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = X(l[0]), n = X(l[l.length - 1]);
    var i = ye(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), c = n.compareDocumentPosition(e), r = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || r || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Yv(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Yv(e, t, l, a, n) {
    var i = gl(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = k(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = V(
      l,
      i,
      de
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ge,
      i,
      l
    ), i = ne, ne = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = V(
      a,
      i,
      de
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ue,
      i,
      a
    ), i = ne, ve = ne = null, t = i !== null)), t) : !1;
  }
  function Xm(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Wt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(f(566));
    var t = [];
    x(
      this._fragmentFiber.child,
      !1,
      Zo,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = q(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || k(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = X(a), Xm(e, l);
        return;
      }
      if (a = X(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = X(n), Xm(n, l)) : X(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function qv(e, t) {
    return e = X(e), Qm(e, t), !1;
  }
  function Qm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Zm(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          Gn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, c = 0; c < ml.length; c++) {
        var r = ml[c];
        (r.fragmentInstance !== t || r.observer !== i || r.instance !== e) && (ml[s++] = r);
      }
      ml.length = s, i.observe(e);
    }), Qm(e, t));
  }
  function Vv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          Gn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Bv(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Wo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Wo(l), wa(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function Lv(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[$l])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = il(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Xv(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = il(e.nextSibling), e === null)) return null;
    return e;
  }
  function Km(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = il(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Fo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Qv(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function il(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var $o = null;
  function Wm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return il(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Jm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Zv(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Kv(e) {
    Hm(function() {
      Hm(function(t) {
        return e(t);
      });
    });
  }
  function Fm(e, t, l) {
    switch (t = Li(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(f(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(f(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(f(454));
        return e;
      default:
        throw Error(f(451));
    }
  }
  function $m(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ye(e, t, a, null, Sv, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === xl && (e.onclick = null), wa(e);
  }
  function Io(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    wa(e);
  }
  var ul = /* @__PURE__ */ new Map(), Im = /* @__PURE__ */ new Set();
  function Xi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Kl = ee.d;
  ee.d = {
    f: Wv,
    r: Jv,
    D: Fv,
    C: $v,
    L: Iv,
    m: Pv,
    X: tg,
    S: eg,
    M: lg
  };
  function Wv() {
    var e = Kl.f(), t = gs();
    return e || t;
  }
  function Jv(e) {
    var t = Cl(e);
    t !== null && t.tag === 5 && t.type === "form" ? ed(t) : Kl.r(e);
  }
  var Yn = typeof document > "u" ? null : document;
  function Pm(e, t, l) {
    var a = Yn;
    if (a && typeof t == "string" && t) {
      var n = It(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Im.has(n) || (Im.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), Nt(t, "link", e), at(t), a.head.appendChild(t)));
    }
  }
  function Fv(e) {
    Kl.D(e), Pm("dns-prefetch", e, null);
  }
  function $v(e, t) {
    Kl.C(e, t), Pm("preconnect", e, t);
  }
  function Iv(e, t, l) {
    Kl.L(e, t, l);
    var a = Yn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + It(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + It(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + It(
        l.imageSizes
      ) + '"]')) : n += '[href="' + It(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = qn(e);
          break;
        case "script":
          i = Vn(e);
      }
      if (!(ul.has(i) || (e = B(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), ul.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Qi(i)) || t === "script" && a.querySelector(Zi(i))))) {
        var s = a.createElement("link");
        Nt(s, "link", e), t === "style" && (s[Oa] = !0, s.onload = s.onerror = function() {
          ui(s);
        }), at(s), a.head.appendChild(s);
      }
    }
  }
  function Pv(e, t) {
    Kl.m(e, t);
    var l = Yn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + It(a) + '"][href="' + It(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Vn(e);
      }
      if (!ul.has(i) && (e = B({ rel: "modulepreload", href: e }, t), ul.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Zi(i)))
              return;
        }
        a = l.createElement("link"), Nt(a, "link", e), at(a), l.head.appendChild(a);
      }
    }
  }
  function eg(e, t, l) {
    Kl.S(e, t, l);
    var a = Yn;
    if (a && e) {
      var n = Dl(a).hoistableStyles, i = qn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = a.querySelector(
          Qi(i)
        ))
          c.loading = 5;
        else {
          e = B(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = ul.get(i)) && Po(e, l);
          var r = s = a.createElement("link");
          at(r), Nt(r, "link", e), r._p = new Promise(function(g, _) {
            r.onload = g, r.onerror = _;
          }), r.addEventListener("load", function() {
            c.loading |= 1;
          }), r.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, js(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, n.set(i, s);
      }
    }
  }
  function tg(e, t) {
    Kl.X(e, t);
    var l = Yn;
    if (l && e) {
      var a = Dl(l).hoistableScripts, n = Vn(e), i = a.get(n);
      i || (i = l.querySelector(Zi(n)), i || (e = B({ src: e, async: !0 }, t), (t = ul.get(n)) && er(e, t), i = l.createElement("script"), at(i), Nt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function lg(e, t) {
    Kl.M(e, t);
    var l = Yn;
    if (l && e) {
      var a = Dl(l).hoistableScripts, n = Vn(e), i = a.get(n);
      i || (i = l.querySelector(Zi(n)), i || (e = B({ src: e, async: !0, type: "module" }, t), (t = ul.get(n)) && er(e, t), i = l.createElement("script"), at(i), Nt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function eh(e, t, l, a) {
    var n = (n = lt.current) ? Xi(n) : null;
    if (!n) throw Error(f(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = qn(l.href), t = Dl(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = qn(l.href);
          var i = Dl(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            Qi(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = ul.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ul.set(e, i)), ag(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(f(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Vn(l), t = Dl(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, e));
    }
  }
  function qn(e) {
    return 'href="' + It(e) + '"';
  }
  function Qi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function th(e) {
    return B({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function ag(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Oa] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Oa] = !0, t.onload = t.onerror = ui.bind(null, t), Nt(t, "link", l), at(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Vn(e) {
    return '[src="' + It(e) + '"]';
  }
  function Zi(e) {
    return "script[async]" + e;
  }
  function lh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + It(l.href) + '"]'
          );
          if (a)
            return t.instance = a, at(a), a;
          var n = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), at(a), Nt(a, "style", n), js(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = qn(l.href);
          var i = e.querySelector(
            Qi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, at(i), i;
          a = th(l), (n = ul.get(n)) && Po(a, n), i = (e.ownerDocument || e).createElement("link"), at(i);
          var s = i;
          return s._p = new Promise(function(c, r) {
            s.onload = c, s.onerror = r;
          }), Nt(i, "link", a), t.state.loading |= 4, js(i, l.precedence, e), t.instance = i;
        case "script":
          return i = Vn(l.src), (n = e.querySelector(
            Zi(i)
          )) ? (t.instance = n, at(n), n) : (a = l, (n = ul.get(i)) && (a = B({}, l), er(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), at(n), Nt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, js(a, l.precedence, e));
    return t.instance;
  }
  function js(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var c = a[s];
      if (c.dataset.precedence === t) i = c;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Po(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function er(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ns = null;
  function ah(e, t, l) {
    if (Ns === null) {
      var a = /* @__PURE__ */ new Map(), n = Ns = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ns, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[$l] || i[ut] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var c = a.get(s);
        c ? c.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function tr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ng(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function nh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ih(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function uh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += uh(t), e.suspenseyImages.push(t)), e = sg.bind(e), t.decode().then(e, e));
  }
  function ig(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = qn(a.href), i = t.querySelector(
          Qi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ki.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, at(i);
          return;
        }
        i = t.ownerDocument || t, a = th(a), (n = ul.get(n)) && Po(a, n), i = i.createElement("link"), at(i);
        var s = i;
        s._p = new Promise(function(c, r) {
          s.onload = c, s.onerror = r;
        }), Nt(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Ki.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var zs = 0;
  function ug(e, t) {
    return e.stylesheets && e.count === 0 && Es(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Es(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && zs === 0 && (zs = 62500 * Nv());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Es(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > zs ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function ch(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Es(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Ki() {
    this.count--, ch(this);
  }
  function sg() {
    this.imgCount--, ch(this);
  }
  var Ts = null;
  function Es(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ts = /* @__PURE__ */ new Map(), t.forEach(cg, e), Ts = null, Ki.call(e));
  }
  function cg(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ts.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ts.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = Ki.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ln = {
    $$typeof: $,
    Provider: null,
    Consumer: null,
    _currentValue: it,
    _currentValue2: it,
    _threadCount: 0
  };
  function og(e, t, l, a, n, i, s, c, r) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = an(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = an(0), this.hiddenUpdates = an(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function oh(e, t, l, a, n, i, s, c, r, g, _, N) {
    return e = new og(
      e,
      t,
      l,
      s,
      r,
      g,
      _,
      N,
      c
    ), t = 1, i === !0 && (t |= 24), i = Ht(3, null, null, t), e.current = i, i.stateNode = e, t = vc(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, pc(i), e;
  }
  function rh(e) {
    return e ? (e = vn, e) : vn;
  }
  function fh(e, t, l, a, n, i) {
    n = rh(n), a.context === null ? a.context = n : a.pendingContext = n, a = sa(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = ca(e, a, t), l !== null && (Gt(l, e, t), Ni(l, e, t));
  }
  function dh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function lr(e, t) {
    dh(e, t), (e = e.alternate) && dh(e, t);
  }
  function mh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ra(e, 67108864);
      t !== null && Gt(t, e, 67108864), lr(e, 67108864);
    }
  }
  function hh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Kt();
      t = nn(t);
      var l = Ra(e, t);
      l !== null && Gt(l, e, t), lr(e, t);
    }
  }
  var Xn = !0;
  function rg(e, t, l, a) {
    var n = R.T;
    R.T = null;
    var i = ee.p;
    try {
      ee.p = 2, ar(e, t, l, a);
    } finally {
      ee.p = i, R.T = n;
    }
  }
  function fg(e, t, l, a) {
    var n = R.T;
    R.T = null;
    var i = ee.p;
    try {
      ee.p = 8, ar(e, t, l, a);
    } finally {
      ee.p = i, R.T = n;
    }
  }
  function ar(e, t, l, a) {
    if (Xn) {
      var n = nr(a);
      if (n === null)
        Bo(
          e,
          t,
          a,
          Ms,
          l
        ), gh(e, a);
      else if (mg(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (gh(e, a), t & 4 && -1 < dg.indexOf(e)) {
        for (; n !== null; ) {
          var i = Cl(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = Ol(i.pendingLanes);
                  if (s !== 0) {
                    var c = i;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var r = 1 << 31 - ht(s);
                      c.entanglements[1] |= r, s &= ~r;
                    }
                    Ml(i), (Ue & 6) === 0 && (ms = Tt() + 500, Yi(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ra(i, 2), c !== null && Gt(c, i, 2), gs(), lr(i, 2);
            }
          if (i = nr(a), i === null && Bo(
            e,
            t,
            a,
            Ms,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        Bo(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function nr(e) {
    return e = Vs(e), ir(e);
  }
  var Ms = null;
  function ir(e) {
    if (Ms = null, e = gl(e), e !== null) {
      var t = te(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = se(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = ce(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ms = e, null;
  }
  function vh(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (au()) {
          case Jn:
            return 2;
          case Fn:
            return 8;
          case Ta:
          case nu:
            return 32;
          case $n:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ur = !1, _a = null, ba = null, Sa = null, Wi = /* @__PURE__ */ new Map(), Ji = /* @__PURE__ */ new Map(), ja = [], dg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        ba = null;
        break;
      case "mouseover":
      case "mouseout":
        Sa = null;
        break;
      case "pointerover":
      case "pointerout":
        Wi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ji.delete(t.pointerId);
    }
  }
  function Fi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Cl(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function mg(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return _a = Fi(
          _a,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ba = Fi(
          ba,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Sa = Fi(
          Sa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return Wi.set(
          i,
          Fi(
            Wi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, Ji.set(
          i,
          Fi(
            Ji.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function yh(e) {
    var t = gl(e.target);
    if (t !== null) {
      var l = te(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = se(l), t !== null) {
            e.blockedOn = t, ai(e.priority, function() {
              hh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = ce(l), t !== null) {
            e.blockedOn = t, ai(e.priority, function() {
              hh(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function As(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = nr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        qs = a, l.target.dispatchEvent(a), qs = null;
      } else
        return t = Cl(l), t !== null && mh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function xh(e, t, l) {
    As(e) && l.delete(t);
  }
  function hg() {
    ur = !1, _a !== null && As(_a) && (_a = null), ba !== null && As(ba) && (ba = null), Sa !== null && As(Sa) && (Sa = null), Wi.forEach(xh), Ji.forEach(xh);
  }
  function Os(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ur || (ur = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      hg
    )));
  }
  var ws = null;
  function ph(e) {
    ws !== e && (ws = e, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        ws === e && (ws = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (ir(a || l) === null)
              continue;
            break;
          }
          var i = Cl(l);
          i !== null && (e.splice(t, 3), t -= 3, Yc(
            i,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function Qn(e) {
    function t(r) {
      return Os(r, e);
    }
    _a !== null && Os(_a, e), ba !== null && Os(ba, e), Sa !== null && Os(Sa, e), Wi.forEach(t), Ji.forEach(t);
    for (var l = 0; l < ja.length; l++) {
      var a = ja[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ja.length && (l = ja[0], l.blockedOn === null); )
      yh(l), l.blockedOn === null && ja.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[xt] || null;
        if (typeof i == "function")
          s || ph(l);
        else if (s) {
          var c = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[xt] || null)
              c = s.formAction;
            else if (ir(n) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), ph(l);
        }
      }
  }
  function _h() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function sr(e) {
    this._internalRoot = e;
  }
  Cs.prototype.render = sr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(f(409));
    var l = t.current, a = Kt();
    fh(l, a, e, t, null, null);
  }, Cs.prototype.unmount = sr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      fh(e.current, 2, null, e, null, null), gs(), t[wl] = null;
    }
  };
  function Cs(e) {
    this._internalRoot = e;
  }
  Cs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = li();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ja.length && t !== 0 && t < ja[l].priority; l++) ;
      ja.splice(l, 0, e), l === 0 && yh(e);
    }
  };
  var bh = z.version;
  if (bh !== "19.3.1")
    throw Error(
      f(
        527,
        bh,
        "19.3.1"
      )
    );
  ee.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(f(188)) : (e = Object.keys(e).join(","), Error(f(268, e)));
    return e = K(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var vg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ds = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ds.isDisabled && Ds.supportsFiber)
      try {
        Jl = Ds.inject(
          vg
        ), Et = Ds;
      } catch {
      }
  }
  return Ii.createRoot = function(e, t) {
    if (!Z(e)) throw Error(f(299));
    var l = !1, a = "", n = rd, i = fd, s = dd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = oh(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      s,
      _h
    ), e[wl] = t.current, ko(e), new sr(t);
  }, Ii.hydrateRoot = function(e, t, l) {
    if (!Z(e)) throw Error(f(299));
    var a = !1, n = "", i = rd, s = fd, c = dd, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), t = oh(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      r,
      i,
      s,
      c,
      _h
    ), t.context = rh(null), l = t.current, a = Kt(), a = nn(a), n = sa(a), n.callback = null, ca(l, n, a), l = a, t.current.lanes = l, Fl(t, l), Ml(t), e[wl] = t.current, ko(e), new Cs(t);
  }, Ii.version = "19.3.1", Ii;
}
var wh;
function Ag() {
  if (wh) return rr.exports;
  wh = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (z) {
        console.error(z);
      }
  }
  return o(), rr.exports = Mg(), rr.exports;
}
var Og = Ag();
function Ia(o) {
  return Math.abs(o) >= 1e3 ? `${(o / 1e3).toFixed(2)} kW` : `${Math.round(o)} W`;
}
const wg = ({ site: o }) => {
  const z = o.pv_w || 0, M = o.home_w || 0, f = o.grid_w || 0, Z = o.battery_w || 0, te = Math.max(0, Math.min(100, o.soc || 0)), se = o.ev_w || 0, ce = o.id !== "goethe" && o.ev_status !== "none", Y = se > 50, K = !!o.ev_plugged, E = o.hp_w || 0, x = E > 60, k = o.hp_cop, ye = o.hp_temp_c, q = o.base_home_w != null ? o.base_home_w : Math.max(0, M - E - se), W = z > 8, X = Z > 8, ne = Z < -8, ve = f > 8, ge = f < -8, ue = ge ? "#06b6d4" : ve ? "#ef4444" : "#64748b", de = X ? "#10b981" : ne ? "#34d399" : "#64748b", V = 34, B = 2 * Math.PI * V, F = B * (1 - te / 100);
  return /* @__PURE__ */ u.jsx("div", { style: { width: "100%", overflow: "hidden" }, children: /* @__PURE__ */ u.jsxs(
    "svg",
    {
      viewBox: "0 0 640 340",
      style: { width: "100%", height: "auto", display: "block" },
      role: "img",
      "aria-label": "Live Energiefluss-Diagramm",
      children: [
        /* @__PURE__ */ u.jsx("circle", { cx: "320", cy: "170", r: "24", fill: "rgba(148,163,184,0.12)", stroke: "rgba(148,163,184,0.28)", strokeWidth: "1.5" }),
        /* @__PURE__ */ u.jsx("text", { x: "320", y: "174", textAnchor: "middle", fill: "currentColor", fontSize: "11", fontWeight: "700", opacity: "0.75", children: "EMS" }),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: "320",
            y1: "88",
            x2: "320",
            y2: "146",
            stroke: W ? "#f59e0b" : "rgba(148,163,184,0.22)",
            strokeWidth: W ? 3.5 : 2,
            className: W ? "flow-anim" : void 0
          }
        ),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: "320",
            y1: "194",
            x2: "320",
            y2: "252",
            stroke: q > 8 ? "#6366f1" : "rgba(148,163,184,0.22)",
            strokeWidth: q > 8 ? 3.5 : 2,
            className: q > 8 ? "flow-anim" : void 0
          }
        ),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: "158",
            y1: "170",
            x2: "296",
            y2: "170",
            stroke: X || ne ? de : "rgba(148,163,184,0.22)",
            strokeWidth: X || ne ? 3.5 : 2,
            className: ne ? "flow-anim" : X ? "flow-anim-rev" : void 0
          }
        ),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: "344",
            y1: "170",
            x2: "482",
            y2: "170",
            stroke: ve || ge ? ue : "rgba(148,163,184,0.22)",
            strokeWidth: ve || ge ? 3.5 : 2,
            className: ge ? "flow-anim" : ve ? "flow-anim-rev" : void 0
          }
        ),
        /* @__PURE__ */ u.jsxs("g", { transform: "translate(320, 48)", children: [
          /* @__PURE__ */ u.jsx("circle", { r: "38", fill: "rgba(245,158,11,0.14)", stroke: "#f59e0b", strokeWidth: "2.5" }),
          /* @__PURE__ */ u.jsx("text", { y: "-10", textAnchor: "middle", fill: "#f59e0b", fontSize: "11", fontWeight: "700", children: "SOLAR PV" }),
          /* @__PURE__ */ u.jsx("text", { y: "12", textAnchor: "middle", fill: "currentColor", fontSize: "16", fontWeight: "800", children: Ia(z) })
        ] }),
        /* @__PURE__ */ u.jsxs("g", { transform: "translate(112, 170)", children: [
          /* @__PURE__ */ u.jsx("circle", { r: "44", fill: "rgba(16,185,129,0.10)", stroke: "rgba(148,163,184,0.24)", strokeWidth: "2" }),
          /* @__PURE__ */ u.jsx(
            "circle",
            {
              r: V,
              fill: "none",
              stroke: "rgba(148,163,184,0.16)",
              strokeWidth: "5"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "circle",
            {
              r: V,
              fill: "none",
              stroke: "#10b981",
              strokeWidth: "5",
              strokeLinecap: "round",
              strokeDasharray: B,
              strokeDashoffset: F,
              transform: "rotate(-90)"
            }
          ),
          /* @__PURE__ */ u.jsxs("text", { y: "-6", textAnchor: "middle", fill: "#10b981", fontSize: "15", fontWeight: "800", children: [
            Math.round(te),
            "%"
          ] }),
          /* @__PURE__ */ u.jsx("text", { y: "11", textAnchor: "middle", fill: "currentColor", fontSize: "11", fontWeight: "700", children: Ia(Math.abs(Z)) }),
          /* @__PURE__ */ u.jsxs("text", { y: "62", textAnchor: "middle", fill: "currentColor", fontSize: "12", fontWeight: "700", children: [
            "Speicher (",
            o.capacity_kwh.toFixed(1),
            " kWh)"
          ] }),
          /* @__PURE__ */ u.jsx("text", { y: "78", textAnchor: "middle", fill: de, fontSize: "11", fontWeight: "600", children: X ? "Lädt" : ne ? "Entlädt" : "Bereit" })
        ] }),
        /* @__PURE__ */ u.jsxs("g", { transform: "translate(528, 170)", children: [
          /* @__PURE__ */ u.jsx(
            "circle",
            {
              r: "44",
              fill: ge ? "rgba(6,182,212,0.12)" : ve ? "rgba(239,68,68,0.12)" : "rgba(148,163,184,0.10)",
              stroke: ue,
              strokeWidth: "2.5"
            }
          ),
          /* @__PURE__ */ u.jsx("text", { y: "-10", textAnchor: "middle", fill: ue, fontSize: "11", fontWeight: "700", children: "STROMNETZ" }),
          /* @__PURE__ */ u.jsx("text", { y: "12", textAnchor: "middle", fill: "currentColor", fontSize: "16", fontWeight: "800", children: Ia(Math.abs(f)) }),
          /* @__PURE__ */ u.jsx("text", { y: "62", textAnchor: "middle", fill: ue, fontSize: "12", fontWeight: "700", children: ve ? o.id === "goethe" ? "Bezug EG/Netz" : "Netzbezug" : ge ? o.id === "energiesystem" ? "Abgabe OG/Netz" : "Einspeisung" : "Ausgeglichen" })
        ] }),
        /* @__PURE__ */ u.jsxs("g", { transform: "translate(320, 292)", children: [
          /* @__PURE__ */ u.jsx("circle", { r: "38", fill: "rgba(99,102,241,0.14)", stroke: "#6366f1", strokeWidth: "2.5" }),
          /* @__PURE__ */ u.jsx("text", { y: x || Y ? "-12" : "-10", textAnchor: "middle", fill: "#818cf8", fontSize: "11", fontWeight: "700", children: "HAUSLAST" }),
          /* @__PURE__ */ u.jsx("text", { y: x || Y ? "7" : "12", textAnchor: "middle", fill: "currentColor", fontSize: "15.5", fontWeight: "800", children: Ia(q) }),
          (x || Y) && /* @__PURE__ */ u.jsxs("text", { y: "22", textAnchor: "middle", fill: "#94a3b8", fontSize: "8.8", fontWeight: "600", children: [
            "Σ ",
            Ia(M)
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: "300",
            y1: "186",
            x2: "148",
            y2: "270",
            stroke: x ? "#f43f5e" : "rgba(148,163,184,0.22)",
            strokeWidth: x ? 3.5 : 1.8,
            strokeDasharray: x ? void 0 : "4 4",
            className: x ? "flow-anim" : void 0
          }
        ),
        /* @__PURE__ */ u.jsxs("g", { transform: "translate(112, 286)", children: [
          /* @__PURE__ */ u.jsx(
            "circle",
            {
              r: "34",
              fill: x ? "rgba(244,63,94,0.15)" : "rgba(148,163,184,0.08)",
              stroke: x ? "#f43f5e" : "rgba(244,63,94,0.40)",
              strokeWidth: "2.2"
            }
          ),
          /* @__PURE__ */ u.jsx("text", { y: "-10", textAnchor: "middle", fill: "#fb7185", fontSize: "9.5", fontWeight: "700", children: o.id === "energiesystem" ? "KLIMA EG" : o.id === "goethe" ? "KLIMA OG" : "WÄRMEPUMPEN" }),
          /* @__PURE__ */ u.jsx("text", { y: "7", textAnchor: "middle", fill: "currentColor", fontSize: "13.5", fontWeight: "800", children: Ia(E) }),
          /* @__PURE__ */ u.jsxs("text", { y: "21", textAnchor: "middle", fill: "#94a3b8", fontSize: "8.8", fontWeight: "600", children: [
            ye != null ? `${ye.toFixed(1)}°C` : "—",
            k != null ? ` · COP ${k.toFixed(1)}` : ""
          ] })
        ] }),
        ce && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx(
            "line",
            {
              x1: "340",
              y1: "186",
              x2: "492",
              y2: "270",
              stroke: Y ? "#38bdf8" : "rgba(148,163,184,0.22)",
              strokeWidth: Y ? 3.5 : 1.8,
              strokeDasharray: Y ? void 0 : "4 4",
              className: Y ? "flow-anim" : void 0
            }
          ),
          /* @__PURE__ */ u.jsxs("g", { transform: "translate(528, 286)", children: [
            /* @__PURE__ */ u.jsx(
              "circle",
              {
                r: "34",
                fill: Y ? "rgba(56,189,248,0.16)" : "rgba(148,163,184,0.08)",
                stroke: Y ? "#38bdf8" : K ? "#22c55e" : "rgba(148,163,184,0.35)",
                strokeWidth: "2.2"
              }
            ),
            /* @__PURE__ */ u.jsx("text", { y: "-10", textAnchor: "middle", fill: Y ? "#38bdf8" : "#94a3b8", fontSize: "10", fontWeight: "700", children: "WALLBOX" }),
            /* @__PURE__ */ u.jsx("text", { y: "8", textAnchor: "middle", fill: "currentColor", fontSize: "13.5", fontWeight: "800", children: Ia(se) }),
            /* @__PURE__ */ u.jsx("text", { y: "22", textAnchor: "middle", fill: K ? "#10b981" : "#94a3b8", fontSize: "9", fontWeight: "600", children: Y ? "Lädt EV" : K ? "Verbunden" : o.ev_status || "Standby" })
          ] })
        ] })
      ]
    }
  ) });
}, Cg = ({
  hourlyToday: o,
  hourlyTomorrow: z,
  threshold: M,
  currentHour: f,
  cheapestHours: Z,
  peakHours: te
}) => {
  const [se, ce] = Fe.useState("today"), [Y, K] = Fe.useState(null), E = se === "tomorrow" && z.length > 0 ? z : o;
  if (!E || E.length === 0)
    return /* @__PURE__ */ u.jsx("div", { style: { padding: "24px 0", color: "var(--ems-muted)", fontSize: 13 }, children: "Noch keine Nordpool-Stundendaten verfügbar (warte auf Prod-Mirror)." });
  const x = Math.max(...E, M * 1.15, 0.35), k = Math.min(0, ...E), ye = Math.max(0.05, x - k), q = 680, W = 220, X = 44, ne = 14, ve = 18, ge = 28, ue = q - X - ne, de = W - ve - ge, V = ue / E.length, B = (Oe) => ve + de - (Oe - k) / ye * de, F = B(M);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", fontSize: 12, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "Schwelle: ",
          /* @__PURE__ */ u.jsxs("strong", { style: { color: "#10b981" }, children: [
            M.toFixed(2),
            " €/kWh"
          ] })
        ] }),
        Y !== null && E[Y] !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge indigo", children: [
          String(Y).padStart(2, "0"),
          ":00 – ",
          String((Y + 1) % 24).padStart(2, "0"),
          ":00:",
          " ",
          E[Y].toFixed(3),
          " €/kWh"
        ] })
      ] }),
      z.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-segmented", children: [
        /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${se === "today" ? "active" : ""}`, onClick: () => ce("today"), children: "Heute" }),
        /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${se === "tomorrow" ? "active" : ""}`, onClick: () => ce("tomorrow"), children: "Morgen" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${q} ${W}`, style: { width: "100%", height: "auto", display: "block" }, children: [
      [0, 0.25, 0.5, 0.75, 1].map((Oe) => {
        const P = k + ye * Oe, ze = B(P);
        return /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("line", { x1: X, y1: ze, x2: q - ne, y2: ze, stroke: "rgba(148,163,184,0.14)", strokeWidth: "1" }),
          /* @__PURE__ */ u.jsx("text", { x: X - 6, y: ze + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.6", children: P.toFixed(2) })
        ] }, Oe);
      }),
      E.map((Oe, P) => {
        const ze = X + P * V + 2, S = B(Math.max(0, Oe)), ie = B(0), xe = Math.max(2, ie - S), $ = se === "today" && P === f, O = Oe <= M || se === "today" && Z.includes(P), H = se === "today" && te.includes(P);
        let C = "#6366f1";
        return O ? C = "#10b981" : H && (C = "#ef4444"), /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => K(P),
            onMouseLeave: () => K(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ u.jsx(
                "rect",
                {
                  x: ze,
                  y: S,
                  width: Math.max(4, V - 4),
                  height: xe,
                  rx: "3",
                  fill: C,
                  opacity: $ ? 1 : Y === P ? 0.95 : 0.72,
                  stroke: $ ? "#ffffff" : "none",
                  strokeWidth: $ ? 1.8 : 0
                }
              ),
              P % 3 === 0 && /* @__PURE__ */ u.jsxs(
                "text",
                {
                  x: ze + (V - 4) / 2,
                  y: W - 8,
                  textAnchor: "middle",
                  fill: "currentColor",
                  fontSize: "10",
                  opacity: $ ? 1 : 0.65,
                  fontWeight: $ ? 700 : 400,
                  children: [
                    String(P).padStart(2, "0"),
                    "h"
                  ]
                }
              )
            ]
          },
          P
        );
      }),
      /* @__PURE__ */ u.jsx(
        "line",
        {
          x1: X,
          y1: F,
          x2: q - ne,
          y2: F,
          stroke: "#10b981",
          strokeWidth: "1.5",
          strokeDasharray: "5 4"
        }
      )
    ] })
  ] });
};
function vr(o) {
  var z, M, f;
  return !!((z = o.states) != null && z["switch.ems_dry_run"] || (M = o.states) != null && M["select.ems_mode"] || (f = o.states) != null && f["number.ems_min_soc"]);
}
function Jt(o, z, M) {
  var Z, te;
  const f = ((Z = o.states) == null ? void 0 : Z[`switch.${z}`]) || ((te = o.states) == null ? void 0 : te[`input_boolean.${z}`]);
  return f ? M ? f.state !== "off" : f.state === "on" : M;
}
function Dg(o, z) {
  var M;
  return (M = o.states) != null && M[`switch.${z}`] ? o.callService("switch", "toggle", { entity_id: `switch.${z}` }) : o.callService("input_boolean", "toggle", { entity_id: `input_boolean.${z}` });
}
function Pi(o, z) {
  var M, f;
  return ((M = o.states) == null ? void 0 : M[`select.${z}`]) || ((f = o.states) == null ? void 0 : f[`input_select.${z}`]);
}
function eu(o, z, M) {
  var f;
  return (f = o.states) != null && f[`select.${z}`] ? o.callService("select", "select_option", { entity_id: `select.${z}`, option: M }) : o.callService("input_select", "select_option", { entity_id: `input_select.${z}`, option: M });
}
function tt(o, z, M) {
  var te, se, ce, Y;
  const f = ((se = (te = o.states) == null ? void 0 : te[`number.${z}`]) == null ? void 0 : se.state) ?? ((Y = (ce = o.states) == null ? void 0 : ce[`input_number.${z}`]) == null ? void 0 : Y.state), Z = parseFloat(f ?? "");
  return Number.isFinite(Z) ? Z : M;
}
function Rg(o, z, M) {
  var f;
  return (f = o.states) != null && f[`number.${z}`] ? o.callService("number", "set_value", { entity_id: `number.${z}`, value: M }) : o.callService("input_number", "set_value", { entity_id: `input_number.${z}`, value: M });
}
function Hg(o, z, M) {
  return vr(o) ? o.callService("ki_ems", z, M) : o.callService("pyscript", `ems_${z}`, M);
}
function Ug(o, z) {
  const M = vr(o);
  return o.callWS({
    type: "call_service",
    domain: M ? "ki_ems" : "pyscript",
    service: M ? "fetch_history" : "ems_fetch_history",
    service_data: z,
    return_response: !0
  });
}
function Rs() {
  const o = /* @__PURE__ */ new Date(), z = o.getFullYear(), M = String(o.getMonth() + 1).padStart(2, "0"), f = String(o.getDate()).padStart(2, "0");
  return `${z}-${M}-${f}`;
}
function Ch(o, z, M) {
  const [f, Z, te] = o.split("-").map(Number), se = new Date(f, (Z || 1) - 1, te || 1);
  z === "day" ? se.setDate(se.getDate() + M) : z === "week" ? se.setDate(se.getDate() + M * 7) : z === "month" ? se.setMonth(se.getMonth() + M) : se.setFullYear(se.getFullYear() + M);
  const ce = se.getFullYear(), Y = String(se.getMonth() + 1).padStart(2, "0"), K = String(se.getDate()).padStart(2, "0");
  return `${ce}-${Y}-${K}`;
}
function Dh(o, z, M) {
  return o === "day" ? z % 3 === 0 || z === M - 1 : o === "week" || o === "year" ? !0 : z === 0 || (z + 1) % 5 === 0 || z === M - 1;
}
const Rh = [
  { key: "solar_w", label: "Solar PV", color: "#f59e0b" },
  { key: "home_w", label: "Hauslast", color: "#6366f1" },
  { key: "grid_w", label: "Netz (+/-)", color: "#ef4444" },
  { key: "storage_w", label: "Akku (+/-)", color: "#10b981" }
], kg = ({ hass: o }) => {
  var be, _e;
  const [z, M] = Fe.useState("day"), [f, Z] = Fe.useState(Rs()), [te, se] = Fe.useState("total"), [ce, Y] = Fe.useState("power"), [K, E] = Fe.useState(!1), [x, k] = Fe.useState(!1), [ye, q] = Fe.useState(null), [W, X] = Fe.useState(null), [ne, ve] = Fe.useState(null), ge = async () => {
    k(!0), q(null);
    try {
      const b = await Ug(o, {
        period: z,
        date: f,
        system_id: te,
        include_forecasts: K
      }), w = (b == null ? void 0 : b.response) || b;
      if (!w || !Array.isArray(w.points))
        throw new Error("Unerwartete Antwort vom History-Service.");
      w.error && q(w.error), X(w);
    } catch (b) {
      q((b == null ? void 0 : b.message) || "Historische Daten konnten nicht geladen werden.");
    } finally {
      k(!1);
    }
  };
  Fe.useEffect(() => {
    ve(null), ge();
  }, [z, f, te, K]);
  const ue = (W == null ? void 0 : W.points) || [], de = W == null ? void 0 : W.summary, V = ne !== null ? ue[ne] : null, B = f === Rs(), F = 760, Oe = 260, P = 56, ze = 18, S = 18, ie = 38, xe = F - P - ze, $ = Oe - S - ie, O = Math.max(1, ue.length), H = xe / O, C = (b) => P + (b + 0.5) * H, le = z === "day" && ce === "power", me = ue.flatMap((b) => {
    const w = [b.solar_w, b.home_w, b.grid_w, b.storage_w];
    return K && (typeof b.forecast_pv_w == "number" && w.push(b.forecast_pv_w), typeof b.forecast_load_w == "number" && w.push(b.forecast_load_w)), w;
  }), Ke = me.length ? Math.min(0, ...me) : -500, We = me.length ? Math.max(500, ...me) : 1e3, Le = Math.max(200, We - Ke), d = (b) => S + $ - (b - Ke) / Le * $, T = Math.max(
    0.5,
    ...ue.map(
      (b) => Math.max(
        b.solar_kwh,
        b.home_kwh,
        b.grid_import_kwh,
        b.grid_export_kwh,
        K && typeof b.forecast_pv_kwh == "number" ? b.forecast_pv_kwh : 0,
        K && typeof b.forecast_load_kwh == "number" ? b.forecast_load_kwh : 0
      )
    )
  ), G = (b) => S + $ - Math.max(0, b) / T * $, Q = (b, w) => {
    const re = [];
    let He = "";
    return ue.forEach((At, lt) => {
      const ft = b(At);
      typeof ft == "number" && Number.isFinite(ft) ? He += `${He === "" ? "M" : "L"}${C(lt).toFixed(1)},${w(ft).toFixed(1)} ` : He !== "" && (re.push(He), He = "");
    }), He !== "" && re.push(He), re;
  }, fe = K ? Q((b) => le ? b.forecast_pv_w : b.forecast_pv_kwh, le ? d : G) : [], L = K ? Q((b) => le ? b.forecast_load_w : b.forecast_load_kwh, le ? d : G) : [], ae = 175, R = ae - S - ie, ee = (b) => S + R - Math.max(0, Math.min(100, b)) / 100 * R, it = Q((b) => b.battery_soc, ee);
  return /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card", style: { padding: "14px 18px" }, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-history-toolbar", children: [
        /* @__PURE__ */ u.jsx("div", { className: "ems-segmented", children: [
          ["day", "Tag"],
          ["week", "Woche"],
          ["month", "Monat"],
          ["year", "Jahr"]
        ].map(([b, w]) => /* @__PURE__ */ u.jsx(
          "button",
          {
            className: `ems-seg-btn ${z === b ? "active" : ""}`,
            onClick: () => M(b),
            children: w
          },
          b
        )) }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-date-nav", children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "ems-btn",
              onClick: () => Z((b) => Ch(b, z, -1)),
              title: "Vorheriger Zeitraum",
              children: "◀"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "date",
              className: "ems-date-input",
              value: f,
              max: Rs(),
              onChange: (b) => {
                b.target.value && Z(b.target.value);
              },
              "aria-label": "Datum auswählen"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "ems-btn",
              disabled: B,
              onClick: () => Z((b) => Ch(b, z, 1)),
              title: "Nächster Zeitraum",
              children: "▶"
            }
          ),
          !B && /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: () => Z(Rs()), children: "Heute" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "ems-segmented", children: [
          ["total", "Gesamt"],
          ["energiesystem", "Energiesystem"],
          ["goethe", "Goethe"]
        ].map(([b, w]) => /* @__PURE__ */ u.jsx(
          "button",
          {
            className: `ems-seg-btn ${te === b ? "active" : ""}`,
            onClick: () => se(b),
            children: w
          },
          b
        )) })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, flexWrap: "wrap", gap: 8 }, children: [
        /* @__PURE__ */ u.jsx("div", { style: { fontSize: 15, fontWeight: 700 }, children: (W == null ? void 0 : W.range_label) || f }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              className: `ems-btn ${K ? "primary" : ""}`,
              onClick: () => E((b) => !b),
              title: "Historische & aktuelle PV- und Lastprognosen gestrichelt überlagern",
              children: K ? "✓ Prognosen eingeblendet" : "+ Prognosen einblenden"
            }
          ),
          /* @__PURE__ */ u.jsx("span", { className: `ems-badge ${(W == null ? void 0 : W.source) === "prod_recorder" ? "emerald" : "muted"}`, children: (W == null ? void 0 : W.source) === "prod_recorder" ? "Prod-Recorder Historie" : (W == null ? void 0 : W.source) || "Lädt…" }),
          /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: ge, disabled: x, children: x ? "Lädt…" : "↻ Aktualisieren" })
        ] })
      ] })
    ] }),
    ye && /* @__PURE__ */ u.jsx("div", { className: "ems-alert warning", children: ye }),
    de && /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi-grid", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Solarertrag" }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#f59e0b" }, children: [
          de.solar_kwh.toFixed(1),
          " kWh"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-sub", children: K && de.forecast_pv_kwh != null ? `Prognose ${de.forecast_pv_kwh.toFixed(1)} kWh${de.pv_mae_kwh != null ? ` · MAE ${de.pv_mae_kwh.toFixed(2)}` : ""}` : `CO₂ gespart: ${de.co2_saved_kg.toFixed(1)} kg` })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Hausverbrauch" }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#818cf8" }, children: [
          de.home_kwh.toFixed(1),
          " kWh"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-sub", children: K && de.forecast_load_kwh != null ? `Prognose ${de.forecast_load_kwh.toFixed(1)} kWh${de.load_mae_kwh != null ? ` · MAE ${de.load_mae_kwh.toFixed(2)}` : ""}` : "Batteriekompensiert" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Netzbezug / Einspeisung" }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", children: [
          /* @__PURE__ */ u.jsx("span", { style: { color: "#ef4444" }, children: de.grid_import_kwh.toFixed(1) }),
          /* @__PURE__ */ u.jsx("span", { style: { fontSize: 14, opacity: 0.5 }, children: " / " }),
          /* @__PURE__ */ u.jsx("span", { style: { color: "#06b6d4" }, children: de.grid_export_kwh.toFixed(1) })
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-sub", children: "kWh Bezug / Export" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Speicher (Laden / Entl.)" }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
          de.storage_charged_kwh.toFixed(1),
          " / ",
          de.storage_discharged_kwh.toFixed(1)
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-sub", children: "kWh durchgesetzt" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Autarkie & Ersparnis" }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
          de.autarky_pct.toFixed(0),
          " %"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
          "Eigenverbr. ",
          de.self_consumption_pct.toFixed(0),
          "% · ~",
          de.estimated_savings_eur.toFixed(2),
          " €"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("h3", { className: "ems-card-title", children: le ? "Leistungsverlauf (W)" : "Energieverlauf (kWh)" }),
          /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: V ? /* @__PURE__ */ u.jsxs("strong", { style: { color: "var(--ems-text)" }, children: [
            V.full_label,
            " · PV ",
            le ? `${Math.round(V.solar_w)} W` : `${V.solar_kwh.toFixed(2)} kWh`,
            K && V.forecast_pv_w != null ? ` (Prog: ${le ? `${Math.round(V.forecast_pv_w)} W` : `${(be = V.forecast_pv_kwh) == null ? void 0 : be.toFixed(2)} kWh`})` : "",
            " ",
            "· Haus ",
            le ? `${Math.round(V.home_w)} W` : `${V.home_kwh.toFixed(2)} kWh`,
            K && V.forecast_load_w != null ? ` (Prog: ${le ? `${Math.round(V.forecast_load_w)} W` : `${(_e = V.forecast_load_kwh) == null ? void 0 : _e.toFixed(2)} kWh`})` : "",
            " ",
            "· Netz ",
            le ? `${Math.round(V.grid_w)} W` : `+${V.grid_import_kwh.toFixed(2)} / -${V.grid_export_kwh.toFixed(2)} kWh`
          ] }) : "Mit der Maus über den Verlauf fahren für exakte Werte" })
        ] }),
        z === "day" && /* @__PURE__ */ u.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              className: `ems-seg-btn ${ce === "power" ? "active" : ""}`,
              onClick: () => Y("power"),
              children: "Leistung (W)"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              className: `ems-seg-btn ${ce === "energy" ? "active" : ""}`,
              onClick: () => Y("energy"),
              children: "Energie (kWh)"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 10, fontSize: 12 }, children: [
        le ? Rh.map((b) => /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: b.color, display: "inline-block" } }),
          b.label
        ] }, b.key)) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#f59e0b", display: "inline-block" } }),
            "Solar PV (kWh)"
          ] }),
          /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#6366f1", display: "inline-block" } }),
            "Hausverbrauch (kWh)"
          ] }),
          /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#ef4444", display: "inline-block" } }),
            "Netzbezug (kWh)"
          ] }),
          /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#06b6d4", display: "inline-block" } }),
            "Einspeisung (kWh)"
          ] })
        ] }),
        K && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          fe.length > 0 && /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 14, height: 0, borderTop: "2px dashed #fbbf24", display: "inline-block" } }),
            "PV-Prognose"
          ] }),
          L.length > 0 && /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { width: 14, height: 0, borderTop: "2px dashed #a5b4fc", display: "inline-block" } }),
            "Last-Prognose"
          ] })
        ] })
      ] }),
      !(W != null && W.has_data) && !(K && (fe.length > 0 || L.length > 0)) ? /* @__PURE__ */ u.jsx("div", { style: { padding: "28px 0", color: "var(--ems-muted)", fontSize: 13 }, children: x ? "Lade historische Recorder-Statistiken…" : `Für ${(W == null ? void 0 : W.range_label) || f} liegen noch keine Recorder-Statistiken vor.` }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${F} ${Oe}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((b) => {
          const w = le ? Ke + Le * b : T * b, re = le ? d(w) : G(w);
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: P, y1: re, x2: F - ze, y2: re, stroke: "rgba(148,163,184,0.14)", strokeWidth: "1" }),
            /* @__PURE__ */ u.jsx("text", { x: P - 8, y: re + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: le ? `${Math.round(w)} W` : `${w.toFixed(1)} kWh` })
          ] }, b);
        }),
        /* @__PURE__ */ u.jsx("line", { x1: P, y1: S + $, x2: F - ze, y2: S + $, stroke: "rgba(148,163,184,0.28)" }),
        ue.map((b, w) => {
          const re = C(w), He = Dh(z, w, ue.length);
          return /* @__PURE__ */ u.jsx("g", { children: He && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(
              "line",
              {
                x1: re,
                y1: S,
                x2: re,
                y2: S + $ + 4,
                stroke: "rgba(148,163,184,0.12)",
                strokeDasharray: "3 3"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "text",
              {
                x: re,
                y: Oe - 12,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10.5",
                opacity: ne === w ? 1 : 0.72,
                fontWeight: ne === w ? 700 : 400,
                children: b.label
              }
            )
          ] }) }, `x-${w}`);
        }),
        le ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx(
            "line",
            {
              x1: P,
              y1: d(0),
              x2: F - ze,
              y2: d(0),
              stroke: "rgba(148,163,184,0.4)",
              strokeDasharray: "4 4"
            }
          ),
          Rh.map((b) => Q((re) => re.has_data ? re[b.key] : null, d).map((re, He) => /* @__PURE__ */ u.jsx("path", { d: re, fill: "none", stroke: b.color, strokeWidth: "2.2" }, `${b.key}-${He}`)))
        ] }) : ue.map((b, w) => {
          if (!b.has_data) return null;
          const re = Math.max(6, H - 4), He = Math.max(2, re / 4 - 1), At = P + w * H + 2, lt = G(0), ft = [
            { v: b.solar_kwh, c: "#f59e0b" },
            { v: b.home_kwh, c: "#6366f1" },
            { v: b.grid_import_kwh, c: "#ef4444" },
            { v: b.grid_export_kwh, c: "#06b6d4" }
          ];
          return /* @__PURE__ */ u.jsx("g", { children: ft.map((Yt, D) => {
            const Ee = Math.max(0, lt - G(Yt.v));
            return Ee < 0.5 ? null : /* @__PURE__ */ u.jsx(
              "rect",
              {
                x: At + D * (He + 1),
                y: G(Yt.v),
                width: He,
                height: Ee,
                rx: "2",
                fill: Yt.c,
                opacity: ne === w ? 1 : 0.78
              },
              D
            );
          }) }, `bars-${w}`);
        }),
        K && fe.map((b, w) => /* @__PURE__ */ u.jsx(
          "path",
          {
            d: b,
            fill: "none",
            stroke: "#fbbf24",
            strokeWidth: "2.2",
            strokeDasharray: "6 4",
            opacity: "0.92"
          },
          `fcpv-${w}`
        )),
        K && L.map((b, w) => /* @__PURE__ */ u.jsx(
          "path",
          {
            d: b,
            fill: "none",
            stroke: "#a5b4fc",
            strokeWidth: "2.2",
            strokeDasharray: "6 4",
            opacity: "0.92"
          },
          `fcload-${w}`
        )),
        ue.map((b, w) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => ve(w),
            onMouseLeave: () => ve(null),
            style: { cursor: "crosshair" },
            children: [
              ne === w && /* @__PURE__ */ u.jsx(
                "line",
                {
                  x1: C(w),
                  y1: S,
                  x2: C(w),
                  y2: S + $,
                  stroke: "rgba(255,255,255,0.45)",
                  strokeWidth: "1.2"
                }
              ),
              /* @__PURE__ */ u.jsx("rect", { x: P + w * H, y: S, width: H, height: $, fill: "transparent" })
            ]
          },
          `hit-${w}`
        ))
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsx("div", { className: "ems-card-header", children: /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h3", { className: "ems-card-title", children: "Speicher-Ladestand (SoC %)" }),
        /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: V && V.battery_soc !== null ? `${V.full_label}: Ø ${V.battery_soc.toFixed(1)} %` : "Durchschnittlicher Speicher-Ladestand über den gewählten Zeitraum" })
      ] }) }),
      it.length === 0 ? /* @__PURE__ */ u.jsx("div", { style: { padding: "18px 0", color: "var(--ems-muted)", fontSize: 13 }, children: "Keine SoC-Statistiken für diesen Zeitraum vorhanden." }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${F} ${ae}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 25, 50, 75, 100].map((b) => {
          const w = ee(b);
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: P, y1: w, x2: F - ze, y2: w, stroke: "rgba(148,163,184,0.14)" }),
            /* @__PURE__ */ u.jsxs("text", { x: P - 8, y: w + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: [
              b,
              " %"
            ] })
          ] }, b);
        }),
        /* @__PURE__ */ u.jsx("line", { x1: P, y1: S + R, x2: F - ze, y2: S + R, stroke: "rgba(148,163,184,0.28)" }),
        ue.map((b, w) => {
          const re = C(w);
          return Dh(z, w, ue.length) ? /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx(
              "line",
              {
                x1: re,
                y1: S,
                x2: re,
                y2: S + R + 4,
                stroke: "rgba(148,163,184,0.12)",
                strokeDasharray: "3 3"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "text",
              {
                x: re,
                y: ae - 12,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10.5",
                opacity: ne === w ? 1 : 0.72,
                fontWeight: ne === w ? 700 : 400,
                children: b.label
              }
            )
          ] }, `soc-x-${w}`) : null;
        }),
        it.map((b, w) => /* @__PURE__ */ u.jsx("path", { d: b, fill: "none", stroke: "#10b981", strokeWidth: "2.5" }, w)),
        ue.map((b, w) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => ve(w),
            onMouseLeave: () => ve(null),
            style: { cursor: "crosshair" },
            children: [
              b.battery_soc !== null && /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: C(w),
                  cy: ee(b.battery_soc),
                  r: ne === w ? 4.5 : 2.5,
                  fill: "#10b981"
                }
              ),
              /* @__PURE__ */ u.jsx("rect", { x: P + w * H, y: S, width: H, height: R, fill: "transparent" })
            ]
          },
          `soc-dot-${w}`
        ))
      ] })
    ] })
  ] });
}, Kn = {
  charge_grid: { label: "Netzladung", color: "#06b6d4", bg: "rgba(6, 182, 212, 0.16)" },
  discharge_peak: { label: "Peak-Entladung", color: "#f97316", bg: "rgba(249, 115, 22, 0.16)" },
  hold_soc: { label: "Reserve halten", color: "#a855f7", bg: "rgba(168, 85, 247, 0.16)" },
  pv_surplus: { label: "PV-Überschuss", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.16)" },
  self_consumption: { label: "Eigenverbrauch", color: "#10b981", bg: "rgba(16, 185, 129, 0.14)" },
  manual: { label: "Manuell", color: "#94a3b8", bg: "rgba(148, 163, 184, 0.14)" }
};
function Hh(o) {
  return !o || Math.abs(o) < 5 ? "0 W" : `${o > 0 ? "+" : ""}${Math.round(o)} W`;
}
const Bg = ({
  schedule: o,
  summary: z,
  pendingCommands: M,
  dryRun: f,
  busy: Z,
  onApplyPlan: te,
  onRefreshPv: se
}) => {
  const [ce, Y] = Fe.useState(null), [K, E] = Fe.useState(!1);
  if (!o || o.length === 0)
    return /* @__PURE__ */ u.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Dynamischer Fahrplan (Power Dock & Marstek Venus E)" }),
        /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: se, children: "PV-Prognose laden" })
      ] }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Warte auf Optimierer-Berechnung (`sensor.ems_optimizer_plan`)…" })
    ] });
  const x = o.length, k = 740, ye = 225, q = 44, W = 42, X = 18, ne = 34, ve = k - q - W, ge = ye - X - ne, ue = ve / x, de = Math.max(
    2,
    ...o.map((S) => Math.max(S.pv_kw, S.load_kw + ((S.ev_w || 0) + (S.hp_w || 0)) / 1e3))
  ), V = (S) => X + ge - S / de * ge, B = (S) => X + ge - Math.max(0, Math.min(100, S)) / 100 * ge, F = o.map((S, ie) => `${ie === 0 ? "M" : "L"}${(q + (ie + 0.5) * ue).toFixed(1)},${B(S.projected_soc).toFixed(1)}`).join(" "), Oe = o.map((S, ie) => `${ie === 0 ? "M" : "L"}${(q + (ie + 0.5) * ue).toFixed(1)},${V(S.load_kw).toFixed(1)}`).join(" "), P = ce !== null ? o[ce] : null, ze = K ? o : o.slice(0, 12);
  return /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
    /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsxs("h2", { className: "ems-card-title", children: [
            "Multi-Objective MPC Fahrplan (",
            z.horizon_hours || x,
            "h · ",
            z.solver || "LP",
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
            "Nordpool + PV + ",
            /* @__PURE__ */ u.jsx("strong", { children: z.load_forecast_source || "Lastprofil" }),
            " + Netzzustand · Break-Even:",
            " ",
            /* @__PURE__ */ u.jsx("strong", { children: z.break_even_charge_price ? `${Number(z.break_even_charge_price).toFixed(3)} €/kWh` : "—" }),
            z.para14a_active && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge rose", style: { marginLeft: 8 }, children: [
              "§ 14a EnWG ≤ ",
              z.para14a_limit_w || 4200,
              " W"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: se, children: "☀ PV-Prognose aktualisieren" }),
          /* @__PURE__ */ u.jsx("button", { className: "ems-btn primary", disabled: Z, onClick: te, children: Z ? "Wendet an…" : f ? "Plan jetzt anwenden (Dry-Run)" : "Plan jetzt LIVE anwenden" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
        /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ u.jsx("span", { children: "Kosten (Basis → MPC)" }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            Number(z.baseline_cost_eur ?? 0).toFixed(2),
            " € →",
            " ",
            /* @__PURE__ */ u.jsxs("span", { style: { color: "#10b981" }, children: [
              Number(z.optimized_cost_eur ?? 0).toFixed(2),
              " €"
            ] }),
            " ",
            /* @__PURE__ */ u.jsxs("span", { style: { fontSize: 11, color: "#10b981" }, children: [
              "(+",
              Number(z.estimated_savings_eur ?? 0).toFixed(2),
              " €)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ u.jsx("span", { children: "Netzdienlichkeit & CO₂" }),
          /* @__PURE__ */ u.jsxs("strong", { style: { color: Number(z.grid_friendliness_score ?? 50) >= 60 ? "#10b981" : "#f59e0b" }, children: [
            Number(z.grid_friendliness_score ?? 50).toFixed(0),
            "/100 · −",
            Number(z.co2_savings_kg ?? 0).toFixed(2),
            " kg CO₂"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ u.jsx("span", { children: "Peak-Import (Basis → MPC)" }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            Number(z.baseline_peak_import_kw ?? 0).toFixed(2),
            " →",
            " ",
            /* @__PURE__ */ u.jsxs("span", { style: { color: "#38bdf8" }, children: [
              Number(z.optimized_peak_import_kw ?? 0).toFixed(2),
              " kW"
            ] }),
            Number(z.peak_reduction_pct ?? 0) > 0 && /* @__PURE__ */ u.jsxs("span", { style: { fontSize: 11, color: "#10b981" }, children: [
              " (−",
              Number(z.peak_reduction_pct).toFixed(0),
              "%)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ u.jsx("span", { children: "Netzladung / Wallbox / WP" }),
          /* @__PURE__ */ u.jsxs("strong", { style: { color: "#06b6d4" }, children: [
            Number(z.planned_grid_charge_kwh ?? 0).toFixed(1),
            " Akku · ",
            Number(z.planned_ev_kwh ?? 0).toFixed(1),
            " EV ·",
            " ",
            /* @__PURE__ */ u.jsxs("span", { style: { color: "#f43f5e" }, children: [
              Number(z.planned_hp_kwh ?? 0).toFixed(1),
              " kWh WP"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8, fontSize: 11, color: "var(--ems-muted)", alignItems: "center" }, children: [
        Object.entries(Kn).filter(([S]) => S !== "manual").map(([S, ie]) => /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: ie.color, display: "inline-block" } }),
          ie.label
        ] }, S)),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: "#38bdf8", display: "inline-block" } }),
          "Wallbox EV"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: "#f43f5e", display: "inline-block" } }),
          "Wärmepumpen (EG+OG)"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, background: "#10b981", display: "inline-block" } }),
          "Progn. SoC (%)"
        ] }),
        P && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          P.label,
          ": ",
          P.price.toFixed(3),
          " €/kWh · Stress ",
          Math.round(P.grid_stress ?? 50),
          "/100 · PV ",
          P.pv_kw.toFixed(2),
          " kW",
          (P.ev_w ?? 0) > 100 ? ` · EV ${(Number(P.ev_w) / 1e3).toFixed(1)} kW` : "",
          " · SoC",
          " ",
          P.projected_soc.toFixed(0),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${k} ${ye}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 25, 50, 75, 100].map((S) => {
          const ie = B(S), xe = de * S / 100;
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: q, y1: ie, x2: k - W, y2: ie, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ u.jsxs("text", { x: q - 6, y: ie + 3, textAnchor: "end", fill: "#f59e0b", fontSize: "9.5", opacity: "0.8", children: [
              xe.toFixed(1),
              "kW"
            ] }),
            /* @__PURE__ */ u.jsxs("text", { x: k - W + 6, y: ie + 3, textAnchor: "start", fill: "#10b981", fontSize: "9.5", opacity: "0.85", children: [
              S,
              "%"
            ] })
          ] }, S);
        }),
        o.map((S, ie) => {
          const xe = q + ie * ue, $ = Kn[S.action] || Kn.self_consumption, O = Math.max(0, V(0) - V(S.pv_kw)), H = x > 24 ? 4 : 2;
          return /* @__PURE__ */ u.jsxs(
            "g",
            {
              onMouseEnter: () => Y(ie),
              onMouseLeave: () => Y(null),
              style: { cursor: "pointer" },
              children: [
                /* @__PURE__ */ u.jsx(
                  "rect",
                  {
                    x: xe + 1,
                    y: X,
                    width: Math.max(3, ue - 2),
                    height: 6,
                    rx: "2",
                    fill: $.color,
                    opacity: ce === ie ? 1 : 0.85
                  }
                ),
                ce === ie && /* @__PURE__ */ u.jsx("rect", { x: xe, y: X, width: ue, height: ge, fill: "rgba(148,163,184,0.10)" }),
                O > 0.5 && /* @__PURE__ */ u.jsx(
                  "rect",
                  {
                    x: xe + Math.max(1.5, ue * 0.14),
                    y: V(S.pv_kw),
                    width: Math.max(3, ue * 0.42),
                    height: O,
                    rx: "2",
                    fill: "#f59e0b",
                    opacity: "0.48"
                  }
                ),
                (S.ev_w || 0) > 100 && /* @__PURE__ */ u.jsx(
                  "rect",
                  {
                    x: xe + Math.max(2, ue * 0.56),
                    y: V((S.ev_w || 0) / 1e3),
                    width: Math.max(3, ue * 0.34),
                    height: Math.max(1, V(0) - V((S.ev_w || 0) / 1e3)),
                    rx: "2",
                    fill: "#38bdf8",
                    opacity: "0.72"
                  }
                ),
                (S.hp_w || 0) > 80 && /* @__PURE__ */ u.jsx(
                  "rect",
                  {
                    x: xe + Math.max(1, ue * 0.32),
                    y: V((S.hp_w || 0) / 1e3),
                    width: Math.max(3, ue * 0.3),
                    height: Math.max(1, V(0) - V((S.hp_w || 0) / 1e3)),
                    rx: "2",
                    fill: "#f43f5e",
                    opacity: "0.68"
                  }
                ),
                ie % H === 0 && /* @__PURE__ */ u.jsx(
                  "text",
                  {
                    x: xe + ue / 2,
                    y: ye - 10,
                    textAnchor: "middle",
                    fill: "currentColor",
                    fontSize: "9.5",
                    opacity: ie === 0 ? 1 : 0.65,
                    fontWeight: ie === 0 ? 700 : 400,
                    children: S.label
                  }
                )
              ]
            },
            S.idx
          );
        }),
        /* @__PURE__ */ u.jsx("path", { d: Oe, fill: "none", stroke: "#818cf8", strokeWidth: "1.6", strokeDasharray: "4 3", opacity: "0.8" }),
        /* @__PURE__ */ u.jsx("path", { d: F, fill: "none", stroke: "#10b981", strokeWidth: "2.4" }),
        o.map((S, ie) => {
          var xe;
          return /* @__PURE__ */ u.jsx(
            "circle",
            {
              cx: q + (ie + 0.5) * ue,
              cy: B(S.projected_soc),
              r: ce === ie || ie === 0 ? 3.5 : 2,
              fill: ((xe = Kn[S.action]) == null ? void 0 : xe.color) || "#10b981"
            },
            `dot-${S.idx}`
          );
        })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsxs("h2", { className: "ems-card-title", children: [
            "Geplante Geräte-Steuerbefehle (Aktuelle Stunde: ",
            o[0].label,
            ")"
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: "Exakte Home-Assistant-Service-Calls für SOLIX Power Dock, Marstek Venus E 3.0 & V1 Smart EV Charger" })
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: `ems-badge ${f ? "amber" : "rose"}`, children: [
          M.length,
          " Befehle · ",
          f ? "Dry-Run geschützt" : "LIVE"
        ] })
      ] }),
      M.length === 0 ? /* @__PURE__ */ u.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Keine Steuerbefehle aktiv (Manuell oder beide Geräte deaktiviert)." }) : /* @__PURE__ */ u.jsx("div", { className: "ems-log-list", children: M.map((S, ie) => /* @__PURE__ */ u.jsx("div", { className: "ems-log-item", children: /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "ems-badge indigo", style: { marginRight: 8 }, children: S.device }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          S.domain,
          ".",
          S.service
        ] }),
        " ",
        "→ ",
        /* @__PURE__ */ u.jsx("code", { children: S.entity_id }),
        S.payload && Object.keys(S.payload).length > 0 && /* @__PURE__ */ u.jsx("span", { style: { marginLeft: 6, color: "#10b981", fontFamily: "monospace" }, children: JSON.stringify(S.payload) }),
        /* @__PURE__ */ u.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 3 }, children: S.reason })
      ] }) }, `${S.entity_id}-${ie}`)) })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Stundenplan: Power Dock, Marstek Venus E & Wallbox" }),
          /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: "Multi-Objective MPC nach Strompreis, PV-Prognose, KI-Last, Netzstress & § 14a EnWG" })
        ] }),
        o.length > 12 && /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: () => E((S) => !S), children: K ? "Weniger anzeigen" : `Alle ${o.length} Stunden anzeigen` })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "ems-table-wrap", children: /* @__PURE__ */ u.jsxs("table", { className: "ems-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Stunde" }),
          /* @__PURE__ */ u.jsx("th", { children: "Preis · Stress" }),
          /* @__PURE__ */ u.jsx("th", { children: "PV / Last" }),
          /* @__PURE__ */ u.jsx("th", { children: "Aktion" }),
          /* @__PURE__ */ u.jsx("th", { children: "Power Dock" }),
          /* @__PURE__ */ u.jsx("th", { children: "Marstek" }),
          /* @__PURE__ */ u.jsx("th", { children: "Wallbox EV" }),
          /* @__PURE__ */ u.jsx("th", { children: "WP (EG+OG)" }),
          /* @__PURE__ */ u.jsx("th", { children: "SoC" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { children: ze.map((S) => {
          var O, H, C;
          const ie = Kn[S.action] || Kn.self_consumption, xe = Math.round(S.grid_stress ?? 50), $ = xe <= 35 ? "#10b981" : xe >= 69 ? "#ef4444" : "#f59e0b";
          return /* @__PURE__ */ u.jsxs("tr", { className: S.idx === 0 ? "now-row" : void 0, children: [
            /* @__PURE__ */ u.jsxs("td", { children: [
              /* @__PURE__ */ u.jsx("strong", { children: S.label }),
              S.idx === 0 && /* @__PURE__ */ u.jsx("span", { className: "ems-badge emerald", style: { marginLeft: 6 }, children: "Jetzt" })
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              S.price.toFixed(3),
              " €",
              " ",
              /* @__PURE__ */ u.jsxs("span", { style: { color: $, fontSize: 11, fontWeight: 600 }, children: [
                "· ",
                xe
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              /* @__PURE__ */ u.jsx("span", { style: { color: "#f59e0b" }, children: S.pv_kw.toFixed(2) }),
              " /",
              " ",
              /* @__PURE__ */ u.jsxs("span", { children: [
                S.load_kw.toFixed(2),
                " kW"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsx(
              "span",
              {
                className: "ems-badge",
                style: { color: ie.color, background: ie.bg, borderColor: `${ie.color}44` },
                children: ie.label
              }
            ) }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              /* @__PURE__ */ u.jsx("span", { style: { fontWeight: 600 }, children: S.power_dock_action }),
              " ",
              /* @__PURE__ */ u.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
                "(",
                Hh(S.power_dock_w),
                " · ",
                S.pd_soc.toFixed(0),
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              /* @__PURE__ */ u.jsx("span", { style: { fontWeight: 600 }, children: S.marstek_action }),
              " ",
              /* @__PURE__ */ u.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
                "(",
                Hh(S.marstek_w),
                " · ",
                S.ms_soc.toFixed(0),
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("td", { children: (S.ev_w || 0) > 100 ? /* @__PURE__ */ u.jsxs("span", { style: { color: "#38bdf8", fontWeight: 700 }, children: [
              "+",
              (Number(S.ev_w) / 1e3).toFixed(2),
              " kW"
            ] }) : /* @__PURE__ */ u.jsx("span", { style: { color: "var(--ems-muted)" }, children: "—" }) }),
            /* @__PURE__ */ u.jsx("td", { children: (S.hp_w || 0) > 80 ? /* @__PURE__ */ u.jsxs("span", { style: { color: "#f43f5e", fontWeight: 700 }, children: [
              "+",
              (Number(S.hp_w) / 1e3).toFixed(2),
              " kW",
              " ",
              /* @__PURE__ */ u.jsxs("span", { style: { color: "var(--ems-muted)", fontWeight: 400 }, children: [
                "(",
                (O = S.eg_temp_c) == null ? void 0 : O.toFixed(1),
                "°/",
                (H = S.og_temp_c) == null ? void 0 : H.toFixed(1),
                "°)"
              ] })
            ] }) : /* @__PURE__ */ u.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
              "Puffer (",
              ((C = S.eg_temp_c) == null ? void 0 : C.toFixed(1)) ?? "—",
              "°)"
            ] }) }),
            /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs("strong", { children: [
              S.projected_soc.toFixed(0),
              " %"
            ] }) })
          ] }, S.idx);
        }) })
      ] }) })
    ] })
  ] });
}, Gg = ({ hass: o, busy: z, onRetrain: M }) => {
  var fe, L, ae, R, ee, it;
  const [f, Z] = Fe.useState("today"), [te, se] = Fe.useState(null), ce = (fe = o.states) == null ? void 0 : fe["sensor.ems_load_forecast_today_kwh"], Y = (L = o.states) == null ? void 0 : L["sensor.ems_load_forecast_tomorrow_kwh"], K = Pi(o, "ems_load_forecast_model"), E = (ce == null ? void 0 : ce.attributes) || {}, x = (Y == null ? void 0 : Y.attributes) || {}, k = (K == null ? void 0 : K.state) || "Auto (Bester Backtest)", ye = ((ae = K == null ? void 0 : K.attributes) == null ? void 0 : ae.options) || [
    "Auto (Bester Backtest)",
    "KI-Modell (MLP 30d)",
    "Saisonale Baseline (56d)",
    "Statisches Profil"
  ], q = f === "tomorrow" ? x.hourly_tomorrow_kwh || [] : E.hourly_today_kwh || [], W = f === "tomorrow" ? x.p10_tomorrow_kwh || [] : E.p10_today_kwh || [], X = f === "tomorrow" ? x.p90_tomorrow_kwh || [] : E.p90_today_kwh || [], ne = f === "tomorrow" ? x.neural_tomorrow_kwh || [] : E.neural_today_kwh || [], ve = f === "tomorrow" ? x.seasonal_tomorrow_kwh || [] : E.seasonal_today_kwh || [], ge = E.neural_metrics || null, ue = E.seasonal_metrics || null, de = E.winner_model || "seasonal", V = E.active_model || "seasonal", B = E.complete_days || 0, F = E.context_days || 30, Oe = (/* @__PURE__ */ new Date()).getHours(), P = 740, ze = 225, S = 50, ie = 16, xe = 18, $ = 34, O = P - S - ie, H = ze - xe - $, C = O / 24, le = (be) => S + (be + 0.5) * C, me = [...q, ...X, ...ne, ...ve].filter(
    (be) => typeof be == "number" && Number.isFinite(be)
  ), Ke = Math.max(0.8, ...me) * 1.08, We = (be) => xe + H - Math.max(0, be) / Ke * H, Le = (be) => be.map((_e, b) => `${b === 0 ? "M" : "L"}${le(b).toFixed(1)},${We(_e).toFixed(1)}`).join(" "), d = W.length === 24 && X.length === 24 ? [
    ...X.map((be, _e) => `${le(_e).toFixed(1)},${We(be).toFixed(1)}`),
    ...[...W].reverse().map((be, _e) => `${le(23 - _e).toFixed(1)},${We(be).toFixed(1)}`)
  ].join(" ") : "", T = ne.length ? ne.reduce((be, _e) => be + _e, 0) : null, G = ve.length ? ve.reduce((be, _e) => be + _e, 0) : null, Q = q.length ? q.reduce((be, _e) => be + _e, 0) : 0;
  return /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("h2", { className: "ems-card-title", children: [
          "KI-Lastprognose (",
          F,
          "d MLP & 56d Saisonale Baseline)"
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
          "Trainiert auf ",
          B,
          " Tagen batteriekompensierter Hauslast · Aktives Modell:",
          " ",
          /* @__PURE__ */ u.jsx("strong", { children: E.active_model_label || "wird trainiert…" }),
          " (",
          Q.toFixed(1),
          " kWh",
          " ",
          f === "today" ? "heute" : "morgen",
          ")"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${f === "today" ? "active" : ""}`, onClick: () => Z("today"), children: "Heute" }),
          /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${f === "tomorrow" ? "active" : ""}`, onClick: () => Z("tomorrow"), children: "Morgen" })
        ] }),
        /* @__PURE__ */ u.jsx(
          "select",
          {
            className: "ems-select",
            value: k,
            onChange: (be) => eu(o, "ems_load_forecast_model", be.target.value),
            children: ye.map((be) => /* @__PURE__ */ u.jsx("option", { value: be, children: be }, be))
          }
        ),
        /* @__PURE__ */ u.jsx("button", { className: "ems-btn", disabled: z, onClick: M, children: z ? "Trainiert…" : "↻ Neu trainieren" })
      ] })
    ] }),
    q.length < 24 ? /* @__PURE__ */ u.jsx("div", { style: { padding: "22px 0", fontSize: 13, color: "var(--ems-muted)" }, children: "Trainiere Lastprognose-Modelle auf der historischen Hauslast (`sensor.ems_load_forecast_today_kwh`)…" }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 8, fontSize: 12, color: "var(--ems-muted)", alignItems: "center" }, children: [
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 3, background: "#818cf8", display: "inline-block" } }),
          "Aktive Prognose (",
          V === "neural" ? "MLP" : "Saisonal",
          ")"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 8, borderRadius: 2, background: "rgba(129, 140, 248, 0.22)", display: "inline-block" } }),
          "Empirisches P10–P90 Band"
        ] }),
        ne.length === 24 && ve.length === 24 && /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, borderTop: "2px dashed #f59e0b", display: "inline-block" } }),
          "Vergleich (",
          V === "neural" ? "Saisonale Baseline" : "KI-MLP",
          ")"
        ] }),
        te !== null && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          String(te).padStart(2, "0"),
          ":00 – ",
          String((te + 1) % 24).padStart(2, "0"),
          ":00:",
          " ",
          (R = q[te]) == null ? void 0 : R.toFixed(2),
          " kWh (P10–P90: ",
          (ee = W[te]) == null ? void 0 : ee.toFixed(2),
          "–",
          (it = X[te]) == null ? void 0 : it.toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${P} ${ze}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((be) => {
          const _e = Ke * be, b = We(_e);
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: S, y1: b, x2: P - ie, y2: b, stroke: "rgba(148,163,184,0.14)" }),
            /* @__PURE__ */ u.jsxs("text", { x: S - 8, y: b + 3.5, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: [
              _e.toFixed(2),
              " kWh"
            ] })
          ] }, be);
        }),
        /* @__PURE__ */ u.jsx("line", { x1: S, y1: xe + H, x2: P - ie, y2: xe + H, stroke: "rgba(148,163,184,0.28)" }),
        Array.from({ length: 24 }, (be, _e) => {
          const b = _e % 3 === 0 || _e === 23, w = le(_e);
          return /* @__PURE__ */ u.jsx("g", { children: b && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx("line", { x1: w, y1: xe, x2: w, y2: xe + H + 4, stroke: "rgba(148,163,184,0.12)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ u.jsxs(
              "text",
              {
                x: w,
                y: ze - 10,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10",
                opacity: te === _e || f === "today" && _e === Oe ? 1 : 0.7,
                fontWeight: f === "today" && _e === Oe ? 700 : 400,
                children: [
                  String(_e).padStart(2, "0"),
                  ":00"
                ]
              }
            )
          ] }) }, `lh-${_e}`);
        }),
        f === "today" && /* @__PURE__ */ u.jsx(
          "line",
          {
            x1: le(Oe),
            y1: xe,
            x2: le(Oe),
            y2: xe + H,
            stroke: "#10b981",
            strokeWidth: "1.2",
            strokeDasharray: "3 3",
            opacity: "0.75"
          }
        ),
        d && /* @__PURE__ */ u.jsx("polygon", { points: d, fill: "rgba(129, 140, 248, 0.18)" }),
        V === "neural" && ve.length === 24 && /* @__PURE__ */ u.jsx("path", { d: Le(ve), fill: "none", stroke: "#f59e0b", strokeWidth: "1.7", strokeDasharray: "5 4", opacity: "0.85" }),
        V !== "neural" && ne.length === 24 && /* @__PURE__ */ u.jsx("path", { d: Le(ne), fill: "none", stroke: "#f59e0b", strokeWidth: "1.7", strokeDasharray: "5 4", opacity: "0.85" }),
        /* @__PURE__ */ u.jsx("path", { d: Le(q), fill: "none", stroke: "#818cf8", strokeWidth: "2.5" }),
        q.map((be, _e) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => se(_e),
            onMouseLeave: () => se(null),
            style: { cursor: "crosshair" },
            children: [
              /* @__PURE__ */ u.jsx("circle", { cx: le(_e), cy: We(be), r: te === _e ? 4.5 : 2.3, fill: "#818cf8" }),
              /* @__PURE__ */ u.jsx("rect", { x: S + _e * C, y: xe, width: C, height: H, fill: "transparent" })
            ]
          },
          `pt-${_e}`
        ))
      ] }),
      (ge || ue) && /* @__PURE__ */ u.jsx("div", { className: "ems-table-wrap", style: { marginTop: 14 }, children: /* @__PURE__ */ u.jsxs("table", { className: "ems-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Modell (14-Tage Backtest)" }),
          /* @__PURE__ */ u.jsx("th", { children: "MAE" }),
          /* @__PURE__ */ u.jsx("th", { children: "RMSE" }),
          /* @__PURE__ */ u.jsx("th", { children: "sMAPE" }),
          /* @__PURE__ */ u.jsx("th", { children: "P10–P90 Band" }),
          /* @__PURE__ */ u.jsx("th", { children: f === "today" ? "Heute" : "Morgen" }),
          /* @__PURE__ */ u.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ u.jsxs("tbody", { children: [
          ge && /* @__PURE__ */ u.jsxs("tr", { className: V === "neural" ? "now-row" : void 0, children: [
            /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs("strong", { children: [
              "KI-Modell (MLP ",
              F,
              "d Kontext, 128 Nodes)"
            ] }) }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ge.mae_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ge.rmse_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ge.smape_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ge.band_coverage_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ u.jsx("td", { children: T !== null ? `${T.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ u.jsx("td", { children: de === "neural" ? /* @__PURE__ */ u.jsx("span", { className: "ems-badge emerald", children: "Bester Backtest" }) : /* @__PURE__ */ u.jsx("span", { className: "ems-badge muted", children: "Referenz" }) })
          ] }),
          ue && /* @__PURE__ */ u.jsxs("tr", { className: V === "seasonal" ? "now-row" : void 0, children: [
            /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsx("strong", { children: "Saisonale Baseline (56d Wochentag-Median)" }) }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ue.mae_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ue.rmse_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ue.smape_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ u.jsxs("td", { children: [
              ue.band_coverage_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ u.jsx("td", { children: G !== null ? `${G.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ u.jsx("td", { children: de === "seasonal" ? /* @__PURE__ */ u.jsx("span", { className: "ems-badge emerald", children: "Bester Backtest" }) : /* @__PURE__ */ u.jsx("span", { className: "ems-badge muted", children: "Referenz" }) })
          ] })
        ] })
      ] }) })
    ] })
  ] });
}, Yg = ({ hass: o, busy: z, onRefresh: M }) => {
  var Ke, We, Le, d, T, G, Q, fe;
  const [f, Z] = Fe.useState("today"), [te, se] = Fe.useState(null), ce = (Ke = o.states) == null ? void 0 : Ke["sensor.ems_pv_forecast_today_kwh"], Y = (We = o.states) == null ? void 0 : We["sensor.ems_pv_forecast_tomorrow_kwh"], K = Pi(o, "ems_pv_forecast_model"), E = (ce == null ? void 0 : ce.attributes) || {}, x = (Y == null ? void 0 : Y.attributes) || {}, k = (K == null ? void 0 : K.state) || "Auto (Adaptiv + GTI)", ye = ((Le = K == null ? void 0 : K.attributes) == null ? void 0 : Le.options) || [
    "Auto (Adaptiv + GTI)",
    "Adaptives Ertragsmodell (21d)",
    "Physikalisches GTI-Modell"
  ], q = f === "tomorrow" ? x.hourly_tomorrow_kwh || [] : E.hourly_today_kwh || [], W = f === "tomorrow" ? x.p10_tomorrow_kwh || [] : E.p10_today_kwh || [], X = f === "tomorrow" ? x.p90_tomorrow_kwh || [] : E.p90_today_kwh || [], ne = f === "tomorrow" ? x.energiesystem_tomorrow_kwh || [] : E.energiesystem_today_kwh || [], ve = f === "tomorrow" ? x.goethe_tomorrow_kwh || [] : E.goethe_today_kwh || [], ge = E.backtest || {}, ue = E.arrays || {}, de = q.length ? q.reduce((L, ae) => L + ae, 0) : 0, V = 740, B = 210, F = 50, Oe = 16, P = 16, ze = 34, S = V - F - Oe, ie = B - P - ze, xe = S / 24, $ = (L) => F + (L + 0.5) * xe, O = [...q, ...X, ...ne, ...ve].filter(
    (L) => typeof L == "number" && Number.isFinite(L)
  ), H = Math.max(0.5, ...O) * 1.12, C = (L) => P + ie - Math.max(0, L) / H * ie, le = (L) => L.map((ae, R) => `${R === 0 ? "M" : "L"}${$(R).toFixed(1)},${C(ae).toFixed(1)}`).join(" "), me = W.length === 24 && X.length === 24 ? [
    ...X.map((L, ae) => `${$(ae).toFixed(1)},${C(L).toFixed(1)}`),
    ...[...W].reverse().map((L, ae) => `${$(23 - ae).toFixed(1)},${C(L).toFixed(1)}`)
  ].join(" ") : "";
  return /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Adaptives PV-Ertragsmodell (21d Direkt/Diffus + 3 Anlagen)" }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
          "Aktives Modell: ",
          /* @__PURE__ */ u.jsx("strong", { children: E.active_model_label || "Physik GTI" }),
          " ·",
          " ",
          de.toFixed(2),
          " kWh (",
          f === "today" ? "heute" : "morgen",
          ") ·",
          " ",
          "Ost ",
          ((d = ue.east) == null ? void 0 : d.model_used) || "—",
          " · Süd90° ",
          ((T = ue.south) == null ? void 0 : T.model_used) || "—"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${f === "today" ? "active" : ""}`, onClick: () => Z("today"), children: "Heute" }),
          /* @__PURE__ */ u.jsx("button", { className: `ems-seg-btn ${f === "tomorrow" ? "active" : ""}`, onClick: () => Z("tomorrow"), children: "Morgen" })
        ] }),
        /* @__PURE__ */ u.jsx(
          "select",
          {
            className: "ems-select",
            value: k,
            onChange: (L) => eu(o, "ems_pv_forecast_model", L.target.value),
            children: ye.map((L) => /* @__PURE__ */ u.jsx("option", { value: L, children: L }, L))
          }
        ),
        /* @__PURE__ */ u.jsx("button", { className: "ems-btn", disabled: z, onClick: M, children: z ? "Kalibriert…" : "↻ PV neu kalibrieren" })
      ] })
    ] }),
    ge.available && /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "Adaptiv MAE (",
          ge.test_days,
          "d Backtest)"
        ] }),
        /* @__PURE__ */ u.jsxs("strong", { style: { color: "#10b981" }, children: [
          Number(ge.adaptive_mae_kwh).toFixed(4),
          " kWh/h"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsx("span", { children: "Physik GTI MAE (Vergleich)" }),
        /* @__PURE__ */ u.jsxs("strong", { style: { color: "#f59e0b" }, children: [
          Number(ge.gti_mae_kwh).toFixed(4),
          " kWh/h",
          " ",
          /* @__PURE__ */ u.jsxs("span", { style: { fontSize: 11, color: Number(ge.improvement_vs_gti_pct) >= 0 ? "#10b981" : "#f59e0b" }, children: [
            "(",
            Number(ge.improvement_vs_gti_pct) >= 0 ? "+" : "",
            Number(ge.improvement_vs_gti_pct).toFixed(1),
            "%)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsx("span", { children: "Tageslicht-MAE (Adaptiv vs GTI)" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          Number(ge.adaptive_daylight_mae_kwh).toFixed(3),
          " vs ",
          Number(ge.gti_daylight_mae_kwh).toFixed(3),
          " kWh"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsx("span", { children: "P10–P90 Bandabdeckung" }),
        /* @__PURE__ */ u.jsxs("strong", { style: { color: "#38bdf8" }, children: [
          Number(ge.coverage_pct).toFixed(1),
          " %"
        ] })
      ] })
    ] }),
    q.length === 24 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 6, fontSize: 11, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2.5, background: "#f59e0b", display: "inline-block" } }),
          "PV Gesamt"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 8, background: "rgba(245,158,11,0.22)", display: "inline-block" } }),
          "P10–P90 Band"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, background: "#38bdf8", display: "inline-block" } }),
          "Süd90°+West (Power Dock)"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, background: "#10b981", display: "inline-block" } }),
          "Ost (Goethe / Marstek)"
        ] }),
        te !== null && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge amber", style: { marginLeft: "auto" }, children: [
          String(te).padStart(2, "0"),
          ":00: ",
          (G = q[te]) == null ? void 0 : G.toFixed(2),
          " kW (P10",
          " ",
          (Q = W[te]) == null ? void 0 : Q.toFixed(2),
          " – P90 ",
          (fe = X[te]) == null ? void 0 : fe.toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${V} ${B}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((L) => {
          const ae = H * L, R = C(ae);
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: F, y1: R, x2: V - Oe, y2: R, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ u.jsxs("text", { x: F - 6, y: R + 3, textAnchor: "end", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
              ae.toFixed(1),
              " kW"
            ] })
          ] }, L);
        }),
        me && /* @__PURE__ */ u.jsx("polygon", { points: me, fill: "rgba(245,158,11,0.18)" }),
        ne.length === 24 && /* @__PURE__ */ u.jsx("path", { d: le(ne), fill: "none", stroke: "#38bdf8", strokeWidth: "1.5", strokeDasharray: "4 3" }),
        ve.length === 24 && /* @__PURE__ */ u.jsx("path", { d: le(ve), fill: "none", stroke: "#10b981", strokeWidth: "1.5", strokeDasharray: "4 3" }),
        /* @__PURE__ */ u.jsx("path", { d: le(q), fill: "none", stroke: "#f59e0b", strokeWidth: "2.4" }),
        q.map((L, ae) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => se(ae),
            onMouseLeave: () => se(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ u.jsx("rect", { x: F + ae * xe, y: P, width: xe, height: ie, fill: "transparent" }),
              ae % 3 === 0 && /* @__PURE__ */ u.jsxs("text", { x: $(ae), y: B - 10, textAnchor: "middle", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
                String(ae).padStart(2, "0"),
                ":00"
              ] })
            ]
          },
          ae
        ))
      ] })
    ] })
  ] });
}, qg = ({ hass: o, schedule: z, busy: M, onRefresh: f }) => {
  var it, be, _e, b, w, re, He, At, lt, ft, Yt;
  const [Z, te] = Fe.useState(null), se = (it = o.states) == null ? void 0 : it["sensor.ems_hp_forecast"], ce = (be = o.states) == null ? void 0 : be["sensor.ems_hp_status"], Y = Pi(o, "ems_hp_season_mode"), K = Pi(o, "ems_hp_forecast_model"), E = (se == null ? void 0 : se.attributes) || {}, x = (ce == null ? void 0 : ce.attributes) || {}, k = Array.isArray(x.zones) ? x.zones : [], ye = E.history_stats || {}, q = E.ai_model || {}, W = q.backtest || {}, X = E.field_cop_validation || {}, ne = (Y == null ? void 0 : Y.state) || "Heizen (Winter)", ve = ((_e = Y == null ? void 0 : Y.attributes) == null ? void 0 : _e.options) || [
    "Heizen (Winter)",
    "Kühlen (Sommer)",
    "Auto (Witterungsgeführt)",
    "Aus"
  ], ge = (K == null ? void 0 : K.state) || E.forecast_model_selection || "Auto (Bester Backtest)", ue = ((b = K == null ? void 0 : K.attributes) == null ? void 0 : b.options) || [
    "Auto (Bester Backtest)",
    "KI-Modell (LSTM-Attention INT8)",
    "1R1C Zustandsraummodell (Physik)"
  ], de = tt(o, "ems_hp_comfort_min_c", 20.5), V = tt(o, "ems_hp_comfort_max_c", 23), B = Array.isArray(E.hourly_cop_today) ? E.hourly_cop_today : [], F = Array.isArray(E.hourly_temp_out_today) ? E.hourly_temp_out_today : [], Oe = Array.isArray(E.defrost_risk_hours_today) ? E.defrost_risk_hours_today : [], P = {}, ze = {}, S = {}, ie = {}, xe = {};
  for (const D of z)
    D.day === "today" && (D.eg_temp_c !== void 0 && (P[D.hour] = D.eg_temp_c), D.og_temp_c !== void 0 && (ze[D.hour] = D.og_temp_c), D.hp_w !== void 0 && (S[D.hour] = D.hp_w), D.hp_flow_temp_c !== void 0 && (ie[D.hour] = D.hp_flow_temp_c), D.hp_sg_ready !== void 0 && (xe[D.hour] = D.hp_sg_ready));
  const $ = z[0], O = 740, H = 205, C = 46, le = 42, me = 16, Ke = 32, We = O - C - le, Le = H - me - Ke, d = We / 24, T = (D) => C + (D + 0.5) * d, G = Math.min(-5, ...F.length ? F : [0]) - 1, Q = Math.max(26, V + 2, ...F.length ? F : [24]), fe = (D) => me + Le - (D - G) / Math.max(10, Q - G) * Le, L = (D) => me + Le - Math.max(0, Math.min(6, D)) / 6 * Le, ae = (D, Ee) => D.map((Ft, Wl) => `${Wl === 0 ? "M" : "L"}${T(Wl).toFixed(1)},${Ee(Ft).toFixed(1)}`).join(" "), R = Object.entries(P).map(([D, Ee]) => [Number(D), Ee]).sort((D, Ee) => D[0] - Ee[0]), ee = Object.entries(ze).map(([D, Ee]) => [Number(D), Ee]).sort((D, Ee) => D[0] - Ee[0]);
  return /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Wärmepumpen-KI & Thermik (LSTM-Attention INT8 + 1R1C · Klima EG & OG)" }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
          "Aktives Modell: ",
          /* @__PURE__ */ u.jsx("strong", { children: E.active_model_label || "1R1C Zustandsraummodell" }),
          " · Puffer (",
          de.toFixed(1),
          "–",
          V.toFixed(1),
          " °C) ·",
          " ",
          "Heute: ",
          /* @__PURE__ */ u.jsxs("strong", { children: [
            Number(E.today_elec_kwh ?? 0).toFixed(1),
            " kWh el."
          ] }),
          " (",
          Number(E.today_thermal_kwh ?? 0).toFixed(1),
          " kWh therm., Ø COP ",
          Number(E.avg_cop_today ?? 3.5).toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsx(
          "select",
          {
            className: "ems-select",
            value: ge,
            onChange: (D) => eu(o, "ems_hp_forecast_model", D.target.value),
            title: "Wärmepumpen KI-Prognosemodell",
            children: ue.map((D) => /* @__PURE__ */ u.jsxs("option", { value: D, children: [
              "Modell: ",
              D
            ] }, D))
          }
        ),
        /* @__PURE__ */ u.jsx(
          "select",
          {
            className: "ems-select",
            value: ne,
            onChange: (D) => eu(o, "ems_hp_season_mode", D.target.value),
            children: ve.map((D) => /* @__PURE__ */ u.jsxs("option", { value: D, children: [
              "WP: ",
              D
            ] }, D))
          }
        ),
        /* @__PURE__ */ u.jsx("button", { className: "ems-btn", disabled: M, onClick: f, children: M ? "Berechnet…" : "↻ WP-Modell aktualisieren" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
      k.map((D) => /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          /* @__PURE__ */ u.jsx("strong", { children: D.name }),
          " · ",
          D.energy_kwh ?? 0,
          " kWh ges."
        ] }),
        /* @__PURE__ */ u.jsxs("strong", { style: { color: Number(D.load_w) > 60 ? "#f43f5e" : "var(--ems-text)" }, children: [
          Math.round(Number(D.load_w || 0)),
          " W · ",
          D.temp_c != null ? `${D.temp_c}°C` : "—",
          " (Außen",
          " ",
          D.outdoor_temp_c != null ? `${D.outdoor_temp_c}°C` : "—",
          " · COP ~",
          D.cop_est ?? "—",
          ")"
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--ems-muted)", marginTop: 2 }, children: (D.units || []).map((Ee) => `${Ee.name}: ${Ee.hvac_mode} (${Ee.current_temp ?? "—"}→${Ee.target_temp ?? "—"}°C)`).join(" · ") })
      ] }, D.id)),
      /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsx("span", { children: "60d Shelly Pro EM 50 & Feld-COP" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          "EG: ",
          Number(((w = ye.eg) == null ? void 0 : w.total_kwh_60d) ?? 0).toFixed(1),
          " kWh (",
          ((re = ye.eg) == null ? void 0 : re.active_hours_60d) ?? 0,
          "h) · OG:",
          " ",
          Number(((He = ye.og) == null ? void 0 : He.total_kwh_60d) ?? 0).toFixed(1),
          " kWh (",
          ((At = ye.og) == null ? void 0 : At.active_hours_60d) ?? 0,
          "h)"
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)", marginTop: 2 }, children: [
          "Abtau-Risiko: ",
          Oe.length,
          "h ·",
          " ",
          X.mean_field_cop ? `Feld-COP ${X.mean_field_cop} vs. Modell ${X.mean_model_cop}` : `Modell-COP Ø ${X.mean_model_cop ?? Number(E.avg_cop_today ?? 3.5).toFixed(2)}`,
          $ != null && $.hp_sg_ready ? ` · SG-Ready ${$.hp_sg_ready} (${$.hp_flow_temp_c ?? 35}°C VL)` : ""
        ] })
      ] }),
      q.available && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "LSTM-Attention Edge-KI (INT8 · ",
          q.size_kb ?? 4.88,
          " KB · ",
          q.compression_ratio ?? 3.97,
          "×)"
        ] }),
        /* @__PURE__ */ u.jsx("strong", { children: W.available ? `MAE: LSTM ${Number(W.lstm_mae_kwh ?? 0).toFixed(3)} vs. 1R1C ${Number(W.physics_mae_kwh ?? 0).toFixed(3)} kWh` : `LSTM ${q.lstm_today_elec_kwh ?? 0} kWh vs. 1R1C ${q.physics_today_elec_kwh ?? 0} kWh` }),
        /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)", marginTop: 2 }, children: [
          q.online_mode || "Edge-Inferenz aktiv",
          " · Latenz ",
          q.inference_ms ?? 1.5,
          " ms"
        ] })
      ] })
    ] }),
    B.length === 24 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 6, fontSize: 11, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 8, background: "rgba(16,185,129,0.18)", display: "inline-block" } }),
          "Komfort-Puffer (",
          de.toFixed(1),
          "–",
          V.toFixed(1),
          " °C)"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2.2, background: "#f43f5e", display: "inline-block" } }),
          "T_Raum EG/OG (MPC)"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, background: "#38bdf8", display: "inline-block" } }),
          "T_Außen (°C)"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ u.jsx("span", { style: { width: 12, height: 2, background: "#f59e0b", display: "inline-block" } }),
          "COP (rechte Achse)"
        ] }),
        Z !== null && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          String(Z).padStart(2, "0"),
          ":00 · Außen ",
          (lt = F[Z]) == null ? void 0 : lt.toFixed(1),
          " °C · COP",
          " ",
          (ft = B[Z]) == null ? void 0 : ft.toFixed(2),
          P[Z] !== void 0 ? ` · EG ${P[Z].toFixed(1)}°C` : "",
          S[Z] ? ` · WP ${S[Z]} W` : "",
          xe[Z] ? ` · SG${xe[Z]} (${((Yt = ie[Z]) == null ? void 0 : Yt.toFixed(1)) ?? "—"}°C VL)` : ""
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${O} ${H}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        /* @__PURE__ */ u.jsx(
          "rect",
          {
            x: C,
            y: fe(V),
            width: We,
            height: Math.max(2, fe(de) - fe(V)),
            fill: "rgba(16,185,129,0.14)"
          }
        ),
        [0, 10, 20, 30].map((D) => {
          if (D < G || D > Q) return null;
          const Ee = fe(D);
          return /* @__PURE__ */ u.jsxs("g", { children: [
            /* @__PURE__ */ u.jsx("line", { x1: C, y1: Ee, x2: O - le, y2: Ee, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ u.jsxs("text", { x: C - 6, y: Ee + 3, textAnchor: "end", fill: "#38bdf8", fontSize: "9.5", opacity: "0.8", children: [
              D,
              "°C"
            ] })
          ] }, D);
        }),
        [2, 4, 6].map((D) => /* @__PURE__ */ u.jsxs("text", { x: O - le + 6, y: L(D) + 3, textAnchor: "start", fill: "#f59e0b", fontSize: "9.5", opacity: "0.85", children: [
          "COP ",
          D
        ] }, D)),
        F.length === 24 && /* @__PURE__ */ u.jsx("path", { d: ae(F, fe), fill: "none", stroke: "#38bdf8", strokeWidth: "1.8", opacity: "0.85" }),
        /* @__PURE__ */ u.jsx("path", { d: ae(B, L), fill: "none", stroke: "#f59e0b", strokeWidth: "2", strokeDasharray: "4 3" }),
        R.length >= 2 && /* @__PURE__ */ u.jsx(
          "path",
          {
            d: R.map(([D, Ee], Ft) => `${Ft === 0 ? "M" : "L"}${T(D).toFixed(1)},${fe(Ee).toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "#f43f5e",
            strokeWidth: "2.3"
          }
        ),
        ee.length >= 2 && /* @__PURE__ */ u.jsx(
          "path",
          {
            d: ee.map(([D, Ee], Ft) => `${Ft === 0 ? "M" : "L"}${T(D).toFixed(1)},${fe(Ee).toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "#fb923c",
            strokeWidth: "1.8",
            strokeDasharray: "3 2"
          }
        ),
        B.map((D, Ee) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            onMouseEnter: () => te(Ee),
            onMouseLeave: () => te(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ u.jsx("rect", { x: C + Ee * d, y: me, width: d, height: Le, fill: "transparent" }),
              Ee % 3 === 0 && /* @__PURE__ */ u.jsxs("text", { x: T(Ee), y: H - 10, textAnchor: "middle", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
                String(Ee).padStart(2, "0"),
                ":00"
              ] })
            ]
          },
          Ee
        ))
      ] })
    ] })
  ] });
};
function Ze(o, z, M = 0) {
  var Z, te;
  const f = parseFloat(((te = (Z = o.states) == null ? void 0 : Z[z]) == null ? void 0 : te.state) ?? "");
  return Number.isFinite(f) ? f : M;
}
function za(o) {
  return o == null || !Number.isFinite(o) ? "—" : Math.abs(o) >= 1e3 ? `${(o / 1e3).toFixed(2)} kW` : `${Math.round(o)} W`;
}
const Vg = ({ hass: o, narrow: z, onToggleMenu: M }) => {
  var an, Fl, ru, Pn, ei, ti, nn, un, li, ai, $t, ut, xt, wl, ni, fu, du, ii, $l, Oa, wa, gl, Cl, Il, Dl, at, ui, si, ci, yl;
  const [f, Z] = Fe.useState("overview"), [te, se] = Fe.useState("total"), [ce, Y] = Fe.useState(null), K = ((an = o.themes) == null ? void 0 : an.darkMode) === !1, E = (Fl = o.states) == null ? void 0 : Fl["sensor.ems_strategy_status"], x = (ru = o.states) == null ? void 0 : ru["sensor.ems_optimizer_plan"], k = (Pn = o.states) == null ? void 0 : Pn["sensor.ems_electricity_price"], ye = (ei = o.states) == null ? void 0 : ei["sensor.ems_mirror_status"], q = (E == null ? void 0 : E.attributes) || {}, W = (x == null ? void 0 : x.attributes) || {}, X = (k == null ? void 0 : k.attributes) || {}, ne = W.current_slot, ve = W.summary || {}, ge = Array.isArray(W.schedule) ? W.schedule : [], ue = Array.isArray(W.pending_commands) ? W.pending_commands : [], de = (ti = o.states) == null ? void 0 : ti["sensor.ems_pv_forecast_today_kwh"], V = (de == null ? void 0 : de.attributes) || {}, B = V.arrays || {}, F = Number(V.active_kwp ?? 3.8), Oe = Ze(o, "sensor.ems_pv_forecast_today_kwh", 0), P = Ze(o, "sensor.ems_pv_forecast_remaining_kwh", 0), ze = Ze(o, "sensor.ems_pv_forecast_tomorrow_kwh", 0), S = Ze(o, "sensor.ems_load_forecast_today_kwh", 0), ie = Ze(o, "sensor.ems_load_forecast_remaining_kwh", 0), xe = ((li = (un = (nn = o.states) == null ? void 0 : nn["sensor.ems_load_forecast_today_kwh"]) == null ? void 0 : un.attributes) == null ? void 0 : li.active_model_label) || "Statisch", $ = Fe.useMemo(() => {
    const A = q.sites || {}, pt = {
      id: "total",
      label: "Gesamtsystem",
      subtitle: "Energiesystem + Goethe",
      pv_w: Ze(o, "sensor.ems_total_pv_power"),
      home_w: Ze(o, "sensor.ems_total_home_power"),
      grid_w: Ze(o, "sensor.ems_total_grid_power"),
      battery_w: Ze(o, "sensor.ems_total_battery_power"),
      soc: Ze(o, "sensor.ems_total_battery_soc"),
      capacity_kwh: Ze(o, "sensor.ems_total_capacity_kwh")
    };
    return {
      total: A.total || pt,
      energiesystem: A.energiesystem || {
        id: "energiesystem",
        label: "Energiesystem",
        subtitle: "Keller · Power Dock",
        pv_w: Ze(o, "sensor.ems_energiesystem_pv_power"),
        home_w: Ze(o, "sensor.ems_energiesystem_home_power"),
        grid_w: Ze(o, "sensor.ems_energiesystem_grid_power"),
        battery_w: Ze(o, "sensor.ems_energiesystem_battery_power"),
        soc: Ze(o, "sensor.ems_energiesystem_battery_soc"),
        capacity_kwh: 15.4
      },
      goethe: A.goethe || {
        id: "goethe",
        label: "Goethe",
        subtitle: "OG · SB2 + Solix + Venus E",
        pv_w: Ze(o, "sensor.ems_goethe_pv_power"),
        home_w: Ze(o, "sensor.ems_goethe_home_power"),
        grid_w: Ze(o, "sensor.ems_goethe_grid_power"),
        battery_w: Ze(o, "sensor.ems_goethe_battery_power"),
        soc: Ze(o, "sensor.ems_goethe_battery_soc"),
        capacity_kwh: 11.5
      }
    };
  }, [q.sites, o]), O = $[te] || $.total, H = Array.isArray(q.devices) ? q.devices : [], C = Array.isArray(q.alerts) ? q.alerts : [], le = Array.isArray(q.action_log) ? [...q.action_log].reverse() : [], me = q.weather, Ke = Ze(o, "sensor.ems_autarky_pct"), We = Ze(o, "sensor.ems_self_consumption_pct"), Le = ($t = (ai = o.states) == null ? void 0 : ai["sensor.ems_co2_intensity"]) == null ? void 0 : $t.state, d = (xt = (ut = o.states) == null ? void 0 : ut["sensor.ems_renewable_share"]) == null ? void 0 : xt.state, T = parseFloat((k == null ? void 0 : k.state) ?? ""), G = (wl = o.states) == null ? void 0 : wl["sensor.ems_grid_state_index"], Q = (G == null ? void 0 : G.attributes) || {}, fe = Ze(o, "sensor.ems_grid_state_index", 50), L = Q.traffic_light || "yellow", ae = Q.label || "Normalbetrieb", R = Ze(o, "sensor.ems_ev_power", 0), ee = (ni = o.states) == null ? void 0 : ni["sensor.ems_ev_status"], it = (ee == null ? void 0 : ee.state) || "standby", be = !!((fu = ee == null ? void 0 : ee.attributes) != null && fu.cable_connected), _e = Ze(o, "sensor.ems_hp_power", 0), b = (du = o.states) == null ? void 0 : du["sensor.ems_hp_status"], w = (ii = o.states) == null ? void 0 : ii["sensor.ems_hp_forecast"], re = (($l = b == null ? void 0 : b.attributes) == null ? void 0 : $l.cop_est) ?? ((Oa = w == null ? void 0 : w.attributes) == null ? void 0 : Oa.current_cop), He = (wa = b == null ? void 0 : b.attributes) == null ? void 0 : wa.eg_temp_in, At = (gl = b == null ? void 0 : b.attributes) == null ? void 0 : gl.og_temp_in, lt = vr(o), ft = Jt(o, "ems_dry_run", !0), Yt = Jt(o, "ems_auto_control", !1), D = Jt(o, "ems_grid_charge_enabled", !0), Ee = Jt(o, "ems_mirror_enabled", !0), Ft = Jt(o, "ems_control_power_dock", !0), Wl = Jt(o, "ems_control_marstek", !0), tu = Jt(o, "ems_control_wallbox", !0), hl = Jt(o, "ems_control_hp_eg", !0), Wn = Jt(o, "ems_control_hp_og", !0), Pa = Jt(o, "ems_para14a_active", !1), Hs = Jt(o, "ems_pv_east_enabled", !0), lu = Jt(o, "ems_pv_south_enabled", !0), Al = Jt(o, "ems_pv_west_enabled", !1), vl = Pi(o, "ems_mode"), en = (vl == null ? void 0 : vl.state) || "Netzdienlich (MPC)", Us = ((Cl = vl == null ? void 0 : vl.attributes) == null ? void 0 : Cl.options) || [
    "Netzdienlich (MPC)",
    "Preisoptimiert",
    "Eigenverbrauch",
    "Spitzenlastkappung",
    "Notstrom-Reserve",
    "Manuell"
  ], tn = tt(o, "ems_price_threshold", 0.22), Tt = tt(o, "ems_min_soc", 15), au = tt(o, "ems_max_grid_charge_soc", 85), Jn = tt(o, "ems_export_limit_w", 0), Fn = tt(o, "ems_pv_east_kwp", 1.8), Ta = tt(o, "ems_pv_south_kwp", 2), nu = tt(o, "ems_pv_west_kwp", 1.8), $n = tt(o, "ems_daily_load_kwh", 14), iu = tt(o, "ems_roundtrip_efficiency", 0.85), uu = tt(o, "ems_battery_wear_cost", 0.03), Jl = tt(o, "ems_power_dock_charge_w", 2400), Et = tt(o, "ems_marstek_charge_w", 1500), sl = tt(o, "ems_grid_friendly_weight", 0.45), ht = tt(o, "ems_ev_target_kwh", 0), ln = tt(o, "ems_ev_departure_hour", 7), su = tt(o, "ems_ev_max_power_w", 7400), cu = tt(o, "ems_para14a_limit_w", 4200), Ea = tt(o, "ems_hp_comfort_min_c", 20.5), Ma = tt(o, "ems_hp_comfort_max_c", 23), Aa = tt(o, "ems_hp_max_power_w", 2600), Ol = async (A, pt, Ne, mu) => {
    Y(A);
    try {
      await o.callService(pt, Ne, mu);
    } finally {
      Y(null);
    }
  }, Rt = async (A, pt, Ne) => {
    Y(A);
    try {
      await Hg(o, pt, Ne);
    } finally {
      Y(null);
    }
  }, dt = async (A) => {
    const pt = A.replace(/^(input_boolean|switch)\./, "");
    Y(A);
    try {
      await Dg(o, pt);
    } finally {
      Y(null);
    }
  }, Ie = (A, pt) => {
    const Ne = A.replace(/^(input_number|number)\./, "");
    return Rg(o, Ne, pt);
  }, In = (ye == null ? void 0 : ye.state) || "loading", ou = ((Il = ye == null ? void 0 : ye.attributes) == null ? void 0 : Il.mirrored_entities) ?? 0;
  return /* @__PURE__ */ u.jsxs("div", { className: `ems-root ${K ? "light" : ""}`, children: [
    /* @__PURE__ */ u.jsxs("header", { className: "ems-header", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ems-header-left", children: [
        z && /* @__PURE__ */ u.jsx("button", { className: "ems-menu-btn", onClick: M, "aria-label": "Menü umschalten", children: "☰" }),
        /* @__PURE__ */ u.jsxs("h1", { className: "ems-title", children: [
          /* @__PURE__ */ u.jsx("span", { children: "⚡ EMS" }),
          /* @__PURE__ */ u.jsx("span", { className: `ems-badge ${ft ? "amber" : "rose"}`, children: ft ? "DRY-RUN" : "LIVE-STEUERUNG" }),
          lt ? /* @__PURE__ */ u.jsx("span", { className: "ems-badge emerald", children: "KI-EMS Lokal" }) : /* @__PURE__ */ u.jsxs("span", { className: `ems-badge ${In === "online" ? "emerald" : "muted"}`, children: [
            "Mirror: ",
            In === "online" ? `${ou} Entitäten` : In
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("nav", { className: "ems-tabs", "aria-label": "EMS Bereiche", children: [
        ["overview", "Übersicht"],
        ["strategy", "Optimierer & Steuerung"],
        ["devices", `Geräte (${H.length})`],
        ["history", "Verlauf"]
      ].map(([A, pt]) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: `ems-tab ${f === A ? "active" : ""}`,
          onClick: () => Z(A),
          children: pt
        },
        A
      )) })
    ] }),
    /* @__PURE__ */ u.jsxs("main", { className: "ems-main", children: [
      f === "overview" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("div", { className: "ems-site-bar", children: [
          /* @__PURE__ */ u.jsx("div", { className: "ems-segmented", children: ["total", "energiesystem", "goethe"].map((A) => /* @__PURE__ */ u.jsx(
            "button",
            {
              className: `ems-seg-btn ${te === A ? "active" : ""}`,
              onClick: () => se(A),
              children: $[A].label
            },
            A
          )) }),
          /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
            me && /* @__PURE__ */ u.jsxs("span", { className: "ems-badge muted", children: [
              "Wetter: ",
              me.condition,
              me.temperature !== void 0 ? ` · ${me.temperature} °C` : ""
            ] }),
            !lt && /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "ems-btn",
                disabled: ce === "sync",
                onClick: () => Ol("sync", "pyscript", "ems_sync_mirror"),
                children: ce === "sync" ? "Sync…" : "↻ Prod-Sync"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "ems-btn primary",
                disabled: ce === "recalc",
                onClick: async () => {
                  await Rt("recalc", "recalculate"), lt || await Rt("recalc_plan", "recalculate_plan");
                },
                children: ce === "recalc" || ce === "recalc_plan" ? "Berechnet…" : "Neu berechnen"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi-grid", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Autarkiegrad" }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
              Ke.toFixed(0),
              " %"
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              "Eigenverbrauch: ",
              We.toFixed(0),
              " %"
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-label", children: [
              "PV-Prognose (",
              F.toFixed(1),
              " kWp aktiv)"
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", style: { color: "#f59e0b" }, children: [
              P.toFixed(1),
              " kWh"
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              "Heute ",
              Oe.toFixed(1),
              " · Morgen ",
              ze.toFixed(1),
              " kWh",
              B.east && B.south ? ` (Ost ${Number(B.east.today_kwh ?? 0).toFixed(1)} · Süd90° ${Number(B.south.today_kwh ?? 0).toFixed(1)}${Al && B.west ? ` · West ${Number(B.west.today_kwh ?? 0).toFixed(1)}` : ""})` : ""
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "KI-Lastprognose" }),
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-value", style: { color: "#818cf8" }, children: S > 0 ? `${S.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              "Rest ",
              ie.toFixed(1),
              " kWh · ",
              xe
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Strompreis (Nordpool)" }),
            /* @__PURE__ */ u.jsx(
              "span",
              {
                className: "ems-kpi-value",
                style: { color: X.low_price ? "#10b981" : "var(--ems-text)" },
                children: Number.isFinite(T) ? `${T.toFixed(3)} €` : "—"
              }
            ),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              "Ø ",
              X.avg ? `${Number(X.avg).toFixed(3)} €` : "—",
              " · Schwelle",
              " ",
              tn.toFixed(2),
              " €"
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Speicher Gesamt" }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-value", children: [
              $.total.soc.toFixed(0),
              " %"
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              ($.total.soc / 100 * $.total.capacity_kwh).toFixed(1),
              " /",
              " ",
              $.total.capacity_kwh.toFixed(1),
              " kWh"
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Netzzustand & Ampel" }),
            /* @__PURE__ */ u.jsxs(
              "span",
              {
                className: "ems-kpi-value",
                style: {
                  color: L === "green" ? "#10b981" : L === "red" ? "#ef4444" : "#f59e0b"
                },
                children: [
                  L === "green" ? "● Grün" : L === "red" ? "● Rot" : "● Gelb",
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { style: { fontSize: 13, fontWeight: 600 }, children: [
                    "(",
                    Math.round(fe),
                    "/100)"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              ae,
              " · ",
              Le ? `${Math.round(Number(Le))} g CO₂` : "—",
              " · EE ",
              d ? `${Number(d).toFixed(0)}%` : "—"
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Wallbox (V1 EV Charger)" }),
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-value", style: { color: R > 50 ? "#38bdf8" : "var(--ems-text)" }, children: za(R) }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              be ? "Kabel verbunden" : "Kein Kabel",
              " · ",
              it,
              ht > 0 ? ` · Ziel ${ht} kWh bis ${String(Math.round(ln)).padStart(2, "0")}:00` : ""
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-label", children: "Wärmepumpen (Klima EG/OG)" }),
            /* @__PURE__ */ u.jsx("span", { className: "ems-kpi-value", style: { color: _e > 60 ? "#f43f5e" : "var(--ems-text)" }, children: za(_e) }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-kpi-sub", children: [
              "EG ",
              He != null ? `${He}°C` : "—",
              " · OG ",
              At != null ? `${At}°C` : "—",
              " · COP",
              " ",
              re != null ? Number(re).toFixed(1) : "—"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "ems-grid-main", children: [
          /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsxs("h2", { className: "ems-card-title", children: [
                  O.label,
                  " — Live Energiefluss"
                ] }),
                /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
                  O.subtitle,
                  q.upstream_dedup_active ? " · Smart-Meter-Deduplizierung aktiv" : ""
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("span", { className: "ems-badge indigo", children: en })
            ] }),
            /* @__PURE__ */ u.jsx(wg, { site: O })
          ] }),
          /* @__PURE__ */ u.jsxs("section", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
            /* @__PURE__ */ u.jsxs("div", { className: "ems-card", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Multi-Objective MPC (Speicher & Wallbox)" }),
                  /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
                    ve.solver || "HiGHS LP",
                    " · Kosten + Netzzustand + CO₂ + § 14a EnWG"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx("span", { className: "ems-badge emerald", children: (x == null ? void 0 : x.state) || (E == null ? void 0 : E.state) || "init" })
              ] }),
              /* @__PURE__ */ u.jsx("p", { style: { margin: "0 0 12px", fontSize: 13, color: "var(--ems-muted)", lineHeight: 1.5 }, children: (ne == null ? void 0 : ne.reason) || q.reason || "Berechne dynamischen Lade-/Entladeplan…" }),
              /* @__PURE__ */ u.jsxs("div", { className: "ems-metrics-row", style: { marginBottom: 14 }, children: [
                /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "SOLIX Power Dock (Keller)" }),
                  /* @__PURE__ */ u.jsx("strong", { children: ne ? `${ne.power_dock_action} (${ne.power_dock_w > 0 ? "+" : ""}${ne.power_dock_w} W)` : "—" })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "Marstek Venus E 3.0 (OG)" }),
                  /* @__PURE__ */ u.jsx("strong", { children: ne ? `${ne.marstek_action} (${ne.marstek_w > 0 ? "+" : ""}${ne.marstek_w} W)` : "—" })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "Geplante Netzladung" }),
                  /* @__PURE__ */ u.jsxs("strong", { style: { color: "#06b6d4" }, children: [
                    Number(ve.planned_grid_charge_kwh ?? 0).toFixed(2),
                    " kWh"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "Ersparnis (Horizont)" }),
                  /* @__PURE__ */ u.jsxs("strong", { style: { color: "#10b981" }, children: [
                    "+",
                    Number(ve.estimated_savings_eur ?? 0).toFixed(2),
                    " €"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    className: "ems-btn primary",
                    disabled: ce === "apply_plan",
                    onClick: () => Rt("apply_plan", "apply_plan_now"),
                    children: ce === "apply_plan" ? "Wendet an…" : ft ? "Plan anwenden (Dry-Run)" : "Plan LIVE anwenden"
                  }
                ),
                /* @__PURE__ */ u.jsx("button", { className: "ems-btn", onClick: () => Z("strategy"), children: "24h Fahrplan & Parameter →" })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-card", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
                /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "System-Status & Hinweise" }),
                /* @__PURE__ */ u.jsx("span", { className: `ems-badge ${C.length ? "amber" : "emerald"}`, children: C.length ? `${C.length} aktiv` : "Alles OK" })
              ] }),
              C.length === 0 ? /* @__PURE__ */ u.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Keine Störungen, Temperaturwarnungen oder Offline-Speicher erkannt." }) : /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: C.map((A) => /* @__PURE__ */ u.jsx("div", { className: `ems-alert ${A.severity}`, children: /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("strong", { children: A.title }),
                /* @__PURE__ */ u.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 2 }, children: A.message })
              ] }) }, A.id)) })
            ] })
          ] })
        ] })
      ] }),
      f === "strategy" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(
          Bg,
          {
            schedule: ge,
            summary: ve,
            pendingCommands: ue,
            dryRun: ft,
            busy: ce === "apply_plan",
            onApplyPlan: () => Rt("apply_plan", "apply_plan_now"),
            onRefreshPv: () => Rt("refresh_pv", "refresh_pv_forecast")
          }
        ),
        /* @__PURE__ */ u.jsx(
          Gg,
          {
            hass: o,
            busy: ce === "train_load",
            onRetrain: () => Rt("train_load", "train_load_forecast")
          }
        ),
        /* @__PURE__ */ u.jsx(
          Yg,
          {
            hass: o,
            busy: ce === "refresh_pv",
            onRefresh: () => Rt("refresh_pv", "refresh_pv_forecast")
          }
        ),
        /* @__PURE__ */ u.jsx(
          qg,
          {
            hass: o,
            schedule: ge,
            busy: ce === "refresh_hp",
            onRefresh: () => Rt("refresh_hp", "refresh_hp_model")
          }
        ),
        /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Nordpool Strompreis-Prognose (EUR/kWh)" }),
              /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: "Grün = unter Ladeschwelle / günstigste Stunden · Rot = Hochpreis-Stunden · Weiß umrandet = aktuelle Stunde" })
            ] }),
            Number.isFinite(T) && /* @__PURE__ */ u.jsxs("span", { className: `ems-badge ${X.low_price ? "emerald" : "indigo"}`, children: [
              "Aktuell: ",
              T.toFixed(3),
              " €/kWh"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx(
            Cg,
            {
              hourlyToday: X.hourly_today || [],
              hourlyTomorrow: X.hourly_tomorrow || [],
              threshold: tn,
              currentHour: X.current_hour ?? (/* @__PURE__ */ new Date()).getHours(),
              cheapestHours: X.cheapest_hours || [],
              peakHours: X.peak_hours || []
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "EMS-Steuerungszentrale & Optimierer-Parameter" }),
              /* @__PURE__ */ u.jsx("div", { className: "ems-card-sub", children: "Änderungen aktualisieren direkt die HA-Helfer und berechnen den Fahrplan in Echtzeit neu" })
            ] }),
            /* @__PURE__ */ u.jsx(
              "select",
              {
                className: "ems-select",
                value: en,
                onChange: (A) => eu(o, "ems_mode", A.target.value),
                children: Us.map((A) => /* @__PURE__ */ u.jsxs("option", { value: A, children: [
                  "Modus: ",
                  A
                ] }, A))
              }
            )
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "ems-controls-grid", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Dry-Run Schutz (Dev)" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Protokolliert Schaltbefehle ohne Hardware zu steuern" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${ft ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_dry_run"),
                  "aria-label": "Dry-Run umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Automatische Regelung" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Sendet Befehle automatisch bei Strategie-Wechsel" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Yt ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_auto_control"),
                  "aria-label": "Automatik umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Power Dock dynamisch steuern" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Keller-Speicher (SOLIX Power Dock, ~15.4 kWh)" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Ft ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_control_power_dock"),
                  "aria-label": "Power Dock Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Marstek Venus E dynamisch steuern" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "OG-Speicher (Marstek Venus E 3.0, 5.12 kWh)" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Wl ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_control_marstek"),
                  "aria-label": "Marstek Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wallbox (V1 EV Charger) steuern" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Flexibles Lastmanagement (6–16 A · PV-Überschuss & Niedrigpreis)" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${tu ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_control_wallbox"),
                  "aria-label": "Wallbox Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wärmepumpe Klima EG steuern (Midea)" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Wohnzimmer & Schlafzimmer (Thermisches Puffern & COP-Shift)" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${hl ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_control_hp_eg"),
                  "aria-label": "Klima EG Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wärmepumpe Klima OG steuern (Midea)" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Atelier & Musikzimmer (Thermisches Puffern & COP-Shift)" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Wn ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_control_hp_og"),
                  "aria-label": "Klima OG Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsxs("div", { style: { fontWeight: 600, fontSize: 13 }, children: [
                  "§ 14a EnWG Netz-Dimmung",
                  " ",
                  Pa && /* @__PURE__ */ u.jsx("span", { className: "ems-badge rose", style: { marginLeft: 4 }, children: "AKTIV" })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: [
                  "Begrenzt steuerbare Netzlast (Wallbox + Speicher) auf ",
                  Math.round(cu),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Pa ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_para14a_active"),
                  "aria-label": "§ 14a EnWG Dimmung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Netzladung bei Niedrigpreis" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Speicher günstig laden unterhalb Break-Even / Schwelle" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${D ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_grid_charge_enabled"),
                  "aria-label": "Netzladung umschalten"
                }
              )
            ] }),
            !lt && /* @__PURE__ */ u.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Prod Live-Mirror (Read-Only)" }),
                /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Spiegelt alle 15s Sensoren vom Pilotstandort" })
              ] }),
              /* @__PURE__ */ u.jsx(
                "button",
                {
                  className: `ems-switch ${Ee ? "on" : ""}`,
                  onClick: () => dt("input_boolean.ems_mirror_enabled"),
                  "aria-label": "Prod-Mirror umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Netzladepreis-Schwelle" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  tn.toFixed(2),
                  " €/kWh"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0.05,
                  max: 0.6,
                  step: 0.01,
                  value: tn,
                  onChange: (A) => Ie("input_number.ems_price_threshold", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Minimaler Reserve-SoC" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(Tt),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 5,
                  max: 80,
                  step: 5,
                  value: Tt,
                  onChange: (A) => Ie("input_number.ems_min_soc", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Max. SoC für Netzladung" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(au),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 30,
                  max: 100,
                  step: 5,
                  value: au,
                  onChange: (A) => Ie("input_number.ems_max_grid_charge_soc", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "PV Ost" }),
                  " (30° · SB2 / Marstek)"
                ] }),
                /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    Fn.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      className: `ems-switch ${Hs ? "on" : ""}`,
                      onClick: () => dt("input_boolean.ems_pv_east_enabled"),
                      "aria-label": "PV Ost umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: Fn,
                  onChange: (A) => Ie("input_number.ems_pv_east_kwp", parseFloat(A.target.value))
                }
              ),
              /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                "Prognose: Heute ",
                Number(((Dl = B.east) == null ? void 0 : Dl.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((at = B.east) == null ? void 0 : at.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "PV Süd-Fassade" }),
                  " (90° · SB4 / Power Dock)"
                ] }),
                /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    Ta.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      className: `ems-switch ${lu ? "on" : ""}`,
                      onClick: () => dt("input_boolean.ems_pv_south_enabled"),
                      "aria-label": "PV Süd-Fassade umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: Ta,
                  onChange: (A) => Ie("input_number.ems_pv_south_kwp", parseFloat(A.target.value))
                }
              ),
              /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                "Prognose: Heute ",
                Number(((ui = B.south) == null ? void 0 : ui.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((si = B.south) == null ? void 0 : si.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "PV West" }),
                  " (30° · SB4 #2 ·",
                  " ",
                  /* @__PURE__ */ u.jsx("span", { style: { color: Al ? "#10b981" : "#f59e0b" }, children: Al ? "Aktiv" : "Im Bau" }),
                  ")"
                ] }),
                /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    nu.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      className: `ems-switch ${Al ? "on" : ""}`,
                      onClick: () => dt("input_boolean.ems_pv_west_enabled"),
                      "aria-label": "PV West umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: nu,
                  onChange: (A) => Ie("input_number.ems_pv_west_kwp", parseFloat(A.target.value))
                }
              ),
              /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                Al ? "Prognose" : "Potenzial (inaktiv)",
                ": Heute",
                " ",
                Number(((ci = B.west) == null ? void 0 : ci.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((yl = B.west) == null ? void 0 : yl.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Erwarteter Tagesverbrauch" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  $n.toFixed(1),
                  " kWh/Tag"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 3,
                  max: 50,
                  step: 0.5,
                  value: $n,
                  onChange: (A) => Ie("input_number.ems_daily_load_kwh", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Power Dock Ladeleistung (Netz)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(Jl),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 400,
                  max: 4800,
                  step: 200,
                  value: Jl,
                  onChange: (A) => Ie("input_number.ems_power_dock_charge_w", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Marstek Venus E Ladeleistung (Netz)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(Et),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 300,
                  max: 2500,
                  step: 100,
                  value: Et,
                  onChange: (A) => Ie("input_number.ems_marstek_charge_w", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Round-Trip Wirkungsgrad" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(iu * 100),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0.65,
                  max: 0.96,
                  step: 0.01,
                  value: iu,
                  onChange: (A) => Ie("input_number.ems_roundtrip_efficiency", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Batterieverschleiß-Marge" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  uu.toFixed(2),
                  " €/kWh"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 0.15,
                  step: 0.01,
                  value: uu,
                  onChange: (A) => Ie("input_number.ems_battery_wear_cost", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Netzdienlichkeits-Gewicht (MPC: Kosten ↔ Netz/CO₂)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(sl * 100),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 1,
                  step: 0.05,
                  value: sl,
                  onChange: (A) => Ie("input_number.ems_grid_friendly_weight", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  "Wallbox Ziel-Lademenge (bis ",
                  String(Math.round(ln)).padStart(2, "0"),
                  ":00 Uhr)"
                ] }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  ht.toFixed(0),
                  " kWh"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 80,
                  step: 1,
                  value: ht,
                  onChange: (A) => Ie("input_number.ems_ev_target_kwh", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Wallbox Abfahrtszeit (Deadline)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  String(Math.round(ln)).padStart(2, "0"),
                  ":00 Uhr"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 23,
                  step: 1,
                  value: ln,
                  onChange: (A) => Ie("input_number.ems_ev_departure_hour", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Wallbox Max. Ladeleistung / § 14a Limit" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  (su / 1e3).toFixed(1),
                  " kW (14a: ",
                  (cu / 1e3).toFixed(1),
                  " kW)"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 1400,
                  max: 11e3,
                  step: 200,
                  value: su,
                  onChange: (A) => Ie("input_number.ems_ev_max_power_w", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "WP Komfort-Minimum (Raumtemperatur)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Ea.toFixed(1),
                  " °C"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 17,
                  max: 24,
                  step: 0.5,
                  value: Ea,
                  onChange: (A) => Ie("input_number.ems_hp_comfort_min_c", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "WP Komfort-Maximum (Thermischer Puffer)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Ma.toFixed(1),
                  " °C"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 20,
                  max: 28,
                  step: 0.5,
                  value: Ma,
                  onChange: (A) => Ie("input_number.ems_hp_comfort_max_c", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "WP Max. elektrische Leistung (EG + OG)" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  (Aa / 1e3).toFixed(1),
                  " kW"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 600,
                  max: 4500,
                  step: 100,
                  value: Aa,
                  onChange: (A) => Ie("input_number.ems_hp_max_power_w", parseFloat(A.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Einspeiselimit" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(Jn),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 5e3,
                  step: 100,
                  value: Jn,
                  onChange: (A) => Ie("input_number.ems_export_limit_w", parseFloat(A.target.value))
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsx("h2", { className: "ems-card-title", children: "Steuerungs- & Dry-Run-Protokoll" }),
              /* @__PURE__ */ u.jsxs("div", { className: "ems-card-sub", children: [
                "Alle über ",
                lt ? "ki_ems.execute_control" : "pyscript.ems_execute_control",
                " ausgelösten Aktionen"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "ems-btn",
                disabled: ce === "apply_plan",
                onClick: () => Rt("apply_plan", "apply_plan_now"),
                children: "Aktuellen Plan testen"
              }
            )
          ] }),
          le.length === 0 ? /* @__PURE__ */ u.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Noch keine Steuerbefehle ausgelöst. Klicke auf „Plan jetzt anwenden (Dry-Run)“, um die Befehle für Power Dock & Marstek zu simulieren." }) : /* @__PURE__ */ u.jsx("div", { className: "ems-log-list", children: le.map((A, pt) => /* @__PURE__ */ u.jsxs("div", { className: "ems-log-item", children: [
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                "[",
                A.time,
                "] ",
                A.domain,
                ".",
                A.service
              ] }),
              " ",
              "→ ",
              /* @__PURE__ */ u.jsx("code", { children: A.entity_id }),
              A.payload && Object.keys(A.payload).length > 0 && /* @__PURE__ */ u.jsx("span", { style: { marginLeft: 6, color: "#10b981", fontFamily: "monospace" }, children: JSON.stringify(A.payload) }),
              /* @__PURE__ */ u.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 2 }, children: A.reason })
            ] }),
            /* @__PURE__ */ u.jsx("span", { className: `ems-badge ${A.dry_run ? "amber" : A.executed ? "emerald" : "rose"}`, children: A.status })
          ] }, `${A.time}-${pt}`)) })
        ] })
      ] }),
      f === "devices" && /* @__PURE__ */ u.jsx(u.Fragment, { children: ["energiesystem", "goethe"].map((A) => {
        const pt = H.filter((Ne) => Ne.system_id === A);
        return /* @__PURE__ */ u.jsxs("section", { children: [
          /* @__PURE__ */ u.jsxs("div", { className: "ems-card-header", style: { marginBottom: 10 }, children: [
            /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsxs("h2", { className: "ems-card-title", style: { fontSize: 16 }, children: [
              $[A].label,
              " — ",
              $[A].subtitle
            ] }) }),
            /* @__PURE__ */ u.jsxs("span", { className: "ems-badge emerald", children: [
              "SoC ",
              $[A].soc.toFixed(0),
              "% · PV ",
              za($[A].pv_w),
              " · Netz ",
              za($[A].grid_w)
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "ems-devices-grid", children: pt.map((Ne) => /* @__PURE__ */ u.jsxs("div", { className: "ems-device-card", children: [
            /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }, children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 700, fontSize: 14 }, children: Ne.name }),
                /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                  Ne.model || Ne.category,
                  Ne.operating_mode ? ` · Modus: ${Ne.operating_mode}` : ""
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("span", { className: `ems-badge ${Ne.online ? "emerald" : "rose"}`, children: Ne.online ? "Online" : "Offline" })
            ] }),
            Ne.soc !== null && Ne.soc !== void 0 && /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }, children: [
                /* @__PURE__ */ u.jsx("span", { children: "Ladestand" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Math.round(Ne.soc),
                  " %",
                  Ne.capacity_kwh ? ` (${Ne.capacity_kwh.toFixed(1)} kWh)` : ""
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("div", { className: "ems-soc-track", children: /* @__PURE__ */ u.jsx("div", { className: "ems-soc-fill", style: { width: `${Math.max(0, Math.min(100, Ne.soc))}%` } }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "ems-metrics-row", children: [
              Ne.pv_w !== null && Ne.pv_w !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Solar PV" }),
                /* @__PURE__ */ u.jsx("strong", { style: { color: "#f59e0b" }, children: za(Ne.pv_w) })
              ] }),
              Ne.battery_w !== null && Ne.battery_w !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  "Akku (",
                  Ne.battery_w >= 0 ? "Laden" : "Entladen",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx("strong", { style: { color: "#10b981" }, children: za(Ne.battery_w) })
              ] }),
              Ne.grid_w !== null && Ne.grid_w !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Netzleistung" }),
                /* @__PURE__ */ u.jsx("strong", { children: za(Ne.grid_w) })
              ] }),
              Ne.output_w !== null && Ne.output_w !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Abgabe" }),
                /* @__PURE__ */ u.jsx("strong", { children: za(Ne.output_w) })
              ] }),
              Ne.temp_c !== null && Ne.temp_c !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Temperatur" }),
                /* @__PURE__ */ u.jsxs("strong", { children: [
                  Ne.temp_c.toFixed(1),
                  " °C"
                ] })
              ] })
            ] })
          ] }, Ne.id)) })
        ] }, A);
      }) }),
      f === "history" && /* @__PURE__ */ u.jsx(kg, { hass: o })
    ] })
  ] });
}, Lg = ':host{display:block;min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Inter,sans-serif;color:var(--ems-text);background:var(--ems-bg)}.ems-root{--ems-bg: var(--primary-background-color, #0f1419);--ems-surface: var(--card-background-color, #171e26);--ems-surface-2: rgba(148, 163, 184, .08);--ems-border: var(--divider-color, rgba(148, 163, 184, .16));--ems-text: var(--primary-text-color, #f1f5f9);--ems-muted: var(--secondary-text-color, #94a3b8);--ems-accent: #10b981;--ems-solar: #f59e0b;--ems-battery: #10b981;--ems-grid-in: #ef4444;--ems-grid-out: #06b6d4;--ems-home: #6366f1;--ems-warn: #f59e0b;--ems-danger: #ef4444;min-height:100vh;background:var(--ems-bg);color:var(--ems-text);box-sizing:border-box}.ems-root.light{--ems-bg: var(--primary-background-color, #f4f6f9);--ems-surface: var(--card-background-color, #ffffff);--ems-surface-2: rgba(15, 23, 42, .04);--ems-border: var(--divider-color, rgba(15, 23, 42, .1));--ems-text: var(--primary-text-color, #0f172a);--ems-muted: var(--secondary-text-color, #64748b)}*{box-sizing:border-box}.ems-header{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:var(--ems-surface);border-bottom:1px solid var(--ems-border);flex-wrap:wrap}.ems-header-left{display:flex;align-items:center;gap:12px}.ems-menu-btn{background:transparent;border:1px solid var(--ems-border);color:var(--ems-text);border-radius:8px;width:36px;height:36px;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center}.ems-title{margin:0;font-size:19px;font-weight:700;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}.ems-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.02em;border:1px solid transparent}.ems-badge.emerald{background:#10b98124;color:#10b981;border-color:#10b9814d}.ems-badge.amber{background:#f59e0b24;color:#f59e0b;border-color:#f59e0b52}.ems-badge.rose{background:#ef444424;color:#ef4444;border-color:#ef444452}.ems-badge.indigo{background:#6366f124;color:#818cf8;border-color:#6366f14d}.ems-badge.muted{background:var(--ems-surface-2);color:var(--ems-muted);border-color:var(--ems-border)}.ems-tabs{display:flex;gap:6px;background:var(--ems-surface-2);padding:4px;border-radius:10px}.ems-tab{border:none;background:transparent;color:var(--ems-muted);padding:7px 14px;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s ease}.ems-tab:hover{color:var(--ems-text)}.ems-tab.active{background:var(--ems-surface);color:var(--ems-text);box-shadow:0 1px 4px #00000026}.ems-main{max-width:1360px;margin:0 auto;padding:20px;display:flex;flex-direction:column;gap:18px}.ems-site-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.ems-segmented{display:inline-flex;background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:10px;padding:3px;gap:3px}.ems-seg-btn{border:none;background:transparent;color:var(--ems-muted);padding:7px 14px;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer}.ems-seg-btn.active{background:#10b98129;color:#10b981}.ems-grid-main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:18px}@media(max-width:960px){.ems-grid-main{grid-template-columns:1fr}}.ems-card{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:16px;padding:18px}.ems-card-header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}.ems-card-title{margin:0;font-size:15px;font-weight:700}.ems-card-sub{font-size:12px;color:var(--ems-muted)}.ems-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.ems-kpi{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}.ems-kpi-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--ems-muted)}.ems-kpi-value{font-size:22px;font-weight:700;letter-spacing:-.02em}.ems-kpi-sub{font-size:12px;color:var(--ems-muted)}.ems-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid var(--ems-border);background:var(--ems-surface-2);color:var(--ems-text);transition:all .15s ease}.ems-btn:hover{border-color:#10b98180}.ems-btn.primary{background:#10b981;color:#06281e;border-color:#10b981}.ems-btn.primary:hover{filter:brightness(1.06)}.ems-devices-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}.ems-device-card{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px}.ems-soc-track{height:8px;border-radius:999px;background:var(--ems-surface-2);overflow:hidden}.ems-soc-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#10b981,#34d399);transition:width .35s ease}.ems-metrics-row{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;font-size:12px}.ems-metric-pill{background:var(--ems-surface-2);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:2px}.ems-metric-pill span:first-child{color:var(--ems-muted);font-size:11px}.ems-metric-pill strong{font-size:14px}.ems-controls-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}.ems-control-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:var(--ems-surface-2);border-radius:12px}.ems-switch{position:relative;width:44px;height:24px;border-radius:999px;border:none;cursor:pointer;background:#94a3b859;transition:background .15s ease;flex-shrink:0}.ems-switch.on{background:#10b981}.ems-switch:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s ease}.ems-switch.on:after{transform:translate(20px)}.ems-slider-box{padding:12px 14px;background:var(--ems-surface-2);border-radius:12px;display:flex;flex-direction:column;gap:8px}.ems-slider-box input[type=range]{width:100%;accent-color:#10b981}.ems-select{background:var(--ems-surface);color:var(--ems-text);border:1px solid var(--ems-border);border-radius:8px;padding:7px 10px;font-size:13px;font-weight:600}.ems-alert{display:flex;align-items:flex-start;gap:10px;padding:11px 14px;border-radius:12px;border:1px solid var(--ems-border);background:var(--ems-surface-2);font-size:13px}.ems-alert.warning{border-color:#f59e0b61;background:#f59e0b17}.ems-alert.critical{border-color:#ef444473;background:#ef44441a}.ems-log-list{display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto}.ems-log-item{padding:9px 12px;border-radius:9px;background:var(--ems-surface-2);font-size:12px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}@keyframes emsFlowDash{to{stroke-dashoffset:-24}}.flow-anim{stroke-dasharray:6 6;animation:emsFlowDash .9s linear infinite}.flow-anim-rev{stroke-dasharray:6 6;animation:emsFlowDash .9s linear infinite reverse}.ems-table-wrap{width:100%;overflow-x:auto}.ems-table{width:100%;border-collapse:collapse;font-size:12.5px}.ems-table th{text-align:left;padding:9px 10px;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--ems-muted);border-bottom:1px solid var(--ems-border);white-space:nowrap}.ems-table td{padding:9px 10px;border-bottom:1px solid var(--ems-border);white-space:nowrap}.ems-table tr.now-row{background:#10b98114}.ems-history-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.ems-date-nav{display:inline-flex;align-items:center;gap:6px}.ems-date-input{background:var(--ems-surface-2);color:var(--ems-text);border:1px solid var(--ems-border);border-radius:9px;padding:7px 10px;font-size:13px;font-weight:600;font-family:inherit;color-scheme:dark}.ems-root.light .ems-date-input{color-scheme:light}';
class Xg extends HTMLElement {
  constructor() {
    super();
    Zn(this, "_hass");
    Zn(this, "_narrow", !1);
    Zn(this, "_root");
    Zn(this, "_mountEl");
    Zn(this, "_handleToggleMenu", () => {
      this.dispatchEvent(
        new CustomEvent("hass-toggle-menu", {
          bubbles: !0,
          composed: !0
        })
      );
    });
    const M = this.attachShadow({ mode: "open" }), f = document.createElement("style");
    f.textContent = Lg, M.appendChild(f);
    const Z = document.createElement("div");
    M.appendChild(Z), this._mountEl = Z;
  }
  connectedCallback() {
    this._mountEl && !this._root && (this._root = Og.createRoot(this._mountEl)), this._render();
  }
  disconnectedCallback() {
    this._root && (this._root.unmount(), this._root = void 0);
  }
  set hass(M) {
    this._hass = M, this._render();
  }
  set narrow(M) {
    this._narrow = !!M, this._render();
  }
  _render() {
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ u.jsx(jg.StrictMode, { children: /* @__PURE__ */ u.jsx(
        Vg,
        {
          hass: this._hass,
          narrow: this._narrow,
          onToggleMenu: this._handleToggleMenu
        }
      ) })
    );
  }
}
customElements.get("ems-panel") || customElements.define("ems-panel", Xg);
