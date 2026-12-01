var yg = Object.defineProperty;
var xg = (r, z, E) => z in r ? yg(r, z, { enumerable: !0, configurable: !0, writable: !0, value: E }) : r[z] = E;
var Qn = (r, z, E) => xg(r, typeof z != "symbol" ? z + "" : z, E);
function pg(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var so = { exports: {} }, $u = {};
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
function bg() {
  if (Sh) return $u;
  Sh = 1;
  var r = Symbol.for("react.transitional.element"), z = Symbol.for("react.fragment");
  function E(f, J, ee) {
    var ce = null;
    if (ee !== void 0 && (ce = "" + ee), J.key !== void 0 && (ce = "" + J.key), "key" in J) {
      ee = {};
      for (var re in J)
        re !== "key" && (ee[re] = J[re]);
    } else ee = J;
    return J = ee.ref, {
      $$typeof: r,
      type: f,
      key: ce,
      ref: J !== void 0 ? J : null,
      props: ee
    };
  }
  return $u.Fragment = z, $u.jsx = E, $u.jsxs = E, $u;
}
var jh;
function _g() {
  return jh || (jh = 1, so.exports = bg()), so.exports;
}
var i = _g(), co = { exports: {} }, be = {};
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
  if (Nh) return be;
  Nh = 1;
  var r = Symbol.for("react.transitional.element"), z = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), re = Symbol.for("react.forward_ref"), q = Symbol.for("react.suspense"), Y = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), H = Symbol.for("react.view_transition"), _e = Symbol.iterator;
  function $(d) {
    return d === null || typeof d != "object" ? null : (d = _e && d[_e] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var Q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, V = Object.assign, te = {};
  function fe(d, T, G) {
    this.props = d, this.context = T, this.refs = te, this.updater = G || Q;
  }
  fe.prototype.isReactComponent = {}, fe.prototype.setState = function(d, T) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, T, "setState");
  }, fe.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = fe.prototype;
  function ue(d, T, G) {
    this.props = d, this.context = T, this.refs = te, this.updater = G || Q;
  }
  var me = ue.prototype = new ge();
  me.constructor = ue, V(me, fe.prototype), me.isPureReactComponent = !0;
  var Z = Array.isArray;
  function B() {
  }
  var le = { H: null, A: null, T: null, S: null }, Ne = Object.prototype.hasOwnProperty;
  function ae(d, T, G) {
    var X = G.ref;
    return {
      $$typeof: r,
      type: d,
      key: T,
      ref: X !== void 0 ? X : null,
      props: G
    };
  }
  function ze(d, T) {
    return ae(d.type, T, d.props);
  }
  function N(d) {
    return typeof d == "object" && d !== null && d.$$typeof === r;
  }
  function se(d) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(G) {
      return T[G];
    });
  }
  var ve = /\/+/g;
  function ne(d, T) {
    return typeof d == "object" && d !== null && d.key != null ? se("" + d.key) : T.toString(36);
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
  function D(d, T, G, X, xe) {
    var L = typeof d;
    (L === "undefined" || L === "boolean") && (d = null);
    var ie = !1;
    if (d === null) ie = !0;
    else
      switch (L) {
        case "bigint":
        case "string":
        case "number":
          ie = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case r:
            case z:
              ie = !0;
              break;
            case A:
              return ie = d._init, D(
                ie(d._payload),
                T,
                G,
                X,
                xe
              );
          }
      }
    if (ie)
      return xe = xe(d), ie = X === "" ? "." + ne(d, 0) : X, Z(xe) ? (G = "", ie != null && (G = ie.replace(ve, "$&/") + "/"), D(xe, T, G, "", function(k) {
        return k;
      })) : xe != null && (N(xe) && (xe = ze(
        xe,
        G + (xe.key == null || d && d.key === xe.key ? "" : ("" + xe.key).replace(
          ve,
          "$&/"
        ) + "/") + ie
      )), T.push(xe)), 1;
    ie = 0;
    var C = X === "" ? "." : X + ":";
    if (Z(d))
      for (var P = 0; P < d.length; P++)
        X = d[P], L = C + ne(X, P), ie += D(
          X,
          T,
          G,
          L,
          xe
        );
    else if (P = $(d), typeof P == "function")
      for (d = P.call(d), P = 0; !(X = d.next()).done; )
        X = X.value, L = C + ne(X, P++), ie += D(
          X,
          T,
          G,
          L,
          xe
        );
    else if (L === "object") {
      if (typeof d.then == "function")
        return D(
          O(d),
          T,
          G,
          X,
          xe
        );
      throw T = String(d), Error(
        "Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ie;
  }
  function U(d, T, G) {
    if (d == null) return d;
    var X = [], xe = 0;
    return D(d, X, "", "", function(L) {
      return T.call(G, L, xe++);
    }), X;
  }
  function F(d) {
    if (d._status === -1) {
      var T = d._result, G = T();
      G.then(
        function(X) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = X, G.status === void 0 && (G.status = "fulfilled", G.value = X));
        },
        function(X) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = X, G.status === void 0 && (G.status = "rejected", G.reason = X));
        }
      ), d._status === -1 && (d._status = 0, d._result = G);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var ye = typeof reportError == "function" ? reportError : function(d) {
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
  function Ve(d) {
    var T = le.T, G = {};
    G.types = T !== null ? T.types : null, le.T = G;
    try {
      var X = d(), xe = le.S;
      xe !== null && xe(G, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(B, ye);
    } catch (L) {
      ye(L);
    } finally {
      T !== null && G.types !== null && (T.types = G.types), le.T = T;
    }
  }
  function Ze(d) {
    var T = le.T;
    if (T !== null) {
      var G = T.types;
      G === null ? T.types = [d] : G.indexOf(d) === -1 && G.push(d);
    } else Ve(Ze.bind(null, d));
  }
  var Je = {
    map: U,
    forEach: function(d, T, G) {
      U(
        d,
        function() {
          T.apply(this, arguments);
        },
        G
      );
    },
    count: function(d) {
      var T = 0;
      return U(d, function() {
        T++;
      }), T;
    },
    toArray: function(d) {
      return U(d, function(T) {
        return T;
      }) || [];
    },
    only: function(d) {
      if (!N(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return be.Activity = x, be.Children = Je, be.Component = fe, be.Fragment = E, be.Profiler = J, be.PureComponent = ue, be.StrictMode = f, be.Suspense = q, be.ViewTransition = H, be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = le, be.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return le.H.useMemoCache(d);
    }
  }, be.addTransitionType = Ze, be.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, be.cacheSignal = function() {
    return null;
  }, be.cloneElement = function(d, T, G) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var X = V({}, d.props), xe = d.key;
    if (T != null)
      for (L in T.key !== void 0 && (xe = "" + T.key), T)
        !Ne.call(T, L) || L === "key" || L === "__self" || L === "__source" || L === "ref" && T.ref === void 0 || (X[L] = T[L]);
    var L = arguments.length - 2;
    if (L === 1) X.children = G;
    else if (1 < L) {
      for (var ie = Array(L), C = 0; C < L; C++)
        ie[C] = arguments[C + 2];
      X.children = ie;
    }
    return ae(d.type, xe, X);
  }, be.createContext = function(d) {
    return d = {
      $$typeof: ce,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: ee,
      _context: d
    }, d;
  }, be.createElement = function(d, T, G) {
    var X, xe = {}, L = null;
    if (T != null)
      for (X in T.key !== void 0 && (L = "" + T.key), T)
        Ne.call(T, X) && X !== "key" && X !== "__self" && X !== "__source" && (xe[X] = T[X]);
    var ie = arguments.length - 2;
    if (ie === 1) xe.children = G;
    else if (1 < ie) {
      for (var C = Array(ie), P = 0; P < ie; P++)
        C[P] = arguments[P + 2];
      xe.children = C;
    }
    if (d && d.defaultProps)
      for (X in ie = d.defaultProps, ie)
        xe[X] === void 0 && (xe[X] = ie[X]);
    return ae(d, L, xe);
  }, be.createRef = function() {
    return { current: null };
  }, be.forwardRef = function(d) {
    return { $$typeof: re, render: d };
  }, be.isValidElement = N, be.lazy = function(d) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: d },
      _init: F
    };
  }, be.memo = function(d, T) {
    return {
      $$typeof: Y,
      type: d,
      compare: T === void 0 ? null : T
    };
  }, be.startTransition = Ve, be.unstable_useCacheRefresh = function() {
    return le.H.useCacheRefresh();
  }, be.use = function(d) {
    return le.H.use(d);
  }, be.useActionState = function(d, T, G) {
    return le.H.useActionState(d, T, G);
  }, be.useCallback = function(d, T) {
    return le.H.useCallback(d, T);
  }, be.useContext = function(d) {
    return le.H.useContext(d);
  }, be.useDebugValue = function() {
  }, be.useDeferredValue = function(d, T) {
    return le.H.useDeferredValue(d, T);
  }, be.useEffect = function(d, T) {
    return le.H.useEffect(d, T);
  }, be.useEffectEvent = function(d) {
    return le.H.useEffectEvent(d);
  }, be.useId = function() {
    return le.H.useId();
  }, be.useImperativeHandle = function(d, T, G) {
    return le.H.useImperativeHandle(d, T, G);
  }, be.useInsertionEffect = function(d, T) {
    return le.H.useInsertionEffect(d, T);
  }, be.useLayoutEffect = function(d, T) {
    return le.H.useLayoutEffect(d, T);
  }, be.useMemo = function(d, T) {
    return le.H.useMemo(d, T);
  }, be.useOptimistic = function(d, T) {
    return le.H.useOptimistic(d, T);
  }, be.useReducer = function(d, T, G) {
    return le.H.useReducer(d, T, G);
  }, be.useRef = function(d) {
    return le.H.useRef(d);
  }, be.useState = function(d) {
    return le.H.useState(d);
  }, be.useSyncExternalStore = function(d, T, G) {
    return le.H.useSyncExternalStore(
      d,
      T,
      G
    );
  }, be.useTransition = function() {
    return le.H.useTransition();
  }, be.version = "19.3.1", be;
}
var zh;
function ho() {
  return zh || (zh = 1, co.exports = Sg()), co.exports;
}
var We = ho();
const jg = /* @__PURE__ */ pg(We);
var ro = { exports: {} }, Iu = {}, oo = { exports: {} }, fo = {};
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
  return Th || (Th = 1, (function(r) {
    function z(O, D) {
      var U = O.length;
      O.push(D);
      e: for (; 0 < U; ) {
        var F = U - 1 >>> 1, ye = O[F];
        if (0 < J(ye, D))
          O[F] = D, O[U] = ye, U = F;
        else break e;
      }
    }
    function E(O) {
      return O.length === 0 ? null : O[0];
    }
    function f(O) {
      if (O.length === 0) return null;
      var D = O[0], U = O.pop();
      if (U !== D) {
        O[0] = U;
        e: for (var F = 0, ye = O.length, Ve = ye >>> 1; F < Ve; ) {
          var Ze = 2 * (F + 1) - 1, Je = O[Ze], d = Ze + 1, T = O[d];
          if (0 > J(Je, U))
            d < ye && 0 > J(T, Je) ? (O[F] = T, O[d] = U, F = d) : (O[F] = Je, O[Ze] = U, F = Ze);
          else if (d < ye && 0 > J(T, U))
            O[F] = T, O[d] = U, F = d;
          else break e;
        }
      }
      return D;
    }
    function J(O, D) {
      var U = O.sortIndex - D.sortIndex;
      return U !== 0 ? U : O.id - D.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var ee = performance;
      r.unstable_now = function() {
        return ee.now();
      };
    } else {
      var ce = Date, re = ce.now();
      r.unstable_now = function() {
        return ce.now() - re;
      };
    }
    var q = [], Y = [], A = 1, x = null, H = 3, _e = !1, $ = !1, Q = !1, V = !1, te = typeof setTimeout == "function" ? setTimeout : null, fe = typeof clearTimeout == "function" ? clearTimeout : null, ge = typeof setImmediate < "u" ? setImmediate : null;
    function ue(O) {
      for (var D = E(Y); D !== null; ) {
        if (D.callback === null) f(Y);
        else if (D.startTime <= O)
          f(Y), D.sortIndex = D.expirationTime, z(q, D);
        else break;
        D = E(Y);
      }
    }
    function me(O) {
      if (Q = !1, ue(O), !$)
        if (E(q) !== null)
          $ = !0, Z || (Z = !0, N());
        else {
          var D = E(Y);
          D !== null && ne(me, D.startTime - O);
        }
    }
    var Z = !1, B = -1, le = 5, Ne = -1;
    function ae() {
      return V ? !0 : !(r.unstable_now() - Ne < le);
    }
    function ze() {
      if (V = !1, Z) {
        var O = r.unstable_now();
        Ne = O;
        var D = !0;
        try {
          e: {
            $ = !1, Q && (Q = !1, fe(B), B = -1), _e = !0;
            var U = H;
            try {
              t: {
                for (ue(O), x = E(q); x !== null && !(x.expirationTime > O && ae()); ) {
                  var F = x.callback;
                  if (typeof F == "function") {
                    x.callback = null, H = x.priorityLevel;
                    var ye = F(
                      x.expirationTime <= O
                    );
                    if (O = r.unstable_now(), typeof ye == "function") {
                      x.callback = ye, ue(O), D = !0;
                      break t;
                    }
                    x === E(q) && f(q), ue(O);
                  } else f(q);
                  x = E(q);
                }
                if (x !== null) D = !0;
                else {
                  var Ve = E(Y);
                  Ve !== null && ne(
                    me,
                    Ve.startTime - O
                  ), D = !1;
                }
              }
              break e;
            } finally {
              x = null, H = U, _e = !1;
            }
            D = void 0;
          }
        } finally {
          D ? N() : Z = !1;
        }
      }
    }
    var N;
    if (typeof ge == "function")
      N = function() {
        ge(ze);
      };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), ve = se.port2;
      se.port1.onmessage = ze, N = function() {
        ve.postMessage(null);
      };
    } else
      N = function() {
        te(ze, 0);
      };
    function ne(O, D) {
      B = te(function() {
        O(r.unstable_now());
      }, D);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, r.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : le = 0 < O ? Math.floor(1e3 / O) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return H;
    }, r.unstable_next = function(O) {
      switch (H) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = H;
      }
      var U = H;
      H = D;
      try {
        return O();
      } finally {
        H = U;
      }
    }, r.unstable_requestPaint = function() {
      V = !0;
    }, r.unstable_runWithPriority = function(O, D) {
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
      var U = H;
      H = O;
      try {
        return D();
      } finally {
        H = U;
      }
    }, r.unstable_scheduleCallback = function(O, D, U) {
      var F = r.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? F + U : F) : U = F, O) {
        case 1:
          var ye = -1;
          break;
        case 2:
          ye = 250;
          break;
        case 5:
          ye = 1073741823;
          break;
        case 4:
          ye = 1e4;
          break;
        default:
          ye = 5e3;
      }
      return ye = U + ye, O = {
        id: A++,
        callback: D,
        priorityLevel: O,
        startTime: U,
        expirationTime: ye,
        sortIndex: -1
      }, U > F ? (O.sortIndex = U, z(Y, O), E(q) === null && O === E(Y) && (Q ? (fe(B), B = -1) : Q = !0, ne(me, U - F))) : (O.sortIndex = ye, z(q, O), $ || _e || ($ = !0, Z || (Z = !0, N()))), O;
    }, r.unstable_shouldYield = ae, r.unstable_wrapCallback = function(O) {
      var D = H;
      return function() {
        var U = H;
        H = D;
        try {
          return O.apply(this, arguments);
        } finally {
          H = U;
        }
      };
    };
  })(fo)), fo;
}
var Eh;
function zg() {
  return Eh || (Eh = 1, oo.exports = Ng()), oo.exports;
}
var mo = { exports: {} }, St = {};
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
  if (Mh) return St;
  Mh = 1;
  var r = ho();
  function z(A) {
    var x = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var H = 2; H < arguments.length; H++)
        x += "&args[]=" + encodeURIComponent(arguments[H]);
    }
    return "Minified React error #" + A + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var f = {
    d: {
      f: E,
      r: function() {
        throw Error(z(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, J = Symbol.for("react.portal"), ee = Symbol.for("react.recoverable"), ce = Symbol.for("react.optimistic_key");
  function re(A, x, H) {
    var _e = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: J,
      key: _e == null ? null : _e === ce ? ce : "" + _e,
      children: A,
      containerInfo: x,
      implementation: H
    };
  }
  var q = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Y(A, x) {
    if (A === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return St.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, St.browser = function(A) {
    return { $$typeof: ee, _reason: A };
  }, St.createPortal = function(A, x) {
    var H = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(z(299));
    return re(A, x, null, H);
  }, St.flushSync = function(A) {
    var x = q.T, H = f.p;
    try {
      if (q.T = null, f.p = 2, A) return A();
    } finally {
      q.T = x, f.p = H, f.d.f();
    }
  }, St.preconnect = function(A, x) {
    typeof A == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, f.d.C(A, x));
  }, St.prefetchDNS = function(A) {
    typeof A == "string" && f.d.D(A);
  }, St.preinit = function(A, x) {
    if (typeof A == "string" && x && typeof x.as == "string") {
      var H = x.as, _e = Y(H, x.crossOrigin), $ = typeof x.integrity == "string" ? x.integrity : void 0, Q = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      H === "style" ? f.d.S(
        A,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: _e,
          integrity: $,
          fetchPriority: Q
        }
      ) : H === "script" && f.d.X(A, {
        crossOrigin: _e,
        integrity: $,
        fetchPriority: Q,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, St.preinitModule = function(A, x) {
    if (typeof A == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var H = Y(
            x.as,
            x.crossOrigin
          );
          f.d.M(A, {
            crossOrigin: H,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && f.d.M(A);
  }, St.preload = function(A, x) {
    if (typeof A == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var H = x.as, _e = Y(H, x.crossOrigin);
      f.d.L(A, H, {
        crossOrigin: _e,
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
  }, St.preloadModule = function(A, x) {
    if (typeof A == "string")
      if (x) {
        var H = Y(x.as, x.crossOrigin);
        f.d.m(A, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: H,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else f.d.m(A);
  }, St.requestFormReset = function(A) {
    f.d.r(A);
  }, St.unstable_batchedUpdates = function(A, x) {
    return A(x);
  }, St.useFormState = function(A, x, H) {
    return q.H.useFormState(A, x, H);
  }, St.useFormStatus = function() {
    return q.H.useHostTransitionStatus();
  }, St.version = "19.3.1", St;
}
var Ah;
function Eg() {
  if (Ah) return mo.exports;
  Ah = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (z) {
        console.error(z);
      }
  }
  return r(), mo.exports = Tg(), mo.exports;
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
  if (Oh) return Iu;
  Oh = 1;
  var r = zg(), z = ho(), E = Eg();
  function f(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function J(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ee(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function ce(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function re(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function q(e) {
    if (ee(e) !== e)
      throw Error(f(188));
  }
  function Y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = ee(e), t === null) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return q(n), e;
          if (u === a) return q(n), t;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var s = !1, c = n.child; c; ) {
          if (c === l) {
            s = !0, l = n, a = u;
            break;
          }
          if (c === a) {
            s = !0, a = n, l = u;
            break;
          }
          c = c.sibling;
        }
        if (!s) {
          for (c = u.child; c; ) {
            if (c === l) {
              s = !0, l = u, a = n;
              break;
            }
            if (c === a) {
              s = !0, a = u, l = n;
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
  function A(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = A(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function x(e, t, l, a, n, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && x(
        e.child,
        t,
        l,
        a,
        n,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function H(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function _e(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function $(e) {
    var t = [null, null], l = H(e);
    return l === null || Q(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function Q(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && Q(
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
  function V(e) {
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
  var te = null, fe = null;
  function ge(e, t, l) {
    return e === l ? !0 : e === t ? (te = e, !0) : !1;
  }
  function ue(e, t, l) {
    return e === l ? (fe = e, !1) : e === t ? (fe !== null && (te = e), !0) : !1;
  }
  function me(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var u = t; u; u = l(u)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var B = Object.assign, le = Symbol.for("react.element"), Ne = Symbol.for("react.transitional.element"), ae = Symbol.for("react.portal"), ze = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), ve = Symbol.for("react.consumer"), ne = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), U = Symbol.for("react.suspense_list"), F = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), Ve = Symbol.for("react.activity"), Ze = Symbol.for("react.legacy_hidden"), Je = Symbol.for("react.memo_cache_sentinel"), d = Symbol.for("react.view_transition"), T = Symbol.for("react.recoverable"), G = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = G && e[G] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function L(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ze:
        return "Fragment";
      case se:
        return "Profiler";
      case N:
        return "StrictMode";
      case D:
        return "Suspense";
      case U:
        return "SuspenseList";
      case Ve:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ae:
          return "Portal";
        case ne:
          return e.displayName || "Context";
        case ve:
          return (e._context.displayName || "Context") + ".Consumer";
        case O:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case F:
          return t = e.displayName || null, t !== null ? t : L(e.type) || "Memo";
        case ye:
          t = e._payload, e = e._init;
          try {
            return L(e(t));
          } catch {
          }
      }
    return null;
  }
  var ie = Array.isArray, C = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, K = [], pe = -1;
  function _(e) {
    return { current: e };
  }
  function w(e) {
    0 > pe || (e.current = K[pe], K[pe] = null, pe--);
  }
  function de(e, t) {
    pe++, K[pe] = e.current, e.current = t;
  }
  var Ge = _(null), Zt = _(null), ot = _(null), jt = _(null);
  function fl(e, t) {
    switch (de(ot, t), de(Zt, e), de(Ge, null), t.nodeType) {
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
    w(Ge), de(Ge, e);
  }
  function al() {
    w(Ge), w(Zt), w(ot);
  }
  function Zl(e) {
    var t = e.memoizedState;
    t !== null && (Vn._currentValue = t.memoizedState, de(jt, e)), t = Ge.current;
    var l = Cm(t, e.type);
    t !== l && (de(Zt, e), de(Ge, l));
  }
  function $a(e) {
    Zt.current === e && (w(Ge), w(Zt)), jt.current === e && (w(jt), Vn._currentValue = k);
  }
  var Kn, Pu;
  function dl(e) {
    if (Kn === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Kn = t && t[1] || "", Pu = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Kn + e + Pu;
  }
  var Wn = !1;
  function Ia(e, t) {
    if (!e || Wn) return "";
    Wn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var j = function() {
                throw Error();
              };
              if (Object.defineProperty(j.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(j, []);
                } catch (R) {
                  var h = R;
                }
                Reflect.construct(e, [], j);
              } else {
                try {
                  j.call();
                } catch (R) {
                  h = R;
                }
                j = !1;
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
                  }), j = !0, new e();
                } finally {
                  j && (p !== void 0 ? Object.defineProperty(e.prototype, "props", p) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (R) {
                h = R;
              }
              (j = e()) && typeof j.catch == "function" && j.catch(function() {
              });
            }
          } catch (R) {
            if (R && h && typeof R.stack == "string")
              return [R.stack, h.stack];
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
      var u = a.DetermineComponentFrameRoot(), s = u[0], c = u[1];
      if (s && c) {
        var o = s.split(`
`), g = c.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < g.length && !g[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === g.length)
          for (a = o.length - 1, n = g.length - 1; 1 <= a && 0 <= n && o[a] !== g[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== g[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== g[n]) {
                  var b = `
` + o[a].replace(" at new ", " at ");
                  return e.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", e.displayName)), b;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Wn = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? dl(l) : "";
  }
  function Rs(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return dl(e.type);
      case 16:
        return dl("Lazy");
      case 13:
        return e.child !== t && t !== null ? dl("Suspense Fallback") : dl("Suspense");
      case 19:
        return dl("SuspenseList");
      case 0:
      case 15:
        return Ia(e.type, !1);
      case 11:
        return Ia(e.type.render, !1);
      case 1:
        return Ia(e.type, !0);
      case 31:
        return dl("Activity");
      case 30:
        return dl("ViewTransition");
      default:
        return "";
    }
  }
  function ei(e) {
    try {
      var t = "", l = null;
      do
        t += Rs(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var El = Object.prototype.hasOwnProperty, ml = r.unstable_scheduleCallback, Pa = r.unstable_cancelCallback, Us = r.unstable_shouldYield, en = r.unstable_requestPaint, Nt = r.unstable_now, ti = r.unstable_getCurrentPriorityLevel, Jn = r.unstable_ImmediatePriority, Fn = r.unstable_UserBlockingPriority, Na = r.unstable_NormalPriority, li = r.unstable_LowPriority, $n = r.unstable_IdlePriority, ai = r.log, ni = r.unstable_setDisableYieldValue, Kl = null, zt = null;
  function nl(e) {
    if (typeof ai == "function" && ni(e), zt && typeof zt.setStrictMode == "function")
      try {
        zt.setStrictMode(Kl, e);
      } catch {
      }
  }
  var ft = Math.clz32 ? Math.clz32 : ii, tn = Math.log, ui = Math.LN2;
  function ii(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (tn(e) / ui | 0) | 0;
  }
  var za = 256, Ta = 262144, Ea = 4194304;
  function Ml(e) {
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
  function wt(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = Ml(a) : (s &= c, s !== 0 ? n = Ml(s) : l || (l = c & ~e, l !== 0 && (n = Ml(l))))) : (c = a & ~u, c !== 0 ? n = Ml(c) : s !== 0 ? n = Ml(s) : l || (l = a & ~e, l !== 0 && (n = Ml(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function ct(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function $e(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - ft(l), n = 1 << a;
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
  function si() {
    var e = Ea;
    return Ea <<= 1, (Ea & 62914560) === 0 && (Ea = 4194304), e;
  }
  function ln(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Wl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ci(e, t, l, a, n, u) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, o = e.expirationTimes, g = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var b = 31 - ft(l), j = 1 << b;
      c[b] = 0, o[b] = -1;
      var h = g[b];
      if (h !== null)
        for (g[b] = null, b = 0; b < h.length; b++) {
          var p = h[b];
          p !== null && (p.lane &= -536870913);
        }
      l &= ~j;
    }
    a !== 0 && Pn(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~t));
  }
  function Pn(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - ft(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function eu(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - ft(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function tu(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : an(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function an(e) {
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
  function nn(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function lu() {
    var e = P.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : vh(e.type));
  }
  function au(e, t) {
    var l = P.p;
    try {
      return P.p = e, t();
    } finally {
      P.p = l;
    }
  }
  var Kt = Math.random().toString(36).slice(2), at = "__reactFiber$" + Kt, vt = "__reactProps$" + Kt, Al = "__reactContainer$" + Kt, nu = "__reactEvents$" + Kt, ri = "__reactListeners$" + Kt, oi = "__reactHandles$" + Kt, uu = "__reactResources$" + Kt, Jl = "__reactMarker$" + Kt, Ma = "__reactLoad$" + Kt;
  function Aa(e) {
    delete e[at], delete e[vt], delete e[ri], delete e[oi];
  }
  function hl(e) {
    var t;
    if (t = e[at]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Al] || l[at]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Jm(e); e !== null; ) {
            if (l = e[at]) return l;
            e = Jm(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ol(e) {
    if (e = e[at] || e[Al]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Fl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(f(33));
  }
  function wl(e) {
    var t = e[uu];
    return t || (t = e[uu] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function tt(e) {
    e[Jl] = !0;
  }
  function iu(e) {
    e[Ma] = void 0;
  }
  var su = /* @__PURE__ */ new Set(), cu = {};
  function vl(e, t) {
    M(e, t), M(e + "Capture", t);
  }
  function M(e, t) {
    for (cu[e] = t, e = 0; e < t.length; e++)
      su.add(t[e]);
  }
  var gt = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Te = {}, fi = {};
  function Uh(e) {
    return El.call(fi, e) ? !0 : El.call(Te, e) ? !1 : gt.test(e) ? fi[e] = !0 : (Te[e] = !0, !1);
  }
  var De = !1;
  function go() {
    var e = De;
    return De = !1, e;
  }
  function di(e, t, l) {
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
  function mi(e, t, l) {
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
  function Cl(e, t, l, a) {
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
  function kt(e) {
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
  function yo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function kh(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, u.call(this, s);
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
      var t = yo(e) ? "checked" : "value";
      e._valueTracker = kh(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function xo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = yo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Bh = /[\n"\\]/g;
  function Wt(e) {
    return e.replace(
      Bh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Bs(e, t, l, a, n, u, s, c) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + kt(t)) : e.value !== "" + kt(t) && (e.value = "" + kt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Gs(e, kt(e.value)) : Gs(e, kt(t)) : l != null ? Gs(e, kt(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + kt(c) : e.removeAttribute("name");
  }
  function po(e, t, l, a, n, u, s, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        ks(e);
        return;
      }
      l = l != null ? "" + kt(l) : "", t = t != null ? "" + kt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ks(e);
  }
  function Gs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function un(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + kt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function bo(e, t, l) {
    if (t != null && (t = "" + kt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + kt(l) : "";
  }
  function _o(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (ie(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = kt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), ks(e);
  }
  function sn(e, t) {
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
  function So(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Gh.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function jo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(f(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", De = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (So(e, n, a), De = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && So(e, u, t[u]);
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
  function hi(e) {
    return qh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function gl() {
  }
  var qs = null;
  function Vs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var cn = null, rn = null;
  function No(e) {
    var t = Ol(e);
    if (t && (e = t.stateNode)) {
      var l = e[vt] || null;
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
              'input[name="' + Wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[vt] || null;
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
              a = l[t], a.form === e.form && xo(a);
          }
          break e;
        case "textarea":
          bo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && un(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ls = !1;
  function zo(e, t, l) {
    if (Ls) return e(t, l);
    Ls = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ls = !1, (cn !== null || rn !== null) && (hs(), cn && (t = cn, e = rn, rn = cn = null, No(t), e)))
        for (t = 0; t < e.length; t++) No(e[t]);
    }
  }
  function ru(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[vt] || null;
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
  var Dl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Xs = !1;
  if (Dl)
    try {
      var ou = {};
      Object.defineProperty(ou, "passive", {
        get: function() {
          Xs = !0;
        }
      }), window.addEventListener("test", ou, ou), window.removeEventListener("test", ou, ou);
    } catch {
      Xs = !1;
    }
  var $l = null, Qs = null, vi = null;
  function To() {
    if (vi) return vi;
    var e, t = Qs, l = t.length, a, n = "value" in $l ? $l.value : $l.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[u - a]; a++) ;
    return vi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function gi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function yi() {
    return !0;
  }
  function Eo() {
    return !1;
  }
  function Et(e) {
    function t(l, a, n, u, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = s, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? yi : Eo, this.isPropagationStopped = Eo, this;
    }
    return B(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = yi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = yi);
      },
      persist: function() {
      },
      isPersistent: yi
    }), t;
  }
  var Il = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, xi = Et(Il), fu = B({}, Il, { view: 0, detail: 0 }), Vh = Et(fu), Zs, Ks, du, pi = B({}, fu, {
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
      return "movementX" in e ? e.movementX : (e !== du && (du && e.type === "mousemove" ? (Zs = e.screenX - du.screenX, Ks = e.screenY - du.screenY) : Ks = Zs = 0, du = e), Zs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ks;
    }
  }), Mo = Et(pi), Lh = B({}, pi, { dataTransfer: 0 }), Xh = Et(Lh), Qh = B({}, fu, { relatedTarget: 0 }), Ws = Et(Qh), Zh = B({}, Il, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Kh = Et(Zh), Wh = B({}, Il, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Jh = Et(Wh), Fh = B({}, Il, { data: 0 }), Ao = Et(Fh), $h = {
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
  var t0 = B({}, fu, {
    key: function(e) {
      if (e.key) {
        var t = $h[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ih[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? gi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), l0 = Et(t0), a0 = B({}, pi, {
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
  }), Oo = Et(a0), n0 = B({}, Il, { submitter: 0 }), u0 = Et(n0), i0 = B({}, fu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Js
  }), s0 = Et(i0), c0 = B({}, Il, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), r0 = Et(c0), o0 = B({}, pi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f0 = Et(o0), d0 = B({}, Il, {
    newState: 0,
    oldState: 0,
    source: 0
  }), m0 = Et(d0), h0 = [9, 13, 27, 32], Fs = Dl && "CompositionEvent" in window, mu = null;
  Dl && "documentMode" in document && (mu = document.documentMode);
  var v0 = Dl && "TextEvent" in window && !mu, wo = Dl && (!Fs || mu && 8 < mu && 11 >= mu), Co = " ", Do = !1;
  function Ho(e, t) {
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
  function Ro(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var on = !1;
  function g0(e, t) {
    switch (e) {
      case "compositionend":
        return Ro(t);
      case "keypress":
        return t.which !== 32 ? null : (Do = !0, Co);
      case "textInput":
        return e = t.data, e === Co && Do ? null : e;
      default:
        return null;
    }
  }
  function y0(e, t) {
    if (on)
      return e === "compositionend" || !Fs && Ho(e, t) ? (e = To(), vi = Qs = $l = null, on = !1, e) : null;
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
        return wo && t.locale !== "ko" ? null : t.data;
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
  function Uo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!x0[e.type] : t === "textarea";
  }
  function ko(e, t, l, a) {
    cn ? rn ? rn.push(a) : rn = [a] : cn = a, t = bs(t, "onChange"), 0 < t.length && (l = new xi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var hu = null, vu = null;
  function p0(e) {
    zm(e, 0);
  }
  function bi(e) {
    var t = Fl(e);
    if (xo(t)) return e;
  }
  function Bo(e, t) {
    if (e === "change") return t;
  }
  var Go = !1;
  if (Dl) {
    var $s;
    if (Dl) {
      var Is = "oninput" in document;
      if (!Is) {
        var Yo = document.createElement("div");
        Yo.setAttribute("oninput", "return;"), Is = typeof Yo.oninput == "function";
      }
      $s = Is;
    } else $s = !1;
    Go = $s && (!document.documentMode || 9 < document.documentMode);
  }
  function qo() {
    hu && (hu.detachEvent("onpropertychange", Vo), vu = hu = null);
  }
  function Vo(e) {
    if (e.propertyName === "value" && bi(vu)) {
      var t = [];
      ko(
        t,
        vu,
        e,
        Vs(e)
      ), zo(p0, t);
    }
  }
  function b0(e, t, l) {
    e === "focusin" ? (qo(), hu = t, vu = l, hu.attachEvent("onpropertychange", Vo)) : e === "focusout" && qo();
  }
  function _0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bi(vu);
  }
  function S0(e, t) {
    if (e === "click") return bi(t);
  }
  function j0(e, t) {
    if (e === "input" || e === "change")
      return bi(t);
  }
  function N0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Bt = typeof Object.is == "function" ? Object.is : N0;
  function gu(e, t) {
    if (Bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!El.call(t, n) || !Bt(e[n], t[n]))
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
  function Lo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Xo(e, t) {
    var l = Lo(e);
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
      l = Lo(l);
    }
  }
  function Qo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Qo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Zo(e) {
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
  var z0 = Dl && "documentMode" in document && 11 >= document.documentMode, fn = null, tc = null, yu = null, lc = !1;
  function Ko(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    lc || fn == null || fn !== Ps(a) || (a = fn, "selectionStart" in a && ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), yu && gu(yu, a) || (yu = a, a = bs(tc, "onSelect"), 0 < a.length && (t = new xi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = fn)));
  }
  function Oa(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var dn = {
    animationend: Oa("Animation", "AnimationEnd"),
    animationiteration: Oa("Animation", "AnimationIteration"),
    animationstart: Oa("Animation", "AnimationStart"),
    transitionrun: Oa("Transition", "TransitionRun"),
    transitionstart: Oa("Transition", "TransitionStart"),
    transitioncancel: Oa("Transition", "TransitionCancel"),
    transitionend: Oa("Transition", "TransitionEnd")
  }, ac = {}, Wo = {};
  Dl && (Wo = document.createElement("div").style, "AnimationEvent" in window || (delete dn.animationend.animation, delete dn.animationiteration.animation, delete dn.animationstart.animation), "TransitionEvent" in window || delete dn.transitionend.transition);
  function wa(e) {
    if (ac[e]) return ac[e];
    if (!dn[e]) return e;
    var t = dn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Wo)
        return ac[e] = t[l];
    return e;
  }
  var Jo = wa("animationend"), Fo = wa("animationiteration"), $o = wa("animationstart"), T0 = wa("transitionrun"), E0 = wa("transitionstart"), M0 = wa("transitioncancel"), Io = wa("transitionend"), Po = /* @__PURE__ */ new Map(), nc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  nc.push("scrollEnd");
  function ul(e, t) {
    Po.set(e, t), vl(t, [e]);
  }
  var A0 = 0;
  function Hl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = rl.identifierPrefix;
    var l = A0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function ef(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Cn;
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
  function Rl(e, t) {
    return e = ef(e), t = ef(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var _i = typeof reportError == "function" ? reportError : function(e) {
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
  }, Jt = [], mn = 0, uc = 0;
  function Si() {
    for (var e = mn, t = uc = mn = 0; t < e; ) {
      var l = Jt[t];
      Jt[t++] = null;
      var a = Jt[t];
      Jt[t++] = null;
      var n = Jt[t];
      Jt[t++] = null;
      var u = Jt[t];
      if (Jt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      u !== 0 && tf(l, n, u);
    }
  }
  function ji(e, t, l, a) {
    Jt[mn++] = e, Jt[mn++] = t, Jt[mn++] = l, Jt[mn++] = a, uc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function ic(e, t, l, a) {
    return ji(e, t, l, a), Ni(e);
  }
  function Ca(e, t) {
    return ji(e, null, null, t), Ni(e);
  }
  function tf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - ft(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function Ni(e) {
    if (50 < Gu)
      throw Gu = 0, ms = null, Error(f(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var hn = {};
  function O0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ct(e, t, l, a) {
    return new O0(e, t, l, a);
  }
  function sc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ul(e, t) {
    var l = e.alternate;
    return l === null ? (l = Ct(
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
  function zi(e, t, l, a, n, u) {
    var s = 0;
    if (a = e, typeof a == "function") sc(a) && (s = 1);
    else if (typeof a == "string")
      s = ng(
        e,
        l,
        Ge.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ve:
          return e = Ct(31, l, t, n), e.elementType = Ve, e.lanes = u, e;
        case ze:
          return Da(l.children, n, u, t);
        case N:
          s = 8, n |= 24;
          break;
        case se:
          return e = Ct(12, l, t, n | 2), e.elementType = se, e.lanes = u, e;
        case D:
          return e = Ct(13, l, t, n), e.elementType = D, e.lanes = u, e;
        case U:
          return e = Ct(19, l, t, n), e.elementType = U, e.lanes = u, e;
        case Ze:
        case d:
          return e = n | 32, e = Ct(30, l, t, e), e.elementType = d, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ne:
                s = 10;
                break e;
              case ve:
                s = 9;
                break e;
              case O:
                s = 11;
                break e;
              case F:
                s = 14;
                break e;
              case ye:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            f(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Ct(s, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Da(e, t, l, a) {
    return e = Ct(7, e, a, t), e.lanes = l, e;
  }
  function cc(e, t, l) {
    return e = Ct(6, e, null, t), e.lanes = l, e;
  }
  function af(e) {
    var t = Ct(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function rc(e, t, l) {
    return t = Ct(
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
  function Ft(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = nf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: ei(t)
      }, nf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ei(t)
    };
  }
  var vn = [], gn = 0, Ti = null, xu = 0, $t = [], It = 0, Pl = null, yl = 1, xl = "";
  function kl(e, t) {
    vn[gn++] = xu, vn[gn++] = Ti, Ti = e, xu = t;
  }
  function uf(e, t, l) {
    $t[It++] = yl, $t[It++] = xl, $t[It++] = Pl, Pl = e;
    var a = yl;
    e = xl;
    var n = 32 - ft(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - ft(t) + n;
    if (30 < u) {
      var s = n - n % 5;
      u = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, yl = 1 << 32 - ft(t) + n | l << n | a, xl = u + e;
    } else
      yl = 1 << u | l << n | a, xl = e;
  }
  function Ei(e) {
    e.return !== null && (kl(e, 1), uf(e, 1, 0));
  }
  function oc(e) {
    for (; e === Ti; )
      Ti = vn[--gn], vn[gn] = null, xu = vn[--gn], vn[gn] = null;
    for (; e === Pl; )
      Pl = $t[--It], $t[It] = null, xl = $t[--It], $t[It] = null, yl = $t[--It], $t[It] = null;
  }
  function sf(e, t) {
    $t[It++] = yl, $t[It++] = xl, $t[It++] = Pl, yl = t.id, xl = t.overflow, Pl = e;
  }
  var dt = null, Le = null, Ee = !1, ea = null, Pt = !1, fc = Error(f(519));
  function ta(e) {
    var t = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw pu(Ft(t, e)), fc;
  }
  function cf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[at] = e, t[vt] = a, l) {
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
        for (l = 0; l < qu.length; l++)
          Ae(qu[l], t);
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
        Ae("invalid", t), po(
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
        Ae("invalid", t), _o(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Am(t.textContent, l) ? (a.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), a.onScroll != null && Ae("scroll", t), a.onScrollEnd != null && Ae("scrollend", t), a.onClick != null && (t.onclick = gl), t = !0) : t = !1, t || ta(e, !0);
  }
  function Mi(e) {
    for (dt = e.return; dt; )
      switch (dt.tag) {
        case 5:
        case 31:
        case 13:
          Pt = !1;
          return;
        case 27:
        case 3:
          Pt = !0;
          return;
        default:
          dt = dt.return;
      }
  }
  function yn(e) {
    if (e !== dt) return !1;
    if (!Ee) return Mi(e), Ee = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || qr(e.type, e.memoizedProps)), l = !l), l && Le && ta(e), Mi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
      Le = Wm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
      Le = Wm(e);
    } else
      t === 27 ? (t = Le, ya(e.type) ? (e = Fr, Fr = null, Le = e) : Le = t) : Le = dt ? tl(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ha() {
    Le = dt = null, Ee = !1;
  }
  function dc() {
    var e = ea;
    return e !== null && (Rt === null ? Rt = e : Rt.push.apply(
      Rt,
      e
    ), ea = null), e;
  }
  function pu(e) {
    ea === null ? ea = [e] : ea.push(e);
  }
  var mc = _(null), Ra = null, Bl = null;
  function la(e, t, l) {
    de(mc, t._currentValue), t._currentValue = l;
  }
  function Gl(e) {
    e._currentValue = mc.current, w(mc);
  }
  function Ai(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function hc(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var s = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var o = 0; o < t.length; o++)
            if (c.context === t[o]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Ai(
                u.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(f(341));
        s.lanes |= l, u = s.alternate, u !== null && (u.lanes |= l), Ai(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), Ai(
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
  function Ua(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(f(387));
        if (s = s.memoizedProps, s !== null) {
          var c = n.type;
          Bt(n.pendingProps.value, s.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === jt.current) {
        if (s = n.alternate, s === null) throw Error(f(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Vn) : e = [Vn]);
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
  function Oi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Bt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ka(e) {
    Ra = e, Bl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return rf(Ra, e);
  }
  function wi(e, t) {
    return Ra === null && ka(e), rf(e, t);
  }
  function rf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Bl === null) {
      if (e === null) throw Error(f(308));
      Bl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Bl = Bl.next = t;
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
  }, C0 = r.unstable_scheduleCallback, D0 = r.unstable_NormalPriority, nt = {
    $$typeof: ne,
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
  function bu(e) {
    e.refCount--, e.refCount === 0 && C0(D0, function() {
      e.controller.abort();
    });
  }
  function of(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var _u = null;
  function H0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Su = null, gc = 0, Ba = 0, xn = null;
  function R0(e, t) {
    if (Su === null) {
      var l = Su = [];
      gc = 0, Ba = Cr(), xn = {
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
    if (--gc === 0 && (_u = null, Su !== null)) {
      xn !== null && (xn.status = "fulfilled");
      var e = Su;
      Su = null, Ba = 0, xn = null;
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
  var df = C.S;
  C.S = function(e, t) {
    if (nm = Nt(), typeof t == "object" && t !== null && typeof t.then == "function" && R0(e, t), _u !== null)
      for (var l = Un; l !== null; )
        of(l, _u), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = Un; a !== null; )
        of(a, l), a = a.next;
      if (Ba !== 0) {
        a = _u, a === null && (a = _u = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    df !== null && df(e, t);
  };
  var Ga = _(null);
  function yc() {
    var e = Ga.current;
    return e !== null ? e : qe.pooledCache;
  }
  function Ci(e, t) {
    t === null ? de(Ga, Ga.current) : de(Ga, t.pool);
  }
  function mf() {
    var e = yc();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var pn = Error(f(460)), xc = Error(f(474)), Di = Error(f(542)), Hi = { then: function() {
  } };
  function hf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function vf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(gl, gl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, yf(e), e === void 0 && !("reason" in t) ? Error(f(600)) : e;
      default:
        if (typeof t.status == "string") t.then(gl, gl);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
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
        throw qa = t, pn;
    }
  }
  function Ya(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (qa = l, pn) : l;
    }
  }
  var qa = null;
  function gf() {
    if (qa === null) throw Error(f(459));
    var e = qa;
    return qa = null, e;
  }
  function yf(e) {
    if (e === pn || e === Di)
      throw Error(f(483));
  }
  var bn = null, ju = 0;
  function Ri(e) {
    var t = ju;
    return ju += 1, bn === null && (bn = []), vf(bn, e, t);
  }
  function aa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ui(e, t) {
    throw t.$$typeof === le ? Error(f(525)) : (e = Object.prototype.toString.call(t), Error(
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
      return v = Ul(v, m), v.index = 0, v.sibling = null, v;
    }
    function u(v, m, y) {
      return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < m ? (v.flags |= 2, m) : y) : (v.flags |= 134217730, m)) : (v.flags |= 1048576, m);
    }
    function s(v) {
      return e && v.alternate === null && (v.flags |= 134217730), v;
    }
    function c(v, m, y, S) {
      return m === null || m.tag !== 6 ? (m = cc(y, v.mode, S), m.return = v, m) : (m = n(m, y), m.return = v, m);
    }
    function o(v, m, y, S) {
      var W = y.type;
      return W === ze ? (v = b(
        v,
        m,
        y.props.children,
        S,
        y.key
      ), aa(v, y), v) : m !== null && (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ye && Ya(W) === m.type) ? (m = n(m, y.props), aa(m, y), m.return = v, m) : (m = zi(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        S
      ), aa(m, y), m.return = v, m);
    }
    function g(v, m, y, S) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== y.containerInfo || m.stateNode.implementation !== y.implementation ? (m = rc(y, v.mode, S), m.return = v, m) : (m = n(m, y.children || []), m.return = v, m);
    }
    function b(v, m, y, S, W) {
      return m === null || m.tag !== 7 ? (m = Da(
        y,
        v.mode,
        S,
        W
      ), m.return = v, m) : (m = n(m, y), m.return = v, m);
    }
    function j(v, m, y) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = cc(
          "" + m,
          v.mode,
          y
        ), m.return = v, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Ne:
            return y = zi(
              m.type,
              m.key,
              m.props,
              null,
              v.mode,
              y
            ), aa(y, m), y.return = v, y;
          case ae:
            return m = rc(
              m,
              v.mode,
              y
            ), m.return = v, m;
          case ye:
            return m = Ya(m), j(v, m, y);
        }
        if (ie(m) || X(m))
          return m = Da(
            m,
            v.mode,
            y,
            null
          ), m.return = v, m;
        if (typeof m.then == "function")
          return j(v, Ri(m), y);
        if (m.$$typeof === ne)
          return j(
            v,
            wi(v, m),
            y
          );
        Ui(v, m);
      }
      return null;
    }
    function h(v, m, y, S) {
      var W = m !== null ? m.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return W !== null ? null : c(v, m, "" + y, S);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ne:
            return y.key === W ? o(v, m, y, S) : null;
          case ae:
            return y.key === W ? g(v, m, y, S) : null;
          case ye:
            return y = Ya(y), h(v, m, y, S);
        }
        if (ie(y) || X(y))
          return W !== null ? null : b(v, m, y, S, null);
        if (typeof y.then == "function")
          return h(
            v,
            m,
            Ri(y),
            S
          );
        if (y.$$typeof === ne)
          return h(
            v,
            m,
            wi(v, y),
            S
          );
        Ui(v, y);
      }
      return null;
    }
    function p(v, m, y, S, W) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return v = v.get(y) || null, c(m, v, "" + S, W);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Ne:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, o(m, v, S, W);
          case ae:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, g(m, v, S, W);
          case ye:
            return S = Ya(S), p(
              v,
              m,
              y,
              S,
              W
            );
        }
        if (ie(S) || X(S))
          return v = v.get(y) || null, b(m, v, S, W, null);
        if (typeof S.then == "function")
          return p(
            v,
            m,
            y,
            Ri(S),
            W
          );
        if (S.$$typeof === ne)
          return p(
            v,
            m,
            y,
            wi(m, S),
            W
          );
        Ui(m, S);
      }
      return null;
    }
    function R(v, m, y, S) {
      for (var W = null, we = null, oe = m, he = m = 0, st = null; oe !== null && he < y.length; he++) {
        oe.index > he ? (st = oe, oe = null) : st = oe.sibling;
        var Ce = h(
          v,
          oe,
          y[he],
          S
        );
        if (Ce === null) {
          oe === null && (oe = st);
          break;
        }
        e && oe && Ce.alternate === null && t(v, oe), m = u(Ce, m, he), we === null ? W = Ce : we.sibling = Ce, we = Ce, oe = st;
      }
      if (he === y.length)
        return l(v, oe), Ee && kl(v, he), W;
      if (oe === null) {
        for (; he < y.length; he++)
          oe = j(v, y[he], S), oe !== null && (m = u(
            oe,
            m,
            he
          ), we === null ? W = oe : we.sibling = oe, we = oe);
        return Ee && kl(v, he), W;
      }
      for (oe = a(oe); he < y.length; he++)
        st = p(
          oe,
          v,
          he,
          y[he],
          S
        ), st !== null && (e && (Ce = st.alternate, Ce !== null && oe.delete(Ce.key === null ? he : Ce.key)), m = u(
          st,
          m,
          he
        ), we === null ? W = st : we.sibling = st, we = st);
      return e && oe.forEach(function(Sa) {
        return t(v, Sa);
      }), Ee && kl(v, he), W;
    }
    function I(v, m, y, S) {
      if (y == null) throw Error(f(151));
      for (var W = null, we = null, oe = m, he = m = 0, st = null, Ce = y.next(); oe !== null && !Ce.done; he++, Ce = y.next()) {
        oe.index > he ? (st = oe, oe = null) : st = oe.sibling;
        var Sa = h(v, oe, Ce.value, S);
        if (Sa === null) {
          oe === null && (oe = st);
          break;
        }
        e && oe && Sa.alternate === null && t(v, oe), m = u(Sa, m, he), we === null ? W = Sa : we.sibling = Sa, we = Sa, oe = st;
      }
      if (Ce.done)
        return l(v, oe), Ee && kl(v, he), W;
      if (oe === null) {
        for (; !Ce.done; he++, Ce = y.next())
          Ce = j(v, Ce.value, S), Ce !== null && (m = u(Ce, m, he), we === null ? W = Ce : we.sibling = Ce, we = Ce);
        return Ee && kl(v, he), W;
      }
      for (oe = a(oe); !Ce.done; he++, Ce = y.next())
        Ce = p(oe, v, he, Ce.value, S), Ce !== null && (e && (st = Ce.alternate, st !== null && oe.delete(
          st.key === null ? he : st.key
        )), m = u(Ce, m, he), we === null ? W = Ce : we.sibling = Ce, we = Ce);
      return e && oe.forEach(function(gg) {
        return t(v, gg);
      }), Ee && kl(v, he), W;
    }
    function je(v, m, y, S) {
      if (typeof y == "object" && y !== null && y.type === ze && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ne:
            e: {
              for (var W = y.key; m !== null; ) {
                if (m.key === W) {
                  if (W = y.type, W === ze) {
                    if (m.tag === 7) {
                      l(
                        v,
                        m.sibling
                      ), S = n(
                        m,
                        y.props.children
                      ), aa(S, y), S.return = v, v = S;
                      break e;
                    }
                  } else if (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ye && Ya(W) === m.type) {
                    l(
                      v,
                      m.sibling
                    ), S = n(m, y.props), aa(S, y), S.return = v, v = S;
                    break e;
                  }
                  l(v, m);
                  break;
                } else t(v, m);
                m = m.sibling;
              }
              y.type === ze ? (S = Da(
                y.props.children,
                v.mode,
                S,
                y.key
              ), aa(S, y), S.return = v, v = S) : (S = zi(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                S
              ), aa(S, y), S.return = v, v = S);
            }
            return s(v);
          case ae:
            e: {
              for (W = y.key; m !== null; ) {
                if (m.key === W)
                  if (m.tag === 4 && m.stateNode.containerInfo === y.containerInfo && m.stateNode.implementation === y.implementation) {
                    l(
                      v,
                      m.sibling
                    ), S = n(m, y.children || []), S.return = v, v = S;
                    break e;
                  } else {
                    l(v, m);
                    break;
                  }
                else t(v, m);
                m = m.sibling;
              }
              S = rc(y, v.mode, S), S.return = v, v = S;
            }
            return s(v);
          case ye:
            return y = Ya(y), je(
              v,
              m,
              y,
              S
            );
        }
        if (ie(y))
          return R(
            v,
            m,
            y,
            S
          );
        if (X(y)) {
          if (W = X(y), typeof W != "function") throw Error(f(150));
          return y = W.call(y), I(
            v,
            m,
            y,
            S
          );
        }
        if (typeof y.then == "function")
          return je(
            v,
            m,
            Ri(y),
            S
          );
        if (y.$$typeof === ne)
          return je(
            v,
            m,
            wi(v, y),
            S
          );
        Ui(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, m !== null && m.tag === 6 ? (l(v, m.sibling), S = n(m, y), S.return = v, v = S) : (l(v, m), S = cc(y, v.mode, S), S.return = v, v = S), s(v)) : l(v, m);
    }
    return function(v, m, y, S) {
      try {
        ju = 0;
        var W = je(
          v,
          m,
          y,
          S
        );
        return bn = null, W;
      } catch (oe) {
        if (oe === pn || oe === Di) throw oe;
        var we = Ct(29, oe, null, v.mode);
        return we.lanes = S, we.return = v, we;
      } finally {
      }
    };
  }
  var Va = xf(!0), pf = xf(!1), na = !1;
  function pc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function bc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ua(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ia(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (He & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ni(e), tf(e, null, l), t;
    }
    return ji(e, a, t, l), Ni(e);
  }
  function Nu(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, eu(e, l);
    }
  }
  function _c(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = s : u = u.next = s, l = l.next;
        } while (l !== null);
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var Sc = !1;
  function zu() {
    if (Sc) {
      var e = xn;
      if (e !== null) throw e;
    }
  }
  function Tu(e, t, l, a) {
    Sc = !1;
    var n = e.updateQueue;
    na = !1;
    var u = n.firstBaseUpdate, s = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var o = c, g = o.next;
      o.next = null, s === null ? u = g : s.next = g, s = o;
      var b = e.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== s && (c === null ? b.firstBaseUpdate = g : c.next = g, b.lastBaseUpdate = o));
    }
    if (u !== null) {
      var j = n.baseState;
      s = 0, b = g = o = null, c = u;
      do {
        var h = c.lane & -536870913, p = h !== c.lane;
        if (p ? (Oe & h) === h : (a & h) === h) {
          h !== 0 && h === Ba && (Sc = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var R = e, I = c;
            h = t;
            var je = l;
            switch (I.tag) {
              case 1:
                if (R = I.payload, typeof R == "function") {
                  j = R.call(je, j, h);
                  break e;
                }
                j = R;
                break e;
              case 3:
                R.flags = R.flags & -65537 | 128;
              case 0:
                if (R = I.payload, h = typeof R == "function" ? R.call(je, j, h) : R, h == null) break e;
                j = B({}, j, h);
                break e;
              case 2:
                na = !0;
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
          }, b === null ? (g = b = p, o = j) : b = b.next = p, s |= h;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          p = c, c = p.next, p.next = null, n.lastBaseUpdate = p, n.shared.pending = null;
        }
      } while (!0);
      b === null && (o = j), n.baseState = o, n.firstBaseUpdate = g, n.lastBaseUpdate = b, u === null && (n.shared.lanes = 0), ma |= s, e.lanes = s, e.memoizedState = j;
    }
  }
  function bf(e, t) {
    if (typeof e != "function")
      throw Error(f(191, e));
    e.call(t);
  }
  function _f(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        bf(l[e], t);
  }
  var sa = _(null), ki = _(0);
  function Sf(e, t) {
    e = Xl, de(ki, e), de(sa, t), Xl = e | t.baseLanes;
  }
  function jc() {
    de(ki, Xl), de(sa, sa.current);
  }
  function Nc() {
    Xl = ki.current, w(sa), w(ki);
  }
  var xt = _(null), Tt = null;
  function ca(e) {
    var t = e.alternate;
    de(pt, pt.current & 1), de(xt, e), Tt === null && (t === null || sa.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function zc(e) {
    de(pt, pt.current), de(xt, e), Tt === null && (Tt = e);
  }
  function jf(e) {
    e.tag === 22 ? (de(pt, pt.current), de(xt, e), Tt === null && (Tt = e)) : ra();
  }
  function ra() {
    de(pt, pt.current), de(xt, xt.current);
  }
  function Gt(e) {
    w(xt), Tt === e && (Tt = null), w(pt);
  }
  var pt = _(0);
  function Eu(e, t) {
    de(xt, xt.current), de(pt, t);
  }
  function Tc(e) {
    w(pt), w(xt), Tt === e && (Tt = null);
  }
  function Bi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Wr(l) || Jr(l)))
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
  var Yl = 0, Se = null, Ye = null, ut = null, Gi = !1, _n = !1, La = !1, Yi = 0, Mu = 0, Sn = null, k0 = 0;
  function Ie() {
    throw Error(f(321));
  }
  function Ec(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Bt(e[l], t[l])) return !1;
    return !0;
  }
  function Mc(e, t, l, a, n, u) {
    return Yl = u, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? id : sd, La = !1, u = l(a, n), La = !1, _n && (u = zf(
      t,
      l,
      a,
      n
    )), Nf(e), u;
  }
  function Nf(e) {
    C.H = Ki;
    var t = Ye !== null && Ye.next !== null;
    if (Yl = 0, ut = Ye = Se = null, Gi = !1, Mu = 0, Sn = null, t) throw Error(f(300));
    e === null || it || (e = e.dependencies, e !== null && Oi(e) && (it = !0));
  }
  function zf(e, t, l, a) {
    Se = e;
    var n = 0;
    do {
      if (_n && (Sn = null), Mu = 0, _n = !1, 25 <= n) throw Error(f(301));
      if (n += 1, ut = Ye = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      C.H = Q0, u = t(l, a);
    } while (_n);
    return u;
  }
  function B0() {
    var e = C.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Au(t) : t, e = e.useState()[0], (Ye !== null ? Ye.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function Ac() {
    var e = Yi !== 0;
    return Yi = 0, e;
  }
  function Oc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function wc(e) {
    if (Gi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Gi = !1;
    }
    Yl = 0, ut = Ye = Se = null, _n = !1, Mu = Yi = 0, Sn = null;
  }
  function Mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ut === null ? Se.memoizedState = ut = e : ut = ut.next = e, ut;
  }
  function lt() {
    if (Ye === null) {
      var e = Se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ye.next;
    var t = ut === null ? Se.memoizedState : ut.next;
    if (t !== null)
      ut = t, Ye = e;
    else {
      if (e === null)
        throw Se.alternate === null ? Error(f(467)) : Error(f(310));
      Ye = e, e = {
        memoizedState: Ye.memoizedState,
        baseState: Ye.baseState,
        baseQueue: Ye.baseQueue,
        queue: Ye.queue,
        next: null
      }, ut === null ? Se.memoizedState = ut = e : ut = ut.next = e;
    }
    return ut;
  }
  function qi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Au(e) {
    var t = Mu;
    return Mu += 1, Sn === null && (Sn = []), e = vf(Sn, e, t), t = Se, (ut === null ? t.memoizedState : ut.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? id : sd), e;
  }
  function Vi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Au(e);
      if (e.$$typeof === T) return;
      if (e.$$typeof === ne) return yt(e);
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = qi(), Se.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Je;
    return t.index++, l;
  }
  function ql(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Li(e) {
    var t = lt();
    return Dc(t, Ye, e);
  }
  function Dc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = u.next, u.next = s;
      }
      t.baseQueue = n = u, a.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      t = n.next;
      var c = s = null, o = null, g = t, b = !1;
      do {
        var j = g.lane & -536870913;
        if (j !== g.lane ? (Oe & j) === j : (Yl & j) === j) {
          var h = g.revertLane;
          if (h === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), j === Ba && (b = !0);
          else if ((Yl & h) === h) {
            g = g.next, h === Ba && (b = !0);
            continue;
          } else
            j = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, o === null ? (c = o = j, s = u) : o = o.next = j, Se.lanes |= h, ma |= h;
          j = g.action, La && l(u, j), u = g.hasEagerState ? g.eagerState : l(u, j);
        } else
          h = {
            lane: j,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, o === null ? (c = o = h, s = u) : o = o.next = h, Se.lanes |= j, ma |= j;
        g = g.next;
      } while (g !== null && g !== t);
      if (o === null ? s = u : o.next = c, !Bt(u, e.memoizedState) && (it = !0, b && (l = xn, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = s, e.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Hc(e) {
    var t = lt(), l = t.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        u = e(u, s.action), s = s.next;
      while (s !== n);
      Bt(u, t.memoizedState) || (it = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Tf(e, t, l) {
    var a = Se, n = lt(), u = Ee;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = t();
    var s = !Bt(
      (Ye || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, it = !0), n = n.queue, kc(Af.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || ut !== null && (ut.memoizedState.tag & 1) !== 0, jn(
      e ? 9 : 8,
      { destroy: void 0 },
      Mf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(f(349));
      u || (Yl & 127) !== 0 || Ef(a, t, l);
    }
    return l;
  }
  function Ef(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Se.updateQueue, t === null ? (t = qi(), Se.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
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
      return !Bt(e, l);
    } catch {
      return !0;
    }
  }
  function wf(e) {
    var t = Ca(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Rc(e) {
    var t = Mt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), La) {
        nl(!0);
        try {
          l();
        } finally {
          nl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ql,
      lastRenderedState: e
    }, t;
  }
  function Cf(e, t, l, a) {
    return e.baseState = l, Dc(
      e,
      Ye,
      typeof a == "function" ? a : ql
    );
  }
  function G0(e, t, l, a, n) {
    if (Zi(e)) throw Error(f(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          u.listeners.push(s);
        }
      };
      C.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, Df(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function Df(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = C.T, s = {};
      s.types = u !== null ? u.types : null, C.T = s;
      try {
        var c = l(n, a), o = C.S;
        o !== null && o(s, c), Hf(e, t, c);
      } catch (g) {
        Uc(e, t, g);
      } finally {
        u !== null && s.types !== null && (u.types = s.types), C.T = u;
      }
    } else
      try {
        u = l(n, a), Hf(e, t, u);
      } catch (g) {
        Uc(e, t, g);
      }
  }
  function Hf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Rf(e, t, a);
      },
      function(a) {
        return Uc(e, t, a);
      }
    ) : Rf(e, t, l);
  }
  function Rf(e, t, l) {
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
    if (Ee) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = Se;
          if (Ee) {
            if (Le) {
              t: {
                for (var n = Le, u = Pt; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = tl(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Le = tl(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            ta(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = Mt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: kf,
      lastRenderedState: t
    }, l.queue = a, l = ad.bind(
      null,
      Se,
      a
    ), a.dispatch = l, a = Rc(!1), u = Vc.bind(
      null,
      Se,
      !1,
      a.queue
    ), a = Mt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = G0.bind(
      null,
      Se,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Gf(e) {
    var t = lt();
    return Yf(t, Ye, e);
  }
  function Yf(e, t, l) {
    if (t = Dc(
      e,
      t,
      kf
    )[0], e = Li(ql)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Au(t);
      } catch (s) {
        throw s === pn ? Di : s;
      }
    else a = t;
    t = lt();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (Se.flags |= 2048, jn(
      9,
      { destroy: void 0 },
      Y0.bind(null, n, l),
      null
    )), [a, u, e];
  }
  function Y0(e, t) {
    e.action = t;
  }
  function qf(e) {
    var t = lt(), l = Ye;
    if (l !== null)
      return Yf(t, l, e);
    lt(), t = t.memoizedState, l = lt();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function jn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = Se.updateQueue, t === null && (t = qi(), Se.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Vf() {
    return lt().memoizedState;
  }
  function Xi(e, t, l, a) {
    var n = Mt();
    Se.flags |= e, n.memoizedState = jn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Qi(e, t, l, a) {
    var n = lt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ye !== null && a !== null && Ec(a, Ye.memoizedState.deps) ? n.memoizedState = jn(t, u, l, a) : (Se.flags |= e, n.memoizedState = jn(
      1 | t,
      u,
      l,
      a
    ));
  }
  function Lf(e, t) {
    Xi(8390656, 8, e, t);
  }
  function kc(e, t) {
    Qi(2048, 8, e, t);
  }
  function q0(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = qi(), Se.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Xf(e) {
    var t = lt().memoizedState;
    return q0({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(f(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Qf(e, t) {
    return Qi(4, 2, e, t);
  }
  function Zf(e, t) {
    return Qi(4, 4, e, t);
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
    l = l != null ? l.concat([e]) : null, Qi(4, 4, Kf.bind(null, t, e), l);
  }
  function Bc() {
  }
  function Jf(e, t) {
    var l = lt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Ec(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Ff(e, t) {
    var l = lt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Ec(t, a[1]))
      return a[0];
    if (a = e(), La) {
      nl(!0);
      try {
        e();
      } finally {
        nl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Gc(e, t, l) {
    return l === void 0 || (Yl & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = im(), Se.lanes |= e, ma |= e, l);
  }
  function $f(e, t, l, a) {
    return Bt(l, t) ? l : sa.current !== null ? (e = Gc(e, l, a), Bt(e, t) || (it = !0), e) : (Yl & 106) === 0 || (Yl & 1073741824) !== 0 && (Oe & 261930) === 0 ? (it = !0, e.memoizedState = l) : (e = im(), Se.lanes |= e, ma |= e, t);
  }
  function If(e, t, l, a, n) {
    var u = P.p;
    P.p = u !== 0 && 8 > u ? u : 8;
    var s = C.T, c = {};
    c.types = s !== null ? s.types : null, C.T = c, Vc(e, !1, t, l);
    try {
      var o = n(), g = C.S;
      if (g !== null && g(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var b = U0(
          o,
          a
        );
        Ou(
          e,
          t,
          b,
          Lt(e)
        );
      } else
        Ou(
          e,
          t,
          a,
          Lt(e)
        );
    } catch (j) {
      Ou(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: j },
        Lt()
      );
    } finally {
      P.p = u, s !== null && c.types !== null && (s.types = c.types), C.T = s;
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
      k,
      l === null ? V0 : function() {
        return ed(e), l(a);
      }
    );
  }
  function Pf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: k,
      baseState: k,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ql,
        lastRenderedState: k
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
        lastRenderedReducer: ql,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function ed(e) {
    var t = Pf(e);
    t.next === null && (t = e.alternate.memoizedState), Ou(
      e,
      t.next.queue,
      {},
      Lt()
    );
  }
  function qc() {
    return yt(Vn);
  }
  function td() {
    return lt().memoizedState;
  }
  function ld() {
    return lt().memoizedState;
  }
  function L0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Lt();
          e = ua(l);
          var a = ia(t, e, l);
          a !== null && (Ut(a, t, l), Nu(a, t, l)), t = { cache: vc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function X0(e, t, l) {
    var a = Lt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zi(e) ? nd(t, l) : (l = ic(e, t, l, a), l !== null && (Ut(l, e, a), ud(l, t, a)));
  }
  function ad(e, t, l) {
    var a = Lt();
    Ou(e, t, l, a);
  }
  function Ou(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Zi(e)) nd(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var s = t.lastRenderedState, c = u(s, l);
          if (n.hasEagerState = !0, n.eagerState = c, Bt(c, s))
            return ji(e, t, n, 0), qe === null && Si(), !1;
        } catch {
        } finally {
        }
      if (l = ic(e, t, n, a), l !== null)
        return Ut(l, e, a), ud(l, t, a), !0;
    }
    return !1;
  }
  function Vc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: Cr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zi(e)) {
      if (t) throw Error(f(479));
    } else
      t = ic(
        e,
        l,
        a,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function Zi(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function nd(e, t) {
    _n = Gi = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function ud(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, eu(e, l);
    }
  }
  var Ki = {
    readContext: yt,
    use: Vi,
    useCallback: Ie,
    useContext: Ie,
    useEffect: Ie,
    useImperativeHandle: Ie,
    useLayoutEffect: Ie,
    useInsertionEffect: Ie,
    useMemo: Ie,
    useReducer: Ie,
    useRef: Ie,
    useState: Ie,
    useDebugValue: Ie,
    useDeferredValue: Ie,
    useTransition: Ie,
    useSyncExternalStore: Ie,
    useId: Ie,
    useHostTransitionStatus: Ie,
    useFormState: Ie,
    useActionState: Ie,
    useOptimistic: Ie,
    useMemoCache: Ie,
    useCacheRefresh: Ie,
    useEffectEvent: Ie
  }, id = {
    readContext: yt,
    use: Vi,
    useCallback: function(e, t) {
      return Mt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: Lf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Xi(
        4194308,
        4,
        Kf.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Xi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Xi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = Mt();
      t = t === void 0 ? null : t;
      var a = e();
      if (La) {
        nl(!0);
        try {
          e();
        } finally {
          nl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = Mt();
      if (l !== void 0) {
        var n = l(t);
        if (La) {
          nl(!0);
          try {
            l(t);
          } finally {
            nl(!1);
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
      var t = Mt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Rc(e);
      var t = e.queue, l = ad.bind(null, Se, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = Mt();
      return Gc(l, e, t);
    },
    useTransition: function() {
      var e = Rc(!1);
      return e = If.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), Mt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = Se, n = Mt();
      if (Ee) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(f(349));
        (Oe & 127) !== 0 || Ef(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, Lf(Af.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, jn(
        9,
        { destroy: void 0 },
        Mf.bind(
          null,
          a,
          u,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = Mt(), t = qe.identifierPrefix;
      if (Ee) {
        var l = xl, a = yl;
        l = (a & ~(1 << 32 - ft(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Yi++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = k0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: qc,
    useFormState: Bf,
    useActionState: Bf,
    useOptimistic: function(e) {
      var t = Mt();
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
      return Mt().memoizedState = L0.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = Mt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((He & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: yt,
    use: Vi,
    useCallback: Jf,
    useContext: yt,
    useEffect: kc,
    useImperativeHandle: Wf,
    useInsertionEffect: Qf,
    useLayoutEffect: Zf,
    useMemo: Ff,
    useReducer: Li,
    useRef: Vf,
    useState: function() {
      return Li(ql);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = lt();
      return $f(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Li(ql)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Au(e),
        t
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: qc,
    useFormState: Gf,
    useActionState: Gf,
    useOptimistic: function(e, t) {
      var l = lt();
      return Cf(l, Ye, e, t);
    },
    useMemoCache: Cc,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  }, Q0 = {
    readContext: yt,
    use: Vi,
    useCallback: Jf,
    useContext: yt,
    useEffect: kc,
    useImperativeHandle: Wf,
    useInsertionEffect: Qf,
    useLayoutEffect: Zf,
    useMemo: Ff,
    useReducer: Hc,
    useRef: Vf,
    useState: function() {
      return Hc(ql);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var l = lt();
      return Ye === null ? Gc(l, e, t) : $f(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Hc(ql)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Au(e),
        t
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: qc,
    useFormState: qf,
    useActionState: qf,
    useOptimistic: function(e, t) {
      var l = lt();
      return Ye !== null ? Cf(l, Ye, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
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
      var a = Lt(), n = ua(a);
      n.payload = t, l != null && (n.callback = l), t = ia(e, n, a), t !== null && (Ut(t, e, a), Nu(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Lt(), n = ua(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = ia(e, n, a), t !== null && (Ut(t, e, a), Nu(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Lt(), a = ua(l);
      a.tag = 2, t != null && (a.callback = t), t = ia(e, a, l), t !== null && (Ut(t, e, l), Nu(t, e, l));
    }
  };
  function cd(e, t, l, a, n, u, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, s) : t.prototype && t.prototype.isPureReactComponent ? !gu(l, a) || !gu(n, u) : !0;
  }
  function rd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Xc.enqueueReplaceState(t, t.state, null);
  }
  function Xa(e, t) {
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
  function od(e) {
    _i(e);
  }
  function fd(e) {
    console.error(e);
  }
  function dd(e) {
    _i(e);
  }
  function Wi(e, t) {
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
    return l = ua(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Wi(e, t);
    }, l;
  }
  function hd(e) {
    return e = ua(e), e.tag = 3, e;
  }
  function vd(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        md(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      md(t, l, a), typeof n != "function" && (ha === null ? ha = /* @__PURE__ */ new Set([this]) : ha.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Z0(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Ua(
        t,
        l,
        n,
        !0
      ), l = xt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? vs() : l.alternate === null && Pe === 0 && (Pe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Hi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Ar(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Hi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Ar(e, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Ar(e, a, n), vs(), !1;
    }
    if (Ee)
      return t = xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== fc && (e = Error(f(422), { cause: a }), pu(Ft(e, l)))) : (a !== fc && (t = Error(f(423), {
        cause: a
      }), pu(
        Ft(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Ft(a, l), n = Qc(
        e.stateNode,
        a,
        n
      ), _c(e, n), Pe !== 4 && (Pe = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = Ft(u, l), Bu === null ? Bu = [u] : Bu.push(u), Pe !== 4 && (Pe = 2), t === null) return !0;
    a = Ft(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Qc(l.stateNode, a, e), _c(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ha === null || !ha.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = hd(n), vd(
              n,
              e,
              l,
              a
            ), _c(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Zc = Error(f(461)), it = !1;
  function rt(e, t, l, a) {
    t.child = e === null ? pf(t, null, l, a) : Va(
      t,
      e.child,
      l,
      a
    );
  }
  function gd(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var c in a)
        c !== "ref" && (s[c] = a[c]);
    } else s = a;
    return ka(t), a = Mc(
      e,
      t,
      l,
      s,
      u,
      n
    ), c = Ac(), e !== null && !it ? (Oc(e, t, n), Vl(e, t, n)) : (Ee && c && Ei(t), t.flags |= 1, rt(e, t, a, n), t.child);
  }
  function yd(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !sc(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, xd(
        e,
        t,
        u,
        a,
        n
      )) : (e = zi(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !er(e, n)) {
      var s = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : gu, l(s, a) && e.ref === t.ref)
        return Vl(e, t, n);
    }
    return t.flags |= 1, e = Ul(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function xd(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (gu(u, a) && e.ref === t.ref)
        if (it = !1, t.pendingProps = a = u, er(e, n))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, Vl(e, t, n);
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
    var n = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, t.child = null;
        return bd(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ci(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Sf(t, u) : jc(), jf(t);
      else
        return a = t.lanes = 536870912, bd(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ci(t, u.cachePool), Sf(t, u), ra(), t.memoizedState = null) : (e !== null && Ci(t, null), jc(), ra());
    return rt(e, t, n, l), t.child;
  }
  function wu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function bd(e, t, l, a, n) {
    var u = yc();
    return u = u === null ? null : { parent: nt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && Ci(t, null), jc(), jf(t), e !== null && Ua(e, t, a, !0), t.childLanes = n, null;
  }
  function Ji(e, t) {
    return t = Fi(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function _d(e, t, l) {
    return Va(t, e.child, null, l), e = Ji(t, t.pendingProps), e.flags |= 2, Gt(t), t.memoizedState = null, e;
  }
  function K0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ee) {
        if (a.mode === "hidden")
          return e = Ji(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, wu(null, e);
        if (zc(t), (e = Le) ? (e = Km(
          e,
          Pt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pl !== null ? { id: yl, overflow: xl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(e), l.return = t, t.child = l, dt = t, Le = null)) : e = null, e === null) throw ta(t);
        return t.lanes = 536870912, null;
      }
      return Ji(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var s = u.dehydrated;
      if (zc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = _d(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(f(558));
      else if (it || Ua(e, t, l, !1), n = (l & e.childLanes) !== 0, it || n) {
        if (sa.current === null) {
          if (a = qe, a !== null && (s = tu(a, l), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, Ca(e, s), Ut(a, e, s), Zc;
          vs();
        }
        t = _d(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, Le = tl(s.nextSibling), dt = t, Ee = !0, ea = null, Pt = !1, e !== null && sf(t, e), t = Ji(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Ul(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Nn(e, t) {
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
    return ka(t), l = Mc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = Ac(), e !== null && !it ? (Oc(e, t, n), Vl(e, t, n)) : (Ee && a && Ei(t), t.flags |= 1, rt(e, t, l, n), t.child);
  }
  function Sd(e, t, l, a, n, u) {
    return ka(t), t.updateQueue = null, l = zf(
      t,
      a,
      l,
      n
    ), Nf(e), a = Ac(), e !== null && !it ? (Oc(e, t, u), Vl(e, t, u)) : (Ee && a && Ei(t), t.flags |= 1, rt(e, t, l, u), t.child);
  }
  function jd(e, t, l, a, n) {
    if (ka(t), t.stateNode === null) {
      var u = hn, s = l.contextType;
      typeof s == "object" && s !== null && (u = yt(s)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Xc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, pc(t), s = l.contextType, u.context = typeof s == "object" && s !== null ? yt(s) : hn, u.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Lc(
        t,
        l,
        s,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Xc.enqueueReplaceState(u, u.state, null), Tu(t, a, u, n), zu(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, o = Xa(l, c);
      u.props = o;
      var g = u.context, b = l.contextType;
      s = hn, typeof b == "object" && b !== null && (s = yt(b));
      var j = l.getDerivedStateFromProps;
      b = typeof j == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, b || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || g !== s) && rd(
        t,
        u,
        a,
        s
      ), na = !1;
      var h = t.memoizedState;
      u.state = h, Tu(t, a, u, n), zu(), g = t.memoizedState, c || h !== g || na ? (typeof j == "function" && (Lc(
        t,
        l,
        j,
        a
      ), g = t.memoizedState), (o = na || cd(
        t,
        l,
        o,
        a,
        h,
        g,
        s
      )) ? (b || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), u.props = a, u.state = g, u.context = s, a = o) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, bc(e, t), s = t.memoizedProps, b = Xa(l, s), u.props = b, j = t.pendingProps, h = u.context, g = l.contextType, o = hn, typeof g == "object" && g !== null && (o = yt(g)), c = l.getDerivedStateFromProps, (g = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== j || h !== o) && rd(
        t,
        u,
        a,
        o
      ), na = !1, h = t.memoizedState, u.state = h, Tu(t, a, u, n), zu();
      var p = t.memoizedState;
      s !== j || h !== p || na || e !== null && e.dependencies !== null && Oi(e.dependencies) ? (typeof c == "function" && (Lc(
        t,
        l,
        c,
        a
      ), p = t.memoizedState), (b = na || cd(
        t,
        l,
        b,
        a,
        h,
        p,
        o
      ) || e !== null && e.dependencies !== null && Oi(e.dependencies)) ? (g || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, p, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        p,
        o
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = p), u.props = a, u.state = p, u.context = o, a = b) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Nn(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Va(
      t,
      e.child,
      null,
      n
    ), t.child = Va(
      t,
      null,
      l,
      n
    )) : rt(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = Vl(
      e,
      t,
      n
    ), e;
  }
  function Nd(e, t, l, a) {
    return Ha(), t.flags |= 256, rt(e, t, l, a), t.child;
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
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Vt), e;
  }
  function zd(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, s;
    if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (pt.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ee) {
        if (n ? ca(t) : ra(), (e = Le) ? (e = Km(
          e,
          Pt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pl !== null ? { id: yl, overflow: xl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(e), l.return = t, t.child = l, dt = t, Le = null)) : e = null, e === null) throw ta(t);
        return Jr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (ra(), n = t.mode, u = Fi(
        { mode: "hidden", children: u },
        n
      ), a = Da(
        a,
        n,
        l,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = Jc(l), a.childLanes = Fc(
        e,
        s,
        l
      ), t.memoizedState = Wc, wu(null, a)) : (ca(t), $c(t, u));
    }
    var c = e.memoizedState;
    if (c !== null) {
      var o = c.dehydrated;
      if (o !== null)
        return W0(
          e,
          t,
          u,
          s,
          a,
          o,
          c,
          l
        );
    }
    return n ? (ra(), n = a.fallback, u = t.mode, c = e.child, o = c.sibling, a = Ul(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, o !== null ? n = Ul(o, n) : (n = Da(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, wu(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Jc(l) : (u = n.cachePool, u !== null ? (c = nt._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = mf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Fc(
      e,
      s,
      l
    ), t.memoizedState = Wc, wu(e.child, a)) : (ca(t), l = e.child, e = l.sibling, l = Ul(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function $c(e, t) {
    return t = Fi(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Fi(e, t) {
    return e = Ct(22, e, null, t), e.lanes = 0, e;
  }
  function $i(e, t, l) {
    return Va(t, e.child, null, l), e = $c(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function W0(e, t, l, a, n, u, s, c) {
    if (l)
      return t.flags & 256 ? (ca(t), t.flags &= -257, $i(
        e,
        t,
        c
      )) : t.memoizedState !== null ? (ra(), t.child = e.child, t.flags |= 128, null) : (ra(), u = n.fallback, s = t.mode, n = Fi(
        { mode: "visible", children: n.children },
        s
      ), u = Da(
        u,
        s,
        c,
        null
      ), u.flags |= 2, n.return = t, u.return = t, n.sibling = u, t.child = n, Va(t, e.child, null, c), n = t.child, n.memoizedState = Jc(c), n.childLanes = Fc(
        e,
        a,
        c
      ), t.memoizedState = Wc, wu(null, n));
    if (ca(t), Jr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, pu({ value: n, source: null, stack: null })), $i(
        e,
        t,
        c
      );
    }
    if (it || Ua(e, t, c, !1), a = (c & e.childLanes) !== 0, it || a) {
      if (sa.current !== null)
        return $i(
          e,
          t,
          c
        );
      if (a = qe, a !== null && (n = tu(
        a,
        c
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, Ca(e, n), Ut(a, e, n), Zc;
      return Wr(u) || vs(), $i(
        e,
        t,
        c
      );
    }
    return Wr(u) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Le = tl(u.nextSibling), dt = t, Ee = !0, ea = null, Pt = !1, e !== null && sf(t, e), t = $c(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Td(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ai(e.return, t, l);
  }
  function Ed(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Bi(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ii(e, t, l, a, n, u) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = u);
  }
  function Ic(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Pc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var s = pt.current;
    if (t.flags & 128)
      return Eu(t, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Eu(t, s), n === "backwards" && e !== null ? (Ic(e), rt(e, t, a, l), Ic(e)) : rt(e, t, a, l), a = Ee ? xu : 0, !c && e !== null && (e.flags & 128) !== 0)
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
        l = Ed(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Ic(t)), Ii(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Bi(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Ii(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Ii(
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
        l = Ed(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Ii(
          t,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return t.child;
  }
  function Md(e, t, l) {
    var a = t.pendingProps;
    return la(t, t.type, a.value), rt(e, t, a.children, l), t.child;
  }
  function Vl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), ma |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Ua(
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
      for (e = t.child, l = Ul(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Ul(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function er(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Oi(e)));
  }
  function J0(e, t, l) {
    switch (t.tag) {
      case 3:
        fl(t, t.stateNode.containerInfo), la(t, nt, e.memoizedState.cache), Ha();
        break;
      case 27:
      case 5:
        Zl(t);
        break;
      case 4:
        fl(t, t.stateNode.containerInfo);
        break;
      case 10:
        la(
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
            return ca(t), t.flags |= 128, null;
          a = Ua(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? zd(e, t, l) : (ca(t), e = Vl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        ca(t);
        break;
      case 19:
        if (t.flags & 128)
          return Pc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (Ua(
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
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Eu(t, pt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, pd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        la(t, nt, e.memoizedState.cache);
    }
    return Vl(e, t, l);
  }
  function Ad(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!er(e, l) && (t.flags & 128) === 0)
          return it = !1, J0(
            e,
            t,
            l
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, Ee && (t.flags & 1048576) !== 0 && uf(t, xu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ya(t.elementType), t.type = e, typeof e == "function")
            sc(e) ? (a = Xa(e, a), t.tag = 1, t = jd(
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
              } else if (n === F) {
                t.tag = 14, t = yd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === ne) {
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
        return a = t.type, n = Xa(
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
          if (fl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(f(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, bc(e, t), Tu(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, la(t, nt, a), a !== u.cache && hc(
            t,
            [nt],
            l,
            !0
          ), zu(), a = s.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Nd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Ft(
                Error(f(424)),
                t
              ), pu(n), t = Nd(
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
              for (Le = tl(e.firstChild), dt = t, Ee = !0, ea = null, Pt = !0, l = pf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ha(), a === n) {
              t = Vl(
                e,
                t,
                l
              );
              break e;
            }
            rt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Nn(e, t), e === null ? (l = eh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Ee || (t.stateNode = Dm(
          t.type,
          t.pendingProps,
          ot.current,
          t
        )) : t.memoizedState = eh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Zl(t), e === null && Ee && (a = t.stateNode = Fm(
          t.type,
          t.pendingProps,
          ot.current
        ), dt = t, Pt = !0, n = Le, ya(t.type) ? (Fr = n, Le = tl(a.firstChild)) : Le = n), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Nn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ee && ((n = a = Le) && (a = Lv(
          a,
          t.type,
          t.pendingProps,
          Pt
        ), a !== null ? (t.stateNode = a, dt = t, Le = tl(a.firstChild), Pt = !1, n = !0) : n = !1), n || ta(t)), Zl(t), n = t.type, u = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = u.children, qr(n, u) ? a = null : s !== null && qr(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = Mc(
          e,
          t,
          B0,
          null,
          null,
          l
        ), Vn._currentValue = n), Nn(e, t), rt(e, t, a, l), t.child;
      case 6:
        return e === null && Ee && ((e = l = Le) && (l = Xv(
          l,
          t.pendingProps,
          Pt
        ), l !== null ? (t.stateNode = l, dt = t, Le = null, e = !0) : e = !1), e || ta(t)), null;
      case 13:
        return zd(e, t, l);
      case 4:
        return fl(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Va(
          t,
          null,
          a,
          l
        ) : rt(e, t, a, l), t.child;
      case 11:
        return gd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Nn(e, t), rt(e, t, a, l), t.child;
      case 8:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Md(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ka(t), n = yt(n), a = a(n), t.flags |= 1, rt(e, t, a, l), t.child;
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
        return ka(t), a = yt(nt), e === null ? (n = yc(), n === null && (n = qe, u = vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, pc(t), la(t, nt, n)) : ((e.lanes & l) !== 0 && (bc(e, t), Tu(t, null, null, l), zu()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), la(t, nt, a)) : (a = u.cache, la(t, nt, a), a !== n.cache && hc(
          t,
          [nt],
          l,
          !0
        ))), rt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ee && Ei(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Nn(e, t), rt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(f(156, t.tag));
  }
  function Ll(e) {
    e.flags |= 4;
  }
  function tr(e, t, l, a, n) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = l === null ? nh(t, a) : nh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (om()) e.flags |= 8192;
        else
          throw qa = Hi, xc;
    } else e.flags &= -16777217;
  }
  function Od(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !uh(t))
      if (om()) e.flags |= 8192;
      else
        throw qa = Hi, xc;
  }
  function Pi(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? si() : 536870912, e.lanes |= t, An |= t);
  }
  function Cu(e, t) {
    if (!Ee)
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
  function Xe(e) {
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
    switch (oc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xe(t), null;
      case 1:
        return Xe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Gl(nt), al(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (yn(t) ? Ll(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, dc())), Xe(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (Ll(t), u !== null ? (Xe(t), Od(t, u)) : (Xe(t), tr(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (Ll(t), Xe(t), Od(t, u)) : (Xe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ll(t), Xe(t), tr(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if ($a(t), l = ot.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ll(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(f(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ge.current, yn(t) ? cf(t) : (e = Fm(n, a, l), t.stateNode = e, Ll(t));
        }
        return Xe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if ($a(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ll(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(f(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Ge.current, yn(t))
            cf(t);
          else {
            var s = Lu(
              ot.current
            );
            switch (u) {
              case 1:
                u = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = s.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            u[at] = t, u[vt] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                u.appendChild(s.stateNode);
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
            t.stateNode = u;
            e: switch (_t(u, n, a), n) {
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
            a && Ll(t);
          }
        }
        return Xe(t), t.subtreeFlags &= -33554433, tr(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Ll(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(f(166));
          if (e = ot.current, yn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = dt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[at] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Am(e.nodeValue, l)), e || ta(t, !0);
          } else
            e = Lu(e).createTextNode(
              a
            ), e[at] = t, t.stateNode = e;
        }
        return Xe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = yn(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(f(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(557));
              e[at] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), e = !1;
          } else
            l = dc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Gt(t), t) : (Gt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Xe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = yn(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(f(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[at] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), n = !1;
          } else
            n = dc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Gt(t), t) : (Gt(t), null);
        }
        return Gt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Pi(t, t.updateQueue), Xe(t), null);
      case 4:
        return al(), e === null && Ur(t.stateNode.containerInfo), t.flags |= 67108864, Xe(t), null;
      case 10:
        return Gl(t.type), Xe(t), null;
      case 19:
        if (Tc(t), a = t.memoizedState, a === null) return Xe(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Cu(a, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Bi(e), u !== null) {
                  for (t.flags |= 128, Cu(a, !1), e = u.updateQueue, t.updateQueue = e, Pi(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    lf(l, e), l = l.sibling;
                  return Eu(
                    t,
                    pt.current & 1 | 2
                  ), Ee && kl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Nt() > fs && (t.flags |= 128, n = !0, Cu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Bi(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Pi(t, e), Cu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !Ee)
                return Xe(t), null;
            } else
              2 * Nt() - a.renderingStartTime > fs && l !== 536870912 && (t.flags |= 128, n = !0, Cu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Nt(), e.sibling = null, u = pt.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Ee ? Eu(t, u) : (l = u, de(xt, t), de(pt, l), Tt === null && (Tt = t)), Ee && kl(t, a.treeForkCount), e;
        }
        return Xe(t), null;
      case 22:
      case 23:
        return Gt(t), Nc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), l = t.updateQueue, l !== null && Pi(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && w(Ga), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Gl(nt), Xe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Xe(t), null;
    }
    throw Error(f(156, t.tag));
  }
  function $0(e, t) {
    switch (oc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gl(nt), al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return $a(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Gt(t), t.alternate === null)
            throw Error(f(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Gt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(f(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Tc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return al(), null;
      case 10:
        return Gl(t.type), null;
      case 22:
      case 23:
        return Gt(t), Nc(), e !== null && w(Ga), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Gl(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wd(e, t) {
    switch (oc(t), t.tag) {
      case 3:
        Gl(nt), al();
        break;
      case 26:
      case 27:
      case 5:
        $a(t);
        break;
      case 4:
        al();
        break;
      case 31:
        t.memoizedState !== null && Gt(t);
        break;
      case 13:
        Gt(t);
        break;
      case 19:
        Tc(t);
        break;
      case 10:
        Gl(t.type);
        break;
      case 22:
      case 23:
        Gt(t), Nc(), e !== null && w(Ga);
        break;
      case 24:
        Gl(nt);
    }
  }
  function Du(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create, s = l.inst;
            a = u(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      ke(t, t.return, c);
    }
  }
  function oa(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, n = t;
              var o = l, g = c;
              try {
                g();
              } catch (b) {
                ke(
                  n,
                  o,
                  b
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (b) {
      ke(t, t.return, b);
    }
  }
  function Cd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        _f(t, l);
      } catch (a) {
        ke(e, e.return, a);
      }
    }
  }
  function Dd(e, t, l) {
    l.props = Xa(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      ke(e, t, a);
    }
  }
  function pl(e, t) {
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
            var n = e.stateNode, u = Hl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Ym(u)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Xt(e);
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
      ke(e, t, c);
    }
  }
  function bt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          ke(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          ke(e, t, n);
        }
      else l.current = null;
  }
  function es(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        Zm(
          e.stateNode,
          t[l]
        );
  }
  function Hd(e) {
    for (var t = e.return; t !== null && (ar(t) && Zm(e.stateNode, t.stateNode), !lr(t)); )
      t = t.return;
  }
  function Hu(e) {
    for (var t = e.return; t !== null && (ar(t) && Vv(e.stateNode, t.stateNode), !lr(t)); )
      t = t.return;
  }
  function lr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ar(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function nr(e) {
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
      ke(e, e.return, n);
    }
  }
  function ur(e, t, l) {
    try {
      var a = e.stateNode;
      jv(a, e.type, l, t), a[vt] = t;
    } catch (n) {
      ke(e, e.return, n);
    }
  }
  function Rd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ya(e.type) || e.tag === 4;
  }
  function ir(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Rd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ya(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function sr(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = gl)), es(e, a), De = !0;
    else if (n !== 4 && (n === 27 && (es(e, a), a = null, ya(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (sr(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        sr(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function ts(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), es(e, a), De = !0;
    else if (n !== 4 && (n === 27 && (es(e, a), a = null, ya(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (ts(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        ts(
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
      _t(t, a, l), t[at] = e, t[vt] = l;
    } catch (u) {
      ke(e, e.return, u);
    }
  }
  var ls = !1, Yt = null;
  function kd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ls = !0);
  }
  var bl = null;
  function Bd() {
    var e = bl;
    return bl = null, e;
  }
  var Dt = 0;
  function zn(e, t, l, a, n) {
    return Dt = 0, Gd(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Gd(e, t, l, a, n) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var c = Xr(s);
          a.push(c), c.view && (u = !0);
        } else
          u || Xr(s).view && (u = !0);
        ls = !0, Bm(
          s,
          Dt === 0 ? t : t + "_" + Dt,
          l
        ), Dt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Gd(
        e.child,
        t,
        l,
        a,
        n
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function _l(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Gm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || _l(
        e.child,
        t
      )), e = e.sibling;
  }
  function as(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (as(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(f(544));
          var l = t.name;
          t = Rl(t.default, t.share), t !== "none" && (zn(
            e,
            l,
            t,
            null,
            !1
          ) || _l(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function cr(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = Hl(a, l), u = Rl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? zn(e, n, u, null, !1) ? (as(e), l.paired || t || Dn(e, a.onEnter)) : _l(e.child, !1) : as(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        cr(e, t), e = e.sibling;
    else as(e);
  }
  function rr(e) {
    if (Yt !== null && Yt.size !== 0) {
      var t = Yt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var u = Rl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (zn(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, n.paired = u, u.paired = n, Dn(e, l.onShare)) : _l(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            rr(e);
          }
          e = e.sibling;
        }
    }
  }
  function or(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Hl(t, e.stateNode), a = Yt !== null ? Yt.get(l) : void 0, n = Rl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (zn(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Yt.delete(l), Dn(e, t.onShare)) : Dn(e, t.onExit) : _l(e.child, !1)), Yt !== null && rr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        or(e), e = e.sibling;
    else
      Yt !== null && rr(e);
  }
  function Yd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Hl(t, e.stateNode);
        t = Rl(t.default, t.update), e.flags &= -5, t !== "none" && zn(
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
  function fr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, _l(e.child, !1));
          }
          fr(e);
        }
        e = e.sibling;
      }
  }
  function ns(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, _l(e.child, !1), fr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ns(e), e = e.sibling;
    else fr(e);
  }
  function qd(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? _l(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && qd(e), e = e.sibling;
  }
  function dr(e, t, l, a, n, u, s) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (u !== null && Dt < u.length) {
          var g = u[Dt], b = Xr(o);
          (g.view || b.view) && (c = !0);
          var j;
          if (j = (e.flags & 4) === 0)
            if (b.clip) j = !0;
            else {
              j = g.rect;
              var h = b.rect;
              j = j.y !== h.y || j.x !== h.x || j.height !== h.height || j.width !== h.width;
            }
          j && (e.flags |= 4), b.abs ? b = !g.abs : (g = g.rect, b = b.rect, b = g.height !== b.height || g.width !== b.width), b && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Bm(
          o,
          Dt === 0 ? l : l + "_" + Dt,
          n
        ), c && (e.flags & 4) !== 0 || (bl === null && (bl = []), bl.push(
          o,
          Dt === 0 ? a : a + "_" + Dt,
          t.memoizedProps
        )), Dt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : dr(
        e,
        t.child,
        l,
        a,
        n,
        u,
        s
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Vd(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = Hl(l, a), u = Rl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var c = e.child;
        Dt = 0, n = dr(
          a,
          c,
          n,
          n,
          u,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && Dn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Vd(e);
      e = e.sibling;
    }
  }
  var mt = !1, Re = !1, Sl = !1, mr = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, ht = null, jl = !1, Ru = !1, us = !1, hr = !1;
  function I0(e, t, l) {
    if (e = e.containerInfo, Gr = Ln, e = Zo(e), ec(e)) {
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
            var u = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var c = 0, o = -1, g = -1, b = 0, j = 0, h = e, p = null;
            t: for (; ; ) {
              for (var R; h !== a || u !== 0 && h.nodeType !== 3 || (o = c + u), h !== s || n !== 0 && h.nodeType !== 3 || (g = c + n), h.nodeType === 3 && (c += h.nodeValue.length), (R = h.firstChild) !== null; )
                p = h, h = R;
              for (; ; ) {
                if (h === e) break t;
                if (p === a && ++b === u && (o = c), p === s && ++j === n && (g = c), (R = h.nextSibling) !== null) break;
                h = p, p = h.parentNode;
              }
              h = R;
            }
            a = o === -1 || g === -1 ? null : { start: o, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Yr = { focusedElem: e, selectionRange: a }, Ln = !1, l = (l & 335544064) === l, ht = t, t = l ? 9270 : 1024; ht !== null; ) {
      if (e = ht, l && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && or(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && kd(e), is(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && or(a), is(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && kd(e), is(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, ht = a) : (l && Yd(e), is(l));
      }
    }
    Yt = null;
  }
  function is(e) {
    for (; ht !== null; ) {
      var t = ht, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var s = Xa(
                t.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                s,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              ke(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Kr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Kr(a);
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
          l && a !== null && (l = Hl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = Rl(n.default, n.update), n !== "none" && zn(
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
        a.return = t.return, ht = a;
        break;
      }
      ht = t.return;
    }
  }
  function Xd(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Nl(e, l), a & 4 && Du(5, l);
        break;
      case 1:
        if (Nl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              ke(l, l.return, s);
            }
          else {
            var n = Xa(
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
              ke(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Cd(l), a & 512 && pl(l, l.return);
        break;
      case 3:
        if (Nl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            _f(e, t);
          } catch (s) {
            ke(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ud(l);
      case 26:
      case 5:
        Nl(e, l), t === null && a & 4 && nr(l), a & 512 && pl(l, l.return);
        break;
      case 12:
        Nl(e, l);
        break;
      case 31:
        Nl(e, l), a & 4 && Wd(e, l);
        break;
      case 13:
        Nl(e, l), a & 4 && Jd(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ov.bind(
          null,
          l
        ), Qv(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || mt, !a) {
          var u = t !== null && t.memoizedState !== null || Re;
          t = mt, n = Re, mt = a, (Re = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), cl(
            e,
            l,
            a
          )) : Nl(e, l), mt = t, Re = n;
        }
        break;
      case 30:
        Nl(e, l), a & 512 && pl(l, l.return);
        break;
      case 7:
        a & 512 && pl(l, l.return);
      default:
        Nl(e, l);
    }
  }
  function vr(e, t) {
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
            var n = e.stateNode, u = e.memoizedProps.style, s = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (o) {
          ke(e, e.return, o);
        }
        gr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, De = !0;
        } catch (o) {
          ke(e, e.return, o);
        }
        break;
      case 18:
        try {
          var c = e.stateNode;
          t ? km(c, !0) : km(e.stateNode, !1);
        } catch (o) {
          ke(e, e.return, o);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && vr(e, t);
        break;
      default:
        vr(e, t);
    }
  }
  function gr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              Qd(l, a);
              break e;
            case 22:
              l.memoizedState === null && gr(l, a);
              break e;
            default:
              gr(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Zd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Zd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Aa(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Ht = !1;
  function il(e, t, l) {
    for (l = l.child; l !== null; )
      Kd(e, t, l), l = l.sibling;
  }
  function Kd(e, t, l) {
    if (zt && typeof zt.onCommitFiberUnmount == "function")
      try {
        zt.onCommitFiberUnmount(Kl, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Re || bt(l, t), il(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Re && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Re || bt(l, t), Hu(l);
        var a = Ke, n = Ht;
        ya(l.type) && (Ke = l.stateNode, Ht = !1), il(
          e,
          t,
          l
        ), $m(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ke = a, Ht = n;
        break;
      case 5:
        Re || bt(l, t), Hu(l);
      case 6:
        if (l.tag === 6 && Hu(l), a = Ke, n = Ht, Ke = null, il(
          e,
          t,
          l
        ), Ke = a, Ht = n, Ke !== null)
          if (Ht)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(l.stateNode), De = !0;
            } catch (u) {
              ke(
                l,
                t,
                u
              );
            }
          else
            try {
              Ke.removeChild(l.stateNode), De = !0;
            } catch (u) {
              ke(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        Ke !== null && (Ht ? (e = Ke, Um(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Xn(e)) : Um(Ke, l.stateNode));
        break;
      case 4:
        a = Ke, n = Ht, Ke = l.stateNode.containerInfo, Ht = !0, il(
          e,
          t,
          l
        ), Ke = a, Ht = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        oa(2, l, t), Re || oa(4, l, t), il(
          e,
          t,
          l
        );
        break;
      case 1:
        Re || (bt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
          l,
          t,
          a
        )), il(
          e,
          t,
          l
        );
        break;
      case 21:
        il(
          e,
          t,
          l
        );
        break;
      case 22:
        Re = (a = Re) || l.memoizedState !== null, il(
          e,
          t,
          l
        ), Re = a;
        break;
      case 30:
        bt(l, t), il(
          e,
          t,
          l
        );
        break;
      case 7:
        Re || bt(l, t), il(
          e,
          t,
          l
        );
        break;
      default:
        il(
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
        Xn(e);
      } catch (l) {
        ke(t, t.return, l);
      }
    }
  }
  function Jd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Xn(e);
      } catch (l) {
        ke(t, t.return, l);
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
  function ss(e, t) {
    var l = P0(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = fv.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function At(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], s = e, c = t, o = c;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (ya(o.type)) {
                Ke = o.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              Ke = o.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              Ke = o.stateNode.containerInfo, Ht = !0;
              break e;
          }
          o = o.return;
        }
        if (Ke === null) throw Error(f(160));
        Kd(s, c, u), Ke = null, Ht = !1, s = u.alternate, s !== null && (s.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Fd(t, e, l), t = t.sibling;
  }
  var sl = null;
  function Fd(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var s = a[u];
            s.ref.impl = s.nextImpl;
          }
        At(t, e, l), Ot(e), n & 4 && (oa(3, e, e.return), Du(3, e), oa(5, e, e.return));
        break;
      case 1:
        At(t, e, l), Ot(e), n & 512 && (Re || a === null || bt(a, a.return)), n & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (u = sl, At(t, e, l), Ot(e), n & 512 && (Re || a === null || bt(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = Dm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Jl] || a[at] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), _t(a, t, l), a[at] = e, tt(a), t = a;
                        break e;
                      case "link":
                        if (u = ah(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < u.length; s++)
                            if (a = u[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), _t(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = ah(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < u.length; s++)
                            if (a = u[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), _t(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, t));
                    }
                    a[at] = e, tt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                mt || eo(u, e.type, e.stateNode);
            else
              e.stateNode = lh(
                u,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || Re || t.parentNode.removeChild(t)) : n.count--, l === null ? mt || eo(u, e.type, e.stateNode) : lh(u, l, e.memoizedProps)) : l === null && e.stateNode !== null && ur(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        At(t, e, l), Ot(e), n & 512 && (Re || a === null || bt(a, a.return)), a !== null && n & 4 && ur(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Sl, Sl = !1, At(t, e, l), Sl = u, Ot(e), n & 512 && (Re || a === null || bt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            sn(t, ""), De = !0;
          } catch (b) {
            ke(e, e.return, b);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, ur(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (mr = !0);
        break;
      case 6:
        if (At(t, e, l), Ot(e), n & 4) {
          if (e.stateNode === null)
            throw Error(f(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, De = !0;
          } catch (b) {
            ke(e, e.return, b);
          }
        }
        break;
      case 3:
        if (De = !1, Ss = null, u = sl, sl = Xu(t.containerInfo), At(t, e, l), sl = u, Ot(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Xn(t.containerInfo);
          } catch (b) {
            ke(e, e.return, b);
          }
        mr && (mr = !1, $d(e)), De = !1;
        break;
      case 4:
        n = Sl, Sl = mt, a = go(), u = sl, sl = Xu(
          e.stateNode.containerInfo
        ), At(t, e, l), Ot(e), sl = u, De && Ru && (us = !0), De = a, Sl = n;
        break;
      case 12:
        At(t, e, l), Ot(e);
        break;
      case 31:
        At(t, e, l), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ss(e, t)));
        break;
      case 13:
        At(t, e, l), Ot(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (os = Nt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ss(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var c = mt, o = Re, g = Sl;
        mt = c || u, Sl = g || u, Re = o || s, At(t, e, l), Re = o, Sl = g, mt = c, Ot(e), n & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || s || mt || Re || (t = s || Re, l = mt, a = Re, mt = u || mt, Re = t, fa(e, 2), mt = l, Re = a), !u && Sl || vr(e, u)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, ss(e, l))));
        break;
      case 19:
        At(t, e, l), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ss(e, t)));
        break;
      case 30:
        n & 512 && (Re || a === null || bt(a, a.return)), n = go(), u = Ru, s = (l & 335544064) === l, c = e.memoizedProps, Ru = s && Rl(
          c.default,
          c.update
        ) !== "none", At(t, e, l), Ot(e), s && a !== null && De && (e.flags |= 4), Ru = u, De = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Re || a === null || bt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        At(t, e, l), Ot(e);
    }
  }
  function Ot(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Rd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (ar(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (lr(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, o = ir(e);
            ts(
              e,
              o,
              c,
              s
            );
            break;
          case 5:
            var g = l.stateNode;
            l.flags & 32 && (sn(g, ""), l.flags &= -33);
            var b = ir(e);
            ts(
              e,
              b,
              g,
              s
            );
            break;
          case 3:
          case 4:
            var j = l.stateNode.containerInfo, h = ir(e);
            sr(
              e,
              h,
              j,
              s
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (p) {
        ke(e, e.return, p);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function $d(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        $d(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ln = !0, t.reset(), Ln = !1), e = e.sibling;
      }
  }
  function Tn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Id(t, e), t = t.sibling;
    else Vd(t);
  }
  function Id(e, t) {
    var l = e.alternate;
    if (l === null) cr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (hr = jl = !1, Bd(), Tn(t, e), !jl && !us) {
            if (e = bl, e !== null)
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
            )), hr = !0;
          }
          bl = null;
          break;
        case 5:
          Tn(t, e);
          break;
        case 4:
          a = jl, jl = !1, Tn(t, e), jl && (us = !0), jl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? cr(e, !1) : Tn(t, e));
          break;
        case 30:
          a = jl, n = Bd(), jl = !1, Tn(t, e), jl && (e.flags |= 4);
          var u = e.memoizedProps, s = e.stateNode;
          t = Hl(u, s), s = Hl(l.memoizedProps, s);
          var c = Rl(u.default, u.update);
          c === "none" ? t = !1 : (u = l.memoizedState, l.memoizedState = null, l = e.child, Dt = 0, t = dr(
            e,
            l,
            t,
            s,
            c,
            u,
            !0
          ), Dt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Dn(
            e,
            e.memoizedProps.onUpdate
          ), bl = n) : n !== null && (n.push.apply(n, bl), bl = n), jl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Tn(t, e);
      }
  }
  function Nl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Xd(e, t.alternate, t), t = t.sibling;
  }
  function fa(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          oa(4, l, l.return), fa(
            l,
            a
          );
          break;
        case 1:
          bt(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Dd(
            l,
            l.return,
            n
          ), fa(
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
          bt(l, l.return), l.tag !== 5 && l.tag !== 27 || Hu(l), fa(
            l,
            a
          );
          break;
        case 6:
          Hu(l);
          break;
        case 26:
          bt(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Re || n.parentNode.removeChild(n), fa(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && fa(
            l,
            a
          );
          break;
        case 30:
          bt(l, l.return), fa(
            l,
            a
          );
          break;
        case 7:
          bt(l, l.return);
        default:
          fa(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function cl(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, s = u.flags, c = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          cl(
            n,
            u,
            l
          ), Du(4, u);
          break;
        case 1:
          if (cl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              ke(a, a.return, b);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var g = n.shared.hiddenCallbacks;
              if (g !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < g.length; n++)
                  bf(g[n], o);
            } catch (b) {
              ke(a, a.return, b);
            }
          }
          c && s & 64 && Cd(u), pl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Ud(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Hd(u), cl(
            n,
            u,
            l
          ), c && a === null && s & 4 && nr(u), pl(u, u.return);
          break;
        case 6:
          Hd(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || mt || eo(
            Xu(o.ownerDocument),
            u.type,
            o
          ), cl(
            n,
            u,
            l
          ), c && a === null && s & 4 && nr(u), pl(u, u.return);
          break;
        case 12:
          cl(
            n,
            u,
            l
          );
          break;
        case 31:
          cl(
            n,
            u,
            l
          ), c && s & 4 && Wd(n, u);
          break;
        case 13:
          cl(
            n,
            u,
            l
          ), c && s & 4 && Jd(n, u);
          break;
        case 22:
          u.memoizedState === null && cl(
            n,
            u,
            l
          ), pl(u, u.return);
          break;
        case 30:
          cl(
            n,
            u,
            l
          ), pl(u, u.return);
          break;
        case 7:
          pl(u, u.return);
        default:
          cl(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function yr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && bu(l));
  }
  function xr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && bu(e));
  }
  function el(e, t, l, a) {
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
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && ns(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        el(
          e,
          t,
          l,
          a
        ), u & 2048 && Du(9, t);
        break;
      case 1:
        el(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        el(
          e,
          t,
          l,
          a
        ), n && hr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && bu(u)));
        break;
      case 12:
        if (u & 2048) {
          el(
            e,
            t,
            l,
            a
          ), u = t.stateNode;
          try {
            var s = t.memoizedProps, c = s.id, o = s.onPostCommit;
            typeof o == "function" && o(
              c,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (g) {
            ke(t, t.return, g);
          }
        } else
          el(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        el(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        el(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, c = t.alternate, t.memoizedState !== null ? (n && c !== null && c.memoizedState === null && ns(c), s._visibility & 2 ? el(
          e,
          t,
          l,
          a
        ) : Uu(
          e,
          t
        )) : (n && c !== null && c.memoizedState !== null && ns(t), s._visibility & 2 ? el(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, En(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && yr(c, t);
        break;
      case 24:
        el(
          e,
          t,
          l,
          a
        ), u & 2048 && xr(t.alternate, t);
        break;
      case 30:
        n && (u = t.alternate, u !== null && (_l(u.child, !0), _l(t.child, !0))), el(
          e,
          t,
          l,
          a
        );
        break;
      default:
        el(
          e,
          t,
          l,
          a
        );
    }
  }
  function En(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, s = t, c = l, o = a, g = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          En(
            u,
            s,
            c,
            o,
            n
          ), Du(8, s);
          break;
        case 23:
          break;
        case 22:
          var b = s.stateNode;
          s.memoizedState !== null ? b._visibility & 2 ? En(
            u,
            s,
            c,
            o,
            n
          ) : Uu(
            u,
            s
          ) : (b._visibility |= 2, En(
            u,
            s,
            c,
            o,
            n
          )), n && g & 2048 && yr(
            s.alternate,
            s
          );
          break;
        case 24:
          En(
            u,
            s,
            c,
            o,
            n
          ), n && g & 2048 && xr(s.alternate, s);
          break;
        default:
          En(
            u,
            s,
            c,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Uu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Uu(l, a), n & 2048 && yr(
              a.alternate,
              a
            );
            break;
          case 24:
            Uu(l, a), n & 2048 && xr(a.alternate, a);
            break;
          default:
            Uu(l, a);
        }
        t = t.sibling;
      }
  }
  var Qa = 8192;
  function Za(e, t, l) {
    if (e.subtreeFlags & Qa)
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
        Za(
          e,
          t,
          l
        ), e.flags & Qa && (e.memoizedState !== null ? ug(
          l,
          sl,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && sh(l, e)));
        break;
      case 5:
        Za(
          e,
          t,
          l
        ), e.flags & Qa && (e = e.stateNode, (t & 335544128) === t && sh(l, e));
        break;
      case 3:
      case 4:
        var a = sl;
        sl = Xu(e.stateNode.containerInfo), Za(
          e,
          t,
          l
        ), sl = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Qa, Qa = 16777216, Za(
          e,
          t,
          l
        ), Qa = a) : Za(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Qa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Yt === null && (Yt = /* @__PURE__ */ new Map()), Yt.set(a, n);
        }
        Za(
          e,
          t,
          l
        );
        break;
      default:
        Za(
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
  function ku(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ht = a, am(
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
        ku(e), e.flags & 2048 && oa(9, e, e.return);
        break;
      case 3:
        ku(e);
        break;
      case 12:
        ku(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, cs(e)) : ku(e);
        break;
      default:
        ku(e);
    }
  }
  function cs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ht = a, am(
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
          oa(8, t, t.return), cs(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, cs(t));
          break;
        default:
          cs(t);
      }
      e = e.sibling;
    }
  }
  function am(e, t) {
    for (; ht !== null; ) {
      var l = ht;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          oa(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          bu(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, ht = a;
      else
        e: for (l = e; ht !== null; ) {
          a = ht;
          var n = a.sibling, u = a.return;
          if (Zd(a), a === l) {
            ht = null;
            break e;
          }
          if (n !== null) {
            n.return = u, ht = n;
            break e;
          }
          ht = u;
        }
    }
  }
  var ev = {
    getCacheForType: function(e) {
      var t = yt(nt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(nt).controller.signal;
    }
  }, tv = typeof WeakMap == "function" ? WeakMap : Map, He = 0, qe = null, Me = null, Oe = 0, Ue = 0, qt = null, da = !1, Mn = !1, pr = !1, Xl = 0, Pe = 0, ma = 0, Ka = 0, rs = 0, Vt = 0, An = 0, Bu = null, Rt = null, br = !1, os = 0, nm = 0, fs = 1 / 0, ds = null, ha = null, Fe = 0, rl = null, Wa = null, zl = 0, _r = 0, Sr = null, um = null, On = null, wn = null, Cn = null, Gu = 0, ms = null;
  function Lt() {
    return (He & 2) !== 0 && Oe !== 0 ? Oe & -Oe : C.T !== null ? Cr() : lu();
  }
  function im() {
    if (Vt === 0)
      if ((Oe & 536870912) === 0 || Ee) {
        var e = Ta;
        Ta <<= 1, (Ta & 3932160) === 0 && (Ta = 262144), Vt = e;
      } else Vt = 536870912;
    return e = xt.current, e !== null && (e.flags |= 32), Vt;
  }
  function Dn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Ym(
        Hl(e.memoizedProps, l)
      )), wn === null && (wn = []), wn.push(t.bind(null, a));
    }
  }
  function Ut(e, t, l) {
    (e === qe && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Hn(e, 0), va(
      e,
      Oe,
      Vt,
      !1
    )), Wl(e, l), ((He & 2) === 0 || e !== qe) && (e === qe && ((He & 2) === 0 && (Ka |= l), Pe === 4 && va(
      e,
      Oe,
      Vt,
      !1
    )), Tl(e));
  }
  function sm(e, t, l) {
    if ((He & 6) !== 0) throw Error(f(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ct(e, t), n = a ? nv(e, t) : Nr(e, t, !0), u = a;
    do {
      if (n === 0) {
        Mn && !a && va(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !lv(l)) {
          n = Nr(e, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var c = e;
              n = Bu;
              var o = c.current.memoizedState.isDehydrated;
              if (o && (Hn(c, s).flags |= 256), s = Nr(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (pr && !o) {
                  c.errorRecoveryDisabledLanes |= u, Ka |= u, n = 4;
                  break e;
                }
                u = Rt, Rt = n, u !== null && (Rt === null ? Rt = u : Rt.push.apply(
                  Rt,
                  u
                ));
              }
              n = s;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Hn(e, 0), va(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              va(
                a,
                t,
                Vt,
                !da
              );
              break e;
            case 2:
              Rt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((t & 62914560) === t && (n = os + 300 - Nt(), 10 < n)) {
            if (va(
              a,
              t,
              Vt,
              !da
            ), wt(a, 0, !0) !== 0) break e;
            zl = t, a.timeoutHandle = Lr(
              cm.bind(
                null,
                a,
                l,
                Rt,
                ds,
                br,
                t,
                Vt,
                Ka,
                An,
                da,
                u,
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
            Rt,
            ds,
            br,
            t,
            Vt,
            Ka,
            An,
            da,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Tl(e);
  }
  function cm(e, t, l, a, n, u, s, c, o, g, b, j, h, p) {
    e.timeoutHandle = -1;
    var R = t.subtreeFlags, I = (u & 335544064) === u;
    if (j = null, (I || R & 8192 || (R & 16785408) === 16785408) && (j = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: gl
    }, Yt = null, em(
      t,
      u,
      j
    ), I && (R = j, I = e.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (R.count++, R.waitingForViewTransition = !0, R = Ku.bind(R), I.finished.then(R, R))), R = (u & 62914560) === u ? os - Nt() : (u & 4194048) === u ? nm - Nt() : 0, R = ig(
      j,
      R
    ), R !== null)) {
      zl = u, e.cancelPendingCommit = R(
        gm.bind(
          null,
          e,
          t,
          u,
          l,
          a,
          n,
          s,
          c,
          o,
          g,
          b,
          j,
          null,
          h,
          p
        )
      ), va(e, u, s, !g);
      return;
    }
    gm(
      e,
      t,
      u,
      l,
      a,
      n,
      s,
      c,
      o,
      g,
      b,
      j
    );
  }
  function lv(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Bt(u(), n)) return !1;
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
  function va(e, t, l, a) {
    t = $e(e, t), t &= ~rs, t &= ~Ka, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - ft(n), s = 1 << u;
      a[u] = -1, n &= ~s;
    }
    l !== 0 && Pn(e, l, t);
  }
  function hs() {
    return (He & 6) === 0 ? (Yu(0), !1) : !0;
  }
  function jr() {
    if (Me !== null) {
      if (Ue === 0)
        var e = Me.return;
      else
        e = Me, Bl = Ra = null, wc(e), bn = null, ju = 0, e = Me;
      for (; e !== null; )
        wd(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function Hn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Tv(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), zl = 0, jr(), qe = e, Me = l = Ul(e.current, null), Oe = t, Ue = 0, qt = null, da = !1, Mn = ct(e, t), pr = !1, An = Vt = rs = Ka = ma = Pe = 0, Rt = Bu = null, br = !1, Xl = $e(e, t), Si(), l;
  }
  function rm(e, t) {
    Se = null, C.H = Ki, t === pn || t === Di ? (t = gf(), Ue = 3) : t === xc ? (t = gf(), Ue = 4) : Ue = t === Zc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, qt = t, Me === null && (Pe = 1, Wi(
      e,
      Ft(t, e.current)
    ));
  }
  function om() {
    var e = xt.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? Tt === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === Tt : !1;
  }
  function fm() {
    var e = C.H;
    return C.H = Ki, e === null ? Ki : e;
  }
  function dm() {
    var e = C.A;
    return C.A = ev, e;
  }
  function vs() {
    Pe = 4, da || (Oe & 4194048) !== Oe && xt.current !== null || (Mn = !0), (ma & 134217727) === 0 && (Ka & 134217727) === 0 || qe === null || va(
      qe,
      Oe,
      Vt,
      !1
    );
  }
  function Nr(e, t, l) {
    var a = He;
    He |= 2;
    var n = fm(), u = dm();
    (qe !== e || Oe !== t) && (ds = null, Hn(e, t)), t = !1;
    var s = Pe;
    e: do
      try {
        if (Ue !== 0 && Me !== null) {
          var c = Me, o = qt;
          switch (Ue) {
            case 8:
              jr(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              xt.current === null && (t = !0);
              var g = Ue;
              if (Ue = 0, qt = null, Rn(e, c, o, g), l && Mn) {
                s = 0;
                break e;
              }
              break;
            default:
              g = Ue, Ue = 0, qt = null, Rn(e, c, o, g);
          }
        }
        av(), s = Pe;
        break;
      } catch (b) {
        rm(e, b);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Bl = Ra = null, He = a, C.H = n, C.A = u, Me === null && (qe = null, Oe = 0, Si()), s;
  }
  function av() {
    for (; Me !== null; ) mm(Me);
  }
  function nv(e, t) {
    var l = He;
    He |= 2;
    var a = fm(), n = dm();
    qe !== e || Oe !== t ? (ds = null, fs = Nt() + 500, Hn(e, t)) : Mn = ct(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && Me !== null) {
          t = Me;
          var u = qt;
          t: switch (Ue) {
            case 1:
              Ue = 0, qt = null, Rn(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (hf(u)) {
                Ue = 0, qt = null, hm(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || qe !== e || (Ue = 7), Tl(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              hf(u) ? (Ue = 0, qt = null, hm(t)) : (Ue = 0, qt = null, Rn(e, t, u, 7));
              break;
            case 5:
              var s = null;
              switch (Me.tag) {
                case 26:
                  s = Me.memoizedState;
                case 5:
                case 27:
                  var c = Me;
                  if (s ? uh(s) : c.stateNode.complete) {
                    Ue = 0, qt = null;
                    var o = c.sibling;
                    if (o !== null) Me = o;
                    else {
                      var g = c.return;
                      g !== null ? (Me = g, gs(g)) : Me = null;
                    }
                    break t;
                  }
              }
              Ue = 0, qt = null, Rn(e, t, u, 5);
              break;
            case 6:
              Ue = 0, qt = null, Rn(e, t, u, 6);
              break;
            case 8:
              jr(), Pe = 6;
              break e;
            default:
              throw Error(f(462));
          }
        }
        uv();
        break;
      } catch (b) {
        rm(e, b);
      }
    while (!0);
    return Bl = Ra = null, C.H = a, C.A = n, He = l, Me !== null ? 0 : (qe = null, Oe = 0, Si(), Pe);
  }
  function uv() {
    for (; Me !== null && !Us(); )
      mm(Me);
  }
  function mm(e) {
    var t = Ad(e.alternate, e, Xl);
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : Me = t;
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
          Oe
        );
        break;
      case 11:
        t = Sd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Oe
        );
        break;
      case 5:
        wc(t);
        var a = t;
        a === dt && (Ee ? (Mi(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (Mi(a), Ee = !0));
      default:
        wd(l, t), t = Me = lf(t, Xl), t = Ad(l, t, Xl);
    }
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : Me = t;
  }
  function Rn(e, t, l, a) {
    Bl = Ra = null, wc(t), bn = null, ju = 0;
    var n = t.return;
    try {
      if (Z0(
        e,
        n,
        t,
        l,
        Oe
      )) {
        Pe = 1, Wi(
          e,
          Ft(l, e.current)
        ), Me = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Me = n, u;
      Pe = 1, Wi(
        e,
        Ft(l, e.current)
      ), Me = null;
      return;
    }
    t.flags & 32768 ? (Ee || a === 1 ? e = !0 : Mn || (Oe & 536870912) !== 0 ? e = !1 : (da = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = xt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), vm(t, e)) : gs(t);
  }
  function gs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        vm(
          t,
          da
        );
        return;
      }
      e = t.return;
      var l = F0(
        t.alternate,
        t,
        Xl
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
    Pe === 0 && (Pe = 5);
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
    Pe = 6, Me = null;
  }
  function gm(e, t, l, a, n, u, s, c, o, g, b, j) {
    e.cancelPendingCommit = null;
    do
      ys();
    while (Fe !== 0);
    if ((He & 6) !== 0) throw Error(f(327));
    if (t !== null) {
      if (t === e.current) throw Error(f(177));
      e === qe && (Me = qe = null, Oe = 0), Wa = t, rl = e, zl = l, Sr = n, um = a, iv(
        e,
        t,
        l,
        s,
        c,
        o,
        j
      );
    }
  }
  function iv(e, t, l, a, n, u, s) {
    var c = t.lanes | t.childLanes;
    if (_r = c, c |= uc, ci(
      e,
      l,
      c,
      a,
      n,
      u
    ), wn = null, (l & 335544064) === l ? (Cn = H0(e), a = 10262) : (Cn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, dv(Na, function() {
      return Mr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ls = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = C.T, C.T = null, n = P.p, P.p = 2, u = He, He |= 4;
      try {
        I0(e, t, l);
      } finally {
        He = u, P.p = n, C.T = a;
      }
    }
    Fe = 1, ls ? On = Cv(
      s,
      e.containerInfo,
      Cn,
      zr,
      Tr,
      cv,
      Er,
      Mr,
      sv
    ) : (zr(), Tr(), Er());
  }
  function sv(e) {
    if (Fe !== 0) {
      var t = rl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function cv() {
    Fe === 3 && (Fe = 0, Id(Wa, rl), Fe = 4);
  }
  function zr() {
    if (Fe === 1) {
      Fe = 0;
      var e = rl, t = Wa, l = zl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = C.T, C.T = null;
        var n = P.p;
        P.p = 2;
        var u = He;
        He |= 4;
        try {
          Ru = us = !1, Fd(t, e, l), l = Yr;
          var s = Zo(e.containerInfo), c = l.focusedElem, o = l.selectionRange;
          if (s !== c && c && c.ownerDocument && Qo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (o !== null && ec(c)) {
              var g = o.start, b = o.end;
              if (b === void 0 && (b = g), "selectionStart" in c)
                c.selectionStart = g, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var j = c.ownerDocument || document, h = j && j.defaultView || window;
                if (h.getSelection) {
                  var p = h.getSelection(), R = c.textContent.length, I = Math.min(o.start, R), je = o.end === void 0 ? I : Math.min(o.end, R);
                  !p.extend && I > je && (s = je, je = I, I = s);
                  var v = Xo(
                    c,
                    I
                  ), m = Xo(
                    c,
                    je
                  );
                  if (v && m && (p.rangeCount !== 1 || p.anchorNode !== v.node || p.anchorOffset !== v.offset || p.focusNode !== m.node || p.focusOffset !== m.offset)) {
                    var y = j.createRange();
                    y.setStart(v.node, v.offset), p.removeAllRanges(), I > je ? (p.addRange(y), p.extend(m.node, m.offset)) : (y.setEnd(m.node, m.offset), p.addRange(y));
                  }
                }
              }
            }
            for (j = [], p = c; p = p.parentNode; )
              p.nodeType === 1 && j.push({
                element: p,
                left: p.scrollLeft,
                top: p.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < j.length; c++) {
              var S = j[c];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          Ln = !!Gr, Yr = Gr = null;
        } finally {
          He = u, P.p = n, C.T = a;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Tr() {
    if (Fe === 2) {
      Fe = 0;
      var e = rl, t = Wa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = C.T, C.T = null;
        var a = P.p;
        P.p = 2;
        var n = He;
        He |= 4;
        try {
          Xd(e, t.alternate, t);
        } finally {
          He = n, P.p = a, C.T = l;
        }
      }
      Fe = 3;
    }
  }
  function Er() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = On;
      On = null, en();
      var t = rl, l = Wa, a = zl, n = um, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Fe = 5 : (Fe = 0, Wa = rl = null, ym(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (ha = null), nn(a), l = l.stateNode, zt && typeof zt.onCommitFiberRoot == "function")
        try {
          zt.onCommitFiberRoot(
            Kl,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = C.T, u = P.p, P.p = 2, C.T = null;
        try {
          for (var s = t.onRecoverableError, c = 0; c < n.length; c++) {
            var o = n[c];
            s(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          C.T = l, P.p = u;
        }
      }
      if (n = wn, s = Cn, Cn = null, n !== null && (wn = null, s === null && (s = []), e !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (zl & 3) !== 0 && ys(), Tl(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === ms ? Gu++ : (Gu = 0, ms = t) : (Gu = 0, ms = null), Yu(0);
    }
  }
  function ym(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, bu(t)));
  }
  function ys() {
    return On !== null && (On.skipTransition(), On = null), zr(), Tr(), Er(), Mr();
  }
  function Mr() {
    if (Fe !== 5) return !1;
    var e = rl, t = _r;
    _r = 0;
    var l = nn(zl), a = C.T, n = P.p;
    try {
      P.p = 32 > l ? 32 : l, C.T = null, l = Sr, Sr = null;
      var u = rl, s = zl;
      if (Fe = 0, Wa = rl = null, zl = 0, (He & 6) !== 0) throw Error(f(331));
      var c = He;
      if (He |= 4, lm(u.current), Pd(
        u,
        u.current,
        s,
        l
      ), He = c, Yu(0, !1), zt && typeof zt.onPostCommitFiberRoot == "function")
        try {
          zt.onPostCommitFiberRoot(Kl, u);
        } catch {
        }
      return !0;
    } finally {
      P.p = n, C.T = a, ym(e, t);
    }
  }
  function xm(e, t, l) {
    t = Ft(l, t), t = Qc(e.stateNode, t, 2), e = ia(e, t, 2), e !== null && (Wl(e, 2), Tl(e));
  }
  function ke(e, t, l) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ha === null || !ha.has(a))) {
            e = Ft(l, e), l = hd(2), a = ia(t, l, 2), a !== null && (vd(
              l,
              a,
              t,
              e
            ), Wl(a, 2), Tl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ar(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new tv();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (pr = !0, n.add(l), e = rv.bind(null, e, t, l), t.then(e, e));
  }
  function rv(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (Oe & l) === l && ((Pe === 4 || Pe === 3 && (Oe & 62914560) === Oe && 300 > Nt() - os) && (He & 2) === 0 ? Hn(e, 0) : rs |= l, An === Oe && (An = 0)), Tl(e);
  }
  function pm(e, t) {
    t === 0 && (t = si()), e = Ca(e, t), e !== null && (Wl(e, t), Tl(e));
  }
  function ov(e) {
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
    return ml(e, t);
  }
  var Un = null, kn = null, Or = !1, xs = !1, wr = !1, ga = 0;
  function Tl(e) {
    e !== kn && e.next === null && (kn === null ? Un = kn = e : kn = kn.next = e), xs = !0, Or || (Or = !0, hv());
  }
  function Yu(e, t) {
    if (!wr && xs) {
      wr = !0;
      do
        for (var l = !1, a = Un; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var s = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - ft(42 | e) + 1) - 1, u &= n & ~(s & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, jm(a, u));
          } else
            u = Oe, u = wt(
              a,
              a === qe ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || ct(a, u) || (l = !0, jm(a, u));
          a = a.next;
        }
      while (l);
      wr = !1;
    }
  }
  function mv() {
    bm();
  }
  function bm() {
    xs = Or = !1;
    var e = 0;
    ga !== 0 && zv() && (e = ga);
    for (var t = Nt(), l = null, a = Un; a !== null; ) {
      var n = a.next, u = _m(a, t);
      u === 0 ? (a.next = null, l === null ? Un = n : l.next = n, n === null && (kn = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (xs = !0)), a = n;
    }
    Fe !== 0 && Fe !== 5 || Yu(e), ga !== 0 && (ga = 0);
  }
  function _m(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var s = 31 - ft(u), c = 1 << s, o = n[s];
      o === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[s] = In(c, t)) : o <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = qe, l = Oe, l = wt(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Pa(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || ct(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Pa(a), nn(l)) {
        case 2:
        case 8:
          l = Fn;
          break;
        case 32:
          l = Na;
          break;
        case 268435456:
          l = $n;
          break;
        default:
          l = Na;
      }
      return a = Sm.bind(null, e), l = ml(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Pa(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Sm(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (ys() && e.callbackNode !== l)
      return null;
    var a = Oe;
    return a = wt(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (sm(e, a, t), _m(e, Nt()), e.callbackNode != null && e.callbackNode === l ? Sm.bind(null, e) : null);
  }
  function jm(e, t) {
    if (ys()) return null;
    sm(e, t, !0);
  }
  function hv() {
    Ev(function() {
      (He & 6) !== 0 ? ml(
        Jn,
        mv
      ) : bm();
    });
  }
  function Cr() {
    if (ga === 0) {
      var e = Ba;
      e === 0 && (e = za, za <<= 1, (za & 261888) === 0 && (za = 256)), ga = e;
    }
    return ga;
  }
  function Nm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : hi(e);
  }
  function vv(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = Nm(
        (n[vt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[vt] || null) ? Nm(t.formAction) : s.getAttribute("formAction"), t !== null && (u = t, s = null));
      var c = new xi(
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
                if (ga !== 0) {
                  var o = new FormData(n, s);
                  Yc(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), o = new FormData(n, s), Yc(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Dr = 0; Dr < nc.length; Dr++) {
    var Hr = nc[Dr], gv = Hr.toLowerCase(), yv = Hr[0].toUpperCase() + Hr.slice(1);
    ul(
      gv,
      "on" + yv
    );
  }
  ul(Jo, "onAnimationEnd"), ul(Fo, "onAnimationIteration"), ul($o, "onAnimationStart"), ul("dblclick", "onDoubleClick"), ul("focusin", "onFocus"), ul("focusout", "onBlur"), ul(T0, "onTransitionRun"), ul(E0, "onTransitionStart"), ul(M0, "onTransitionCancel"), ul(Io, "onTransitionEnd"), M("onMouseEnter", ["mouseout", "mouseover"]), M("onMouseLeave", ["mouseout", "mouseover"]), M("onPointerEnter", ["pointerout", "pointerover"]), M("onPointerLeave", ["pointerout", "pointerover"]), vl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), vl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), vl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), vl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), vl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), vl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var qu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), xv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qu)
  );
  function zm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var c = a[s], o = c.instance, g = c.currentTarget;
            if (c = c.listener, o !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = g;
            try {
              u(n);
            } catch (b) {
              _i(b);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (c = a[s], o = c.instance, g = c.currentTarget, c = c.listener, o !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = g;
            try {
              u(n);
            } catch (b) {
              _i(b);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function Ae(e, t) {
    var l = t[nu];
    l === void 0 && (l = t[nu] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Tm(t, e, 2, !1), l.add(a));
  }
  function Rr(e, t, l) {
    var a = 0;
    t && (a |= 4), Tm(
      l,
      e,
      a,
      t
    );
  }
  var ps = "_reactListening" + Math.random().toString(36).slice(2);
  function Ur(e) {
    if (!e[ps]) {
      e[ps] = !0, su.forEach(function(l) {
        l !== "selectionchange" && (xv.has(l) || Rr(l, !1, e), Rr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ps] || (t[ps] = !0, Rr("selectionchange", !1, t));
    }
  }
  function Tm(e, t, l, a) {
    switch (vh(t)) {
      case 2:
        var n = og;
        break;
      case 8:
        n = fg;
        break;
      default:
        n = lo;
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
  function kr(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var o = s.tag;
              if ((o === 3 || o === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = hl(c), s === null) return;
            if (o = s.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = s;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    zo(function() {
      var g = u, b = Vs(l), j = [];
      e: {
        var h = Po.get(e);
        if (h !== void 0) {
          var p = xi, R = e;
          switch (e) {
            case "keypress":
              if (gi(l) === 0) break e;
            case "keydown":
            case "keyup":
              p = l0;
              break;
            case "focusin":
              R = "focus", p = Ws;
              break;
            case "focusout":
              R = "blur", p = Ws;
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
              p = Mo;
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
            case Jo:
            case Fo:
            case $o:
              p = Kh;
              break;
            case Io:
              p = r0;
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
              p = Oo;
              break;
            case "submit":
              p = u0;
              break;
            case "toggle":
            case "beforetoggle":
              p = m0;
          }
          var I = (t & 4) !== 0, je = !I && (e === "scroll" || e === "scrollend"), v = I ? h !== null ? h + "Capture" : null : h;
          I = [];
          for (var m = g, y; m !== null; ) {
            var S = m;
            if (y = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || y === null || v === null || (S = ru(m, v), S != null && I.push(
              Vu(m, S, y)
            )), je) break;
            m = m.return;
          }
          0 < I.length && (h = new p(
            h,
            R,
            null,
            l,
            b
          ), j.push({ event: h, listeners: I }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (p = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", p && l !== qs && (R = l.relatedTarget || l.fromElement) && (hl(R) || R[Al]))
            break e;
          (h || p) && (R = b.window === b ? b : (p = b.ownerDocument) ? p.defaultView || p.parentWindow : window, h ? (p = l.relatedTarget || l.toElement, h = g, p = p ? hl(p) : null, p !== null && (je = ee(p), I = p.tag, p !== je || I !== 5 && I !== 27 && I !== 6) && (p = null)) : (h = null, p = g), h !== p && (I = Mo, S = "onMouseLeave", v = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (I = Oo, S = "onPointerLeave", v = "onPointerEnter", m = "pointer"), je = h == null ? R : Fl(h), y = p == null ? R : Fl(p), R = new I(
            S,
            m + "leave",
            h,
            l,
            b
          ), R.target = je, R.relatedTarget = y, S = null, hl(b) === g && (I = new I(
            v,
            m + "enter",
            p,
            l,
            b
          ), I.target = y, I.relatedTarget = je, S = I), je = S, I = h && p ? Z(
            h,
            p,
            pv
          ) : null, h !== null && Em(
            j,
            R,
            h,
            I,
            !1
          ), p !== null && je !== null && Em(
            j,
            je,
            p,
            I,
            !0
          )));
        }
        e: {
          if (h = g ? Fl(g) : window, p = h.nodeName && h.nodeName.toLowerCase(), p === "select" || p === "input" && h.type === "file")
            var W = Bo;
          else if (Uo(h))
            if (Go)
              W = j0;
            else {
              W = _0;
              var we = b0;
            }
          else
            p = h.nodeName, !p || p.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? g && Ys(g.elementType) && (W = Bo) : W = S0;
          if (W && (W = W(e, g))) {
            ko(
              j,
              W,
              l,
              b
            );
            break e;
          }
          we && we(e, h, g);
        }
        switch (we = g ? Fl(g) : window, e) {
          case "focusin":
            (Uo(we) || we.contentEditable === "true") && (fn = we, tc = g, yu = null);
            break;
          case "focusout":
            yu = tc = fn = null;
            break;
          case "mousedown":
            lc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lc = !1, Ko(j, l, b);
            break;
          case "selectionchange":
            if (z0) break;
          case "keydown":
          case "keyup":
            Ko(j, l, b);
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
          on ? Ho(e, l) && (he = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (he = "onCompositionStart");
        he && (wo && l.locale !== "ko" && (on || he !== "onCompositionStart" ? he === "onCompositionEnd" && on && (oe = To()) : ($l = b, Qs = "value" in $l ? $l.value : $l.textContent, on = !0)), we = bs(g, he), 0 < we.length && (he = new Ao(
          he,
          e,
          null,
          l,
          b
        ), j.push({ event: he, listeners: we }), oe ? he.data = oe : (oe = Ro(l), oe !== null && (he.data = oe)))), (oe = v0 ? g0(e, l) : y0(e, l)) && (he = bs(g, "onBeforeInput"), 0 < he.length && (we = new Ao(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          b
        ), j.push({
          event: we,
          listeners: he
        }), we.data = oe)), vv(
          j,
          e,
          g,
          l,
          b
        );
      }
      zm(j, t);
    });
  }
  function Vu(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function bs(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = ru(e, l), n != null && a.unshift(
        Vu(e, n, u)
      ), n = ru(e, t), n != null && a.push(
        Vu(e, n, u)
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
    for (var u = t._reactName, s = []; l !== null && l !== a; ) {
      var c = l, o = c.alternate, g = c.stateNode;
      if (c = c.tag, o !== null && o === a) break;
      c !== 5 && c !== 26 && c !== 27 || g === null || (o = g, n ? (g = ru(l, u), g != null && s.unshift(
        Vu(l, g, o)
      )) : n || (g = ru(l, u), g != null && s.push(
        Vu(l, g, o)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var bv = /\r\n?/g, _v = /\u0000|\uFFFD/g;
  function Mm(e) {
    return (typeof e == "string" ? e : "" + e).replace(bv, `
`).replace(_v, "");
  }
  function Am(e, t) {
    return t = Mm(t), Mm(e) === t;
  }
  function Be(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || sn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && sn(e, "" + a);
        else return;
        break;
      case "className":
        mi(e, "class", a);
        break;
      case "tabIndex":
        mi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        mi(e, l, a);
        break;
      case "style":
        jo(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          mi(e, "data", a);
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
        a = hi(a), e.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (t !== "input" && Be(e, t, "name", n.name, n, null), Be(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Be(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Be(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Be(e, t, "encType", n.encType, n, null), Be(e, t, "method", n.method, n, null), Be(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = hi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = gl);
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
            (u != null ? u.__html : void 0) !== l && (e.innerHTML = l);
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
        l = hi(a), e.setAttributeNS(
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
        Ae("beforetoggle", e), Ae("toggle", e), di(e, "popover", a);
        break;
      case "xlinkActuate":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Cl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Cl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        di(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Yh.get(l) || l, di(e, l, a);
        else return;
    }
    De = !0;
  }
  function Br(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        jo(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            (u != null ? u.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") sn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          sn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ae("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = gl);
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
        if (!cu.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), t = e[vt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(u, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(u, a, n);
              break e;
            }
            De = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : di(e, l, a);
          }
        return;
    }
    De = !0;
  }
  function _t(e, t, l) {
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
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var s = l[u];
            if (s != null)
              switch (u) {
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
                  Be(e, t, u, s, l, null);
              }
          }
        n && Be(e, t, "srcSet", l.srcSet, l, null), a && Be(e, t, "src", l.src, l, null);
        return;
      case "input":
        Ae("invalid", e);
        var c = u = s = n = null, o = null, g = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var b = l[a];
            if (b != null)
              switch (a) {
                case "name":
                  n = b;
                  break;
                case "type":
                  s = b;
                  break;
                case "checked":
                  o = b;
                  break;
                case "defaultChecked":
                  g = b;
                  break;
                case "value":
                  u = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(f(137, t));
                  break;
                default:
                  Be(e, t, a, b, l, null);
              }
          }
        po(
          e,
          u,
          c,
          o,
          g,
          s,
          n,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), a = s = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                a = c;
              default:
                Be(e, t, n, c, l, null);
            }
        t = u, l = s, e.multiple = !!a, t != null ? un(e, !!a, t, !1) : l != null && un(e, !!a, l, !0);
        return;
      case "textarea":
        Ae("invalid", e), u = n = a = null;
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
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(f(91));
                break;
              default:
                Be(e, t, s, c, l, null);
            }
        _o(e, a, n, u);
        return;
      case "option":
        for (o in l)
          if (l.hasOwnProperty(o) && (a = l[o], a != null))
            switch (o) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Be(e, t, o, a, l, null);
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
        for (a = 0; a < qu.length; a++)
          Ae(qu[a], e);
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
                Be(e, t, g, a, l, null);
            }
        return;
      default:
        if (Ys(t)) {
          for (b in l)
            l.hasOwnProperty(b) && (a = l[b], a !== void 0 && Br(
              e,
              t,
              b,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Be(e, t, c, a, l, null));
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
        var n = null, u = null, s = null, c = null, o = null, g = null, b = null;
        for (p in l) {
          var j = l[p];
          if (l.hasOwnProperty(p) && j != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = j;
              default:
                a.hasOwnProperty(p) || Be(e, t, p, null, a, j);
            }
        }
        for (var h in a) {
          var p = a[h];
          if (j = l[h], a.hasOwnProperty(h) && (p != null || j != null))
            switch (h) {
              case "type":
                p !== j && (De = !0), u = p;
                break;
              case "name":
                p !== j && (De = !0), n = p;
                break;
              case "checked":
                p !== j && (De = !0), g = p;
                break;
              case "defaultChecked":
                p !== j && (De = !0), b = p;
                break;
              case "value":
                p !== j && (De = !0), s = p;
                break;
              case "defaultValue":
                p !== j && (De = !0), c = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, t));
                break;
              default:
                p !== j && Be(
                  e,
                  t,
                  h,
                  p,
                  a,
                  j
                );
            }
        }
        Bs(
          e,
          s,
          c,
          o,
          g,
          b,
          u,
          n
        );
        return;
      case "select":
        p = s = c = h = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                p = o;
              default:
                a.hasOwnProperty(u) || Be(
                  e,
                  t,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
            switch (n) {
              case "value":
                u !== o && (De = !0), h = u;
                break;
              case "defaultValue":
                u !== o && (De = !0), c = u;
                break;
              case "multiple":
                u !== o && (De = !0), s = u;
              default:
                u !== o && Be(
                  e,
                  t,
                  n,
                  u,
                  a,
                  o
                );
            }
        t = c, l = s, a = p, h != null ? un(e, !!l, h, !1) : !!a != !!l && (t != null ? un(e, !!l, t, !0) : un(e, !!l, l ? [] : "", !1));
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
                Be(e, t, c, null, a, n);
            }
        for (s in a)
          if (n = a[s], u = l[s], a.hasOwnProperty(s) && (n != null || u != null))
            switch (s) {
              case "value":
                n !== u && (De = !0), h = n;
                break;
              case "defaultValue":
                n !== u && (De = !0), p = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Be(e, t, s, n, a, u);
            }
        bo(e, h, p);
        return;
      case "option":
        for (var R in l)
          if (h = l[R], l.hasOwnProperty(R) && h != null && !a.hasOwnProperty(R))
            switch (R) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  R,
                  null,
                  a,
                  h
                );
            }
        for (o in a)
          if (h = a[o], p = l[o], a.hasOwnProperty(o) && h !== p && (h != null || p != null))
            switch (o) {
              case "selected":
                h !== p && (De = !0), e.selected = h && typeof h != "function" && typeof h != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  o,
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
          h = l[I], l.hasOwnProperty(I) && h != null && !a.hasOwnProperty(I) && Be(e, t, I, null, a, h);
        for (g in a)
          if (h = a[g], p = l[g], a.hasOwnProperty(g) && h !== p && (h != null || p != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(f(137, t));
                break;
              default:
                Be(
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
            h = l[je], l.hasOwnProperty(je) && h !== void 0 && !a.hasOwnProperty(je) && Br(
              e,
              t,
              je,
              void 0,
              a,
              h
            );
          for (b in a)
            h = a[b], p = l[b], !a.hasOwnProperty(b) || h === p || h === void 0 && p === void 0 || Br(
              e,
              t,
              b,
              h,
              a,
              p
            );
          return;
        }
    }
    for (var v in l)
      h = l[v], l.hasOwnProperty(v) && h != null && !a.hasOwnProperty(v) && Be(e, t, v, null, a, h);
    for (j in a)
      h = a[j], p = l[j], !a.hasOwnProperty(j) || h === p || h == null && p == null || Be(e, t, j, h, a, p);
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
        var n = l[a], u = n.transferSize, s = n.initiatorType, c = n.duration;
        if (u && c && Om(s)) {
          for (s = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], g = o.startTime;
            if (g > c) break;
            var b = o.transferSize, j = o.initiatorType;
            b && Om(j) && (o = o.responseEnd, s += b * (o < c ? 1 : (c - g) / (o - g)));
          }
          if (--a, t += 8 * (u + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Gr = null, Yr = null;
  function Lu(e) {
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
    return l = Lu(
      l
    ).createElement(e), l[at] = a, l[vt] = t, _t(l, e, t), tt(l), l;
  }
  function qr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Vr = null;
  function zv() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Vr ? !1 : (Vr = e, !0) : (Vr = null, !1);
  }
  var Lr = typeof setTimeout == "function" ? setTimeout : void 0, Tv = typeof clearTimeout == "function" ? clearTimeout : void 0, Hm = typeof Promise == "function" ? Promise : void 0, Rm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Lr, Ev = typeof queueMicrotask == "function" ? queueMicrotask : typeof Hm < "u" ? function(e) {
    return Hm.resolve(null).then(e).catch(Mv);
  } : Lr;
  function Mv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ya(e) {
    return e === "head";
  }
  function Um(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Xn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          $r(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, $r(l);
          for (var u = l.firstChild; u; ) {
            var s = u.nextSibling, c = u.nodeName;
            u[Jl] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = s;
          }
        } else
          l === "body" && $r(e.ownerDocument.body);
      l = n;
    } while (l);
    Xn(t);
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
          var u = t[n];
          0 < u.width && 0 < u.height && a++;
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
  function Xr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Av(t, l, e);
  }
  function Ov(e) {
    return e.documentElement.clientHeight;
  }
  function wv(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Cv(e, t, l, a, n, u, s, c, o) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var b = g.startViewTransition({
        update: function() {
          var h = g.defaultView, p = h.navigation && h.navigation.transition, R = g.fonts.status;
          a();
          var I = [];
          if (R === "loaded" && (Ov(g), g.fonts.status === "loading" && I.push(g.fonts.ready)), R = I.length, e !== null)
            for (var je = e.suspenseyImages, v = 0, m = 0; m < je.length; m++) {
              var y = je[m];
              if (!y.complete) {
                var S = y.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < h.innerHeight && S.left < h.innerWidth) {
                  if (v += ih(y), v > js) {
                    I.length = R;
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
              new Promise(function(W) {
                return setTimeout(W, 500);
              })
            ]).then(n, n), (p ? Promise.allSettled([p.finished, h]) : h).then(u, u);
          if (n(), p)
            return p.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      g.__reactViewTransition = b;
      var j = [];
      return b.ready.then(
        function() {
          for (var h = g.documentElement.getAnimations({
            subtree: !0
          }), p = 0; p < h.length; p++) {
            var R = h[p], I = R.effect, je = I.pseudoElement;
            if (je != null && je.startsWith("::view-transition")) {
              j.push(R), R = I.getKeyframes();
              for (var v = je = void 0, m = !0, y = 0; y < R.length; y++) {
                var S = R[y], W = S.width;
                if (je === void 0) je = W;
                else if (je !== W) {
                  m = !1;
                  break;
                }
                if (W = S.height, v === void 0) v = W;
                else if (v !== W) {
                  m = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              m && je !== void 0 && v !== void 0 && (I.setKeyframes(R), m = getComputedStyle(
                I.target,
                I.pseudoElement
              ), m.width !== je || m.height !== v) && (m = R[0], m.width = je, m.height = v, m = R[R.length - 1], m.width = je, m.height = v, I.setKeyframes(R));
            }
          }
          s();
        },
        function(h) {
          g.__reactViewTransition === b && (g.__reactViewTransition = null);
          try {
            if (typeof h == "object" && h !== null)
              switch (h.name) {
                case "InvalidStateError":
                  (h.message === "View transition was skipped because document visibility state is hidden." || h.message === "Skipping view transition because document visibility state has become hidden." || h.message === "Skipping view transition because viewport size changed." || h.message === "Transition was aborted because of invalid state") && (h = null);
              }
            h !== null && o(h);
          } finally {
            a(), n(), s();
          }
        }
      ), b.finished.finally(function() {
        for (var h = 0; h < j.length; h++)
          j[h].cancel();
        g.__reactViewTransition === b && (g.__reactViewTransition = null), c();
      }), b;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function Ja(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ja.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : B({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ja.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Ja.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ym(e) {
    return {
      name: e,
      group: new Ja("group", e),
      imagePair: new Ja("image-pair", e),
      old: new Ja("old", e),
      new: new Ja("new", e)
    };
  }
  function Xt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Xt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Vm(u, e, t, l) === -1) {
        var s = this, c = t;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(o) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = Bn(l), u.push({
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
      this._eventListeners = u;
    }
  };
  function Dv(e, t, l, a) {
    return V(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Xt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = Vm(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var u = n.cleanup;
      n = Bn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        Hv,
        e,
        l,
        n
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function Hv(e, t, l, a) {
    return V(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Bn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function qm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Vm(e, t, l, a) {
    if (e.length === 0) return -1;
    a = qm(a);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === t && u.listener === l && qm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Xt.prototype.dispatchEvent = function(e) {
    var t = H(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = V(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            Bn(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            Bn(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Xt.prototype.focus = function(e) {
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
    return e.tag === 6 ? !1 : (e = V(e), Zv(e, t));
  }
  Xt.prototype.focusLast = function(e) {
    var t = [];
    x(
      this._fragmentFiber.child,
      !0,
      Qr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !Lm(t[l], e); l--) ;
  };
  function Qr(e, t) {
    return t.push(e), !1;
  }
  Xt.prototype.blur = function() {
    var e = H(
      this._fragmentFiber
    );
    e !== null && (e = V(e), e = Lu(e).activeElement, e !== null && x(
      this._fragmentFiber.child,
      !1,
      Rv,
      e,
      void 0,
      void 0
    ));
  };
  function Rv(e, t) {
    return e.tag === 6 ? !1 : (e = V(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Xt.prototype.observeUsing = function(e) {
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
    return e.tag === 6 || (e = V(e), t.observe(e)), !1;
  }
  Xt.prototype.unobserveUsing = function(e) {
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
      for (var l = t = 0; l < ol.length; l++) {
        var a = ol[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : ol[t++] = a;
      }
      ol.length = t;
    }
  };
  function kv(e, t) {
    return e.tag === 6 || (e = V(e), t.unobserve(e)), !1;
  }
  var ol = [], Zr = !1;
  function Bv(e, t, l) {
    ol.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Zr || (Zr = !0, Kv(function() {
      Zr = !1;
      var a = ol;
      ol = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Xt.prototype.getClientRects = function() {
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
      e = V(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Xt.prototype.getRootNode = function(e) {
    var t = H(
      this._fragmentFiber
    );
    return t === null ? this : V(t).getRootNode(e);
  }, Xt.prototype.compareDocumentPosition = function(e) {
    var t = H(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      Qr,
      l,
      void 0,
      void 0
    );
    var a = V(t);
    if (l.length === 0) {
      if (l = a, _e(this._fragmentFiber)) {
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = $(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = V(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = V(l[0]), n = V(l[l.length - 1]);
    var u = _e(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), c = n.compareDocumentPosition(e), o = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && u && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && n === e || o || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Yv(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Yv(e, t, l, a, n) {
    var u = hl(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              l = !0;
              break e;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      e: {
        for (u = t, t = H(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === l) && (t = Z(
      l,
      u,
      me
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ge,
      u,
      l
    ), u = te, te = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = Z(
      a,
      u,
      me
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ue,
      u,
      a
    ), u = te, fe = te = null, t = u !== null)), t) : !1;
  }
  function Xm(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Xt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(f(566));
    var t = [];
    x(
      this._fragmentFiber.child,
      !1,
      Qr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = $(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || H(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = V(a), Xm(e, l);
        return;
      }
      if (a = V(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = V(n), Xm(n, l)) : V(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function qv(e, t) {
    return e = V(e), Qm(e, t), !1;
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
          Bn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(u) {
      for (var s = 0, c = 0; c < ol.length; c++) {
        var o = ol[c];
        (o.fragmentInstance !== t || o.observer !== u || o.instance !== e) && (ol[s++] = o);
      }
      ol.length = s, u.observe(e);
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
          Bn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Bv(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Kr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Kr(l), Aa(l);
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
        if (!e[Jl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = tl(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Xv(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = tl(e.nextSibling), e === null)) return null;
    return e;
  }
  function Km(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = tl(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Jr(e) {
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
  function tl(e) {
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
  var Fr = null;
  function Wm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return tl(e.nextSibling);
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
    Rm(function() {
      Rm(function(t) {
        return e(t);
      });
    });
  }
  function Fm(e, t, l) {
    switch (t = Lu(l), e) {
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
      l.hasOwnProperty(a) && n != null && Be(e, t, a, null, Sv, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === gl && (e.onclick = null), Aa(e);
  }
  function $r(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Aa(e);
  }
  var ll = /* @__PURE__ */ new Map(), Im = /* @__PURE__ */ new Set();
  function Xu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ql = P.d;
  P.d = {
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
    var e = Ql.f(), t = hs();
    return e || t;
  }
  function Jv(e) {
    var t = Ol(e);
    t !== null && t.tag === 5 && t.type === "form" ? ed(t) : Ql.r(e);
  }
  var Gn = typeof document > "u" ? null : document;
  function Pm(e, t, l) {
    var a = Gn;
    if (a && typeof t == "string" && t) {
      var n = Wt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Im.has(n) || (Im.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), _t(t, "link", e), tt(t), a.head.appendChild(t)));
    }
  }
  function Fv(e) {
    Ql.D(e), Pm("dns-prefetch", e, null);
  }
  function $v(e, t) {
    Ql.C(e, t), Pm("preconnect", e, t);
  }
  function Iv(e, t, l) {
    Ql.L(e, t, l);
    var a = Gn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Wt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Wt(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = Yn(e);
          break;
        case "script":
          u = qn(e);
      }
      if (!(ll.has(u) || (e = B(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), ll.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Qu(u)) || t === "script" && a.querySelector(Zu(u))))) {
        var s = a.createElement("link");
        _t(s, "link", e), t === "style" && (s[Ma] = !0, s.onload = s.onerror = function() {
          iu(s);
        }), tt(s), a.head.appendChild(s);
      }
    }
  }
  function Pv(e, t) {
    Ql.m(e, t);
    var l = Gn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = qn(e);
      }
      if (!ll.has(u) && (e = B({ rel: "modulepreload", href: e }, t), ll.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Zu(u)))
              return;
        }
        a = l.createElement("link"), _t(a, "link", e), tt(a), l.head.appendChild(a);
      }
    }
  }
  function eg(e, t, l) {
    Ql.S(e, t, l);
    var a = Gn;
    if (a && e) {
      var n = wl(a).hoistableStyles, u = Yn(e);
      t = t || "default";
      var s = n.get(u);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = a.querySelector(
          Qu(u)
        ))
          c.loading = 5;
        else {
          e = B(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = ll.get(u)) && Ir(e, l);
          var o = s = a.createElement("link");
          tt(o), _t(o, "link", e), o._p = new Promise(function(g, b) {
            o.onload = g, o.onerror = b;
          }), o.addEventListener("load", function() {
            c.loading |= 1;
          }), o.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, _s(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, n.set(u, s);
      }
    }
  }
  function tg(e, t) {
    Ql.X(e, t);
    var l = Gn;
    if (l && e) {
      var a = wl(l).hoistableScripts, n = qn(e), u = a.get(n);
      u || (u = l.querySelector(Zu(n)), u || (e = B({ src: e, async: !0 }, t), (t = ll.get(n)) && Pr(e, t), u = l.createElement("script"), tt(u), _t(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function lg(e, t) {
    Ql.M(e, t);
    var l = Gn;
    if (l && e) {
      var a = wl(l).hoistableScripts, n = qn(e), u = a.get(n);
      u || (u = l.querySelector(Zu(n)), u || (e = B({ src: e, async: !0, type: "module" }, t), (t = ll.get(n)) && Pr(e, t), u = l.createElement("script"), tt(u), _t(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function eh(e, t, l, a) {
    var n = (n = ot.current) ? Xu(n) : null;
    if (!n) throw Error(f(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Yn(l.href), t = wl(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Yn(l.href);
          var u = wl(
            n
          ).hoistableStyles, s = u.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, s), (u = n.querySelector(
            Qu(e)
          )) ? u._p || (s.instance = u, s.state.loading = 5) : (u = ll.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ll.set(e, u)), ag(
            n,
            e,
            u,
            s.state
          ))), t && a === null)
            throw Error(f(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = qn(l), t = wl(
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
  function Yn(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Qu(e) {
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
      if (t[Ma] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ma] = !0, t.onload = t.onerror = iu.bind(null, t), _t(t, "link", l), tt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function qn(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Zu(e) {
    return "script[async]" + e;
  }
  function lh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Wt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, tt(a), a;
          var n = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), tt(a), _t(a, "style", n), _s(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Yn(l.href);
          var u = e.querySelector(
            Qu(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, tt(u), u;
          a = th(l), (n = ll.get(n)) && Ir(a, n), u = (e.ownerDocument || e).createElement("link"), tt(u);
          var s = u;
          return s._p = new Promise(function(c, o) {
            s.onload = c, s.onerror = o;
          }), _t(u, "link", a), t.state.loading |= 4, _s(u, l.precedence, e), t.instance = u;
        case "script":
          return u = qn(l.src), (n = e.querySelector(
            Zu(u)
          )) ? (t.instance = n, tt(n), n) : (a = l, (n = ll.get(u)) && (a = B({}, l), Pr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), tt(n), _t(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, _s(a, l.precedence, e));
    return t.instance;
  }
  function _s(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, s = 0; s < a.length; s++) {
      var c = a[s];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Ir(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Pr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ss = null;
  function ah(e, t, l) {
    if (Ss === null) {
      var a = /* @__PURE__ */ new Map(), n = Ss = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ss, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Jl] || u[at] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = u.getAttribute(t) || "";
        s = e + s;
        var c = a.get(s);
        c ? c.push(u) : a.set(s, [u]);
      }
    }
    return a;
  }
  function eo(e, t, l) {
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
  function uh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function ih(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += ih(t), e.suspenseyImages.push(t)), e = sg.bind(e), t.decode().then(e, e));
  }
  function ug(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Yn(a.href), u = t.querySelector(
          Qu(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ku.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, tt(u);
          return;
        }
        u = t.ownerDocument || t, a = th(a), (n = ll.get(n)) && Ir(a, n), u = u.createElement("link"), tt(u);
        var s = u;
        s._p = new Promise(function(c, o) {
          s.onload = c, s.onerror = o;
        }), _t(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Ku.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var js = 0;
  function ig(e, t) {
    return e.stylesheets && e.count === 0 && zs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && zs(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && js === 0 && (js = 62500 * Nv());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && zs(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > js ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function ch(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) zs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Ku() {
    this.count--, ch(this);
  }
  function sg() {
    this.imgCount--, ch(this);
  }
  var Ns = null;
  function zs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ns = /* @__PURE__ */ new Map(), t.forEach(cg, e), Ns = null, Ku.call(e));
  }
  function cg(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ns.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ns.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var s = n[u];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), u = l.get(s) || a, u === a && l.set(null, n), l.set(s, n), this.count++, a = Ku.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Vn = {
    $$typeof: ne,
    Provider: null,
    Consumer: null,
    _currentValue: k,
    _currentValue2: k,
    _threadCount: 0
  };
  function rg(e, t, l, a, n, u, s, c, o) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ln(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ln(0), this.hiddenUpdates = ln(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(e, t, l, a, n, u, s, c, o, g, b, j) {
    return e = new rg(
      e,
      t,
      l,
      s,
      o,
      g,
      b,
      j,
      c
    ), t = 1, u === !0 && (t |= 24), u = Ct(3, null, null, t), e.current = u, u.stateNode = e, t = vc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, pc(u), e;
  }
  function oh(e) {
    return e ? (e = hn, e) : hn;
  }
  function fh(e, t, l, a, n, u) {
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = ua(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = ia(e, a, t), l !== null && (Ut(l, e, t), Nu(l, e, t));
  }
  function dh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function to(e, t) {
    dh(e, t), (e = e.alternate) && dh(e, t);
  }
  function mh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ca(e, 67108864);
      t !== null && Ut(t, e, 67108864), to(e, 67108864);
    }
  }
  function hh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Lt();
      t = an(t);
      var l = Ca(e, t);
      l !== null && Ut(l, e, t), to(e, t);
    }
  }
  var Ln = !0;
  function og(e, t, l, a) {
    var n = C.T;
    C.T = null;
    var u = P.p;
    try {
      P.p = 2, lo(e, t, l, a);
    } finally {
      P.p = u, C.T = n;
    }
  }
  function fg(e, t, l, a) {
    var n = C.T;
    C.T = null;
    var u = P.p;
    try {
      P.p = 8, lo(e, t, l, a);
    } finally {
      P.p = u, C.T = n;
    }
  }
  function lo(e, t, l, a) {
    if (Ln) {
      var n = ao(a);
      if (n === null)
        kr(
          e,
          t,
          a,
          Ts,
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
          var u = Ol(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var s = Ml(u.pendingLanes);
                  if (s !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var o = 1 << 31 - ft(s);
                      c.entanglements[1] |= o, s &= ~o;
                    }
                    Tl(u), (He & 6) === 0 && (fs = Nt() + 500, Yu(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ca(u, 2), c !== null && Ut(c, u, 2), hs(), to(u, 2);
            }
          if (u = ao(a), u === null && kr(
            e,
            t,
            a,
            Ts,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        kr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function ao(e) {
    return e = Vs(e), no(e);
  }
  var Ts = null;
  function no(e) {
    if (Ts = null, e = hl(e), e !== null) {
      var t = ee(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = ce(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = re(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ts = e, null;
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
        switch (ti()) {
          case Jn:
            return 2;
          case Fn:
            return 8;
          case Na:
          case li:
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
  var uo = !1, xa = null, pa = null, ba = null, Wu = /* @__PURE__ */ new Map(), Ju = /* @__PURE__ */ new Map(), _a = [], dg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        xa = null;
        break;
      case "dragenter":
      case "dragleave":
        pa = null;
        break;
      case "mouseover":
      case "mouseout":
        ba = null;
        break;
      case "pointerover":
      case "pointerout":
        Wu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ju.delete(t.pointerId);
    }
  }
  function Fu(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = Ol(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function mg(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return xa = Fu(
          xa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return pa = Fu(
          pa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ba = Fu(
          ba,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Wu.set(
          u,
          Fu(
            Wu.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Ju.set(
          u,
          Fu(
            Ju.get(u) || null,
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
    var t = hl(e.target);
    if (t !== null) {
      var l = ee(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = ce(l), t !== null) {
            e.blockedOn = t, au(e.priority, function() {
              hh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = re(l), t !== null) {
            e.blockedOn = t, au(e.priority, function() {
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
  function Es(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = ao(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        qs = a, l.target.dispatchEvent(a), qs = null;
      } else
        return t = Ol(l), t !== null && mh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function xh(e, t, l) {
    Es(e) && l.delete(t);
  }
  function hg() {
    uo = !1, xa !== null && Es(xa) && (xa = null), pa !== null && Es(pa) && (pa = null), ba !== null && Es(ba) && (ba = null), Wu.forEach(xh), Ju.forEach(xh);
  }
  function Ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, uo || (uo = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      hg
    )));
  }
  var As = null;
  function ph(e) {
    As !== e && (As = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        As === e && (As = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (no(a || l) === null)
              continue;
            break;
          }
          var u = Ol(l);
          u !== null && (e.splice(t, 3), t -= 3, Yc(
            u,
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
  function Xn(e) {
    function t(o) {
      return Ms(o, e);
    }
    xa !== null && Ms(xa, e), pa !== null && Ms(pa, e), ba !== null && Ms(ba, e), Wu.forEach(t), Ju.forEach(t);
    for (var l = 0; l < _a.length; l++) {
      var a = _a[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < _a.length && (l = _a[0], l.blockedOn === null); )
      yh(l), l.blockedOn === null && _a.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], s = n[vt] || null;
        if (typeof u == "function")
          s || ph(l);
        else if (s) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, s = u[vt] || null)
              c = s.formAction;
            else if (no(n) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), ph(l);
        }
      }
  }
  function bh() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function io(e) {
    this._internalRoot = e;
  }
  Os.prototype.render = io.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(f(409));
    var l = t.current, a = Lt();
    fh(l, a, e, t, null, null);
  }, Os.prototype.unmount = io.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      fh(e.current, 2, null, e, null, null), hs(), t[Al] = null;
    }
  };
  function Os(e) {
    this._internalRoot = e;
  }
  Os.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = lu();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < _a.length && t !== 0 && t < _a[l].priority; l++) ;
      _a.splice(l, 0, e), l === 0 && yh(e);
    }
  };
  var _h = z.version;
  if (_h !== "19.3.1")
    throw Error(
      f(
        527,
        _h,
        "19.3.1"
      )
    );
  P.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(f(188)) : (e = Object.keys(e).join(","), Error(f(268, e)));
    return e = Y(t), e = e !== null ? A(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var vg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ws = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ws.isDisabled && ws.supportsFiber)
      try {
        Kl = ws.inject(
          vg
        ), zt = ws;
      } catch {
      }
  }
  return Iu.createRoot = function(e, t) {
    if (!J(e)) throw Error(f(299));
    var l = !1, a = "", n = od, u = fd, s = dd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = rh(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      s,
      bh
    ), e[Al] = t.current, Ur(e), new io(t);
  }, Iu.hydrateRoot = function(e, t, l) {
    if (!J(e)) throw Error(f(299));
    var a = !1, n = "", u = od, s = fd, c = dd, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), t = rh(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      o,
      u,
      s,
      c,
      bh
    ), t.context = oh(null), l = t.current, a = Lt(), a = an(a), n = ua(a), n.callback = null, ia(l, n, a), l = a, t.current.lanes = l, Wl(t, l), Tl(t), e[Al] = t.current, Ur(e), new Os(t);
  }, Iu.version = "19.3.1", Iu;
}
var wh;
function Ag() {
  if (wh) return ro.exports;
  wh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (z) {
        console.error(z);
      }
  }
  return r(), ro.exports = Mg(), ro.exports;
}
var Og = Ag();
function Fa(r) {
  return Math.abs(r) >= 1e3 ? `${(r / 1e3).toFixed(2)} kW` : `${Math.round(r)} W`;
}
const wg = ({ site: r }) => {
  const z = r.pv_w || 0, E = r.home_w || 0, f = r.grid_w || 0, J = r.battery_w || 0, ee = Math.max(0, Math.min(100, r.soc || 0)), ce = r.ev_w || 0, re = r.id !== "goethe" && r.ev_status !== "none", q = ce > 50, Y = !!r.ev_plugged, A = r.hp_w || 0, x = A > 60, H = r.hp_cop, _e = r.hp_temp_c, $ = r.base_home_w != null ? r.base_home_w : Math.max(0, E - A - ce), Q = z > 8, V = J > 8, te = J < -8, fe = f > 8, ge = f < -8, ue = ge ? "#06b6d4" : fe ? "#ef4444" : "#64748b", me = V ? "#10b981" : te ? "#34d399" : "#64748b", Z = 34, B = 2 * Math.PI * Z, le = B * (1 - ee / 100);
  return /* @__PURE__ */ i.jsx("div", { style: { width: "100%", overflow: "hidden" }, children: /* @__PURE__ */ i.jsxs(
    "svg",
    {
      viewBox: "0 0 640 340",
      style: { width: "100%", height: "auto", display: "block" },
      role: "img",
      "aria-label": "Live Energiefluss-Diagramm",
      children: [
        /* @__PURE__ */ i.jsx("circle", { cx: "320", cy: "170", r: "24", fill: "rgba(148,163,184,0.12)", stroke: "rgba(148,163,184,0.28)", strokeWidth: "1.5" }),
        /* @__PURE__ */ i.jsx("text", { x: "320", y: "174", textAnchor: "middle", fill: "currentColor", fontSize: "11", fontWeight: "700", opacity: "0.75", children: "EMS" }),
        /* @__PURE__ */ i.jsx(
          "line",
          {
            x1: "320",
            y1: "88",
            x2: "320",
            y2: "146",
            stroke: Q ? "#f59e0b" : "rgba(148,163,184,0.22)",
            strokeWidth: Q ? 3.5 : 2,
            className: Q ? "flow-anim" : void 0
          }
        ),
        /* @__PURE__ */ i.jsx(
          "line",
          {
            x1: "320",
            y1: "194",
            x2: "320",
            y2: "252",
            stroke: $ > 8 ? "#6366f1" : "rgba(148,163,184,0.22)",
            strokeWidth: $ > 8 ? 3.5 : 2,
            className: $ > 8 ? "flow-anim" : void 0
          }
        ),
        /* @__PURE__ */ i.jsx(
          "line",
          {
            x1: "158",
            y1: "170",
            x2: "296",
            y2: "170",
            stroke: V || te ? me : "rgba(148,163,184,0.22)",
            strokeWidth: V || te ? 3.5 : 2,
            className: te ? "flow-anim" : V ? "flow-anim-rev" : void 0
          }
        ),
        /* @__PURE__ */ i.jsx(
          "line",
          {
            x1: "344",
            y1: "170",
            x2: "482",
            y2: "170",
            stroke: fe || ge ? ue : "rgba(148,163,184,0.22)",
            strokeWidth: fe || ge ? 3.5 : 2,
            className: ge ? "flow-anim" : fe ? "flow-anim-rev" : void 0
          }
        ),
        /* @__PURE__ */ i.jsxs("g", { transform: "translate(320, 48)", children: [
          /* @__PURE__ */ i.jsx("circle", { r: "38", fill: "rgba(245,158,11,0.14)", stroke: "#f59e0b", strokeWidth: "2.5" }),
          /* @__PURE__ */ i.jsx("text", { y: "-10", textAnchor: "middle", fill: "#f59e0b", fontSize: "11", fontWeight: "700", children: "SOLAR PV" }),
          /* @__PURE__ */ i.jsx("text", { y: "12", textAnchor: "middle", fill: "currentColor", fontSize: "16", fontWeight: "800", children: Fa(z) })
        ] }),
        /* @__PURE__ */ i.jsxs("g", { transform: "translate(112, 170)", children: [
          /* @__PURE__ */ i.jsx("circle", { r: "44", fill: "rgba(16,185,129,0.10)", stroke: "rgba(148,163,184,0.24)", strokeWidth: "2" }),
          /* @__PURE__ */ i.jsx(
            "circle",
            {
              r: Z,
              fill: "none",
              stroke: "rgba(148,163,184,0.16)",
              strokeWidth: "5"
            }
          ),
          /* @__PURE__ */ i.jsx(
            "circle",
            {
              r: Z,
              fill: "none",
              stroke: "#10b981",
              strokeWidth: "5",
              strokeLinecap: "round",
              strokeDasharray: B,
              strokeDashoffset: le,
              transform: "rotate(-90)"
            }
          ),
          /* @__PURE__ */ i.jsxs("text", { y: "-6", textAnchor: "middle", fill: "#10b981", fontSize: "15", fontWeight: "800", children: [
            Math.round(ee),
            "%"
          ] }),
          /* @__PURE__ */ i.jsx("text", { y: "11", textAnchor: "middle", fill: "currentColor", fontSize: "11", fontWeight: "700", children: Fa(Math.abs(J)) }),
          /* @__PURE__ */ i.jsxs("text", { y: "62", textAnchor: "middle", fill: "currentColor", fontSize: "12", fontWeight: "700", children: [
            "Speicher (",
            r.capacity_kwh.toFixed(1),
            " kWh)"
          ] }),
          /* @__PURE__ */ i.jsx("text", { y: "78", textAnchor: "middle", fill: me, fontSize: "11", fontWeight: "600", children: V ? "Lädt" : te ? "Entlädt" : "Bereit" })
        ] }),
        /* @__PURE__ */ i.jsxs("g", { transform: "translate(528, 170)", children: [
          /* @__PURE__ */ i.jsx(
            "circle",
            {
              r: "44",
              fill: ge ? "rgba(6,182,212,0.12)" : fe ? "rgba(239,68,68,0.12)" : "rgba(148,163,184,0.10)",
              stroke: ue,
              strokeWidth: "2.5"
            }
          ),
          /* @__PURE__ */ i.jsx("text", { y: "-10", textAnchor: "middle", fill: ue, fontSize: "11", fontWeight: "700", children: "STROMNETZ" }),
          /* @__PURE__ */ i.jsx("text", { y: "12", textAnchor: "middle", fill: "currentColor", fontSize: "16", fontWeight: "800", children: Fa(Math.abs(f)) }),
          /* @__PURE__ */ i.jsx("text", { y: "62", textAnchor: "middle", fill: ue, fontSize: "12", fontWeight: "700", children: fe ? r.id === "goethe" ? "Bezug EG/Netz" : "Netzbezug" : ge ? r.id === "energiesystem" ? "Abgabe OG/Netz" : "Einspeisung" : "Ausgeglichen" })
        ] }),
        /* @__PURE__ */ i.jsxs("g", { transform: "translate(320, 292)", children: [
          /* @__PURE__ */ i.jsx("circle", { r: "38", fill: "rgba(99,102,241,0.14)", stroke: "#6366f1", strokeWidth: "2.5" }),
          /* @__PURE__ */ i.jsx("text", { y: x || q ? "-12" : "-10", textAnchor: "middle", fill: "#818cf8", fontSize: "11", fontWeight: "700", children: "HAUSLAST" }),
          /* @__PURE__ */ i.jsx("text", { y: x || q ? "7" : "12", textAnchor: "middle", fill: "currentColor", fontSize: "15.5", fontWeight: "800", children: Fa($) }),
          (x || q) && /* @__PURE__ */ i.jsxs("text", { y: "22", textAnchor: "middle", fill: "#94a3b8", fontSize: "8.8", fontWeight: "600", children: [
            "Σ ",
            Fa(E)
          ] })
        ] }),
        /* @__PURE__ */ i.jsx(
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
        /* @__PURE__ */ i.jsxs("g", { transform: "translate(112, 286)", children: [
          /* @__PURE__ */ i.jsx(
            "circle",
            {
              r: "34",
              fill: x ? "rgba(244,63,94,0.15)" : "rgba(148,163,184,0.08)",
              stroke: x ? "#f43f5e" : "rgba(244,63,94,0.40)",
              strokeWidth: "2.2"
            }
          ),
          /* @__PURE__ */ i.jsx("text", { y: "-10", textAnchor: "middle", fill: "#fb7185", fontSize: "9.5", fontWeight: "700", children: r.id === "energiesystem" ? "KLIMA EG" : r.id === "goethe" ? "KLIMA OG" : "WÄRMEPUMPEN" }),
          /* @__PURE__ */ i.jsx("text", { y: "7", textAnchor: "middle", fill: "currentColor", fontSize: "13.5", fontWeight: "800", children: Fa(A) }),
          /* @__PURE__ */ i.jsxs("text", { y: "21", textAnchor: "middle", fill: "#94a3b8", fontSize: "8.8", fontWeight: "600", children: [
            _e != null ? `${_e.toFixed(1)}°C` : "—",
            H != null ? ` · COP ${H.toFixed(1)}` : ""
          ] })
        ] }),
        re && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            "line",
            {
              x1: "340",
              y1: "186",
              x2: "492",
              y2: "270",
              stroke: q ? "#38bdf8" : "rgba(148,163,184,0.22)",
              strokeWidth: q ? 3.5 : 1.8,
              strokeDasharray: q ? void 0 : "4 4",
              className: q ? "flow-anim" : void 0
            }
          ),
          /* @__PURE__ */ i.jsxs("g", { transform: "translate(528, 286)", children: [
            /* @__PURE__ */ i.jsx(
              "circle",
              {
                r: "34",
                fill: q ? "rgba(56,189,248,0.16)" : "rgba(148,163,184,0.08)",
                stroke: q ? "#38bdf8" : Y ? "#22c55e" : "rgba(148,163,184,0.35)",
                strokeWidth: "2.2"
              }
            ),
            /* @__PURE__ */ i.jsx("text", { y: "-10", textAnchor: "middle", fill: q ? "#38bdf8" : "#94a3b8", fontSize: "10", fontWeight: "700", children: "WALLBOX" }),
            /* @__PURE__ */ i.jsx("text", { y: "8", textAnchor: "middle", fill: "currentColor", fontSize: "13.5", fontWeight: "800", children: Fa(ce) }),
            /* @__PURE__ */ i.jsx("text", { y: "22", textAnchor: "middle", fill: Y ? "#10b981" : "#94a3b8", fontSize: "9", fontWeight: "600", children: q ? "Lädt EV" : Y ? "Verbunden" : r.ev_status || "Standby" })
          ] })
        ] })
      ]
    }
  ) });
}, Cg = ({
  hourlyToday: r,
  hourlyTomorrow: z,
  threshold: E,
  currentHour: f,
  cheapestHours: J,
  peakHours: ee
}) => {
  const [ce, re] = We.useState("today"), [q, Y] = We.useState(null), A = ce === "tomorrow" && z.length > 0 ? z : r;
  if (!A || A.length === 0)
    return /* @__PURE__ */ i.jsx("div", { style: { padding: "24px 0", color: "var(--ems-muted)", fontSize: 13 }, children: "Noch keine Nordpool-Stundendaten verfügbar (warte auf Prod-Mirror)." });
  const x = Math.max(...A, E * 1.15, 0.35), H = Math.min(0, ...A), _e = Math.max(0.05, x - H), $ = 680, Q = 220, V = 44, te = 14, fe = 18, ge = 28, ue = $ - V - te, me = Q - fe - ge, Z = ue / A.length, B = (Ne) => fe + me - (Ne - H) / _e * me, le = B(E);
  return /* @__PURE__ */ i.jsxs("div", { children: [
    /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }, children: [
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", fontSize: 12, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          "Schwelle: ",
          /* @__PURE__ */ i.jsxs("strong", { style: { color: "#10b981" }, children: [
            E.toFixed(2),
            " €/kWh"
          ] })
        ] }),
        q !== null && A[q] !== void 0 && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge indigo", children: [
          String(q).padStart(2, "0"),
          ":00 – ",
          String((q + 1) % 24).padStart(2, "0"),
          ":00:",
          " ",
          A[q].toFixed(3),
          " €/kWh"
        ] })
      ] }),
      z.length > 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-segmented", children: [
        /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${ce === "today" ? "active" : ""}`, onClick: () => re("today"), children: "Heute" }),
        /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${ce === "tomorrow" ? "active" : ""}`, onClick: () => re("tomorrow"), children: "Morgen" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${$} ${Q}`, style: { width: "100%", height: "auto", display: "block" }, children: [
      [0, 0.25, 0.5, 0.75, 1].map((Ne) => {
        const ae = H + _e * Ne, ze = B(ae);
        return /* @__PURE__ */ i.jsxs("g", { children: [
          /* @__PURE__ */ i.jsx("line", { x1: V, y1: ze, x2: $ - te, y2: ze, stroke: "rgba(148,163,184,0.14)", strokeWidth: "1" }),
          /* @__PURE__ */ i.jsx("text", { x: V - 6, y: ze + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.6", children: ae.toFixed(2) })
        ] }, Ne);
      }),
      A.map((Ne, ae) => {
        const ze = V + ae * Z + 2, N = B(Math.max(0, Ne)), se = B(0), ve = Math.max(2, se - N), ne = ce === "today" && ae === f, O = Ne <= E || ce === "today" && J.includes(ae), D = ce === "today" && ee.includes(ae);
        let U = "#6366f1";
        return O ? U = "#10b981" : D && (U = "#ef4444"), /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => Y(ae),
            onMouseLeave: () => Y(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ i.jsx(
                "rect",
                {
                  x: ze,
                  y: N,
                  width: Math.max(4, Z - 4),
                  height: ve,
                  rx: "3",
                  fill: U,
                  opacity: ne ? 1 : q === ae ? 0.95 : 0.72,
                  stroke: ne ? "#ffffff" : "none",
                  strokeWidth: ne ? 1.8 : 0
                }
              ),
              ae % 3 === 0 && /* @__PURE__ */ i.jsxs(
                "text",
                {
                  x: ze + (Z - 4) / 2,
                  y: Q - 8,
                  textAnchor: "middle",
                  fill: "currentColor",
                  fontSize: "10",
                  opacity: ne ? 1 : 0.65,
                  fontWeight: ne ? 700 : 400,
                  children: [
                    String(ae).padStart(2, "0"),
                    "h"
                  ]
                }
              )
            ]
          },
          ae
        );
      }),
      /* @__PURE__ */ i.jsx(
        "line",
        {
          x1: V,
          y1: le,
          x2: $ - te,
          y2: le,
          stroke: "#10b981",
          strokeWidth: "1.5",
          strokeDasharray: "5 4"
        }
      )
    ] })
  ] });
};
function vo(r) {
  var z, E, f;
  return !!((z = r.states) != null && z["switch.ems_dry_run"] || (E = r.states) != null && E["select.ems_mode"] || (f = r.states) != null && f["number.ems_min_soc"]);
}
function Qt(r, z, E) {
  var J, ee;
  const f = ((J = r.states) == null ? void 0 : J[`switch.${z}`]) || ((ee = r.states) == null ? void 0 : ee[`input_boolean.${z}`]);
  return f ? E ? f.state !== "off" : f.state === "on" : E;
}
function Dg(r, z) {
  var E;
  return (E = r.states) != null && E[`switch.${z}`] ? r.callService("switch", "toggle", { entity_id: `switch.${z}` }) : r.callService("input_boolean", "toggle", { entity_id: `input_boolean.${z}` });
}
function Ds(r, z) {
  var E, f;
  return ((E = r.states) == null ? void 0 : E[`select.${z}`]) || ((f = r.states) == null ? void 0 : f[`input_select.${z}`]);
}
function Hs(r, z, E) {
  var f;
  return (f = r.states) != null && f[`select.${z}`] ? r.callService("select", "select_option", { entity_id: `select.${z}`, option: E }) : r.callService("input_select", "select_option", { entity_id: `input_select.${z}`, option: E });
}
function et(r, z, E) {
  var ee, ce, re, q;
  const f = ((ce = (ee = r.states) == null ? void 0 : ee[`number.${z}`]) == null ? void 0 : ce.state) ?? ((q = (re = r.states) == null ? void 0 : re[`input_number.${z}`]) == null ? void 0 : q.state), J = parseFloat(f ?? "");
  return Number.isFinite(J) ? J : E;
}
function Hg(r, z, E) {
  var f;
  return (f = r.states) != null && f[`number.${z}`] ? r.callService("number", "set_value", { entity_id: `number.${z}`, value: E }) : r.callService("input_number", "set_value", { entity_id: `input_number.${z}`, value: E });
}
function Rg(r, z, E) {
  return vo(r) ? r.callService("ki_ems", z, E) : r.callService("pyscript", `ems_${z}`, E);
}
function Ug(r, z) {
  const E = vo(r);
  return r.callWS({
    type: "call_service",
    domain: E ? "ki_ems" : "pyscript",
    service: E ? "fetch_history" : "ems_fetch_history",
    service_data: z,
    return_response: !0
  });
}
function Cs() {
  const r = /* @__PURE__ */ new Date(), z = r.getFullYear(), E = String(r.getMonth() + 1).padStart(2, "0"), f = String(r.getDate()).padStart(2, "0");
  return `${z}-${E}-${f}`;
}
function Ch(r, z, E) {
  const [f, J, ee] = r.split("-").map(Number), ce = new Date(f, (J || 1) - 1, ee || 1);
  z === "day" ? ce.setDate(ce.getDate() + E) : z === "week" ? ce.setDate(ce.getDate() + E * 7) : z === "month" ? ce.setMonth(ce.getMonth() + E) : ce.setFullYear(ce.getFullYear() + E);
  const re = ce.getFullYear(), q = String(ce.getMonth() + 1).padStart(2, "0"), Y = String(ce.getDate()).padStart(2, "0");
  return `${re}-${q}-${Y}`;
}
function Dh(r, z, E) {
  return r === "day" ? z % 3 === 0 || z === E - 1 : r === "week" || r === "year" ? !0 : z === 0 || (z + 1) % 5 === 0 || z === E - 1;
}
const Hh = [
  { key: "solar_w", label: "Solar PV", color: "#f59e0b" },
  { key: "home_w", label: "Hauslast", color: "#6366f1" },
  { key: "grid_w", label: "Netz (+/-)", color: "#ef4444" },
  { key: "storage_w", label: "Akku (+/-)", color: "#10b981" }
], kg = ({ hass: r }) => {
  var K, pe;
  const [z, E] = We.useState("day"), [f, J] = We.useState(Cs()), [ee, ce] = We.useState("total"), [re, q] = We.useState("power"), [Y, A] = We.useState(!1), [x, H] = We.useState(!1), [_e, $] = We.useState(null), [Q, V] = We.useState(null), [te, fe] = We.useState(null), ge = async () => {
    H(!0), $(null);
    try {
      const _ = await Ug(r, {
        period: z,
        date: f,
        system_id: ee,
        include_forecasts: Y
      }), w = (_ == null ? void 0 : _.response) || _;
      if (!w || !Array.isArray(w.points))
        throw new Error("Unerwartete Antwort vom History-Service.");
      w.error && $(w.error), V(w);
    } catch (_) {
      $((_ == null ? void 0 : _.message) || "Historische Daten konnten nicht geladen werden.");
    } finally {
      H(!1);
    }
  };
  We.useEffect(() => {
    fe(null), ge();
  }, [z, f, ee, Y]);
  const ue = (Q == null ? void 0 : Q.points) || [], me = Q == null ? void 0 : Q.summary, Z = te !== null ? ue[te] : null, B = f === Cs(), le = 760, Ne = 260, ae = 56, ze = 18, N = 18, se = 38, ve = le - ae - ze, ne = Ne - N - se, O = Math.max(1, ue.length), D = ve / O, U = (_) => ae + (_ + 0.5) * D, F = z === "day" && re === "power", ye = ue.flatMap((_) => {
    const w = [_.solar_w, _.home_w, _.grid_w, _.storage_w];
    return Y && (typeof _.forecast_pv_w == "number" && w.push(_.forecast_pv_w), typeof _.forecast_load_w == "number" && w.push(_.forecast_load_w)), w;
  }), Ve = ye.length ? Math.min(0, ...ye) : -500, Ze = ye.length ? Math.max(500, ...ye) : 1e3, Je = Math.max(200, Ze - Ve), d = (_) => N + ne - (_ - Ve) / Je * ne, T = Math.max(
    0.5,
    ...ue.map(
      (_) => Math.max(
        _.solar_kwh,
        _.home_kwh,
        _.grid_import_kwh,
        _.grid_export_kwh,
        Y && typeof _.forecast_pv_kwh == "number" ? _.forecast_pv_kwh : 0,
        Y && typeof _.forecast_load_kwh == "number" ? _.forecast_load_kwh : 0
      )
    )
  ), G = (_) => N + ne - Math.max(0, _) / T * ne, X = (_, w) => {
    const de = [];
    let Ge = "";
    return ue.forEach((Zt, ot) => {
      const jt = _(Zt);
      typeof jt == "number" && Number.isFinite(jt) ? Ge += `${Ge === "" ? "M" : "L"}${U(ot).toFixed(1)},${w(jt).toFixed(1)} ` : Ge !== "" && (de.push(Ge), Ge = "");
    }), Ge !== "" && de.push(Ge), de;
  }, xe = Y ? X((_) => F ? _.forecast_pv_w : _.forecast_pv_kwh, F ? d : G) : [], L = Y ? X((_) => F ? _.forecast_load_w : _.forecast_load_kwh, F ? d : G) : [], ie = 175, C = ie - N - se, P = (_) => N + C - Math.max(0, Math.min(100, _)) / 100 * C, k = X((_) => _.battery_soc, P);
  return /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card", style: { padding: "14px 18px" }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-history-toolbar", children: [
        /* @__PURE__ */ i.jsx("div", { className: "ems-segmented", children: [
          ["day", "Tag"],
          ["week", "Woche"],
          ["month", "Monat"],
          ["year", "Jahr"]
        ].map(([_, w]) => /* @__PURE__ */ i.jsx(
          "button",
          {
            className: `ems-seg-btn ${z === _ ? "active" : ""}`,
            onClick: () => E(_),
            children: w
          },
          _
        )) }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-date-nav", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "ems-btn",
              onClick: () => J((_) => Ch(_, z, -1)),
              title: "Vorheriger Zeitraum",
              children: "◀"
            }
          ),
          /* @__PURE__ */ i.jsx(
            "input",
            {
              type: "date",
              className: "ems-date-input",
              value: f,
              max: Cs(),
              onChange: (_) => {
                _.target.value && J(_.target.value);
              },
              "aria-label": "Datum auswählen"
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "ems-btn",
              disabled: B,
              onClick: () => J((_) => Ch(_, z, 1)),
              title: "Nächster Zeitraum",
              children: "▶"
            }
          ),
          !B && /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: () => J(Cs()), children: "Heute" })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "ems-segmented", children: [
          ["total", "Gesamt"],
          ["energiesystem", "Energiesystem"],
          ["goethe", "Goethe"]
        ].map(([_, w]) => /* @__PURE__ */ i.jsx(
          "button",
          {
            className: `ems-seg-btn ${ee === _ ? "active" : ""}`,
            onClick: () => ce(_),
            children: w
          },
          _
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, flexWrap: "wrap", gap: 8 }, children: [
        /* @__PURE__ */ i.jsx("div", { style: { fontSize: 15, fontWeight: 700 }, children: (Q == null ? void 0 : Q.range_label) || f }),
        /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: `ems-btn ${Y ? "primary" : ""}`,
              onClick: () => A((_) => !_),
              title: "Historische & aktuelle PV- und Lastprognosen gestrichelt überlagern",
              children: Y ? "✓ Prognosen eingeblendet" : "+ Prognosen einblenden"
            }
          ),
          /* @__PURE__ */ i.jsx("span", { className: `ems-badge ${(Q == null ? void 0 : Q.source) === "prod_recorder" ? "emerald" : "muted"}`, children: (Q == null ? void 0 : Q.source) === "prod_recorder" ? "Prod-Recorder Historie" : (Q == null ? void 0 : Q.source) || "Lädt…" }),
          /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: ge, disabled: x, children: x ? "Lädt…" : "↻ Aktualisieren" })
        ] })
      ] })
    ] }),
    _e && /* @__PURE__ */ i.jsx("div", { className: "ems-alert warning", children: _e }),
    me && /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi-grid", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Solarertrag" }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#f59e0b" }, children: [
          me.solar_kwh.toFixed(1),
          " kWh"
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-sub", children: Y && me.forecast_pv_kwh != null ? `Prognose ${me.forecast_pv_kwh.toFixed(1)} kWh${me.pv_mae_kwh != null ? ` · MAE ${me.pv_mae_kwh.toFixed(2)}` : ""}` : `CO₂ gespart: ${me.co2_saved_kg.toFixed(1)} kg` })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Hausverbrauch" }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#818cf8" }, children: [
          me.home_kwh.toFixed(1),
          " kWh"
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-sub", children: Y && me.forecast_load_kwh != null ? `Prognose ${me.forecast_load_kwh.toFixed(1)} kWh${me.load_mae_kwh != null ? ` · MAE ${me.load_mae_kwh.toFixed(2)}` : ""}` : "Batteriekompensiert" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Netzbezug / Einspeisung" }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", children: [
          /* @__PURE__ */ i.jsx("span", { style: { color: "#ef4444" }, children: me.grid_import_kwh.toFixed(1) }),
          /* @__PURE__ */ i.jsx("span", { style: { fontSize: 14, opacity: 0.5 }, children: " / " }),
          /* @__PURE__ */ i.jsx("span", { style: { color: "#06b6d4" }, children: me.grid_export_kwh.toFixed(1) })
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-sub", children: "kWh Bezug / Export" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Speicher (Laden / Entl.)" }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
          me.storage_charged_kwh.toFixed(1),
          " / ",
          me.storage_discharged_kwh.toFixed(1)
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-sub", children: "kWh durchgesetzt" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Autarkie & Ersparnis" }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
          me.autarky_pct.toFixed(0),
          " %"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
          "Eigenverbr. ",
          me.self_consumption_pct.toFixed(0),
          "% · ~",
          me.estimated_savings_eur.toFixed(2),
          " €"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("h3", { className: "ems-card-title", children: F ? "Leistungsverlauf (W)" : "Energieverlauf (kWh)" }),
          /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: Z ? /* @__PURE__ */ i.jsxs("strong", { style: { color: "var(--ems-text)" }, children: [
            Z.full_label,
            " · PV ",
            F ? `${Math.round(Z.solar_w)} W` : `${Z.solar_kwh.toFixed(2)} kWh`,
            Y && Z.forecast_pv_w != null ? ` (Prog: ${F ? `${Math.round(Z.forecast_pv_w)} W` : `${(K = Z.forecast_pv_kwh) == null ? void 0 : K.toFixed(2)} kWh`})` : "",
            " ",
            "· Haus ",
            F ? `${Math.round(Z.home_w)} W` : `${Z.home_kwh.toFixed(2)} kWh`,
            Y && Z.forecast_load_w != null ? ` (Prog: ${F ? `${Math.round(Z.forecast_load_w)} W` : `${(pe = Z.forecast_load_kwh) == null ? void 0 : pe.toFixed(2)} kWh`})` : "",
            " ",
            "· Netz ",
            F ? `${Math.round(Z.grid_w)} W` : `+${Z.grid_import_kwh.toFixed(2)} / -${Z.grid_export_kwh.toFixed(2)} kWh`
          ] }) : "Mit der Maus über den Verlauf fahren für exakte Werte" })
        ] }),
        z === "day" && /* @__PURE__ */ i.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: `ems-seg-btn ${re === "power" ? "active" : ""}`,
              onClick: () => q("power"),
              children: "Leistung (W)"
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: `ems-seg-btn ${re === "energy" ? "active" : ""}`,
              onClick: () => q("energy"),
              children: "Energie (kWh)"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 10, fontSize: 12 }, children: [
        F ? Hh.map((_) => /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: _.color, display: "inline-block" } }),
          _.label
        ] }, _.key)) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#f59e0b", display: "inline-block" } }),
            "Solar PV (kWh)"
          ] }),
          /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#6366f1", display: "inline-block" } }),
            "Hausverbrauch (kWh)"
          ] }),
          /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#ef4444", display: "inline-block" } }),
            "Netzbezug (kWh)"
          ] }),
          /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "#06b6d4", display: "inline-block" } }),
            "Einspeisung (kWh)"
          ] })
        ] }),
        Y && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          xe.length > 0 && /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 14, height: 0, borderTop: "2px dashed #fbbf24", display: "inline-block" } }),
            "PV-Prognose"
          ] }),
          L.length > 0 && /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ i.jsx("span", { style: { width: 14, height: 0, borderTop: "2px dashed #a5b4fc", display: "inline-block" } }),
            "Last-Prognose"
          ] })
        ] })
      ] }),
      !(Q != null && Q.has_data) && !(Y && (xe.length > 0 || L.length > 0)) ? /* @__PURE__ */ i.jsx("div", { style: { padding: "28px 0", color: "var(--ems-muted)", fontSize: 13 }, children: x ? "Lade historische Recorder-Statistiken…" : `Für ${(Q == null ? void 0 : Q.range_label) || f} liegen noch keine Recorder-Statistiken vor.` }) : /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${le} ${Ne}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((_) => {
          const w = F ? Ve + Je * _ : T * _, de = F ? d(w) : G(w);
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: ae, y1: de, x2: le - ze, y2: de, stroke: "rgba(148,163,184,0.14)", strokeWidth: "1" }),
            /* @__PURE__ */ i.jsx("text", { x: ae - 8, y: de + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: F ? `${Math.round(w)} W` : `${w.toFixed(1)} kWh` })
          ] }, _);
        }),
        /* @__PURE__ */ i.jsx("line", { x1: ae, y1: N + ne, x2: le - ze, y2: N + ne, stroke: "rgba(148,163,184,0.28)" }),
        ue.map((_, w) => {
          const de = U(w), Ge = Dh(z, w, ue.length);
          return /* @__PURE__ */ i.jsx("g", { children: Ge && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              "line",
              {
                x1: de,
                y1: N,
                x2: de,
                y2: N + ne + 4,
                stroke: "rgba(148,163,184,0.12)",
                strokeDasharray: "3 3"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "text",
              {
                x: de,
                y: Ne - 12,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10.5",
                opacity: te === w ? 1 : 0.72,
                fontWeight: te === w ? 700 : 400,
                children: _.label
              }
            )
          ] }) }, `x-${w}`);
        }),
        F ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            "line",
            {
              x1: ae,
              y1: d(0),
              x2: le - ze,
              y2: d(0),
              stroke: "rgba(148,163,184,0.4)",
              strokeDasharray: "4 4"
            }
          ),
          Hh.map((_) => X((de) => de.has_data ? de[_.key] : null, d).map((de, Ge) => /* @__PURE__ */ i.jsx("path", { d: de, fill: "none", stroke: _.color, strokeWidth: "2.2" }, `${_.key}-${Ge}`)))
        ] }) : ue.map((_, w) => {
          if (!_.has_data) return null;
          const de = Math.max(6, D - 4), Ge = Math.max(2, de / 4 - 1), Zt = ae + w * D + 2, ot = G(0), jt = [
            { v: _.solar_kwh, c: "#f59e0b" },
            { v: _.home_kwh, c: "#6366f1" },
            { v: _.grid_import_kwh, c: "#ef4444" },
            { v: _.grid_export_kwh, c: "#06b6d4" }
          ];
          return /* @__PURE__ */ i.jsx("g", { children: jt.map((fl, al) => {
            const Zl = Math.max(0, ot - G(fl.v));
            return Zl < 0.5 ? null : /* @__PURE__ */ i.jsx(
              "rect",
              {
                x: Zt + al * (Ge + 1),
                y: G(fl.v),
                width: Ge,
                height: Zl,
                rx: "2",
                fill: fl.c,
                opacity: te === w ? 1 : 0.78
              },
              al
            );
          }) }, `bars-${w}`);
        }),
        Y && xe.map((_, w) => /* @__PURE__ */ i.jsx(
          "path",
          {
            d: _,
            fill: "none",
            stroke: "#fbbf24",
            strokeWidth: "2.2",
            strokeDasharray: "6 4",
            opacity: "0.92"
          },
          `fcpv-${w}`
        )),
        Y && L.map((_, w) => /* @__PURE__ */ i.jsx(
          "path",
          {
            d: _,
            fill: "none",
            stroke: "#a5b4fc",
            strokeWidth: "2.2",
            strokeDasharray: "6 4",
            opacity: "0.92"
          },
          `fcload-${w}`
        )),
        ue.map((_, w) => /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => fe(w),
            onMouseLeave: () => fe(null),
            style: { cursor: "crosshair" },
            children: [
              te === w && /* @__PURE__ */ i.jsx(
                "line",
                {
                  x1: U(w),
                  y1: N,
                  x2: U(w),
                  y2: N + ne,
                  stroke: "rgba(255,255,255,0.45)",
                  strokeWidth: "1.2"
                }
              ),
              /* @__PURE__ */ i.jsx("rect", { x: ae + w * D, y: N, width: D, height: ne, fill: "transparent" })
            ]
          },
          `hit-${w}`
        ))
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsx("div", { className: "ems-card-header", children: /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h3", { className: "ems-card-title", children: "Speicher-Ladestand (SoC %)" }),
        /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: Z && Z.battery_soc !== null ? `${Z.full_label}: Ø ${Z.battery_soc.toFixed(1)} %` : "Durchschnittlicher Speicher-Ladestand über den gewählten Zeitraum" })
      ] }) }),
      k.length === 0 ? /* @__PURE__ */ i.jsx("div", { style: { padding: "18px 0", color: "var(--ems-muted)", fontSize: 13 }, children: "Keine SoC-Statistiken für diesen Zeitraum vorhanden." }) : /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${le} ${ie}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 25, 50, 75, 100].map((_) => {
          const w = P(_);
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: ae, y1: w, x2: le - ze, y2: w, stroke: "rgba(148,163,184,0.14)" }),
            /* @__PURE__ */ i.jsxs("text", { x: ae - 8, y: w + 4, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: [
              _,
              " %"
            ] })
          ] }, _);
        }),
        /* @__PURE__ */ i.jsx("line", { x1: ae, y1: N + C, x2: le - ze, y2: N + C, stroke: "rgba(148,163,184,0.28)" }),
        ue.map((_, w) => {
          const de = U(w);
          return Dh(z, w, ue.length) ? /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx(
              "line",
              {
                x1: de,
                y1: N,
                x2: de,
                y2: N + C + 4,
                stroke: "rgba(148,163,184,0.12)",
                strokeDasharray: "3 3"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "text",
              {
                x: de,
                y: ie - 12,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10.5",
                opacity: te === w ? 1 : 0.72,
                fontWeight: te === w ? 700 : 400,
                children: _.label
              }
            )
          ] }, `soc-x-${w}`) : null;
        }),
        k.map((_, w) => /* @__PURE__ */ i.jsx("path", { d: _, fill: "none", stroke: "#10b981", strokeWidth: "2.5" }, w)),
        ue.map((_, w) => /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => fe(w),
            onMouseLeave: () => fe(null),
            style: { cursor: "crosshair" },
            children: [
              _.battery_soc !== null && /* @__PURE__ */ i.jsx(
                "circle",
                {
                  cx: U(w),
                  cy: P(_.battery_soc),
                  r: te === w ? 4.5 : 2.5,
                  fill: "#10b981"
                }
              ),
              /* @__PURE__ */ i.jsx("rect", { x: ae + w * D, y: N, width: D, height: C, fill: "transparent" })
            ]
          },
          `soc-dot-${w}`
        ))
      ] })
    ] })
  ] });
}, Zn = {
  charge_grid: { label: "Netzladung", color: "#06b6d4", bg: "rgba(6, 182, 212, 0.16)" },
  discharge_peak: { label: "Peak-Entladung", color: "#f97316", bg: "rgba(249, 115, 22, 0.16)" },
  hold_soc: { label: "Reserve halten", color: "#a855f7", bg: "rgba(168, 85, 247, 0.16)" },
  pv_surplus: { label: "PV-Überschuss", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.16)" },
  self_consumption: { label: "Eigenverbrauch", color: "#10b981", bg: "rgba(16, 185, 129, 0.14)" },
  manual: { label: "Manuell", color: "#94a3b8", bg: "rgba(148, 163, 184, 0.14)" }
};
function Rh(r) {
  return !r || Math.abs(r) < 5 ? "0 W" : `${r > 0 ? "+" : ""}${Math.round(r)} W`;
}
const Bg = ({
  schedule: r,
  summary: z,
  pendingCommands: E,
  dryRun: f,
  busy: J,
  onApplyPlan: ee,
  onRefreshPv: ce
}) => {
  const [re, q] = We.useState(null), [Y, A] = We.useState(!1);
  if (!r || r.length === 0)
    return /* @__PURE__ */ i.jsxs("div", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Dynamischer Fahrplan (Power Dock & Marstek Venus E)" }),
        /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: ce, children: "PV-Prognose laden" })
      ] }),
      /* @__PURE__ */ i.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Warte auf Optimierer-Berechnung (`sensor.ems_optimizer_plan`)…" })
    ] });
  const x = r.length, H = 740, _e = 225, $ = 44, Q = 42, V = 18, te = 34, fe = H - $ - Q, ge = _e - V - te, ue = fe / x, me = Math.max(
    2,
    ...r.map((N) => Math.max(N.pv_kw, N.load_kw + ((N.ev_w || 0) + (N.hp_w || 0)) / 1e3))
  ), Z = (N) => V + ge - N / me * ge, B = (N) => V + ge - Math.max(0, Math.min(100, N)) / 100 * ge, le = r.map((N, se) => `${se === 0 ? "M" : "L"}${($ + (se + 0.5) * ue).toFixed(1)},${B(N.projected_soc).toFixed(1)}`).join(" "), Ne = r.map((N, se) => `${se === 0 ? "M" : "L"}${($ + (se + 0.5) * ue).toFixed(1)},${Z(N.load_kw).toFixed(1)}`).join(" "), ae = re !== null ? r[re] : null, ze = Y ? r : r.slice(0, 12);
  return /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
    /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsxs("h2", { className: "ems-card-title", children: [
            "Multi-Objective MPC Fahrplan (",
            z.horizon_hours || x,
            "h · ",
            z.solver || "LP",
            ")"
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
            "Nordpool + PV + ",
            /* @__PURE__ */ i.jsx("strong", { children: z.load_forecast_source || "Lastprofil" }),
            " + Netzzustand · Break-Even:",
            " ",
            /* @__PURE__ */ i.jsx("strong", { children: z.break_even_charge_price ? `${Number(z.break_even_charge_price).toFixed(3)} €/kWh` : "—" }),
            z.para14a_active && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge rose", style: { marginLeft: 8 }, children: [
              "§ 14a EnWG ≤ ",
              z.para14a_limit_w || 4200,
              " W"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: ce, children: "☀ PV-Prognose aktualisieren" }),
          /* @__PURE__ */ i.jsx("button", { className: "ems-btn primary", disabled: J, onClick: ee, children: J ? "Wendet an…" : f ? "Plan jetzt anwenden (Dry-Run)" : "Plan jetzt LIVE anwenden" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ i.jsx("span", { children: "Kosten (Basis → MPC)" }),
          /* @__PURE__ */ i.jsxs("strong", { children: [
            Number(z.baseline_cost_eur ?? 0).toFixed(2),
            " € →",
            " ",
            /* @__PURE__ */ i.jsxs("span", { style: { color: "#10b981" }, children: [
              Number(z.optimized_cost_eur ?? 0).toFixed(2),
              " €"
            ] }),
            " ",
            /* @__PURE__ */ i.jsxs("span", { style: { fontSize: 11, color: "#10b981" }, children: [
              "(+",
              Number(z.estimated_savings_eur ?? 0).toFixed(2),
              " €)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ i.jsx("span", { children: "Netzdienlichkeit & CO₂" }),
          /* @__PURE__ */ i.jsxs("strong", { style: { color: Number(z.grid_friendliness_score ?? 50) >= 60 ? "#10b981" : "#f59e0b" }, children: [
            Number(z.grid_friendliness_score ?? 50).toFixed(0),
            "/100 · −",
            Number(z.co2_savings_kg ?? 0).toFixed(2),
            " kg CO₂"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ i.jsx("span", { children: "Peak-Import (Basis → MPC)" }),
          /* @__PURE__ */ i.jsxs("strong", { children: [
            Number(z.baseline_peak_import_kw ?? 0).toFixed(2),
            " →",
            " ",
            /* @__PURE__ */ i.jsxs("span", { style: { color: "#38bdf8" }, children: [
              Number(z.optimized_peak_import_kw ?? 0).toFixed(2),
              " kW"
            ] }),
            Number(z.peak_reduction_pct ?? 0) > 0 && /* @__PURE__ */ i.jsxs("span", { style: { fontSize: 11, color: "#10b981" }, children: [
              " (−",
              Number(z.peak_reduction_pct).toFixed(0),
              "%)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
          /* @__PURE__ */ i.jsx("span", { children: "Netzladung / Wallbox / WP" }),
          /* @__PURE__ */ i.jsxs("strong", { style: { color: "#06b6d4" }, children: [
            Number(z.planned_grid_charge_kwh ?? 0).toFixed(1),
            " Akku · ",
            Number(z.planned_ev_kwh ?? 0).toFixed(1),
            " EV ·",
            " ",
            /* @__PURE__ */ i.jsxs("span", { style: { color: "#f43f5e" }, children: [
              Number(z.planned_hp_kwh ?? 0).toFixed(1),
              " kWh WP"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8, fontSize: 11, color: "var(--ems-muted)", alignItems: "center" }, children: [
        Object.entries(Zn).filter(([N]) => N !== "manual").map(([N, se]) => /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: se.color, display: "inline-block" } }),
          se.label
        ] }, N)),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: "#38bdf8", display: "inline-block" } }),
          "Wallbox EV"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 9, height: 9, borderRadius: 2, background: "#f43f5e", display: "inline-block" } }),
          "Wärmepumpen (EG+OG)"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, background: "#10b981", display: "inline-block" } }),
          "Progn. SoC (%)"
        ] }),
        ae && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          ae.label,
          ": ",
          ae.price.toFixed(3),
          " €/kWh · Stress ",
          Math.round(ae.grid_stress ?? 50),
          "/100 · PV ",
          ae.pv_kw.toFixed(2),
          " kW",
          (ae.ev_w ?? 0) > 100 ? ` · EV ${(Number(ae.ev_w) / 1e3).toFixed(1)} kW` : "",
          " · SoC",
          " ",
          ae.projected_soc.toFixed(0),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${H} ${_e}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 25, 50, 75, 100].map((N) => {
          const se = B(N), ve = me * N / 100;
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: $, y1: se, x2: H - Q, y2: se, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ i.jsxs("text", { x: $ - 6, y: se + 3, textAnchor: "end", fill: "#f59e0b", fontSize: "9.5", opacity: "0.8", children: [
              ve.toFixed(1),
              "kW"
            ] }),
            /* @__PURE__ */ i.jsxs("text", { x: H - Q + 6, y: se + 3, textAnchor: "start", fill: "#10b981", fontSize: "9.5", opacity: "0.85", children: [
              N,
              "%"
            ] })
          ] }, N);
        }),
        r.map((N, se) => {
          const ve = $ + se * ue, ne = Zn[N.action] || Zn.self_consumption, O = Math.max(0, Z(0) - Z(N.pv_kw)), D = x > 24 ? 4 : 2;
          return /* @__PURE__ */ i.jsxs(
            "g",
            {
              onMouseEnter: () => q(se),
              onMouseLeave: () => q(null),
              style: { cursor: "pointer" },
              children: [
                /* @__PURE__ */ i.jsx(
                  "rect",
                  {
                    x: ve + 1,
                    y: V,
                    width: Math.max(3, ue - 2),
                    height: 6,
                    rx: "2",
                    fill: ne.color,
                    opacity: re === se ? 1 : 0.85
                  }
                ),
                re === se && /* @__PURE__ */ i.jsx("rect", { x: ve, y: V, width: ue, height: ge, fill: "rgba(148,163,184,0.10)" }),
                O > 0.5 && /* @__PURE__ */ i.jsx(
                  "rect",
                  {
                    x: ve + Math.max(1.5, ue * 0.14),
                    y: Z(N.pv_kw),
                    width: Math.max(3, ue * 0.42),
                    height: O,
                    rx: "2",
                    fill: "#f59e0b",
                    opacity: "0.48"
                  }
                ),
                (N.ev_w || 0) > 100 && /* @__PURE__ */ i.jsx(
                  "rect",
                  {
                    x: ve + Math.max(2, ue * 0.56),
                    y: Z((N.ev_w || 0) / 1e3),
                    width: Math.max(3, ue * 0.34),
                    height: Math.max(1, Z(0) - Z((N.ev_w || 0) / 1e3)),
                    rx: "2",
                    fill: "#38bdf8",
                    opacity: "0.72"
                  }
                ),
                (N.hp_w || 0) > 80 && /* @__PURE__ */ i.jsx(
                  "rect",
                  {
                    x: ve + Math.max(1, ue * 0.32),
                    y: Z((N.hp_w || 0) / 1e3),
                    width: Math.max(3, ue * 0.3),
                    height: Math.max(1, Z(0) - Z((N.hp_w || 0) / 1e3)),
                    rx: "2",
                    fill: "#f43f5e",
                    opacity: "0.68"
                  }
                ),
                se % D === 0 && /* @__PURE__ */ i.jsx(
                  "text",
                  {
                    x: ve + ue / 2,
                    y: _e - 10,
                    textAnchor: "middle",
                    fill: "currentColor",
                    fontSize: "9.5",
                    opacity: se === 0 ? 1 : 0.65,
                    fontWeight: se === 0 ? 700 : 400,
                    children: N.label
                  }
                )
              ]
            },
            N.idx
          );
        }),
        /* @__PURE__ */ i.jsx("path", { d: Ne, fill: "none", stroke: "#818cf8", strokeWidth: "1.6", strokeDasharray: "4 3", opacity: "0.8" }),
        /* @__PURE__ */ i.jsx("path", { d: le, fill: "none", stroke: "#10b981", strokeWidth: "2.4" }),
        r.map((N, se) => {
          var ve;
          return /* @__PURE__ */ i.jsx(
            "circle",
            {
              cx: $ + (se + 0.5) * ue,
              cy: B(N.projected_soc),
              r: re === se || se === 0 ? 3.5 : 2,
              fill: ((ve = Zn[N.action]) == null ? void 0 : ve.color) || "#10b981"
            },
            `dot-${N.idx}`
          );
        })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsxs("h2", { className: "ems-card-title", children: [
            "Geplante Geräte-Steuerbefehle (Aktuelle Stunde: ",
            r[0].label,
            ")"
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: "Exakte Home-Assistant-Service-Calls für SOLIX Power Dock, Marstek Venus E 3.0 & V1 Smart EV Charger" })
        ] }),
        /* @__PURE__ */ i.jsxs("span", { className: `ems-badge ${f ? "amber" : "rose"}`, children: [
          E.length,
          " Befehle · ",
          f ? "Dry-Run geschützt" : "LIVE"
        ] })
      ] }),
      E.length === 0 ? /* @__PURE__ */ i.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Keine Steuerbefehle aktiv (Manuell oder beide Geräte deaktiviert)." }) : /* @__PURE__ */ i.jsx("div", { className: "ems-log-list", children: E.map((N, se) => /* @__PURE__ */ i.jsx("div", { className: "ems-log-item", children: /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("span", { className: "ems-badge indigo", style: { marginRight: 8 }, children: N.device }),
        /* @__PURE__ */ i.jsxs("strong", { children: [
          N.domain,
          ".",
          N.service
        ] }),
        " ",
        "→ ",
        /* @__PURE__ */ i.jsx("code", { children: N.entity_id }),
        N.payload && Object.keys(N.payload).length > 0 && /* @__PURE__ */ i.jsx("span", { style: { marginLeft: 6, color: "#10b981", fontFamily: "monospace" }, children: JSON.stringify(N.payload) }),
        /* @__PURE__ */ i.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 3 }, children: N.reason })
      ] }) }, `${N.entity_id}-${se}`)) })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Stundenplan: Power Dock, Marstek Venus E & Wallbox" }),
          /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: "Multi-Objective MPC nach Strompreis, PV-Prognose, KI-Last, Netzstress & § 14a EnWG" })
        ] }),
        r.length > 12 && /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: () => A((N) => !N), children: Y ? "Weniger anzeigen" : `Alle ${r.length} Stunden anzeigen` })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "ems-table-wrap", children: /* @__PURE__ */ i.jsxs("table", { className: "ems-table", children: [
        /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("th", { children: "Stunde" }),
          /* @__PURE__ */ i.jsx("th", { children: "Preis · Stress" }),
          /* @__PURE__ */ i.jsx("th", { children: "PV / Last" }),
          /* @__PURE__ */ i.jsx("th", { children: "Aktion" }),
          /* @__PURE__ */ i.jsx("th", { children: "Power Dock" }),
          /* @__PURE__ */ i.jsx("th", { children: "Marstek" }),
          /* @__PURE__ */ i.jsx("th", { children: "Wallbox EV" }),
          /* @__PURE__ */ i.jsx("th", { children: "WP (EG+OG)" }),
          /* @__PURE__ */ i.jsx("th", { children: "SoC" })
        ] }) }),
        /* @__PURE__ */ i.jsx("tbody", { children: ze.map((N) => {
          var O, D, U;
          const se = Zn[N.action] || Zn.self_consumption, ve = Math.round(N.grid_stress ?? 50), ne = ve <= 35 ? "#10b981" : ve >= 69 ? "#ef4444" : "#f59e0b";
          return /* @__PURE__ */ i.jsxs("tr", { className: N.idx === 0 ? "now-row" : void 0, children: [
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("strong", { children: N.label }),
              N.idx === 0 && /* @__PURE__ */ i.jsx("span", { className: "ems-badge emerald", style: { marginLeft: 6 }, children: "Jetzt" })
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              N.price.toFixed(3),
              " €",
              " ",
              /* @__PURE__ */ i.jsxs("span", { style: { color: ne, fontSize: 11, fontWeight: 600 }, children: [
                "· ",
                ve
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("span", { style: { color: "#f59e0b" }, children: N.pv_kw.toFixed(2) }),
              " /",
              " ",
              /* @__PURE__ */ i.jsxs("span", { children: [
                N.load_kw.toFixed(2),
                " kW"
              ] })
            ] }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx(
              "span",
              {
                className: "ems-badge",
                style: { color: se.color, background: se.bg, borderColor: `${se.color}44` },
                children: se.label
              }
            ) }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("span", { style: { fontWeight: 600 }, children: N.power_dock_action }),
              " ",
              /* @__PURE__ */ i.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
                "(",
                Rh(N.power_dock_w),
                " · ",
                N.pd_soc.toFixed(0),
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("span", { style: { fontWeight: 600 }, children: N.marstek_action }),
              " ",
              /* @__PURE__ */ i.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
                "(",
                Rh(N.marstek_w),
                " · ",
                N.ms_soc.toFixed(0),
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ i.jsx("td", { children: (N.ev_w || 0) > 100 ? /* @__PURE__ */ i.jsxs("span", { style: { color: "#38bdf8", fontWeight: 700 }, children: [
              "+",
              (Number(N.ev_w) / 1e3).toFixed(2),
              " kW"
            ] }) : /* @__PURE__ */ i.jsx("span", { style: { color: "var(--ems-muted)" }, children: "—" }) }),
            /* @__PURE__ */ i.jsx("td", { children: (N.hp_w || 0) > 80 ? /* @__PURE__ */ i.jsxs("span", { style: { color: "#f43f5e", fontWeight: 700 }, children: [
              "+",
              (Number(N.hp_w) / 1e3).toFixed(2),
              " kW",
              " ",
              /* @__PURE__ */ i.jsxs("span", { style: { color: "var(--ems-muted)", fontWeight: 400 }, children: [
                "(",
                (O = N.eg_temp_c) == null ? void 0 : O.toFixed(1),
                "°/",
                (D = N.og_temp_c) == null ? void 0 : D.toFixed(1),
                "°)"
              ] })
            ] }) : /* @__PURE__ */ i.jsxs("span", { style: { color: "var(--ems-muted)" }, children: [
              "Puffer (",
              ((U = N.eg_temp_c) == null ? void 0 : U.toFixed(1)) ?? "—",
              "°)"
            ] }) }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs("strong", { children: [
              N.projected_soc.toFixed(0),
              " %"
            ] }) })
          ] }, N.idx);
        }) })
      ] }) })
    ] })
  ] });
}, Gg = ({ hass: r, busy: z, onRetrain: E }) => {
  var xe, L, ie, C, P, k;
  const [f, J] = We.useState("today"), [ee, ce] = We.useState(null), re = (xe = r.states) == null ? void 0 : xe["sensor.ems_load_forecast_today_kwh"], q = (L = r.states) == null ? void 0 : L["sensor.ems_load_forecast_tomorrow_kwh"], Y = Ds(r, "ems_load_forecast_model"), A = (re == null ? void 0 : re.attributes) || {}, x = (q == null ? void 0 : q.attributes) || {}, H = (Y == null ? void 0 : Y.state) || "Auto (Bester Backtest)", _e = ((ie = Y == null ? void 0 : Y.attributes) == null ? void 0 : ie.options) || [
    "Auto (Bester Backtest)",
    "KI-Modell (MLP 30d)",
    "Saisonale Baseline (56d)",
    "Statisches Profil"
  ], $ = f === "tomorrow" ? x.hourly_tomorrow_kwh || [] : A.hourly_today_kwh || [], Q = f === "tomorrow" ? x.p10_tomorrow_kwh || [] : A.p10_today_kwh || [], V = f === "tomorrow" ? x.p90_tomorrow_kwh || [] : A.p90_today_kwh || [], te = f === "tomorrow" ? x.neural_tomorrow_kwh || [] : A.neural_today_kwh || [], fe = f === "tomorrow" ? x.seasonal_tomorrow_kwh || [] : A.seasonal_today_kwh || [], ge = A.neural_metrics || null, ue = A.seasonal_metrics || null, me = A.winner_model || "seasonal", Z = A.active_model || "seasonal", B = A.complete_days || 0, le = A.context_days || 30, Ne = (/* @__PURE__ */ new Date()).getHours(), ae = 740, ze = 225, N = 50, se = 16, ve = 18, ne = 34, O = ae - N - se, D = ze - ve - ne, U = O / 24, F = (K) => N + (K + 0.5) * U, ye = [...$, ...V, ...te, ...fe].filter(
    (K) => typeof K == "number" && Number.isFinite(K)
  ), Ve = Math.max(0.8, ...ye) * 1.08, Ze = (K) => ve + D - Math.max(0, K) / Ve * D, Je = (K) => K.map((pe, _) => `${_ === 0 ? "M" : "L"}${F(_).toFixed(1)},${Ze(pe).toFixed(1)}`).join(" "), d = Q.length === 24 && V.length === 24 ? [
    ...V.map((K, pe) => `${F(pe).toFixed(1)},${Ze(K).toFixed(1)}`),
    ...[...Q].reverse().map((K, pe) => `${F(23 - pe).toFixed(1)},${Ze(K).toFixed(1)}`)
  ].join(" ") : "", T = te.length ? te.reduce((K, pe) => K + pe, 0) : null, G = fe.length ? fe.reduce((K, pe) => K + pe, 0) : null, X = $.length ? $.reduce((K, pe) => K + pe, 0) : 0;
  return /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("h2", { className: "ems-card-title", children: [
          "KI-Lastprognose (",
          le,
          "d MLP & 56d Saisonale Baseline)"
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
          "Trainiert auf ",
          B,
          " Tagen batteriekompensierter Hauslast · Aktives Modell:",
          " ",
          /* @__PURE__ */ i.jsx("strong", { children: A.active_model_label || "wird trainiert…" }),
          " (",
          X.toFixed(1),
          " kWh",
          " ",
          f === "today" ? "heute" : "morgen",
          ")"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${f === "today" ? "active" : ""}`, onClick: () => J("today"), children: "Heute" }),
          /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${f === "tomorrow" ? "active" : ""}`, onClick: () => J("tomorrow"), children: "Morgen" })
        ] }),
        /* @__PURE__ */ i.jsx(
          "select",
          {
            className: "ems-select",
            value: H,
            onChange: (K) => Hs(r, "ems_load_forecast_model", K.target.value),
            children: _e.map((K) => /* @__PURE__ */ i.jsx("option", { value: K, children: K }, K))
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "ems-btn", disabled: z, onClick: E, children: z ? "Trainiert…" : "↻ Neu trainieren" })
      ] })
    ] }),
    $.length < 24 ? /* @__PURE__ */ i.jsx("div", { style: { padding: "22px 0", fontSize: 13, color: "var(--ems-muted)" }, children: "Trainiere Lastprognose-Modelle auf der historischen Hauslast (`sensor.ems_load_forecast_today_kwh`)…" }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 8, fontSize: 12, color: "var(--ems-muted)", alignItems: "center" }, children: [
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 3, background: "#818cf8", display: "inline-block" } }),
          "Aktive Prognose (",
          Z === "neural" ? "MLP" : "Saisonal",
          ")"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 8, borderRadius: 2, background: "rgba(129, 140, 248, 0.22)", display: "inline-block" } }),
          "Empirisches P10–P90 Band"
        ] }),
        te.length === 24 && fe.length === 24 && /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, borderTop: "2px dashed #f59e0b", display: "inline-block" } }),
          "Vergleich (",
          Z === "neural" ? "Saisonale Baseline" : "KI-MLP",
          ")"
        ] }),
        ee !== null && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          String(ee).padStart(2, "0"),
          ":00 – ",
          String((ee + 1) % 24).padStart(2, "0"),
          ":00:",
          " ",
          (C = $[ee]) == null ? void 0 : C.toFixed(2),
          " kWh (P10–P90: ",
          (P = Q[ee]) == null ? void 0 : P.toFixed(2),
          "–",
          (k = V[ee]) == null ? void 0 : k.toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${ae} ${ze}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((K) => {
          const pe = Ve * K, _ = Ze(pe);
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: N, y1: _, x2: ae - se, y2: _, stroke: "rgba(148,163,184,0.14)" }),
            /* @__PURE__ */ i.jsxs("text", { x: N - 8, y: _ + 3.5, textAnchor: "end", fill: "currentColor", fontSize: "10", opacity: "0.7", children: [
              pe.toFixed(2),
              " kWh"
            ] })
          ] }, K);
        }),
        /* @__PURE__ */ i.jsx("line", { x1: N, y1: ve + D, x2: ae - se, y2: ve + D, stroke: "rgba(148,163,184,0.28)" }),
        Array.from({ length: 24 }, (K, pe) => {
          const _ = pe % 3 === 0 || pe === 23, w = F(pe);
          return /* @__PURE__ */ i.jsx("g", { children: _ && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx("line", { x1: w, y1: ve, x2: w, y2: ve + D + 4, stroke: "rgba(148,163,184,0.12)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ i.jsxs(
              "text",
              {
                x: w,
                y: ze - 10,
                textAnchor: "middle",
                fill: "currentColor",
                fontSize: "10",
                opacity: ee === pe || f === "today" && pe === Ne ? 1 : 0.7,
                fontWeight: f === "today" && pe === Ne ? 700 : 400,
                children: [
                  String(pe).padStart(2, "0"),
                  ":00"
                ]
              }
            )
          ] }) }, `lh-${pe}`);
        }),
        f === "today" && /* @__PURE__ */ i.jsx(
          "line",
          {
            x1: F(Ne),
            y1: ve,
            x2: F(Ne),
            y2: ve + D,
            stroke: "#10b981",
            strokeWidth: "1.2",
            strokeDasharray: "3 3",
            opacity: "0.75"
          }
        ),
        d && /* @__PURE__ */ i.jsx("polygon", { points: d, fill: "rgba(129, 140, 248, 0.18)" }),
        Z === "neural" && fe.length === 24 && /* @__PURE__ */ i.jsx("path", { d: Je(fe), fill: "none", stroke: "#f59e0b", strokeWidth: "1.7", strokeDasharray: "5 4", opacity: "0.85" }),
        Z !== "neural" && te.length === 24 && /* @__PURE__ */ i.jsx("path", { d: Je(te), fill: "none", stroke: "#f59e0b", strokeWidth: "1.7", strokeDasharray: "5 4", opacity: "0.85" }),
        /* @__PURE__ */ i.jsx("path", { d: Je($), fill: "none", stroke: "#818cf8", strokeWidth: "2.5" }),
        $.map((K, pe) => /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => ce(pe),
            onMouseLeave: () => ce(null),
            style: { cursor: "crosshair" },
            children: [
              /* @__PURE__ */ i.jsx("circle", { cx: F(pe), cy: Ze(K), r: ee === pe ? 4.5 : 2.3, fill: "#818cf8" }),
              /* @__PURE__ */ i.jsx("rect", { x: N + pe * U, y: ve, width: U, height: D, fill: "transparent" })
            ]
          },
          `pt-${pe}`
        ))
      ] }),
      (ge || ue) && /* @__PURE__ */ i.jsx("div", { className: "ems-table-wrap", style: { marginTop: 14 }, children: /* @__PURE__ */ i.jsxs("table", { className: "ems-table", children: [
        /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("th", { children: "Modell (14-Tage Backtest)" }),
          /* @__PURE__ */ i.jsx("th", { children: "MAE" }),
          /* @__PURE__ */ i.jsx("th", { children: "RMSE" }),
          /* @__PURE__ */ i.jsx("th", { children: "sMAPE" }),
          /* @__PURE__ */ i.jsx("th", { children: "P10–P90 Band" }),
          /* @__PURE__ */ i.jsx("th", { children: f === "today" ? "Heute" : "Morgen" }),
          /* @__PURE__ */ i.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ i.jsxs("tbody", { children: [
          ge && /* @__PURE__ */ i.jsxs("tr", { className: Z === "neural" ? "now-row" : void 0, children: [
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs("strong", { children: [
              "KI-Modell (MLP ",
              le,
              "d Kontext, 128 Nodes)"
            ] }) }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ge.mae_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ge.rmse_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ge.smape_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ge.band_coverage_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ i.jsx("td", { children: T !== null ? `${T.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ i.jsx("td", { children: me === "neural" ? /* @__PURE__ */ i.jsx("span", { className: "ems-badge emerald", children: "Bester Backtest" }) : /* @__PURE__ */ i.jsx("span", { className: "ems-badge muted", children: "Referenz" }) })
          ] }),
          ue && /* @__PURE__ */ i.jsxs("tr", { className: Z === "seasonal" ? "now-row" : void 0, children: [
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx("strong", { children: "Saisonale Baseline (56d Wochentag-Median)" }) }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ue.mae_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ue.rmse_kwh.toFixed(3),
              " kWh"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ue.smape_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              ue.band_coverage_pct.toFixed(1),
              " %"
            ] }),
            /* @__PURE__ */ i.jsx("td", { children: G !== null ? `${G.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ i.jsx("td", { children: me === "seasonal" ? /* @__PURE__ */ i.jsx("span", { className: "ems-badge emerald", children: "Bester Backtest" }) : /* @__PURE__ */ i.jsx("span", { className: "ems-badge muted", children: "Referenz" }) })
          ] })
        ] })
      ] }) })
    ] })
  ] });
}, Yg = ({ hass: r, busy: z, onRefresh: E }) => {
  var Ve, Ze, Je, d, T, G, X, xe;
  const [f, J] = We.useState("today"), [ee, ce] = We.useState(null), re = (Ve = r.states) == null ? void 0 : Ve["sensor.ems_pv_forecast_today_kwh"], q = (Ze = r.states) == null ? void 0 : Ze["sensor.ems_pv_forecast_tomorrow_kwh"], Y = Ds(r, "ems_pv_forecast_model"), A = (re == null ? void 0 : re.attributes) || {}, x = (q == null ? void 0 : q.attributes) || {}, H = (Y == null ? void 0 : Y.state) || "Auto (Adaptiv + GTI)", _e = ((Je = Y == null ? void 0 : Y.attributes) == null ? void 0 : Je.options) || [
    "Auto (Adaptiv + GTI)",
    "Adaptives Ertragsmodell (21d)",
    "Physikalisches GTI-Modell"
  ], $ = f === "tomorrow" ? x.hourly_tomorrow_kwh || [] : A.hourly_today_kwh || [], Q = f === "tomorrow" ? x.p10_tomorrow_kwh || [] : A.p10_today_kwh || [], V = f === "tomorrow" ? x.p90_tomorrow_kwh || [] : A.p90_today_kwh || [], te = f === "tomorrow" ? x.energiesystem_tomorrow_kwh || [] : A.energiesystem_today_kwh || [], fe = f === "tomorrow" ? x.goethe_tomorrow_kwh || [] : A.goethe_today_kwh || [], ge = A.backtest || {}, ue = A.arrays || {}, me = $.length ? $.reduce((L, ie) => L + ie, 0) : 0, Z = 740, B = 210, le = 50, Ne = 16, ae = 16, ze = 34, N = Z - le - Ne, se = B - ae - ze, ve = N / 24, ne = (L) => le + (L + 0.5) * ve, O = [...$, ...V, ...te, ...fe].filter(
    (L) => typeof L == "number" && Number.isFinite(L)
  ), D = Math.max(0.5, ...O) * 1.12, U = (L) => ae + se - Math.max(0, L) / D * se, F = (L) => L.map((ie, C) => `${C === 0 ? "M" : "L"}${ne(C).toFixed(1)},${U(ie).toFixed(1)}`).join(" "), ye = Q.length === 24 && V.length === 24 ? [
    ...V.map((L, ie) => `${ne(ie).toFixed(1)},${U(L).toFixed(1)}`),
    ...[...Q].reverse().map((L, ie) => `${ne(23 - ie).toFixed(1)},${U(L).toFixed(1)}`)
  ].join(" ") : "";
  return /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Adaptives PV-Ertragsmodell (21d Direkt/Diffus + 3 Anlagen)" }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
          "Aktives Modell: ",
          /* @__PURE__ */ i.jsx("strong", { children: A.active_model_label || "Physik GTI" }),
          " ·",
          " ",
          me.toFixed(2),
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
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "ems-segmented", children: [
          /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${f === "today" ? "active" : ""}`, onClick: () => J("today"), children: "Heute" }),
          /* @__PURE__ */ i.jsx("button", { className: `ems-seg-btn ${f === "tomorrow" ? "active" : ""}`, onClick: () => J("tomorrow"), children: "Morgen" })
        ] }),
        /* @__PURE__ */ i.jsx(
          "select",
          {
            className: "ems-select",
            value: H,
            onChange: (L) => Hs(r, "ems_pv_forecast_model", L.target.value),
            children: _e.map((L) => /* @__PURE__ */ i.jsx("option", { value: L, children: L }, L))
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "ems-btn", disabled: z, onClick: E, children: z ? "Kalibriert…" : "↻ PV neu kalibrieren" })
      ] })
    ] }),
    ge.available && /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          "Adaptiv MAE (",
          ge.test_days,
          "d Backtest)"
        ] }),
        /* @__PURE__ */ i.jsxs("strong", { style: { color: "#10b981" }, children: [
          Number(ge.adaptive_mae_kwh).toFixed(4),
          " kWh/h"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsx("span", { children: "Physik GTI MAE (Vergleich)" }),
        /* @__PURE__ */ i.jsxs("strong", { style: { color: "#f59e0b" }, children: [
          Number(ge.gti_mae_kwh).toFixed(4),
          " kWh/h",
          " ",
          /* @__PURE__ */ i.jsxs("span", { style: { fontSize: 11, color: Number(ge.improvement_vs_gti_pct) >= 0 ? "#10b981" : "#f59e0b" }, children: [
            "(",
            Number(ge.improvement_vs_gti_pct) >= 0 ? "+" : "",
            Number(ge.improvement_vs_gti_pct).toFixed(1),
            "%)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsx("span", { children: "Tageslicht-MAE (Adaptiv vs GTI)" }),
        /* @__PURE__ */ i.jsxs("strong", { children: [
          Number(ge.adaptive_daylight_mae_kwh).toFixed(3),
          " vs ",
          Number(ge.gti_daylight_mae_kwh).toFixed(3),
          " kWh"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsx("span", { children: "P10–P90 Bandabdeckung" }),
        /* @__PURE__ */ i.jsxs("strong", { style: { color: "#38bdf8" }, children: [
          Number(ge.coverage_pct).toFixed(1),
          " %"
        ] })
      ] })
    ] }),
    $.length === 24 && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 6, fontSize: 11, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2.5, background: "#f59e0b", display: "inline-block" } }),
          "PV Gesamt"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 8, background: "rgba(245,158,11,0.22)", display: "inline-block" } }),
          "P10–P90 Band"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, background: "#38bdf8", display: "inline-block" } }),
          "Süd90°+West (Power Dock)"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, background: "#10b981", display: "inline-block" } }),
          "Ost (Goethe / Marstek)"
        ] }),
        ee !== null && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge amber", style: { marginLeft: "auto" }, children: [
          String(ee).padStart(2, "0"),
          ":00: ",
          (G = $[ee]) == null ? void 0 : G.toFixed(2),
          " kW (P10",
          " ",
          (X = Q[ee]) == null ? void 0 : X.toFixed(2),
          " – P90 ",
          (xe = V[ee]) == null ? void 0 : xe.toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${Z} ${B}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        [0, 0.25, 0.5, 0.75, 1].map((L) => {
          const ie = D * L, C = U(ie);
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: le, y1: C, x2: Z - Ne, y2: C, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ i.jsxs("text", { x: le - 6, y: C + 3, textAnchor: "end", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
              ie.toFixed(1),
              " kW"
            ] })
          ] }, L);
        }),
        ye && /* @__PURE__ */ i.jsx("polygon", { points: ye, fill: "rgba(245,158,11,0.18)" }),
        te.length === 24 && /* @__PURE__ */ i.jsx("path", { d: F(te), fill: "none", stroke: "#38bdf8", strokeWidth: "1.5", strokeDasharray: "4 3" }),
        fe.length === 24 && /* @__PURE__ */ i.jsx("path", { d: F(fe), fill: "none", stroke: "#10b981", strokeWidth: "1.5", strokeDasharray: "4 3" }),
        /* @__PURE__ */ i.jsx("path", { d: F($), fill: "none", stroke: "#f59e0b", strokeWidth: "2.4" }),
        $.map((L, ie) => /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => ce(ie),
            onMouseLeave: () => ce(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ i.jsx("rect", { x: le + ie * ve, y: ae, width: ve, height: se, fill: "transparent" }),
              ie % 3 === 0 && /* @__PURE__ */ i.jsxs("text", { x: ne(ie), y: B - 10, textAnchor: "middle", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
                String(ie).padStart(2, "0"),
                ":00"
              ] })
            ]
          },
          ie
        ))
      ] })
    ] })
  ] });
}, qg = ({ hass: r, schedule: z, busy: E, onRefresh: f }) => {
  var d, T, G, X, xe, L, ie, C, P;
  const [J, ee] = We.useState(null), ce = (d = r.states) == null ? void 0 : d["sensor.ems_hp_forecast"], re = (T = r.states) == null ? void 0 : T["sensor.ems_hp_status"], q = Ds(r, "ems_hp_season_mode"), Y = (ce == null ? void 0 : ce.attributes) || {}, A = (re == null ? void 0 : re.attributes) || {}, x = Array.isArray(A.zones) ? A.zones : [], H = Y.history_stats || {}, _e = (q == null ? void 0 : q.state) || "Heizen (Winter)", $ = ((G = q == null ? void 0 : q.attributes) == null ? void 0 : G.options) || [
    "Heizen (Winter)",
    "Kühlen (Sommer)",
    "Auto (Witterungsgeführt)",
    "Aus"
  ], Q = et(r, "ems_hp_comfort_min_c", 20.5), V = et(r, "ems_hp_comfort_max_c", 23), te = Array.isArray(Y.hourly_cop_today) ? Y.hourly_cop_today : [], fe = Array.isArray(Y.hourly_temp_out_today) ? Y.hourly_temp_out_today : [], ge = Array.isArray(Y.defrost_risk_hours_today) ? Y.defrost_risk_hours_today : [], ue = {}, me = {}, Z = {};
  for (const k of z)
    k.day === "today" && (k.eg_temp_c !== void 0 && (ue[k.hour] = k.eg_temp_c), k.og_temp_c !== void 0 && (me[k.hour] = k.og_temp_c), k.hp_w !== void 0 && (Z[k.hour] = k.hp_w));
  const B = 740, le = 205, Ne = 46, ae = 42, ze = 16, N = 32, se = B - Ne - ae, ve = le - ze - N, ne = se / 24, O = (k) => Ne + (k + 0.5) * ne, D = Math.min(-5, ...fe.length ? fe : [0]) - 1, U = Math.max(26, V + 2, ...fe.length ? fe : [24]), F = (k) => ze + ve - (k - D) / Math.max(10, U - D) * ve, ye = (k) => ze + ve - Math.max(0, Math.min(6, k)) / 6 * ve, Ve = (k, K) => k.map((pe, _) => `${_ === 0 ? "M" : "L"}${O(_).toFixed(1)},${K(pe).toFixed(1)}`).join(" "), Ze = Object.entries(ue).map(([k, K]) => [Number(k), K]).sort((k, K) => k[0] - K[0]), Je = Object.entries(me).map(([k, K]) => [Number(k), K]).sort((k, K) => k[0] - K[0]);
  return /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { flexWrap: "wrap" }, children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Wärmepumpen-Thermik & COP-Modell (Klima EG & OG · Midea Multi-Split)" }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
          "1R1C-Gebäudepuffer (",
          Q.toFixed(1),
          "–",
          V.toFixed(1),
          " °C) · COP(T_außen) inkl. Abtau-Korrektur ·",
          " ",
          "Heute: ",
          /* @__PURE__ */ i.jsxs("strong", { children: [
            Number(Y.today_elec_kwh ?? 0).toFixed(1),
            " kWh el."
          ] }),
          " (",
          Number(Y.today_thermal_kwh ?? 0).toFixed(1),
          " kWh therm., Ø COP ",
          Number(Y.avg_cop_today ?? 3.5).toFixed(2),
          ")"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ i.jsx(
          "select",
          {
            className: "ems-select",
            value: _e,
            onChange: (k) => Hs(r, "ems_hp_season_mode", k.target.value),
            children: $.map((k) => /* @__PURE__ */ i.jsxs("option", { value: k, children: [
              "WP: ",
              k
            ] }, k))
          }
        ),
        /* @__PURE__ */ i.jsx("button", { className: "ems-btn", disabled: E, onClick: f, children: E ? "Berechnet…" : "↻ WP-Modell aktualisieren" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi-grid", style: { marginBottom: 14 }, children: [
      x.map((k) => /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          /* @__PURE__ */ i.jsx("strong", { children: k.name }),
          " · ",
          k.energy_kwh ?? 0,
          " kWh ges."
        ] }),
        /* @__PURE__ */ i.jsxs("strong", { style: { color: Number(k.load_w) > 60 ? "#f43f5e" : "var(--ems-text)" }, children: [
          Math.round(Number(k.load_w || 0)),
          " W · ",
          k.temp_c != null ? `${k.temp_c}°C` : "—",
          " (Außen",
          " ",
          k.outdoor_temp_c != null ? `${k.outdoor_temp_c}°C` : "—",
          " · COP ~",
          k.cop_est ?? "—",
          ")"
        ] }),
        /* @__PURE__ */ i.jsx("div", { style: { fontSize: 11, color: "var(--ems-muted)", marginTop: 2 }, children: (k.units || []).map((K) => `${K.name}: ${K.hvac_mode} (${K.current_temp ?? "—"}→${K.target_temp ?? "—"}°C)`).join(" · ") })
      ] }, k.id)),
      /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
        /* @__PURE__ */ i.jsx("span", { children: "60d Shelly Pro EM 50 Historie" }),
        /* @__PURE__ */ i.jsxs("strong", { children: [
          "EG: ",
          Number(((X = H.eg) == null ? void 0 : X.total_kwh_60d) ?? 0).toFixed(1),
          " kWh (",
          ((xe = H.eg) == null ? void 0 : xe.active_hours_60d) ?? 0,
          "h) · OG:",
          " ",
          Number(((L = H.og) == null ? void 0 : L.total_kwh_60d) ?? 0).toFixed(1),
          " kWh (",
          ((ie = H.og) == null ? void 0 : ie.active_hours_60d) ?? 0,
          "h)"
        ] }),
        /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)", marginTop: 2 }, children: [
          "Abtau-Risiko heute: ",
          ge.length,
          " Std (−3..+4 °C & hohe Feuchte)"
        ] })
      ] })
    ] }),
    te.length === 24 && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 6, fontSize: 11, color: "var(--ems-muted)" }, children: [
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 8, background: "rgba(16,185,129,0.18)", display: "inline-block" } }),
          "Komfort-Puffer (",
          Q.toFixed(1),
          "–",
          V.toFixed(1),
          " °C)"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2.2, background: "#f43f5e", display: "inline-block" } }),
          "T_Raum EG/OG (MPC)"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, background: "#38bdf8", display: "inline-block" } }),
          "T_Außen (°C)"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ i.jsx("span", { style: { width: 12, height: 2, background: "#f59e0b", display: "inline-block" } }),
          "COP (rechte Achse)"
        ] }),
        J !== null && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge indigo", style: { marginLeft: "auto" }, children: [
          String(J).padStart(2, "0"),
          ":00 · Außen ",
          (C = fe[J]) == null ? void 0 : C.toFixed(1),
          " °C · COP",
          " ",
          (P = te[J]) == null ? void 0 : P.toFixed(2),
          ue[J] !== void 0 ? ` · EG ${ue[J].toFixed(1)}°C` : "",
          Z[J] ? ` · WP ${Z[J]} W` : ""
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("svg", { viewBox: `0 0 ${B} ${le}`, style: { width: "100%", height: "auto", display: "block" }, children: [
        /* @__PURE__ */ i.jsx(
          "rect",
          {
            x: Ne,
            y: F(V),
            width: se,
            height: Math.max(2, F(Q) - F(V)),
            fill: "rgba(16,185,129,0.14)"
          }
        ),
        [0, 10, 20, 30].map((k) => {
          if (k < D || k > U) return null;
          const K = F(k);
          return /* @__PURE__ */ i.jsxs("g", { children: [
            /* @__PURE__ */ i.jsx("line", { x1: Ne, y1: K, x2: B - ae, y2: K, stroke: "rgba(148,163,184,0.13)" }),
            /* @__PURE__ */ i.jsxs("text", { x: Ne - 6, y: K + 3, textAnchor: "end", fill: "#38bdf8", fontSize: "9.5", opacity: "0.8", children: [
              k,
              "°C"
            ] })
          ] }, k);
        }),
        [2, 4, 6].map((k) => /* @__PURE__ */ i.jsxs("text", { x: B - ae + 6, y: ye(k) + 3, textAnchor: "start", fill: "#f59e0b", fontSize: "9.5", opacity: "0.85", children: [
          "COP ",
          k
        ] }, k)),
        fe.length === 24 && /* @__PURE__ */ i.jsx("path", { d: Ve(fe, F), fill: "none", stroke: "#38bdf8", strokeWidth: "1.8", opacity: "0.85" }),
        /* @__PURE__ */ i.jsx("path", { d: Ve(te, ye), fill: "none", stroke: "#f59e0b", strokeWidth: "2", strokeDasharray: "4 3" }),
        Ze.length >= 2 && /* @__PURE__ */ i.jsx(
          "path",
          {
            d: Ze.map(([k, K], pe) => `${pe === 0 ? "M" : "L"}${O(k).toFixed(1)},${F(K).toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "#f43f5e",
            strokeWidth: "2.3"
          }
        ),
        Je.length >= 2 && /* @__PURE__ */ i.jsx(
          "path",
          {
            d: Je.map(([k, K], pe) => `${pe === 0 ? "M" : "L"}${O(k).toFixed(1)},${F(K).toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "#fb923c",
            strokeWidth: "1.8",
            strokeDasharray: "3 2"
          }
        ),
        te.map((k, K) => /* @__PURE__ */ i.jsxs(
          "g",
          {
            onMouseEnter: () => ee(K),
            onMouseLeave: () => ee(null),
            style: { cursor: "pointer" },
            children: [
              /* @__PURE__ */ i.jsx("rect", { x: Ne + K * ne, y: ze, width: ne, height: ve, fill: "transparent" }),
              K % 3 === 0 && /* @__PURE__ */ i.jsxs("text", { x: O(K), y: le - 10, textAnchor: "middle", fill: "currentColor", fontSize: "9.5", opacity: "0.65", children: [
                String(K).padStart(2, "0"),
                ":00"
              ] })
            ]
          },
          K
        ))
      ] })
    ] })
  ] });
};
function Qe(r, z, E = 0) {
  var J, ee;
  const f = parseFloat(((ee = (J = r.states) == null ? void 0 : J[z]) == null ? void 0 : ee.state) ?? "");
  return Number.isFinite(f) ? f : E;
}
function ja(r) {
  return r == null || !Number.isFinite(r) ? "—" : Math.abs(r) >= 1e3 ? `${(r / 1e3).toFixed(2)} kW` : `${Math.round(r)} W`;
}
const Vg = ({ hass: r, narrow: z, onToggleMenu: E }) => {
  var ln, Wl, ci, Pn, eu, tu, an, nn, lu, au, Kt, at, vt, Al, nu, ri, oi, uu, Jl, Ma, Aa, hl, Ol, Fl, wl, tt, iu, su, cu, vl;
  const [f, J] = We.useState("overview"), [ee, ce] = We.useState("total"), [re, q] = We.useState(null), Y = ((ln = r.themes) == null ? void 0 : ln.darkMode) === !1, A = (Wl = r.states) == null ? void 0 : Wl["sensor.ems_strategy_status"], x = (ci = r.states) == null ? void 0 : ci["sensor.ems_optimizer_plan"], H = (Pn = r.states) == null ? void 0 : Pn["sensor.ems_electricity_price"], _e = (eu = r.states) == null ? void 0 : eu["sensor.ems_mirror_status"], $ = (A == null ? void 0 : A.attributes) || {}, Q = (x == null ? void 0 : x.attributes) || {}, V = (H == null ? void 0 : H.attributes) || {}, te = Q.current_slot, fe = Q.summary || {}, ge = Array.isArray(Q.schedule) ? Q.schedule : [], ue = Array.isArray(Q.pending_commands) ? Q.pending_commands : [], me = (tu = r.states) == null ? void 0 : tu["sensor.ems_pv_forecast_today_kwh"], Z = (me == null ? void 0 : me.attributes) || {}, B = Z.arrays || {}, le = Number(Z.active_kwp ?? 3.8), Ne = Qe(r, "sensor.ems_pv_forecast_today_kwh", 0), ae = Qe(r, "sensor.ems_pv_forecast_remaining_kwh", 0), ze = Qe(r, "sensor.ems_pv_forecast_tomorrow_kwh", 0), N = Qe(r, "sensor.ems_load_forecast_today_kwh", 0), se = Qe(r, "sensor.ems_load_forecast_remaining_kwh", 0), ve = ((lu = (nn = (an = r.states) == null ? void 0 : an["sensor.ems_load_forecast_today_kwh"]) == null ? void 0 : nn.attributes) == null ? void 0 : lu.active_model_label) || "Statisch", ne = We.useMemo(() => {
    const M = $.sites || {}, gt = {
      id: "total",
      label: "Gesamtsystem",
      subtitle: "Energiesystem + Goethe",
      pv_w: Qe(r, "sensor.ems_total_pv_power"),
      home_w: Qe(r, "sensor.ems_total_home_power"),
      grid_w: Qe(r, "sensor.ems_total_grid_power"),
      battery_w: Qe(r, "sensor.ems_total_battery_power"),
      soc: Qe(r, "sensor.ems_total_battery_soc"),
      capacity_kwh: Qe(r, "sensor.ems_total_capacity_kwh")
    };
    return {
      total: M.total || gt,
      energiesystem: M.energiesystem || {
        id: "energiesystem",
        label: "Energiesystem",
        subtitle: "Keller · Power Dock",
        pv_w: Qe(r, "sensor.ems_energiesystem_pv_power"),
        home_w: Qe(r, "sensor.ems_energiesystem_home_power"),
        grid_w: Qe(r, "sensor.ems_energiesystem_grid_power"),
        battery_w: Qe(r, "sensor.ems_energiesystem_battery_power"),
        soc: Qe(r, "sensor.ems_energiesystem_battery_soc"),
        capacity_kwh: 15.4
      },
      goethe: M.goethe || {
        id: "goethe",
        label: "Goethe",
        subtitle: "OG · SB2 + Solix + Venus E",
        pv_w: Qe(r, "sensor.ems_goethe_pv_power"),
        home_w: Qe(r, "sensor.ems_goethe_home_power"),
        grid_w: Qe(r, "sensor.ems_goethe_grid_power"),
        battery_w: Qe(r, "sensor.ems_goethe_battery_power"),
        soc: Qe(r, "sensor.ems_goethe_battery_soc"),
        capacity_kwh: 11.5
      }
    };
  }, [$.sites, r]), O = ne[ee] || ne.total, D = Array.isArray($.devices) ? $.devices : [], U = Array.isArray($.alerts) ? $.alerts : [], F = Array.isArray($.action_log) ? [...$.action_log].reverse() : [], ye = $.weather, Ve = Qe(r, "sensor.ems_autarky_pct"), Ze = Qe(r, "sensor.ems_self_consumption_pct"), Je = (Kt = (au = r.states) == null ? void 0 : au["sensor.ems_co2_intensity"]) == null ? void 0 : Kt.state, d = (vt = (at = r.states) == null ? void 0 : at["sensor.ems_renewable_share"]) == null ? void 0 : vt.state, T = parseFloat((H == null ? void 0 : H.state) ?? ""), G = (Al = r.states) == null ? void 0 : Al["sensor.ems_grid_state_index"], X = (G == null ? void 0 : G.attributes) || {}, xe = Qe(r, "sensor.ems_grid_state_index", 50), L = X.traffic_light || "yellow", ie = X.label || "Normalbetrieb", C = Qe(r, "sensor.ems_ev_power", 0), P = (nu = r.states) == null ? void 0 : nu["sensor.ems_ev_status"], k = (P == null ? void 0 : P.state) || "standby", K = !!((ri = P == null ? void 0 : P.attributes) != null && ri.cable_connected), pe = Qe(r, "sensor.ems_hp_power", 0), _ = (oi = r.states) == null ? void 0 : oi["sensor.ems_hp_status"], w = (uu = r.states) == null ? void 0 : uu["sensor.ems_hp_forecast"], de = ((Jl = _ == null ? void 0 : _.attributes) == null ? void 0 : Jl.cop_est) ?? ((Ma = w == null ? void 0 : w.attributes) == null ? void 0 : Ma.current_cop), Ge = (Aa = _ == null ? void 0 : _.attributes) == null ? void 0 : Aa.eg_temp_in, Zt = (hl = _ == null ? void 0 : _.attributes) == null ? void 0 : hl.og_temp_in, ot = vo(r), jt = Qt(r, "ems_dry_run", !0), fl = Qt(r, "ems_auto_control", !1), al = Qt(r, "ems_grid_charge_enabled", !0), Zl = Qt(r, "ems_mirror_enabled", !0), $a = Qt(r, "ems_control_power_dock", !0), Kn = Qt(r, "ems_control_marstek", !0), Pu = Qt(r, "ems_control_wallbox", !0), dl = Qt(r, "ems_control_hp_eg", !0), Wn = Qt(r, "ems_control_hp_og", !0), Ia = Qt(r, "ems_para14a_active", !1), Rs = Qt(r, "ems_pv_east_enabled", !0), ei = Qt(r, "ems_pv_south_enabled", !0), El = Qt(r, "ems_pv_west_enabled", !1), ml = Ds(r, "ems_mode"), Pa = (ml == null ? void 0 : ml.state) || "Netzdienlich (MPC)", Us = ((Ol = ml == null ? void 0 : ml.attributes) == null ? void 0 : Ol.options) || [
    "Netzdienlich (MPC)",
    "Preisoptimiert",
    "Eigenverbrauch",
    "Spitzenlastkappung",
    "Notstrom-Reserve",
    "Manuell"
  ], en = et(r, "ems_price_threshold", 0.22), Nt = et(r, "ems_min_soc", 15), ti = et(r, "ems_max_grid_charge_soc", 85), Jn = et(r, "ems_export_limit_w", 0), Fn = et(r, "ems_pv_east_kwp", 1.8), Na = et(r, "ems_pv_south_kwp", 2), li = et(r, "ems_pv_west_kwp", 1.8), $n = et(r, "ems_daily_load_kwh", 14), ai = et(r, "ems_roundtrip_efficiency", 0.85), ni = et(r, "ems_battery_wear_cost", 0.03), Kl = et(r, "ems_power_dock_charge_w", 2400), zt = et(r, "ems_marstek_charge_w", 1500), nl = et(r, "ems_grid_friendly_weight", 0.45), ft = et(r, "ems_ev_target_kwh", 0), tn = et(r, "ems_ev_departure_hour", 7), ui = et(r, "ems_ev_max_power_w", 7400), ii = et(r, "ems_para14a_limit_w", 4200), za = et(r, "ems_hp_comfort_min_c", 20.5), Ta = et(r, "ems_hp_comfort_max_c", 23), Ea = et(r, "ems_hp_max_power_w", 2600), Ml = async (M, gt, Te, fi) => {
    q(M);
    try {
      await r.callService(gt, Te, fi);
    } finally {
      q(null);
    }
  }, wt = async (M, gt, Te) => {
    q(M);
    try {
      await Rg(r, gt, Te);
    } finally {
      q(null);
    }
  }, ct = async (M) => {
    const gt = M.replace(/^(input_boolean|switch)\./, "");
    q(M);
    try {
      await Dg(r, gt);
    } finally {
      q(null);
    }
  }, $e = (M, gt) => {
    const Te = M.replace(/^(input_number|number)\./, "");
    return Hg(r, Te, gt);
  }, In = (_e == null ? void 0 : _e.state) || "loading", si = ((Fl = _e == null ? void 0 : _e.attributes) == null ? void 0 : Fl.mirrored_entities) ?? 0;
  return /* @__PURE__ */ i.jsxs("div", { className: `ems-root ${Y ? "light" : ""}`, children: [
    /* @__PURE__ */ i.jsxs("header", { className: "ems-header", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ems-header-left", children: [
        z && /* @__PURE__ */ i.jsx("button", { className: "ems-menu-btn", onClick: E, "aria-label": "Menü umschalten", children: "☰" }),
        /* @__PURE__ */ i.jsxs("h1", { className: "ems-title", children: [
          /* @__PURE__ */ i.jsx("span", { children: "⚡ EMS" }),
          /* @__PURE__ */ i.jsx("span", { className: `ems-badge ${jt ? "amber" : "rose"}`, children: jt ? "DRY-RUN" : "LIVE-STEUERUNG" }),
          ot ? /* @__PURE__ */ i.jsx("span", { className: "ems-badge emerald", children: "KI-EMS Lokal" }) : /* @__PURE__ */ i.jsxs("span", { className: `ems-badge ${In === "online" ? "emerald" : "muted"}`, children: [
            "Mirror: ",
            In === "online" ? `${si} Entitäten` : In
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("nav", { className: "ems-tabs", "aria-label": "EMS Bereiche", children: [
        ["overview", "Übersicht"],
        ["strategy", "Optimierer & Steuerung"],
        ["devices", `Geräte (${D.length})`],
        ["history", "Verlauf"]
      ].map(([M, gt]) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: `ems-tab ${f === M ? "active" : ""}`,
          onClick: () => J(M),
          children: gt
        },
        M
      )) })
    ] }),
    /* @__PURE__ */ i.jsxs("main", { className: "ems-main", children: [
      f === "overview" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("div", { className: "ems-site-bar", children: [
          /* @__PURE__ */ i.jsx("div", { className: "ems-segmented", children: ["total", "energiesystem", "goethe"].map((M) => /* @__PURE__ */ i.jsx(
            "button",
            {
              className: `ems-seg-btn ${ee === M ? "active" : ""}`,
              onClick: () => ce(M),
              children: ne[M].label
            },
            M
          )) }),
          /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
            ye && /* @__PURE__ */ i.jsxs("span", { className: "ems-badge muted", children: [
              "Wetter: ",
              ye.condition,
              ye.temperature !== void 0 ? ` · ${ye.temperature} °C` : ""
            ] }),
            !ot && /* @__PURE__ */ i.jsx(
              "button",
              {
                className: "ems-btn",
                disabled: re === "sync",
                onClick: () => Ml("sync", "pyscript", "ems_sync_mirror"),
                children: re === "sync" ? "Sync…" : "↻ Prod-Sync"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                className: "ems-btn primary",
                disabled: re === "recalc",
                onClick: async () => {
                  await wt("recalc", "recalculate"), ot || await wt("recalc_plan", "recalculate_plan");
                },
                children: re === "recalc" || re === "recalc_plan" ? "Berechnet…" : "Neu berechnen"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi-grid", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Autarkiegrad" }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#10b981" }, children: [
              Ve.toFixed(0),
              " %"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              "Eigenverbrauch: ",
              Ze.toFixed(0),
              " %"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-label", children: [
              "PV-Prognose (",
              le.toFixed(1),
              " kWp aktiv)"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", style: { color: "#f59e0b" }, children: [
              ae.toFixed(1),
              " kWh"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              "Heute ",
              Ne.toFixed(1),
              " · Morgen ",
              ze.toFixed(1),
              " kWh",
              B.east && B.south ? ` (Ost ${Number(B.east.today_kwh ?? 0).toFixed(1)} · Süd90° ${Number(B.south.today_kwh ?? 0).toFixed(1)}${El && B.west ? ` · West ${Number(B.west.today_kwh ?? 0).toFixed(1)}` : ""})` : ""
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "KI-Lastprognose" }),
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-value", style: { color: "#818cf8" }, children: N > 0 ? `${N.toFixed(1)} kWh` : "—" }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              "Rest ",
              se.toFixed(1),
              " kWh · ",
              ve
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Strompreis (Nordpool)" }),
            /* @__PURE__ */ i.jsx(
              "span",
              {
                className: "ems-kpi-value",
                style: { color: V.low_price ? "#10b981" : "var(--ems-text)" },
                children: Number.isFinite(T) ? `${T.toFixed(3)} €` : "—"
              }
            ),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              "Ø ",
              V.avg ? `${Number(V.avg).toFixed(3)} €` : "—",
              " · Schwelle",
              " ",
              en.toFixed(2),
              " €"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Speicher Gesamt" }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-value", children: [
              ne.total.soc.toFixed(0),
              " %"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              (ne.total.soc / 100 * ne.total.capacity_kwh).toFixed(1),
              " /",
              " ",
              ne.total.capacity_kwh.toFixed(1),
              " kWh"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Netzzustand & Ampel" }),
            /* @__PURE__ */ i.jsxs(
              "span",
              {
                className: "ems-kpi-value",
                style: {
                  color: L === "green" ? "#10b981" : L === "red" ? "#ef4444" : "#f59e0b"
                },
                children: [
                  L === "green" ? "● Grün" : L === "red" ? "● Rot" : "● Gelb",
                  " ",
                  /* @__PURE__ */ i.jsxs("span", { style: { fontSize: 13, fontWeight: 600 }, children: [
                    "(",
                    Math.round(xe),
                    "/100)"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              ie,
              " · ",
              Je ? `${Math.round(Number(Je))} g CO₂` : "—",
              " · EE ",
              d ? `${Number(d).toFixed(0)}%` : "—"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Wallbox (V1 EV Charger)" }),
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-value", style: { color: C > 50 ? "#38bdf8" : "var(--ems-text)" }, children: ja(C) }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              K ? "Kabel verbunden" : "Kein Kabel",
              " · ",
              k,
              ft > 0 ? ` · Ziel ${ft} kWh bis ${String(Math.round(tn)).padStart(2, "0")}:00` : ""
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-kpi", children: [
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-label", children: "Wärmepumpen (Klima EG/OG)" }),
            /* @__PURE__ */ i.jsx("span", { className: "ems-kpi-value", style: { color: pe > 60 ? "#f43f5e" : "var(--ems-text)" }, children: ja(pe) }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-kpi-sub", children: [
              "EG ",
              Ge != null ? `${Ge}°C` : "—",
              " · OG ",
              Zt != null ? `${Zt}°C` : "—",
              " · COP",
              " ",
              de != null ? Number(de).toFixed(1) : "—"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ems-grid-main", children: [
          /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsxs("h2", { className: "ems-card-title", children: [
                  O.label,
                  " — Live Energiefluss"
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
                  O.subtitle,
                  $.upstream_dedup_active ? " · Smart-Meter-Deduplizierung aktiv" : ""
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("span", { className: "ems-badge indigo", children: Pa })
            ] }),
            /* @__PURE__ */ i.jsx(wg, { site: O })
          ] }),
          /* @__PURE__ */ i.jsxs("section", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
            /* @__PURE__ */ i.jsxs("div", { className: "ems-card", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
                /* @__PURE__ */ i.jsxs("div", { children: [
                  /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Multi-Objective MPC (Speicher & Wallbox)" }),
                  /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
                    fe.solver || "HiGHS LP",
                    " · Kosten + Netzzustand + CO₂ + § 14a EnWG"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsx("span", { className: "ems-badge emerald", children: (x == null ? void 0 : x.state) || (A == null ? void 0 : A.state) || "init" })
              ] }),
              /* @__PURE__ */ i.jsx("p", { style: { margin: "0 0 12px", fontSize: 13, color: "var(--ems-muted)", lineHeight: 1.5 }, children: (te == null ? void 0 : te.reason) || $.reason || "Berechne dynamischen Lade-/Entladeplan…" }),
              /* @__PURE__ */ i.jsxs("div", { className: "ems-metrics-row", style: { marginBottom: 14 }, children: [
                /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "SOLIX Power Dock (Keller)" }),
                  /* @__PURE__ */ i.jsx("strong", { children: te ? `${te.power_dock_action} (${te.power_dock_w > 0 ? "+" : ""}${te.power_dock_w} W)` : "—" })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Marstek Venus E 3.0 (OG)" }),
                  /* @__PURE__ */ i.jsx("strong", { children: te ? `${te.marstek_action} (${te.marstek_w > 0 ? "+" : ""}${te.marstek_w} W)` : "—" })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Geplante Netzladung" }),
                  /* @__PURE__ */ i.jsxs("strong", { style: { color: "#06b6d4" }, children: [
                    Number(fe.planned_grid_charge_kwh ?? 0).toFixed(2),
                    " kWh"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Ersparnis (Horizont)" }),
                  /* @__PURE__ */ i.jsxs("strong", { style: { color: "#10b981" }, children: [
                    "+",
                    Number(fe.estimated_savings_eur ?? 0).toFixed(2),
                    " €"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    className: "ems-btn primary",
                    disabled: re === "apply_plan",
                    onClick: () => wt("apply_plan", "apply_plan_now"),
                    children: re === "apply_plan" ? "Wendet an…" : jt ? "Plan anwenden (Dry-Run)" : "Plan LIVE anwenden"
                  }
                ),
                /* @__PURE__ */ i.jsx("button", { className: "ems-btn", onClick: () => J("strategy"), children: "24h Fahrplan & Parameter →" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-card", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
                /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "System-Status & Hinweise" }),
                /* @__PURE__ */ i.jsx("span", { className: `ems-badge ${U.length ? "amber" : "emerald"}`, children: U.length ? `${U.length} aktiv` : "Alles OK" })
              ] }),
              U.length === 0 ? /* @__PURE__ */ i.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Keine Störungen, Temperaturwarnungen oder Offline-Speicher erkannt." }) : /* @__PURE__ */ i.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: U.map((M) => /* @__PURE__ */ i.jsx("div", { className: `ems-alert ${M.severity}`, children: /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("strong", { children: M.title }),
                /* @__PURE__ */ i.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 2 }, children: M.message })
              ] }) }, M.id)) })
            ] })
          ] })
        ] })
      ] }),
      f === "strategy" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(
          Bg,
          {
            schedule: ge,
            summary: fe,
            pendingCommands: ue,
            dryRun: jt,
            busy: re === "apply_plan",
            onApplyPlan: () => wt("apply_plan", "apply_plan_now"),
            onRefreshPv: () => wt("refresh_pv", "refresh_pv_forecast")
          }
        ),
        /* @__PURE__ */ i.jsx(
          Gg,
          {
            hass: r,
            busy: re === "train_load",
            onRetrain: () => wt("train_load", "train_load_forecast")
          }
        ),
        /* @__PURE__ */ i.jsx(
          Yg,
          {
            hass: r,
            busy: re === "refresh_pv",
            onRefresh: () => wt("refresh_pv", "refresh_pv_forecast")
          }
        ),
        /* @__PURE__ */ i.jsx(
          qg,
          {
            hass: r,
            schedule: ge,
            busy: re === "refresh_hp",
            onRefresh: () => wt("refresh_hp", "refresh_hp_model")
          }
        ),
        /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Nordpool Strompreis-Prognose (EUR/kWh)" }),
              /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: "Grün = unter Ladeschwelle / günstigste Stunden · Rot = Hochpreis-Stunden · Weiß umrandet = aktuelle Stunde" })
            ] }),
            Number.isFinite(T) && /* @__PURE__ */ i.jsxs("span", { className: `ems-badge ${V.low_price ? "emerald" : "indigo"}`, children: [
              "Aktuell: ",
              T.toFixed(3),
              " €/kWh"
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(
            Cg,
            {
              hourlyToday: V.hourly_today || [],
              hourlyTomorrow: V.hourly_tomorrow || [],
              threshold: en,
              currentHour: V.current_hour ?? (/* @__PURE__ */ new Date()).getHours(),
              cheapestHours: V.cheapest_hours || [],
              peakHours: V.peak_hours || []
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "EMS-Steuerungszentrale & Optimierer-Parameter" }),
              /* @__PURE__ */ i.jsx("div", { className: "ems-card-sub", children: "Änderungen aktualisieren direkt die HA-Helfer und berechnen den Fahrplan in Echtzeit neu" })
            ] }),
            /* @__PURE__ */ i.jsx(
              "select",
              {
                className: "ems-select",
                value: Pa,
                onChange: (M) => Hs(r, "ems_mode", M.target.value),
                children: Us.map((M) => /* @__PURE__ */ i.jsxs("option", { value: M, children: [
                  "Modus: ",
                  M
                ] }, M))
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ems-controls-grid", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Dry-Run Schutz (Dev)" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Protokolliert Schaltbefehle ohne Hardware zu steuern" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${jt ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_dry_run"),
                  "aria-label": "Dry-Run umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Automatische Regelung" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Sendet Befehle automatisch bei Strategie-Wechsel" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${fl ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_auto_control"),
                  "aria-label": "Automatik umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Power Dock dynamisch steuern" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Keller-Speicher (SOLIX Power Dock, ~15.4 kWh)" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${$a ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_control_power_dock"),
                  "aria-label": "Power Dock Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Marstek Venus E dynamisch steuern" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "OG-Speicher (Marstek Venus E 3.0, 5.12 kWh)" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${Kn ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_control_marstek"),
                  "aria-label": "Marstek Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wallbox (V1 EV Charger) steuern" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Flexibles Lastmanagement (6–16 A · PV-Überschuss & Niedrigpreis)" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${Pu ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_control_wallbox"),
                  "aria-label": "Wallbox Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wärmepumpe Klima EG steuern (Midea)" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Wohnzimmer & Schlafzimmer (Thermisches Puffern & COP-Shift)" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${dl ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_control_hp_eg"),
                  "aria-label": "Klima EG Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Wärmepumpe Klima OG steuern (Midea)" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Atelier & Musikzimmer (Thermisches Puffern & COP-Shift)" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${Wn ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_control_hp_og"),
                  "aria-label": "Klima OG Steuerung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsxs("div", { style: { fontWeight: 600, fontSize: 13 }, children: [
                  "§ 14a EnWG Netz-Dimmung",
                  " ",
                  Ia && /* @__PURE__ */ i.jsx("span", { className: "ems-badge rose", style: { marginLeft: 4 }, children: "AKTIV" })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: [
                  "Begrenzt steuerbare Netzlast (Wallbox + Speicher) auf ",
                  Math.round(ii),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${Ia ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_para14a_active"),
                  "aria-label": "§ 14a EnWG Dimmung umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Netzladung bei Niedrigpreis" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Speicher günstig laden unterhalb Break-Even / Schwelle" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${al ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_grid_charge_enabled"),
                  "aria-label": "Netzladung umschalten"
                }
              )
            ] }),
            !ot && /* @__PURE__ */ i.jsxs("div", { className: "ems-control-row", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 600, fontSize: 13 }, children: "Prod Live-Mirror (Read-Only)" }),
                /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--ems-muted)" }, children: "Spiegelt alle 15s Sensoren vom Pilotstandort" })
              ] }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  className: `ems-switch ${Zl ? "on" : ""}`,
                  onClick: () => ct("input_boolean.ems_mirror_enabled"),
                  "aria-label": "Prod-Mirror umschalten"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Netzladepreis-Schwelle" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  en.toFixed(2),
                  " €/kWh"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0.05,
                  max: 0.6,
                  step: 0.01,
                  value: en,
                  onChange: (M) => $e("input_number.ems_price_threshold", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Minimaler Reserve-SoC" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(Nt),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 5,
                  max: 80,
                  step: 5,
                  value: Nt,
                  onChange: (M) => $e("input_number.ems_min_soc", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Max. SoC für Netzladung" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(ti),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 30,
                  max: 100,
                  step: 5,
                  value: ti,
                  onChange: (M) => $e("input_number.ems_max_grid_charge_soc", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsxs("span", { children: [
                  /* @__PURE__ */ i.jsx("strong", { children: "PV Ost" }),
                  " (30° · SB2 / Marstek)"
                ] }),
                /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ i.jsxs("strong", { children: [
                    Fn.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      className: `ems-switch ${Rs ? "on" : ""}`,
                      onClick: () => ct("input_boolean.ems_pv_east_enabled"),
                      "aria-label": "PV Ost umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: Fn,
                  onChange: (M) => $e("input_number.ems_pv_east_kwp", parseFloat(M.target.value))
                }
              ),
              /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                "Prognose: Heute ",
                Number(((wl = B.east) == null ? void 0 : wl.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((tt = B.east) == null ? void 0 : tt.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsxs("span", { children: [
                  /* @__PURE__ */ i.jsx("strong", { children: "PV Süd-Fassade" }),
                  " (90° · SB4 / Power Dock)"
                ] }),
                /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ i.jsxs("strong", { children: [
                    Na.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      className: `ems-switch ${ei ? "on" : ""}`,
                      onClick: () => ct("input_boolean.ems_pv_south_enabled"),
                      "aria-label": "PV Süd-Fassade umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: Na,
                  onChange: (M) => $e("input_number.ems_pv_south_kwp", parseFloat(M.target.value))
                }
              ),
              /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                "Prognose: Heute ",
                Number(((iu = B.south) == null ? void 0 : iu.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((su = B.south) == null ? void 0 : su.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsxs("span", { children: [
                  /* @__PURE__ */ i.jsx("strong", { children: "PV West" }),
                  " (30° · SB4 #2 ·",
                  " ",
                  /* @__PURE__ */ i.jsx("span", { style: { color: El ? "#10b981" : "#f59e0b" }, children: El ? "Aktiv" : "Im Bau" }),
                  ")"
                ] }),
                /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ i.jsxs("strong", { children: [
                    li.toFixed(1),
                    " kWp"
                  ] }),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      className: `ems-switch ${El ? "on" : ""}`,
                      onClick: () => ct("input_boolean.ems_pv_west_enabled"),
                      "aria-label": "PV West umschalten"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0.2,
                  max: 15,
                  step: 0.1,
                  value: li,
                  onChange: (M) => $e("input_number.ems_pv_west_kwp", parseFloat(M.target.value))
                }
              ),
              /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                El ? "Prognose" : "Potenzial (inaktiv)",
                ": Heute",
                " ",
                Number(((cu = B.west) == null ? void 0 : cu.today_kwh) ?? 0).toFixed(2),
                " kWh · Morgen",
                " ",
                Number(((vl = B.west) == null ? void 0 : vl.tomorrow_kwh) ?? 0).toFixed(2),
                " kWh"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Erwarteter Tagesverbrauch" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  $n.toFixed(1),
                  " kWh/Tag"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 3,
                  max: 50,
                  step: 0.5,
                  value: $n,
                  onChange: (M) => $e("input_number.ems_daily_load_kwh", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Power Dock Ladeleistung (Netz)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(Kl),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 400,
                  max: 4800,
                  step: 200,
                  value: Kl,
                  onChange: (M) => $e("input_number.ems_power_dock_charge_w", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Marstek Venus E Ladeleistung (Netz)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(zt),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 300,
                  max: 2500,
                  step: 100,
                  value: zt,
                  onChange: (M) => $e("input_number.ems_marstek_charge_w", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Round-Trip Wirkungsgrad" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(ai * 100),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0.65,
                  max: 0.96,
                  step: 0.01,
                  value: ai,
                  onChange: (M) => $e("input_number.ems_roundtrip_efficiency", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Batterieverschleiß-Marge" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  ni.toFixed(2),
                  " €/kWh"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 0.15,
                  step: 0.01,
                  value: ni,
                  onChange: (M) => $e("input_number.ems_battery_wear_cost", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Netzdienlichkeits-Gewicht (MPC: Kosten ↔ Netz/CO₂)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(nl * 100),
                  " %"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 1,
                  step: 0.05,
                  value: nl,
                  onChange: (M) => $e("input_number.ems_grid_friendly_weight", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsxs("span", { children: [
                  "Wallbox Ziel-Lademenge (bis ",
                  String(Math.round(tn)).padStart(2, "0"),
                  ":00 Uhr)"
                ] }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  ft.toFixed(0),
                  " kWh"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 80,
                  step: 1,
                  value: ft,
                  onChange: (M) => $e("input_number.ems_ev_target_kwh", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Wallbox Abfahrtszeit (Deadline)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  String(Math.round(tn)).padStart(2, "0"),
                  ":00 Uhr"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 23,
                  step: 1,
                  value: tn,
                  onChange: (M) => $e("input_number.ems_ev_departure_hour", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Wallbox Max. Ladeleistung / § 14a Limit" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  (ui / 1e3).toFixed(1),
                  " kW (14a: ",
                  (ii / 1e3).toFixed(1),
                  " kW)"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 1400,
                  max: 11e3,
                  step: 200,
                  value: ui,
                  onChange: (M) => $e("input_number.ems_ev_max_power_w", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "WP Komfort-Minimum (Raumtemperatur)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  za.toFixed(1),
                  " °C"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 17,
                  max: 24,
                  step: 0.5,
                  value: za,
                  onChange: (M) => $e("input_number.ems_hp_comfort_min_c", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "WP Komfort-Maximum (Thermischer Puffer)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Ta.toFixed(1),
                  " °C"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 20,
                  max: 28,
                  step: 0.5,
                  value: Ta,
                  onChange: (M) => $e("input_number.ems_hp_comfort_max_c", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "WP Max. elektrische Leistung (EG + OG)" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  (Ea / 1e3).toFixed(1),
                  " kW"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 600,
                  max: 4500,
                  step: 100,
                  value: Ea,
                  onChange: (M) => $e("input_number.ems_hp_max_power_w", parseFloat(M.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-slider-box", children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Einspeiselimit" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(Jn),
                  " W"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 5e3,
                  step: 100,
                  value: Jn,
                  onChange: (M) => $e("input_number.ems_export_limit_w", parseFloat(M.target.value))
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "ems-card", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("h2", { className: "ems-card-title", children: "Steuerungs- & Dry-Run-Protokoll" }),
              /* @__PURE__ */ i.jsxs("div", { className: "ems-card-sub", children: [
                "Alle über ",
                ot ? "ki_ems.execute_control" : "pyscript.ems_execute_control",
                " ausgelösten Aktionen"
              ] })
            ] }),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                className: "ems-btn",
                disabled: re === "apply_plan",
                onClick: () => wt("apply_plan", "apply_plan_now"),
                children: "Aktuellen Plan testen"
              }
            )
          ] }),
          F.length === 0 ? /* @__PURE__ */ i.jsx("div", { style: { fontSize: 13, color: "var(--ems-muted)" }, children: "Noch keine Steuerbefehle ausgelöst. Klicke auf „Plan jetzt anwenden (Dry-Run)“, um die Befehle für Power Dock & Marstek zu simulieren." }) : /* @__PURE__ */ i.jsx("div", { className: "ems-log-list", children: F.map((M, gt) => /* @__PURE__ */ i.jsxs("div", { className: "ems-log-item", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsxs("strong", { children: [
                "[",
                M.time,
                "] ",
                M.domain,
                ".",
                M.service
              ] }),
              " ",
              "→ ",
              /* @__PURE__ */ i.jsx("code", { children: M.entity_id }),
              M.payload && Object.keys(M.payload).length > 0 && /* @__PURE__ */ i.jsx("span", { style: { marginLeft: 6, color: "#10b981", fontFamily: "monospace" }, children: JSON.stringify(M.payload) }),
              /* @__PURE__ */ i.jsx("div", { style: { color: "var(--ems-muted)", marginTop: 2 }, children: M.reason })
            ] }),
            /* @__PURE__ */ i.jsx("span", { className: `ems-badge ${M.dry_run ? "amber" : M.executed ? "emerald" : "rose"}`, children: M.status })
          ] }, `${M.time}-${gt}`)) })
        ] })
      ] }),
      f === "devices" && /* @__PURE__ */ i.jsx(i.Fragment, { children: ["energiesystem", "goethe"].map((M) => {
        const gt = D.filter((Te) => Te.system_id === M);
        return /* @__PURE__ */ i.jsxs("section", { children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ems-card-header", style: { marginBottom: 10 }, children: [
            /* @__PURE__ */ i.jsx("div", { children: /* @__PURE__ */ i.jsxs("h2", { className: "ems-card-title", style: { fontSize: 16 }, children: [
              ne[M].label,
              " — ",
              ne[M].subtitle
            ] }) }),
            /* @__PURE__ */ i.jsxs("span", { className: "ems-badge emerald", children: [
              "SoC ",
              ne[M].soc.toFixed(0),
              "% · PV ",
              ja(ne[M].pv_w),
              " · Netz ",
              ja(ne[M].grid_w)
            ] })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "ems-devices-grid", children: gt.map((Te) => /* @__PURE__ */ i.jsxs("div", { className: "ems-device-card", children: [
            /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }, children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("div", { style: { fontWeight: 700, fontSize: 14 }, children: Te.name }),
                /* @__PURE__ */ i.jsxs("div", { style: { fontSize: 11, color: "var(--ems-muted)" }, children: [
                  Te.model || Te.category,
                  Te.operating_mode ? ` · Modus: ${Te.operating_mode}` : ""
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("span", { className: `ems-badge ${Te.online ? "emerald" : "rose"}`, children: Te.online ? "Online" : "Offline" })
            ] }),
            Te.soc !== null && Te.soc !== void 0 && /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }, children: [
                /* @__PURE__ */ i.jsx("span", { children: "Ladestand" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Math.round(Te.soc),
                  " %",
                  Te.capacity_kwh ? ` (${Te.capacity_kwh.toFixed(1)} kWh)` : ""
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { className: "ems-soc-track", children: /* @__PURE__ */ i.jsx("div", { className: "ems-soc-fill", style: { width: `${Math.max(0, Math.min(100, Te.soc))}%` } }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ems-metrics-row", children: [
              Te.pv_w !== null && Te.pv_w !== void 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ i.jsx("span", { children: "Solar PV" }),
                /* @__PURE__ */ i.jsx("strong", { style: { color: "#f59e0b" }, children: ja(Te.pv_w) })
              ] }),
              Te.battery_w !== null && Te.battery_w !== void 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ i.jsxs("span", { children: [
                  "Akku (",
                  Te.battery_w >= 0 ? "Laden" : "Entladen",
                  ")"
                ] }),
                /* @__PURE__ */ i.jsx("strong", { style: { color: "#10b981" }, children: ja(Te.battery_w) })
              ] }),
              Te.grid_w !== null && Te.grid_w !== void 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ i.jsx("span", { children: "Netzleistung" }),
                /* @__PURE__ */ i.jsx("strong", { children: ja(Te.grid_w) })
              ] }),
              Te.output_w !== null && Te.output_w !== void 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ i.jsx("span", { children: "Abgabe" }),
                /* @__PURE__ */ i.jsx("strong", { children: ja(Te.output_w) })
              ] }),
              Te.temp_c !== null && Te.temp_c !== void 0 && /* @__PURE__ */ i.jsxs("div", { className: "ems-metric-pill", children: [
                /* @__PURE__ */ i.jsx("span", { children: "Temperatur" }),
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  Te.temp_c.toFixed(1),
                  " °C"
                ] })
              ] })
            ] })
          ] }, Te.id)) })
        ] }, M);
      }) }),
      f === "history" && /* @__PURE__ */ i.jsx(kg, { hass: r })
    ] })
  ] });
}, Lg = ':host{display:block;min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Inter,sans-serif;color:var(--ems-text);background:var(--ems-bg)}.ems-root{--ems-bg: var(--primary-background-color, #0f1419);--ems-surface: var(--card-background-color, #171e26);--ems-surface-2: rgba(148, 163, 184, .08);--ems-border: var(--divider-color, rgba(148, 163, 184, .16));--ems-text: var(--primary-text-color, #f1f5f9);--ems-muted: var(--secondary-text-color, #94a3b8);--ems-accent: #10b981;--ems-solar: #f59e0b;--ems-battery: #10b981;--ems-grid-in: #ef4444;--ems-grid-out: #06b6d4;--ems-home: #6366f1;--ems-warn: #f59e0b;--ems-danger: #ef4444;min-height:100vh;background:var(--ems-bg);color:var(--ems-text);box-sizing:border-box}.ems-root.light{--ems-bg: var(--primary-background-color, #f4f6f9);--ems-surface: var(--card-background-color, #ffffff);--ems-surface-2: rgba(15, 23, 42, .04);--ems-border: var(--divider-color, rgba(15, 23, 42, .1));--ems-text: var(--primary-text-color, #0f172a);--ems-muted: var(--secondary-text-color, #64748b)}*{box-sizing:border-box}.ems-header{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:var(--ems-surface);border-bottom:1px solid var(--ems-border);flex-wrap:wrap}.ems-header-left{display:flex;align-items:center;gap:12px}.ems-menu-btn{background:transparent;border:1px solid var(--ems-border);color:var(--ems-text);border-radius:8px;width:36px;height:36px;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center}.ems-title{margin:0;font-size:19px;font-weight:700;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}.ems-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.02em;border:1px solid transparent}.ems-badge.emerald{background:#10b98124;color:#10b981;border-color:#10b9814d}.ems-badge.amber{background:#f59e0b24;color:#f59e0b;border-color:#f59e0b52}.ems-badge.rose{background:#ef444424;color:#ef4444;border-color:#ef444452}.ems-badge.indigo{background:#6366f124;color:#818cf8;border-color:#6366f14d}.ems-badge.muted{background:var(--ems-surface-2);color:var(--ems-muted);border-color:var(--ems-border)}.ems-tabs{display:flex;gap:6px;background:var(--ems-surface-2);padding:4px;border-radius:10px}.ems-tab{border:none;background:transparent;color:var(--ems-muted);padding:7px 14px;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s ease}.ems-tab:hover{color:var(--ems-text)}.ems-tab.active{background:var(--ems-surface);color:var(--ems-text);box-shadow:0 1px 4px #00000026}.ems-main{max-width:1360px;margin:0 auto;padding:20px;display:flex;flex-direction:column;gap:18px}.ems-site-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.ems-segmented{display:inline-flex;background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:10px;padding:3px;gap:3px}.ems-seg-btn{border:none;background:transparent;color:var(--ems-muted);padding:7px 14px;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer}.ems-seg-btn.active{background:#10b98129;color:#10b981}.ems-grid-main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:18px}@media(max-width:960px){.ems-grid-main{grid-template-columns:1fr}}.ems-card{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:16px;padding:18px}.ems-card-header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}.ems-card-title{margin:0;font-size:15px;font-weight:700}.ems-card-sub{font-size:12px;color:var(--ems-muted)}.ems-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.ems-kpi{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}.ems-kpi-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--ems-muted)}.ems-kpi-value{font-size:22px;font-weight:700;letter-spacing:-.02em}.ems-kpi-sub{font-size:12px;color:var(--ems-muted)}.ems-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid var(--ems-border);background:var(--ems-surface-2);color:var(--ems-text);transition:all .15s ease}.ems-btn:hover{border-color:#10b98180}.ems-btn.primary{background:#10b981;color:#06281e;border-color:#10b981}.ems-btn.primary:hover{filter:brightness(1.06)}.ems-devices-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}.ems-device-card{background:var(--ems-surface);border:1px solid var(--ems-border);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px}.ems-soc-track{height:8px;border-radius:999px;background:var(--ems-surface-2);overflow:hidden}.ems-soc-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#10b981,#34d399);transition:width .35s ease}.ems-metrics-row{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;font-size:12px}.ems-metric-pill{background:var(--ems-surface-2);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:2px}.ems-metric-pill span:first-child{color:var(--ems-muted);font-size:11px}.ems-metric-pill strong{font-size:14px}.ems-controls-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}.ems-control-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:var(--ems-surface-2);border-radius:12px}.ems-switch{position:relative;width:44px;height:24px;border-radius:999px;border:none;cursor:pointer;background:#94a3b859;transition:background .15s ease;flex-shrink:0}.ems-switch.on{background:#10b981}.ems-switch:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s ease}.ems-switch.on:after{transform:translate(20px)}.ems-slider-box{padding:12px 14px;background:var(--ems-surface-2);border-radius:12px;display:flex;flex-direction:column;gap:8px}.ems-slider-box input[type=range]{width:100%;accent-color:#10b981}.ems-select{background:var(--ems-surface);color:var(--ems-text);border:1px solid var(--ems-border);border-radius:8px;padding:7px 10px;font-size:13px;font-weight:600}.ems-alert{display:flex;align-items:flex-start;gap:10px;padding:11px 14px;border-radius:12px;border:1px solid var(--ems-border);background:var(--ems-surface-2);font-size:13px}.ems-alert.warning{border-color:#f59e0b61;background:#f59e0b17}.ems-alert.critical{border-color:#ef444473;background:#ef44441a}.ems-log-list{display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto}.ems-log-item{padding:9px 12px;border-radius:9px;background:var(--ems-surface-2);font-size:12px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}@keyframes emsFlowDash{to{stroke-dashoffset:-24}}.flow-anim{stroke-dasharray:6 6;animation:emsFlowDash .9s linear infinite}.flow-anim-rev{stroke-dasharray:6 6;animation:emsFlowDash .9s linear infinite reverse}.ems-table-wrap{width:100%;overflow-x:auto}.ems-table{width:100%;border-collapse:collapse;font-size:12.5px}.ems-table th{text-align:left;padding:9px 10px;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--ems-muted);border-bottom:1px solid var(--ems-border);white-space:nowrap}.ems-table td{padding:9px 10px;border-bottom:1px solid var(--ems-border);white-space:nowrap}.ems-table tr.now-row{background:#10b98114}.ems-history-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.ems-date-nav{display:inline-flex;align-items:center;gap:6px}.ems-date-input{background:var(--ems-surface-2);color:var(--ems-text);border:1px solid var(--ems-border);border-radius:9px;padding:7px 10px;font-size:13px;font-weight:600;font-family:inherit;color-scheme:dark}.ems-root.light .ems-date-input{color-scheme:light}';
class Xg extends HTMLElement {
  constructor() {
    super();
    Qn(this, "_hass");
    Qn(this, "_narrow", !1);
    Qn(this, "_root");
    Qn(this, "_mountEl");
    Qn(this, "_handleToggleMenu", () => {
      this.dispatchEvent(
        new CustomEvent("hass-toggle-menu", {
          bubbles: !0,
          composed: !0
        })
      );
    });
    const E = this.attachShadow({ mode: "open" }), f = document.createElement("style");
    f.textContent = Lg, E.appendChild(f);
    const J = document.createElement("div");
    E.appendChild(J), this._mountEl = J;
  }
  connectedCallback() {
    this._mountEl && !this._root && (this._root = Og.createRoot(this._mountEl)), this._render();
  }
  disconnectedCallback() {
    this._root && (this._root.unmount(), this._root = void 0);
  }
  set hass(E) {
    this._hass = E, this._render();
  }
  set narrow(E) {
    this._narrow = !!E, this._render();
  }
  _render() {
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ i.jsx(jg.StrictMode, { children: /* @__PURE__ */ i.jsx(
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
