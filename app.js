;(function () {

var ub = Object.defineProperty;
var db = (t, e, a) => {
  for (var n in e) ub(t, n, {
    get: e[n],
    set: a[n],
    enumerable: !0,
    configurable: !0
  });
};
var Fn = {};
db(Fn, {
  unstable_now: () => We,
  unstable_IdlePriority: () => cr,
  unstable_ImmediatePriority: () => ur,
  unstable_LowPriority: () => dr,
  unstable_NormalPriority: () => Hn,
  unstable_Profiling: () => ip,
  unstable_UserBlockingPriority: () => fr,
  unstable_cancelCallback: () => mr,
  unstable_forceFrameRate: () => lp,
  unstable_getCurrentPriorityLevel: () => pr,
  unstable_next: () => sp,
  unstable_requestPaint: () => hr,
  unstable_runWithPriority: () => rp,
  unstable_scheduleCallback: () => qn,
  unstable_shouldYield: () => gr,
  unstable_wrapCallback: () => op
}, {
  unstable_now: LC => We = LC,
  unstable_IdlePriority: LC => cr = LC,
  unstable_ImmediatePriority: LC => ur = LC,
  unstable_LowPriority: LC => dr = LC,
  unstable_NormalPriority: LC => Hn = LC,
  unstable_Profiling: LC => ip = LC,
  unstable_UserBlockingPriority: LC => fr = LC,
  unstable_cancelCallback: LC => mr = LC,
  unstable_forceFrameRate: LC => lp = LC,
  unstable_getCurrentPriorityLevel: LC => pr = LC,
  unstable_next: LC => sp = LC,
  unstable_requestPaint: LC => hr = LC,
  unstable_runWithPriority: LC => rp = LC,
  unstable_scheduleCallback: LC => qn = LC,
  unstable_shouldYield: LC => gr = LC,
  unstable_wrapCallback: LC => op = LC
});
var ke = class {
  constructor() {
    this.listeners = new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(t) {
    return this.listeners.add(t), this.onSubscribe(), () => {
      this.listeners.delete(t), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {}
  onUnsubscribe() {}
};
var fb = class extends ke {
    #t;
    #e;
    #a;
    constructor() {
      super();
      this.#a = t => {
        if (typeof window < "u" && window.addEventListener) {
          let e = () => t();
          return window.addEventListener("visibilitychange", e, !1), () => {
            window.removeEventListener("visibilitychange", e);
          };
        }
        return;
      };
    }
    onSubscribe() {
      if (!this.#e) this.setEventListener(this.#a);
    }
    onUnsubscribe() {
      if (!this.hasListeners()) this.#e?.(), this.#e = void 0;
    }
    setEventListener(t) {
      this.#a = t, this.#e?.(), this.#e = t(e => {
        if (typeof e === "boolean") this.setFocused(e);else this.onFocus();
      });
    }
    setFocused(t) {
      if (this.#t !== t) this.#t = t, this.onFocus();
    }
    onFocus() {
      let t = this.isFocused();
      this.listeners.forEach(e => {
        e(t);
      });
    }
    isFocused() {
      if (typeof this.#t === "boolean") return this.#t;
      return globalThis.document?.visibilityState !== "hidden";
    }
  },
  gi = new fb();
var mb = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
  },
  pb = class {
    #t = mb;
    #e = !1;
    setTimeoutProvider(t) {
      this.#t = t;
    }
    setTimeout(t, e) {
      return this.#t.setTimeout(t, e);
    }
    clearTimeout(t) {
      this.#t.clearTimeout(t);
    }
    setInterval(t, e) {
      return this.#t.setInterval(t, e);
    }
    clearInterval(t) {
      this.#t.clearInterval(t);
    }
  },
  sa = new pb();
function Ff(t) {
  setTimeout(t, 0);
}
var Jo = typeof window > "u" || "Deno" in globalThis;
function At() {}
function jf(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function bl(t) {
  return typeof t === "number" && t >= 0 && t !== 1 / 0;
}
function Vs(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function Ie(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function ne(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function Zs(t, e) {
  let {
    type: a = "all",
    exact: n,
    fetchStatus: i,
    predicate: l,
    queryKey: s,
    stale: r
  } = t;
  if (s) {
    if (n) {
      if (e.queryHash !== Al(s, e.options)) return !1;
    } else if (!Un(e.queryKey, s)) return !1;
  }
  if (a !== "all") {
    let c = e.isActive();
    if (a === "active" && !c) return !1;
    if (a === "inactive" && c) return !1;
  }
  if (typeof r === "boolean" && e.isStale() !== r) return !1;
  if (i && i !== e.state.fetchStatus) return !1;
  if (l && !l(e)) return !1;
  return !0;
}
function Is(t, e) {
  let {
    exact: a,
    status: n,
    predicate: i,
    mutationKey: l
  } = t;
  if (l) {
    if (!e.options.mutationKey) return !1;
    if (a) {
      if (ra(e.options.mutationKey) !== ra(l)) return !1;
    } else if (!Un(e.options.mutationKey, l)) return !1;
  }
  if (n && e.state.status !== n) return !1;
  if (i && !i(e)) return !1;
  return !0;
}
function Al(t, e) {
  return (e?.queryKeyHashFn || ra)(t);
}
function ra(t) {
  return JSON.stringify(t, (e, a) => $o(a) ? Object.keys(a).sort().reduce((n, i) => (n[i] = a[i], n), {}) : a);
}
function Un(t, e) {
  if (t === e) return !0;
  if (typeof t !== typeof e) return !1;
  if (t && e && typeof t === "object" && typeof e === "object") return Object.keys(e).every(a => Un(t[a], e[a]));
  return !1;
}
var hb = Object.prototype.hasOwnProperty;
function Po(t, e, a = 0) {
  if (t === e) return t;
  if (a > 500) return e;
  let n = Hf(t) && Hf(e);
  if (!n && !($o(t) && $o(e))) return e;
  let l = (n ? t : Object.keys(t)).length,
    s = n ? e : Object.keys(e),
    r = s.length,
    c = n ? Array(r) : {},
    d = 0;
  for (let f = 0; f < r; f++) {
    let h = n ? f : s[f],
      m = t[h],
      g = e[h];
    if (m === g) {
      if (c[h] = m, n ? f < l : hb.call(t, h)) d++;
      continue;
    }
    if (m === null || g === null || typeof m !== "object" || typeof g !== "object") {
      c[h] = g;
      continue;
    }
    let A = Po(m, g, a + 1);
    if (c[h] = A, A === m) d++;
  }
  return l === r && d === l ? t : c;
}
function vi(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let a in t) if (t[a] !== e[a]) return !1;
  return !0;
}
function Hf(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function $o(t) {
  if (!qf(t)) return !1;
  let e = t.constructor;
  if (e === void 0) return !0;
  let a = e.prototype;
  if (!qf(a)) return !1;
  if (!a.hasOwnProperty("isPrototypeOf")) return !1;
  if (Object.getPrototypeOf(t) !== Object.prototype) return !1;
  return !0;
}
function qf(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Kf(t) {
  return new Promise(e => {
    sa.setTimeout(e, t);
  });
}
function xl(t, e, a) {
  if (typeof a.structuralSharing === "function") return a.structuralSharing(t, e);else if (a.structuralSharing !== !1) return Po(t, e);
  return e;
}
function tc(t) {
  return t;
}
function Qf(t, e, a = 0) {
  let n = [...t, e];
  return a && n.length > a ? n.slice(1) : n;
}
function Yf(t, e, a = 0) {
  let n = [e, ...t];
  return a && n.length > a ? n.slice(0, -1) : n;
}
var $a = Symbol();
function Ws(t, e) {
  if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
  if (!t.queryFn || t.queryFn === $a) return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
  return t.queryFn;
}
function yi(t, e) {
  if (typeof t === "function") return t(...e);
  return !!t;
}
function Vf(t, e, a) {
  let n = !1,
    i;
  return Object.defineProperty(t, "signal", {
    enumerable: !0,
    get: () => {
      if (i ??= e(), n) return i;
      if (n = !0, i.aborted) a();else i.addEventListener("abort", a, {
        once: !0
      });
      return i;
    }
  }), t;
}
var oa = (() => {
  let t = () => Jo;
  return {
    isServer() {
      return t();
    },
    setIsServer(e) {
      t = e;
    }
  };
})();
function wl() {
  let t,
    e,
    a = new Promise((i, l) => {
      t = i, e = l;
    });
  a.status = "pending", a.catch(() => {});
  function n(i) {
    Object.assign(a, i), delete a.resolve, delete a.reject;
  }
  return a.resolve = i => {
    n({
      status: "fulfilled",
      value: i
    }), t(i);
  }, a.reject = i => {
    n({
      status: "rejected",
      reason: i
    }), e(i);
  }, a;
}
var Zf = Ff;
function gb() {
  let t = [],
    e = 0,
    a = r => {
      r();
    },
    n = r => {
      r();
    },
    i = Zf,
    l = r => {
      if (e) t.push(r);else i(() => {
        a(r);
      });
    },
    s = () => {
      let r = t;
      if (t = [], r.length) i(() => {
        n(() => {
          r.forEach(c => {
            a(c);
          });
        });
      });
    };
  return {
    batch: r => {
      let c;
      e++;
      try {
        c = r();
      } finally {
        if (e--, !e) s();
      }
      return c;
    },
    batchCalls: r => (...c) => {
      l(() => {
        r(...c);
      });
    },
    schedule: l,
    setNotifyFunction: r => {
      a = r;
    },
    setBatchNotifyFunction: r => {
      n = r;
    },
    setScheduler: r => {
      i = r;
    }
  };
}
var X = gb();
var vb = class extends ke {
    #t = !0;
    #e;
    #a;
    constructor() {
      super();
      this.#a = t => {
        if (typeof window < "u" && window.addEventListener) {
          let e = () => t(!0),
            a = () => t(!1);
          return window.addEventListener("online", e, !1), window.addEventListener("offline", a, !1), () => {
            window.removeEventListener("online", e), window.removeEventListener("offline", a);
          };
        }
        return;
      };
    }
    onSubscribe() {
      if (!this.#e) this.setEventListener(this.#a);
    }
    onUnsubscribe() {
      if (!this.hasListeners()) this.#e?.(), this.#e = void 0;
    }
    setEventListener(t) {
      this.#a = t, this.#e?.(), this.#e = t(this.setOnline.bind(this));
    }
    setOnline(t) {
      if (this.#t !== t) this.#t = t, this.listeners.forEach(a => {
        a(t);
      });
    }
    isOnline() {
      return this.#t;
    }
  },
  bi = new vb();
function yb(t) {
  return Math.min(1000 * 2 ** t, 30000);
}
function ec(t) {
  return (t ?? "online") === "online" ? bi.isOnline() : !0;
}
var Xs = class extends Error {
  constructor(t) {
    super("CancelledError");
    this.revert = t?.revert, this.silent = t?.silent;
  }
};
function $s(t) {
  let e = !1,
    a = 0,
    n,
    i = wl(),
    l = () => i.status !== "pending",
    s = b => {
      if (!l()) {
        let w = new Xs(b);
        m(w), t.onCancel?.(w);
      }
    },
    r = () => {
      e = !0;
    },
    c = () => {
      e = !1;
    },
    d = () => gi.isFocused() && (t.networkMode === "always" || bi.isOnline()) && t.canRun(),
    f = () => ec(t.networkMode) && t.canRun(),
    h = b => {
      if (!l()) n?.(), i.resolve(b);
    },
    m = b => {
      if (!l()) n?.(), i.reject(b);
    },
    g = () => new Promise(b => {
      n = w => {
        if (l() || d()) b(w);
      }, t.onPause?.();
    }).then(() => {
      if (n = void 0, !l()) t.onContinue?.();
    }),
    A = () => {
      if (l()) return;
      let b,
        w = a === 0 ? t.initialPromise : void 0;
      try {
        b = w ?? t.fn();
      } catch (u) {
        b = Promise.reject(u);
      }
      Promise.resolve(b).then(h).catch(u => {
        if (l()) return;
        let p = t.retry ?? (oa.isServer() ? 0 : 3),
          y = t.retryDelay ?? yb,
          x = typeof y === "function" ? y(a, u) : y,
          E = p === !0 || typeof p === "number" && a < p || typeof p === "function" && p(a, u);
        if (e || !E) {
          m(u);
          return;
        }
        a++, t.onFail?.(a, u), Kf(x).then(() => d() ? void 0 : g()).then(() => {
          if (e) m(u);else A();
        });
      });
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: s,
    continue: () => (n?.(), i),
    cancelRetry: r,
    continueRetry: c,
    canStart: f,
    start: () => {
      if (f()) A();else g().then(A);
      return i;
    }
  };
}
var Js = class {
  #t;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    if (this.clearGcTimeout(), bl(this.gcTime)) this.#t = sa.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime);
  }
  updateGcTime(t) {
    this.gcTime = Math.max(this.gcTime || 0, t ?? (oa.isServer() ? 1 / 0 : 300000));
  }
  clearGcTimeout() {
    if (this.#t !== void 0) sa.clearTimeout(this.#t), this.#t = void 0;
  }
};
function Wf(t) {
  return {
    onFetch: (e, a) => {
      let n = e.options,
        i = e.fetchOptions?.meta?.fetchMore?.direction,
        l = e.state.data?.pages || [],
        s = e.state.data?.pageParams || [],
        r = {
          pages: [],
          pageParams: []
        },
        c = 0,
        d = async () => {
          let f = !1,
            h = A => {
              Vf(A, () => e.signal, () => f = !0);
            },
            m = Ws(e.options, e.fetchOptions),
            g = async (A, b, w) => {
              if (f) return Promise.reject(e.signal.reason);
              if (b == null && A.pages.length) return Promise.resolve(A);
              let p = (() => {
                  let S = {
                    client: e.client,
                    queryKey: e.queryKey,
                    pageParam: b,
                    direction: w ? "backward" : "forward",
                    meta: e.options.meta
                  };
                  return h(S), S;
                })(),
                y = await m(p),
                {
                  maxPages: x
                } = e.options,
                E = w ? Yf : Qf;
              return {
                pages: E(A.pages, y, x),
                pageParams: E(A.pageParams, b, x)
              };
            };
          if (i && l.length) {
            let A = i === "backward",
              b = A ? bb : If,
              w = {
                pages: l,
                pageParams: s
              },
              u = b(n, w);
            r = await g(w, u, A);
          } else {
            let A = t ?? l.length;
            do {
              let b = c === 0 ? s[0] ?? n.initialPageParam : If(n, r);
              if (c > 0 && b == null) break;
              r = await g(r, b), c++;
            } while (c < A);
          }
          return r;
        };
      if (e.options.persister) e.fetchFn = () => e.options.persister?.(d, {
        client: e.client,
        queryKey: e.queryKey,
        meta: e.options.meta,
        signal: e.signal
      }, a);else e.fetchFn = d;
    }
  };
}
function If(t, {
  pages: e,
  pageParams: a
}) {
  let n = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
}
function bb(t, {
  pages: e,
  pageParams: a
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
}
var Jf = class extends Js {
  #t;
  #e;
  #a;
  #n;
  #l;
  #i;
  #r;
  #s;
  constructor(t) {
    super();
    this.#s = !1, this.#r = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#l = t.client, this.#n = this.#l.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = $f(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#t;
  }
  get promise() {
    return this.#i?.promise;
  }
  setOptions(t) {
    if (this.options = {
      ...this.#r,
      ...t
    }, t?._type) this.#t = t._type;
    if (this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
      let e = $f(this.options);
      if (e.data !== void 0) this.setState(Xf(e.data, e.dataUpdatedAt)), this.#e = e;
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") this.#n.remove(this);
  }
  setData(t, e) {
    let a = xl(this.state.data, t, this.options);
    return this.#o({
      data: a,
      type: "success",
      dataUpdatedAt: e?.updatedAt,
      manual: e?.manual
    }), a;
  }
  setState(t) {
    this.#o({
      type: "setState",
      state: t
    });
  }
  cancel(t) {
    let e = this.#i?.promise;
    return this.#i?.cancel(t), e ? e.then(At).catch(At) : Promise.resolve();
  }
  destroy() {
    super.destroy(), this.cancel({
      silent: !0
    });
  }
  get resetState() {
    return this.#e;
  }
  reset() {
    this.destroy(), this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some(t => ne(t.options.enabled, this) !== !1);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) return !this.isActive();
    return this.options.queryFn === $a || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    if (this.getObserversCount() > 0) return this.observers.some(t => Ie(t.options.staleTime, this) === "static");
    return !1;
  }
  isStale() {
    if (this.getObserversCount() > 0) return this.observers.some(t => t.getCurrentResult().isStale);
    return this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(t = 0) {
    if (this.state.data === void 0) return !0;
    if (t === "static") return !1;
    if (this.state.isInvalidated) return !0;
    return !Vs(this.state.dataUpdatedAt, t);
  }
  onFocus() {
    this.observers.find(e => e.shouldFetchOnWindowFocus())?.refetch({
      cancelRefetch: !1
    }), this.#i?.continue();
  }
  onOnline() {
    this.observers.find(e => e.shouldFetchOnReconnect())?.refetch({
      cancelRefetch: !1
    }), this.#i?.continue();
  }
  addObserver(t) {
    if (!this.observers.includes(t)) this.observers.push(t), this.clearGcTimeout(), this.#n.notify({
      type: "observerAdded",
      query: this,
      observer: t
    });
  }
  removeObserver(t) {
    if (this.observers.includes(t)) {
      if (this.observers = this.observers.filter(e => e !== t), !this.observers.length) {
        if (this.#i) if (this.#s || this.#u()) this.#i.cancel({
          revert: !0
        });else this.#i.cancelRetry();
        this.scheduleGc();
      }
      this.#n.notify({
        type: "observerRemoved",
        query: this,
        observer: t
      });
    }
  }
  getObserversCount() {
    return this.observers.length;
  }
  #u() {
    return this.state.fetchStatus === "paused" && this.state.status === "pending";
  }
  invalidate() {
    if (!this.state.isInvalidated) this.#o({
      type: "invalidate"
    });
  }
  async fetch(t, e) {
    if (this.state.fetchStatus !== "idle" && this.#i?.status() !== "rejected") {
      if (this.state.data !== void 0 && e?.cancelRefetch) this.cancel({
        silent: !0
      });else if (this.#i) return this.#i.continueRetry(), this.#i.promise;
    }
    if (t) this.setOptions(t);
    if (!this.options.queryFn) {
      let c = this.observers.find(d => d.options.queryFn);
      if (c) this.setOptions(c.options);
    }
    let a = new AbortController(),
      n = c => {
        Object.defineProperty(c, "signal", {
          enumerable: !0,
          get: () => (this.#s = !0, a.signal)
        });
      },
      i = () => {
        let c = Ws(this.options, e),
          f = (() => {
            let h = {
              client: this.#l,
              queryKey: this.queryKey,
              meta: this.meta
            };
            return n(h), h;
          })();
        if (this.#s = !1, this.options.persister) return this.options.persister(c, f, this);
        return c(f);
      },
      s = (() => {
        let c = {
          fetchOptions: e,
          options: this.options,
          queryKey: this.queryKey,
          client: this.#l,
          state: this.state,
          fetchFn: i
        };
        return n(c), c;
      })();
    if ((this.#t === "infinite" ? Wf(this.options.pages) : this.options.behavior)?.onFetch(s, this), this.#a = this.state, this.state.fetchStatus === "idle" || this.state.fetchMeta !== s.fetchOptions?.meta) this.#o({
      type: "fetch",
      meta: s.fetchOptions?.meta
    });
    this.#i = $s({
      initialPromise: e?.initialPromise,
      fn: s.fetchFn,
      onCancel: c => {
        if (c instanceof Xs && c.revert) this.setState({
          ...this.#a,
          fetchStatus: "idle"
        });
        a.abort();
      },
      onFail: (c, d) => {
        this.#o({
          type: "failed",
          failureCount: c,
          error: d
        });
      },
      onPause: () => {
        this.#o({
          type: "pause"
        });
      },
      onContinue: () => {
        this.#o({
          type: "continue"
        });
      },
      retry: s.options.retry,
      retryDelay: s.options.retryDelay,
      networkMode: s.options.networkMode,
      canRun: () => !0
    });
    try {
      let c = await this.#i.start();
      if (c === void 0) throw Error(`${this.queryHash} data is undefined`);
      return this.setData(c), this.#n.config.onSuccess?.(c, this), this.#n.config.onSettled?.(c, this.state.error, this), c;
    } catch (c) {
      if (c instanceof Xs) {
        if (c.silent) return this.#i.promise;else if (c.revert) {
          if (this.state.data === void 0) throw c;
          return this.state.data;
        }
      }
      throw this.#o({
        type: "error",
        error: c
      }), this.#n.config.onError?.(c, this), this.#n.config.onSettled?.(this.state.data, c, this), c;
    } finally {
      this.scheduleGc();
    }
  }
  #o(t) {
    let e = a => {
      switch (t.type) {
        case "failed":
          return {
            ...a,
            fetchFailureCount: t.failureCount,
            fetchFailureReason: t.error
          };
        case "pause":
          return {
            ...a,
            fetchStatus: "paused"
          };
        case "continue":
          return {
            ...a,
            fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...a,
            ...ac(a.data, this.options),
            fetchMeta: t.meta ?? null
          };
        case "success":
          let n = {
            ...a,
            ...Xf(t.data, t.dataUpdatedAt),
            dataUpdateCount: a.dataUpdateCount + 1,
            ...(!t.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            })
          };
          return this.#a = t.manual ? n : void 0, n;
        case "error":
          let i = t.error;
          return {
            ...a,
            error: i,
            errorUpdateCount: a.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: a.fetchFailureCount + 1,
            fetchFailureReason: i,
            fetchStatus: "idle",
            status: "error",
            isInvalidated: !0
          };
        case "invalidate":
          return {
            ...a,
            isInvalidated: !0
          };
        case "setState":
          return {
            ...a,
            ...t.state
          };
      }
    };
    this.state = e(this.state), X.batch(() => {
      this.observers.forEach(a => {
        a.onQueryUpdate();
      }), this.#n.notify({
        query: this,
        type: "updated",
        action: t
      });
    });
  }
};
function ac(t, e) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: ec(e.networkMode) ? "fetching" : "paused",
    ...(t === void 0 && {
      error: null,
      status: "pending"
    })
  };
}
function Xf(t, e) {
  return {
    data: t,
    dataUpdatedAt: e ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function $f(t) {
  let e = typeof t.initialData === "function" ? t.initialData() : t.initialData,
    a = e !== void 0,
    n = a ? typeof t.initialDataUpdatedAt === "function" ? t.initialDataUpdatedAt() : t.initialDataUpdatedAt : 0;
  return {
    data: e,
    dataUpdateCount: 0,
    dataUpdatedAt: a ? n ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: a ? "success" : "pending",
    fetchStatus: "idle"
  };
}
var ic = class extends ke {
  constructor(t, e) {
    super();
    this.options = e, this.#t = t, this.#s = null, this.#r = wl(), this.bindMethods(), this.setOptions(e);
  }
  #t;
  #e = void 0;
  #a = void 0;
  #n = void 0;
  #l;
  #i;
  #r;
  #s;
  #u;
  #o;
  #p;
  #d;
  #f;
  #c;
  #h = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      if (this.#e.addObserver(this), Pf(this.#e, this.options)) this.#m();else this.updateResult();
      this.#b();
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) this.destroy();
  }
  shouldFetchOnReconnect() {
    return nc(this.#e, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return nc(this.#e, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set(), this.#A(), this.#x(), this.#e.removeObserver(this);
  }
  setOptions(t) {
    let e = this.options,
      a = this.#e;
    if (this.options = this.#t.defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof ne(this.options.enabled, this.#e) !== "boolean") throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
    if (this.#w(), this.#e.setOptions(this.options), e._defaulted && !vi(this.options, e)) this.#t.getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: this.#e,
      observer: this
    });
    let n = this.hasListeners();
    if (n && tm(this.#e, a, this.options, e)) this.#m();
    if (this.updateResult(), n && (this.#e !== a || ne(this.options.enabled, this.#e) !== ne(e.enabled, this.#e) || Ie(this.options.staleTime, this.#e) !== Ie(e.staleTime, this.#e))) this.#g();
    let i = this.#v();
    if (n && (this.#e !== a || ne(this.options.enabled, this.#e) !== ne(e.enabled, this.#e) || i !== this.#c)) this.#y(i);
  }
  getOptimisticResult(t) {
    let e = this.#t.getQueryCache().build(this.#t, t),
      a = this.createResult(e, t);
    if (xb(this, a)) this.#n = a, this.#i = this.options, this.#l = this.#e.state;
    return a;
  }
  getCurrentResult() {
    return this.#n;
  }
  trackResult(t, e) {
    return new Proxy(t, {
      get: (a, n) => {
        if (this.trackProp(n), e?.(n), n === "promise") {
          if (this.trackProp("data"), !this.options.experimental_prefetchInRender && this.#r.status === "pending") this.#r.reject(Error("experimental_prefetchInRender feature flag is not enabled"));
        }
        return Reflect.get(a, n);
      }
    });
  }
  trackProp(t) {
    this.#h.add(t);
  }
  getCurrentQuery() {
    return this.#e;
  }
  refetch({
    ...t
  } = {}) {
    return this.fetch({
      ...t
    });
  }
  fetchOptimistic(t) {
    let e = this.#t.defaultQueryOptions(t),
      a = this.#t.getQueryCache().build(this.#t, e);
    return a.fetch().then(() => this.createResult(a, e));
  }
  fetch(t) {
    return this.#m({
      ...t,
      cancelRefetch: t.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), this.#n));
  }
  #m(t) {
    this.#w();
    let e = this.#e.fetch(this.options, t);
    if (!t?.throwOnError) e = e.catch(At);
    return e;
  }
  #g() {
    this.#A();
    let t = Ie(this.options.staleTime, this.#e);
    if (oa.isServer() || this.#n.isStale || !bl(t)) return;
    let a = Vs(this.#n.dataUpdatedAt, t) + 1;
    this.#d = sa.setTimeout(() => {
      if (!this.#n.isStale) this.updateResult();
    }, a);
  }
  #v() {
    return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(this.#e) : this.options.refetchInterval) ?? !1;
  }
  #y(t) {
    if (this.#x(), this.#c = t, oa.isServer() || ne(this.options.enabled, this.#e) === !1 || !bl(this.#c) || this.#c === 0) return;
    this.#f = sa.setInterval(() => {
      if (this.options.refetchIntervalInBackground || gi.isFocused()) this.#m();
    }, this.#c);
  }
  #b() {
    this.#g(), this.#y(this.#v());
  }
  #A() {
    if (this.#d !== void 0) sa.clearTimeout(this.#d), this.#d = void 0;
  }
  #x() {
    if (this.#f !== void 0) sa.clearInterval(this.#f), this.#f = void 0;
  }
  createResult(t, e) {
    let a = this.#e,
      n = this.options,
      i = this.#n,
      l = this.#l,
      s = this.#i,
      c = t !== a ? t.state : this.#a,
      {
        state: d
      } = t,
      f = {
        ...d
      },
      h = !1,
      m;
    if (e._optimisticResults) {
      let k = this.hasListeners(),
        z = !k && Pf(t, e),
        M = k && tm(t, a, e, n);
      if (z || M) f = {
        ...f,
        ...ac(d.data, t.options)
      };
      if (e._optimisticResults === "isRestoring") f.fetchStatus = "idle";
    }
    let {
      error: g,
      errorUpdatedAt: A,
      status: b
    } = f;
    m = f.data;
    let w = !1;
    if (e.placeholderData !== void 0 && m === void 0 && b === "pending") {
      let k;
      if (i?.isPlaceholderData && e.placeholderData === s?.placeholderData) k = i.data, w = !0;else k = typeof e.placeholderData === "function" ? e.placeholderData(this.#p?.state.data, this.#p) : e.placeholderData;
      if (k !== void 0) b = "success", m = xl(i?.data, k, e), h = !0;
    }
    if (e.select && m !== void 0 && !w) if (i && m === l?.data && e.select === this.#u) m = this.#o;else try {
      this.#u = e.select, m = e.select(m), m = xl(i?.data, m, e), this.#o = m, this.#s = null;
    } catch (k) {
      this.#s = k;
    }
    if (this.#s) g = this.#s, m = this.#o, A = Date.now(), b = "error";
    let u = f.fetchStatus === "fetching",
      p = b === "pending",
      y = b === "error",
      x = p && u,
      E = m !== void 0,
      C = {
        status: b,
        fetchStatus: f.fetchStatus,
        isPending: p,
        isSuccess: b === "success",
        isError: y,
        isInitialLoading: x,
        isLoading: x,
        data: m,
        dataUpdatedAt: f.dataUpdatedAt,
        error: g,
        errorUpdatedAt: A,
        failureCount: f.fetchFailureCount,
        failureReason: f.fetchFailureReason,
        errorUpdateCount: f.errorUpdateCount,
        isFetched: t.isFetched(),
        isFetchedAfterMount: f.dataUpdateCount > c.dataUpdateCount || f.errorUpdateCount > c.errorUpdateCount,
        isFetching: u,
        isRefetching: u && !p,
        isLoadingError: y && !E,
        isPaused: f.fetchStatus === "paused",
        isPlaceholderData: h,
        isRefetchError: y && E,
        isStale: lc(t, e),
        refetch: this.refetch,
        promise: this.#r,
        isEnabled: ne(e.enabled, t) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      let k = C.data !== void 0,
        z = C.status === "error" && !k,
        M = R => {
          if (z) R.reject(C.error);else if (k) R.resolve(C.data);
        },
        L = () => {
          let R = this.#r = C.promise = wl();
          M(R);
        },
        q = this.#r;
      switch (q.status) {
        case "pending":
          if (t.queryHash === a.queryHash) M(q);
          break;
        case "fulfilled":
          if (z || C.data !== q.value) L();
          break;
        case "rejected":
          if (!z || C.error !== q.reason) L();
          break;
      }
    }
    return C;
  }
  updateResult() {
    let t = this.#n,
      e = this.createResult(this.#e, this.options);
    if (this.#l = this.#e.state, this.#i = this.options, this.#l.data !== void 0) this.#p = this.#e;
    if (vi(e, t)) return;
    this.#n = e;
    let a = () => {
      if (!t) return !0;
      let {
          notifyOnChangeProps: n
        } = this.options,
        i = typeof n === "function" ? n() : n;
      if (i === "all" || !i && !this.#h.size) return !0;
      let l = new Set(i ?? this.#h);
      if (this.options.throwOnError) l.add("error");
      return Object.keys(this.#n).some(s => {
        let r = s;
        return this.#n[r] !== t[r] && l.has(r);
      });
    };
    this.#C({
      listeners: a()
    });
  }
  #w() {
    let t = this.#t.getQueryCache().build(this.#t, this.options);
    if (t === this.#e) return;
    let e = this.#e;
    if (this.#e = t, this.#a = t.state, this.hasListeners()) e?.removeObserver(this), t.addObserver(this);
  }
  onQueryUpdate() {
    if (this.updateResult(), this.hasListeners()) this.#b();
  }
  #C(t) {
    X.batch(() => {
      if (t.listeners) this.listeners.forEach(e => {
        e(this.#n);
      });
      this.#t.getQueryCache().notify({
        query: this.#e,
        type: "observerResultsUpdated"
      });
    });
  }
};
function Ab(t, e) {
  return ne(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && ne(e.retryOnMount, t) === !1);
}
function Pf(t, e) {
  return Ab(t, e) || t.state.data !== void 0 && nc(t, e, e.refetchOnMount);
}
function nc(t, e, a) {
  if (ne(e.enabled, t) !== !1 && Ie(e.staleTime, t) !== "static") {
    let n = typeof a === "function" ? a(t) : a;
    return n === "always" || n !== !1 && lc(t, e);
  }
  return !1;
}
function tm(t, e, a, n) {
  return (t !== e || ne(n.enabled, t) === !1) && (!a.suspense || t.state.status !== "error") && lc(t, a);
}
function lc(t, e) {
  return ne(e.enabled, t) !== !1 && t.isStaleByTime(Ie(e.staleTime, t));
}
function xb(t, e) {
  if (!vi(t.getCurrentResult(), e)) return !0;
  return !1;
}
var em = class extends Js {
  #t;
  #e;
  #a;
  #n;
  constructor(t) {
    super();
    this.#t = t.client, this.mutationId = t.mutationId, this.#a = t.mutationCache, this.#e = [], this.state = t.state || sc(), this.setOptions(t.options), this.scheduleGc();
  }
  setOptions(t) {
    this.options = t, this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(t) {
    if (!this.#e.includes(t)) this.#e.push(t), this.clearGcTimeout(), this.#a.notify({
      type: "observerAdded",
      mutation: this,
      observer: t
    });
  }
  removeObserver(t) {
    this.#e = this.#e.filter(e => e !== t), this.scheduleGc(), this.#a.notify({
      type: "observerRemoved",
      mutation: this,
      observer: t
    });
  }
  optionalRemove() {
    if (!this.#e.length) if (this.state.status === "pending") this.scheduleGc();else this.#a.remove(this);
  }
  continue() {
    return this.#n?.continue() ?? this.execute(this.state.variables);
  }
  async execute(t) {
    let e = () => {
        this.#l({
          type: "continue"
        });
      },
      a = {
        client: this.#t,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
    this.#n = $s({
      fn: () => {
        if (!this.options.mutationFn) return Promise.reject(Error("No mutationFn found"));
        return this.options.mutationFn(t, a);
      },
      onFail: (l, s) => {
        this.#l({
          type: "failed",
          failureCount: l,
          error: s
        });
      },
      onPause: () => {
        this.#l({
          type: "pause"
        });
      },
      onContinue: e,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#a.canRun(this)
    });
    let n = this.state.status === "pending",
      i = !this.#n.canStart();
    try {
      if (n) e();else {
        if (this.#l({
          type: "pending",
          variables: t,
          isPaused: i
        }), this.#a.config.onMutate) await this.#a.config.onMutate(t, this, a);
        let s = await this.options.onMutate?.(t, a);
        if (s !== this.state.context) this.#l({
          type: "pending",
          context: s,
          variables: t,
          isPaused: i
        });
      }
      let l = await this.#n.start();
      return await this.#a.config.onSuccess?.(l, t, this.state.context, this, a), await this.options.onSuccess?.(l, t, this.state.context, a), await this.#a.config.onSettled?.(l, null, this.state.variables, this.state.context, this, a), await this.options.onSettled?.(l, null, t, this.state.context, a), this.#l({
        type: "success",
        data: l
      }), l;
    } catch (l) {
      try {
        await this.#a.config.onError?.(l, t, this.state.context, this, a);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.options.onError?.(l, t, this.state.context, a);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.#a.config.onSettled?.(void 0, l, this.state.variables, this.state.context, this, a);
      } catch (s) {
        Promise.reject(s);
      }
      try {
        await this.options.onSettled?.(void 0, l, t, this.state.context, a);
      } catch (s) {
        Promise.reject(s);
      }
      throw this.#l({
        type: "error",
        error: l
      }), l;
    } finally {
      this.#a.runNext(this);
    }
  }
  #l(t) {
    let e = a => {
      switch (t.type) {
        case "failed":
          return {
            ...a,
            failureCount: t.failureCount,
            failureReason: t.error
          };
        case "pause":
          return {
            ...a,
            isPaused: !0
          };
        case "continue":
          return {
            ...a,
            isPaused: !1
          };
        case "pending":
          return {
            ...a,
            context: t.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: t.isPaused,
            status: "pending",
            variables: t.variables,
            submittedAt: Date.now()
          };
        case "success":
          return {
            ...a,
            data: t.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: !1
          };
        case "error":
          return {
            ...a,
            data: void 0,
            error: t.error,
            failureCount: a.failureCount + 1,
            failureReason: t.error,
            isPaused: !1,
            status: "error"
          };
      }
    };
    this.state = e(this.state), X.batch(() => {
      this.#e.forEach(a => {
        a.onMutationUpdate(t);
      }), this.#a.notify({
        mutation: this,
        type: "updated",
        action: t
      });
    });
  }
};
function sc() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}
var Cl = class extends ke {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Set(), this.#e = new Map(), this.#a = 0;
  }
  #t;
  #e;
  #a;
  build(t, e, a) {
    let n = new em({
      client: t,
      mutationCache: this,
      mutationId: ++this.#a,
      options: t.defaultMutationOptions(e),
      state: a
    });
    return this.add(n), n;
  }
  add(t) {
    this.#t.add(t);
    let e = Ps(t);
    if (typeof e === "string") {
      let a = this.#e.get(e);
      if (a) a.push(t);else this.#e.set(e, [t]);
    }
    this.notify({
      type: "added",
      mutation: t
    });
  }
  remove(t) {
    if (this.#t.delete(t)) {
      let e = Ps(t);
      if (typeof e === "string") {
        let a = this.#e.get(e);
        if (a) {
          if (a.length > 1) {
            let n = a.indexOf(t);
            if (n !== -1) a.splice(n, 1);
          } else if (a[0] === t) this.#e.delete(e);
        }
      }
    }
    this.notify({
      type: "removed",
      mutation: t
    });
  }
  canRun(t) {
    let e = Ps(t);
    if (typeof e === "string") {
      let n = this.#e.get(e)?.find(i => i.state.status === "pending");
      return !n || n === t;
    } else return !0;
  }
  runNext(t) {
    let e = Ps(t);
    if (typeof e === "string") return this.#e.get(e)?.find(n => n !== t && n.state.isPaused)?.continue() ?? Promise.resolve();else return Promise.resolve();
  }
  clear() {
    X.batch(() => {
      this.#t.forEach(t => {
        this.notify({
          type: "removed",
          mutation: t
        });
      }), this.#t.clear(), this.#e.clear();
    });
  }
  getAll() {
    return Array.from(this.#t);
  }
  find(t) {
    let e = {
      exact: !0,
      ...t
    };
    return this.getAll().find(a => Is(e, a));
  }
  findAll(t = {}) {
    return this.getAll().filter(e => Is(t, e));
  }
  notify(t) {
    X.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  resumePausedMutations() {
    let t = this.getAll().filter(e => e.state.isPaused);
    return X.batch(() => Promise.all(t.map(e => e.continue().catch(At))));
  }
};
function Ps(t) {
  return t.options.scope?.id;
}
var rc = class extends ke {
  #t;
  #e = void 0;
  #a;
  #n;
  constructor(t, e) {
    super();
    this.#t = t, this.setOptions(e), this.bindMethods(), this.#l();
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  setOptions(t) {
    let e = this.options;
    if (this.options = this.#t.defaultMutationOptions(t), !vi(this.options, e)) this.#t.getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: this.#a,
      observer: this
    });
    if (e?.mutationKey && this.options.mutationKey && ra(e.mutationKey) !== ra(this.options.mutationKey)) this.reset();else if (this.#a?.state.status === "pending") this.#a.setOptions(this.options);
  }
  onUnsubscribe() {
    if (!this.hasListeners()) this.#a?.removeObserver(this);
  }
  onMutationUpdate(t) {
    this.#l(), this.#i(t);
  }
  getCurrentResult() {
    return this.#e;
  }
  reset() {
    this.#a?.removeObserver(this), this.#a = void 0, this.#l(), this.#i();
  }
  mutate(t, e) {
    return this.#n = e, this.#a?.removeObserver(this), this.#a = this.#t.getMutationCache().build(this.#t, this.options), this.#a.addObserver(this), this.#a.execute(t);
  }
  #l() {
    let t = this.#a?.state ?? sc();
    this.#e = {
      ...t,
      isPending: t.status === "pending",
      isSuccess: t.status === "success",
      isError: t.status === "error",
      isIdle: t.status === "idle",
      mutate: this.mutate,
      reset: this.reset
    };
  }
  #i(t) {
    X.batch(() => {
      if (this.#n && this.hasListeners()) {
        let e = this.#e.variables,
          a = this.#e.context,
          n = {
            client: this.#t,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
          };
        if (t?.type === "success") {
          try {
            this.#n.onSuccess?.(t.data, e, a, n);
          } catch (i) {
            Promise.reject(i);
          }
          try {
            this.#n.onSettled?.(t.data, null, e, a, n);
          } catch (i) {
            Promise.reject(i);
          }
        } else if (t?.type === "error") {
          try {
            this.#n.onError?.(t.error, e, a, n);
          } catch (i) {
            Promise.reject(i);
          }
          try {
            this.#n.onSettled?.(void 0, t.error, e, a, n);
          } catch (i) {
            Promise.reject(i);
          }
        }
      }
      this.listeners.forEach(e => {
        e(this.#e);
      });
    });
  }
};
var Sl = class extends ke {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Map();
  }
  #t;
  build(t, e, a) {
    let n = e.queryKey,
      i = e.queryHash ?? Al(n, e),
      l = this.get(i);
    if (!l) l = new Jf({
      client: t,
      queryKey: n,
      queryHash: i,
      options: t.defaultQueryOptions(e),
      state: a,
      defaultOptions: t.getQueryDefaults(n)
    }), this.add(l);
    return l;
  }
  add(t) {
    if (!this.#t.has(t.queryHash)) this.#t.set(t.queryHash, t), this.notify({
      type: "added",
      query: t
    });
  }
  remove(t) {
    let e = this.#t.get(t.queryHash);
    if (e) {
      if (t.destroy(), e === t) this.#t.delete(t.queryHash);
      this.notify({
        type: "removed",
        query: t
      });
    }
  }
  clear() {
    X.batch(() => {
      this.getAll().forEach(t => {
        this.remove(t);
      });
    });
  }
  get(t) {
    return this.#t.get(t);
  }
  getAll() {
    return [...this.#t.values()];
  }
  find(t) {
    let e = {
      exact: !0,
      ...t
    };
    return this.getAll().find(a => Zs(e, a));
  }
  findAll(t = {}) {
    let e = this.getAll();
    return Object.keys(t).length > 0 ? e.filter(a => Zs(t, a)) : e;
  }
  notify(t) {
    X.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  onFocus() {
    X.batch(() => {
      this.getAll().forEach(t => {
        t.onFocus();
      });
    });
  }
  onOnline() {
    X.batch(() => {
      this.getAll().forEach(t => {
        t.onOnline();
      });
    });
  }
};
var oc = class {
  #t;
  #e;
  #a;
  #n;
  #l;
  #i;
  #r;
  #s;
  constructor(t = {}) {
    this.#t = t.queryCache || new Sl(), this.#e = t.mutationCache || new Cl(), this.#a = t.defaultOptions || {}, this.#n = new Map(), this.#l = new Map(), this.#i = 0;
  }
  mount() {
    if (this.#i++, this.#i !== 1) return;
    this.#r = gi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onFocus();
    }), this.#s = bi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onOnline();
    });
  }
  unmount() {
    if (this.#i--, this.#i !== 0) return;
    this.#r?.(), this.#r = void 0, this.#s?.(), this.#s = void 0;
  }
  isFetching(t) {
    return this.#t.findAll({
      ...t,
      fetchStatus: "fetching"
    }).length;
  }
  isMutating(t) {
    return this.#e.findAll({
      ...t,
      status: "pending"
    }).length;
  }
  getQueryData(t) {
    let e = this.defaultQueryOptions({
      queryKey: t
    });
    return this.#t.get(e.queryHash)?.state.data;
  }
  ensureQueryData(t) {
    let e = this.defaultQueryOptions(t),
      a = this.#t.build(this, e),
      n = a.state.data;
    if (n === void 0) return this.fetchQuery(t);
    if (t.revalidateIfStale && a.isStaleByTime(Ie(e.staleTime, a))) this.prefetchQuery(e);
    return Promise.resolve(n);
  }
  getQueriesData(t) {
    return this.#t.findAll(t).map(({
      queryKey: e,
      state: a
    }) => {
      let n = a.data;
      return [e, n];
    });
  }
  setQueryData(t, e, a) {
    let n = this.defaultQueryOptions({
        queryKey: t
      }),
      l = this.#t.get(n.queryHash)?.state.data,
      s = jf(e, l);
    if (s === void 0) return;
    return this.#t.build(this, n).setData(s, {
      ...a,
      manual: !0
    });
  }
  setQueriesData(t, e, a) {
    return X.batch(() => this.#t.findAll(t).map(({
      queryKey: n
    }) => [n, this.setQueryData(n, e, a)]));
  }
  getQueryState(t) {
    let e = this.defaultQueryOptions({
      queryKey: t
    });
    return this.#t.get(e.queryHash)?.state;
  }
  removeQueries(t) {
    let e = this.#t;
    X.batch(() => {
      e.findAll(t).forEach(a => {
        e.remove(a);
      });
    });
  }
  resetQueries(t, e) {
    let a = this.#t;
    return X.batch(() => (a.findAll(t).forEach(n => {
      n.reset();
    }), this.refetchQueries({
      type: "active",
      ...t
    }, e)));
  }
  cancelQueries(t, e = {}) {
    let a = {
        revert: !0,
        ...e
      },
      n = X.batch(() => this.#t.findAll(t).map(i => i.cancel(a)));
    return Promise.all(n).then(At).catch(At);
  }
  invalidateQueries(t, e = {}) {
    return X.batch(() => {
      if (this.#t.findAll(t).forEach(a => {
        a.invalidate();
      }), t?.refetchType === "none") return Promise.resolve();
      return this.refetchQueries({
        ...t,
        type: t?.refetchType ?? t?.type ?? "active"
      }, e);
    });
  }
  refetchQueries(t, e = {}) {
    let a = {
        ...e,
        cancelRefetch: e.cancelRefetch ?? !0
      },
      n = X.batch(() => this.#t.findAll(t).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
        let l = i.fetch(void 0, a);
        if (!a.throwOnError) l = l.catch(At);
        return i.state.fetchStatus === "paused" ? Promise.resolve() : l;
      }));
    return Promise.all(n).then(At);
  }
  fetchQuery(t) {
    let e = this.defaultQueryOptions(t);
    if (e.retry === void 0) e.retry = !1;
    let a = this.#t.build(this, e);
    return a.isStaleByTime(Ie(e.staleTime, a)) ? a.fetch(e) : Promise.resolve(a.state.data);
  }
  prefetchQuery(t) {
    return this.fetchQuery(t).then(At).catch(At);
  }
  fetchInfiniteQuery(t) {
    return t._type = "infinite", this.fetchQuery(t);
  }
  prefetchInfiniteQuery(t) {
    return this.fetchInfiniteQuery(t).then(At).catch(At);
  }
  ensureInfiniteQueryData(t) {
    return t._type = "infinite", this.ensureQueryData(t);
  }
  resumePausedMutations() {
    if (bi.isOnline()) return this.#e.resumePausedMutations();
    return Promise.resolve();
  }
  getQueryCache() {
    return this.#t;
  }
  getMutationCache() {
    return this.#e;
  }
  getDefaultOptions() {
    return this.#a;
  }
  setDefaultOptions(t) {
    this.#a = t;
  }
  setQueryDefaults(t, e) {
    this.#n.set(ra(t), {
      queryKey: t,
      defaultOptions: e
    });
  }
  getQueryDefaults(t) {
    let e = [...this.#n.values()],
      a = {};
    return e.forEach(n => {
      if (Un(t, n.queryKey)) Object.assign(a, n.defaultOptions);
    }), a;
  }
  setMutationDefaults(t, e) {
    this.#l.set(ra(t), {
      mutationKey: t,
      defaultOptions: e
    });
  }
  getMutationDefaults(t) {
    let e = [...this.#l.values()],
      a = {};
    return e.forEach(n => {
      if (Un(t, n.mutationKey)) Object.assign(a, n.defaultOptions);
    }), a;
  }
  defaultQueryOptions(t) {
    if (t._defaulted) return t;
    let e = {
      ...this.#a.queries,
      ...this.getQueryDefaults(t.queryKey),
      ...t,
      _defaulted: !0
    };
    if (!e.queryHash) e.queryHash = Al(e.queryKey, e);
    if (e.refetchOnReconnect === void 0) e.refetchOnReconnect = e.networkMode !== "always";
    if (e.throwOnError === void 0) e.throwOnError = !!e.suspense;
    if (!e.networkMode && e.persister) e.networkMode = "offlineFirst";
    if (e.queryFn === $a) e.enabled = !1;
    return e;
  }
  defaultMutationOptions(t) {
    if (t?._defaulted) return t;
    return {
      ...this.#a.mutations,
      ...(t?.mutationKey && this.getMutationDefaults(t.mutationKey)),
      ...t,
      _defaulted: !0
    };
  }
  clear() {
    this.#t.clear(), this.#e.clear();
  }
};
var wb = Symbol.for("react.strict_mode");
var Cb = Symbol.for("react.consumer"),
  Sb = Symbol.for("react.context");
var am = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  Eb = Object.assign,
  nm = {};
function El(t, e, a) {
  this.props = t, this.context = e, this.refs = nm, this.updater = a || am;
}
El.prototype.isReactComponent = {};
El.prototype.setState = function (t, e) {
  if (typeof t !== "object" && typeof t !== "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, t, e, "setState");
};
El.prototype.forceUpdate = function (t) {
  this.updater.enqueueForceUpdate(this, t, "forceUpdate");
};
function im() {}
im.prototype = El.prototype;
function lm(t, e, a) {
  this.props = t, this.context = e, this.refs = nm, this.updater = a || am;
}
var cc = lm.prototype = new im();
cc.constructor = lm;
Eb(cc, El.prototype);
cc.isPureReactComponent = !0;
var Ja = {
  H: null,
  A: null,
  T: null,
  S: null
};
var uc = wb;
var tr = Ja;
var ba = function (t) {
  return t = {
    $$typeof: Sb,
    _currentValue: t,
    _currentValue2: t,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  }, t.Provider = t, t.Consumer = {
    $$typeof: Cb,
    _context: t
  }, t;
};
var Oe = function (t, e) {
    return Ja.H.useCallback(t, e);
  },
  Aa = function (t) {
    return Ja.H.useContext(t);
  };
var J = function (t, e) {
  return Ja.H.useEffect(t, e);
};
var Ln = function (t, e) {
  return Ja.H.useMemo(t, e);
};
var Nt = function (t) {
    return Ja.H.useRef(t);
  },
  O = function (t) {
    return Ja.H.useState(t);
  },
  Ai = function (t, e, a) {
    return Ja.H.useSyncExternalStore(t, e, a);
  };
var dc = "19.2.5";
var Bb = Symbol.for("react.transitional.element"),
  _b = Symbol.for("react.fragment");
function sm(t, e, a) {
  var n = null;
  if (a !== void 0 && (n = "" + a), e.key !== void 0 && (n = "" + e.key), "key" in e) {
    a = {};
    for (var i in e) i !== "key" && (a[i] = e[i]);
  } else a = e;
  return e = a.ref, {
    $$typeof: Bb,
    type: t,
    key: n,
    ref: e !== void 0 ? e : null,
    props: a
  };
}
var kt = _b,
  o = sm,
  v = sm;
var fc = ba(void 0),
  ge = t => {
    let e = Aa(fc);
    if (t) return t;
    if (!e) throw Error("No QueryClient set, use QueryClientProvider to set one");
    return e;
  },
  mc = ({
    client: t,
    children: e
  }) => (J(() => (t.mount(), () => {
    t.unmount();
  }), [t]), o(fc.Provider, {
    value: t,
    children: e
  }));
function Db() {
  let t = !1;
  return {
    clearReset: () => {
      t = !1;
    },
    reset: () => {
      t = !0;
    },
    isReset: () => t
  };
}
var Nb = ba(Db()),
  rm = () => Aa(Nb);
var om = (t, e, a) => {
    let n = a?.state.error && typeof t.throwOnError === "function" ? yi(t.throwOnError, [a.state.error, a]) : t.throwOnError;
    if (t.suspense || t.experimental_prefetchInRender || n) {
      if (!e.isReset()) t.retryOnMount = !1;
    }
  },
  cm = t => {
    J(() => {
      t.clearReset();
    }, [t]);
  },
  um = ({
    result: t,
    errorResetBoundary: e,
    throwOnError: a,
    query: n,
    suspense: i
  }) => t.isError && !e.isReset() && !t.isFetching && n && (i && t.data === void 0 || yi(a, [t.error, n]));
var dm = ba(!1),
  fm = () => Aa(dm),
  v1 = dm.Provider;
var mm = t => {
    if (t.suspense) {
      let a = i => i === "static" ? i : Math.max(i ?? 1000, 1000),
        n = t.staleTime;
      if (t.staleTime = typeof n === "function" ? (...i) => a(n(...i)) : a(n), typeof t.gcTime === "number") t.gcTime = Math.max(t.gcTime, 1000);
    }
  },
  pm = (t, e) => t.isLoading && t.isFetching && !e,
  hm = (t, e) => t?.suspense && e.isPending,
  pc = (t, e, a) => e.fetchOptimistic(t).catch(() => {
    a.clearReset();
  });
function gm(t, e, a) {
  let n = fm(),
    i = rm(),
    l = ge(a),
    s = l.defaultQueryOptions(t);
  l.getDefaultOptions().queries?._experimental_beforeQuery?.(s);
  let r = l.getQueryCache().get(s.queryHash);
  s._optimisticResults = n ? "isRestoring" : "optimistic", mm(s), om(s, i, r), cm(i);
  let c = !l.getQueryCache().get(s.queryHash),
    [d] = O(() => new e(l, s)),
    f = d.getOptimisticResult(s),
    h = !n && t.subscribed !== !1;
  if (Ai(Oe(m => {
    let g = h ? d.subscribe(X.batchCalls(m)) : At;
    return d.updateResult(), g;
  }, [d, h]), () => d.getCurrentResult(), () => d.getCurrentResult()), J(() => {
    d.setOptions(s);
  }, [s, d]), hm(s, f)) throw pc(s, d, i);
  if (um({
    result: f,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: r,
    suspense: s.suspense
  })) throw f.error;
  if (l.getDefaultOptions().queries?._experimental_afterQuery?.(s, f), s.experimental_prefetchInRender && !oa.isServer() && pm(f, n)) (c ? pc(s, d, i) : r?.promise)?.catch(At).finally(() => {
    d.updateResult();
  });
  return !s.notifyOnChangeProps ? d.trackResult(f) : f;
}
function ft(t, e) {
  return gm(t, ic, e);
}
function Qt(t, e) {
  let a = ge(e),
    [n] = O(() => new rc(a, t));
  J(() => {
    n.setOptions(t);
  }, [n, t]);
  let i = Ai(Oe(s => n.subscribe(X.batchCalls(s)), [n]), () => n.getCurrentResult(), () => n.getCurrentResult()),
    l = Oe((s, r) => {
      n.mutate(s, r).catch(At);
    }, [n]);
  if (i.error && yi(n.options.throwOnError, [i.error])) throw i.error;
  return {
    ...i,
    mutate: l,
    mutateAsync: i.mutate
  };
}
var vm, ym;
function hc(t) {
  ym = t;
}
function kb(t) {
  if (t !== null && typeof t === "object" && t.name === "SpaceActionError") {
    let e = t.message;
    if (typeof e === "string" && e.length > 0) return e;
  }
  return "Something went wrong. Please try again.";
}
function bm(t) {
  if (typeof document > "u" || document.body === null) return;
  let e = kb(t),
    a;
  try {
    a = ym?.(t, e);
  } catch {
    a = void 0;
  }
  if (a === null || a === "") return;
  let n = document.getElementById("hatch-space-failure-notice");
  if (n === null) n = document.createElement("div"), n.id = "hatch-space-failure-notice", __tunnel.setAttr(n, "role", "alert"), Object.assign(__tunnel.getStyle(n), {
    position: "fixed",
    left: "16px",
    right: "16px",
    bottom: "calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",
    width: "fit-content",
    maxWidth: "480px",
    marginInline: "auto",
    pointerEvents: "none",
    padding: "12px 16px",
    borderRadius: "12px",
    background: "var(--text, #1c1c1e)",
    color: "var(--bg, #ffffff)",
    font: "500 15px/1.4 system-ui, -apple-system, sans-serif",
    whiteSpace: "pre-line",
    boxShadow: "0 6px 24px rgba(0, 0, 0, 0.2)",
    zIndex: "2147483647"
  }), document.body.appendChild(n);
  n.textContent = a ?? e, n.hidden = !1, clearTimeout(vm), vm = setTimeout(() => {
    if (n !== null) n.hidden = !0;
  }, 6000);
}
var xm = ["light", "dark"],
  Ob = ["blue", "green", "red", "purple", "pink", "orange", "monochrome"];
function gc(t, e) {
  return typeof e === "string" && t.includes(e);
}
function Tb(t) {
  if (t == null || typeof t !== "object") return null;
  let e = t;
  if (e.type !== "hatch:space:theme" || e.version !== 1) return null;
  if (!gc(xm, e.colorScheme) || !gc(Ob, e.accentColor)) return null;
  return {
    colorScheme: e.colorScheme,
    accentColor: e.accentColor
  };
}
function vc(t) {
  let e = t.dataset.hatchColorScheme,
    a = gc(xm, e) ? e === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  t.classList.toggle("dark", a);
}
function Mb(t, e) {
  e.dataset.hatchColorScheme = t.colorScheme, e.dataset.hatchAccent = t.accentColor, vc(e);
}
var Am = !1;
function wm() {
  if (Am || typeof window > "u") return;
  let t = document.documentElement;
  if (!t.hasAttribute("data-hatch-host-theme")) return;
  if (Am = !0, window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => vc(t)), window.parent !== window) window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    let a = Tb(e.data);
    if (a == null) return;
    Mb(a, t);
  });
  vc(t);
}
var Cm = !1;
function zb(t) {
  let e = t;
  while (e) {
    if (parseFloat(window.getComputedStyle(e).opacity) === 0) return !0;
    e = e.parentElement;
  }
  return !1;
}
function Bl(t) {
  if (!(t instanceof HTMLElement) || !t.isConnected) return !1;
  if (t.closest('[aria-hidden="true"], [inert]') !== null) return !1;
  let e = window.getComputedStyle(t);
  if (e.display === "none" || e.visibility === "hidden" || zb(t)) return !1;
  let a = t.getBoundingClientRect();
  return a.width >= 1 && a.height >= 1;
}
function er(t) {
  return t === "hidden" || t === "clip" || t === "auto" || t === "scroll";
}
function Gb(t) {
  if (t.transform !== "none" || t.filter !== "none" || t.perspective !== "none") return !0;
  let e = t.getPropertyValue("backdrop-filter") || t.getPropertyValue("-webkit-backdrop-filter");
  if (e && e !== "none") return !0;
  for (let a of ["translate", "scale", "rotate"]) {
    let n = t.getPropertyValue(a);
    if (n && n !== "none") return !0;
  }
  if (/\b(?:paint|layout|strict|content)\b/.test(t.contain || "")) return !0;
  if (/\b(?:transform|perspective|filter|backdrop-filter|translate|scale|rotate)\b/.test(t.willChange || "")) return !0;
  return !1;
}
function yc(t) {
  if (!(t instanceof HTMLDialogElement) || !t.open) return !1;
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
function Rb(t) {
  let e = t.getBoundingClientRect(),
    a = 0,
    n = 0,
    {
      innerWidth: i,
      innerHeight: l
    } = window;
  if (!yc(t)) {
    let s = window.getComputedStyle(t).position === "fixed",
      r = t.parentElement;
    while (r && r !== document.body && r !== document.documentElement) {
      let c = window.getComputedStyle(r),
        d = yc(r);
      if (s) {
        if (d) break;
        if (!Gb(c)) {
          r = r.parentElement;
          continue;
        }
        s = !1;
      }
      if (er(c.overflowX) || er(c.overflowY)) {
        let f = r.getBoundingClientRect();
        if (er(c.overflowX)) a = Math.max(a, f.left), i = Math.min(i, f.right);
        if (er(c.overflowY)) n = Math.max(n, f.top), l = Math.min(l, f.bottom);
      }
      if (d) break;
      if (c.position === "fixed") s = !0;
      r = r.parentElement;
    }
  }
  if (i <= a || l <= n) return !1;
  return e.right > a && e.left < i && e.bottom > n && e.top < l;
}
function xi(t) {
  return Bl(t) && Rb(t);
}
function Sm(t) {
  if (!xi(t)) return !1;
  return window.getComputedStyle(t).pointerEvents !== "none";
}
function Bm(t) {
  if (!Bl(t)) return !1;
  if (window.getComputedStyle(t).pointerEvents === "none") return !1;
  if (t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true") return !1;
  return !0;
}
function Ub(t) {
  return t.hasAttribute("data-base-ui-focusable") || t.hasAttribute("data-floating-ui-focusable") || t.hasAttribute("data-popup") || t.closest("[data-base-ui-portal], [data-floating-ui-portal]") !== null || t.querySelector("[data-base-ui-focusable], [data-floating-ui-focusable]") !== null;
}
function bc(t) {
  if (!Sm(t) || Ub(t)) return !1;
  if (t instanceof HTMLDialogElement) {
    if (!yc(t)) return !1;
  } else if (t.getAttribute("aria-modal") !== "true") return !1;
  let e = t.getBoundingClientRect();
  if (e.width < 140 || e.height < 64) return !1;
  let a = Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (a.length > 0 && !a.some(Sm)) return !1;
  return !0;
}
function Lb() {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]')).filter(bc);
}
function _m(t) {
  return Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(Bl);
}
function Em(t) {
  let e = document.activeElement;
  if (t.contains(e)) return;
  let a = t.querySelector("[autofocus]");
  if (a && Bl(a)) {
    a.focus();
    return;
  }
  let n = _m(t).filter(Bm),
    i = n.find(l => l.matches("input, textarea, select")) ?? n.find(l => !l.matches('[data-dismiss="modal"]')) ?? n[0];
  if (i) {
    i.focus();
    return;
  }
  if (!t.hasAttribute("tabindex")) __tunnel.setAttr(t, "tabindex", "-1");
  t.focus({
    preventScroll: !0
  });
}
function Fb(t) {
  if (!bc(t) || t instanceof HTMLDialogElement) return;
  let e = t.querySelector('[data-dismiss="modal"]');
  if (e && Bl(e)) e.click();
}
function Dm() {
  if (Cm || typeof window > "u" || typeof document > "u") return;
  Cm = !0;
  let t = window.scrollTo.bind(window);
  window.scrollTo = (...b) => {
    let w = document.querySelector("[data-generated-space-root]");
    if (w instanceof HTMLElement && w.scrollHeight > w.clientHeight && document.documentElement.scrollHeight <= window.innerHeight + 2) {
      if (b.length === 1 && typeof b[0] === "object" && b[0] !== null) {
        w.scrollTo(b[0]);
        return;
      }
      if (b.length >= 2 && typeof b[0] === "number" && typeof b[1] === "number") {
        w.scrollTo(b[0], b[1]);
        return;
      }
    }
    if (b.length === 1 && typeof b[0] === "object" && b[0] !== null) t(b[0]);else if (b.length >= 2 && typeof b[0] === "number" && typeof b[1] === "number") t(b[0], b[1]);
  };
  let e = [],
    a = null,
    n = [],
    i = !1,
    l = () => {
      for (let b of n) delete b.dataset.hatchFocusVisible;
      n = [];
    },
    s = b => {
      if (l(), !(b instanceof HTMLInputElement) || b.type !== "file") return;
      let w = !1;
      try {
        w = b.matches(":focus-visible");
      } catch {
        w = !1;
      }
      if (!w || !b.labels) return;
      for (let u of Array.from(b.labels)) if (xi(u) && !u.contains(b)) u.dataset.hatchFocusVisible = "1", n.push(u);
    },
    r = b => {
      s(b.target);
      let w = document.activeElement;
      if (w instanceof HTMLElement && w !== document.body && w !== document.documentElement && w.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = w;
    },
    c = b => {
      let w = b.target;
      if (w instanceof Element) {
        let p = w.closest('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (p instanceof HTMLElement && p.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) {
          a = p;
          return;
        }
      }
      let u = document.activeElement;
      if (u instanceof HTMLElement && u !== document.body && u !== document.documentElement && u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = u;
    };
  document.addEventListener("focusin", r, !0), document.addEventListener("focusout", l, !0), document.addEventListener("pointerdown", c, !0);
  let d = () => {
      let b = Lb(),
        w = new Set(b);
      for (let y = e.length - 1; y >= 0; y--) {
        let x = e[y];
        if (!x) continue;
        if (!w.has(x.element)) {
          e.splice(y, 1);
          let E = document.activeElement;
          if ((!E || E === document.body || E === document.documentElement || !E.isConnected) && x.opener && Bm(x.opener)) x.opener.focus({
            preventScroll: !0
          });
        }
      }
      let u = new Set(e.map(y => y.element));
      for (let y of b) if (!u.has(y)) {
        let x = document.activeElement,
          E = x instanceof HTMLElement && x !== document.body && x !== document.documentElement && !y.contains(x) ? x : a && !y.contains(a) ? a : null;
        e.push({
          element: y,
          opener: E
        }), window.requestAnimationFrame(() => {
          if (bc(y)) Em(y);
        });
      }
      (y => {
        let x = window.innerHeight;
        if (x < 200) return;
        let E = new Set();
        for (let S of y) {
          let C = S.classList.contains("fixed") ? Array.from(S.children).find(L => L instanceof HTMLElement && L.matches("div, form, section, article") && !L.classList.contains("absolute") && L.getAttribute("aria-hidden") !== "true" && xi(L)) : S;
          if (!C) continue;
          if (E.add(C), C.dataset.hatchDialogScroll === "1") delete C.dataset.hatchDialogScroll;
          let z = window.getComputedStyle(C);
          if (!(z.overflowY === "auto" || z.overflowY === "scroll") && C.getBoundingClientRect().height > x + 2) C.dataset.hatchDialogScroll = "1";
        }
        for (let S of Array.from(document.querySelectorAll('[data-hatch-dialog-scroll="1"]'))) if (S instanceof HTMLElement && !E.has(S)) delete S.dataset.hatchDialogScroll;
      })(b);
    },
    f = () => {
      let b = window.innerHeight;
      if (b < 320) return;
      let w = document.querySelectorAll('[class*="sticky"], [data-hatch-unstick="1"]');
      for (let u of Array.from(w)) {
        if (!(u instanceof HTMLElement) || !u.isConnected) continue;
        if (u.matches("header, nav, thead, tr, th, footer") || u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') !== null) continue;
        if (u.dataset.hatchUnstick === "1") delete u.dataset.hatchUnstick;
        let y = window.getComputedStyle(u);
        if (y.position !== "sticky") continue;
        if (y.top === "auto") continue;
        let x = Number.parseFloat(y.top);
        if (!Number.isFinite(x)) continue;
        let E = Math.max(0, x),
          S = u.getBoundingClientRect().height;
        if (!((y.overflowY === "auto" || y.overflowY === "scroll") && u.scrollHeight > u.clientHeight + 2) && S > b - E + 2) u.dataset.hatchUnstick = "1";
      }
    },
    h = () => {
      let b = new Set();
      for (let w of Array.from(document.querySelectorAll("table"))) {
        if (!(w instanceof HTMLTableElement) || !w.isConnected || !xi(w)) continue;
        let u = w.parentElement;
        if (!(u instanceof HTMLElement) || u === document.body || u === document.documentElement || b.has(u)) continue;
        if (u.dataset.hatchTableScroll === "1") delete u.dataset.hatchTableScroll;
        let y = window.getComputedStyle(u);
        if (!(y.overflowX === "auto" || y.overflowX === "scroll") && w.scrollWidth > u.clientWidth + 2) u.dataset.hatchTableScroll = "1", b.add(u);
      }
      for (let w of Array.from(document.querySelectorAll('[data-hatch-table-scroll="1"]'))) if (w instanceof HTMLElement && !b.has(w)) delete w.dataset.hatchTableScroll;
    },
    m = () => {
      if (i) return;
      i = !0, window.requestAnimationFrame(() => {
        i = !1, d(), f(), h();
      });
    };
  window.addEventListener("resize", m, {
    passive: !0
  }), document.addEventListener("keydown", b => {
    if (b.key !== "Tab") return;
    d();
    let w = e[e.length - 1];
    if (!w || !xi(w.element)) return;
    let u = w.element,
      p = _m(u),
      y = p[0],
      x = p[p.length - 1];
    if (!y || !x) {
      b.preventDefault(), Em(u);
      return;
    }
    let E = document.activeElement;
    if (!E || !u.contains(E) || E === u) b.preventDefault(), (b.shiftKey ? x : y).focus();else if (b.shiftKey && E === y) b.preventDefault(), x.focus();else if (!b.shiftKey && E === x) b.preventDefault(), y.focus();
  }, !0), document.addEventListener("keydown", b => {
    if (b.key !== "Escape" || b.defaultPrevented) return;
    d();
    let w = e[e.length - 1];
    if (!w || !xi(w.element)) return;
    let u = w.element;
    window.setTimeout(() => {
      Fb(u), d();
    }, 0);
  }, !1);
  let g = new MutationObserver(() => {
      m();
    }),
    A = () => {
      if (!document.body) return;
      g.observe(document.body, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["open", "hidden", "aria-hidden", "style", "class", "data-state"]
      }), d(), f(), h();
    };
  if (document.body) A();else document.addEventListener("DOMContentLoaded", A, {
    once: !0
  });
}
class Ac extends Sl {
  #t = new WeakMap();
  #e = new WeakSet();
  #a = !1;
  constructor() {
    super();
    this.subscribe(t => {
      let {
          query: e
        } = t,
        a = this.#t.get(e);
      if (t.type === "observerRemoved" && a?.coversInitialData !== !0 && e.getObserversCount() === 0 && e.state.isInvalidated) {
        this.remove(e);
        return;
      }
      if (a !== void 0 && !e.isActive()) a.leftScreen = !0;
      if (t.type !== "updated") return;
      if (t.action.type === "fetch" && a !== void 0) a.refetching = !0;
      if (t.action.type !== "success") return;
      let n = t.action.manual === !0;
      if (n) this.#e.add(e);else this.#e.delete(e);
      if (n || a?.refetching === !0) this.#t.delete(e);
    });
  }
  get startingRead() {
    return this.#a;
  }
  startRead = (t, e) => {
    this.#a = !0;
    try {
      return t(e);
    } finally {
      this.#a = !1;
    }
  };
  dropUnused() {
    X.batch(() => {
      for (let t of this.findAll({
        predicate: ({
          state: e
        }) => e.isInvalidated
      })) if (t.isActive()) this.#t.delete(t);else this.remove(t);
    });
  }
  recordSave(t) {
    for (let e of this.getAll()) {
      if (this.#e.has(e) && e.state.dataUpdatedAt > t) continue;
      let n = this.#t.get(e)?.coversInitialData ?? !1;
      this.#t.set(e, {
        leftScreen: !e.isActive(),
        refetching: !1,
        coversInitialData: n
      });
    }
  }
  build(t, e, a) {
    let n = super.build(t, e, a),
      i = this.#t.get(n);
    if (i?.leftScreen !== !0) return n;
    let l = typeof e.enabled === "function" ? e.enabled(n) : e.enabled;
    if (e.queryFn === void 0 || e.queryFn === $a || l === !1) return n;
    if ((typeof e.initialData === "function" ? e.initialData() : e.initialData) !== void 0) return i.coversInitialData = !0, n.invalidate(), n;
    return this.remove(n), super.build(t, e, a);
  }
}
function Nm(t) {
  if (t === null || typeof t !== "object") return [];
  let e = "issues" in t ? t.issues : void 0,
    a = "error" in t ? t.error : void 0;
  if (e === void 0 && typeof a === "string" && a.startsWith("invalid args: ")) try {
    e = JSON.parse(a.slice(14));
  } catch {
    return [];
  }
  if (!Array.isArray(e)) return [];
  return e.filter(n => n !== null && typeof n === "object").map(n => ({
    path: Array.isArray(n.path) ? n.path.map(String) : [],
    message: Hb(n)
  }));
}
function km(t) {
  return [...new Set(t.map(e => e.message))].join(`
`);
}
function Hb(t) {
  let e = typeof t.message === "string" ? t.message.trim() : "";
  return e.length === 0 ? "This value is invalid." : e;
}
var xc = 15000,
  Om = 300000,
  qb = 2000,
  jb = new Set([401, 403, 404]);
function Tm(t) {
  let e = null,
    a = !1,
    n = null,
    i = null,
    l = !1,
    s = !1,
    r = null,
    c = 0,
    d = null,
    f = new Set(),
    h = x => {
      for (let E of [...f]) E(x);
    },
    m = () => typeof document > "u" || document.visibilityState !== "hidden",
    g = () => {
      if (d != null) clearTimeout(d), d = null;
      if (a || f.size === 0 || !m()) return;
      d = setTimeout(() => {
        d = null, y().finally(g);
      }, n ?? xc);
    },
    A = x => {
      n = null, l = !0;
      let E = x.present.map(({
          since_ms: L,
          ...q
        }) => ({
          ...q,
          sinceMs: L
        })),
        S = {
          you: x.you,
          host: x.host,
          present: E
        },
        C = e,
        k = C != null && JSON.stringify(C) === JSON.stringify(S);
      if (!k) e = S;
      i = x.cursor;
      let z = [];
      if (C != null) {
        let L = new Map(C.present.map(R => [R.id, R])),
          q = new Map(E.map(R => [R.id, R]));
        for (let R of E) if (!L.has(R.id)) z.push({
          type: "join",
          person: R
        });
        for (let R of C.present) if (!q.has(R.id)) z.push({
          type: "leave",
          person: R
        });
      }
      let M = x.resync === !0 || s;
      s = !1;
      for (let L of x.changes) {
        if (L.call_id != null && t.isKnownCall(L.call_id)) continue;
        M = !0, z.push({
          type: "change",
          by: L.by,
          atMs: L.at_ms
        });
      }
      if (M) t.refresh();
      if (z.length === 0 && !k) h();
      for (let L of z) h(L);
    },
    b = () => (a = !0, e = null, h(), null),
    w = () => {
      if (n = Math.min((n ?? xc) * 2, Om), c = Date.now() + n, i = null, s = l, e != null) e = null, h();
      return null;
    },
    u = x => (n = Math.min(Math.max((n ?? xc) * 2, x ?? 0), Om), c = Date.now() + n, e),
    p = async () => {
      let x = new URL(globalThis.location?.href ?? "https://hatch.invalid/");
      x.hash = "", x.search = "";
      let E = new URL(i == null ? "./_viewer" : `./_viewer/${encodeURIComponent(i)}`, x),
        S;
      try {
        S = await globalThis.fetch(E.toString(), {
          headers: {
            accept: "application/json"
          }
        });
      } catch {
        return e;
      }
      let C = await S.json().catch(() => null);
      if (S.ok && C?.ok !== !0) return b();
      if (!S.ok) {
        let k = C?.error?.code;
        if (k === "peer_operation_unavailable") return w();
        if (S.status === 429 || S.status >= 500) return u(wc(S));
        if (typeof k !== "string") return e;
        if (jb.has(S.status)) return l ? w() : b();
        return e;
      }
      return A(C?.result), e;
    },
    y = () => {
      if (a) return Promise.resolve(null);
      if (r == null && Date.now() < c) return Promise.resolve(e);
      return r ??= p().catch(() => e).finally(() => {
        r = null, c = Math.max(c, Date.now() + qb);
      }), r;
    };
  if (typeof document < "u") document.addEventListener("visibilitychange", () => {
    if (f.size > 0 && m()) y().finally(g);else g();
  });
  return {
    get: y,
    current: () => e,
    subscribe(x) {
      if (f.add(x), f.size === 1) y().finally(g);
      return () => {
        f.delete(x), g();
      };
    }
  };
}
function wc(t) {
  let e = t.headers.get("retry-after");
  if (e == null) return;
  let a = Number(e);
  if (Number.isFinite(a)) return Math.max(0, a * 1000);
  let n = Date.parse(e);
  if (Number.isFinite(n)) return Math.max(0, n - Date.now());
  return;
}
class xa extends Error {
  status;
  retryAfterMs;
  retrySafe;
  code;
  issues;
  detail;
  constructor(t, e, a, n = !1, i, l = [], s = t) {
    super(t);
    this.status = e, this.retryAfterMs = a, this.retrySafe = n, this.code = i, this.issues = l, this.detail = s, this.name = "SpaceActionError";
  }
}
var Kb = new Set([400, 401, 403, 404, 409, 413, 415, 422]),
  Qb = 3,
  Yb = 1000,
  Mm = 30000,
  Bc = !0;
function Vb(t, e) {
  if (e instanceof xa && Kb.has(e.status)) return !1;
  return e instanceof xa && e.retrySafe && t < Qb;
}
function Zb(t, e) {
  let a = Math.min(Mm, Yb * 2 ** t);
  return (e instanceof xa && e.retryAfterMs != null ? Math.min(Mm, Math.max(0, e.retryAfterMs)) : 0) + Math.random() * a;
}
var _l = new Ac(),
  ve = new oc({
    queryCache: _l,
    mutationCache: new Cl({
      onSuccess: (t, e, a, n) => {
        if (n.meta?.skipAutoInvalidate === !0) return;
        if (n.options.onSuccess === void 0 && n.options.onSettled === void 0) Im("all"), Nl();else Nl({
          refetchType: "none"
        });
      },
      onError: (t, e, a, n) => {
        if (Bc && n.options.onError === void 0 && n.options.onSettled === void 0) bm(t);
      }
    }),
    defaultOptions: {
      queries: {
        retry: Vb,
        retryDelay: Zb,
        staleTime: 30000,
        refetchOnWindowFocus: !1,
        persister: _l.startRead,
        networkMode: "online"
      }
    }
  });
ve.getMutationCache().subscribe(t => {
  if (t.type === "updated" && t.action.type === "success" && t.mutation.meta?.skipAutoInvalidate !== !0) _l.dropUnused();
});
var zm = "__hatchAuditSettle";
function Ib(t = ve) {
  if (typeof window > "u") return;
  let e = window;
  if (typeof e[zm] === "function") return;
  e[zm] = () => t.isFetching() + t.isMutating();
}
Ib();
wm();
Dm();
var Wb = "hatch:space:query-invalidated",
  Xb = "hatch:space-action-auth-refresh-required",
  $b = "hatch:space-action-auth-refresh-result",
  Jb = "hatch:space-unavailable",
  Ym = "space_unavailable",
  Pb = ["notary_missing", "notary_expired", "notary_invalid", "credential_stale"],
  t0 = 1e4,
  Vm = 1000,
  Zm = 30000,
  e0 = 30000;
function a0(t) {
  return typeof t === "object" && t != null && t.type === Wb;
}
function n0(t) {
  return Pb.includes(t);
}
function i0(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return n0(e.code);
}
function Gm(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return e.code === Ym;
}
function Rm(t, e) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Xb,
    reason: t,
    requestId: e
  }, "*"), !0;
}
function l0(t) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Jb,
    reason: Ym,
    actionCallId: t
  }, "*"), !0;
}
function s0(t, e) {
  return typeof t === "object" && t != null && t.type === $b && t.requestId === e;
}
function r0() {
  return `refresh-${$m()}`;
}
function o0(t) {
  let e = r0(),
    a = typeof window > "u" ? null : window;
  if (a == null || a.parent === a || typeof a.addEventListener !== "function" || typeof a.removeEventListener !== "function") return Rm(t, e), Promise.reject(Error("space action auth refresh is unavailable"));
  return new Promise((n, i) => {
    let l = a.setTimeout(() => {
        s(), i(Error("space action auth refresh timed out"));
      }, t0),
      s = () => {
        a.clearTimeout(l), a.removeEventListener("message", r);
      },
      r = c => {
        if (c.source !== a.parent) return;
        if (!s0(c.data, e)) return;
        if (s(), c.data.ok === !0) {
          n(c.data);
          return;
        }
        let d = typeof c.data.error === "string" && c.data.error.length > 0 ? c.data.error : "space action auth refresh failed";
        i(Error(d));
      };
    if (a.addEventListener("message", r), !Rm(t, e)) s(), i(Error("space action auth refresh is unavailable"));
  });
}
function c0(t, e) {
  if (typeof e !== "string" || e.length === 0) return null;
  let a = globalThis.location?.href ?? "https://hatch.invalid/",
    n = null;
  try {
    n = new URL(e, a).searchParams.get("viewer_assertion");
  } catch {
    return null;
  }
  if (n == null || n.length === 0) return null;
  try {
    let i = new URL(t, a);
    return i.searchParams.set("viewer_assertion", n), i.toString();
  } catch {
    return null;
  }
}
function u0(t) {
  let e = t.payload?.queryKeys;
  if (!Array.isArray(e)) return null;
  return e.filter(a => Array.isArray(a));
}
var wi = new Map(),
  nr = new Map(),
  Cc = !1,
  Dl = [];
function kl() {
  return Date.now();
}
function _c(t) {
  let e = t - e0;
  while (!0) {
    let a = Dl[0];
    if (a == null || a.tsMs >= e) break;
    Dl.shift();
  }
}
function d0(t, e) {
  if (Object.is(t, e)) return !0;
  try {
    return JSON.stringify(t) === JSON.stringify(e);
  } catch {
    return !1;
  }
}
function Um(t, e) {
  if (e.length > t.length) return !1;
  return e.every((a, n) => d0(a, t[n]));
}
function f0(t, e) {
  return Um(t, e) || Um(e, t);
}
function m0(t) {
  let [e] = t;
  if (e == null) return "all";
  if (Array.isArray(e)) return e;
  if (typeof e === "object" && e != null && "queryKey" in e && Array.isArray(e.queryKey)) return e.queryKey;
  return "all";
}
function Im(t) {
  let e = kl();
  _c(e), Dl.push({
    target: t,
    tsMs: e
  });
}
function Lm(t, e) {
  let a = kl();
  return _c(a), Dl.some(n => n.tsMs >= e && (n.target === "all" || f0(t, n.target)));
}
function Fm(t) {
  let e = kl();
  return _c(e), Dl.some(a => a.tsMs >= t);
}
function p0(t) {
  let e = kl();
  if (wi.set(t, e), typeof window > "u") return;
  window.setTimeout(() => {
    if (wi.get(t) === e) wi.delete(t);
  }, Zm);
}
function h0(t) {
  let e = kl();
  for (let [a, n] of nr) if (e - n > Zm * 2) nr.delete(a);
  nr.set(t, e);
}
function Hm(t) {
  if (Cc) return;
  Cc = !0, ve.cancelQueries(), l0(t);
}
function ar() {
  if (!Cc) return;
  throw new xa("Space is no longer available", 404);
}
function g0(t) {
  let e = t.payload?.originActionCallId;
  return typeof e === "string" && e.length > 0 ? e : null;
}
function v0(t, e, a) {
  let n = a == null ? void 0 : wi.get(a);
  if (n == null) {
    qm(t, e);
    return;
  }
  if (Lm(e, n)) return;
  window.setTimeout(() => {
    if (Lm(e, n)) return;
    qm(t, e);
  }, Vm);
}
function y0(t, e) {
  let a = e == null ? void 0 : wi.get(e);
  if (a == null) {
    Sc(t);
    return;
  }
  if (Fm(a)) return;
  window.setTimeout(() => {
    if (Fm(a)) return;
    Sc(t);
  }, Vm);
}
var Nl = ve.invalidateQueries.bind(ve);
ve.invalidateQueries = (...t) => {
  let e = m0(t);
  if (e != null) Im(e);
  return Nl(...t);
};
function qm(t, e) {
  if (t === ve) return Nl({
    queryKey: e
  });
  return t.invalidateQueries({
    queryKey: e
  });
}
function Sc(t) {
  if (t === ve) return Nl();
  return t.invalidateQueries();
}
var jm = !1;
function b0(t = ve) {
  if (jm || typeof window > "u") return;
  jm = !0, window.addEventListener("message", e => {
    if (window.parent !== window) {
      if (e.source !== window.parent) return;
    } else if (e.origin !== window.location.origin) return;
    if (!a0(e.data)) return;
    let a = g0(e.data);
    if (a != null) h0(a);
    let n = u0(e.data);
    if (n == null) return;
    if (n.length === 0) {
      y0(t, a);
      return;
    }
    for (let i of n) v0(t, i, a);
  });
}
b0();
var A0 = "./actions";
function x0(t) {
  let e = globalThis.location?.href;
  if (typeof e !== "string" || e.length === 0) return t;
  let a = new URL(e);
  return a.hash = "", a.search = "", new URL(t, a).toString();
}
function Wm(t = {}) {
  let e = t.endpoint ?? x0(A0),
    a = t.fetch ?? globalThis.fetch,
    n = (l, s, r, c) => a(r, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-request-id": c
      },
      body: JSON.stringify({
        action: l,
        args: s ?? {},
        actionCallId: c
      })
    }),
    i = async (l, s, r) => {
      let c = await l.json();
      if (c && typeof c === "object" && "error" in c && c.error) throw Error(`action ${s} error: ${String(c.error)}`);
      let d = ve.isMutating({
        predicate: ({
          meta: f
        }) => f?.skipAutoInvalidate === !0
      }) > 0;
      if (c?.changedData === !0 && r !== void 0 && !d) _l.recordSave(r);
      return c.data;
    };
  return new Proxy({}, {
    get(l, s) {
      if (typeof s !== "string") return;
      if (s === "then" || s === "catch" || s === "finally") return;
      let r = async c => {
        let d = _l.startingRead ? void 0 : Date.now();
        ar();
        let f = $m();
        p0(f);
        let h = await n(s, c, e, f);
        if (!h.ok) {
          let m = await Qm(h);
          if (h.status === 404 && Gm(m)) Hm(f), ar();
          if (i0(m)) {
            let g = await o0(m.error.code);
            if (!("retrySafe" in m) || m.retrySafe !== !0) throw new xa("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.", 409);
            let A = c0(e, g.iframeSrc);
            if (A == null) throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);
            ar();
            let b = await n(s, c, A, f);
            if (!b.ok) {
              let w = await Qm(b);
              if (b.status === 404 && Gm(w)) Hm(f), ar();
              throw Km(s, "failed after auth refresh", b, w);
            }
            return i(b, s, d);
          }
          throw Km(s, "failed", h, m);
        }
        return i(h, s, d);
      };
      return c => r(c).catch(d => {
        if (!Bc || d instanceof xa) throw d;
        throw new xa(Ec, 0, void 0, !1, void 0, [], String(d));
      });
    }
  });
}
function Km(t, e, a, n) {
  let i = Nm(n),
    l = _0(t, e, a.status, n);
  return new xa(!Bc ? E0(n, l) : i.length > 0 ? km(i) : B0(a.status, n), a.status, wc(a), w0(n), Nc(n), i, l);
}
function w0(t) {
  return t !== null && typeof t === "object" && "retrySafe" in t && t.retrySafe === !0;
}
var C0 = "Something went wrong. Please try again.",
  S0 = "The app is busy right now. Please try again in a moment.",
  Ec = "The app could not confirm the result. Reload to check your changes before trying again.",
  Dc = new Set(["view_only", "peer_artifact_view_only", "storage_quota_exceeded"]);
function E0(t, e) {
  let a = Xm(t),
    n = Nc(t);
  return n !== void 0 && Dc.has(n) && a !== void 0 && a.length > 0 ? a : e;
}
function B0(t, e) {
  let a = Xm(e),
    n = Nc(e);
  if (n !== void 0 && Dc.has(n) && a !== void 0 && a.length > 0) return a;
  if (n === "shared_artifact_vm_capability_unavailable") return "This isn't available while the app is shared.";
  if (n === "action_outcome_unknown") return Ec;
  if (a !== void 0 && /^response validation failed\b/.test(a)) return Ec;
  if (t < 502 && a !== void 0 && N0(a)) return a;
  return t === 429 || t >= 502 ? S0 : C0;
}
function _0(t, e, a, n) {
  let i = typeof n === "string" ? n : JSON.stringify(n ?? null);
  return `action ${t} ${e}: ${a} ${i}`;
}
function Xm(t) {
  let e = t !== null && typeof t === "object" && "error" in t ? t.error : void 0,
    a = typeof e === "string" ? e : e?.message;
  return typeof a === "string" ? a.replace(/^Error: /, "").trim() : void 0;
}
var D0 = /^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;
function N0(t) {
  return t.length > 0 && t.length <= 500 && !t.includes(`
`) && !D0.test(t);
}
function Nc(t) {
  if (t === null || typeof t !== "object") return;
  if ("code" in t && typeof t.code === "string") return t.code;
  let e = "error" in t ? t.error : void 0,
    a = e !== null && typeof e === "object" && "code" in e ? e.code : void 0;
  return typeof a === "string" && Dc.has(a) ? a : void 0;
}
async function Qm(t) {
  let e = await t.text();
  if (e.length === 0) return "";
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function $m() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
var GC = Tm({
  isKnownCall: t => wi.has(t) || nr.has(t),
  refresh: () => {
    Sc(ve);
  }
});
function my() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(my);
  } catch (t) {
    console.error(t);
  }
}
function Oc(t, e) {
  var a = t.length;
  t.push(e);
  t: for (; 0 < a;) {
    var n = a - 1 >>> 1,
      i = t[n];
    if (0 < ir(i, e)) t[n] = e, t[a] = i, a = n;else break t;
  }
}
function ca(t) {
  return t.length === 0 ? null : t[0];
}
function or(t) {
  if (t.length === 0) return null;
  var e = t[0],
    a = t.pop();
  if (a !== e) {
    t[0] = a;
    t: for (var n = 0, i = t.length, l = i >>> 1; n < l;) {
      var s = 2 * (n + 1) - 1,
        r = t[s],
        c = s + 1,
        d = t[c];
      if (0 > ir(r, a)) c < i && 0 > ir(d, r) ? (t[n] = d, t[c] = a, n = c) : (t[n] = r, t[s] = a, n = s);else if (c < i && 0 > ir(d, a)) t[n] = d, t[c] = a, n = c;else break t;
    }
  }
  return e;
}
function ir(t, e) {
  var a = t.sortIndex - e.sortIndex;
  return a !== 0 ? a : t.id - e.id;
}
var We = void 0;
if (typeof performance === "object" && typeof performance.now === "function") Tc = performance, We = function () {
  return Tc.now();
};else lr = Date, Mc = lr.now(), We = function () {
  return lr.now() - Mc;
};
var Tc,
  lr,
  Mc,
  wa = [],
  tn = [],
  k0 = 1,
  Te = null,
  Jt = 3,
  zc = !1,
  Ol = !1,
  Tl = !1,
  Rc = !1,
  Pm = typeof setTimeout === "function" ? setTimeout : null,
  tp = typeof clearTimeout === "function" ? clearTimeout : null,
  Jm = typeof setImmediate < "u" ? setImmediate : null;
function sr(t) {
  for (var e = ca(tn); e !== null;) {
    if (e.callback === null) or(tn);else if (e.startTime <= t) or(tn), e.sortIndex = e.expirationTime, Oc(wa, e);else break;
    e = ca(tn);
  }
}
function Uc(t) {
  if (Tl = !1, sr(t), !Ol) if (ca(wa) !== null) Ol = !0, Si || (Si = !0, Ci());else {
    var e = ca(tn);
    e !== null && Lc(Uc, e.startTime - t);
  }
}
var Si = !1,
  Ml = -1,
  ep = 5,
  ap = -1;
function np() {
  return Rc ? !0 : Fn.unstable_now() - ap < ep ? !1 : !0;
}
function kc() {
  if (Rc = !1, Si) {
    var t = Fn.unstable_now();
    ap = t;
    var e = !0;
    try {
      t: {
        Ol = !1, Tl && (Tl = !1, tp(Ml), Ml = -1), zc = !0;
        var a = Jt;
        try {
          e: {
            sr(t);
            for (Te = ca(wa); Te !== null && !(Te.expirationTime > t && np());) {
              var n = Te.callback;
              if (typeof n === "function") {
                Te.callback = null, Jt = Te.priorityLevel;
                var i = n(Te.expirationTime <= t);
                if (t = Fn.unstable_now(), typeof i === "function") {
                  Te.callback = i, sr(t), e = !0;
                  break e;
                }
                Te === ca(wa) && or(wa), sr(t);
              } else or(wa);
              Te = ca(wa);
            }
            if (Te !== null) e = !0;else {
              var l = ca(tn);
              l !== null && Lc(Uc, l.startTime - t), e = !1;
            }
          }
          break t;
        } finally {
          Te = null, Jt = a, zc = !1;
        }
        e = void 0;
      }
    } finally {
      e ? Ci() : Si = !1;
    }
  }
}
var Ci;
if (typeof Jm === "function") Ci = function () {
  Jm(kc);
};else if (typeof MessageChannel < "u") rr = new MessageChannel(), Gc = rr.port2, rr.port1.onmessage = kc, Ci = function () {
  Gc.postMessage(null);
};else Ci = function () {
  Pm(kc, 0);
};
var rr, Gc;
function Lc(t, e) {
  Ml = Pm(function () {
    t(Fn.unstable_now());
  }, e);
}
var cr = 5,
  ur = 1,
  dr = 4,
  Hn = 3,
  ip = null,
  fr = 2,
  mr = function (t) {
    t.callback = null;
  },
  lp = function (t) {
    0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ep = 0 < t ? Math.floor(1000 / t) : 5;
  },
  pr = function () {
    return Jt;
  },
  sp = function (t) {
    switch (Jt) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = Jt;
    }
    var a = Jt;
    Jt = e;
    try {
      return t();
    } finally {
      Jt = a;
    }
  },
  hr = function () {
    Rc = !0;
  },
  rp = function (t, e) {
    switch (t) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        t = 3;
    }
    var a = Jt;
    Jt = t;
    try {
      return e();
    } finally {
      Jt = a;
    }
  },
  qn = function (t, e, a) {
    var n = Fn.unstable_now();
    switch (typeof a === "object" && a !== null ? (a = a.delay, a = typeof a === "number" && 0 < a ? n + a : n) : a = n, t) {
      case 1:
        var i = -1;
        break;
      case 2:
        i = 250;
        break;
      case 5:
        i = 1073741823;
        break;
      case 4:
        i = 1e4;
        break;
      default:
        i = 5000;
    }
    return i = a + i, t = {
      id: k0++,
      callback: e,
      priorityLevel: t,
      startTime: a,
      expirationTime: i,
      sortIndex: -1
    }, a > n ? (t.sortIndex = a, Oc(tn, t), ca(wa) === null && t === ca(tn) && (Tl ? (tp(Ml), Ml = -1) : Tl = !0, Lc(Uc, a - n))) : (t.sortIndex = i, Oc(wa, t), Ol || zc || (Ol = !0, Si || (Si = !0, Ci()))), t;
  },
  gr = np,
  op = function (t) {
    var e = Jt;
    return function () {
      var a = Jt;
      Jt = e;
      try {
        return t.apply(this, arguments);
      } finally {
        Jt = a;
      }
    };
  };
function cp() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cp);
  } catch (t) {
    console.error(t);
  }
}
function O0(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function en() {}
var T0 = {
  d: {
    f: en,
    r: function () {
      throw Error(O0(522));
    },
    D: en,
    C: en,
    L: en,
    m: en,
    X: en,
    S: en,
    M: en
  },
  p: 0,
  findDOMNode: null
};
var Fc = T0;
cp();
function B(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function z0(t) {
  return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
}
function ws(t) {
  var e = t,
    a = t;
  if (t.alternate) for (; e.return;) e = e.return;else {
    t = e;
    do e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return; while (t);
  }
  return e.tag === 3 ? a : null;
}
function Mh(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function zh(t) {
  if (t.tag === 31) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function up(t) {
  if (ws(t) !== t) throw Error(B(188));
}
function G0(t) {
  var e = t.alternate;
  if (!e) {
    if (e = ws(t), e === null) throw Error(B(188));
    return e !== t ? null : t;
  }
  for (var a = t, n = e;;) {
    var i = a.return;
    if (i === null) break;
    var l = i.alternate;
    if (l === null) {
      if (n = i.return, n !== null) {
        a = n;
        continue;
      }
      break;
    }
    if (i.child === l.child) {
      for (l = i.child; l;) {
        if (l === a) return up(i), t;
        if (l === n) return up(i), e;
        l = l.sibling;
      }
      throw Error(B(188));
    }
    if (a.return !== n.return) a = i, n = l;else {
      for (var s = !1, r = i.child; r;) {
        if (r === a) {
          s = !0, a = i, n = l;
          break;
        }
        if (r === n) {
          s = !0, n = i, a = l;
          break;
        }
        r = r.sibling;
      }
      if (!s) {
        for (r = l.child; r;) {
          if (r === a) {
            s = !0, a = l, n = i;
            break;
          }
          if (r === n) {
            s = !0, n = l, a = i;
            break;
          }
          r = r.sibling;
        }
        if (!s) throw Error(B(189));
      }
    }
    if (a.alternate !== n) throw Error(B(190));
  }
  if (a.tag !== 3) throw Error(B(188));
  return a.stateNode.current === a ? t : e;
}
function Gh(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t;
  for (t = t.child; t !== null;) {
    if (e = Gh(t), e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var ht = Object.assign,
  R0 = Symbol.for("react.element"),
  vr = Symbol.for("react.transitional.element"),
  Hl = Symbol.for("react.portal"),
  ki = Symbol.for("react.fragment"),
  Rh = Symbol.for("react.strict_mode"),
  yu = Symbol.for("react.profiler"),
  Uh = Symbol.for("react.consumer"),
  ka = Symbol.for("react.context"),
  hd = Symbol.for("react.forward_ref"),
  bu = Symbol.for("react.suspense"),
  Au = Symbol.for("react.suspense_list"),
  gd = Symbol.for("react.memo"),
  an = Symbol.for("react.lazy"),
  xu = Symbol.for("react.activity"),
  U0 = Symbol.for("react.memo_cache_sentinel"),
  dp = Symbol.iterator;
function zl(t) {
  if (t === null || typeof t !== "object") return null;
  return t = dp && t[dp] || t["@@iterator"], typeof t === "function" ? t : null;
}
var L0 = Symbol.for("react.client.reference");
function wu(t) {
  if (t == null) return null;
  if (typeof t === "function") return t.$$typeof === L0 ? null : t.displayName || t.name || null;
  if (typeof t === "string") return t;
  switch (t) {
    case ki:
      return "Fragment";
    case yu:
      return "Profiler";
    case Rh:
      return "StrictMode";
    case bu:
      return "Suspense";
    case Au:
      return "SuspenseList";
    case xu:
      return "Activity";
  }
  if (typeof t === "object") switch (t.$$typeof) {
    case Hl:
      return "Portal";
    case ka:
      return t.displayName || "Context";
    case Uh:
      return (t._context.displayName || "Context") + ".Consumer";
    case hd:
      var e = t.render;
      return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
    case gd:
      return e = t.displayName || null, e !== null ? e : wu(t.type) || "Memo";
    case an:
      e = t._payload, t = t._init;
      try {
        return wu(t(e));
      } catch (a) {}
  }
  return null;
}
var ql = Array.isArray,
  F = tr,
  tt = Fc,
  In = {
    pending: !1,
    data: null,
    method: null,
    action: null
  },
  Cu = [],
  Oi = -1;
function pa(t) {
  return {
    current: t
  };
}
function qt(t) {
  0 > Oi || (t.current = Cu[Oi], Cu[Oi] = null, Oi--);
}
function ct(t, e) {
  Oi++, Cu[Oi] = t.current, t.current = e;
}
var ma = pa(null),
  os = pa(null),
  pn = pa(null),
  Zr = pa(null);
function Ir(t, e) {
  switch (ct(pn, e), ct(os, t), ct(ma, null), e.nodeType) {
    case 9:
    case 11:
      t = (t = e.documentElement) ? (t = t.namespaceURI) ? gh(t) : 0 : 0;
      break;
    default:
      if (t = e.tagName, e = e.namespaceURI) e = gh(e), t = ay(e, t);else switch (t) {
        case "svg":
          t = 1;
          break;
        case "math":
          t = 2;
          break;
        default:
          t = 0;
      }
  }
  qt(ma), ct(ma, t);
}
function Wi() {
  qt(ma), qt(os), qt(pn);
}
function Su(t) {
  t.memoizedState !== null && ct(Zr, t);
  var e = ma.current,
    a = ay(e, t.type);
  e !== a && (ct(os, t), ct(ma, a));
}
function Wr(t) {
  os.current === t && (qt(ma), qt(os)), Zr.current === t && (qt(Zr), bs._currentValue = In);
}
var Hc, fp;
function Kn(t) {
  if (Hc === void 0) try {
    throw Error();
  } catch (a) {
    var e = a.stack.trim().match(/\n( *(at )?)/);
    Hc = e && e[1] || "", fp = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
  }
  return `
` + Hc + t + fp;
}
var qc = !1;
function jc(t, e) {
  if (!t || qc) return "";
  qc = !0;
  var a = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    var n = {
      DetermineComponentFrameRoot: function () {
        try {
          if (e) {
            var h = function () {
              throw Error();
            };
            if (Object.defineProperty(h.prototype, "props", {
              set: function () {
                throw Error();
              }
            }), typeof Reflect === "object" && Reflect.construct) {
              try {
                Reflect.construct(h, []);
              } catch (g) {
                var m = g;
              }
              Reflect.construct(t, [], h);
            } else {
              try {
                h.call();
              } catch (g) {
                m = g;
              }
              t.call(h.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (g) {
              m = g;
            }
            (h = t()) && typeof h.catch === "function" && h.catch(function () {});
          }
        } catch (g) {
          if (g && m && typeof g.stack === "string") return [g.stack, m.stack];
        }
        return [null, null];
      }
    };
    n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
    var i = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, "name");
    i && i.configurable && Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
      value: "DetermineComponentFrameRoot"
    });
    var l = n.DetermineComponentFrameRoot(),
      s = l[0],
      r = l[1];
    if (s && r) {
      var c = s.split(`
`),
        d = r.split(`
`);
      for (i = n = 0; n < c.length && !c[n].includes("DetermineComponentFrameRoot");) n++;
      for (; i < d.length && !d[i].includes("DetermineComponentFrameRoot");) i++;
      if (n === c.length || i === d.length) for (n = c.length - 1, i = d.length - 1; 1 <= n && 0 <= i && c[n] !== d[i];) i--;
      for (; 1 <= n && 0 <= i; n--, i--) if (c[n] !== d[i]) {
        if (n !== 1 || i !== 1) do if (n--, i--, 0 > i || c[n] !== d[i]) {
          var f = `
` + c[n].replace(" at new ", " at ");
          return t.displayName && f.includes("<anonymous>") && (f = f.replace("<anonymous>", t.displayName)), f;
        } while (1 <= n && 0 <= i);
        break;
      }
    }
  } finally {
    qc = !1, Error.prepareStackTrace = a;
  }
  return (a = t ? t.displayName || t.name : "") ? Kn(a) : "";
}
function F0(t, e) {
  switch (t.tag) {
    case 26:
    case 27:
    case 5:
      return Kn(t.type);
    case 16:
      return Kn("Lazy");
    case 13:
      return t.child !== e && e !== null ? Kn("Suspense Fallback") : Kn("Suspense");
    case 19:
      return Kn("SuspenseList");
    case 0:
    case 15:
      return jc(t.type, !1);
    case 11:
      return jc(t.type.render, !1);
    case 1:
      return jc(t.type, !0);
    case 31:
      return Kn("Activity");
    default:
      return "";
  }
}
function mp(t) {
  try {
    var e = "",
      a = null;
    do e += F0(t, a), a = t, t = t.return; while (t);
    return e;
  } catch (n) {
    return `
Error generating stack: ` + n.message + `
` + n.stack;
  }
}
var Eu = Object.prototype.hasOwnProperty,
  vd = qn,
  Kc = mr,
  H0 = gr,
  q0 = hr,
  we = We,
  j0 = pr,
  Lh = ur,
  Fh = fr,
  Xr = Hn,
  K0 = dr,
  Hh = cr,
  Q0 = void 0,
  Y0 = void 0,
  Cs = null,
  Ce = null;
function cn(t) {
  if (typeof Q0 === "function" && Y0(t), Ce && typeof Ce.setStrictMode === "function") try {
    Ce.setStrictMode(Cs, t);
  } catch (e) {}
}
var Se = Math.clz32 ? Math.clz32 : I0,
  {
    log: V0,
    LN2: Z0
  } = Math;
function I0(t) {
  return t >>>= 0, t === 0 ? 32 : 31 - (V0(t) / Z0 | 0) | 0;
}
var yr = 256,
  br = 262144,
  Ar = 4194304;
function Qn(t) {
  var e = t & 42;
  if (e !== 0) return e;
  switch (t & -t) {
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
      return t & 261888;
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t & 3932160;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      return t & 62914560;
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
      return t;
  }
}
function Co(t, e, a) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = t.suspendedLanes,
    s = t.pingedLanes;
  t = t.warmLanes;
  var r = n & 134217727;
  return r !== 0 ? (n = r & ~l, n !== 0 ? i = Qn(n) : (s &= r, s !== 0 ? i = Qn(s) : a || (a = r & ~t, a !== 0 && (i = Qn(a))))) : (r = n & ~l, r !== 0 ? i = Qn(r) : s !== 0 ? i = Qn(s) : a || (a = n & ~t, a !== 0 && (i = Qn(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & l) === 0 && (l = i & -i, a = e & -e, l >= a || l === 32 && (a & 4194048) !== 0) ? e : i;
}
function Ss(t, e) {
  return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
}
function W0(t, e) {
  switch (t) {
    case 1:
    case 2:
    case 4:
    case 8:
    case 64:
      return e + 250;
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
      return e + 5000;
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
function qh() {
  var t = Ar;
  return Ar <<= 1, (Ar & 62914560) === 0 && (Ar = 4194304), t;
}
function Qc(t) {
  for (var e = [], a = 0; 31 > a; a++) e.push(t);
  return e;
}
function So(t, e) {
  t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
}
function X0(t, e, a, n, i, l) {
  var s = t.pendingLanes;
  t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
  var {
    entanglements: r,
    expirationTimes: c,
    hiddenUpdates: d
  } = t;
  for (a = s & ~a; 0 < a;) {
    var f = 31 - Se(a),
      h = 1 << f;
    r[f] = 0, c[f] = -1;
    var m = d[f];
    if (m !== null) for (d[f] = null, f = 0; f < m.length; f++) {
      var g = m[f];
      g !== null && (g.lane &= -536870913);
    }
    a &= ~h;
  }
  n !== 0 && jh(t, n, 0), l !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(s & ~e));
}
function jh(t, e, a) {
  t.pendingLanes |= e, t.suspendedLanes &= ~e;
  var n = 31 - Se(e);
  t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | a & 261930;
}
function Kh(t, e) {
  var a = t.entangledLanes |= e;
  for (t = t.entanglements; a;) {
    var n = 31 - Se(a),
      i = 1 << n;
    i & e | t[n] & e && (t[n] |= e), a &= ~i;
  }
}
function Qh(t, e) {
  var a = e & -e;
  return a = (a & 42) !== 0 ? 1 : Yh(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
}
function Yh(t) {
  switch (t) {
    case 2:
      t = 1;
      break;
    case 8:
      t = 4;
      break;
    case 32:
      t = 16;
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
      t = 128;
      break;
    case 268435456:
      t = 134217728;
      break;
    default:
      t = 0;
  }
  return t;
}
function yd(t) {
  return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
}
function Vh() {
  var t = tt.p;
  if (t !== 0) return t;
  return t = window.event, t === void 0 ? 32 : dy(t.type);
}
function pp(t, e) {
  var a = tt.p;
  try {
    return tt.p = t, e();
  } finally {
    tt.p = a;
  }
}
var En = Math.random().toString(36).slice(2),
  Vt = "__reactFiber$" + En,
  fe = "__reactProps$" + En,
  Es = "__reactContainer$" + En,
  Bu = "__reactEvents$" + En,
  $0 = "__reactListeners$" + En,
  J0 = "__reactHandles$" + En,
  hp = "__reactResources$" + En,
  Bs = "__reactMarker$" + En;
function bd(t) {
  delete t[Vt], delete t[fe], delete t[Bu], delete t[$0], delete t[J0];
}
function Ti(t) {
  var e = t[Vt];
  if (e) return e;
  for (var a = t.parentNode; a;) {
    if (e = a[Es] || a[Vt]) {
      if (a = e.alternate, e.child !== null || a !== null && a.child !== null) for (t = xh(t); t !== null;) {
        if (a = t[Vt]) return a;
        t = xh(t);
      }
      return e;
    }
    t = a, a = t.parentNode;
  }
  return null;
}
function sl(t) {
  if (t = t[Vt] || t[Es]) {
    var e = t.tag;
    if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t;
  }
  return null;
}
function jl(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
  throw Error(B(33));
}
function ji(t) {
  var e = t[hp];
  return e || (e = t[hp] = {
    hoistableStyles: new Map(),
    hoistableScripts: new Map()
  }), e;
}
function Ht(t) {
  t[Bs] = !0;
}
var Zh = new Set(),
  Ih = {};
function si(t, e) {
  Xi(t, e), Xi(t + "Capture", e);
}
function Xi(t, e) {
  Ih[t] = e;
  for (t = 0; t < e.length; t++) Zh.add(e[t]);
}
var P0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
  gp = {},
  vp = {};
function t9(t) {
  if (Eu.call(vp, t)) return !0;
  if (Eu.call(gp, t)) return !1;
  if (P0.test(t)) return vp[t] = !0;
  return gp[t] = !0, !1;
}
function Or(t, e, a) {
  if (t9(e)) if (a === null) t.removeAttribute(e);else {
    switch (typeof a) {
      case "undefined":
      case "function":
      case "symbol":
        t.removeAttribute(e);
        return;
      case "boolean":
        var n = e.toLowerCase().slice(0, 5);
        if (n !== "data-" && n !== "aria-") {
          t.removeAttribute(e);
          return;
        }
    }
    __tunnel.setAttr(t, e, "" + a);
  }
}
function xr(t, e, a) {
  if (a === null) t.removeAttribute(e);else {
    switch (typeof a) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        t.removeAttribute(e);
        return;
    }
    __tunnel.setAttr(t, e, "" + a);
  }
}
function Ca(t, e, a, n) {
  if (n === null) t.removeAttribute(a);else {
    switch (typeof n) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        t.removeAttribute(a);
        return;
    }
    __tunnel.setAttrNS(t, e, a, "" + n);
  }
}
function ze(t) {
  switch (typeof t) {
    case "bigint":
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return t;
    case "object":
      return t;
    default:
      return "";
  }
}
function Wh(t) {
  var e = t.type;
  return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function e9(t, e, a) {
  var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
  if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get === "function" && typeof n.set === "function") {
    var {
      get: i,
      set: l
    } = n;
    return Object.defineProperty(t, e, {
      configurable: !0,
      get: function () {
        return i.call(this);
      },
      set: function (s) {
        a = "" + s, l.call(this, s);
      }
    }), Object.defineProperty(t, e, {
      enumerable: n.enumerable
    }), {
      getValue: function () {
        return a;
      },
      setValue: function (s) {
        a = "" + s;
      },
      stopTracking: function () {
        t._valueTracker = null, delete t[e];
      }
    };
  }
}
function _u(t) {
  if (!t._valueTracker) {
    var e = Wh(t) ? "checked" : "value";
    t._valueTracker = e9(t, e, "" + t[e]);
  }
}
function Xh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var a = e.getValue(),
    n = "";
  return t && (n = Wh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== a ? (e.setValue(t), !0) : !1;
}
function $r(t) {
  if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
  try {
    return t.activeElement || t.body;
  } catch (e) {
    return t.body;
  }
}
var a9 = /[\n"\\]/g;
function Ue(t) {
  return t.replace(a9, function (e) {
    return "\\" + e.charCodeAt(0).toString(16) + " ";
  });
}
function Du(t, e, a, n, i, l, s, r) {
  if (t.name = "", s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" ? t.type = s : t.removeAttribute("type"), e != null) {
    if (s === "number") {
      if (e === 0 && t.value === "" || t.value != e) t.value = "" + ze(e);
    } else t.value !== "" + ze(e) && (t.value = "" + ze(e));
  } else s !== "submit" && s !== "reset" || t.removeAttribute("value");
  e != null ? Nu(t, s, ze(e)) : a != null ? Nu(t, s, ze(a)) : n != null && t.removeAttribute("value"), i == null && l != null && (t.defaultChecked = !!l), i != null && (t.checked = i && typeof i !== "function" && typeof i !== "symbol"), r != null && typeof r !== "function" && typeof r !== "symbol" && typeof r !== "boolean" ? t.name = "" + ze(r) : t.removeAttribute("name");
}
function $h(t, e, a, n, i, l, s, r) {
  if (l != null && typeof l !== "function" && typeof l !== "symbol" && typeof l !== "boolean" && (t.type = l), e != null || a != null) {
    if (!(l !== "submit" && l !== "reset" || e !== void 0 && e !== null)) {
      _u(t);
      return;
    }
    a = a != null ? "" + ze(a) : "", e = e != null ? "" + ze(e) : a, r || e === t.value || (t.value = e), t.defaultValue = e;
  }
  n = n != null ? n : i, n = typeof n !== "function" && typeof n !== "symbol" && !!n, t.checked = r ? t.checked : !!n, t.defaultChecked = !!n, s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" && (t.name = s), _u(t);
}
function Nu(t, e, a) {
  e === "number" && $r(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
}
function Ki(t, e, a, n) {
  if (t = t.options, e) {
    e = {};
    for (var i = 0; i < a.length; i++) e["$" + a[i]] = !0;
    for (a = 0; a < t.length; a++) i = e.hasOwnProperty("$" + t[a].value), t[a].selected !== i && (t[a].selected = i), i && n && (t[a].defaultSelected = !0);
  } else {
    a = "" + ze(a), e = null;
    for (i = 0; i < t.length; i++) {
      if (t[i].value === a) {
        t[i].selected = !0, n && (t[i].defaultSelected = !0);
        return;
      }
      e !== null || t[i].disabled || (e = t[i]);
    }
    e !== null && (e.selected = !0);
  }
}
function Jh(t, e, a) {
  if (e != null && (e = "" + ze(e), e !== t.value && (t.value = e), a == null)) {
    t.defaultValue !== e && (t.defaultValue = e);
    return;
  }
  t.defaultValue = a != null ? "" + ze(a) : "";
}
function Ph(t, e, a, n) {
  if (e == null) {
    if (n != null) {
      if (a != null) throw Error(B(92));
      if (ql(n)) {
        if (1 < n.length) throw Error(B(93));
        n = n[0];
      }
      a = n;
    }
    a == null && (a = ""), e = a;
  }
  a = ze(e), t.defaultValue = a, n = t.textContent, n === a && n !== "" && n !== null && (t.value = n), _u(t);
}
function $i(t, e) {
  if (e) {
    var a = t.firstChild;
    if (a && a === t.lastChild && a.nodeType === 3) {
      a.nodeValue = e;
      return;
    }
  }
  t.textContent = e;
}
var n9 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
function yp(t, e, a) {
  var n = e.indexOf("--") === 0;
  a == null || typeof a === "boolean" || a === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, a) : typeof a !== "number" || a === 0 || n9.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
}
function tg(t, e, a) {
  if (e != null && typeof e !== "object") throw Error(B(62));
  if (t = __tunnel.getStyle(t), a != null) {
    for (var n in a) !a.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "");
    for (var i in e) n = e[i], e.hasOwnProperty(i) && a[i] !== n && yp(t, i, n);
  } else for (var l in e) e.hasOwnProperty(l) && yp(t, l, e[l]);
}
function Ad(t) {
  if (t.indexOf("-") === -1) return !1;
  switch (t) {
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
var i9 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
  l9 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function Tr(t) {
  return l9.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
}
function Oa() {}
var ku = null;
function xd(t) {
  return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
}
var Mi = null,
  Qi = null;
function bp(t) {
  var e = sl(t);
  if (e && (t = e.stateNode)) {
    var a = t[fe] || null;
    t: switch (t = e.stateNode, e.type) {
      case "input":
        if (Du(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), e = a.name, a.type === "radio" && e != null) {
          for (a = t; a.parentNode;) a = a.parentNode;
          a = a.querySelectorAll('input[name="' + Ue("" + e) + '"][type="radio"]');
          for (e = 0; e < a.length; e++) {
            var n = a[e];
            if (n !== t && n.form === t.form) {
              var i = n[fe] || null;
              if (!i) throw Error(B(90));
              Du(n, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
            }
          }
          for (e = 0; e < a.length; e++) n = a[e], n.form === t.form && Xh(n);
        }
        break t;
      case "textarea":
        Jh(t, a.value, a.defaultValue);
        break t;
      case "select":
        e = a.value, e != null && Ki(t, !!a.multiple, e, !1);
    }
  }
}
var Yc = !1;
function eg(t, e, a) {
  if (Yc) return t(e, a);
  Yc = !0;
  try {
    var n = t(e);
    return n;
  } finally {
    if (Yc = !1, Mi !== null || Qi !== null) {
      if (Ro(), Mi && (e = Mi, t = Qi, Qi = Mi = null, bp(e), t)) for (e = 0; e < t.length; e++) bp(t[e]);
    }
  }
}
function cs(t, e) {
  var a = t.stateNode;
  if (a === null) return null;
  var n = a[fe] || null;
  if (n === null) return null;
  a = n[e];
  t: switch (e) {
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
      (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
      break t;
    default:
      t = !1;
  }
  if (t) return null;
  if (a && typeof a !== "function") throw Error(B(231, e, typeof a));
  return a;
}
var Ra = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
  Ou = !1;
if (Ra) try {
  Yn = {}, Object.defineProperty(Yn, "passive", {
    get: function () {
      Ou = !0;
    }
  }), window.addEventListener("test", Yn, Yn), window.removeEventListener("test", Yn, Yn);
} catch (t) {
  Ou = !1;
}
var Yn,
  un = null,
  wd = null,
  Mr = null;
function ag() {
  if (Mr) return Mr;
  var t,
    e = wd,
    a = e.length,
    n,
    i = "value" in un ? un.value : un.textContent,
    l = i.length;
  for (t = 0; t < a && e[t] === i[t]; t++);
  var s = a - t;
  for (n = 1; n <= s && e[a - n] === i[l - n]; n++);
  return Mr = i.slice(t, 1 < n ? 1 - n : void 0);
}
function zr(t) {
  var e = t.keyCode;
  return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
}
function wr() {
  return !0;
}
function Ap() {
  return !1;
}
function me(t) {
  function e(a, n, i, l, s) {
    this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = l, this.target = s, this.currentTarget = null;
    for (var r in t) t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(l) : l[r]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? wr : Ap, this.isPropagationStopped = Ap, this;
  }
  return ht(e.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue !== "unknown" && (a.returnValue = !1), this.isDefaultPrevented = wr);
    },
    stopPropagation: function () {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = wr);
    },
    persist: function () {},
    isPersistent: wr
  }), e;
}
var ri = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  },
  Eo = me(ri),
  _s = ht({}, ri, {
    view: 0,
    detail: 0
  }),
  s9 = me(_s),
  Vc,
  Zc,
  Gl,
  Bo = ht({}, _s, {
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
    getModifierState: Cd,
    button: 0,
    buttons: 0,
    relatedTarget: function (t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function (t) {
      if ("movementX" in t) return t.movementX;
      return t !== Gl && (Gl && t.type === "mousemove" ? (Vc = t.screenX - Gl.screenX, Zc = t.screenY - Gl.screenY) : Zc = Vc = 0, Gl = t), Vc;
    },
    movementY: function (t) {
      return "movementY" in t ? t.movementY : Zc;
    }
  }),
  xp = me(Bo),
  r9 = ht({}, Bo, {
    dataTransfer: 0
  }),
  o9 = me(r9),
  c9 = ht({}, _s, {
    relatedTarget: 0
  }),
  Ic = me(c9),
  u9 = ht({}, ri, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  d9 = me(u9),
  f9 = ht({}, ri, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }),
  m9 = me(f9),
  p9 = ht({}, ri, {
    data: 0
  }),
  wp = me(p9),
  h9 = {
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
  },
  g9 = {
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
  },
  v9 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function y9(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = v9[t]) ? !!e[t] : !1;
}
function Cd() {
  return y9;
}
var b9 = ht({}, _s, {
    key: function (t) {
      if (t.key) {
        var e = h9[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = zr(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? g9[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Cd,
    charCode: function (t) {
      return t.type === "keypress" ? zr(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress" ? zr(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }),
  A9 = me(b9),
  x9 = ht({}, Bo, {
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
  }),
  Cp = me(x9),
  w9 = ht({}, _s, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Cd
  }),
  C9 = me(w9),
  S9 = ht({}, ri, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  E9 = me(S9),
  B9 = ht({}, Bo, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  _9 = me(B9),
  D9 = ht({}, ri, {
    newState: 0,
    oldState: 0
  }),
  N9 = me(D9),
  k9 = [9, 13, 27, 32],
  Sd = Ra && "CompositionEvent" in window,
  Wl = null;
Ra && "documentMode" in document && (Wl = document.documentMode);
var O9 = Ra && "TextEvent" in window && !Wl,
  ng = Ra && (!Sd || Wl && 8 < Wl && 11 >= Wl),
  Sp = String.fromCharCode(32),
  Ep = !1;
function ig(t, e) {
  switch (t) {
    case "keyup":
      return k9.indexOf(e.keyCode) !== -1;
    case "keydown":
      return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function lg(t) {
  return t = t.detail, typeof t === "object" && "data" in t ? t.data : null;
}
var zi = !1;
function T9(t, e) {
  switch (t) {
    case "compositionend":
      return lg(e);
    case "keypress":
      if (e.which !== 32) return null;
      return Ep = !0, Sp;
    case "textInput":
      return t = e.data, t === Sp && Ep ? null : t;
    default:
      return null;
  }
}
function M9(t, e) {
  if (zi) return t === "compositionend" || !Sd && ig(t, e) ? (t = ag(), Mr = wd = un = null, zi = !1, t) : null;
  switch (t) {
    case "paste":
      return null;
    case "keypress":
      if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
        if (e.char && 1 < e.char.length) return e.char;
        if (e.which) return String.fromCharCode(e.which);
      }
      return null;
    case "compositionend":
      return ng && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var z9 = {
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
function Bp(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e === "input" ? !!z9[t.type] : e === "textarea" ? !0 : !1;
}
function sg(t, e, a, n) {
  Mi ? Qi ? Qi.push(n) : Qi = [n] : Mi = n, e = go(e, "onChange"), 0 < e.length && (a = new Eo("onChange", "change", null, a, n), t.push({
    event: a,
    listeners: e
  }));
}
var Xl = null,
  us = null;
function G9(t) {
  Jv(t, 0);
}
function _o(t) {
  var e = jl(t);
  if (Xh(e)) return t;
}
function _p(t, e) {
  if (t === "change") return e;
}
var rg = !1;
if (Ra) {
  if (Ra) {
    if (Ql = "oninput" in document, !Ql) Gr = document.createElement("div"), __tunnel.setAttr(Gr, "oninput", "return;"), Ql = typeof Gr.oninput === "function";
    Kl = Ql;
  } else Kl = !1;
  rg = Kl && (!document.documentMode || 9 < document.documentMode);
}
var Kl, Ql, Gr;
function Dp() {
  Xl && (Xl.detachEvent("onpropertychange", og), us = Xl = null);
}
function og(t) {
  if (t.propertyName === "value" && _o(us)) {
    var e = [];
    sg(e, us, t, xd(t)), eg(G9, e);
  }
}
function R9(t, e, a) {
  t === "focusin" ? (Dp(), Xl = e, us = a, Xl.attachEvent("onpropertychange", og)) : t === "focusout" && Dp();
}
function U9(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown") return _o(us);
}
function L9(t, e) {
  if (t === "click") return _o(e);
}
function F9(t, e) {
  if (t === "input" || t === "change") return _o(e);
}
function H9(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
var Ee = typeof Object.is === "function" ? Object.is : H9;
function ds(t, e) {
  if (Ee(t, e)) return !0;
  if (typeof t !== "object" || t === null || typeof e !== "object" || e === null) return !1;
  var a = Object.keys(t),
    n = Object.keys(e);
  if (a.length !== n.length) return !1;
  for (n = 0; n < a.length; n++) {
    var i = a[n];
    if (!Eu.call(e, i) || !Ee(t[i], e[i])) return !1;
  }
  return !0;
}
function Np(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function kp(t, e) {
  var a = Np(t);
  t = 0;
  for (var n; a;) {
    if (a.nodeType === 3) {
      if (n = t + a.textContent.length, t <= e && n >= e) return {
        node: a,
        offset: e - t
      };
      t = n;
    }
    t: {
      for (; a;) {
        if (a.nextSibling) {
          a = a.nextSibling;
          break t;
        }
        a = a.parentNode;
      }
      a = void 0;
    }
    a = Np(a);
  }
}
function cg(t, e) {
  return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? cg(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
}
function ug(t) {
  t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
  for (var e = $r(t.document); e instanceof t.HTMLIFrameElement;) {
    try {
      var a = typeof e.contentWindow.location.href === "string";
    } catch (n) {
      a = !1;
    }
    if (a) t = e.contentWindow;else break;
    e = $r(t.document);
  }
  return e;
}
function Ed(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
}
var q9 = Ra && "documentMode" in document && 11 >= document.documentMode,
  Gi = null,
  Tu = null,
  $l = null,
  Mu = !1;
function Op(t, e, a) {
  var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
  Mu || Gi == null || Gi !== $r(n) || (n = Gi, "selectionStart" in n && Ed(n) ? n = {
    start: n.selectionStart,
    end: n.selectionEnd
  } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
    anchorNode: n.anchorNode,
    anchorOffset: n.anchorOffset,
    focusNode: n.focusNode,
    focusOffset: n.focusOffset
  }), $l && ds($l, n) || ($l = n, n = go(Tu, "onSelect"), 0 < n.length && (e = new Eo("onSelect", "select", null, e, a), t.push({
    event: e,
    listeners: n
  }), e.target = Gi)));
}
function jn(t, e) {
  var a = {};
  return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
}
var Ri = {
    animationend: jn("Animation", "AnimationEnd"),
    animationiteration: jn("Animation", "AnimationIteration"),
    animationstart: jn("Animation", "AnimationStart"),
    transitionrun: jn("Transition", "TransitionRun"),
    transitionstart: jn("Transition", "TransitionStart"),
    transitioncancel: jn("Transition", "TransitionCancel"),
    transitionend: jn("Transition", "TransitionEnd")
  },
  Wc = {},
  dg = {};
Ra && (dg = __tunnel.getStyle(document.createElement("div")), "AnimationEvent" in window || (delete Ri.animationend.animation, delete Ri.animationiteration.animation, delete Ri.animationstart.animation), "TransitionEvent" in window || delete Ri.transitionend.transition);
function oi(t) {
  if (Wc[t]) return Wc[t];
  if (!Ri[t]) return t;
  var e = Ri[t],
    a;
  for (a in e) if (e.hasOwnProperty(a) && a in dg) return Wc[t] = e[a];
  return t;
}
var fg = oi("animationend"),
  mg = oi("animationiteration"),
  pg = oi("animationstart"),
  j9 = oi("transitionrun"),
  K9 = oi("transitionstart"),
  Q9 = oi("transitioncancel"),
  hg = oi("transitionend"),
  gg = new Map(),
  zu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
zu.push("scrollEnd");
function Je(t, e) {
  gg.set(t, e), si(e, [t]);
}
var Jr = typeof reportError === "function" ? reportError : function (t) {
    if (typeof window === "object" && typeof window.ErrorEvent === "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t === "object" && t !== null && typeof t.message === "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process === "object" && typeof process.emit === "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  },
  Me = [],
  Ui = 0,
  Bd = 0;
function Do() {
  for (var t = Ui, e = Bd = Ui = 0; e < t;) {
    var a = Me[e];
    Me[e++] = null;
    var n = Me[e];
    Me[e++] = null;
    var i = Me[e];
    Me[e++] = null;
    var l = Me[e];
    if (Me[e++] = null, n !== null && i !== null) {
      var s = n.pending;
      s === null ? i.next = i : (i.next = s.next, s.next = i), n.pending = i;
    }
    l !== 0 && vg(a, i, l);
  }
}
function No(t, e, a, n) {
  Me[Ui++] = t, Me[Ui++] = e, Me[Ui++] = a, Me[Ui++] = n, Bd |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
}
function _d(t, e, a, n) {
  return No(t, e, a, n), Pr(t);
}
function ci(t, e) {
  return No(t, null, null, e), Pr(t);
}
function vg(t, e, a) {
  t.lanes |= a;
  var n = t.alternate;
  n !== null && (n.lanes |= a);
  for (var i = !1, l = t.return; l !== null;) l.childLanes |= a, n = l.alternate, n !== null && (n.childLanes |= a), l.tag === 22 && (t = l.stateNode, t === null || t._visibility & 1 || (i = !0)), t = l, l = l.return;
  return t.tag === 3 ? (l = t.stateNode, i && e !== null && (i = 31 - Se(a), t = l.hiddenUpdates, n = t[i], n === null ? t[i] = [e] : n.push(e), e.lane = a | 536870912), l) : null;
}
function Pr(t) {
  if (50 < ss) throw ss = 0, ed = null, Error(B(185));
  for (var e = t.return; e !== null;) t = e, e = t.return;
  return t.tag === 3 ? t.stateNode : null;
}
var Li = {};
function Y9(t, e, a, n) {
  this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ae(t, e, a, n) {
  return new Y9(t, e, a, n);
}
function Dd(t) {
  return t = t.prototype, !(!t || !t.isReactComponent);
}
function Ma(t, e) {
  var a = t.alternate;
  return a === null ? (a = Ae(t.tag, e, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
}
function yg(t, e) {
  t.flags &= 65011714;
  var a = t.alternate;
  return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }), t;
}
function Rr(t, e, a, n, i, l) {
  var s = 0;
  if (n = t, typeof t === "function") Dd(t) && (s = 1);else if (typeof t === "string") s = $A(t, a, ma.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;else t: switch (t) {
    case xu:
      return t = Ae(31, a, e, i), t.elementType = xu, t.lanes = l, t;
    case ki:
      return Wn(a.children, i, l, e);
    case Rh:
      s = 8, i |= 24;
      break;
    case yu:
      return t = Ae(12, a, e, i | 2), t.elementType = yu, t.lanes = l, t;
    case bu:
      return t = Ae(13, a, e, i), t.elementType = bu, t.lanes = l, t;
    case Au:
      return t = Ae(19, a, e, i), t.elementType = Au, t.lanes = l, t;
    default:
      if (typeof t === "object" && t !== null) switch (t.$$typeof) {
        case ka:
          s = 10;
          break t;
        case Uh:
          s = 9;
          break t;
        case hd:
          s = 11;
          break t;
        case gd:
          s = 14;
          break t;
        case an:
          s = 16, n = null;
          break t;
      }
      s = 29, a = Error(B(130, t === null ? "null" : typeof t, "")), n = null;
  }
  return e = Ae(s, a, e, i), e.elementType = t, e.type = n, e.lanes = l, e;
}
function Wn(t, e, a, n) {
  return t = Ae(7, t, n, e), t.lanes = a, t;
}
function Xc(t, e, a) {
  return t = Ae(6, t, null, e), t.lanes = a, t;
}
function bg(t) {
  var e = Ae(18, null, null, 0);
  return e.stateNode = t, e;
}
function $c(t, e, a) {
  return e = Ae(4, t.children !== null ? t.children : [], t.key, e), e.lanes = a, e.stateNode = {
    containerInfo: t.containerInfo,
    pendingChildren: null,
    implementation: t.implementation
  }, e;
}
var Tp = new WeakMap();
function Le(t, e) {
  if (typeof t === "object" && t !== null) {
    var a = Tp.get(t);
    if (a !== void 0) return a;
    return e = {
      value: t,
      source: e,
      stack: mp(e)
    }, Tp.set(t, e), e;
  }
  return {
    value: t,
    source: e,
    stack: mp(e)
  };
}
var Fi = [],
  Hi = 0,
  to = null,
  fs = 0,
  Ge = [],
  Re = 0,
  xn = null,
  ua = 1,
  da = "";
function Da(t, e) {
  Fi[Hi++] = fs, Fi[Hi++] = to, to = t, fs = e;
}
function Ag(t, e, a) {
  Ge[Re++] = ua, Ge[Re++] = da, Ge[Re++] = xn, xn = t;
  var n = ua;
  t = da;
  var i = 32 - Se(n) - 1;
  n &= ~(1 << i), a += 1;
  var l = 32 - Se(e) + i;
  if (30 < l) {
    var s = i - i % 5;
    l = (n & (1 << s) - 1).toString(32), n >>= s, i -= s, ua = 1 << 32 - Se(e) + i | a << i | n, da = l + t;
  } else ua = 1 << l | a << i | n, da = t;
}
function Nd(t) {
  t.return !== null && (Da(t, 1), Ag(t, 1, 0));
}
function kd(t) {
  for (; t === to;) to = Fi[--Hi], Fi[Hi] = null, fs = Fi[--Hi], Fi[Hi] = null;
  for (; t === xn;) xn = Ge[--Re], Ge[Re] = null, da = Ge[--Re], Ge[Re] = null, ua = Ge[--Re], Ge[Re] = null;
}
function xg(t, e) {
  Ge[Re++] = ua, Ge[Re++] = da, Ge[Re++] = xn, ua = e.id, da = e.overflow, xn = t;
}
var Zt = null,
  pt = null,
  I = !1,
  hn = null,
  Fe = !1,
  Gu = Error(B(519));
function wn(t) {
  var e = Error(B(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
  throw ms(Le(e, t)), Gu;
}
function Mp(t) {
  var {
    stateNode: e,
    type: a,
    memoizedProps: n
  } = t;
  switch (e[Vt] = t, e[fe] = n, a) {
    case "dialog":
      Y("cancel", e), Y("close", e);
      break;
    case "iframe":
    case "object":
    case "embed":
      Y("load", e);
      break;
    case "video":
    case "audio":
      for (a = 0; a < vs.length; a++) Y(vs[a], e);
      break;
    case "source":
      Y("error", e);
      break;
    case "img":
    case "image":
    case "link":
      Y("error", e), Y("load", e);
      break;
    case "details":
      Y("toggle", e);
      break;
    case "input":
      Y("invalid", e), $h(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
      break;
    case "select":
      Y("invalid", e);
      break;
    case "textarea":
      Y("invalid", e), Ph(e, n.value, n.defaultValue, n.children);
  }
  a = n.children, typeof a !== "string" && typeof a !== "number" && typeof a !== "bigint" || e.textContent === "" + a || n.suppressHydrationWarning === !0 || ey(e.textContent, a) ? (n.popover != null && (Y("beforetoggle", e), Y("toggle", e)), n.onScroll != null && Y("scroll", e), n.onScrollEnd != null && Y("scrollend", e), n.onClick != null && (e.onclick = Oa), e = !0) : e = !1, e || wn(t, !0);
}
function zp(t) {
  for (Zt = t.return; Zt;) switch (Zt.tag) {
    case 5:
    case 31:
    case 13:
      Fe = !1;
      return;
    case 27:
    case 3:
      Fe = !0;
      return;
    default:
      Zt = Zt.return;
  }
}
function Ei(t) {
  if (t !== Zt) return !1;
  if (!I) return zp(t), I = !0, !1;
  var e = t.tag,
    a;
  if (a = e !== 3 && e !== 27) {
    if (a = e === 5) a = t.type, a = !(a !== "form" && a !== "button") || od(t.type, t.memoizedProps);
    a = !a;
  }
  if (a && pt && wn(t), zp(t), e === 13) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    pt = Ah(t);
  } else if (e === 31) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    pt = Ah(t);
  } else e === 27 ? (e = pt, Bn(t.type) ? (t = fd, fd = null, pt = t) : pt = e) : pt = Zt ? je(t.stateNode.nextSibling) : null;
  return !0;
}
function ei() {
  pt = Zt = null, I = !1;
}
function Jc() {
  var t = hn;
  return t !== null && (ue === null ? ue = t : ue.push.apply(ue, t), hn = null), t;
}
function ms(t) {
  hn === null ? hn = [t] : hn.push(t);
}
var Ru = pa(null),
  ui = null,
  Ta = null;
function ln(t, e, a) {
  ct(Ru, e._currentValue), e._currentValue = a;
}
function za(t) {
  t._currentValue = Ru.current, qt(Ru);
}
function Uu(t, e, a) {
  for (; t !== null;) {
    var n = t.alternate;
    if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === a) break;
    t = t.return;
  }
}
function Lu(t, e, a, n) {
  var i = t.child;
  i !== null && (i.return = t);
  for (; i !== null;) {
    var l = i.dependencies;
    if (l !== null) {
      var s = i.child;
      l = l.firstContext;
      t: for (; l !== null;) {
        var r = l;
        l = i;
        for (var c = 0; c < e.length; c++) if (r.context === e[c]) {
          l.lanes |= a, r = l.alternate, r !== null && (r.lanes |= a), Uu(l.return, a, t), n || (s = null);
          break t;
        }
        l = r.next;
      }
    } else if (i.tag === 18) {
      if (s = i.return, s === null) throw Error(B(341));
      s.lanes |= a, l = s.alternate, l !== null && (l.lanes |= a), Uu(s, a, t), s = null;
    } else s = i.child;
    if (s !== null) s.return = i;else for (s = i; s !== null;) {
      if (s === t) {
        s = null;
        break;
      }
      if (i = s.sibling, i !== null) {
        i.return = s.return, s = i;
        break;
      }
      s = s.return;
    }
    i = s;
  }
}
function rl(t, e, a, n) {
  t = null;
  for (var i = e, l = !1; i !== null;) {
    if (!l) {
      if ((i.flags & 524288) !== 0) l = !0;else if ((i.flags & 262144) !== 0) break;
    }
    if (i.tag === 10) {
      var s = i.alternate;
      if (s === null) throw Error(B(387));
      if (s = s.memoizedProps, s !== null) {
        var r = i.type;
        Ee(i.pendingProps.value, s.value) || (t !== null ? t.push(r) : t = [r]);
      }
    } else if (i === Zr.current) {
      if (s = i.alternate, s === null) throw Error(B(387));
      s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(bs) : t = [bs]);
    }
    i = i.return;
  }
  t !== null && Lu(e, t, a, n), e.flags |= 262144;
}
function eo(t) {
  for (t = t.firstContext; t !== null;) {
    if (!Ee(t.context._currentValue, t.memoizedValue)) return !0;
    t = t.next;
  }
  return !1;
}
function ai(t) {
  ui = t, Ta = null, t = t.dependencies, t !== null && (t.firstContext = null);
}
function It(t) {
  return wg(ui, t);
}
function Cr(t, e) {
  return ui === null && ai(t), wg(t, e);
}
function wg(t, e) {
  var a = e._currentValue;
  if (e = {
    context: e,
    memoizedValue: a,
    next: null
  }, Ta === null) {
    if (t === null) throw Error(B(308));
    Ta = e, t.dependencies = {
      lanes: 0,
      firstContext: e
    }, t.flags |= 524288;
  } else Ta = Ta.next = e;
  return a;
}
var V9 = typeof AbortController < "u" ? AbortController : function () {
    var t = [],
      e = this.signal = {
        aborted: !1,
        addEventListener: function (a, n) {
          t.push(n);
        }
      };
    this.abort = function () {
      e.aborted = !0, t.forEach(function (a) {
        return a();
      });
    };
  },
  Z9 = qn,
  I9 = Hn,
  Mt = {
    $$typeof: ka,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
function Od() {
  return {
    controller: new V9(),
    data: new Map(),
    refCount: 0
  };
}
function Ds(t) {
  t.refCount--, t.refCount === 0 && Z9(I9, function () {
    t.controller.abort();
  });
}
var Jl = null,
  Fu = 0,
  Ji = 0,
  Yi = null;
function W9(t, e) {
  if (Jl === null) {
    var a = Jl = [];
    Fu = 0, Ji = af(), Yi = {
      status: "pending",
      value: void 0,
      then: function (n) {
        a.push(n);
      }
    };
  }
  return Fu++, e.then(Gp, Gp), e;
}
function Gp() {
  if (--Fu === 0 && Jl !== null) {
    Yi !== null && (Yi.status = "fulfilled");
    var t = Jl;
    Jl = null, Ji = 0, Yi = null;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
}
function X9(t, e) {
  var a = [],
    n = {
      status: "pending",
      value: null,
      reason: null,
      then: function (i) {
        a.push(i);
      }
    };
  return t.then(function () {
    n.status = "fulfilled", n.value = e;
    for (var i = 0; i < a.length; i++) (0, a[i])(e);
  }, function (i) {
    n.status = "rejected", n.reason = i;
    for (i = 0; i < a.length; i++) (0, a[i])(void 0);
  }), n;
}
var Rp = F.S;
F.S = function (t, e) {
  Mv = we(), typeof e === "object" && e !== null && typeof e.then === "function" && W9(t, e), Rp !== null && Rp(t, e);
};
var Xn = pa(null);
function Td() {
  var t = Xn.current;
  return t !== null ? t : rt.pooledCache;
}
function Ur(t, e) {
  e === null ? ct(Xn, Xn.current) : ct(Xn, e.pool);
}
function Cg() {
  var t = Td();
  return t === null ? null : {
    parent: Mt._currentValue,
    pool: t
  };
}
var ol = Error(B(460)),
  Md = Error(B(474)),
  ko = Error(B(542)),
  ao = {
    then: function () {}
  };
function Up(t) {
  return t = t.status, t === "fulfilled" || t === "rejected";
}
function Sg(t, e, a) {
  switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Oa, Oa), e = a), e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw t = e.reason, Fp(t), t;
    default:
      if (typeof e.status === "string") e.then(Oa, Oa);else {
        if (t = rt, t !== null && 100 < t.shellSuspendCounter) throw Error(B(482));
        t = e, t.status = "pending", t.then(function (n) {
          if (e.status === "pending") {
            var i = e;
            i.status = "fulfilled", i.value = n;
          }
        }, function (n) {
          if (e.status === "pending") {
            var i = e;
            i.status = "rejected", i.reason = n;
          }
        });
      }
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw t = e.reason, Fp(t), t;
      }
      throw $n = e, ol;
  }
}
function Vn(t) {
  try {
    var e = t._init;
    return e(t._payload);
  } catch (a) {
    if (a !== null && typeof a === "object" && typeof a.then === "function") throw $n = a, ol;
    throw a;
  }
}
var $n = null;
function Lp() {
  if ($n === null) throw Error(B(459));
  var t = $n;
  return $n = null, t;
}
function Fp(t) {
  if (t === ol || t === ko) throw Error(B(483));
}
var Vi = null,
  ps = 0;
function Sr(t) {
  var e = ps;
  return ps += 1, Vi === null && (Vi = []), Sg(Vi, t, e);
}
function Rl(t, e) {
  e = e.props.ref, t.ref = e !== void 0 ? e : null;
}
function Er(t, e) {
  if (e.$$typeof === R0) throw Error(B(525));
  throw t = Object.prototype.toString.call(e), Error(B(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t));
}
function Eg(t) {
  function e(u, p) {
    if (t) {
      var y = u.deletions;
      y === null ? (u.deletions = [p], u.flags |= 16) : y.push(p);
    }
  }
  function a(u, p) {
    if (!t) return null;
    for (; p !== null;) e(u, p), p = p.sibling;
    return null;
  }
  function n(u) {
    for (var p = new Map(); u !== null;) u.key !== null ? p.set(u.key, u) : p.set(u.index, u), u = u.sibling;
    return p;
  }
  function i(u, p) {
    return u = Ma(u, p), u.index = 0, u.sibling = null, u;
  }
  function l(u, p, y) {
    if (u.index = y, !t) return u.flags |= 1048576, p;
    if (y = u.alternate, y !== null) return y = y.index, y < p ? (u.flags |= 67108866, p) : y;
    return u.flags |= 67108866, p;
  }
  function s(u) {
    return t && u.alternate === null && (u.flags |= 67108866), u;
  }
  function r(u, p, y, x) {
    if (p === null || p.tag !== 6) return p = Xc(y, u.mode, x), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function c(u, p, y, x) {
    var E = y.type;
    if (E === ki) return f(u, p, y.props.children, x, y.key);
    if (p !== null && (p.elementType === E || typeof E === "object" && E !== null && E.$$typeof === an && Vn(E) === p.type)) return p = i(p, y.props), Rl(p, y), p.return = u, p;
    return p = Rr(y.type, y.key, y.props, null, u.mode, x), Rl(p, y), p.return = u, p;
  }
  function d(u, p, y, x) {
    if (p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation) return p = $c(y, u.mode, x), p.return = u, p;
    return p = i(p, y.children || []), p.return = u, p;
  }
  function f(u, p, y, x, E) {
    if (p === null || p.tag !== 7) return p = Wn(y, u.mode, x, E), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function h(u, p, y) {
    if (typeof p === "string" && p !== "" || typeof p === "number" || typeof p === "bigint") return p = Xc("" + p, u.mode, y), p.return = u, p;
    if (typeof p === "object" && p !== null) {
      switch (p.$$typeof) {
        case vr:
          return y = Rr(p.type, p.key, p.props, null, u.mode, y), Rl(y, p), y.return = u, y;
        case Hl:
          return p = $c(p, u.mode, y), p.return = u, p;
        case an:
          return p = Vn(p), h(u, p, y);
      }
      if (ql(p) || zl(p)) return p = Wn(p, u.mode, y, null), p.return = u, p;
      if (typeof p.then === "function") return h(u, Sr(p), y);
      if (p.$$typeof === ka) return h(u, Cr(u, p), y);
      Er(u, p);
    }
    return null;
  }
  function m(u, p, y, x) {
    var E = p !== null ? p.key : null;
    if (typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint") return E !== null ? null : r(u, p, "" + y, x);
    if (typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case vr:
          return y.key === E ? c(u, p, y, x) : null;
        case Hl:
          return y.key === E ? d(u, p, y, x) : null;
        case an:
          return y = Vn(y), m(u, p, y, x);
      }
      if (ql(y) || zl(y)) return E !== null ? null : f(u, p, y, x, null);
      if (typeof y.then === "function") return m(u, p, Sr(y), x);
      if (y.$$typeof === ka) return m(u, p, Cr(u, y), x);
      Er(u, y);
    }
    return null;
  }
  function g(u, p, y, x, E) {
    if (typeof x === "string" && x !== "" || typeof x === "number" || typeof x === "bigint") return u = u.get(y) || null, r(p, u, "" + x, E);
    if (typeof x === "object" && x !== null) {
      switch (x.$$typeof) {
        case vr:
          return u = u.get(x.key === null ? y : x.key) || null, c(p, u, x, E);
        case Hl:
          return u = u.get(x.key === null ? y : x.key) || null, d(p, u, x, E);
        case an:
          return x = Vn(x), g(u, p, y, x, E);
      }
      if (ql(x) || zl(x)) return u = u.get(y) || null, f(p, u, x, E, null);
      if (typeof x.then === "function") return g(u, p, y, Sr(x), E);
      if (x.$$typeof === ka) return g(u, p, y, Cr(p, x), E);
      Er(p, x);
    }
    return null;
  }
  function A(u, p, y, x) {
    for (var E = null, S = null, C = p, k = p = 0, z = null; C !== null && k < y.length; k++) {
      C.index > k ? (z = C, C = null) : z = C.sibling;
      var M = m(u, C, y[k], x);
      if (M === null) {
        C === null && (C = z);
        break;
      }
      t && C && M.alternate === null && e(u, C), p = l(M, p, k), S === null ? E = M : S.sibling = M, S = M, C = z;
    }
    if (k === y.length) return a(u, C), I && Da(u, k), E;
    if (C === null) {
      for (; k < y.length; k++) C = h(u, y[k], x), C !== null && (p = l(C, p, k), S === null ? E = C : S.sibling = C, S = C);
      return I && Da(u, k), E;
    }
    for (C = n(C); k < y.length; k++) z = g(C, u, k, y[k], x), z !== null && (t && z.alternate !== null && C.delete(z.key === null ? k : z.key), p = l(z, p, k), S === null ? E = z : S.sibling = z, S = z);
    return t && C.forEach(function (L) {
      return e(u, L);
    }), I && Da(u, k), E;
  }
  function b(u, p, y, x) {
    if (y == null) throw Error(B(151));
    for (var E = null, S = null, C = p, k = p = 0, z = null, M = y.next(); C !== null && !M.done; k++, M = y.next()) {
      C.index > k ? (z = C, C = null) : z = C.sibling;
      var L = m(u, C, M.value, x);
      if (L === null) {
        C === null && (C = z);
        break;
      }
      t && C && L.alternate === null && e(u, C), p = l(L, p, k), S === null ? E = L : S.sibling = L, S = L, C = z;
    }
    if (M.done) return a(u, C), I && Da(u, k), E;
    if (C === null) {
      for (; !M.done; k++, M = y.next()) M = h(u, M.value, x), M !== null && (p = l(M, p, k), S === null ? E = M : S.sibling = M, S = M);
      return I && Da(u, k), E;
    }
    for (C = n(C); !M.done; k++, M = y.next()) M = g(C, u, k, M.value, x), M !== null && (t && M.alternate !== null && C.delete(M.key === null ? k : M.key), p = l(M, p, k), S === null ? E = M : S.sibling = M, S = M);
    return t && C.forEach(function (q) {
      return e(u, q);
    }), I && Da(u, k), E;
  }
  function w(u, p, y, x) {
    if (typeof y === "object" && y !== null && y.type === ki && y.key === null && (y = y.props.children), typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case vr:
          t: {
            for (var E = y.key; p !== null;) {
              if (p.key === E) {
                if (E = y.type, E === ki) {
                  if (p.tag === 7) {
                    a(u, p.sibling), x = i(p, y.props.children), x.return = u, u = x;
                    break t;
                  }
                } else if (p.elementType === E || typeof E === "object" && E !== null && E.$$typeof === an && Vn(E) === p.type) {
                  a(u, p.sibling), x = i(p, y.props), Rl(x, y), x.return = u, u = x;
                  break t;
                }
                a(u, p);
                break;
              } else e(u, p);
              p = p.sibling;
            }
            y.type === ki ? (x = Wn(y.props.children, u.mode, x, y.key), x.return = u, u = x) : (x = Rr(y.type, y.key, y.props, null, u.mode, x), Rl(x, y), x.return = u, u = x);
          }
          return s(u);
        case Hl:
          t: {
            for (E = y.key; p !== null;) {
              if (p.key === E) {
                if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                  a(u, p.sibling), x = i(p, y.children || []), x.return = u, u = x;
                  break t;
                } else {
                  a(u, p);
                  break;
                }
              } else e(u, p);
              p = p.sibling;
            }
            x = $c(y, u.mode, x), x.return = u, u = x;
          }
          return s(u);
        case an:
          return y = Vn(y), w(u, p, y, x);
      }
      if (ql(y)) return A(u, p, y, x);
      if (zl(y)) {
        if (E = zl(y), typeof E !== "function") throw Error(B(150));
        return y = E.call(y), b(u, p, y, x);
      }
      if (typeof y.then === "function") return w(u, p, Sr(y), x);
      if (y.$$typeof === ka) return w(u, p, Cr(u, y), x);
      Er(u, y);
    }
    return typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint" ? (y = "" + y, p !== null && p.tag === 6 ? (a(u, p.sibling), x = i(p, y), x.return = u, u = x) : (a(u, p), x = Xc(y, u.mode, x), x.return = u, u = x), s(u)) : a(u, p);
  }
  return function (u, p, y, x) {
    try {
      ps = 0;
      var E = w(u, p, y, x);
      return Vi = null, E;
    } catch (C) {
      if (C === ol || C === ko) throw C;
      var S = Ae(29, C, null, u.mode);
      return S.lanes = x, S.return = u, S;
    } finally {}
  };
}
var ni = Eg(!0),
  Bg = Eg(!1),
  nn = !1;
function zd(t) {
  t.updateQueue = {
    baseState: t.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: {
      pending: null,
      lanes: 0,
      hiddenCallbacks: null
    },
    callbacks: null
  };
}
function Hu(t, e) {
  t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
    baseState: t.baseState,
    firstBaseUpdate: t.firstBaseUpdate,
    lastBaseUpdate: t.lastBaseUpdate,
    shared: t.shared,
    callbacks: null
  });
}
function Jn(t) {
  return {
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  };
}
function Pn(t, e, a) {
  var n = t.updateQueue;
  if (n === null) return null;
  if (n = n.shared, (P & 2) !== 0) {
    var i = n.pending;
    return i === null ? e.next = e : (e.next = i.next, i.next = e), n.pending = e, e = Pr(t), vg(t, null, a), e;
  }
  return No(t, n, e, a), Pr(t);
}
function Pl(t, e, a) {
  if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Kh(t, a);
  }
}
function Pc(t, e) {
  var a = t.updateQueue,
    n = t.alternate;
  if (n !== null && (n = n.updateQueue, a === n)) {
    var i = null,
      l = null;
    if (a = a.firstBaseUpdate, a !== null) {
      do {
        var s = {
          lane: a.lane,
          tag: a.tag,
          payload: a.payload,
          callback: null,
          next: null
        };
        l === null ? i = l = s : l = l.next = s, a = a.next;
      } while (a !== null);
      l === null ? i = l = e : l = l.next = e;
    } else i = l = e;
    a = {
      baseState: n.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: l,
      shared: n.shared,
      callbacks: n.callbacks
    }, t.updateQueue = a;
    return;
  }
  t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
}
var qu = !1;
function ts() {
  if (qu) {
    var t = Yi;
    if (t !== null) throw t;
  }
}
function es(t, e, a, n) {
  qu = !1;
  var i = t.updateQueue;
  nn = !1;
  var {
      firstBaseUpdate: l,
      lastBaseUpdate: s
    } = i,
    r = i.shared.pending;
  if (r !== null) {
    i.shared.pending = null;
    var c = r,
      d = c.next;
    c.next = null, s === null ? l = d : s.next = d, s = c;
    var f = t.alternate;
    f !== null && (f = f.updateQueue, r = f.lastBaseUpdate, r !== s && (r === null ? f.firstBaseUpdate = d : r.next = d, f.lastBaseUpdate = c));
  }
  if (l !== null) {
    var h = i.baseState;
    s = 0, f = d = c = null, r = l;
    do {
      var m = r.lane & -536870913,
        g = m !== r.lane;
      if (g ? (Z & m) === m : (n & m) === m) {
        m !== 0 && m === Ji && (qu = !0), f !== null && (f = f.next = {
          lane: 0,
          tag: r.tag,
          payload: r.payload,
          callback: null,
          next: null
        });
        t: {
          var A = t,
            b = r;
          m = e;
          var w = a;
          switch (b.tag) {
            case 1:
              if (A = b.payload, typeof A === "function") {
                h = A.call(w, h, m);
                break t;
              }
              h = A;
              break t;
            case 3:
              A.flags = A.flags & -65537 | 128;
            case 0:
              if (A = b.payload, m = typeof A === "function" ? A.call(w, h, m) : A, m === null || m === void 0) break t;
              h = ht({}, h, m);
              break t;
            case 2:
              nn = !0;
          }
        }
        m = r.callback, m !== null && (t.flags |= 64, g && (t.flags |= 8192), g = i.callbacks, g === null ? i.callbacks = [m] : g.push(m));
      } else g = {
        lane: m,
        tag: r.tag,
        payload: r.payload,
        callback: r.callback,
        next: null
      }, f === null ? (d = f = g, c = h) : f = f.next = g, s |= m;
      if (r = r.next, r === null) if (r = i.shared.pending, r === null) break;else g = r, r = g.next, g.next = null, i.lastBaseUpdate = g, i.shared.pending = null;
    } while (1);
    f === null && (c = h), i.baseState = c, i.firstBaseUpdate = d, i.lastBaseUpdate = f, l === null && (i.shared.lanes = 0), Sn |= s, t.lanes = s, t.memoizedState = h;
  }
}
function _g(t, e) {
  if (typeof t !== "function") throw Error(B(191, t));
  t.call(e);
}
function Dg(t, e) {
  var a = t.callbacks;
  if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) _g(a[t], e);
}
var Pi = pa(null),
  no = pa(0);
function Hp(t, e) {
  t = Ha, ct(no, t), ct(Pi, e), Ha = t | e.baseLanes;
}
function ju() {
  ct(no, Ha), ct(Pi, Pi.current);
}
function Gd() {
  Ha = no.current, qt(Pi), qt(no);
}
var Be = pa(null),
  He = null;
function sn(t) {
  var e = t.alternate;
  ct(Et, Et.current & 1), ct(Be, t), He === null && (e === null || Pi.current !== null ? He = t : e.memoizedState !== null && (He = t));
}
function Ku(t) {
  ct(Et, Et.current), ct(Be, t), He === null && (He = t);
}
function Ng(t) {
  t.tag === 22 ? (ct(Et, Et.current), ct(Be, t), He === null && (He = t)) : rn(t);
}
function rn() {
  ct(Et, Et.current), ct(Be, Be.current);
}
function be(t) {
  qt(Be), He === t && (He = null), qt(Et);
}
var Et = pa(0);
function io(t) {
  for (var e = t; e !== null;) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (a !== null && (a = a.dehydrated, a === null || ud(a) || dd(a))) return e;
    } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
      if ((e.flags & 128) !== 0) return e;
    } else if (e.child !== null) {
      e.child.return = e, e = e.child;
      continue;
    }
    if (e === t) break;
    for (; e.sibling === null;) {
      if (e.return === null || e.return === t) return null;
      e = e.return;
    }
    e.sibling.return = e.return, e = e.sibling;
  }
  return null;
}
var Ua = 0,
  j = null,
  st = null,
  Ot = null,
  lo = !1,
  Zi = !1,
  ii = !1,
  so = 0,
  hs = 0,
  Ii = null,
  $9 = 0;
function xt() {
  throw Error(B(321));
}
function Rd(t, e) {
  if (e === null) return !1;
  for (var a = 0; a < e.length && a < t.length; a++) if (!Ee(t[a], e[a])) return !1;
  return !0;
}
function Ud(t, e, a, n, i, l) {
  return Ua = l, j = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, F.H = t === null || t.memoizedState === null ? sv : Id, ii = !1, l = a(n, i), ii = !1, Zi && (l = Og(e, a, n, i)), kg(t), l;
}
function kg(t) {
  F.H = gs;
  var e = st !== null && st.next !== null;
  if (Ua = 0, Ot = st = j = null, lo = !1, hs = 0, Ii = null, e) throw Error(B(300));
  t === null || zt || (t = t.dependencies, t !== null && eo(t) && (zt = !0));
}
function Og(t, e, a, n) {
  j = t;
  var i = 0;
  do {
    if (Zi && (Ii = null), hs = 0, Zi = !1, 25 <= i) throw Error(B(301));
    if (i += 1, Ot = st = null, t.updateQueue != null) {
      var l = t.updateQueue;
      l.lastEffect = null, l.events = null, l.stores = null, l.memoCache != null && (l.memoCache.index = 0);
    }
    F.H = rv, l = e(a, n);
  } while (Zi);
  return l;
}
function J9() {
  var t = F.H,
    e = t.useState()[0];
  return e = typeof e.then === "function" ? Ns(e) : e, t = t.useState()[0], (st !== null ? st.memoizedState : null) !== t && (j.flags |= 1024), e;
}
function Ld() {
  var t = so !== 0;
  return so = 0, t;
}
function Fd(t, e, a) {
  e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
}
function Hd(t) {
  if (lo) {
    for (t = t.memoizedState; t !== null;) {
      var e = t.queue;
      e !== null && (e.pending = null), t = t.next;
    }
    lo = !1;
  }
  Ua = 0, Ot = st = j = null, Zi = !1, hs = so = 0, Ii = null;
}
function ie() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return Ot === null ? j.memoizedState = Ot = t : Ot = Ot.next = t, Ot;
}
function Bt() {
  if (st === null) {
    var t = j.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = st.next;
  var e = Ot === null ? j.memoizedState : Ot.next;
  if (e !== null) Ot = e, st = t;else {
    if (t === null) {
      if (j.alternate === null) throw Error(B(467));
      throw Error(B(310));
    }
    st = t, t = {
      memoizedState: st.memoizedState,
      baseState: st.baseState,
      baseQueue: st.baseQueue,
      queue: st.queue,
      next: null
    }, Ot === null ? j.memoizedState = Ot = t : Ot = Ot.next = t;
  }
  return Ot;
}
function Oo() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function Ns(t) {
  var e = hs;
  return hs += 1, Ii === null && (Ii = []), t = Sg(Ii, t, e), e = j, (Ot === null ? e.memoizedState : Ot.next) === null && (e = e.alternate, F.H = e === null || e.memoizedState === null ? sv : Id), t;
}
function To(t) {
  if (t !== null && typeof t === "object") {
    if (typeof t.then === "function") return Ns(t);
    if (t.$$typeof === ka) return It(t);
  }
  throw Error(B(438, String(t)));
}
function qd(t) {
  var e = null,
    a = j.updateQueue;
  if (a !== null && (e = a.memoCache), e == null) {
    var n = j.alternate;
    n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
      data: n.data.map(function (i) {
        return i.slice();
      }),
      index: 0
    })));
  }
  if (e == null && (e = {
    data: [],
    index: 0
  }), a === null && (a = Oo(), j.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0) for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = U0;
  return e.index++, a;
}
function La(t, e) {
  return typeof e === "function" ? e(t) : e;
}
function Lr(t) {
  var e = Bt();
  return jd(e, st, t);
}
function jd(t, e, a) {
  var n = t.queue;
  if (n === null) throw Error(B(311));
  n.lastRenderedReducer = a;
  var i = t.baseQueue,
    l = n.pending;
  if (l !== null) {
    if (i !== null) {
      var s = i.next;
      i.next = l.next, l.next = s;
    }
    e.baseQueue = i = l, n.pending = null;
  }
  if (l = t.baseState, i === null) t.memoizedState = l;else {
    e = i.next;
    var r = s = null,
      c = null,
      d = e,
      f = !1;
    do {
      var h = d.lane & -536870913;
      if (h !== d.lane ? (Z & h) === h : (Ua & h) === h) {
        var m = d.revertLane;
        if (m === 0) c !== null && (c = c.next = {
          lane: 0,
          revertLane: 0,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }), h === Ji && (f = !0);else if ((Ua & m) === m) {
          d = d.next, m === Ji && (f = !0);
          continue;
        } else h = {
          lane: 0,
          revertLane: d.revertLane,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }, c === null ? (r = c = h, s = l) : c = c.next = h, j.lanes |= m, Sn |= m;
        h = d.action, ii && a(l, h), l = d.hasEagerState ? d.eagerState : a(l, h);
      } else m = {
        lane: h,
        revertLane: d.revertLane,
        gesture: d.gesture,
        action: d.action,
        hasEagerState: d.hasEagerState,
        eagerState: d.eagerState,
        next: null
      }, c === null ? (r = c = m, s = l) : c = c.next = m, j.lanes |= h, Sn |= h;
      d = d.next;
    } while (d !== null && d !== e);
    if (c === null ? s = l : c.next = r, !Ee(l, t.memoizedState) && (zt = !0, f && (a = Yi, a !== null))) throw a;
    t.memoizedState = l, t.baseState = s, t.baseQueue = c, n.lastRenderedState = l;
  }
  return i === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
}
function tu(t) {
  var e = Bt(),
    a = e.queue;
  if (a === null) throw Error(B(311));
  a.lastRenderedReducer = t;
  var {
      dispatch: n,
      pending: i
    } = a,
    l = e.memoizedState;
  if (i !== null) {
    a.pending = null;
    var s = i = i.next;
    do l = t(l, s.action), s = s.next; while (s !== i);
    Ee(l, e.memoizedState) || (zt = !0), e.memoizedState = l, e.baseQueue === null && (e.baseState = l), a.lastRenderedState = l;
  }
  return [l, n];
}
function Tg(t, e, a) {
  var n = j,
    i = Bt(),
    l = I;
  if (l) {
    if (a === void 0) throw Error(B(407));
    a = a();
  } else a = e();
  var s = !Ee((st || i).memoizedState, a);
  if (s && (i.memoizedState = a, zt = !0), i = i.queue, Kd(Gg.bind(null, n, i, t), [t]), i.getSnapshot !== e || s || Ot !== null && Ot.memoizedState.tag & 1) {
    if (n.flags |= 2048, tl(9, {
      destroy: void 0
    }, zg.bind(null, n, i, a, e), null), rt === null) throw Error(B(349));
    l || (Ua & 127) !== 0 || Mg(n, e, a);
  }
  return a;
}
function Mg(t, e, a) {
  t.flags |= 16384, t = {
    getSnapshot: e,
    value: a
  }, e = j.updateQueue, e === null ? (e = Oo(), j.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
}
function zg(t, e, a, n) {
  e.value = a, e.getSnapshot = n, Rg(e) && Ug(t);
}
function Gg(t, e, a) {
  return a(function () {
    Rg(e) && Ug(t);
  });
}
function Rg(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var a = e();
    return !Ee(t, a);
  } catch (n) {
    return !0;
  }
}
function Ug(t) {
  var e = ci(t, 2);
  e !== null && de(e, t, 2);
}
function Qu(t) {
  var e = ie();
  if (typeof t === "function") {
    var a = t;
    if (t = a(), ii) {
      cn(!0);
      try {
        a();
      } finally {
        cn(!1);
      }
    }
  }
  return e.memoizedState = e.baseState = t, e.queue = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: La,
    lastRenderedState: t
  }, e;
}
function Lg(t, e, a, n) {
  return t.baseState = a, jd(t, st, typeof n === "function" ? n : La);
}
function P9(t, e, a, n, i) {
  if (zo(t)) throw Error(B(485));
  if (t = e.action, t !== null) {
    var l = {
      payload: i,
      action: t,
      next: null,
      isTransition: !0,
      status: "pending",
      value: null,
      reason: null,
      listeners: [],
      then: function (s) {
        l.listeners.push(s);
      }
    };
    F.T !== null ? a(!0) : l.isTransition = !1, n(l), a = e.pending, a === null ? (l.next = e.pending = l, Fg(e, l)) : (l.next = a.next, e.pending = a.next = l);
  }
}
function Fg(t, e) {
  var {
      action: a,
      payload: n
    } = e,
    i = t.state;
  if (e.isTransition) {
    var l = F.T,
      s = {};
    F.T = s;
    try {
      var r = a(i, n),
        c = F.S;
      c !== null && c(s, r), qp(t, e, r);
    } catch (d) {
      Yu(t, e, d);
    } finally {
      l !== null && s.types !== null && (l.types = s.types), F.T = l;
    }
  } else try {
    l = a(i, n), qp(t, e, l);
  } catch (d) {
    Yu(t, e, d);
  }
}
function qp(t, e, a) {
  a !== null && typeof a === "object" && typeof a.then === "function" ? a.then(function (n) {
    jp(t, e, n);
  }, function (n) {
    return Yu(t, e, n);
  }) : jp(t, e, a);
}
function jp(t, e, a) {
  e.status = "fulfilled", e.value = a, Hg(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Fg(t, a)));
}
function Yu(t, e, a) {
  var n = t.pending;
  if (t.pending = null, n !== null) {
    n = n.next;
    do e.status = "rejected", e.reason = a, Hg(e), e = e.next; while (e !== n);
  }
  __tunnel.setUrlProp(t, "action", null);
}
function Hg(t) {
  t = t.listeners;
  for (var e = 0; e < t.length; e++) (0, t[e])();
}
function qg(t, e) {
  return e;
}
function Kp(t, e) {
  if (I) {
    var a = rt.formState;
    if (a !== null) {
      t: {
        var n = j;
        if (I) {
          if (pt) {
            e: {
              var i = pt;
              for (var l = Fe; i.nodeType !== 8;) {
                if (!l) {
                  i = null;
                  break e;
                }
                if (i = je(i.nextSibling), i === null) {
                  i = null;
                  break e;
                }
              }
              l = i.data, i = l === "F!" || l === "F" ? i : null;
            }
            if (i) {
              pt = je(i.nextSibling), n = i.data === "F!";
              break t;
            }
          }
          wn(n);
        }
        n = !1;
      }
      n && (e = a[0]);
    }
  }
  return a = ie(), a.memoizedState = a.baseState = e, n = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: qg,
    lastRenderedState: e
  }, a.queue = n, a = nv.bind(null, j, n), n.dispatch = a, n = Qu(!1), l = Zd.bind(null, j, !1, n.queue), n = ie(), i = {
    state: e,
    dispatch: null,
    action: t,
    pending: null
  }, n.queue = i, a = P9.bind(null, j, i, l, a), i.dispatch = a, n.memoizedState = t, [e, a, !1];
}
function Qp(t) {
  var e = Bt();
  return jg(e, st, t);
}
function jg(t, e, a) {
  if (e = jd(t, e, qg)[0], t = Lr(La)[0], typeof e === "object" && e !== null && typeof e.then === "function") try {
    var n = Ns(e);
  } catch (s) {
    if (s === ol) throw ko;
    throw s;
  } else n = e;
  e = Bt();
  var i = e.queue,
    l = i.dispatch;
  return a !== e.memoizedState && (j.flags |= 2048, tl(9, {
    destroy: void 0
  }, tA.bind(null, i, a), null)), [n, l, t];
}
function tA(t, e) {
  __tunnel.setUrlProp(t, "action", e);
}
function Yp(t) {
  var e = Bt(),
    a = st;
  if (a !== null) return jg(e, a, t);
  Bt(), e = e.memoizedState, a = Bt();
  var n = a.queue.dispatch;
  return a.memoizedState = t, [e, n, !1];
}
function tl(t, e, a, n) {
  return t = {
    tag: t,
    create: a,
    deps: n,
    inst: e,
    next: null
  }, e = j.updateQueue, e === null && (e = Oo(), j.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (n = a.next, a.next = t, t.next = n, e.lastEffect = t), t;
}
function Kg() {
  return Bt().memoizedState;
}
function Fr(t, e, a, n) {
  var i = ie();
  j.flags |= t, i.memoizedState = tl(1 | e, {
    destroy: void 0
  }, a, n === void 0 ? null : n);
}
function Mo(t, e, a, n) {
  var i = Bt();
  n = n === void 0 ? null : n;
  var l = i.memoizedState.inst;
  st !== null && n !== null && Rd(n, st.memoizedState.deps) ? i.memoizedState = tl(e, l, a, n) : (j.flags |= t, i.memoizedState = tl(1 | e, l, a, n));
}
function Vp(t, e) {
  Fr(8390656, 8, t, e);
}
function Kd(t, e) {
  Mo(2048, 8, t, e);
}
function eA(t) {
  j.flags |= 4;
  var e = j.updateQueue;
  if (e === null) e = Oo(), j.updateQueue = e, e.events = [t];else {
    var a = e.events;
    a === null ? e.events = [t] : a.push(t);
  }
}
function Qg(t) {
  var e = Bt().memoizedState;
  return eA({
    ref: e,
    nextImpl: t
  }), function () {
    if ((P & 2) !== 0) throw Error(B(440));
    return e.impl.apply(void 0, arguments);
  };
}
function Yg(t, e) {
  return Mo(4, 2, t, e);
}
function Vg(t, e) {
  return Mo(4, 4, t, e);
}
function Zg(t, e) {
  if (typeof e === "function") {
    t = t();
    var a = e(t);
    return function () {
      typeof a === "function" ? a() : e(null);
    };
  }
  if (e !== null && e !== void 0) return t = t(), e.current = t, function () {
    e.current = null;
  };
}
function Ig(t, e, a) {
  a = a !== null && a !== void 0 ? a.concat([t]) : null, Mo(4, 4, Zg.bind(null, e, t), a);
}
function Qd() {}
function Wg(t, e) {
  var a = Bt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Rd(e, n[1])) return n[0];
  return a.memoizedState = [t, e], t;
}
function Xg(t, e) {
  var a = Bt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Rd(e, n[1])) return n[0];
  if (n = t(), ii) {
    cn(!0);
    try {
      t();
    } finally {
      cn(!1);
    }
  }
  return a.memoizedState = [n, e], n;
}
function Yd(t, e, a) {
  if (a === void 0 || (Ua & 1073741824) !== 0 && (Z & 261930) === 0) return t.memoizedState = e;
  return t.memoizedState = a, t = Gv(), j.lanes |= t, Sn |= t, a;
}
function $g(t, e, a, n) {
  if (Ee(a, e)) return a;
  if (Pi.current !== null) return t = Yd(t, a, n), Ee(t, e) || (zt = !0), t;
  if ((Ua & 42) === 0 || (Ua & 1073741824) !== 0 && (Z & 261930) === 0) return zt = !0, t.memoizedState = a;
  return t = Gv(), j.lanes |= t, Sn |= t, e;
}
function Jg(t, e, a, n, i) {
  var l = tt.p;
  tt.p = l !== 0 && 8 > l ? l : 8;
  var s = F.T,
    r = {};
  F.T = r, Zd(t, !1, e, a);
  try {
    var c = i(),
      d = F.S;
    if (d !== null && d(r, c), c !== null && typeof c === "object" && typeof c.then === "function") {
      var f = X9(c, n);
      as(t, e, f, qe(t));
    } else as(t, e, n, qe(t));
  } catch (h) {
    as(t, e, {
      then: function () {},
      status: "rejected",
      reason: h
    }, qe());
  } finally {
    tt.p = l, s !== null && r.types !== null && (s.types = r.types), F.T = s;
  }
}
function aA() {}
function Vu(t, e, a, n) {
  if (t.tag !== 5) throw Error(B(476));
  var i = Pg(t).queue;
  Jg(t, i, e, In, a === null ? aA : function () {
    return tv(t), a(n);
  });
}
function Pg(t) {
  var e = t.memoizedState;
  if (e !== null) return e;
  e = {
    memoizedState: In,
    baseState: In,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: La,
      lastRenderedState: In
    },
    next: null
  };
  var a = {};
  return e.next = {
    memoizedState: a,
    baseState: a,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: La,
      lastRenderedState: a
    },
    next: null
  }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
}
function tv(t) {
  var e = Pg(t);
  e.next === null && (e = t.alternate.memoizedState), as(t, e.next.queue, {}, qe());
}
function Vd() {
  return It(bs);
}
function ev() {
  return Bt().memoizedState;
}
function av() {
  return Bt().memoizedState;
}
function nA(t) {
  for (var e = t.return; e !== null;) {
    switch (e.tag) {
      case 24:
      case 3:
        var a = qe();
        t = Jn(a);
        var n = Pn(e, t, a);
        n !== null && (de(n, e, a), Pl(n, e, a)), e = {
          cache: Od()
        }, t.payload = e;
        return;
    }
    e = e.return;
  }
}
function iA(t, e, a) {
  var n = qe();
  a = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, zo(t) ? iv(e, a) : (a = _d(t, e, a, n), a !== null && (de(a, t, n), lv(a, e, n)));
}
function nv(t, e, a) {
  var n = qe();
  as(t, e, a, n);
}
function as(t, e, a, n) {
  var i = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (zo(t)) iv(e, i);else {
    var l = t.alternate;
    if (t.lanes === 0 && (l === null || l.lanes === 0) && (l = e.lastRenderedReducer, l !== null)) try {
      var s = e.lastRenderedState,
        r = l(s, a);
      if (i.hasEagerState = !0, i.eagerState = r, Ee(r, s)) return No(t, e, i, 0), rt === null && Do(), !1;
    } catch (c) {} finally {}
    if (a = _d(t, e, i, n), a !== null) return de(a, t, n), lv(a, e, n), !0;
  }
  return !1;
}
function Zd(t, e, a, n) {
  if (n = {
    lane: 2,
    revertLane: af(),
    gesture: null,
    action: n,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, zo(t)) {
    if (e) throw Error(B(479));
  } else e = _d(t, a, n, 2), e !== null && de(e, t, 2);
}
function zo(t) {
  var e = t.alternate;
  return t === j || e !== null && e === j;
}
function iv(t, e) {
  Zi = lo = !0;
  var a = t.pending;
  a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
}
function lv(t, e, a) {
  if ((a & 4194048) !== 0) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Kh(t, a);
  }
}
var gs = {
  readContext: It,
  use: To,
  useCallback: xt,
  useContext: xt,
  useEffect: xt,
  useImperativeHandle: xt,
  useLayoutEffect: xt,
  useInsertionEffect: xt,
  useMemo: xt,
  useReducer: xt,
  useRef: xt,
  useState: xt,
  useDebugValue: xt,
  useDeferredValue: xt,
  useTransition: xt,
  useSyncExternalStore: xt,
  useId: xt,
  useHostTransitionStatus: xt,
  useFormState: xt,
  useActionState: xt,
  useOptimistic: xt,
  useMemoCache: xt,
  useCacheRefresh: xt
};
gs.useEffectEvent = xt;
var sv = {
    readContext: It,
    use: To,
    useCallback: function (t, e) {
      return ie().memoizedState = [t, e === void 0 ? null : e], t;
    },
    useContext: It,
    useEffect: Vp,
    useImperativeHandle: function (t, e, a) {
      a = a !== null && a !== void 0 ? a.concat([t]) : null, Fr(4194308, 4, Zg.bind(null, e, t), a);
    },
    useLayoutEffect: function (t, e) {
      return Fr(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      Fr(4, 2, t, e);
    },
    useMemo: function (t, e) {
      var a = ie();
      e = e === void 0 ? null : e;
      var n = t();
      if (ii) {
        cn(!0);
        try {
          t();
        } finally {
          cn(!1);
        }
      }
      return a.memoizedState = [n, e], n;
    },
    useReducer: function (t, e, a) {
      var n = ie();
      if (a !== void 0) {
        var i = a(e);
        if (ii) {
          cn(!0);
          try {
            a(e);
          } finally {
            cn(!1);
          }
        }
      } else i = e;
      return n.memoizedState = n.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, n.queue = t, t = t.dispatch = iA.bind(null, j, t), [n.memoizedState, t];
    },
    useRef: function (t) {
      var e = ie();
      return t = {
        current: t
      }, e.memoizedState = t;
    },
    useState: function (t) {
      t = Qu(t);
      var e = t.queue,
        a = nv.bind(null, j, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Qd,
    useDeferredValue: function (t, e) {
      var a = ie();
      return Yd(a, t, e);
    },
    useTransition: function () {
      var t = Qu(!1);
      return t = Jg.bind(null, j, t.queue, !0, !1), ie().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function (t, e, a) {
      var n = j,
        i = ie();
      if (I) {
        if (a === void 0) throw Error(B(407));
        a = a();
      } else {
        if (a = e(), rt === null) throw Error(B(349));
        (Z & 127) !== 0 || Mg(n, e, a);
      }
      i.memoizedState = a;
      var l = {
        value: a,
        getSnapshot: e
      };
      return i.queue = l, Vp(Gg.bind(null, n, l, t), [t]), n.flags |= 2048, tl(9, {
        destroy: void 0
      }, zg.bind(null, n, l, a, e), null), a;
    },
    useId: function () {
      var t = ie(),
        e = rt.identifierPrefix;
      if (I) {
        var a = da,
          n = ua;
        a = (n & ~(1 << 32 - Se(n) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = so++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else a = $9++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Vd,
    useFormState: Kp,
    useActionState: Kp,
    useOptimistic: function (t) {
      var e = ie();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = Zd.bind(null, j, !0, a), a.dispatch = e, [t, e];
    },
    useMemoCache: qd,
    useCacheRefresh: function () {
      return ie().memoizedState = nA.bind(null, j);
    },
    useEffectEvent: function (t) {
      var e = ie(),
        a = {
          impl: t
        };
      return e.memoizedState = a, function () {
        if ((P & 2) !== 0) throw Error(B(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  },
  Id = {
    readContext: It,
    use: To,
    useCallback: Wg,
    useContext: It,
    useEffect: Kd,
    useImperativeHandle: Ig,
    useInsertionEffect: Yg,
    useLayoutEffect: Vg,
    useMemo: Xg,
    useReducer: Lr,
    useRef: Kg,
    useState: function () {
      return Lr(La);
    },
    useDebugValue: Qd,
    useDeferredValue: function (t, e) {
      var a = Bt();
      return $g(a, st.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Lr(La)[0],
        e = Bt().memoizedState;
      return [typeof t === "boolean" ? t : Ns(t), e];
    },
    useSyncExternalStore: Tg,
    useId: ev,
    useHostTransitionStatus: Vd,
    useFormState: Qp,
    useActionState: Qp,
    useOptimistic: function (t, e) {
      var a = Bt();
      return Lg(a, st, t, e);
    },
    useMemoCache: qd,
    useCacheRefresh: av
  };
Id.useEffectEvent = Qg;
var rv = {
  readContext: It,
  use: To,
  useCallback: Wg,
  useContext: It,
  useEffect: Kd,
  useImperativeHandle: Ig,
  useInsertionEffect: Yg,
  useLayoutEffect: Vg,
  useMemo: Xg,
  useReducer: tu,
  useRef: Kg,
  useState: function () {
    return tu(La);
  },
  useDebugValue: Qd,
  useDeferredValue: function (t, e) {
    var a = Bt();
    return st === null ? Yd(a, t, e) : $g(a, st.memoizedState, t, e);
  },
  useTransition: function () {
    var t = tu(La)[0],
      e = Bt().memoizedState;
    return [typeof t === "boolean" ? t : Ns(t), e];
  },
  useSyncExternalStore: Tg,
  useId: ev,
  useHostTransitionStatus: Vd,
  useFormState: Yp,
  useActionState: Yp,
  useOptimistic: function (t, e) {
    var a = Bt();
    if (st !== null) return Lg(a, st, t, e);
    return a.baseState = t, [t, a.queue.dispatch];
  },
  useMemoCache: qd,
  useCacheRefresh: av
};
rv.useEffectEvent = Qg;
function eu(t, e, a, n) {
  e = t.memoizedState, a = a(n, e), a = a === null || a === void 0 ? e : ht({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
}
var Zu = {
  enqueueSetState: function (t, e, a) {
    t = t._reactInternals;
    var n = qe(),
      i = Jn(n);
    i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Pn(t, i, n), e !== null && (de(e, t, n), Pl(e, t, n));
  },
  enqueueReplaceState: function (t, e, a) {
    t = t._reactInternals;
    var n = qe(),
      i = Jn(n);
    i.tag = 1, i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Pn(t, i, n), e !== null && (de(e, t, n), Pl(e, t, n));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var a = qe(),
      n = Jn(a);
    n.tag = 2, e !== void 0 && e !== null && (n.callback = e), e = Pn(t, n, a), e !== null && (de(e, t, a), Pl(e, t, a));
  }
};
function Zp(t, e, a, n, i, l, s) {
  return t = t.stateNode, typeof t.shouldComponentUpdate === "function" ? t.shouldComponentUpdate(n, l, s) : e.prototype && e.prototype.isPureReactComponent ? !ds(a, n) || !ds(i, l) : !0;
}
function Ip(t, e, a, n) {
  t = e.state, typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(a, n), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(a, n), e.state !== t && Zu.enqueueReplaceState(e, e.state, null);
}
function li(t, e) {
  var a = e;
  if ("ref" in e) {
    a = {};
    for (var n in e) n !== "ref" && (a[n] = e[n]);
  }
  if (t = t.defaultProps) {
    a === e && (a = ht({}, a));
    for (var i in t) a[i] === void 0 && (a[i] = t[i]);
  }
  return a;
}
function lA(t) {
  Jr(t);
}
function sA(t) {
  console.error(t);
}
function rA(t) {
  Jr(t);
}
function ro(t, e) {
  try {
    var a = t.onUncaughtError;
    a(e.value, {
      componentStack: e.stack
    });
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
function Wp(t, e, a) {
  try {
    var n = t.onCaughtError;
    n(a.value, {
      componentStack: a.stack,
      errorBoundary: e.tag === 1 ? e.stateNode : null
    });
  } catch (i) {
    setTimeout(function () {
      throw i;
    });
  }
}
function Iu(t, e, a) {
  return a = Jn(a), a.tag = 3, a.payload = {
    element: null
  }, a.callback = function () {
    ro(t, e);
  }, a;
}
function ov(t) {
  return t = Jn(t), t.tag = 3, t;
}
function cv(t, e, a, n) {
  var i = a.type.getDerivedStateFromError;
  if (typeof i === "function") {
    var l = n.value;
    t.payload = function () {
      return i(l);
    }, t.callback = function () {
      Wp(e, a, n);
    };
  }
  var s = a.stateNode;
  s !== null && typeof s.componentDidCatch === "function" && (t.callback = function () {
    Wp(e, a, n), typeof i !== "function" && (gn === null ? gn = new Set([this]) : gn.add(this));
    var r = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: r !== null ? r : ""
    });
  });
}
function oA(t, e, a, n, i) {
  if (a.flags |= 32768, n !== null && typeof n === "object" && typeof n.then === "function") {
    if (e = a.alternate, e !== null && rl(e, a, i, !0), a = Be.current, a !== null) {
      switch (a.tag) {
        case 31:
        case 13:
          return He === null ? mo() : a.alternate === null && wt === 0 && (wt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === ao ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([n]) : e.add(n), fu(t, n, i)), !1;
        case 22:
          return a.flags |= 65536, n === ao ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([n])
          }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([n]) : a.add(n)), fu(t, n, i)), !1;
      }
      throw Error(B(435, a.tag));
    }
    return fu(t, n, i), mo(), !1;
  }
  if (I) return e = Be.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, n !== Gu && (t = Error(B(422), {
    cause: n
  }), ms(Le(t, a)))) : (n !== Gu && (e = Error(B(423), {
    cause: n
  }), ms(Le(e, a))), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, n = Le(n, a), i = Iu(t.stateNode, n, i), Pc(t, i), wt !== 4 && (wt = 2)), !1;
  var l = Error(B(520), {
    cause: n
  });
  if (l = Le(l, a), ls === null ? ls = [l] : ls.push(l), wt !== 4 && (wt = 2), e === null) return !0;
  n = Le(n, a), a = e;
  do {
    switch (a.tag) {
      case 3:
        return a.flags |= 65536, t = i & -i, a.lanes |= t, t = Iu(a.stateNode, n, t), Pc(a, t), !1;
      case 1:
        if (e = a.type, l = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError === "function" || l !== null && typeof l.componentDidCatch === "function" && (gn === null || !gn.has(l)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = ov(i), cv(i, t, a, n), Pc(a, i), !1;
    }
    a = a.return;
  } while (a !== null);
  return !1;
}
var Wd = Error(B(461)),
  zt = !1;
function Yt(t, e, a, n) {
  e.child = t === null ? Bg(e, null, a, n) : ni(e, t.child, a, n);
}
function Xp(t, e, a, n, i) {
  a = a.render;
  var l = e.ref;
  if ("ref" in n) {
    var s = {};
    for (var r in n) r !== "ref" && (s[r] = n[r]);
  } else s = n;
  if (ai(e), n = Ud(t, e, a, s, l, i), r = Ld(), t !== null && !zt) return Fd(t, e, i), Fa(t, e, i);
  return I && r && Nd(e), e.flags |= 1, Yt(t, e, n, i), e.child;
}
function $p(t, e, a, n, i) {
  if (t === null) {
    var l = a.type;
    if (typeof l === "function" && !Dd(l) && l.defaultProps === void 0 && a.compare === null) return e.tag = 15, e.type = l, uv(t, e, l, n, i);
    return t = Rr(a.type, null, n, e, e.mode, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  if (l = t.child, !Xd(t, i)) {
    var s = l.memoizedProps;
    if (a = a.compare, a = a !== null ? a : ds, a(s, n) && t.ref === e.ref) return Fa(t, e, i);
  }
  return e.flags |= 1, t = Ma(l, n), t.ref = e.ref, t.return = e, e.child = t;
}
function uv(t, e, a, n, i) {
  if (t !== null) {
    var l = t.memoizedProps;
    if (ds(l, n) && t.ref === e.ref) if (zt = !1, e.pendingProps = n = l, Xd(t, i)) (t.flags & 131072) !== 0 && (zt = !0);else return e.lanes = t.lanes, Fa(t, e, i);
  }
  return Wu(t, e, a, n, i);
}
function dv(t, e, a, n) {
  var i = n.children,
    l = t !== null ? t.memoizedState : null;
  if (t === null && e.stateNode === null && (e.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  }), n.mode === "hidden") {
    if ((e.flags & 128) !== 0) {
      if (l = l !== null ? l.baseLanes | a : a, t !== null) {
        n = e.child = t.child;
        for (i = 0; n !== null;) i = i | n.lanes | n.childLanes, n = n.sibling;
        n = i & ~l;
      } else n = 0, e.child = null;
      return Jp(t, e, l, a, n);
    }
    if ((a & 536870912) !== 0) e.memoizedState = {
      baseLanes: 0,
      cachePool: null
    }, t !== null && Ur(e, l !== null ? l.cachePool : null), l !== null ? Hp(e, l) : ju(), Ng(e);else return n = e.lanes = 536870912, Jp(t, e, l !== null ? l.baseLanes | a : a, a, n);
  } else l !== null ? (Ur(e, l.cachePool), Hp(e, l), rn(e), e.memoizedState = null) : (t !== null && Ur(e, null), ju(), rn(e));
  return Yt(t, e, i, a), e.child;
}
function Yl(t, e) {
  return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  }), e.sibling;
}
function Jp(t, e, a, n, i) {
  var l = Td();
  return l = l === null ? null : {
    parent: Mt._currentValue,
    pool: l
  }, e.memoizedState = {
    baseLanes: a,
    cachePool: l
  }, t !== null && Ur(e, null), ju(), Ng(e), t !== null && rl(t, e, n, !0), e.childLanes = i, null;
}
function Hr(t, e) {
  return e = oo({
    mode: e.mode,
    children: e.children
  }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e;
}
function Pp(t, e, a) {
  return ni(e, t.child, null, a), t = Hr(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
}
function cA(t, e, a) {
  var n = e.pendingProps,
    i = (e.flags & 128) !== 0;
  if (e.flags &= -129, t === null) {
    if (I) {
      if (n.mode === "hidden") return t = Hr(e, n), e.lanes = 536870912, Yl(null, t);
      if (Ku(e), (t = pt) ? (t = iy(t, Fe), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: xn !== null ? {
          id: ua,
          overflow: da
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = bg(t), a.return = e, e.child = a, Zt = e, pt = null)) : t = null, t === null) throw wn(e);
      return e.lanes = 536870912, null;
    }
    return Hr(e, n);
  }
  var l = t.memoizedState;
  if (l !== null) {
    var s = l.dehydrated;
    if (Ku(e), i) {
      if (e.flags & 256) e.flags &= -257, e = Pp(t, e, a);else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;else throw Error(B(558));
    } else if (zt || rl(t, e, a, !1), i = (a & t.childLanes) !== 0, zt || i) {
      if (n = rt, n !== null && (s = Qh(n, a), s !== 0 && s !== l.retryLane)) throw l.retryLane = s, ci(t, s), de(n, t, s), Wd;
      mo(), e = Pp(t, e, a);
    } else t = l.treeContext, pt = je(s.nextSibling), Zt = e, I = !0, hn = null, Fe = !1, t !== null && xg(e, t), e = Hr(e, n), e.flags |= 4096;
    return e;
  }
  return t = Ma(t.child, {
    mode: n.mode,
    children: n.children
  }), t.ref = e.ref, e.child = t, t.return = e, t;
}
function qr(t, e) {
  var a = e.ref;
  if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);else {
    if (typeof a !== "function" && typeof a !== "object") throw Error(B(284));
    if (t === null || t.ref !== a) e.flags |= 4194816;
  }
}
function Wu(t, e, a, n, i) {
  if (ai(e), a = Ud(t, e, a, n, void 0, i), n = Ld(), t !== null && !zt) return Fd(t, e, i), Fa(t, e, i);
  return I && n && Nd(e), e.flags |= 1, Yt(t, e, a, i), e.child;
}
function th(t, e, a, n, i, l) {
  if (ai(e), e.updateQueue = null, a = Og(e, n, a, i), kg(t), n = Ld(), t !== null && !zt) return Fd(t, e, l), Fa(t, e, l);
  return I && n && Nd(e), e.flags |= 1, Yt(t, e, a, l), e.child;
}
function eh(t, e, a, n, i) {
  if (ai(e), e.stateNode === null) {
    var l = Li,
      s = a.contextType;
    typeof s === "object" && s !== null && (l = It(s)), l = new a(n, l), e.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, l.updater = Zu, e.stateNode = l, l._reactInternals = e, l = e.stateNode, l.props = n, l.state = e.memoizedState, l.refs = {}, zd(e), s = a.contextType, l.context = typeof s === "object" && s !== null ? It(s) : Li, l.state = e.memoizedState, s = a.getDerivedStateFromProps, typeof s === "function" && (eu(e, a, s, n), l.state = e.memoizedState), typeof a.getDerivedStateFromProps === "function" || typeof l.getSnapshotBeforeUpdate === "function" || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (s = l.state, typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount(), s !== l.state && Zu.enqueueReplaceState(l, l.state, null), es(e, n, l, i), ts(), l.state = e.memoizedState), typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !0;
  } else if (t === null) {
    l = e.stateNode;
    var r = e.memoizedProps,
      c = li(a, r);
    l.props = c;
    var d = l.context,
      f = a.contextType;
    s = Li, typeof f === "object" && f !== null && (s = It(f));
    var h = a.getDerivedStateFromProps;
    f = typeof h === "function" || typeof l.getSnapshotBeforeUpdate === "function", r = e.pendingProps !== r, f || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (r || d !== s) && Ip(e, l, n, s), nn = !1;
    var m = e.memoizedState;
    l.state = m, es(e, n, l, i), ts(), d = e.memoizedState, r || m !== d || nn ? (typeof h === "function" && (eu(e, a, h, n), d = e.memoizedState), (c = nn || Zp(e, a, c, n, m, d, s)) ? (f || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount === "function" && (e.flags |= 4194308)) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = d), l.props = n, l.state = d, l.context = s, n = c) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !1);
  } else {
    l = e.stateNode, Hu(t, e), s = e.memoizedProps, f = li(a, s), l.props = f, h = e.pendingProps, m = l.context, d = a.contextType, c = Li, typeof d === "object" && d !== null && (c = It(d)), r = a.getDerivedStateFromProps, (d = typeof r === "function" || typeof l.getSnapshotBeforeUpdate === "function") || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (s !== h || m !== c) && Ip(e, l, n, c), nn = !1, m = e.memoizedState, l.state = m, es(e, n, l, i), ts();
    var g = e.memoizedState;
    s !== h || m !== g || nn || t !== null && t.dependencies !== null && eo(t.dependencies) ? (typeof r === "function" && (eu(e, a, r, n), g = e.memoizedState), (f = nn || Zp(e, a, f, n, m, g, c) || t !== null && t.dependencies !== null && eo(t.dependencies)) ? (d || typeof l.UNSAFE_componentWillUpdate !== "function" && typeof l.componentWillUpdate !== "function" || (typeof l.componentWillUpdate === "function" && l.componentWillUpdate(n, g, c), typeof l.UNSAFE_componentWillUpdate === "function" && l.UNSAFE_componentWillUpdate(n, g, c)), typeof l.componentDidUpdate === "function" && (e.flags |= 4), typeof l.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024)) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = g), l.props = n, l.state = g, l.context = c, n = f) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), n = !1);
  }
  return l = n, qr(t, e), n = (e.flags & 128) !== 0, l || n ? (l = e.stateNode, a = n && typeof a.getDerivedStateFromError !== "function" ? null : l.render(), e.flags |= 1, t !== null && n ? (e.child = ni(e, t.child, null, i), e.child = ni(e, null, a, i)) : Yt(t, e, a, i), e.memoizedState = l.state, t = e.child) : t = Fa(t, e, i), t;
}
function ah(t, e, a, n) {
  return ei(), e.flags |= 256, Yt(t, e, a, n), e.child;
}
var au = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0,
  hydrationErrors: null
};
function nu(t) {
  return {
    baseLanes: t,
    cachePool: Cg()
  };
}
function iu(t, e, a) {
  return t = t !== null ? t.childLanes & ~a : 0, e && (t |= xe), t;
}
function fv(t, e, a) {
  var n = e.pendingProps,
    i = !1,
    l = (e.flags & 128) !== 0,
    s;
  if ((s = l) || (s = t !== null && t.memoizedState === null ? !1 : (Et.current & 2) !== 0), s && (i = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
    if (I) {
      if (i ? sn(e) : rn(e), (t = pt) ? (t = iy(t, Fe), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: xn !== null ? {
          id: ua,
          overflow: da
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = bg(t), a.return = e, e.child = a, Zt = e, pt = null)) : t = null, t === null) throw wn(e);
      return dd(t) ? e.lanes = 32 : e.lanes = 536870912, null;
    }
    var r = n.children;
    if (n = n.fallback, i) return rn(e), i = e.mode, r = oo({
      mode: "hidden",
      children: r
    }, i), n = Wn(n, i, a, null), r.return = e, n.return = e, r.sibling = n, e.child = r, n = e.child, n.memoizedState = nu(a), n.childLanes = iu(t, s, a), e.memoizedState = au, Yl(null, n);
    return sn(e), Xu(e, r);
  }
  var c = t.memoizedState;
  if (c !== null && (r = c.dehydrated, r !== null)) {
    if (l) e.flags & 256 ? (sn(e), e.flags &= -257, e = lu(t, e, a)) : e.memoizedState !== null ? (rn(e), e.child = t.child, e.flags |= 128, e = null) : (rn(e), r = n.fallback, i = e.mode, n = oo({
      mode: "visible",
      children: n.children
    }, i), r = Wn(r, i, a, null), r.flags |= 2, n.return = e, r.return = e, n.sibling = r, e.child = n, ni(e, t.child, null, a), n = e.child, n.memoizedState = nu(a), n.childLanes = iu(t, s, a), e.memoizedState = au, e = Yl(null, n));else if (sn(e), dd(r)) {
      if (s = r.nextSibling && r.nextSibling.dataset, s) var d = s.dgst;
      s = d, n = Error(B(419)), n.stack = "", n.digest = s, ms({
        value: n,
        source: null,
        stack: null
      }), e = lu(t, e, a);
    } else if (zt || rl(t, e, a, !1), s = (a & t.childLanes) !== 0, zt || s) {
      if (s = rt, s !== null && (n = Qh(s, a), n !== 0 && n !== c.retryLane)) throw c.retryLane = n, ci(t, n), de(s, t, n), Wd;
      ud(r) || mo(), e = lu(t, e, a);
    } else ud(r) ? (e.flags |= 192, e.child = t.child, e = null) : (t = c.treeContext, pt = je(r.nextSibling), Zt = e, I = !0, hn = null, Fe = !1, t !== null && xg(e, t), e = Xu(e, n.children), e.flags |= 4096);
    return e;
  }
  if (i) return rn(e), r = n.fallback, i = e.mode, c = t.child, d = c.sibling, n = Ma(c, {
    mode: "hidden",
    children: n.children
  }), n.subtreeFlags = c.subtreeFlags & 65011712, d !== null ? r = Ma(d, r) : (r = Wn(r, i, a, null), r.flags |= 2), r.return = e, n.return = e, n.sibling = r, e.child = n, Yl(null, n), n = e.child, r = t.child.memoizedState, r === null ? r = nu(a) : (i = r.cachePool, i !== null ? (c = Mt._currentValue, i = i.parent !== c ? {
    parent: c,
    pool: c
  } : i) : i = Cg(), r = {
    baseLanes: r.baseLanes | a,
    cachePool: i
  }), n.memoizedState = r, n.childLanes = iu(t, s, a), e.memoizedState = au, Yl(t.child, n);
  return sn(e), a = t.child, t = a.sibling, a = Ma(a, {
    mode: "visible",
    children: n.children
  }), a.return = e, a.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = a, e.memoizedState = null, a;
}
function Xu(t, e) {
  return e = oo({
    mode: "visible",
    children: e
  }, t.mode), e.return = t, t.child = e;
}
function oo(t, e) {
  return t = Ae(22, t, null, e), t.lanes = 0, t;
}
function lu(t, e, a) {
  return ni(e, t.child, null, a), t = Xu(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t;
}
function nh(t, e, a) {
  t.lanes |= e;
  var n = t.alternate;
  n !== null && (n.lanes |= e), Uu(t.return, e, a);
}
function su(t, e, a, n, i, l) {
  var s = t.memoizedState;
  s === null ? t.memoizedState = {
    isBackwards: e,
    rendering: null,
    renderingStartTime: 0,
    last: n,
    tail: a,
    tailMode: i,
    treeForkCount: l
  } : (s.isBackwards = e, s.rendering = null, s.renderingStartTime = 0, s.last = n, s.tail = a, s.tailMode = i, s.treeForkCount = l);
}
function mv(t, e, a) {
  var n = e.pendingProps,
    i = n.revealOrder,
    l = n.tail;
  n = n.children;
  var s = Et.current,
    r = (s & 2) !== 0;
  if (r ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, ct(Et, s), Yt(t, e, n, a), n = I ? fs : 0, !r && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
    if (t.tag === 13) t.memoizedState !== null && nh(t, a, e);else if (t.tag === 19) nh(t, a, e);else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break t;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === e) break t;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  switch (i) {
    case "forwards":
      a = e.child;
      for (i = null; a !== null;) t = a.alternate, t !== null && io(t) === null && (i = a), a = a.sibling;
      a = i, a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), su(e, !1, i, a, l, n);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      a = null, i = e.child;
      for (e.child = null; i !== null;) {
        if (t = i.alternate, t !== null && io(t) === null) {
          e.child = i;
          break;
        }
        t = i.sibling, i.sibling = a, a = i, i = t;
      }
      su(e, !0, a, null, l, n);
      break;
    case "together":
      su(e, !1, null, null, void 0, n);
      break;
    default:
      e.memoizedState = null;
  }
  return e.child;
}
function Fa(t, e, a) {
  if (t !== null && (e.dependencies = t.dependencies), Sn |= e.lanes, (a & e.childLanes) === 0) if (t !== null) {
    if (rl(t, e, a, !1), (a & e.childLanes) === 0) return null;
  } else return null;
  if (t !== null && e.child !== t.child) throw Error(B(153));
  if (e.child !== null) {
    t = e.child, a = Ma(t, t.pendingProps), e.child = a;
    for (a.return = e; t.sibling !== null;) t = t.sibling, a = a.sibling = Ma(t, t.pendingProps), a.return = e;
    a.sibling = null;
  }
  return e.child;
}
function Xd(t, e) {
  if ((t.lanes & e) !== 0) return !0;
  return t = t.dependencies, t !== null && eo(t) ? !0 : !1;
}
function uA(t, e, a) {
  switch (e.tag) {
    case 3:
      Ir(e, e.stateNode.containerInfo), ln(e, Mt, t.memoizedState.cache), ei();
      break;
    case 27:
    case 5:
      Su(e);
      break;
    case 4:
      Ir(e, e.stateNode.containerInfo);
      break;
    case 10:
      ln(e, e.type, e.memoizedProps.value);
      break;
    case 31:
      if (e.memoizedState !== null) return e.flags |= 128, Ku(e), null;
      break;
    case 13:
      var n = e.memoizedState;
      if (n !== null) {
        if (n.dehydrated !== null) return sn(e), e.flags |= 128, null;
        if ((a & e.child.childLanes) !== 0) return fv(t, e, a);
        return sn(e), t = Fa(t, e, a), t !== null ? t.sibling : null;
      }
      sn(e);
      break;
    case 19:
      var i = (t.flags & 128) !== 0;
      if (n = (a & e.childLanes) !== 0, n || (rl(t, e, a, !1), n = (a & e.childLanes) !== 0), i) {
        if (n) return mv(t, e, a);
        e.flags |= 128;
      }
      if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ct(Et, Et.current), n) break;else return null;
    case 22:
      return e.lanes = 0, dv(t, e, a, e.pendingProps);
    case 24:
      ln(e, Mt, t.memoizedState.cache);
  }
  return Fa(t, e, a);
}
function pv(t, e, a) {
  if (t !== null) {
    if (t.memoizedProps !== e.pendingProps) zt = !0;else {
      if (!Xd(t, a) && (e.flags & 128) === 0) return zt = !1, uA(t, e, a);
      zt = (t.flags & 131072) !== 0 ? !0 : !1;
    }
  } else zt = !1, I && (e.flags & 1048576) !== 0 && Ag(e, fs, e.index);
  switch (e.lanes = 0, e.tag) {
    case 16:
      t: {
        var n = e.pendingProps;
        if (t = Vn(e.elementType), e.type = t, typeof t === "function") Dd(t) ? (n = li(t, n), e.tag = 1, e = eh(null, e, t, n, a)) : (e.tag = 0, e = Wu(null, e, t, n, a));else {
          if (t !== void 0 && t !== null) {
            var i = t.$$typeof;
            if (i === hd) {
              e.tag = 11, e = Xp(null, e, t, n, a);
              break t;
            } else if (i === gd) {
              e.tag = 14, e = $p(null, e, t, n, a);
              break t;
            }
          }
          throw e = wu(t) || t, Error(B(306, e, ""));
        }
      }
      return e;
    case 0:
      return Wu(t, e, e.type, e.pendingProps, a);
    case 1:
      return n = e.type, i = li(n, e.pendingProps), eh(t, e, n, i, a);
    case 3:
      t: {
        if (Ir(e, e.stateNode.containerInfo), t === null) throw Error(B(387));
        n = e.pendingProps;
        var l = e.memoizedState;
        i = l.element, Hu(t, e), es(e, n, null, a);
        var s = e.memoizedState;
        if (n = s.cache, ln(e, Mt, n), n !== l.cache && Lu(e, [Mt], a, !0), ts(), n = s.element, l.isDehydrated) {
          if (l = {
            element: n,
            isDehydrated: !1,
            cache: s.cache
          }, e.updateQueue.baseState = l, e.memoizedState = l, e.flags & 256) {
            e = ah(t, e, n, a);
            break t;
          } else if (n !== i) {
            i = Le(Error(B(424)), e), ms(i), e = ah(t, e, n, a);
            break t;
          } else {
            switch (t = e.stateNode.containerInfo, t.nodeType) {
              case 9:
                t = t.body;
                break;
              default:
                t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
            }
            pt = je(t.firstChild), Zt = e, I = !0, hn = null, Fe = !0, a = Bg(e, null, n, a);
            for (e.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
          }
        } else {
          if (ei(), n === i) {
            e = Fa(t, e, a);
            break t;
          }
          Yt(t, e, n, a);
        }
        e = e.child;
      }
      return e;
    case 26:
      return qr(t, e), t === null ? (a = Ch(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : I || (a = e.type, t = e.pendingProps, n = vo(pn.current).createElement(a), n[Vt] = e, n[fe] = t, Wt(n, a, t), Ht(n), e.stateNode = n) : e.memoizedState = Ch(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
    case 27:
      return Su(e), t === null && I && (n = e.stateNode = ly(e.type, e.pendingProps, pn.current), Zt = e, Fe = !0, i = pt, Bn(e.type) ? (fd = i, pt = je(n.firstChild)) : pt = i), Yt(t, e, e.pendingProps.children, a), qr(t, e), t === null && (e.flags |= 4194304), e.child;
    case 5:
      if (t === null && I) {
        if (i = n = pt) n = LA(n, e.type, e.pendingProps, Fe), n !== null ? (e.stateNode = n, Zt = e, pt = je(n.firstChild), Fe = !1, i = !0) : i = !1;
        i || wn(e);
      }
      return Su(e), i = e.type, l = e.pendingProps, s = t !== null ? t.memoizedProps : null, n = l.children, od(i, l) ? n = null : s !== null && od(i, s) && (e.flags |= 32), e.memoizedState !== null && (i = Ud(t, e, J9, null, null, a), bs._currentValue = i), qr(t, e), Yt(t, e, n, a), e.child;
    case 6:
      if (t === null && I) {
        if (t = a = pt) a = FA(a, e.pendingProps, Fe), a !== null ? (e.stateNode = a, Zt = e, pt = null, t = !0) : t = !1;
        t || wn(e);
      }
      return null;
    case 13:
      return fv(t, e, a);
    case 4:
      return Ir(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = ni(e, null, n, a) : Yt(t, e, n, a), e.child;
    case 11:
      return Xp(t, e, e.type, e.pendingProps, a);
    case 7:
      return Yt(t, e, e.pendingProps, a), e.child;
    case 8:
      return Yt(t, e, e.pendingProps.children, a), e.child;
    case 12:
      return Yt(t, e, e.pendingProps.children, a), e.child;
    case 10:
      return n = e.pendingProps, ln(e, e.type, n.value), Yt(t, e, n.children, a), e.child;
    case 9:
      return i = e.type._context, n = e.pendingProps.children, ai(e), i = It(i), n = n(i), e.flags |= 1, Yt(t, e, n, a), e.child;
    case 14:
      return $p(t, e, e.type, e.pendingProps, a);
    case 15:
      return uv(t, e, e.type, e.pendingProps, a);
    case 19:
      return mv(t, e, a);
    case 31:
      return cA(t, e, a);
    case 22:
      return dv(t, e, a, e.pendingProps);
    case 24:
      return ai(e), n = It(Mt), t === null ? (i = Td(), i === null && (i = rt, l = Od(), i.pooledCache = l, l.refCount++, l !== null && (i.pooledCacheLanes |= a), i = l), e.memoizedState = {
        parent: n,
        cache: i
      }, zd(e), ln(e, Mt, i)) : ((t.lanes & a) !== 0 && (Hu(t, e), es(e, null, null, a), ts()), i = t.memoizedState, l = e.memoizedState, i.parent !== n ? (i = {
        parent: n,
        cache: n
      }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), ln(e, Mt, n)) : (n = l.cache, ln(e, Mt, n), n !== i.cache && Lu(e, [Mt], a, !0))), Yt(t, e, e.pendingProps.children, a), e.child;
    case 29:
      throw e.pendingProps;
  }
  throw Error(B(156, e.tag));
}
function Sa(t) {
  t.flags |= 4;
}
function ru(t, e, a, n, i) {
  if (e = (t.mode & 32) !== 0) e = !1;
  if (e) {
    if (t.flags |= 16777216, (i & 335544128) === i) if (t.stateNode.complete) t.flags |= 8192;else if (Lv()) t.flags |= 8192;else throw $n = ao, Md;
  } else t.flags &= -16777217;
}
function ih(t, e) {
  if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;else if (t.flags |= 16777216, !oy(e)) if (Lv()) t.flags |= 8192;else throw $n = ao, Md;
}
function Br(t, e) {
  e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? qh() : 536870912, t.lanes |= e, el |= e);
}
function Ul(t, e) {
  if (!I) switch (t.tailMode) {
    case "hidden":
      e = t.tail;
      for (var a = null; e !== null;) e.alternate !== null && (a = e), e = e.sibling;
      a === null ? t.tail = null : a.sibling = null;
      break;
    case "collapsed":
      a = t.tail;
      for (var n = null; a !== null;) a.alternate !== null && (n = a), a = a.sibling;
      n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
  }
}
function mt(t) {
  var e = t.alternate !== null && t.alternate.child === t.child,
    a = 0,
    n = 0;
  if (e) for (var i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = t, i = i.sibling;else for (i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = t, i = i.sibling;
  return t.subtreeFlags |= n, t.childLanes = a, e;
}
function dA(t, e, a) {
  var n = e.pendingProps;
  switch (kd(e), e.tag) {
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return mt(e), null;
    case 1:
      return mt(e), null;
    case 3:
      if (a = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), za(Mt), Wi(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), t === null || t.child === null) Ei(e) ? Sa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Jc());
      return mt(e), null;
    case 26:
      var {
        type: i,
        memoizedState: l
      } = e;
      return t === null ? (Sa(e), l !== null ? (mt(e), ih(e, l)) : (mt(e), ru(e, i, null, n, a))) : l ? l !== t.memoizedState ? (Sa(e), mt(e), ih(e, l)) : (mt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Sa(e), mt(e), ru(e, i, t, n, a)), null;
    case 27:
      if (Wr(e), a = pn.current, i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && Sa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return mt(e), null;
        }
        t = ma.current, Ei(e) ? Mp(e, t) : (t = ly(i, n, a), e.stateNode = t, Sa(e));
      }
      return mt(e), null;
    case 5:
      if (Wr(e), i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && Sa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return mt(e), null;
        }
        if (l = ma.current, Ei(e)) Mp(e, l);else {
          var s = vo(pn.current);
          switch (l) {
            case 1:
              l = s.createElementNS("http://www.w3.org/2000/svg", i);
              break;
            case 2:
              l = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
              break;
            default:
              switch (i) {
                case "svg":
                  l = s.createElementNS("http://www.w3.org/2000/svg", i);
                  break;
                case "math":
                  l = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                  break;
                case "script":
                  l = s.createElement("div"), __tunnel.setInnerHTML(l, "<script><\/script>", "innerHTML"), l = l.removeChild(l.firstChild);
                  break;
                case "select":
                  l = typeof n.is === "string" ? s.createElement("select", {
                    is: n.is
                  }) : s.createElement("select"), n.multiple ? l.multiple = !0 : n.size && (l.size = n.size);
                  break;
                default:
                  l = typeof n.is === "string" ? s.createElement(i, {
                    is: n.is
                  }) : s.createElement(i);
              }
          }
          l[Vt] = e, l[fe] = n;
          t: for (s = e.child; s !== null;) {
            if (s.tag === 5 || s.tag === 6) l.appendChild(s.stateNode);else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
              s.child.return = s, s = s.child;
              continue;
            }
            if (s === e) break t;
            for (; s.sibling === null;) {
              if (s.return === null || s.return === e) break t;
              s = s.return;
            }
            s.sibling.return = s.return, s = s.sibling;
          }
          e.stateNode = l;
          t: switch (Wt(l, i, n), i) {
            case "button":
            case "input":
            case "select":
            case "textarea":
              n = !!n.autoFocus;
              break t;
            case "img":
              n = !0;
              break t;
            default:
              n = !1;
          }
          n && Sa(e);
        }
      }
      return mt(e), ru(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
    case 6:
      if (t && e.stateNode != null) t.memoizedProps !== n && Sa(e);else {
        if (typeof n !== "string" && e.stateNode === null) throw Error(B(166));
        if (t = pn.current, Ei(e)) {
          if (t = e.stateNode, a = e.memoizedProps, n = null, i = Zt, i !== null) switch (i.tag) {
            case 27:
            case 5:
              n = i.memoizedProps;
          }
          t[Vt] = e, t = t.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || ey(t.nodeValue, a) ? !0 : !1, t || wn(e, !0);
        } else t = vo(t).createTextNode(n), t[Vt] = e, e.stateNode = t;
      }
      return mt(e), null;
    case 31:
      if (a = e.memoizedState, t === null || t.memoizedState !== null) {
        if (n = Ei(e), a !== null) {
          if (t === null) {
            if (!n) throw Error(B(318));
            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(557));
            t[Vt] = e;
          } else ei(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          mt(e), t = !1;
        } else a = Jc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
        if (!t) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
        if ((e.flags & 128) !== 0) throw Error(B(558));
      }
      return mt(e), null;
    case 13:
      if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
        if (i = Ei(e), n !== null && n.dehydrated !== null) {
          if (t === null) {
            if (!i) throw Error(B(318));
            if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(B(317));
            i[Vt] = e;
          } else ei(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          mt(e), i = !1;
        } else i = Jc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
        if (!i) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
      }
      if (be(e), (e.flags & 128) !== 0) return e.lanes = a, e;
      return a = n !== null, t = t !== null && t.memoizedState !== null, a && (n = e.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== i && (n.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Br(e, e.updateQueue), mt(e), null;
    case 4:
      return Wi(), t === null && Pv(e.stateNode.containerInfo), mt(e), null;
    case 10:
      return za(e.type), mt(e), null;
    case 19:
      if (qt(Et), n = e.memoizedState, n === null) return mt(e), null;
      if (i = (e.flags & 128) !== 0, l = n.rendering, l === null) {
        if (i) Ul(n, !1);else {
          if (wt !== 0 || t !== null && (t.flags & 128) !== 0) for (t = e.child; t !== null;) {
            if (l = io(t), l !== null) {
              e.flags |= 128, Ul(n, !1), t = l.updateQueue, e.updateQueue = t, Br(e, t), e.subtreeFlags = 0, t = a;
              for (a = e.child; a !== null;) yg(a, t), a = a.sibling;
              return ct(Et, Et.current & 1 | 2), I && Da(e, n.treeForkCount), e.child;
            }
            t = t.sibling;
          }
          n.tail !== null && we() > uo && (e.flags |= 128, i = !0, Ul(n, !1), e.lanes = 4194304);
        }
      } else {
        if (!i) if (t = io(l), t !== null) {
          if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, Br(e, t), Ul(n, !0), n.tail === null && n.tailMode === "hidden" && !l.alternate && !I) return mt(e), null;
        } else 2 * we() - n.renderingStartTime > uo && a !== 536870912 && (e.flags |= 128, i = !0, Ul(n, !1), e.lanes = 4194304);
        n.isBackwards ? (l.sibling = e.child, e.child = l) : (t = n.last, t !== null ? t.sibling = l : e.child = l, n.last = l);
      }
      if (n.tail !== null) return t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = we(), t.sibling = null, a = Et.current, ct(Et, i ? a & 1 | 2 : a & 1), I && Da(e, n.treeForkCount), t;
      return mt(e), null;
    case 22:
    case 23:
      return be(e), Gd(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (mt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : mt(e), a = e.updateQueue, a !== null && Br(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048), t !== null && qt(Xn), null;
    case 24:
      return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), za(Mt), mt(e), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(B(156, e.tag));
}
function fA(t, e) {
  switch (kd(e), e.tag) {
    case 1:
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 3:
      return za(Mt), Wi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
    case 26:
    case 27:
    case 5:
      return Wr(e), null;
    case 31:
      if (e.memoizedState !== null) {
        if (be(e), e.alternate === null) throw Error(B(340));
        ei();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 13:
      if (be(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
        if (e.alternate === null) throw Error(B(340));
        ei();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 19:
      return qt(Et), null;
    case 4:
      return Wi(), null;
    case 10:
      return za(e.type), null;
    case 22:
    case 23:
      return be(e), Gd(), t !== null && qt(Xn), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 24:
      return za(Mt), null;
    case 25:
      return null;
    default:
      return null;
  }
}
function hv(t, e) {
  switch (kd(e), e.tag) {
    case 3:
      za(Mt), Wi();
      break;
    case 26:
    case 27:
    case 5:
      Wr(e);
      break;
    case 4:
      Wi();
      break;
    case 31:
      e.memoizedState !== null && be(e);
      break;
    case 13:
      be(e);
      break;
    case 19:
      qt(Et);
      break;
    case 10:
      za(e.type);
      break;
    case 22:
    case 23:
      be(e), Gd(), t !== null && qt(Xn);
      break;
    case 24:
      za(Mt);
  }
}
function ks(t, e) {
  try {
    var a = e.updateQueue,
      n = a !== null ? a.lastEffect : null;
    if (n !== null) {
      var i = n.next;
      a = i;
      do {
        if ((a.tag & t) === t) {
          n = void 0;
          var l = a.create,
            s = a.inst;
          n = l(), s.destroy = n;
        }
        a = a.next;
      } while (a !== i);
    }
  } catch (r) {
    it(e, e.return, r);
  }
}
function Cn(t, e, a) {
  try {
    var n = e.updateQueue,
      i = n !== null ? n.lastEffect : null;
    if (i !== null) {
      var l = i.next;
      n = l;
      do {
        if ((n.tag & t) === t) {
          var s = n.inst,
            r = s.destroy;
          if (r !== void 0) {
            s.destroy = void 0, i = e;
            var c = a,
              d = r;
            try {
              d();
            } catch (f) {
              it(i, c, f);
            }
          }
        }
        n = n.next;
      } while (n !== l);
    }
  } catch (f) {
    it(e, e.return, f);
  }
}
function gv(t) {
  var e = t.updateQueue;
  if (e !== null) {
    var a = t.stateNode;
    try {
      Dg(e, a);
    } catch (n) {
      it(t, t.return, n);
    }
  }
}
function vv(t, e, a) {
  a.props = li(t.type, t.memoizedProps), a.state = t.memoizedState;
  try {
    a.componentWillUnmount();
  } catch (n) {
    it(t, e, n);
  }
}
function ns(t, e) {
  try {
    var a = t.ref;
    if (a !== null) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          var n = t.stateNode;
          break;
        case 30:
          n = t.stateNode;
          break;
        default:
          n = t.stateNode;
      }
      typeof a === "function" ? t.refCleanup = a(n) : a.current = n;
    }
  } catch (i) {
    it(t, e, i);
  }
}
function fa(t, e) {
  var a = t.ref,
    n = t.refCleanup;
  if (a !== null) if (typeof n === "function") try {
    n();
  } catch (i) {
    it(t, e, i);
  } finally {
    t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
  } else if (typeof a === "function") try {
    a(null);
  } catch (i) {
    it(t, e, i);
  } else a.current = null;
}
function yv(t) {
  var {
    type: e,
    memoizedProps: a,
    stateNode: n
  } = t;
  try {
    t: switch (e) {
      case "button":
      case "input":
      case "select":
      case "textarea":
        a.autoFocus && n.focus();
        break t;
      case "img":
        a.src ? __tunnel.setUrlProp(n, "src", a.src) : a.srcSet && __tunnel.setUrlProp(n, "srcset", a.srcSet);
    }
  } catch (i) {
    it(t, t.return, i);
  }
}
function ou(t, e, a) {
  try {
    var n = t.stateNode;
    TA(n, t.type, a, e), n[fe] = e;
  } catch (i) {
    it(t, t.return, i);
  }
}
function bv(t) {
  return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Bn(t.type) || t.tag === 4;
}
function cu(t) {
  t: for (;;) {
    for (; t.sibling === null;) {
      if (t.return === null || bv(t.return)) return null;
      t = t.return;
    }
    t.sibling.return = t.return;
    for (t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
      if (t.tag === 27 && Bn(t.type)) continue t;
      if (t.flags & 2) continue t;
      if (t.child === null || t.tag === 4) continue t;else t.child.return = t, t = t.child;
    }
    if (!(t.flags & 2)) return t.stateNode;
  }
}
function $u(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a !== null && a !== void 0 || e.onclick !== null || (e.onclick = Oa));else if (n !== 4 && (n === 27 && Bn(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null)) for ($u(t, e, a), t = t.sibling; t !== null;) $u(t, e, a), t = t.sibling;
}
function co(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);else if (n !== 4 && (n === 27 && Bn(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (co(t, e, a), t = t.sibling; t !== null;) co(t, e, a), t = t.sibling;
}
function Av(t) {
  var {
    stateNode: e,
    memoizedProps: a
  } = t;
  try {
    for (var n = t.type, i = e.attributes; i.length;) e.removeAttributeNode(i[0]);
    Wt(e, n, a), e[Vt] = t, e[fe] = a;
  } catch (l) {
    it(t, t.return, l);
  }
}
var Na = !1,
  Tt = !1,
  uu = !1,
  lh = typeof WeakSet === "function" ? WeakSet : Set,
  Ft = null;
function mA(t, e) {
  if (t = t.containerInfo, sd = xo, t = ug(t), Ed(t)) {
    if ("selectionStart" in t) var a = {
      start: t.selectionStart,
      end: t.selectionEnd
    };else t: {
      a = (a = t.ownerDocument) && a.defaultView || window;
      var n = a.getSelection && a.getSelection();
      if (n && n.rangeCount !== 0) {
        a = n.anchorNode;
        var i = n.anchorOffset,
          l = n.focusNode;
        n = n.focusOffset;
        try {
          a.nodeType, l.nodeType;
        } catch (b) {
          a = null;
          break t;
        }
        var s = 0,
          r = -1,
          c = -1,
          d = 0,
          f = 0,
          h = t,
          m = null;
        e: for (;;) {
          for (var g;;) {
            if (h !== a || i !== 0 && h.nodeType !== 3 || (r = s + i), h !== l || n !== 0 && h.nodeType !== 3 || (c = s + n), h.nodeType === 3 && (s += h.nodeValue.length), (g = h.firstChild) === null) break;
            m = h, h = g;
          }
          for (;;) {
            if (h === t) break e;
            if (m === a && ++d === i && (r = s), m === l && ++f === n && (c = s), (g = h.nextSibling) !== null) break;
            h = m, m = h.parentNode;
          }
          h = g;
        }
        a = r === -1 || c === -1 ? null : {
          start: r,
          end: c
        };
      } else a = null;
    }
    a = a || {
      start: 0,
      end: 0
    };
  } else a = null;
  rd = {
    focusedElem: t,
    selectionRange: a
  }, xo = !1;
  for (Ft = e; Ft !== null;) if (e = Ft, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Ft = t;else for (; Ft !== null;) {
    switch (e = Ft, l = e.alternate, t = e.flags, e.tag) {
      case 0:
        if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null)) for (a = 0; a < t.length; a++) i = t[a], i.ref.impl = i.nextImpl;
        break;
      case 11:
      case 15:
        break;
      case 1:
        if ((t & 1024) !== 0 && l !== null) {
          t = void 0, a = e, i = l.memoizedProps, l = l.memoizedState, n = a.stateNode;
          try {
            var A = li(a.type, i);
            t = n.getSnapshotBeforeUpdate(A, l), n.__reactInternalSnapshotBeforeUpdate = t;
          } catch (b) {
            it(a, a.return, b);
          }
        }
        break;
      case 3:
        if ((t & 1024) !== 0) {
          if (t = e.stateNode.containerInfo, a = t.nodeType, a === 9) cd(t);else if (a === 1) switch (t.nodeName) {
            case "HEAD":
            case "HTML":
            case "BODY":
              cd(t);
              break;
            default:
              t.textContent = "";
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
      default:
        if ((t & 1024) !== 0) throw Error(B(163));
    }
    if (t = e.sibling, t !== null) {
      t.return = e.return, Ft = t;
      break;
    }
    Ft = e.return;
  }
}
function xv(t, e, a) {
  var n = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 15:
      Ba(t, a), n & 4 && ks(5, a);
      break;
    case 1:
      if (Ba(t, a), n & 4) if (t = a.stateNode, e === null) try {
        t.componentDidMount();
      } catch (s) {
        it(a, a.return, s);
      } else {
        var i = li(a.type, e.memoizedProps);
        e = e.memoizedState;
        try {
          t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate);
        } catch (s) {
          it(a, a.return, s);
        }
      }
      n & 64 && gv(a), n & 512 && ns(a, a.return);
      break;
    case 3:
      if (Ba(t, a), n & 64 && (t = a.updateQueue, t !== null)) {
        if (e = null, a.child !== null) switch (a.child.tag) {
          case 27:
          case 5:
            e = a.child.stateNode;
            break;
          case 1:
            e = a.child.stateNode;
        }
        try {
          Dg(t, e);
        } catch (s) {
          it(a, a.return, s);
        }
      }
      break;
    case 27:
      e === null && n & 4 && Av(a);
    case 26:
    case 5:
      Ba(t, a), e === null && n & 4 && yv(a), n & 512 && ns(a, a.return);
      break;
    case 12:
      Ba(t, a);
      break;
    case 31:
      Ba(t, a), n & 4 && Sv(t, a);
      break;
    case 13:
      Ba(t, a), n & 4 && Ev(t, a), n & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = wA.bind(null, a), HA(t, a))));
      break;
    case 22:
      if (n = a.memoizedState !== null || Na, !n) {
        e = e !== null && e.memoizedState !== null || Tt, i = Na;
        var l = Tt;
        Na = n, (Tt = e) && !l ? _a(t, a, (a.subtreeFlags & 8772) !== 0) : Ba(t, a), Na = i, Tt = l;
      }
      break;
    case 30:
      break;
    default:
      Ba(t, a);
  }
}
function wv(t) {
  var e = t.alternate;
  e !== null && (t.alternate = null, wv(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && bd(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
}
var vt = null,
  ce = !1;
function Ea(t, e, a) {
  for (a = a.child; a !== null;) Cv(t, e, a), a = a.sibling;
}
function Cv(t, e, a) {
  if (Ce && typeof Ce.onCommitFiberUnmount === "function") try {
    Ce.onCommitFiberUnmount(Cs, a);
  } catch (l) {}
  switch (a.tag) {
    case 26:
      Tt || fa(a, e), Ea(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
      break;
    case 27:
      Tt || fa(a, e);
      var n = vt,
        i = ce;
      Bn(a.type) && (vt = a.stateNode, ce = !1), Ea(t, e, a), rs(a.stateNode), vt = n, ce = i;
      break;
    case 5:
      Tt || fa(a, e);
    case 6:
      if (n = vt, i = ce, vt = null, Ea(t, e, a), vt = n, ce = i, vt !== null) if (ce) try {
        (vt.nodeType === 9 ? vt.body : vt.nodeName === "HTML" ? vt.ownerDocument.body : vt).removeChild(a.stateNode);
      } catch (l) {
        it(a, e, l);
      } else try {
        vt.removeChild(a.stateNode);
      } catch (l) {
        it(a, e, l);
      }
      break;
    case 18:
      vt !== null && (ce ? (t = vt, yh(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), ll(t)) : yh(vt, a.stateNode));
      break;
    case 4:
      n = vt, i = ce, vt = a.stateNode.containerInfo, ce = !0, Ea(t, e, a), vt = n, ce = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      Cn(2, a, e), Tt || Cn(4, a, e), Ea(t, e, a);
      break;
    case 1:
      Tt || (fa(a, e), n = a.stateNode, typeof n.componentWillUnmount === "function" && vv(a, e, n)), Ea(t, e, a);
      break;
    case 21:
      Ea(t, e, a);
      break;
    case 22:
      Tt = (n = Tt) || a.memoizedState !== null, Ea(t, e, a), Tt = n;
      break;
    default:
      Ea(t, e, a);
  }
}
function Sv(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
    t = t.dehydrated;
    try {
      ll(t);
    } catch (a) {
      it(e, e.return, a);
    }
  }
}
function Ev(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
    ll(t);
  } catch (a) {
    it(e, e.return, a);
  }
}
function pA(t) {
  switch (t.tag) {
    case 31:
    case 13:
    case 19:
      var e = t.stateNode;
      return e === null && (e = t.stateNode = new lh()), e;
    case 22:
      return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new lh()), e;
    default:
      throw Error(B(435, t.tag));
  }
}
function _r(t, e) {
  var a = pA(t);
  e.forEach(function (n) {
    if (!a.has(n)) {
      a.add(n);
      var i = CA.bind(null, t, n);
      n.then(i, i);
    }
  });
}
function re(t, e) {
  var a = e.deletions;
  if (a !== null) for (var n = 0; n < a.length; n++) {
    var i = a[n],
      l = t,
      s = e,
      r = s;
    t: for (; r !== null;) {
      switch (r.tag) {
        case 27:
          if (Bn(r.type)) {
            vt = r.stateNode, ce = !1;
            break t;
          }
          break;
        case 5:
          vt = r.stateNode, ce = !1;
          break t;
        case 3:
        case 4:
          vt = r.stateNode.containerInfo, ce = !0;
          break t;
      }
      r = r.return;
    }
    if (vt === null) throw Error(B(160));
    Cv(l, s, i), vt = null, ce = !1, l = i.alternate, l !== null && (l.return = null), i.return = null;
  }
  if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) Bv(e, t), e = e.sibling;
}
var $e = null;
function Bv(t, e) {
  var a = t.alternate,
    n = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      re(e, t), oe(t), n & 4 && (Cn(3, t, t.return), ks(3, t), Cn(5, t, t.return));
      break;
    case 1:
      re(e, t), oe(t), n & 512 && (Tt || a === null || fa(a, a.return)), n & 64 && Na && (t = t.updateQueue, t !== null && (n = t.callbacks, n !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
      break;
    case 26:
      var i = $e;
      if (re(e, t), oe(t), n & 512 && (Tt || a === null || fa(a, a.return)), n & 4) {
        var l = a !== null ? a.memoizedState : null;
        if (n = t.memoizedState, a === null) {
          if (n === null) {
            if (t.stateNode === null) {
              t: {
                n = t.type, a = t.memoizedProps, i = i.ownerDocument || i;
                e: switch (n) {
                  case "title":
                    if (l = i.getElementsByTagName("title")[0], !l || l[Bs] || l[Vt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) l = i.createElement(n), i.head.insertBefore(l, i.querySelector("head > title"));
                    Wt(l, n, a), l[Vt] = t, Ht(l), n = l;
                    break t;
                  case "link":
                    var s = Eh("link", "href", i).get(n + (a.href || ""));
                    if (s) {
                      for (var r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Wt(l, n, a), i.head.appendChild(l);
                    break;
                  case "meta":
                    if (s = Eh("meta", "content", i).get(n + (a.content || ""))) {
                      for (r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Wt(l, n, a), i.head.appendChild(l);
                    break;
                  default:
                    throw Error(B(468, n));
                }
                l[Vt] = t, Ht(l), n = l;
              }
              t.stateNode = n;
            } else Bh(i, t.type, t.stateNode);
          } else t.stateNode = Sh(i, n, t.memoizedProps);
        } else l !== n ? (l === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : l.count--, n === null ? Bh(i, t.type, t.stateNode) : Sh(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && ou(t, t.memoizedProps, a.memoizedProps);
      }
      break;
    case 27:
      re(e, t), oe(t), n & 512 && (Tt || a === null || fa(a, a.return)), a !== null && n & 4 && ou(t, t.memoizedProps, a.memoizedProps);
      break;
    case 5:
      if (re(e, t), oe(t), n & 512 && (Tt || a === null || fa(a, a.return)), t.flags & 32) {
        i = t.stateNode;
        try {
          $i(i, "");
        } catch (A) {
          it(t, t.return, A);
        }
      }
      n & 4 && t.stateNode != null && (i = t.memoizedProps, ou(t, i, a !== null ? a.memoizedProps : i)), n & 1024 && (uu = !0);
      break;
    case 6:
      if (re(e, t), oe(t), n & 4) {
        if (t.stateNode === null) throw Error(B(162));
        n = t.memoizedProps, a = t.stateNode;
        try {
          a.nodeValue = n;
        } catch (A) {
          it(t, t.return, A);
        }
      }
      break;
    case 3:
      if (Qr = null, i = $e, $e = yo(e.containerInfo), re(e, t), $e = i, oe(t), n & 4 && a !== null && a.memoizedState.isDehydrated) try {
        ll(e.containerInfo);
      } catch (A) {
        it(t, t.return, A);
      }
      uu && (uu = !1, _v(t));
      break;
    case 4:
      n = $e, $e = yo(t.stateNode.containerInfo), re(e, t), oe(t), $e = n;
      break;
    case 12:
      re(e, t), oe(t);
      break;
    case 31:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, _r(t, n)));
      break;
    case 13:
      re(e, t), oe(t), t.child.flags & 8192 && t.memoizedState !== null !== (a !== null && a.memoizedState !== null) && (Go = we()), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, _r(t, n)));
      break;
    case 22:
      i = t.memoizedState !== null;
      var c = a !== null && a.memoizedState !== null,
        d = Na,
        f = Tt;
      if (Na = d || i, Tt = f || c, re(e, t), Tt = f, Na = d, oe(t), n & 8192) t: for (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, i && (a === null || c || Na || Tt || Zn(t)), a = null, e = t;;) {
        if (e.tag === 5 || e.tag === 26) {
          if (a === null) {
            c = a = e;
            try {
              if (l = c.stateNode, i) s = __tunnel.getStyle(l), typeof s.setProperty === "function" ? s.setProperty("display", "none", "important") : s.display = "none";else {
                r = c.stateNode;
                var h = __tunnel.getStyle(c.memoizedProps),
                  m = h !== void 0 && h !== null && h.hasOwnProperty("display") ? h.display : null;
                __tunnel.setStyle(r, "display", m == null || typeof m === "boolean" ? "" : ("" + m).trim());
              }
            } catch (A) {
              it(c, c.return, A);
            }
          }
        } else if (e.tag === 6) {
          if (a === null) {
            c = e;
            try {
              c.stateNode.nodeValue = i ? "" : c.memoizedProps;
            } catch (A) {
              it(c, c.return, A);
            }
          }
        } else if (e.tag === 18) {
          if (a === null) {
            c = e;
            try {
              var g = c.stateNode;
              i ? bh(g, !0) : bh(c.stateNode, !1);
            } catch (A) {
              it(c, c.return, A);
            }
          }
        } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break t;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break t;
          a === e && (a = null), e = e.return;
        }
        a === e && (a = null), e.sibling.return = e.return, e = e.sibling;
      }
      n & 4 && (n = t.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, _r(t, a))));
      break;
    case 19:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, _r(t, n)));
      break;
    case 30:
      break;
    case 21:
      break;
    default:
      re(e, t), oe(t);
  }
}
function oe(t) {
  var e = t.flags;
  if (e & 2) {
    try {
      for (var a, n = t.return; n !== null;) {
        if (bv(n)) {
          a = n;
          break;
        }
        n = n.return;
      }
      if (a == null) throw Error(B(160));
      switch (a.tag) {
        case 27:
          var i = a.stateNode,
            l = cu(t);
          co(t, l, i);
          break;
        case 5:
          var s = a.stateNode;
          a.flags & 32 && ($i(s, ""), a.flags &= -33);
          var r = cu(t);
          co(t, r, s);
          break;
        case 3:
        case 4:
          var c = a.stateNode.containerInfo,
            d = cu(t);
          $u(t, d, c);
          break;
        default:
          throw Error(B(161));
      }
    } catch (f) {
      it(t, t.return, f);
    }
    t.flags &= -3;
  }
  e & 4096 && (t.flags &= -4097);
}
function _v(t) {
  if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
    var e = t;
    _v(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
  }
}
function Ba(t, e) {
  if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) xv(t, e.alternate, e), e = e.sibling;
}
function Zn(t) {
  for (t = t.child; t !== null;) {
    var e = t;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Cn(4, e, e.return), Zn(e);
        break;
      case 1:
        fa(e, e.return);
        var a = e.stateNode;
        typeof a.componentWillUnmount === "function" && vv(e, e.return, a), Zn(e);
        break;
      case 27:
        rs(e.stateNode);
      case 26:
      case 5:
        fa(e, e.return), Zn(e);
        break;
      case 22:
        e.memoizedState === null && Zn(e);
        break;
      case 30:
        Zn(e);
        break;
      default:
        Zn(e);
    }
    t = t.sibling;
  }
}
function _a(t, e, a) {
  a = a && (e.subtreeFlags & 8772) !== 0;
  for (e = e.child; e !== null;) {
    var n = e.alternate,
      i = t,
      l = e,
      s = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        _a(i, l, a), ks(4, l);
        break;
      case 1:
        if (_a(i, l, a), n = l, i = n.stateNode, typeof i.componentDidMount === "function") try {
          i.componentDidMount();
        } catch (d) {
          it(n, n.return, d);
        }
        if (n = l, i = n.updateQueue, i !== null) {
          var r = n.stateNode;
          try {
            var c = i.shared.hiddenCallbacks;
            if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) _g(c[i], r);
          } catch (d) {
            it(n, n.return, d);
          }
        }
        a && s & 64 && gv(l), ns(l, l.return);
        break;
      case 27:
        Av(l);
      case 26:
      case 5:
        _a(i, l, a), a && n === null && s & 4 && yv(l), ns(l, l.return);
        break;
      case 12:
        _a(i, l, a);
        break;
      case 31:
        _a(i, l, a), a && s & 4 && Sv(i, l);
        break;
      case 13:
        _a(i, l, a), a && s & 4 && Ev(i, l);
        break;
      case 22:
        l.memoizedState === null && _a(i, l, a), ns(l, l.return);
        break;
      case 30:
        break;
      default:
        _a(i, l, a);
    }
    e = e.sibling;
  }
}
function $d(t, e) {
  var a = null;
  t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Ds(a));
}
function Jd(t, e) {
  t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ds(t));
}
function Xe(t, e, a, n) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Dv(t, e, a, n), e = e.sibling;
}
function Dv(t, e, a, n) {
  var i = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 15:
      Xe(t, e, a, n), i & 2048 && ks(9, e);
      break;
    case 1:
      Xe(t, e, a, n);
      break;
    case 3:
      Xe(t, e, a, n), i & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ds(t)));
      break;
    case 12:
      if (i & 2048) {
        Xe(t, e, a, n), t = e.stateNode;
        try {
          var l = e.memoizedProps,
            s = l.id,
            r = l.onPostCommit;
          typeof r === "function" && r(s, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0);
        } catch (c) {
          it(e, e.return, c);
        }
      } else Xe(t, e, a, n);
      break;
    case 31:
      Xe(t, e, a, n);
      break;
    case 13:
      Xe(t, e, a, n);
      break;
    case 23:
      break;
    case 22:
      l = e.stateNode, s = e.alternate, e.memoizedState !== null ? l._visibility & 2 ? Xe(t, e, a, n) : is(t, e) : l._visibility & 2 ? Xe(t, e, a, n) : (l._visibility |= 2, _i(t, e, a, n, (e.subtreeFlags & 10256) !== 0 || !1)), i & 2048 && $d(s, e);
      break;
    case 24:
      Xe(t, e, a, n), i & 2048 && Jd(e.alternate, e);
      break;
    default:
      Xe(t, e, a, n);
  }
}
function _i(t, e, a, n, i) {
  i = i && ((e.subtreeFlags & 10256) !== 0 || !1);
  for (e = e.child; e !== null;) {
    var l = t,
      s = e,
      r = a,
      c = n,
      d = s.flags;
    switch (s.tag) {
      case 0:
      case 11:
      case 15:
        _i(l, s, r, c, i), ks(8, s);
        break;
      case 23:
        break;
      case 22:
        var f = s.stateNode;
        s.memoizedState !== null ? f._visibility & 2 ? _i(l, s, r, c, i) : is(l, s) : (f._visibility |= 2, _i(l, s, r, c, i)), i && d & 2048 && $d(s.alternate, s);
        break;
      case 24:
        _i(l, s, r, c, i), i && d & 2048 && Jd(s.alternate, s);
        break;
      default:
        _i(l, s, r, c, i);
    }
    e = e.sibling;
  }
}
function is(t, e) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) {
    var a = t,
      n = e,
      i = n.flags;
    switch (n.tag) {
      case 22:
        is(a, n), i & 2048 && $d(n.alternate, n);
        break;
      case 24:
        is(a, n), i & 2048 && Jd(n.alternate, n);
        break;
      default:
        is(a, n);
    }
    e = e.sibling;
  }
}
var Vl = 8192;
function Bi(t, e, a) {
  if (t.subtreeFlags & Vl) for (t = t.child; t !== null;) Nv(t, e, a), t = t.sibling;
}
function Nv(t, e, a) {
  switch (t.tag) {
    case 26:
      Bi(t, e, a), t.flags & Vl && t.memoizedState !== null && JA(a, $e, t.memoizedState, t.memoizedProps);
      break;
    case 5:
      Bi(t, e, a);
      break;
    case 3:
    case 4:
      var n = $e;
      $e = yo(t.stateNode.containerInfo), Bi(t, e, a), $e = n;
      break;
    case 22:
      t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Vl, Vl = 16777216, Bi(t, e, a), Vl = n) : Bi(t, e, a));
      break;
    default:
      Bi(t, e, a);
  }
}
function kv(t) {
  var e = t.alternate;
  if (e !== null && (t = e.child, t !== null)) {
    e.child = null;
    do e = t.sibling, t.sibling = null, t = e; while (t !== null);
  }
}
function Ll(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Ft = n, Tv(n, t);
    }
    kv(t);
  }
  if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Ov(t), t = t.sibling;
}
function Ov(t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
      Ll(t), t.flags & 2048 && Cn(9, t, t.return);
      break;
    case 3:
      Ll(t);
      break;
    case 12:
      Ll(t);
      break;
    case 22:
      var e = t.stateNode;
      t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, jr(t)) : Ll(t);
      break;
    default:
      Ll(t);
  }
}
function jr(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Ft = n, Tv(n, t);
    }
    kv(t);
  }
  for (t = t.child; t !== null;) {
    switch (e = t, e.tag) {
      case 0:
      case 11:
      case 15:
        Cn(8, e, e.return), jr(e);
        break;
      case 22:
        a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, jr(e));
        break;
      default:
        jr(e);
    }
    t = t.sibling;
  }
}
function Tv(t, e) {
  for (; Ft !== null;) {
    var a = Ft;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Cn(8, a, e);
        break;
      case 23:
      case 22:
        if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
          var n = a.memoizedState.cachePool.pool;
          n != null && n.refCount++;
        }
        break;
      case 24:
        Ds(a.memoizedState.cache);
    }
    if (n = a.child, n !== null) n.return = a, Ft = n;else t: for (a = t; Ft !== null;) {
      n = Ft;
      var i = n.sibling,
        l = n.return;
      if (wv(n), n === a) {
        Ft = null;
        break t;
      }
      if (i !== null) {
        i.return = l, Ft = i;
        break t;
      }
      Ft = l;
    }
  }
}
var hA = {
    getCacheForType: function (t) {
      var e = It(Mt),
        a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function () {
      return It(Mt).controller.signal;
    }
  },
  gA = typeof WeakMap === "function" ? WeakMap : Map,
  P = 0,
  rt = null,
  V = null,
  Z = 0,
  nt = 0,
  ye = null,
  dn = !1,
  cl = !1,
  Pd = !1,
  Ha = 0,
  wt = 0,
  Sn = 0,
  ti = 0,
  tf = 0,
  xe = 0,
  el = 0,
  ls = null,
  ue = null,
  Ju = !1,
  Go = 0,
  Mv = 0,
  uo = 1 / 0,
  fo = null,
  gn = null,
  Ut = 0,
  vn = null,
  al = null,
  Ga = 0,
  Pu = 0,
  td = null,
  zv = null,
  ss = 0,
  ed = null;
function qe() {
  return (P & 2) !== 0 && Z !== 0 ? Z & -Z : F.T !== null ? af() : Vh();
}
function Gv() {
  if (xe === 0) if ((Z & 536870912) === 0 || I) {
    var t = br;
    br <<= 1, (br & 3932160) === 0 && (br = 262144), xe = t;
  } else xe = 536870912;
  return t = Be.current, t !== null && (t.flags |= 32), xe;
}
function de(t, e, a) {
  if (t === rt && (nt === 2 || nt === 9) || t.cancelPendingCommit !== null) nl(t, 0), fn(t, Z, xe, !1);
  if (So(t, a), (P & 2) === 0 || t !== rt) t === rt && ((P & 2) === 0 && (ti |= a), wt === 4 && fn(t, Z, xe, !1)), qa(t);
}
function Rv(t, e, a) {
  if ((P & 6) !== 0) throw Error(B(327));
  var n = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ss(t, e),
    i = n ? bA(t, e) : du(t, e, !0),
    l = n;
  do {
    if (i === 0) {
      cl && !n && fn(t, e, 0, !1);
      break;
    } else {
      if (a = t.current.alternate, l && !vA(a)) {
        i = du(t, e, !1), l = !1;
        continue;
      }
      if (i === 2) {
        if (l = e, t.errorRecoveryDisabledLanes & l) var s = 0;else s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
        if (s !== 0) {
          e = s;
          t: {
            var r = t;
            i = ls;
            var c = r.current.memoizedState.isDehydrated;
            if (c && (nl(r, s).flags |= 256), s = du(r, s, !1), s !== 2) {
              if (Pd && !c) {
                r.errorRecoveryDisabledLanes |= l, ti |= l, i = 4;
                break t;
              }
              l = ue, ue = i, l !== null && (ue === null ? ue = l : ue.push.apply(ue, l));
            }
            i = s;
          }
          if (l = !1, i !== 2) continue;
        }
      }
      if (i === 1) {
        nl(t, 0), fn(t, e, 0, !0);
        break;
      }
      t: {
        switch (n = t, l = i, l) {
          case 0:
          case 1:
            throw Error(B(345));
          case 4:
            if ((e & 4194048) !== e) break;
          case 6:
            fn(n, e, xe, !dn);
            break t;
          case 2:
            ue = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(B(329));
        }
        if ((e & 62914560) === e && (i = Go + 300 - we(), 10 < i)) {
          if (fn(n, e, xe, !dn), Co(n, 0, !0) !== 0) break t;
          Ga = e, n.timeoutHandle = ny(sh.bind(null, n, a, ue, fo, Ju, e, xe, ti, el, dn, l, "Throttled", -0, 0), i);
          break t;
        }
        sh(n, a, ue, fo, Ju, e, xe, ti, el, dn, l, null, -0, 0);
      }
    }
    break;
  } while (1);
  qa(t);
}
function sh(t, e, a, n, i, l, s, r, c, d, f, h, m, g) {
  if (t.timeoutHandle = -1, h = e.subtreeFlags, h & 8192 || (h & 16785408) === 16785408) {
    h = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Oa
    }, Nv(e, l, h);
    var A = (l & 62914560) === l ? Go - we() : (l & 4194048) === l ? Mv - we() : 0;
    if (A = PA(h, A), A !== null) {
      Ga = l, t.cancelPendingCommit = A(oh.bind(null, t, e, l, a, n, i, s, r, c, f, h, null, m, g)), fn(t, l, s, !d);
      return;
    }
  }
  oh(t, e, l, a, n, i, s, r, c);
}
function vA(t) {
  for (var e = t;;) {
    var a = e.tag;
    if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null))) for (var n = 0; n < a.length; n++) {
      var i = a[n],
        l = i.getSnapshot;
      i = i.value;
      try {
        if (!Ee(l(), i)) return !1;
      } catch (s) {
        return !1;
      }
    }
    if (a = e.child, e.subtreeFlags & 16384 && a !== null) a.return = e, e = a;else {
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return !0;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
  }
  return !0;
}
function fn(t, e, a, n) {
  e &= ~tf, e &= ~ti, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
  for (var i = e; 0 < i;) {
    var l = 31 - Se(i),
      s = 1 << l;
    n[l] = -1, i &= ~s;
  }
  a !== 0 && jh(t, a, e);
}
function Ro() {
  return (P & 6) === 0 ? (Os(0, !1), !1) : !0;
}
function ef() {
  if (V !== null) {
    if (nt === 0) var t = V.return;else t = V, Ta = ui = null, Hd(t), Vi = null, ps = 0, t = V;
    for (; t !== null;) hv(t.alternate, t), t = t.return;
    V = null;
  }
}
function nl(t, e) {
  var a = t.timeoutHandle;
  a !== -1 && (t.timeoutHandle = -1, GA(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ga = 0, ef(), rt = t, V = a = Ma(t.current, null), Z = e, nt = 0, ye = null, dn = !1, cl = Ss(t, e), Pd = !1, el = xe = tf = ti = Sn = wt = 0, ue = ls = null, Ju = !1, (e & 8) !== 0 && (e |= e & 32);
  var n = t.entangledLanes;
  if (n !== 0) for (t = t.entanglements, n &= e; 0 < n;) {
    var i = 31 - Se(n),
      l = 1 << i;
    e |= t[i], n &= ~l;
  }
  return Ha = e, Do(), a;
}
function Uv(t, e) {
  j = null, F.H = gs, e === ol || e === ko ? (e = Lp(), nt = 3) : e === Md ? (e = Lp(), nt = 4) : nt = e === Wd ? 8 : e !== null && typeof e === "object" && typeof e.then === "function" ? 6 : 1, ye = e, V === null && (wt = 1, ro(t, Le(e, t.current)));
}
function Lv() {
  var t = Be.current;
  return t === null ? !0 : (Z & 4194048) === Z ? He === null ? !0 : !1 : (Z & 62914560) === Z || (Z & 536870912) !== 0 ? t === He : !1;
}
function Fv() {
  var t = F.H;
  return F.H = gs, t === null ? gs : t;
}
function Hv() {
  var t = F.A;
  return F.A = hA, t;
}
function mo() {
  wt = 4, dn || (Z & 4194048) !== Z && Be.current !== null || (cl = !0), (Sn & 134217727) === 0 && (ti & 134217727) === 0 || rt === null || fn(rt, Z, xe, !1);
}
function du(t, e, a) {
  var n = P;
  P |= 2;
  var i = Fv(),
    l = Hv();
  if (rt !== t || Z !== e) fo = null, nl(t, e);
  e = !1;
  var s = wt;
  t: do try {
    if (nt !== 0 && V !== null) {
      var r = V,
        c = ye;
      switch (nt) {
        case 8:
          ef(), s = 6;
          break t;
        case 3:
        case 2:
        case 9:
        case 6:
          Be.current === null && (e = !0);
          var d = nt;
          if (nt = 0, ye = null, qi(t, r, c, d), a && cl) {
            s = 0;
            break t;
          }
          break;
        default:
          d = nt, nt = 0, ye = null, qi(t, r, c, d);
      }
    }
    yA(), s = wt;
    break;
  } catch (f) {
    Uv(t, f);
  } while (1);
  return e && t.shellSuspendCounter++, Ta = ui = null, P = n, F.H = i, F.A = l, V === null && (rt = null, Z = 0, Do()), s;
}
function yA() {
  for (; V !== null;) qv(V);
}
function bA(t, e) {
  var a = P;
  P |= 2;
  var n = Fv(),
    i = Hv();
  rt !== t || Z !== e ? (fo = null, uo = we() + 500, nl(t, e)) : cl = Ss(t, e);
  t: do try {
    if (nt !== 0 && V !== null) {
      e = V;
      var l = ye;
      e: switch (nt) {
        case 1:
          nt = 0, ye = null, qi(t, e, l, 1);
          break;
        case 2:
        case 9:
          if (Up(l)) {
            nt = 0, ye = null, rh(e);
            break;
          }
          e = function () {
            nt !== 2 && nt !== 9 || rt !== t || (nt = 7), qa(t);
          }, l.then(e, e);
          break t;
        case 3:
          nt = 7;
          break t;
        case 4:
          nt = 5;
          break t;
        case 7:
          Up(l) ? (nt = 0, ye = null, rh(e)) : (nt = 0, ye = null, qi(t, e, l, 7));
          break;
        case 5:
          var s = null;
          switch (V.tag) {
            case 26:
              s = V.memoizedState;
            case 5:
            case 27:
              var r = V;
              if (s ? oy(s) : r.stateNode.complete) {
                nt = 0, ye = null;
                var c = r.sibling;
                if (c !== null) V = c;else {
                  var d = r.return;
                  d !== null ? (V = d, Uo(d)) : V = null;
                }
                break e;
              }
          }
          nt = 0, ye = null, qi(t, e, l, 5);
          break;
        case 6:
          nt = 0, ye = null, qi(t, e, l, 6);
          break;
        case 8:
          ef(), wt = 6;
          break t;
        default:
          throw Error(B(462));
      }
    }
    AA();
    break;
  } catch (f) {
    Uv(t, f);
  } while (1);
  if (Ta = ui = null, F.H = n, F.A = i, P = a, V !== null) return 0;
  return rt = null, Z = 0, Do(), wt;
}
function AA() {
  for (; V !== null && !H0();) qv(V);
}
function qv(t) {
  var e = pv(t.alternate, t, Ha);
  t.memoizedProps = t.pendingProps, e === null ? Uo(t) : V = e;
}
function rh(t) {
  var e = t,
    a = e.alternate;
  switch (e.tag) {
    case 15:
    case 0:
      e = th(a, e, e.pendingProps, e.type, void 0, Z);
      break;
    case 11:
      e = th(a, e, e.pendingProps, e.type.render, e.ref, Z);
      break;
    case 5:
      Hd(e);
    default:
      hv(a, e), e = V = yg(e, Ha), e = pv(a, e, Ha);
  }
  t.memoizedProps = t.pendingProps, e === null ? Uo(t) : V = e;
}
function qi(t, e, a, n) {
  Ta = ui = null, Hd(e), Vi = null, ps = 0;
  var i = e.return;
  try {
    if (oA(t, i, e, a, Z)) {
      wt = 1, ro(t, Le(a, t.current)), V = null;
      return;
    }
  } catch (l) {
    if (i !== null) throw V = i, l;
    wt = 1, ro(t, Le(a, t.current)), V = null;
    return;
  }
  if (e.flags & 32768) {
    if (I || n === 1) t = !0;else if (cl || (Z & 536870912) !== 0) t = !1;else if (dn = t = !0, n === 2 || n === 9 || n === 3 || n === 6) n = Be.current, n !== null && n.tag === 13 && (n.flags |= 16384);
    jv(e, t);
  } else Uo(e);
}
function Uo(t) {
  var e = t;
  do {
    if ((e.flags & 32768) !== 0) {
      jv(e, dn);
      return;
    }
    t = e.return;
    var a = dA(e.alternate, e, Ha);
    if (a !== null) {
      V = a;
      return;
    }
    if (e = e.sibling, e !== null) {
      V = e;
      return;
    }
    V = e = t;
  } while (e !== null);
  wt === 0 && (wt = 5);
}
function jv(t, e) {
  do {
    var a = fA(t.alternate, t);
    if (a !== null) {
      a.flags &= 32767, V = a;
      return;
    }
    if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
      V = t;
      return;
    }
    V = t = a;
  } while (t !== null);
  wt = 6, V = null;
}
function oh(t, e, a, n, i, l, s, r, c) {
  t.cancelPendingCommit = null;
  do Lo(); while (Ut !== 0);
  if ((P & 6) !== 0) throw Error(B(327));
  if (e !== null) {
    if (e === t.current) throw Error(B(177));
    if (l = e.lanes | e.childLanes, l |= Bd, X0(t, a, l, s, r, c), t === rt && (V = rt = null, Z = 0), al = e, vn = t, Ga = a, Pu = l, td = i, zv = n, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, SA(Xr, function () {
      return Zv(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = F.T, F.T = null, i = tt.p, tt.p = 2, s = P, P |= 4;
      try {
        mA(t, e, a);
      } finally {
        P = s, tt.p = i, F.T = n;
      }
    }
    Ut = 1, Kv(), Qv(), Yv();
  }
}
function Kv() {
  if (Ut === 1) {
    Ut = 0;
    var t = vn,
      e = al,
      a = (e.flags & 13878) !== 0;
    if ((e.subtreeFlags & 13878) !== 0 || a) {
      a = F.T, F.T = null;
      var n = tt.p;
      tt.p = 2;
      var i = P;
      P |= 4;
      try {
        Bv(e, t);
        var l = rd,
          s = ug(t.containerInfo),
          {
            focusedElem: r,
            selectionRange: c
          } = l;
        if (s !== r && r && r.ownerDocument && cg(r.ownerDocument.documentElement, r)) {
          if (c !== null && Ed(r)) {
            var {
              start: d,
              end: f
            } = c;
            if (f === void 0 && (f = d), "selectionStart" in r) r.selectionStart = d, r.selectionEnd = Math.min(f, r.value.length);else {
              var h = r.ownerDocument || document,
                m = h && h.defaultView || window;
              if (m.getSelection) {
                var g = m.getSelection(),
                  A = r.textContent.length,
                  b = Math.min(c.start, A),
                  w = c.end === void 0 ? b : Math.min(c.end, A);
                !g.extend && b > w && (s = w, w = b, b = s);
                var u = kp(r, b),
                  p = kp(r, w);
                if (u && p && (g.rangeCount !== 1 || g.anchorNode !== u.node || g.anchorOffset !== u.offset || g.focusNode !== p.node || g.focusOffset !== p.offset)) {
                  var y = h.createRange();
                  y.setStart(u.node, u.offset), g.removeAllRanges(), b > w ? (g.addRange(y), g.extend(p.node, p.offset)) : (y.setEnd(p.node, p.offset), g.addRange(y));
                }
              }
            }
          }
          h = [];
          for (g = r; g = g.parentNode;) g.nodeType === 1 && h.push({
            element: g,
            left: g.scrollLeft,
            top: g.scrollTop
          });
          typeof r.focus === "function" && r.focus();
          for (r = 0; r < h.length; r++) {
            var x = h[r];
            x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
          }
        }
        xo = !!sd, rd = sd = null;
      } finally {
        P = i, tt.p = n, F.T = a;
      }
    }
    t.current = e, Ut = 2;
  }
}
function Qv() {
  if (Ut === 2) {
    Ut = 0;
    var t = vn,
      e = al,
      a = (e.flags & 8772) !== 0;
    if ((e.subtreeFlags & 8772) !== 0 || a) {
      a = F.T, F.T = null;
      var n = tt.p;
      tt.p = 2;
      var i = P;
      P |= 4;
      try {
        xv(t, e.alternate, e);
      } finally {
        P = i, tt.p = n, F.T = a;
      }
    }
    Ut = 3;
  }
}
function Yv() {
  if (Ut === 4 || Ut === 3) {
    Ut = 0, q0();
    var t = vn,
      e = al,
      a = Ga,
      n = zv;
    (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Ut = 5 : (Ut = 0, al = vn = null, Vv(t, t.pendingLanes));
    var i = t.pendingLanes;
    if (i === 0 && (gn = null), yd(a), e = e.stateNode, Ce && typeof Ce.onCommitFiberRoot === "function") try {
      Ce.onCommitFiberRoot(Cs, e, void 0, (e.current.flags & 128) === 128);
    } catch (c) {}
    if (n !== null) {
      e = F.T, i = tt.p, tt.p = 2, F.T = null;
      try {
        for (var l = t.onRecoverableError, s = 0; s < n.length; s++) {
          var r = n[s];
          l(r.value, {
            componentStack: r.stack
          });
        }
      } finally {
        F.T = e, tt.p = i;
      }
    }
    (Ga & 3) !== 0 && Lo(), qa(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === ed ? ss++ : (ss = 0, ed = t) : ss = 0, Os(0, !1);
  }
}
function Vv(t, e) {
  (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Ds(e)));
}
function Lo() {
  return Kv(), Qv(), Yv(), Zv();
}
function Zv() {
  if (Ut !== 5) return !1;
  var t = vn,
    e = Pu;
  Pu = 0;
  var a = yd(Ga),
    n = F.T,
    i = tt.p;
  try {
    tt.p = 32 > a ? 32 : a, F.T = null, a = td, td = null;
    var l = vn,
      s = Ga;
    if (Ut = 0, al = vn = null, Ga = 0, (P & 6) !== 0) throw Error(B(331));
    var r = P;
    if (P |= 4, Ov(l.current), Dv(l, l.current, s, a), P = r, Os(0, !1), Ce && typeof Ce.onPostCommitFiberRoot === "function") try {
      Ce.onPostCommitFiberRoot(Cs, l);
    } catch (c) {}
    return !0;
  } finally {
    tt.p = i, F.T = n, Vv(t, e);
  }
}
function ch(t, e, a) {
  e = Le(a, e), e = Iu(t.stateNode, e, 2), t = Pn(t, e, 2), t !== null && (So(t, 2), qa(t));
}
function it(t, e, a) {
  if (t.tag === 3) ch(t, t, a);else for (; e !== null;) {
    if (e.tag === 3) {
      ch(e, t, a);
      break;
    } else if (e.tag === 1) {
      var n = e.stateNode;
      if (typeof e.type.getDerivedStateFromError === "function" || typeof n.componentDidCatch === "function" && (gn === null || !gn.has(n))) {
        t = Le(a, t), a = ov(2), n = Pn(e, a, 2), n !== null && (cv(a, n, e, t), So(n, 2), qa(n));
        break;
      }
    }
    e = e.return;
  }
}
function fu(t, e, a) {
  var n = t.pingCache;
  if (n === null) {
    n = t.pingCache = new gA();
    var i = new Set();
    n.set(e, i);
  } else i = n.get(e), i === void 0 && (i = new Set(), n.set(e, i));
  i.has(a) || (Pd = !0, i.add(a), t = xA.bind(null, t, e, a), e.then(t, t));
}
function xA(t, e, a) {
  var n = t.pingCache;
  n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, rt === t && (Z & a) === a && (wt === 4 || wt === 3 && (Z & 62914560) === Z && 300 > we() - Go ? (P & 2) === 0 && nl(t, 0) : tf |= a, el === Z && (el = 0)), qa(t);
}
function Iv(t, e) {
  e === 0 && (e = qh()), t = ci(t, e), t !== null && (So(t, e), qa(t));
}
function wA(t) {
  var e = t.memoizedState,
    a = 0;
  e !== null && (a = e.retryLane), Iv(t, a);
}
function CA(t, e) {
  var a = 0;
  switch (t.tag) {
    case 31:
    case 13:
      var {
        stateNode: n,
        memoizedState: i
      } = t;
      i !== null && (a = i.retryLane);
      break;
    case 19:
      n = t.stateNode;
      break;
    case 22:
      n = t.stateNode._retryCache;
      break;
    default:
      throw Error(B(314));
  }
  n !== null && n.delete(e), Iv(t, a);
}
function SA(t, e) {
  return vd(t, e);
}
var po = null,
  Di = null,
  ad = !1,
  ho = !1,
  mu = !1,
  mn = 0;
function qa(t) {
  t !== Di && t.next === null && (Di === null ? po = Di = t : Di = Di.next = t), ho = !0, ad || (ad = !0, BA());
}
function Os(t, e) {
  if (!mu && ho) {
    mu = !0;
    do {
      var a = !1;
      for (var n = po; n !== null;) {
        if (!e) if (t !== 0) {
          var i = n.pendingLanes;
          if (i === 0) var l = 0;else {
            var s = n.suspendedLanes,
              r = n.pingedLanes;
            l = (1 << 31 - Se(42 | t) + 1) - 1, l &= i & ~(s & ~r), l = l & 201326741 ? l & 201326741 | 1 : l ? l | 2 : 0;
          }
          l !== 0 && (a = !0, uh(n, l));
        } else l = Z, l = Co(n, n === rt ? l : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (l & 3) === 0 || Ss(n, l) || (a = !0, uh(n, l));
        n = n.next;
      }
    } while (a);
    mu = !1;
  }
}
function EA() {
  Wv();
}
function Wv() {
  ho = ad = !1;
  var t = 0;
  mn !== 0 && zA() && (t = mn);
  for (var e = we(), a = null, n = po; n !== null;) {
    var i = n.next,
      l = Xv(n, e);
    if (l === 0) n.next = null, a === null ? po = i : a.next = i, i === null && (Di = a);else if (a = n, t !== 0 || (l & 3) !== 0) ho = !0;
    n = i;
  }
  Ut !== 0 && Ut !== 5 || Os(t, !1), mn !== 0 && (mn = 0);
}
function Xv(t, e) {
  for (var {
      suspendedLanes: a,
      pingedLanes: n,
      expirationTimes: i
    } = t, l = t.pendingLanes & -62914561; 0 < l;) {
    var s = 31 - Se(l),
      r = 1 << s,
      c = i[s];
    if (c === -1) {
      if ((r & a) === 0 || (r & n) !== 0) i[s] = W0(r, e);
    } else c <= e && (t.expiredLanes |= r);
    l &= ~r;
  }
  if (e = rt, a = Z, a = Co(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, a === 0 || t === e && (nt === 2 || nt === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && Kc(n), t.callbackNode = null, t.callbackPriority = 0;
  if ((a & 3) === 0 || Ss(t, a)) {
    if (e = a & -a, e === t.callbackPriority) return e;
    switch (n !== null && Kc(n), yd(a)) {
      case 2:
      case 8:
        a = Fh;
        break;
      case 32:
        a = Xr;
        break;
      case 268435456:
        a = Hh;
        break;
      default:
        a = Xr;
    }
    return n = $v.bind(null, t), a = vd(a, n), t.callbackPriority = e, t.callbackNode = a, e;
  }
  return n !== null && n !== null && Kc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
}
function $v(t, e) {
  if (Ut !== 0 && Ut !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
  var a = t.callbackNode;
  if (Lo() && t.callbackNode !== a) return null;
  var n = Z;
  if (n = Co(t, t === rt ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0) return null;
  return Rv(t, n, e), Xv(t, we()), t.callbackNode != null && t.callbackNode === a ? $v.bind(null, t) : null;
}
function uh(t, e) {
  if (Lo()) return null;
  Rv(t, e, !0);
}
function BA() {
  RA(function () {
    (P & 6) !== 0 ? vd(Lh, EA) : Wv();
  });
}
function af() {
  if (mn === 0) {
    var t = Ji;
    t === 0 && (t = yr, yr <<= 1, (yr & 261888) === 0 && (yr = 256)), mn = t;
  }
  return mn;
}
function dh(t) {
  return t == null || typeof t === "symbol" || typeof t === "boolean" ? null : typeof t === "function" ? t : Tr("" + t);
}
function fh(t, e) {
  var a = e.ownerDocument.createElement("input");
  return a.name = e.name, a.value = e.value, t.id && __tunnel.setAttr(a, "form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
}
function _A(t, e, a, n, i) {
  if (e === "submit" && a && a.stateNode === i) {
    var l = dh((i[fe] || null).action),
      s = n.submitter;
    s && (e = (e = s[fe] || null) ? dh(e.formAction) : s.getAttribute("formAction"), e !== null && (l = e, s = null));
    var r = new Eo("action", "action", null, n, i);
    t.push({
      event: r,
      listeners: [{
        instance: null,
        listener: function () {
          if (n.defaultPrevented) {
            if (mn !== 0) {
              var c = s ? fh(i, s) : new FormData(i);
              Vu(a, {
                pending: !0,
                data: c,
                method: i.method,
                action: l
              }, null, c);
            }
          } else typeof l === "function" && (r.preventDefault(), c = s ? fh(i, s) : new FormData(i), Vu(a, {
            pending: !0,
            data: c,
            method: i.method,
            action: l
          }, l, c));
        },
        currentTarget: i
      }]
    });
  }
}
for (Zl = 0; Zl < zu.length; Zl++) Il = zu[Zl], nd = Il.toLowerCase(), id = Il[0].toUpperCase() + Il.slice(1), Je(nd, "on" + id);
var Il, nd, id, Zl;
Je(fg, "onAnimationEnd");
Je(mg, "onAnimationIteration");
Je(pg, "onAnimationStart");
Je("dblclick", "onDoubleClick");
Je("focusin", "onFocus");
Je("focusout", "onBlur");
Je(j9, "onTransitionRun");
Je(K9, "onTransitionStart");
Je(Q9, "onTransitionCancel");
Je(hg, "onTransitionEnd");
Xi("onMouseEnter", ["mouseout", "mouseover"]);
Xi("onMouseLeave", ["mouseout", "mouseover"]);
Xi("onPointerEnter", ["pointerout", "pointerover"]);
Xi("onPointerLeave", ["pointerout", "pointerover"]);
si("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
si("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
si("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
si("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
si("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
si("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var vs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
  DA = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vs));
function Jv(t, e) {
  e = (e & 4) !== 0;
  for (var a = 0; a < t.length; a++) {
    var n = t[a],
      i = n.event;
    n = n.listeners;
    t: {
      var l = void 0;
      if (e) for (var s = n.length - 1; 0 <= s; s--) {
        var r = n[s],
          c = r.instance,
          d = r.currentTarget;
        if (r = r.listener, c !== l && i.isPropagationStopped()) break t;
        l = r, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Jr(f);
        }
        i.currentTarget = null, l = c;
      } else for (s = 0; s < n.length; s++) {
        if (r = n[s], c = r.instance, d = r.currentTarget, r = r.listener, c !== l && i.isPropagationStopped()) break t;
        l = r, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Jr(f);
        }
        i.currentTarget = null, l = c;
      }
    }
  }
}
function Y(t, e) {
  var a = e[Bu];
  a === void 0 && (a = e[Bu] = new Set());
  var n = t + "__bubble";
  a.has(n) || (ty(e, t, 2, !1), a.add(n));
}
function pu(t, e, a) {
  var n = 0;
  e && (n |= 4), ty(a, t, n, e);
}
var Dr = "_reactListening" + Math.random().toString(36).slice(2);
function Pv(t) {
  if (!t[Dr]) {
    t[Dr] = !0, Zh.forEach(function (a) {
      a !== "selectionchange" && (DA.has(a) || pu(a, !1, t), pu(a, !0, t));
    });
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[Dr] || (e[Dr] = !0, pu("selectionchange", !1, e));
  }
}
function ty(t, e, a, n) {
  switch (dy(e)) {
    case 2:
      var i = i8;
      break;
    case 8:
      i = l8;
      break;
    default:
      i = rf;
  }
  a = i.bind(null, e, a, t), i = void 0, !Ou || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), n ? i !== void 0 ? t.addEventListener(e, a, {
    capture: !0,
    passive: i
  }) : t.addEventListener(e, a, !0) : i !== void 0 ? t.addEventListener(e, a, {
    passive: i
  }) : t.addEventListener(e, a, !1);
}
function hu(t, e, a, n, i) {
  var l = n;
  if ((e & 1) === 0 && (e & 2) === 0 && n !== null) t: for (;;) {
    if (n === null) return;
    var s = n.tag;
    if (s === 3 || s === 4) {
      var r = n.stateNode.containerInfo;
      if (r === i) break;
      if (s === 4) for (s = n.return; s !== null;) {
        var c = s.tag;
        if ((c === 3 || c === 4) && s.stateNode.containerInfo === i) return;
        s = s.return;
      }
      for (; r !== null;) {
        if (s = Ti(r), s === null) return;
        if (c = s.tag, c === 5 || c === 6 || c === 26 || c === 27) {
          n = l = s;
          continue t;
        }
        r = r.parentNode;
      }
    }
    n = n.return;
  }
  eg(function () {
    var d = l,
      f = xd(a),
      h = [];
    t: {
      var m = gg.get(t);
      if (m !== void 0) {
        var g = Eo,
          A = t;
        switch (t) {
          case "keypress":
            if (zr(a) === 0) break t;
          case "keydown":
          case "keyup":
            g = A9;
            break;
          case "focusin":
            A = "focus", g = Ic;
            break;
          case "focusout":
            A = "blur", g = Ic;
            break;
          case "beforeblur":
          case "afterblur":
            g = Ic;
            break;
          case "click":
            if (a.button === 2) break t;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = xp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = o9;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = C9;
            break;
          case fg:
          case mg:
          case pg:
            g = d9;
            break;
          case hg:
            g = E9;
            break;
          case "scroll":
          case "scrollend":
            g = s9;
            break;
          case "wheel":
            g = _9;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = m9;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Cp;
            break;
          case "toggle":
          case "beforetoggle":
            g = N9;
        }
        var b = (e & 4) !== 0,
          w = !b && (t === "scroll" || t === "scrollend"),
          u = b ? m !== null ? m + "Capture" : null : m;
        b = [];
        for (var p = d, y; p !== null;) {
          var x = p;
          if (y = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || y === null || u === null || (x = cs(p, u), x != null && b.push(ys(p, x, y))), w) break;
          p = p.return;
        }
        0 < b.length && (m = new g(m, A, null, a, f), h.push({
          event: m,
          listeners: b
        }));
      }
    }
    if ((e & 7) === 0) {
      t: {
        if (m = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", m && a !== ku && (A = a.relatedTarget || a.fromElement) && (Ti(A) || A[Es])) break t;
        if (g || m) {
          if (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, g) {
            if (A = a.relatedTarget || a.toElement, g = d, A = A ? Ti(A) : null, A !== null && (w = ws(A), b = A.tag, A !== w || b !== 5 && b !== 27 && b !== 6)) A = null;
          } else g = null, A = d;
          if (g !== A) {
            if (b = xp, x = "onMouseLeave", u = "onMouseEnter", p = "mouse", t === "pointerout" || t === "pointerover") b = Cp, x = "onPointerLeave", u = "onPointerEnter", p = "pointer";
            if (w = g == null ? m : jl(g), y = A == null ? m : jl(A), m = new b(x, p + "leave", g, a, f), m.target = w, m.relatedTarget = y, x = null, Ti(f) === d && (b = new b(u, p + "enter", A, a, f), b.target = y, b.relatedTarget = w, x = b), w = x, g && A) e: {
              b = NA, u = g, p = A, y = 0;
              for (x = u; x; x = b(x)) y++;
              x = 0;
              for (var E = p; E; E = b(E)) x++;
              for (; 0 < y - x;) u = b(u), y--;
              for (; 0 < x - y;) p = b(p), x--;
              for (; y--;) {
                if (u === p || p !== null && u === p.alternate) {
                  b = u;
                  break e;
                }
                u = b(u), p = b(p);
              }
              b = null;
            } else b = null;
            g !== null && mh(h, m, g, b, !1), A !== null && w !== null && mh(h, w, A, b, !0);
          }
        }
      }
      t: {
        if (m = d ? jl(d) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var S = _p;else if (Bp(m)) {
          if (rg) S = F9;else {
            S = U9;
            var C = R9;
          }
        } else g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? d && Ad(d.elementType) && (S = _p) : S = L9;
        if (S && (S = S(t, d))) {
          sg(h, S, a, f);
          break t;
        }
        C && C(t, m, d), t === "focusout" && d && m.type === "number" && d.memoizedProps.value != null && Nu(m, "number", m.value);
      }
      switch (C = d ? jl(d) : window, t) {
        case "focusin":
          if (Bp(C) || C.contentEditable === "true") Gi = C, Tu = d, $l = null;
          break;
        case "focusout":
          $l = Tu = Gi = null;
          break;
        case "mousedown":
          Mu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Mu = !1, Op(h, a, f);
          break;
        case "selectionchange":
          if (q9) break;
        case "keydown":
        case "keyup":
          Op(h, a, f);
      }
      var k;
      if (Sd) t: {
        switch (t) {
          case "compositionstart":
            var z = "onCompositionStart";
            break t;
          case "compositionend":
            z = "onCompositionEnd";
            break t;
          case "compositionupdate":
            z = "onCompositionUpdate";
            break t;
        }
        z = void 0;
      } else zi ? ig(t, a) && (z = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (z = "onCompositionStart");
      if (z && (ng && a.locale !== "ko" && (zi || z !== "onCompositionStart" ? z === "onCompositionEnd" && zi && (k = ag()) : (un = f, wd = "value" in un ? un.value : un.textContent, zi = !0)), C = go(d, z), 0 < C.length && (z = new wp(z, t, null, a, f), h.push({
        event: z,
        listeners: C
      }), k ? __tunnel.setUrlProp(z, "data", k) : (k = lg(a), k !== null && __tunnel.setUrlProp(z, "data", k)))), k = O9 ? T9(t, a) : M9(t, a)) z = go(d, "onBeforeInput"), 0 < z.length && (C = new wp("onBeforeInput", "beforeinput", null, a, f), h.push({
        event: C,
        listeners: z
      }), __tunnel.setUrlProp(C, "data", k));
      _A(h, t, d, a, f);
    }
    Jv(h, e);
  });
}
function ys(t, e, a) {
  return {
    instance: t,
    listener: e,
    currentTarget: a
  };
}
function go(t, e) {
  for (var a = e + "Capture", n = []; t !== null;) {
    var i = t,
      l = i.stateNode;
    if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || l === null || (i = cs(t, a), i != null && n.unshift(ys(t, i, l)), i = cs(t, e), i != null && n.push(ys(t, i, l))), t.tag === 3) return n;
    t = t.return;
  }
  return [];
}
function NA(t) {
  if (t === null) return null;
  do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
  return t ? t : null;
}
function mh(t, e, a, n, i) {
  for (var l = e._reactName, s = []; a !== null && a !== n;) {
    var r = a,
      c = r.alternate,
      d = r.stateNode;
    if (r = r.tag, c !== null && c === n) break;
    r !== 5 && r !== 26 && r !== 27 || d === null || (c = d, i ? (d = cs(a, l), d != null && s.unshift(ys(a, d, c))) : i || (d = cs(a, l), d != null && s.push(ys(a, d, c)))), a = a.return;
  }
  s.length !== 0 && t.push({
    event: e,
    listeners: s
  });
}
var kA = /\r\n?/g,
  OA = /\u0000|\uFFFD/g;
function ph(t) {
  return (typeof t === "string" ? t : "" + t).replace(kA, `
`).replace(OA, "");
}
function ey(t, e) {
  return e = ph(e), ph(t) === e ? !0 : !1;
}
function lt(t, e, a, n, i, l) {
  switch (a) {
    case "children":
      typeof n === "string" ? e === "body" || e === "textarea" && n === "" || $i(t, n) : (typeof n === "number" || typeof n === "bigint") && e !== "body" && $i(t, "" + n);
      break;
    case "className":
      xr(t, "class", n);
      break;
    case "tabIndex":
      xr(t, "tabindex", n);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      xr(t, a, n);
      break;
    case "style":
      tg(t, n, l);
      break;
    case "data":
      if (e !== "object") {
        xr(t, "data", n);
        break;
      }
    case "src":
    case "href":
      if (n === "" && (e !== "a" || a !== "href")) {
        t.removeAttribute(a);
        break;
      }
      if (n == null || typeof n === "function" || typeof n === "symbol" || typeof n === "boolean") {
        t.removeAttribute(a);
        break;
      }
      n = Tr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "action":
    case "formAction":
      if (typeof n === "function") {
        __tunnel.setAttr(t, a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
        break;
      } else typeof l === "function" && (a === "formAction" ? (e !== "input" && lt(t, e, "name", i.name, i, null), lt(t, e, "formEncType", i.formEncType, i, null), lt(t, e, "formMethod", i.formMethod, i, null), lt(t, e, "formTarget", i.formTarget, i, null)) : (lt(t, e, "encType", i.encType, i, null), lt(t, e, "method", i.method, i, null), lt(t, e, "target", i.target, i, null)));
      if (n == null || typeof n === "symbol" || typeof n === "boolean") {
        t.removeAttribute(a);
        break;
      }
      n = Tr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "onClick":
      n != null && (t.onclick = Oa);
      break;
    case "onScroll":
      n != null && Y("scroll", t);
      break;
    case "onScrollEnd":
      n != null && Y("scrollend", t);
      break;
    case "dangerouslySetInnerHTML":
      if (n != null) {
        if (typeof n !== "object" || !("__html" in n)) throw Error(B(61));
        if (a = n.__html, a != null) {
          if (i.children != null) throw Error(B(60));
          __tunnel.setInnerHTML(t, a, "innerHTML");
        }
      }
      break;
    case "multiple":
      t.multiple = n && typeof n !== "function" && typeof n !== "symbol";
      break;
    case "muted":
      t.muted = n && typeof n !== "function" && typeof n !== "symbol";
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
      if (n == null || typeof n === "function" || typeof n === "boolean" || typeof n === "symbol") {
        t.removeAttribute("xlink:href");
        break;
      }
      a = Tr("" + n), __tunnel.setAttrNS(t, "http://www.w3.org/1999/xlink", "xlink:href", a);
      break;
    case "contentEditable":
    case "spellCheck":
    case "draggable":
    case "value":
    case "autoReverse":
    case "externalResourcesRequired":
    case "focusable":
    case "preserveAlpha":
      n != null && typeof n !== "function" && typeof n !== "symbol" ? __tunnel.setAttr(t, a, "" + n) : t.removeAttribute(a);
      break;
    case "inert":
    case "allowFullScreen":
    case "async":
    case "autoPlay":
    case "controls":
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
      n && typeof n !== "function" && typeof n !== "symbol" ? __tunnel.setAttr(t, a, "") : t.removeAttribute(a);
      break;
    case "capture":
    case "download":
      n === !0 ? __tunnel.setAttr(t, a, "") : n !== !1 && n != null && typeof n !== "function" && typeof n !== "symbol" ? __tunnel.setAttr(t, a, n) : t.removeAttribute(a);
      break;
    case "cols":
    case "rows":
    case "size":
    case "span":
      n != null && typeof n !== "function" && typeof n !== "symbol" && !isNaN(n) && 1 <= n ? __tunnel.setAttr(t, a, n) : t.removeAttribute(a);
      break;
    case "rowSpan":
    case "start":
      n == null || typeof n === "function" || typeof n === "symbol" || isNaN(n) ? t.removeAttribute(a) : __tunnel.setAttr(t, a, n);
      break;
    case "popover":
      Y("beforetoggle", t), Y("toggle", t), Or(t, "popover", n);
      break;
    case "xlinkActuate":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
      break;
    case "xlinkArcrole":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
      break;
    case "xlinkRole":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
      break;
    case "xlinkShow":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
      break;
    case "xlinkTitle":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
      break;
    case "xlinkType":
      Ca(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
      break;
    case "xmlBase":
      Ca(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
      break;
    case "xmlLang":
      Ca(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
      break;
    case "xmlSpace":
      Ca(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
      break;
    case "is":
      Or(t, "is", n);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = i9.get(a) || a, Or(t, a, n);
  }
}
function ld(t, e, a, n, i, l) {
  switch (a) {
    case "style":
      tg(t, n, l);
      break;
    case "dangerouslySetInnerHTML":
      if (n != null) {
        if (typeof n !== "object" || !("__html" in n)) throw Error(B(61));
        if (a = n.__html, a != null) {
          if (i.children != null) throw Error(B(60));
          __tunnel.setInnerHTML(t, a, "innerHTML");
        }
      }
      break;
    case "children":
      typeof n === "string" ? $i(t, n) : (typeof n === "number" || typeof n === "bigint") && $i(t, "" + n);
      break;
    case "onScroll":
      n != null && Y("scroll", t);
      break;
    case "onScrollEnd":
      n != null && Y("scrollend", t);
      break;
    case "onClick":
      n != null && (t.onclick = Oa);
      break;
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "innerHTML":
    case "ref":
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!Ih.hasOwnProperty(a)) t: {
        if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), e = a.slice(2, i ? a.length - 7 : void 0), l = t[fe] || null, l = l != null ? l[a] : null, typeof l === "function" && t.removeEventListener(e, l, i), typeof n === "function")) {
          typeof l !== "function" && l !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, n, i);
          break t;
        }
        a in t ? t[a] = n : n === !0 ? __tunnel.setAttr(t, a, "") : Or(t, a, n);
      }
  }
}
function Wt(t, e, a) {
  switch (e) {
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
      Y("error", t), Y("load", t);
      var n = !1,
        i = !1,
        l;
      for (l in a) if (a.hasOwnProperty(l)) {
        var s = a[l];
        if (s != null) switch (l) {
          case "src":
            n = !0;
            break;
          case "srcSet":
            i = !0;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(B(137, e));
          default:
            lt(t, e, l, s, a, null);
        }
      }
      i && lt(t, e, "srcSet", a.srcSet, a, null), n && lt(t, e, "src", a.src, a, null);
      return;
    case "input":
      Y("invalid", t);
      var r = l = s = i = null,
        c = null,
        d = null;
      for (n in a) if (a.hasOwnProperty(n)) {
        var f = a[n];
        if (f != null) switch (n) {
          case "name":
            i = f;
            break;
          case "type":
            s = f;
            break;
          case "checked":
            c = f;
            break;
          case "defaultChecked":
            d = f;
            break;
          case "value":
            l = f;
            break;
          case "defaultValue":
            r = f;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            if (f != null) throw Error(B(137, e));
            break;
          default:
            lt(t, e, n, f, a, null);
        }
      }
      $h(t, l, r, c, d, s, i, !1);
      return;
    case "select":
      Y("invalid", t), n = s = l = null;
      for (i in a) if (a.hasOwnProperty(i) && (r = a[i], r != null)) switch (i) {
        case "value":
          l = r;
          break;
        case "defaultValue":
          s = r;
          break;
        case "multiple":
          n = r;
        default:
          lt(t, e, i, r, a, null);
      }
      e = l, a = s, t.multiple = !!n, e != null ? Ki(t, !!n, e, !1) : a != null && Ki(t, !!n, a, !0);
      return;
    case "textarea":
      Y("invalid", t), l = i = n = null;
      for (s in a) if (a.hasOwnProperty(s) && (r = a[s], r != null)) switch (s) {
        case "value":
          n = r;
          break;
        case "defaultValue":
          i = r;
          break;
        case "children":
          l = r;
          break;
        case "dangerouslySetInnerHTML":
          if (r != null) throw Error(B(91));
          break;
        default:
          lt(t, e, s, r, a, null);
      }
      Ph(t, n, i, l);
      return;
    case "option":
      for (c in a) if (a.hasOwnProperty(c) && (n = a[c], n != null)) switch (c) {
        case "selected":
          t.selected = n && typeof n !== "function" && typeof n !== "symbol";
          break;
        default:
          lt(t, e, c, n, a, null);
      }
      return;
    case "dialog":
      Y("beforetoggle", t), Y("toggle", t), Y("cancel", t), Y("close", t);
      break;
    case "iframe":
    case "object":
      Y("load", t);
      break;
    case "video":
    case "audio":
      for (n = 0; n < vs.length; n++) Y(vs[n], t);
      break;
    case "image":
      Y("error", t), Y("load", t);
      break;
    case "details":
      Y("toggle", t);
      break;
    case "embed":
    case "source":
    case "link":
      Y("error", t), Y("load", t);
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
      for (d in a) if (a.hasOwnProperty(d) && (n = a[d], n != null)) switch (d) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(B(137, e));
        default:
          lt(t, e, d, n, a, null);
      }
      return;
    default:
      if (Ad(e)) {
        for (f in a) a.hasOwnProperty(f) && (n = a[f], n !== void 0 && ld(t, e, f, n, a, void 0));
        return;
      }
  }
  for (r in a) a.hasOwnProperty(r) && (n = a[r], n != null && lt(t, e, r, n, a, null));
}
function TA(t, e, a, n) {
  switch (e) {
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
      var i = null,
        l = null,
        s = null,
        r = null,
        c = null,
        d = null,
        f = null;
      for (g in a) {
        var h = a[g];
        if (a.hasOwnProperty(g) && h != null) switch (g) {
          case "checked":
            break;
          case "value":
            break;
          case "defaultValue":
            c = h;
          default:
            n.hasOwnProperty(g) || lt(t, e, g, null, n, h);
        }
      }
      for (var m in n) {
        var g = n[m];
        if (h = a[m], n.hasOwnProperty(m) && (g != null || h != null)) switch (m) {
          case "type":
            l = g;
            break;
          case "name":
            i = g;
            break;
          case "checked":
            d = g;
            break;
          case "defaultChecked":
            f = g;
            break;
          case "value":
            s = g;
            break;
          case "defaultValue":
            r = g;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            if (g != null) throw Error(B(137, e));
            break;
          default:
            g !== h && lt(t, e, m, g, n, h);
        }
      }
      Du(t, s, r, c, d, f, l, i);
      return;
    case "select":
      g = s = r = m = null;
      for (l in a) if (c = a[l], a.hasOwnProperty(l) && c != null) switch (l) {
        case "value":
          break;
        case "multiple":
          g = c;
        default:
          n.hasOwnProperty(l) || lt(t, e, l, null, n, c);
      }
      for (i in n) if (l = n[i], c = a[i], n.hasOwnProperty(i) && (l != null || c != null)) switch (i) {
        case "value":
          m = l;
          break;
        case "defaultValue":
          r = l;
          break;
        case "multiple":
          s = l;
        default:
          l !== c && lt(t, e, i, l, n, c);
      }
      e = r, a = s, n = g, m != null ? Ki(t, !!a, m, !1) : !!n !== !!a && (e != null ? Ki(t, !!a, e, !0) : Ki(t, !!a, a ? [] : "", !1));
      return;
    case "textarea":
      g = m = null;
      for (r in a) if (i = a[r], a.hasOwnProperty(r) && i != null && !n.hasOwnProperty(r)) switch (r) {
        case "value":
          break;
        case "children":
          break;
        default:
          lt(t, e, r, null, n, i);
      }
      for (s in n) if (i = n[s], l = a[s], n.hasOwnProperty(s) && (i != null || l != null)) switch (s) {
        case "value":
          m = i;
          break;
        case "defaultValue":
          g = i;
          break;
        case "children":
          break;
        case "dangerouslySetInnerHTML":
          if (i != null) throw Error(B(91));
          break;
        default:
          i !== l && lt(t, e, s, i, n, l);
      }
      Jh(t, m, g);
      return;
    case "option":
      for (var A in a) if (m = a[A], a.hasOwnProperty(A) && m != null && !n.hasOwnProperty(A)) switch (A) {
        case "selected":
          t.selected = !1;
          break;
        default:
          lt(t, e, A, null, n, m);
      }
      for (c in n) if (m = n[c], g = a[c], n.hasOwnProperty(c) && m !== g && (m != null || g != null)) switch (c) {
        case "selected":
          t.selected = m && typeof m !== "function" && typeof m !== "symbol";
          break;
        default:
          lt(t, e, c, m, n, g);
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
      for (var b in a) m = a[b], a.hasOwnProperty(b) && m != null && !n.hasOwnProperty(b) && lt(t, e, b, null, n, m);
      for (d in n) if (m = n[d], g = a[d], n.hasOwnProperty(d) && m !== g && (m != null || g != null)) switch (d) {
        case "children":
        case "dangerouslySetInnerHTML":
          if (m != null) throw Error(B(137, e));
          break;
        default:
          lt(t, e, d, m, n, g);
      }
      return;
    default:
      if (Ad(e)) {
        for (var w in a) m = a[w], a.hasOwnProperty(w) && m !== void 0 && !n.hasOwnProperty(w) && ld(t, e, w, void 0, n, m);
        for (f in n) m = n[f], g = a[f], !n.hasOwnProperty(f) || m === g || m === void 0 && g === void 0 || ld(t, e, f, m, n, g);
        return;
      }
  }
  for (var u in a) m = a[u], a.hasOwnProperty(u) && m != null && !n.hasOwnProperty(u) && lt(t, e, u, null, n, m);
  for (h in n) m = n[h], g = a[h], !n.hasOwnProperty(h) || m === g || m == null && g == null || lt(t, e, h, m, n, g);
}
function hh(t) {
  switch (t) {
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
function MA() {
  if (typeof performance.getEntriesByType === "function") {
    for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
      var i = a[n],
        {
          transferSize: l,
          initiatorType: s,
          duration: r
        } = i;
      if (l && r && hh(s)) {
        s = 0, r = i.responseEnd;
        for (n += 1; n < a.length; n++) {
          var c = a[n],
            d = c.startTime;
          if (d > r) break;
          var f = c.transferSize,
            h = c.initiatorType;
          f && hh(h) && (c = c.responseEnd, s += f * (c < r ? 1 : (r - d) / (c - d)));
        }
        if (--n, e += 8 * (l + s) / (i.duration / 1000), t++, 10 < t) break;
      }
    }
    if (0 < t) return e / t / 1e6;
  }
  return navigator.connection && (t = navigator.connection.downlink, typeof t === "number") ? t : 5;
}
var sd = null,
  rd = null;
function vo(t) {
  return t.nodeType === 9 ? t : t.ownerDocument;
}
function gh(t) {
  switch (t) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function ay(t, e) {
  if (t === 0) switch (e) {
    case "svg":
      return 1;
    case "math":
      return 2;
    default:
      return 0;
  }
  return t === 1 && e === "foreignObject" ? 0 : t;
}
function od(t, e) {
  return t === "textarea" || t === "noscript" || typeof e.children === "string" || typeof e.children === "number" || typeof e.children === "bigint" || typeof e.dangerouslySetInnerHTML === "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
}
var gu = null;
function zA() {
  var t = window.event;
  if (t && t.type === "popstate") {
    if (t === gu) return !1;
    return gu = t, !0;
  }
  return gu = null, !1;
}
var ny = typeof setTimeout === "function" ? setTimeout : void 0,
  GA = typeof clearTimeout === "function" ? clearTimeout : void 0,
  vh = typeof Promise === "function" ? Promise : void 0,
  RA = typeof queueMicrotask === "function" ? queueMicrotask : typeof vh < "u" ? function (t) {
    return vh.resolve(null).then(t).catch(UA);
  } : ny;
function UA(t) {
  setTimeout(function () {
    throw t;
  });
}
function Bn(t) {
  return t === "head";
}
function yh(t, e) {
  var a = e,
    n = 0;
  do {
    var i = a.nextSibling;
    if (t.removeChild(a), i && i.nodeType === 8) if (a = i.data, a === "/$" || a === "/&") {
      if (n === 0) {
        t.removeChild(i), ll(e);
        return;
      }
      n--;
    } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") n++;else if (a === "html") rs(t.ownerDocument.documentElement);else if (a === "head") {
      a = t.ownerDocument.head, rs(a);
      for (var l = a.firstChild; l;) {
        var s = l.nextSibling,
          r = l.nodeName;
        l[Bs] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && l.rel.toLowerCase() === "stylesheet" || a.removeChild(l), l = s;
      }
    } else a === "body" && rs(t.ownerDocument.body);
    a = i;
  } while (a);
  ll(e);
}
function bh(t, e) {
  var a = t;
  t = 0;
  do {
    var n = a.nextSibling;
    if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, __tunnel.setStyle(a, "display", "none")) : (__tunnel.setStyle(a, "display", a._stashedDisplay || ""), a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), n && n.nodeType === 8) if (a = n.data, a === "/$") {
      if (t === 0) break;else t--;
    } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
    a = n;
  } while (a);
}
function cd(t) {
  var e = t.firstChild;
  e && e.nodeType === 10 && (e = e.nextSibling);
  for (; e;) {
    var a = e;
    switch (e = e.nextSibling, a.nodeName) {
      case "HTML":
      case "HEAD":
      case "BODY":
        cd(a), bd(a);
        continue;
      case "SCRIPT":
      case "STYLE":
        continue;
      case "LINK":
        if (a.rel.toLowerCase() === "stylesheet") continue;
    }
    t.removeChild(a);
  }
}
function LA(t, e, a, n) {
  for (; t.nodeType === 1;) {
    var i = a;
    if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
      if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
    } else if (!n) {
      if (e === "input" && t.type === "hidden") {
        var l = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === l) return t;
      } else return t;
    } else if (!t[Bs]) switch (e) {
      case "meta":
        if (!t.hasAttribute("itemprop")) break;
        return t;
      case "link":
        if (l = t.getAttribute("rel"), l === "stylesheet" && t.hasAttribute("data-precedence")) break;else if (l !== i.rel || t.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || t.getAttribute("title") !== (i.title == null ? null : i.title)) break;
        return t;
      case "style":
        if (t.hasAttribute("data-precedence")) break;
        return t;
      case "script":
        if (l = t.getAttribute("src"), (l !== (i.src == null ? null : i.src) || t.getAttribute("type") !== (i.type == null ? null : i.type) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && l && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
        return t;
      default:
        return t;
    }
    if (t = je(t.nextSibling), t === null) break;
  }
  return null;
}
function FA(t, e, a) {
  if (e === "") return null;
  for (; t.nodeType !== 3;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a) return null;
    if (t = je(t.nextSibling), t === null) return null;
  }
  return t;
}
function iy(t, e) {
  for (; t.nodeType !== 8;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e) return null;
    if (t = je(t.nextSibling), t === null) return null;
  }
  return t;
}
function ud(t) {
  return t.data === "$?" || t.data === "$~";
}
function dd(t) {
  return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
}
function HA(t, e) {
  var a = t.ownerDocument;
  if (t.data === "$~") t._reactRetry = e;else if (t.data !== "$?" || a.readyState !== "loading") e();else {
    var n = function () {
      e(), a.removeEventListener("DOMContentLoaded", n);
    };
    a.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
  }
}
function je(t) {
  for (; t != null; t = t.nextSibling) {
    var e = t.nodeType;
    if (e === 1 || e === 3) break;
    if (e === 8) {
      if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
      if (e === "/$" || e === "/&") return null;
    }
  }
  return t;
}
var fd = null;
function Ah(t) {
  t = t.nextSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var a = t.data;
      if (a === "/$" || a === "/&") {
        if (e === 0) return je(t.nextSibling);
        e--;
      } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
    }
    t = t.nextSibling;
  }
  return null;
}
function xh(t) {
  t = t.previousSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var a = t.data;
      if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
        if (e === 0) return t;
        e--;
      } else a !== "/$" && a !== "/&" || e++;
    }
    t = t.previousSibling;
  }
  return null;
}
function ly(t, e, a) {
  switch (e = vo(a), t) {
    case "html":
      if (t = e.documentElement, !t) throw Error(B(452));
      return t;
    case "head":
      if (t = e.head, !t) throw Error(B(453));
      return t;
    case "body":
      if (t = e.body, !t) throw Error(B(454));
      return t;
    default:
      throw Error(B(451));
  }
}
function rs(t) {
  for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
  bd(t);
}
var Ke = new Map(),
  wh = new Set();
function yo(t) {
  return typeof t.getRootNode === "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
}
var ja = tt.d;
tt.d = {
  f: qA,
  r: jA,
  D: KA,
  C: QA,
  L: YA,
  m: VA,
  X: IA,
  S: ZA,
  M: WA
};
function qA() {
  var t = ja.f(),
    e = Ro();
  return t || e;
}
function jA(t) {
  var e = sl(t);
  e !== null && e.tag === 5 && e.type === "form" ? tv(e) : ja.r(t);
}
var ul = typeof document > "u" ? null : document;
function sy(t, e, a) {
  var n = ul;
  if (n && typeof e === "string" && e) {
    var i = Ue(e);
    i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a === "string" && (i += '[crossorigin="' + a + '"]'), wh.has(i) || (wh.add(i), t = {
      rel: t,
      crossOrigin: a,
      href: e
    }, n.querySelector(i) === null && (e = n.createElement("link"), Wt(e, "link", t), Ht(e), n.head.appendChild(e)));
  }
}
function KA(t) {
  ja.D(t), sy("dns-prefetch", t, null);
}
function QA(t, e) {
  ja.C(t, e), sy("preconnect", t, e);
}
function YA(t, e, a) {
  ja.L(t, e, a);
  var n = ul;
  if (n && t && e) {
    var i = 'link[rel="preload"][as="' + Ue(e) + '"]';
    e === "image" ? a && a.imageSrcSet ? (i += '[imagesrcset="' + Ue(a.imageSrcSet) + '"]', typeof a.imageSizes === "string" && (i += '[imagesizes="' + Ue(a.imageSizes) + '"]')) : i += '[href="' + Ue(t) + '"]' : i += '[href="' + Ue(t) + '"]';
    var l = i;
    switch (e) {
      case "style":
        l = il(t);
        break;
      case "script":
        l = dl(t);
    }
    Ke.has(l) || (t = ht({
      rel: "preload",
      href: e === "image" && a && a.imageSrcSet ? void 0 : t,
      as: e
    }, a), Ke.set(l, t), n.querySelector(i) !== null || e === "style" && n.querySelector(Ts(l)) || e === "script" && n.querySelector(Ms(l)) || (e = n.createElement("link"), Wt(e, "link", t), Ht(e), n.head.appendChild(e)));
  }
}
function VA(t, e) {
  ja.m(t, e);
  var a = ul;
  if (a && t) {
    var n = e && typeof e.as === "string" ? e.as : "script",
      i = 'link[rel="modulepreload"][as="' + Ue(n) + '"][href="' + Ue(t) + '"]',
      l = i;
    switch (n) {
      case "audioworklet":
      case "paintworklet":
      case "serviceworker":
      case "sharedworker":
      case "worker":
      case "script":
        l = dl(t);
    }
    if (!Ke.has(l) && (t = ht({
      rel: "modulepreload",
      href: t
    }, e), Ke.set(l, t), a.querySelector(i) === null)) {
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          if (a.querySelector(Ms(l))) return;
      }
      n = a.createElement("link"), Wt(n, "link", t), Ht(n), a.head.appendChild(n);
    }
  }
}
function ZA(t, e, a) {
  ja.S(t, e, a);
  var n = ul;
  if (n && t) {
    var i = ji(n).hoistableStyles,
      l = il(t);
    e = e || "default";
    var s = i.get(l);
    if (!s) {
      var r = {
        loading: 0,
        preload: null
      };
      if (s = n.querySelector(Ts(l))) r.loading = 5;else {
        t = ht({
          rel: "stylesheet",
          href: t,
          "data-precedence": e
        }, a), (a = Ke.get(l)) && nf(t, a);
        var c = s = n.createElement("link");
        Ht(c), Wt(c, "link", t), c._p = new Promise(function (d, f) {
          c.onload = d, c.onerror = f;
        }), c.addEventListener("load", function () {
          r.loading |= 1;
        }), c.addEventListener("error", function () {
          r.loading |= 2;
        }), r.loading |= 4, Kr(s, e, n);
      }
      s = {
        type: "stylesheet",
        instance: s,
        count: 1,
        state: r
      }, i.set(l, s);
    }
  }
}
function IA(t, e) {
  ja.X(t, e);
  var a = ul;
  if (a && t) {
    var n = ji(a).hoistableScripts,
      i = dl(t),
      l = n.get(i);
    l || (l = a.querySelector(Ms(i)), l || (t = ht({
      src: t,
      async: !0
    }, e), (e = Ke.get(i)) && lf(t, e), l = a.createElement("script"), Ht(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function WA(t, e) {
  ja.M(t, e);
  var a = ul;
  if (a && t) {
    var n = ji(a).hoistableScripts,
      i = dl(t),
      l = n.get(i);
    l || (l = a.querySelector(Ms(i)), l || (t = ht({
      src: t,
      async: !0,
      type: "module"
    }, e), (e = Ke.get(i)) && lf(t, e), l = a.createElement("script"), Ht(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function Ch(t, e, a, n) {
  var i = (i = pn.current) ? yo(i) : null;
  if (!i) throw Error(B(446));
  switch (t) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof a.precedence === "string" && typeof a.href === "string" ? (e = il(a.href), a = ji(i).hoistableStyles, n = a.get(e), n || (n = {
        type: "style",
        instance: null,
        count: 0,
        state: null
      }, a.set(e, n)), n) : {
        type: "void",
        instance: null,
        count: 0,
        state: null
      };
    case "link":
      if (a.rel === "stylesheet" && typeof a.href === "string" && typeof a.precedence === "string") {
        t = il(a.href);
        var l = ji(i).hoistableStyles,
          s = l.get(t);
        if (s || (i = i.ownerDocument || i, s = {
          type: "stylesheet",
          instance: null,
          count: 0,
          state: {
            loading: 0,
            preload: null
          }
        }, l.set(t, s), (l = i.querySelector(Ts(t))) && !l._p && (s.instance = l, s.state.loading = 5), Ke.has(t) || (a = {
          rel: "preload",
          as: "style",
          href: a.href,
          crossOrigin: a.crossOrigin,
          integrity: a.integrity,
          media: a.media,
          hrefLang: a.hrefLang,
          referrerPolicy: a.referrerPolicy
        }, Ke.set(t, a), l || XA(i, t, a, s.state))), e && n === null) throw Error(B(528, ""));
        return s;
      }
      if (e && n !== null) throw Error(B(529, ""));
      return null;
    case "script":
      return e = a.async, a = a.src, typeof a === "string" && e && typeof e !== "function" && typeof e !== "symbol" ? (e = dl(a), a = ji(i).hoistableScripts, n = a.get(e), n || (n = {
        type: "script",
        instance: null,
        count: 0,
        state: null
      }, a.set(e, n)), n) : {
        type: "void",
        instance: null,
        count: 0,
        state: null
      };
    default:
      throw Error(B(444, t));
  }
}
function il(t) {
  return 'href="' + Ue(t) + '"';
}
function Ts(t) {
  return 'link[rel="stylesheet"][' + t + "]";
}
function ry(t) {
  return ht({}, t, {
    "data-precedence": t.precedence,
    precedence: null
  });
}
function XA(t, e, a, n) {
  t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"), n.preload = e, e.addEventListener("load", function () {
    return n.loading |= 1;
  }), e.addEventListener("error", function () {
    return n.loading |= 2;
  }), Wt(e, "link", a), Ht(e), t.head.appendChild(e));
}
function dl(t) {
  return '[src="' + Ue(t) + '"]';
}
function Ms(t) {
  return "script[async]" + t;
}
function Sh(t, e, a) {
  if (e.count++, e.instance === null) switch (e.type) {
    case "style":
      var n = t.querySelector('style[data-href~="' + Ue(a.href) + '"]');
      if (n) return e.instance = n, Ht(n), n;
      var i = ht({}, a, {
        "data-href": a.href,
        "data-precedence": a.precedence,
        href: null,
        precedence: null
      });
      return n = (t.ownerDocument || t).createElement("style"), Ht(n), Wt(n, "style", i), Kr(n, a.precedence, t), e.instance = n;
    case "stylesheet":
      i = il(a.href);
      var l = t.querySelector(Ts(i));
      if (l) return e.state.loading |= 4, e.instance = l, Ht(l), l;
      n = ry(a), (i = Ke.get(i)) && nf(n, i), l = (t.ownerDocument || t).createElement("link"), Ht(l);
      var s = l;
      return s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), e.state.loading |= 4, Kr(l, a.precedence, t), e.instance = l;
    case "script":
      if (l = dl(a.src), i = t.querySelector(Ms(l))) return e.instance = i, Ht(i), i;
      if (n = a, i = Ke.get(l)) n = ht({}, a), lf(n, i);
      return t = t.ownerDocument || t, i = t.createElement("script"), Ht(i), Wt(i, "link", n), t.head.appendChild(i), e.instance = i;
    case "void":
      return null;
    default:
      throw Error(B(443, e.type));
  } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Kr(n, a.precedence, t));
  return e.instance;
}
function Kr(t, e, a) {
  for (var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = n.length ? n[n.length - 1] : null, l = i, s = 0; s < n.length; s++) {
    var r = n[s];
    if (r.dataset.precedence === e) l = r;else if (l !== i) break;
  }
  l ? l.parentNode.insertBefore(t, l.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
}
function nf(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
}
function lf(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
}
var Qr = null;
function Eh(t, e, a) {
  if (Qr === null) {
    var n = new Map(),
      i = Qr = new Map();
    i.set(a, n);
  } else i = Qr, n = i.get(a), n || (n = new Map(), i.set(a, n));
  if (n.has(t)) return n;
  n.set(t, null), a = a.getElementsByTagName(t);
  for (i = 0; i < a.length; i++) {
    var l = a[i];
    if (!(l[Bs] || l[Vt] || t === "link" && l.getAttribute("rel") === "stylesheet") && l.namespaceURI !== "http://www.w3.org/2000/svg") {
      var s = l.getAttribute(e) || "";
      s = t + s;
      var r = n.get(s);
      r ? r.push(l) : n.set(s, [l]);
    }
  }
  return n;
}
function Bh(t, e, a) {
  t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null);
}
function $A(t, e, a) {
  if (a === 1 || e.itemProp != null) return !1;
  switch (t) {
    case "meta":
    case "title":
      return !0;
    case "style":
      if (typeof e.precedence !== "string" || typeof e.href !== "string" || e.href === "") break;
      return !0;
    case "link":
      if (typeof e.rel !== "string" || typeof e.href !== "string" || e.href === "" || e.onLoad || e.onError) break;
      switch (e.rel) {
        case "stylesheet":
          return t = e.disabled, typeof e.precedence === "string" && t == null;
        default:
          return !0;
      }
    case "script":
      if (e.async && typeof e.async !== "function" && typeof e.async !== "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src === "string") return !0;
  }
  return !1;
}
function oy(t) {
  return t.type === "stylesheet" && (t.state.loading & 3) === 0 ? !1 : !0;
}
function JA(t, e, a, n) {
  if (a.type === "stylesheet" && (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
    if (a.instance === null) {
      var i = il(n.href),
        l = e.querySelector(Ts(i));
      if (l) {
        e = l._p, e !== null && typeof e === "object" && typeof e.then === "function" && (t.count++, t = bo.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = l, Ht(l);
        return;
      }
      l = e.ownerDocument || e, n = ry(n), (i = Ke.get(i)) && nf(n, i), l = l.createElement("link"), Ht(l);
      var s = l;
      s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), a.instance = l;
    }
    t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = bo.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
  }
}
var vu = 0;
function PA(t, e) {
  return t.stylesheets && t.count === 0 && Yr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (a) {
    var n = setTimeout(function () {
      if (t.stylesheets && Yr(t, t.stylesheets), t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, 60000 + e);
    0 < t.imgBytes && vu === 0 && (vu = 62500 * MA());
    var i = setTimeout(function () {
      if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Yr(t, t.stylesheets), t.unsuspend)) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, (t.imgBytes > vu ? 50 : 800) + e);
    return t.unsuspend = a, function () {
      t.unsuspend = null, clearTimeout(n), clearTimeout(i);
    };
  } : null;
}
function bo() {
  if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets) Yr(this, this.stylesheets);else if (this.unsuspend) {
      var t = this.unsuspend;
      this.unsuspend = null, t();
    }
  }
}
var Ao = null;
function Yr(t, e) {
  t.stylesheets = null, t.unsuspend !== null && (t.count++, Ao = new Map(), e.forEach(t8, t), Ao = null, bo.call(t));
}
function t8(t, e) {
  if (!(e.state.loading & 4)) {
    var a = Ao.get(t);
    if (a) var n = a.get(null);else {
      a = new Map(), Ao.set(t, a);
      for (var i = t.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < i.length; l++) {
        var s = i[l];
        if (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") a.set(s.dataset.precedence, s), n = s;
      }
      n && a.set(null, n);
    }
    i = e.instance, s = i.getAttribute("data-precedence"), l = a.get(s) || n, l === n && a.set(null, i), a.set(s, i), this.count++, n = bo.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), l ? l.parentNode.insertBefore(i, l.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
  }
}
var bs = {
  $$typeof: ka,
  Provider: null,
  Consumer: null,
  _currentValue: In,
  _currentValue2: In,
  _threadCount: 0
};
function e8(t, e, a, n, i, l, s, r, c) {
  this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Qc(0), this.hiddenUpdates = Qc(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = l, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
}
function a8(t, e, a, n, i, l, s, r, c, d, f, h) {
  return t = new e8(t, e, a, s, c, d, f, h, r), e = 1, l === !0 && (e |= 24), l = Ae(3, null, null, e), t.current = l, l.stateNode = t, e = Od(), e.refCount++, t.pooledCache = e, e.refCount++, l.memoizedState = {
    element: n,
    isDehydrated: a,
    cache: e
  }, zd(l), t;
}
function n8(t) {
  if (!t) return Li;
  return t = Li, t;
}
function cy(t, e, a, n, i, l) {
  i = n8(i), n.context === null ? n.context = i : n.pendingContext = i, n = Jn(e), n.payload = {
    element: a
  }, l = l === void 0 ? null : l, l !== null && (n.callback = l), a = Pn(t, n, e), a !== null && (de(a, t, e), Pl(a, t, e));
}
function _h(t, e) {
  if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
    var a = t.retryLane;
    t.retryLane = a !== 0 && a < e ? a : e;
  }
}
function sf(t, e) {
  _h(t, e), (t = t.alternate) && _h(t, e);
}
function uy(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = ci(t, 67108864);
    e !== null && de(e, t, 67108864), sf(t, 67108864);
  }
}
function Dh(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = qe();
    e = Yh(e);
    var a = ci(t, e);
    a !== null && de(a, t, e), sf(t, e);
  }
}
var xo = !0;
function i8(t, e, a, n) {
  var i = F.T;
  F.T = null;
  var l = tt.p;
  try {
    tt.p = 2, rf(t, e, a, n);
  } finally {
    tt.p = l, F.T = i;
  }
}
function l8(t, e, a, n) {
  var i = F.T;
  F.T = null;
  var l = tt.p;
  try {
    tt.p = 8, rf(t, e, a, n);
  } finally {
    tt.p = l, F.T = i;
  }
}
function rf(t, e, a, n) {
  if (xo) {
    var i = md(n);
    if (i === null) hu(t, e, n, wo, a), Nh(t, n);else if (r8(i, t, e, a, n)) n.stopPropagation();else if (Nh(t, n), e & 4 && -1 < s8.indexOf(t)) {
      for (; i !== null;) {
        var l = sl(i);
        if (l !== null) switch (l.tag) {
          case 3:
            if (l = l.stateNode, l.current.memoizedState.isDehydrated) {
              var s = Qn(l.pendingLanes);
              if (s !== 0) {
                var r = l;
                r.pendingLanes |= 2;
                for (r.entangledLanes |= 2; s;) {
                  var c = 1 << 31 - Se(s);
                  r.entanglements[1] |= c, s &= ~c;
                }
                qa(l), (P & 6) === 0 && (uo = we() + 500, Os(0, !1));
              }
            }
            break;
          case 31:
          case 13:
            r = ci(l, 2), r !== null && de(r, l, 2), Ro(), sf(l, 2);
        }
        if (l = md(n), l === null && hu(t, e, n, wo, a), l === i) break;
        i = l;
      }
      i !== null && n.stopPropagation();
    } else hu(t, e, n, null, a);
  }
}
function md(t) {
  return t = xd(t), of(t);
}
var wo = null;
function of(t) {
  if (wo = null, t = Ti(t), t !== null) {
    var e = ws(t);
    if (e === null) t = null;else {
      var a = e.tag;
      if (a === 13) {
        if (t = Mh(e), t !== null) return t;
        t = null;
      } else if (a === 31) {
        if (t = zh(e), t !== null) return t;
        t = null;
      } else if (a === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    }
  }
  return wo = t, null;
}
function dy(t) {
  switch (t) {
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
    case "resize":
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
    case "scroll":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 8;
    case "message":
      switch (j0()) {
        case Lh:
          return 2;
        case Fh:
          return 8;
        case Xr:
        case K0:
          return 32;
        case Hh:
          return 268435456;
        default:
          return 32;
      }
    default:
      return 32;
  }
}
var pd = !1,
  yn = null,
  bn = null,
  An = null,
  As = new Map(),
  xs = new Map(),
  on = [],
  s8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
function Nh(t, e) {
  switch (t) {
    case "focusin":
    case "focusout":
      yn = null;
      break;
    case "dragenter":
    case "dragleave":
      bn = null;
      break;
    case "mouseover":
    case "mouseout":
      An = null;
      break;
    case "pointerover":
    case "pointerout":
      As.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      xs.delete(e.pointerId);
  }
}
function Fl(t, e, a, n, i, l) {
  if (t === null || t.nativeEvent !== l) return t = {
    blockedOn: e,
    domEventName: a,
    eventSystemFlags: n,
    nativeEvent: l,
    targetContainers: [i]
  }, e !== null && (e = sl(e), e !== null && uy(e)), t;
  return t.eventSystemFlags |= n, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t;
}
function r8(t, e, a, n, i) {
  switch (e) {
    case "focusin":
      return yn = Fl(yn, t, e, a, n, i), !0;
    case "dragenter":
      return bn = Fl(bn, t, e, a, n, i), !0;
    case "mouseover":
      return An = Fl(An, t, e, a, n, i), !0;
    case "pointerover":
      var l = i.pointerId;
      return As.set(l, Fl(As.get(l) || null, t, e, a, n, i)), !0;
    case "gotpointercapture":
      return l = i.pointerId, xs.set(l, Fl(xs.get(l) || null, t, e, a, n, i)), !0;
  }
  return !1;
}
function fy(t) {
  var e = Ti(t.target);
  if (e !== null) {
    var a = ws(e);
    if (a !== null) {
      if (e = a.tag, e === 13) {
        if (e = Mh(a), e !== null) {
          t.blockedOn = e, pp(t.priority, function () {
            Dh(a);
          });
          return;
        }
      } else if (e === 31) {
        if (e = zh(a), e !== null) {
          t.blockedOn = e, pp(t.priority, function () {
            Dh(a);
          });
          return;
        }
      } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
        t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
        return;
      }
    }
  }
  t.blockedOn = null;
}
function Vr(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var a = md(t.nativeEvent);
    if (a === null) {
      a = t.nativeEvent;
      var n = new a.constructor(a.type, a);
      ku = n, a.target.dispatchEvent(n), ku = null;
    } else return e = sl(a), e !== null && uy(e), t.blockedOn = a, !1;
    e.shift();
  }
  return !0;
}
function kh(t, e, a) {
  Vr(t) && a.delete(e);
}
function o8() {
  pd = !1, yn !== null && Vr(yn) && (yn = null), bn !== null && Vr(bn) && (bn = null), An !== null && Vr(An) && (An = null), As.forEach(kh), xs.forEach(kh);
}
function Nr(t, e) {
  t.blockedOn === e && (t.blockedOn = null, pd || (pd = !0, qn(Hn, o8)));
}
var kr = null;
function Oh(t) {
  kr !== t && (kr = t, qn(Hn, function () {
    kr === t && (kr = null);
    for (var e = 0; e < t.length; e += 3) {
      var a = t[e],
        n = t[e + 1],
        i = t[e + 2];
      if (typeof n !== "function") if (of(n || a) === null) continue;else break;
      var l = sl(a);
      l !== null && (t.splice(e, 3), e -= 3, Vu(l, {
        pending: !0,
        data: i,
        method: a.method,
        action: n
      }, n, i));
    }
  }));
}
function ll(t) {
  function e(c) {
    return Nr(c, t);
  }
  yn !== null && Nr(yn, t), bn !== null && Nr(bn, t), An !== null && Nr(An, t), As.forEach(e), xs.forEach(e);
  for (var a = 0; a < on.length; a++) {
    var n = on[a];
    n.blockedOn === t && (n.blockedOn = null);
  }
  for (; 0 < on.length && (a = on[0], a.blockedOn === null);) fy(a), a.blockedOn === null && on.shift();
  if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (n = 0; n < a.length; n += 3) {
    var i = a[n],
      l = a[n + 1],
      s = i[fe] || null;
    if (typeof l === "function") s || Oh(a);else if (s) {
      var r = null;
      if (l && l.hasAttribute("formAction")) {
        if (i = l, s = l[fe] || null) r = s.formAction;else if (of(i) !== null) continue;
      } else r = s.action;
      typeof r === "function" ? a[n + 1] = r : (a.splice(n, 3), n -= 3), Oh(a);
    }
  }
}
function c8() {
  function t(l) {
    l.canIntercept && l.info === "react-transition" && l.intercept({
      handler: function () {
        return new Promise(function (s) {
          return i = s;
        });
      },
      focusReset: "manual",
      scroll: "manual"
    });
  }
  function e() {
    i !== null && (i(), i = null), n || setTimeout(a, 20);
  }
  function a() {
    if (!n && !navigation.transition) {
      var l = navigation.currentEntry;
      l && l.url != null && navigation.navigate(l.url, {
        state: l.getState(),
        info: "react-transition",
        history: "replace"
      });
    }
  }
  if (typeof navigation === "object") {
    var n = !1,
      i = null;
    return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function () {
      n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), i !== null && (i(), i = null);
    };
  }
}
function cf(t) {
  this._internalRoot = t;
}
uf.prototype.render = cf.prototype.render = function (t) {
  var e = this._internalRoot;
  if (e === null) throw Error(B(409));
  var a = e.current,
    n = qe();
  cy(a, n, t, e, null, null);
};
uf.prototype.unmount = cf.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    cy(t.current, 2, null, t, null, null), Ro(), e[Es] = null;
  }
};
function uf(t) {
  this._internalRoot = t;
}
uf.prototype.unstable_scheduleHydration = function (t) {
  if (t) {
    var e = Vh();
    t = {
      blockedOn: null,
      target: t,
      priority: e
    };
    for (var a = 0; a < on.length && e !== 0 && e < on[a].priority; a++);
    on.splice(a, 0, t), a === 0 && fy(t);
  }
};
var Th = dc;
if (Th !== "19.2.5") throw Error(B(527, Th, "19.2.5"));
tt.findDOMNode = function (t) {
  var e = t._reactInternals;
  if (e === void 0) {
    if (typeof t.render === "function") throw Error(B(188));
    throw t = Object.keys(t).join(","), Error(B(268, t));
  }
  return t = G0(e), t = t !== null ? Gh(t) : null, t = t === null ? null : t.stateNode, t;
};
var u8 = {
  bundleType: 0,
  version: "19.2.5",
  rendererPackageName: "react-dom",
  currentDispatcherRef: F,
  reconcilerVersion: "19.2.5"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  if (Ni = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Ni.isDisabled && Ni.supportsFiber) try {
    Cs = Ni.inject(u8), Ce = Ni;
  } catch (t) {}
}
var Ni;
var df = function (t, e) {
  if (!z0(t)) throw Error(B(299));
  var a = !1,
    n = "",
    i = lA,
    l = sA,
    s = rA;
  return e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (l = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = a8(t, 1, !1, null, null, a, n, null, i, l, s, c8), t[Es] = e.current, Pv(t), new cf(e);
};
my();
var H = Wm();
var Pe = ["先秦", "兩漢", "魏晉", "南北朝", "隋代", "唐代", "五代", "宋代", "金朝", "元代", "明代", "清代", "近代", "現代"];
function ff(t) {
  let e = Pe.indexOf(t);
  return e === -1 ? Pe.length : e;
}
function Gs(t) {
  return t.replace(/[\u0000-\u001f\u007f'"`\\;<>]/g, "").replace(/--|\/\*|\*\//g, "");
}
function hy(t) {
  return Gs(t).replace(/\s/g, "");
}
function Ka(t) {
  return t === "male" ? "男詩人" : t === "female" ? "女詩人" : "性別不詳";
}
var zs = ["五言絕句", "七言絕句", "六言絕句", "五言律詩", "七言律詩", "五言排律", "七言排律", "四言古詩", "五言古詩", "六言古詩", "七言古詩", "雜言古詩", "樂府", "歌行", "楚辭", "小令", "中調", "長調", "現代詩"],
  m8 = ["一剪梅", "一叢花", "一萼紅", "三姝媚", "三臺", "二郎神", "人南渡", "八六子", "八歸", "八聲甘州", "六丑", "六么令", "六州歌頭", "劍器近", "千秋歲", "千秋歲引", "南浦", "南鄉子", "卜算子", "唐多令", "喜遷鶯", "夜半樂", "夜合花", "夜游宮", "夜飛鵲", "大有", "大酺", "天仙子", "天門謠", "天香", "女冠子", "好事近", "如夢令", "安公子", "定風波", "宴山亭", "宴清都", "寶鼎現", "尉遲杯", "小重山", "少年游", "帝臺春", "御街行", "念奴嬌", "思遠人", "惜分飛", "惜黃花慢", "慶宮春", "憶少年", "憶王孫", "憶秦娥", "憶江南", "望江南", "相見歡", "烏夜啼", "長相思", "漁歌子", "應天長", "戚氏", "拜星月慢", "揚州慢", "摸魚兒", "暗香", "曲游春", "曲玉管", "月下笛", "望海潮", "望湘人", "木蘭花", "木蘭花慢", "玉樓春", "杏花天", "東風第一枝", "柳梢青", "桂枝香", "武陵春", "水調歌頭", "水龍吟", "永遇樂", "江城子", "江神子慢", "法曲獻仙音", "洞仙歌", "浣溪沙", "浪淘沙", "浪淘沙慢", "淡黃柳", "清平樂", "減字木蘭花", "渡江雲", "湘春夜月", "滿庭芳", "滿江紅", "漁家傲", "漢宮春", "澡蘭香", "燭影搖紅", "玉京秋", "玉蝴蝶", "琵琶仙", "瑞鶴仙", "瑞龍吟", "瑣寒窗", "瑤華", "生查子", "留春令", "疏影", "眉嫵", "眼兒媚", "石州慢", "破陣子", "祝英臺近", "秋霽", "竹馬子", "紫萸香慢", "綠頭鴨", "綺寮怨", "綺羅香", "翠樓吟", "聲聲慢", "臨江仙", "花犯", "菩薩蠻", "薄倖", "蘇幕遮", "蘇武慢", "蘭陵王", "虞美人", "蝶戀花", "西江月", "西河", "解語花", "解連環", "訴衷情", "謝池春", "賀新郎", "踏莎行", "迷神引", "過秦樓", "醉垂鞭", "醉花陰", "醜奴兒", "采桑子", "采蓮令", "金明池", "釵頭鳳", "長亭怨慢", "關河令", "阮郎歸", "雙雙燕", "雨霖鈴", "霓裳中序第一", "霜天曉角", "霜葉飛", "青玉案", "青門引", "青門飲", "風入松", "風流子", "驀山溪", "高陽臺", "鳳凰臺上憶吹簫", "鳳簫吟", "鵲橋仙", "鶯啼序", "鷓鴣天", "點絳唇", "齊天樂", "沁園春", "行香子", "朝中措", "畫堂春", "更漏子", "酒泉子", "離亭燕", "燕歸梁", "玲瓏四犯", "醉落魄", "訴衷情近", "感皇恩", "鳳凰閣", "巫山一段雲", "調笑令", "搗練子", "定西番", "河傳", "歸國遙"];
function mf(t) {
  let e = t.replace(/（.*）$/, ""),
    a = e === "詞" ? "小令" : e,
    n = zs.indexOf(a);
  return n === -1 ? zs.length : n;
}
var pf = ["小令", "中調", "長調"];
function gy(t) {
  let e = by(ut(t));
  if (e === 0) return "";
  if (e <= 58) return "小令";
  if (e <= 90) return "中調";
  return "長調";
}
function vy(t, e) {
  let a = t.trim();
  if (a === "詞" || /^詞[（(].+[）)]$/.test(a)) return gy(e) || a;
  return a;
}
function yy(t) {
  return pf.includes(t.trim()) ? `${t} 詞` : t;
}
function ut(t) {
  return t.replace(/\[([^\]|]+)\|[^\]]*\]/g, "$1");
}
function by(t) {
  let e = 0;
  for (let a of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) e += 1;
  return e;
}
function Ay(t, e) {
  let a = ut(t).trim();
  if ([...m8].sort((f, h) => h.length - f.length).find(f => a === f || a.startsWith(`${f}・`) || a.startsWith(`${f}·`) || a.startsWith(`${f}（`) || a.startsWith(`${f}(`))) return gy(e);
  let l = ut(e).split(/[\n，。；！？、,.!?;：:]/).map(f => by(f)).filter(f => f > 0);
  if (l.length === 0) return "";
  let s = l[0] ?? 0;
  if (!l.every(f => f === s)) return "雜言古詩";
  let c = l.length,
    d = s === 4 ? "四言" : s === 5 ? "五言" : s === 6 ? "六言" : s === 7 ? "七言" : "";
  if (!d) return "雜言古詩";
  if (c === 4 && (s === 5 || s === 7 || s === 6)) return `${d}絕句`;
  if (c === 8 && (s === 5 || s === 7)) return `${d}律詩`;
  return `${d}古詩`;
}
function _n(t, e, a, n) {
  let i = t ?? Number.MAX_SAFE_INTEGER,
    l = a ?? Number.MAX_SAFE_INTEGER;
  if (i !== l) return i - l;
  return e.localeCompare(n, "zh-Hant");
}
var p8 = {
  樱: "櫻",
  乡: "鄉",
  国: "國",
  学: "學",
  乐: "樂",
  龙: "龍",
  气: "氣",
  归: "歸",
  梦: "夢",
  声: "聲",
  边: "邊",
  泽: "澤",
  广: "廣",
  岛: "島",
  风: "風",
  云: "雲",
  爱: "愛",
  泪: "淚",
  时: "時",
  间: "間",
  过: "過",
  远: "遠",
  长: "長",
  旧: "舊",
  动: "動",
  诗: "詩",
  词: "詞",
  苏: "蘇",
  晓: "曉",
  举: "舉",
  头: "頭",
  楼: "樓",
  桥: "橋",
  枫: "楓",
  渔: "漁",
  钟: "鐘",
  乌: "烏",
  飞: "飛",
  鸟: "鳥",
  马: "馬",
  车: "車",
  门: "門",
  开: "開",
  关: "關",
  听: "聽",
  说: "說",
  读: "讀",
  写: "寫",
  画: "畫",
  书: "書",
  剑: "劍",
  梦里: "夢裡",
  里: "裡",
  历: "歷",
  万: "萬",
  与: "與",
  为: "為",
  这: "這",
  个: "個",
  来: "來",
  还: "還",
  进: "進",
  远方: "遠方",
  满: "滿",
  红: "紅",
  绿: "綠",
  黄: "黃",
  叶: "葉",
  花开: "花開",
  落花: "落花",
  静: "靜",
  凉: "涼",
  热: "熱",
  忧: "憂",
  愁: "愁",
  怀: "懷",
  忆: "憶",
  恋: "戀",
  别: "別",
  离: "離",
  归来: "歸來",
  乡愁: "鄉愁",
  宫: "宮",
  阙: "闕",
  琼: "瓊",
  楼阁: "樓閣",
  阁: "閣",
  户: "戶",
  圆: "圓",
  缺: "缺",
  愿: "願",
  寿: "壽",
  婵: "嬋",
  娟: "娟",
  杨: "楊",
  柳: "柳",
  桃: "桃"
};
function py(t) {
  let e = "";
  for (let a of ut(t).normalize("NFKC").toLowerCase()) e += p8[a] ?? a;
  return e.replace(/[\s・、。．.,!！?？:：;；「」『』（）()[\]〈〉《》\-_=~〜'"“”‘’/\\|]/g, "");
}
function xy(t, e) {
  let a = py(t),
    n = py(e);
  if (!n) return !0;
  if (a.includes(n)) return !0;
  let i = 0;
  for (let l of a) {
    if (l === n[i]) i += 1;
    if (i >= n.length) return !0;
  }
  return !1;
}
function h8(t) {
  let e = t.codePointAt(0);
  if (e === void 0 || e < 13312 || e > 40959) return null;
  let a = "566332633344555566666677788899999;;;<@C4886678=A555555556666666667777777788888888888888999999999999:;:::::::::;;;;;<<<<<<<<=======>>>>>>>>>>>>>>>????????@@@@AABBCCCDDDEEGJ68:;B556777779D8;;<=F449<?46678888899:::;<<=>;6555667788888899999:::::;;;;;;<<<<<==>>>>>>>>>>>>?@@@AABCD5666778889:::;<>AAAAB;<=48;E77;===>J7<466=82378666777889:::<=>>?AH4:;;?446789<>>55566677777777777777888888888999999999999999::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>>??????????@@@@@@@@@@AAAABBBBBBBCCCDDEEEFGGIJ556889:>D5777777777788888999999999::::::::;;;;;;;<<<<<<<<<<<=======>>>>>>>?????????@@@@@@@AAAABBBCCDHI<?99958<>>B56667788888899;;;<=@5666666777777788888888888888888899999999999:::::::::::::::::::7::::;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>??????@@@@@AABBCCCCDDDEFJJ67789::<=?@I45566777789999::::;;;;;;;<<=====>>>>???BEJ578:<:<>?678899:;;;;<<==566788899999:;;<<>>>??C4755556666666677777777788888888888999::::::::::::::::;;;;;;;;;;;;;;;<<<<<<<<<<=========>>>>>>>>>>>>????????????@@@@@@@AAAAABBBCCCCDEEFL64::<?58;556667777778887999999::;;;;;;<<<<<<<<=====>>>>??@@@AADDFF<<>@66677888888889999999:::::;;;;;<<<<=>>>>???@@@@CD68>?@79=46666778888999999::;;;<<<===>??E8@67888;<<>?@56778899999999::;;;;;;<<<<<=>>>??@@ACD4667667887787777778998888888898999999::99:99999:::99;:;:;::;::::9;::;;;<;;;;;;<;;<;;<;<<;;;<<;;;<<<<<<<<<==<=<=<<<===>==>===>>>>=>>>>?>??>?>>>>???@???????@??@A@BBABBBABBDDCCCDDDFFK578889:::;<=>??A7889955566677777777788888898888888899999999999::999::;:::::;;;;;;;;;;;;;;<;<<<==<<<<<<<<<<<====================>>>>>>>>>>>>>>??>>>>>>???????????????@A@@@@@@AAAAAABBBBBBBBBBBBCCDDDEEEEGGGII8::;<77889999:::;;;;;<<<<<<<<<<<<=====>>>>???@@@@BBDE7:=6589:;<?AG99::<>?68:9:9:;;;<??667777778889999999999::::::::::;;;;;;<<<<<<<<<<<<============>>>>??????@@@@@@@@@AAABBBBBBCCDFFGI6@A8::;;<<=>???@A67777788888888889999999::::::::::::::::;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<=========================>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????@??@@@@@@@@@@@@@?@@@@@@@@@AAAAAAAAAAAAABBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEDFFGGGG778888999999:::::;;;;<<<<<:<======>>>??@@AAAACDFGI677999<<>B68888999:;;<<<<<<=====>>>>??@@@ADDG78::;<<<=>@@@AB96888889:;;;;;;;<<<<=====>>>>>>@@@@@BBCJ:8;?@455656767777777777788888888888999999999;9999::::::::::::::::;;;;;;;;<;;;;;;;;<;<;;;;;;;<<<<<<<<<<<<<<<<<<<<<<=======================>>>>>>>>>>>>>>??????????????@????@@@@@@@@@@@A@@@@@@AAAAAAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFEFFGGGHHJ667778888899999999::::::;;;;;;;;;<<<<<<<<<<<<=================>>>>>>>>>>>>????????@@@@@@@@@@@AAAAAABBCCDCDDDEFGGJ88;>9:;=89<88:::>ABE4:6778888899999::::;;;;;;;;<<<>====>>>?????@@@AAABBCEF877778888888888999999::::::::;;;;;;;;<<<<<<=======>>>>>>??????@@@AAABCCDDDDH6666777789888889:999999::::::::::;;;;;;;;<<<<<<=<<<<<==========>>>>??????????@@@@AA@@ABAAABCCCCDG99::;;<>>>??BJ78899:::::;;;;;;<<<<=======>>>>>>???@@@@AAAAAAABBCCFHI:=>?A<?@777999::;;<<====>???@ABBCDG=778888999999:::::::::::::;;;;;;;;;<<<<<<<<<<<<<<<========>>>>>>>>>>>>????????????@@@@@@@AABBBBBBCCCDEEEFGHHL79:;;=>>?@CEI899::;;<==>>??@BD899:::;;<==>@@ACEFM77888889999999999::::::::;;;;;;;;<<<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>>???????????@@@@@@@@@AAAAAAAAABBBBBBBDDDDEEFGGIN89;>AAADH:::;<=>678899999::::::::::;;;;;;;<<<<<<<=================>>>>>>>>>???????@@@@@@@A@AAAAAAAABBBBBBBCDDDEEEEFFHJ79999:::;;;<<<<========>>>>>??@@@@@ABBCDEM7788888899999999::::;;;;;;;;;;;;;;;;;<<<<<<<<<============>>>>>>>>>>>>???????????@@@@@@@AAABBBBBBBDDEEEEFFN789999:::;;;;;;;<<<<<====>>???@@@@@@AAAAAAABBCCDF68899::::;<<====@ABC9:::::::;;;;;;;;;<<<<<<<<<<<<<<============>>>>>>>>>>>>>????????????????????????????@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCBBBBBBBBBBBCCCCCCCCBCDEEEEEEEEFFFFGGGGHJKN9::;;;;<<<<<<======>>>>>>???????@@AAAAAAABBBBBBBCCCDDEFGGII89999::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<========>>>>>>>>>>>>??????????????????@@@@@@@AAAAAAAAAABBBBBBCCCCCCCDDDDDEEFFFFGHHHHIIK9;:;<<=>??@C9:;;;;;;<>>@G589999:::;<<===>>@@ABCEH:::;;;;<<<=>>>>>?@@ABBF::;;;;;;;<<<<====>>>>>@@BBBDE9<<<99:9;==>>>>>??AAABE7::;;<==>>>>>??@@@AAAABDF=66778:88888888888899999999:::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<===============>>>>>@>>>>>>>>>??????????@@@@@@@@@AAAABBBBCCCDDEEEEF;B9=:;>?@::;?>@E8999::;;;;<<<<<==>>>>>>>>???@@@AAAAAAABBBD9;@@BBF3666777778888888888889999999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<<<<<===>==========>>>>>>>>>>>>>>>>>>???????????????@???????????????@@@@@@@@@@@@@@@B@@@@@A@?@AAAAAAAAAAAABBBBBBBBBBBBCCDCCCCCDDDDDDDDDDDDDEEEEEFFFGGHHJIJKKKLLQ89::::;;<<=====?@ABBC7999:::;;;;;;;;;<<<<<<<<<=========>>>>>>>>>>>>??????????>?@@@@@@@@AAAAAAAAAAAAAAAABBBBBCCCCCCCCDDDDDDEEEFFFFFGGGIL9:;=>?:<@@D88999:::;;;;;;<<<<<<<====>>>>>>>>>>>>>>>>???????????@@@@@@AAAAAAAAAABBBBBBCCDDDDEFGGHHIK9:;<<::;;;<<<<==>>??@@@@AAABBCCCCCEJO;===>?????@@@@AABCCDDCI999::;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>????????????????@@@@@AAAAABBBBBBBBCCCCCCCDDDDDDDEEEEEEFFFG;8?AABG9:<<>?ABF8;<=>>>?@@@@@AAAEI:;;;=???@@BCCEFII;;;;<<>??@ABBCCCC;;<<<<<<<===>>>?????????@@@@@@AABCDFG=??@@:=>>E:::;;;;<<<<<<<<======>>>>>>>>??????@@@@AAAABBBBBBCDDDDEFFFGHI99::;;;;;;;;<<<<<<<<<<<<<<<======>>>>>>>>?>???????????????@@@@@@@@@@AAAAAAABBBBBCCCCCDDEEFGGHIL<<<<<====?@AACDG999:;;;;;;;;;<<<<=====>>>>????@@@@@AAAAAABBBBBBBCCCCDEEEFFHJKO:;9?D=>?DD77888899:::::::;;;<<<<<=>>>>????@@@@ABBCH5677788899=99999:::::>>;;;;;;<<<===A=>>>>>????@AGG99::;;;;;<<<=<<======>>????@@@@@@@@@AAAABCCCCCEEFFHHL;:;<<<<===>>>>>>>????????@@@@AAAAAABBBBBBBBBBBCCCCCCCCCCCCDDDDDDDDDEEEEEEEEEEFFFFFFFFGGGGGGHHHIM<<<===>?BDDDL;==>C;;<<<<===>>>>>>>????@@@@@@@@@AAAAAAACDEEEF>?A55677:7788899999:::::::;;;;;;;<<<======>>>>???@@?@AAACDE:;;<<<====>??@@@AABCDDDFIP;<<=>>>>>>>>???@@@@AAAAAAABBBBBBCCCCCDDFFFGGHIKTdF;;<?D===>>>@@ADEEFH<<<======>>>>>>?@@@@@@@@AAAAAAABBBBBBBCCCCCCDDDEEEEEEFFGGHIIJJK=>>>>@ABBBCCEFG=?ACCDEG<<<=>@@BCCF<<===>>>>>>>>>????@@@@@@@@AAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDEEEEEEFFFHHI;<====>>>>>>??@@@@@AAAAAABBBBBBBCCCDDEGHAB;<<<=====>>>>>>>>>>???????@@@@@@@AAAAABBBBBBBBCCCCCDDDEEEEEFFFFGGGGHJJKLE??BC>AAAK<==>>>>>>>>???????@@@@@@@@AAAAABBBBBBBBBCCCCCCCDDDDDDDEEEEEEEEFFFFFGGGHHHIJKLMR@AD;<>>?????@@@@@@AAAAAABBCCCCDEFGHI<=>CFI<<>>>>>>??@@AAAABBBBBBBCCCCDDDDEEFHHHHIIJMDE>>?@FI>??@@BBBBCCDFFFGHHR<=>>>????????@@@@@@@@@@@AAAAABBBBBBBBBBCCCCCCCCCCCCCCCCCCDDDDDDDDDDEEEEEEEEEFFFFFFFFFFFGGGGGGGHHHHHHIIIJKK\\?@@DDEEB=>>>>>>?????????????@@@@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBBCCCCCCCCCDDDDDDDDDDDEEEEEEFFFFFFFGGGGGGGGGHHHHHIIJKORS?AACDEH?BEGI>???@@@BCEFHH>>>??@@@@ABBBCCCCCEEEFFGHFI?DD@BCDEGH?@@DDDEEEFGI=>?A@AABBBBCCDDDEEEGHIIIJBCFH@HHBBBCE@ABCEFGGBBCDDEKNAABCCDDDEEFFGGHHHIIJJKLMMSF99CDEEEIK?56388<=<:000000000000000000000000000000000000000000000000000000000000000012222223333334344444555555555566666777881233344445789:1234455891112223333334455556666789:111223333444445666666666778888889999:;;;<===1234678233334444445666878892344666677788999999:<<==@E22333344444444444444444444555555555555555555555555556666666666665666666666666666666666666666666666666666666666666667777777777777776777777777777777877777777777777777777767677778888888888888888888888888888888888888888888888888888888888888888888889999999999989999999999999999999999999999999999999999899999999999::::::::::::::::::::::::::::::::::;::::::::::::::::::::::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;:;;;;;;;;;;;;;;:;;<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<;<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<;<<<========<================<==<===>===>=>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>??>?????????>????>?????????@@@@@@@@@??@@@@AAAA@AAAAAAA@ABBBABACCBDEEEEFEGH234445666666777777788878999::;;;<<=>@D234689244445666678889:9:;==@B24444445555657899::;24455667899:::::::;>?2555566666777777788888999:::::::::::;;;<<<<<=>????@@A2333455566667888;<<>>2455555689<2223344445555566666666666666787777777777777777888888888888888888888999899999999999::::::::::::::::::::::;<;;;;:;;;<;<<;=========>>>>>????????????@@@@ACEEGG2344556566666677777777778788888888888999999899999::::::;;;;;;;;;<<<<<=====>===>>>>>???>?@AAACD234444444455555678889:;;<;;?245;;2555566667778999::;;;=>>>?@ACD244789;;;233344445565466488888899;<E244555577888;233455566777788988999;:==24444555666677778888999999::::;;;;<<<<<;=<>>>=>??@CN2444555667888;;<>?2344444555678888899999::=@B3555555555555555555555555555666666666666666666666666677777777777777777777777777777777677777777777777777777777777777777777788888888888888888889898888888888888888888888888888888878888888888799999999999999999999999999999999999999999999999899999999999999999::::::::::9:::::::::::::::::::::::::::::::::9::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<;;<<<<<<<<================<==<===<<======<<====================<=====>>=>>>>>>>><>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>=?????@????@????????????????????>???????>????????????@@?@?@@@@?@@@@@@@@@@@@???@@@@@@AAAAAA@@A@AAAAAAAAAAAAABBBBBBBBBABBBBBBBCCCCCCCCCACCDDDDDDDDDDEDDDDEEEEEFEFEFFFFHFGGHGHIIL355555666666677777777777777777788888888899::::::;;;;;<<<<<=====>>>>?@@FJ3445555556666666666666666666777677777777777777777777777777777777778888888888888888888888888888888888888888889999999999999999999999999999999999999999999:::9:::::::::::9::::::::99::::::::::::;;;;;;;;;;;;;9;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<;<<<<<<<=<<<<<<<<<<<===========<==========<<=====<======<====>=>>>>>>>=>>>>?>>>>>>>>>>>>>=>>>>>>>>>>>>>>??>????????????>>??????>??=>??@@@@@@@@@@@@@@@@@@AAAAA@AAAAABACCCBCCCCCDDDDFGHI34567777899:;;<<<=>=?>@345678993789::>BCCE355566688:;;<>>>>?334444455555556666666677777788878889888999999899::::;;;;;<<<<<<===>>?>?@@BFG3555666666666666666666777777777777777777777777777777777778888888888888888888888788888877888888878897899999999999999999999:9999999999999999999999999999::::9:::::::::9::::9::::::::::::::9;:::9::::;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;;9;;;;;;;;;<;;;;;;;;;;;;;;:;;;;<<<<<;<<<<<<<<<<<<<<<;<;<=<<<<<;<<<<<<<<<<<<<<<<;<<<<<<<<======<========<==<==<=========;=====>>>>>>>>>>=>>>>>>>>>>>=>>>=>>>>???>?>???????????=??????????@@@@@@@@?@@@@@?@@@@AAAAA@@AAAAAAAAA@@AAABCABBCCCDDDDDDDEEDFFFFHG333345666677777888888888999:::;;;<;<=>=>@@AACDDF355556666677777777788888888888888899999:99999::::::::::::::::;:;;;;;;;;;;;<<<<<<<<<<<<=========>>>>>>>>>>???????@AACCCDE35666777899::::;;;<<<>?344555566688999<==>34467678777899<<=<=?AA344556777777888888899999::::::::::;;;;<<<<>>????ABBCEH34634555556666666666667777777667777777777777777888788888888888888888888888888888888888889999999999999999999999999999999999:::9::::::::::::9:::::::::::::;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<=============<===<===<===>>?>>>>>>>>>>>=>>>>>>>>>?>>????????????>???????@@@@@@@@@?@?@@@@@AAAAA@AAABABCCCCDDDDECDFDEFFFFFGFGHG3236676;;?355566799:<>3334789:998:<344455556667777777788888888888899999999999::::::::::;;;;;;;;;;;<;<<<<<<<<<<<=======>>>>=>>>=>>???????>??@@@?@AAAB@CD3566688=3459<3555566677777777777777888888988889999999:::::::::9;;;;;;;;;;;;<<;<<<<<=<===<===>><>=>>=>>>>??>????????@@@@@@BCCDDDEFI368777998:34456777899:>345666<=3444556666777778888888889:999::::;;;;;;<<<<<=====>>>@?>@@AAFG3356889;<==@@BBCI377799::;;;;<=>>?F366677777888888888999999999::::::9:;;;;<;;;;;;<;;;<<<<<<<=====>?>>?>????@@AACDDE435456556777677766667766678878786787778777777777778777777787878877777888888988898888898888988988999889888888889888889998998889:999999999:999::9999::99::99:99999:9:9:9:999:9:999:::::9999999;::::::;::;;:::::;:::::::;:::::::;;:;;;::;:;;;:::;;<<;;<;;<;;;;;;;<;;<;;;;<;;<;<;;<<;;;<;;;;;;;;;<<<<;<;;;<<<;;;;<<<=<<<=<=<<<<<<<==<<<=<=<<<<=<=<<<<<<<=<===<<<=<<<<<;<<>===>=====<>====>=<>===>=>>==<=>===><===>=>>=>>?>?>>??>>=>>>?=??<=>?>??>?>>>>>?>??>>?>??>>????>?>?@?@??>?@????@@?@??>@??@????@???@????????@?@A@@@@@@@?@@@@?A@@@A@A?A@@@?@A@@@BBAB@AA@A@BAAABAAAAAABBBABCBACBBBCCDDDCEDEFGGFGGIIL45556666777788889:;;;;<<=======>>>>>>???@@ABAF44457778888999::::;<<43345555555566666666666666666666667777677777777777778777777777777777777777777777777777777778888888888888888887888888888888888888888898878888888889887888888888899999999::99999999999:99999999:9999999:99999999:::999999999999::9:::::::;::::9::99:::::::::::::::::::::::9:::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;<;;;;;;;;;;;;;;<;;;;;;;;;;;;<<;;;;;;;;;;;;<;<<<<<=<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<=<<<=<<<<<=<<<;;<<<<<<<<<<<<<<<===========<=<<=======<========<=====>=<==<===>======>=<=>============>>>>>><=>>>>>=>=>>>>><>>>>>>??>>>>>??>>>>>>>>>>>>>?>?>>?>??>?@????????????>>??????????????>????????>?>????=?????@@>@@@@@@@>@@@A@@@@?@??@@??@A@@?@@@AAAAAABABAABAA@AAAAA@ABBBBBBBBBBACABABBBCCCCCCCCCCCCDDDDDDDCEEEFFFEFGFGFFGGGGHHI469<@446677777889999999:::::::;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<======>>>@?>?????@@@@AAAACDD478::<;;;<<=@BEH47::;;<<=>>?A45888899;;<<=<>?@AABI48889999::::::;;;:;;;;;<<==<=>>@@ABCCBC449;<4556666666677777777788888888888878888888888888888888858999999999999999999999999999999999999:::::::::::::::::::::::;;;;;;;;;:;;;;;;;;<<<<<<<<<<<<<<<=<<<<<<<<<<<==========<<==========>=>>>>>>>>>>>>>????????>??????@@@@?@@@@@??>>@@@@@@@@A?AAAA@AAABBABBCBCBCCDDDDDDEGGGHGI45667789:;::;;<<<<<=>>@E4688889999::::;:;;;;<<<<<=>@@@AD44555555566666666666666666667777777777777777777777777777777777777788888888888888888888888788888888888888888888888888888888888888888888999999999999999:99999999999899999999999999999989999:999999999999999999:99998999999999999999999999999:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::9::9:::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;:;;;;:;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<:<<=<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<;<<<<<<<<<<<<<<<<<<<=<======================<=<============;<===<===========<======<=<====<=======================>>>>>>><>>>==>>>>>>>>>>>>>>>>>>>>>>>>>=>=>>>>>>>>=>>>>>>>=>>>>>=>=>=>>>>>>>>>>>>>>>>>??>???>???????>??????????????????>>?>>???>????????????????????????>>??@?????????@@@@@@@@>@@@@@@@@@?@@@@@@@@@@@@@@@@@@?@@A@@@@@@??@@?@@@@@@@@@@@@@@@@@@@@@@@@AAAAA@AAA@AAAAAA@AAAAAAA@AA@A?A@AA@AAA@AA@@AABABBBBBBBABBBBBBBBBBBBBBBBBABBBBCCCBCCCBCBCCBCBBACCCCCBCACCCCDDDCDBDDDDCDDCDFDDEEEDEDEEDEEEFFFFEFEEFGGGGHHGIHIIIIJILL46687888999;::::::;;:;;;;<<<<<<<====<====>>>>>???????@@A@@@AAABACF4567888898::<<>===>??@B456788888999999:::9;;;;;;;;<<<<<<<<=>>=>>?????@@@@@AAABCCE4899:;;:;<<<====>>??@@BG44567789>46999:A4778899:::::::::;;;;<<<<<<<<======<>??>?@@@@@AAAACFJ45568456667788899999:::::::;;<<<<<==>43555555665555755565556666666666667666666676666667777777877777677776777777778777777777877777777877797777787777777777777888898888888888888888888888888988888878888888889788888888788888888888:8789998888888899999999999999:99999999:99999:999999999999999999:79999999999999999:9998:999999999999999::::::::::::::::::::::::::::::::::::::::::::::::::::::::99::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;<:<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<;<<=<<<<;<<<<<<;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<=============<===<=<===========<=====<===========<==<=========<==>======?========<==>==========>=>>>>>>>>=>>>>>>>>>?>>>>>>>>>>>>>>>?>?=>>>>>>>>>>>>=>>=>>?>=>>>>=>>>>>>>>>=>>>>>?>?>?>=>>>>>>>>>>>???>???????@???@???>??????>?????????>>???????????A??@?????>???????????=????>???@@@@@@@@@@@A@?@@@@@@@?@@@@@@@?@@?@@@@@>@?@?@@@A??@?@@@AA@@AAA@AAAAAAAAAAAA@AAAA@AAAAACAAAB@ABABBBABABB@BBABBBBBBABBBBBBCCCCCCCCCACCABCCCBCCCDCCCCCDDDCDDDDDDDDDDDDDDDEEEDEEEEEEEJEEFFGFEFFFGGGGHHHHGIIJKJKKOP44566666677777777777778888888888888888888888888888889999999999999899999999999999999999999::::::::::8::::::::::::::::::::::::::::::::;;;;;;::;;;;:;;;;;;;;;;;;;;;;;;;;;;:;;;;;;<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<===============<<===>====<>=====<===============<=======>=>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>???????>??>??????>?????????@@@@@@?A@?@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAA@AA@AA@AAAAAAAAAA@AABBBBBBBBBBCBBCCBCCCDBCCDDCDDDCDBDEEEFEFEFFGHHIILNQ4488999:<>?A468:=49;>489:=>?A4899<<<=====>>???C4<446667777788888888999999999:::::;;;;;<;<<<<<<<<<<=<====>>>>>>????@@@@ABCCCCCDDEIK43555666667667777777877777777898888888888888888888899999999999999999999::::::::::::9::::;;<;;;;<<;;;:;<;;;;;;;;;;;;;;;<<<<<;<<<<<<=<<<<<<<<=<<====<=<==>>==<===?>>?=>>?=>>???>>??????>?@?@?@@@@@@@AAAAAA@BBACCCDDDDFFFFG59:;;5545566667777777777888888888888888888888899999999:9:999989999999999999999:::::::::::::::::::::::::::::::::;;;;<;:;;;:;;;;;;;;;;;;:;;;;;;;;;<<<<<<<<<<=<<<<<:<<=<<<<<<<<<<<<<<<;<<<<<<==========================<==<====>>>>>=>>>?>>?>><=>>=>=>>>>?????@???>????>>???>?@A@@>@@?A@@@A?@@@@?@@@@ABAAAAA@AAAA@AAABCBBDBBCBBBAACCCCCCCCBDBDDDDDEEFEFEFGH58::;=@CFH5777888898898999::;;;;;<<<<<=====>>>???@?@@@@AAACD589;;==59:;;<<<>5567799<555555677778788888888899999999999999:::::::::::::;;;;;;;;;<<<<<<;<<<<======>>>??@@@AABCCDDF58:<<>>577777888888888899999999999999:::::;::::9:::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<==================<========>>>>>>>>===>>=>>>>>?????>???>?>?>?>??@@@@@@@@@@@@@@@@?@@@@AA@AAAAAA?AAAABBBBBBBBBABBBBBBCCCCCBDDEEEEEFFEGGHHJLN58999<<566777789999;:::9;;;;<<<<<===?????@@@A?AABBBCDDEF58::;<<=>>>>?@ABD5778999999:::::::::;;;;;;;<<<<===>>>>?@@@AAABBD57888888999999999999999999999999:::::::::::::::::::::::;;:9::::;;;;;;;;;;;;;;;;;;:<;<<<<<<<<<<<<<<<<============================>>=>>>>>>=>=>>>>>>>>>>=>>>?????>??????@@@@@?@@@?@@@@@@A@AAAAAAAAAA@?AAAAAAABBBBBBBBBBCCCBBCCCCCDCDEEDEFHHHIHJ59:<<=I5788999:;;<<=AABD577788888888888999999999999998999999999999:::::::::;::::::9::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<;<<<<<<<<<<<<<;<<<<<<<<<<========;============================>>>>>=>=>>>>>>>>>>>=>>>>>>>>>??????>>????>?>??>???????>??@???@@@?@@@@@@?@@@@@@@@@@AAA@AAAAAAA@AAAAAAAAAAABAABBBBABBBBBBBBBCCCBCBCBCBBCCCDCDDDCDDEEEEEEEEFFFHH5566877677888898888989999999:9:9999:::9;9::;;:;::::;::;;;;;;;;;<<<<<<===<<=<<<=====<=>==========>>?>>>>>>>??A@@?@@A@BABBBEEFGG499;;=57777788888889999999999999::::::::::::::::::::99:::;;;;;;;;;;;;;;<<<<<<<;<<<<<<<<=======================>>>>>>>>>>>>>>?>???????????>??@@@@@A>@@@@@@@@@@AAAAAAAAAAABBBBCBCCCCCBCDDDFFHH5677888899999999::9::::::::;;;;;;;<<<<;<<<==========>=>>>>???????@@@@@@@@@A@AAAABBBDEEF5778899999999:::::::;;;<<<<<<===;>>>>>@AAABDDF68899999999::::9::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=======<======<======<=>===========>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????>???????=????????@??????????@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@A@@AA@A@AAABAAAAAAAAAAA@AAAAAAA@AAAAAAABBBBBBBBBBBBBBABBBCCBBBBBBCCCBCCCCACCCCCCCDDCCDCDDDDDDDEEEEEDEFFFFFFFGFFFGGGGGFGHHIHIIJJNP6888999999999999:::::::::::::::;;:;;;;;;;;;<<<<<;<<<<<<<<<<========>>>>>>>>>>=>?????????????@@@@@?@@@@@@AAAAAAA@BBBBBBCCCCCDDDFDJFFIJ667788889999999999::::::::::::::::9:::::::::::::;;<<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=====<<==<============<=======<=====>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>????????????>???????????????????????>@????????????@@@??@?@@@?@@@@@@?@@@@@@@@@@@@@@@A@@A@AAAAAAAAAA@A@AAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBCBBABBBBCCCCCCCCBCCCCCCBCCDDDCDDDDDCEEEEEDEEEEEEFFGGGGHIIIIKKM35666666666667777777777777777777888888888888888888999999999999999:::::::::;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<;<<<<<<<<<<<============>>>>>>>????@@@@@C689::::;<<<>>@AAABBBCCDEFFG6548788989::::::::;<<<========>>>>>>????@@@?AAABABBCCCFHH687999:9:::;:9::;;;;:;<<<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<<<<<==>>>>>>>?????????@@@@AA@AABBBBBACCDD646:9:9;9:<699999689:::::;;;;;:<==>>>??@@@AABBCEFF67899:::::::::::;;;;;;;;;;;<<<<<<<====>>>>>>><>>>????????@?@AA@AAABBBCDDDDFF64::8=<=>>656666877777777777777777888888888888888888888888888888888999999999999989999<99999999999999999999999;:::::::::::::::::<::::::::::9::::::::::<;;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<><<<<<<<<<<======<===============<==<===========>>>>=>>=>>>>>>>>@>????>??@??>????????A@@@@@@@@@@@@@@@?@?A@AA?AAAAAAAAAA@@AACABBBBBABCCDBCDDDDEFEIIG688<>AA67::<<<?@69<<<<<>@6899::;<<=>>@@A=6888:;<>>>??@BC6<=>689999:::::::::::::;;;;;;;;;;<<<<=======<==>>>>???????@?@?@AAAABBBCCCCBDCCDEFGH678A6:;<CH6455556665666666777766666676966678777677877878776778888778787787778:78787777777777787778888998898888989987878998888888888988888889888888889998889888898888<898:999899:9:999:99999999999999:999::9:9<9979:9999:999:99999999:9:9:99999999:999:9:::99999999:::;::::::::;::9::::::::::;:::;::;9:::::;:99::::::::;::;:::;:=:::::::::::;;=:;<;<;;:;;<;;;<;;;;;<;;;;;;;;;;;<;;;;;;;;;:;;<;;;;;<;<<;<;;;;;;;;;;;;;;<;;;;;;;;<;<;;<;;;;;;;;;;;;;;;;;;;=<<;<<<=<=<<=<<<;<<;<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<=<<<=<<<<<===<<<<<<<<=<<<<<<<<<<<<<=<<<<<<;=<<<<<<<?<<<<<<===>>===>==>=>===<===>====<======>=========>=<>===<===<;==>=>==>=========<==>@=============?>=>><>>>>>>>??>>=>>=>>?>>><>>>>>>>>>?>>>>>>>>>>=>>>>?>>>?>>>>>>?=>=>=>>?>>>>>?>>>?????@?????@@????>??????>@??????????@??????????@?>??????@@?@?@@@@@@?@@A@@@@@@@>@@@@@@@@@>@?@@A@@@@@?@@@@A@@@@@@@@BBAA@AAAAAABAA@AAAAAAAAA@AAABABBBAAAAEBBABBBBBBBBBABBBCBBBBBBABCBBABBBBCBBCCCCCCCCCCCCCDCCCCCDCCCCCCCCCEDDDDDDDDCDDCCDDDCDDDDEDDDDFEDEEDEFFEFFFFFFHHGJGHGHHJMK6889::::;;;;;;<=<==>=?@@@@AABJ6788888899999999999999999:::::::::::::::::::::::::::::::::::::::;:;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================<<<====>>>>>>>>>>>=>>>>>>>>>>>>>>>>>?>>>=>>>>>>>>>>>>=>>>>>?=???????>?????????????????>???>????????????>?????????>@@@?@@@@?@@@@@@@@@@?@@@@@@?@@@@@@@@@@@@AAA@A@AAAA@A@AAAAAAAAAAAAAAAA@AAAAAAAAAA@ABCBBBBBBBAABBBBBBABBBBBBBBBBCBBBBBCCCCCCBBCCCABCBCBBCCCCCCACDDDCDDCDDDDDEECEEEEDEFFFFEFEFFGGGGGGFHHHGHHIJKKK699::;<<<<DH699::;;;;<<<==????@@@@H66888888889:9:899999:99:999:99:9:9:99;::;;:::::::::::::::::;:;:::;::::::;;;::;;<;;;;;;;;;;;;;;<<;;<;<;;=<<<<=<<<<=<<<=<====<==<<<<<>====>=======>>>===>=>=>===<===>>?>>>>>>>>>>?>>>>>>>=>?>>??>?????@>@>??@@?@@????@@@@AAAA@@@A@@A?AAAAAAAAAA@A@A@AABBBABBBCBBBBCCCCCDDCDDDDEEEFFFGFFHHGHGI6669:<<=BCCGI79::;;;;;;<;<<<<==>>>>>????@@@@@AAAAABBBBCCCBCDDDEEFFI467888999:;<<=>??799;;;;:<<=<<=========>>>>?????@AABBCDDCEFEFGI779999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;<<<<<<<<<<==<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<==========================================>>>>>>>>>==>>>>>>>>>>=>>>>>>>>>>>>>>??????????????????????????????=??????????????@@@@@@@?@@@@@?@@@@@@@@@@@@@@@@@@@@?@@@@@AAAAA@@AAA@@AAAA@AAAAAAAAAAAAAABBBBABABBBBBBABBBBBBAABBBBCBCBACBCECBCCCCCDCCCCCCCCCCCCCCCDDDDDCDDDCDDDCDDDDDDDDEDEEEEEEEEDFFFEEFFFFGGFGGGGGGGHHHGHHIIHJIKJKM244444555555555555666666666666666777777777777777777888888888888888888888889999999999999::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;<<<<<<<<<=====>>>>>>???C7:;;;=>?AAABBFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>?@@@AA@AABBCC7:::;;<<<<<<=======>>>??@@@?AAABABCHK7999::::;;;;;;;;;;<<<=<<<;<<<<<<<<<<<=============>>>>>>>>>>?????????????????????@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDCDEEEEEFFFFGGHH4666778888888888888999999999999:::::::::::;;;;<<<<<<<<<<<==>>>>?@@@@AAE7;;;===>@?@A769999:::;;;;;;;;<<<<<<<<<<<=========>>>>>>??????????@@@ABBCCCDEEGJ79::::;;;;;;:;;;;;<<<<<<<<<<<=<<<<<<<<<<<<<<======================<======>>>>>>>>>>>>>>>>>>>??????????????????????????????=??@@@@@@@?@@??@@@@@@@?@@@AA@AAAAAAAAAABABBBBBBBBBBBBBBBABBCBCCCCCCCCCCCCCCCCCCCCCCBDCDDDDBDCEEEEEEFEFFFFFFGGFGGHHHGIIIHIJJLKJ7:;;;<===>>???????@@BBBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@AAAAAAAAABBBBBABCCCCCCCCCDDDDDEEDEEFFFGGJ4567778888899999999999::::::::;;;<<<<<<<<======>>>?@@7<<===>>>?@@@@@@ABCDE7:=?C74456555576676667677677778878777777887777878888898888988988988899::99999:99:::::::9::9:::::;::::::::;;::::;;:;;::::;;;;;;<;;;<;;<;;<<;;=;=<===<=<<=<<<=<<=<<<<===<<==<=>==>===>==>>=?>?>>>>>>?=????????@@@@@?@A@@?AAABBBCEFF7455:555555556666776676667;67777777777677778888898888888888=89889=88899899999:99999:999:::::;:::8::::?::;@;;<;;:;;;;;;;;=;;<<<<<<<<<=<<==<===========>?B>>>>?>>>>>??????@@AAAAABCBCCDDEE799:::::::;;;;;;;;;;;;<<<<<<<<===========>>>>>>>>>>>>>>?????????????@@?@@@@@@@@A@@@@@AAAAAAABBBABBBBCCCCCDDDDDDDEEEGHHHHJHJJJ78;<<D79;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<>=================================================================<=====>>>>>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????>?????????>>??????????????????????>?????>????>????????@@@@@@@@@@@@@@@@@@@@@@@@@@@??@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@?@@@@?@@@@@@@@@@@@A@AA@AAAAAAAAAAAAAAAAAAAAAAA@AAAAA@AAAAAAAAAAA@AAAA@AAAAAA@AAAAAAABBBBBBBBBBBBBBBBBABBABBBABBBBBBBBABBBB@BBBBBBBBBAABBBABCCCCCBCCBCBCBCBCCCCCCCCCCCCCCCCCBCCCCCCCCCCCCCCCCCCDEBDDDDDDDEDDDDDDCCCDDDCDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEDEDECEEEEEEEDECEEDDEEEEFFFFFFFEEFFFFFFFFEFGFGGGGFGEGGGGGGGGGFHHHHHIHIIIIIJIIJJJJKKKKLLLLML5667777788888888888999999999999999999999999:::::::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================>=>>>>>>>>>>>>>>>>>>????????????????@@@@@@@@@@@AAAAAAAAAAABBBBBBCDDFF87:;<?CE4899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??>>?>????@@@@@@@@@@@A@@AAAAAAAAAA@AABBBBBBBBBCCCCCCDDDEEEDEF345666667777777788999999999::::;;;;;;;;;;<<<<<====>@83555555566666666666667676677777778877778777878989889888889999:9999:9999:99999::::::;:::::;::::;:<;;;;<;;;<;;;<<;;;;;<<<<<<;<<=>==<===>>?>?>>>@>@@@@@@@ABC8@A8:::::;;<<<<<<<<===>===>>>?@@ABABBBBBBBBCBCEHHL8;;;<;<<<<<<===========>>>????>????@@@@@@@@@@@@@A@AAAAAAAABBBBCBCBCCCCDDDDECDDEEEEEEFFFEEGHHHHGHHIJKKKKMW88<<==>>>?@@B8<?C98>?@EG9;<<<<<<<======<=>>>>>>>>>>>>>????????????@@@@?@@AAAAAAAABBBBBBBBBBABBBBCCBCCCCCCDDEECEFFFEFGHHGIM9<>>???@AAABBBBBCCCBCCCEFGH479<==>9<?@AC9==>>@BACCDDDF9;;;<<<<===========>>>>>>>?????????@@???????@@@@@?@@@@@@@@@@@BBAAAAAAAAAAABBBBBBBBBBBCCCCCCCBCDDDDDEEEEEFFFGFGGHIIKJ6889999:::::::::;;;;<<<<<<<=======>??????@@@@BBCDEG9<<==>>>>>??@@AABBBCBCBCCDDDDEEEEEEFJK47999<==>>?@@9EK399;:::;;<<<<<=<==<=<=====>=?======>>>>>>>?>??>?>>@?????????@@@?@@@@@@@A@@@@AAAABAAAAA@AAAABBBBABABBABCCBCBCDDDDDDDDDDFFEDEDEEGHIIKKN35566777777788888899999999::::::;;;;<<<<<=====>>??I9;A9=>>>@@@AAABBCBDEGK:<<=======>>>>=>>>>>>>>>>>>>???????>?????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCBCCCCCCCCCBCCCDDCDDDDCDDDDCDEEEEEEEDDEEEEDEFEDFGFFFFFFFFFGGGGGGGHHHJJJJKJKKLKMN356667777888888888888999999999::::::;;;;;;;<<<<<====>>>?ACDD:;<<<<<===>>?>>>?????@@?AABBBBCCCCBCCDDDEFEEFGGI:;>?BFG:<==>>>>>>>>??@???????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDDDDEEEFFFFFGGGHHIK:>?@BDEIHK:KM:@ABBCDEEF:<====>>?>>?@@AAAAABCCDCDEDGGG;====>>>>??>????????????????????@@@@@@@@@@@@A@@@@@@@@@@@@@?@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBABBBBBBBBABBBBBCCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDDBDDDDDDDDDDDDDDDDCDDDDDDDDDDCDDEEEEDEEEEEDEEEEEEEEEDEEFFFFEFFFFFFFFDEFEFFFFFFGFFGGGHFGGGGGGGGGGFGHHHHHHHHHHIHGHIIHHHIJJIJIKKLNQ8:;<<<<<=============>>>>>>>>>>>>>>>?????????????@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCCCCCCCCCDDDDEEEEF;<=====9====>>>>>>???????????????????@????@@@@@?@@@@@@@A@@@@@@@@@@@@@@@@AAAA@AAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBB@BBBBBBBBBBCBBBBCACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDCDDDDDDDDDDCDDDDEEEEEEEEEEEEEEEDEEEDDEEEEEEEEEEEEEEEFFFFEFFFFFFFFEFFFGGGGGGGEFGHFGGGGGGGGFGGGHHGGHHHHHHHHHHHHHHIHIIHIIHJJKKKLLLLMNN57788899999:::::::::::::;;;;;;;;;<<<<<<<<<============>>>>>>>>????????@@@@AAAABBBBBBFF;?@CDDEHH@;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILNQ;7>????@@@AABBCCDEM;?@;>>?ACDG<;??@@@AAH<?AF<;?@@@@@?AAAAABBBCCDDDDDDDEEEEEFFGGGIJKL<@AC=8ABBBCCEGGHIJ<=D=>>>?==BBCFEEEFIHI=8AAABBBBBBBBCCDDEFFFFGGGGL>@@AABCFGGHHIKT>ABCEG6??@ABCCCDDDEDDDDDADEEEEEEFFFGGGGGHHHHHHIHIILLS8:;<====>>??AA@BCCDEFFFPQ`5;;@FL7AEFIJJ?@:A9<@EK=45B@2444568CA?=;E=B<:A8877;A<9;<E79<?<79<=@HFKD<EQ>?BFGIKMA@::=@?8>F=??ACC<BB=<>".charCodeAt(e - 13312) - 48;
  return a > 0 ? a : null;
}
function di(t) {
  let e = t.replace(/\[[^\]|]*\|[^\]]*\]/g, a => a.slice(1, a.indexOf("|")));
  for (let a of e) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) return {
    char: a,
    strokes: h8(a)
  };
  return {
    char: "",
    strokes: null
  };
}
var wy = [{
    id: "guzheng",
    label: "古箏清音",
    desc: "《江樓晚照》· 程式合成古箏，五聲音階"
  }, {
    id: "bowl",
    label: "頌缽靜心",
    desc: "程式合成頌缽泛音，慢敲靜心"
  }],
  Cy = 1.12,
  Sy = "shiciku-music-volume",
  Ey = "shiciku-music-track",
  Fo = 45,
  hf = 47,
  fi = 50,
  Dy = 54,
  Rs = 57,
  gf = 59,
  Qe = 62,
  Qa = 64,
  Dn = 66,
  ha = 69,
  Nn = 71,
  kn = 74,
  Ho = 76,
  yf = 78,
  g8 = [[[ha, 2], [Nn, 1], [kn, 2], [Nn, 1], [ha, 1.5], [Dn, 0.5], [Qa, 2], [Qe, 3], [0, 1]], [[Qa, 1], [Dn, 1], [ha, 2], [Nn, 1], [ha, 1], [Dn, 2], [Qa, 1], [Qe, 1], [gf, 3], [0, 1]], [[kn, 2], [Ho, 1], [yf, 2], [Ho, 1], [kn, 1], [Nn, 2], [ha, 1], [Nn, 1], [kn, 3], [0, 1]], [[Nn, 1], [ha, 1], [Dn, 2], [Qa, 1], [Dn, 1], [Qa, 1], [Qe, 1], [gf, 2], [Rs, 3], [0, 1]], [[ha, 1], [kn, 2], [Ho, 1], [kn, 1], [Nn, 1], [ha, 2], [Dn, 1], [Qa, 1], [Qe, 2], [0, 2]], [[Qa, 1], [Dn, 1], [Qa, 1], [Qe, 1], [gf, 2], [Qe, 4], [0, 4]]],
  v8 = [[[0, fi, 0.3], [7, Fo, 0.24]], [[0, hf, 0.28], [6, Dy, 0.22]], [[0, fi, 0.3], [8, Fo, 0.24]], [[0, hf, 0.28], [7, Fo, 0.22]], [[0, fi, 0.28], [6, hf, 0.22]], [[0, Fo, 0.24], [6, fi, 0.32]]],
  y8 = new Set([2, 4]),
  vf = [Qe, Qa, Dn, ha, Nn, kn, Ho, yf],
  b8 = new Set([`0-${ha}`, `0-${kn}`, `2-${yf}`, `5-${Qe}`]);
function A8() {
  let t = [],
    e = 0;
  return g8.forEach((a, n) => {
    if (y8.has(n)) vf.forEach((l, s) => {
      t.push({
        beat: e - 1 + s / vf.length * 0.92,
        midi: l,
        velocity: 0.1 + s / vf.length * 0.16,
        beats: 0.2,
        kind: "gliss"
      });
    });
    let i = e;
    a.forEach(([l, s], r) => {
      if (l > 0) {
        let c = r === a.length - 2;
        t.push({
          beat: i,
          midi: l,
          beats: s,
          kind: "melody",
          velocity: 0.46 + (s >= 2 ? 0.1 : 0) - (c ? 0.08 : 0) + Math.sin((n * 7 + r) * 1.7) * 0.03,
          slide: b8.has(`${n}-${l}`) && s >= 2
        });
      }
      i += s;
    });
    for (let [l, s, r] of v8[n] ?? []) t.push({
      beat: e + l,
      midi: s,
      velocity: r,
      beats: 4,
      kind: "bass"
    });
    e = i;
  }), t.sort((a, n) => a.beat - n.beat), {
    events: t,
    loopBeats: e
  };
}
var {
    events: x8,
    loopBeats: w8
  } = A8(),
  C8 = 72,
  S8 = [{
    timeSec: 0,
    midi: fi,
    velocity: 0.9,
    kind: "strike"
  }, {
    timeSec: 4,
    midi: Qe,
    velocity: 0.5,
    kind: "rub",
    durationSec: 13
  }, {
    timeSec: 11,
    midi: Rs,
    velocity: 0.55,
    kind: "strike"
  }, {
    timeSec: 20,
    midi: Qe,
    velocity: 0.4,
    kind: "strike"
  }, {
    timeSec: 28,
    midi: Rs,
    velocity: 0.48,
    kind: "strike"
  }, {
    timeSec: 37,
    midi: fi,
    velocity: 0.85,
    kind: "strike"
  }, {
    timeSec: 41,
    midi: Rs,
    velocity: 0.45,
    kind: "rub",
    durationSec: 12
  }, {
    timeSec: 48,
    midi: Dy,
    velocity: 0.42,
    kind: "strike"
  }, {
    timeSec: 56,
    midi: Rs,
    velocity: 0.52,
    kind: "strike"
  }, {
    timeSec: 64,
    midi: Qe,
    velocity: 0.36,
    kind: "strike"
  }];
function bf(t) {
  return 440 * Math.pow(2, (t - 69) / 12);
}
function E8(t, e, a) {
  let n = e.get(a);
  if (n) return n;
  let i = bf(a),
    l = t.sampleRate,
    s = a < 55 ? 5 : 3.4,
    r = s + 0.6,
    c = Math.floor(l * r),
    d = t.createBuffer(1, c, l),
    f = d.getChannelData(0),
    h = Math.max(2, Math.round(l / i)),
    m = a * 2654435761 >>> 0,
    g = () => (m = m * 1664525 + 1013904223 >>> 0, m / 4294967296),
    A = 0;
  for (let u = 0; u < h; u++) A = A * 0.55 + (g() * 2 - 1) * 0.45, f[u] = A;
  let b = Math.min(0.999, Math.exp(-6.91 / (i * s)));
  for (let u = h; u < c; u++) {
    let p = f[u - h] ?? 0,
      y = f[u - h - 1] ?? p;
    f[u] = b * 0.5 * (p + y);
  }
  let w = 0;
  for (let u = 0; u < c; u++) w = Math.max(w, Math.abs(f[u] ?? 0));
  if (w > 0) {
    let u = 0.9 / w;
    for (let p = 0; p < c; p++) f[p] = (f[p] ?? 0) * u;
  }
  return e.set(a, d), d;
}
function B8(t) {
  let e = t.sampleRate,
    a = Math.floor(e * 2.8),
    n = t.createBuffer(2, a, e);
  for (let i = 0; i < 2; i++) {
    let l = n.getChannelData(i),
      s = 0;
    for (let r = 0; r < a; r++) {
      let c = r / e;
      s = s * 0.72 + (Math.random() * 2 - 1) * 0.28, l[r] = s * Math.exp(-2.6 * c);
    }
  }
  return n;
}
function _8(t, e, a, n) {
  let {
      ctx: i
    } = t,
    l = i.createBufferSource();
  if (l.buffer = E8(i, t.cache, a.midi), a.slide) l.playbackRate.setValueAtTime(0.94, n), l.playbackRate.exponentialRampToValueAtTime(1, n + 0.22);else if (a.kind === "melody" && a.beats >= 2) {
    let d = l.playbackRate;
    d.setValueAtTime(1, n), d.linearRampToValueAtTime(1.0025, n + 0.7), d.linearRampToValueAtTime(0.9985, n + 1.3), d.linearRampToValueAtTime(1, n + 1.9);
  }
  let s = i.createGain();
  s.gain.value = a.velocity;
  let r = i.createBiquadFilter();
  r.type = "lowpass", r.frequency.value = a.kind === "bass" ? 2200 : 4200;
  let c = i.createStereoPanner();
  c.pan.value = a.kind === "melody" ? Math.sin(a.beat * 2.3) * 0.14 : 0, l.connect(s).connect(r).connect(c).connect(e), l.onended = () => {
    l.disconnect(), s.disconnect(), r.disconnect(), c.disconnect();
  }, l.start(n);
}
var D8 = [{
    ratio: 1,
    gain: 0.62,
    decaySec: 15,
    splitHz: 0.35
  }, {
    ratio: 2.71,
    gain: 0.34,
    decaySec: 9.5,
    splitHz: 0.7
  }, {
    ratio: 4.95,
    gain: 0.17,
    decaySec: 6,
    splitHz: 1.1
  }, {
    ratio: 7.92,
    gain: 0.08,
    decaySec: 3.8,
    splitHz: 1.6
  }, {
    ratio: 11.05,
    gain: 0.04,
    decaySec: 2.4,
    splitHz: 2.2
  }],
  N8 = [{
    ratio: 1,
    gain: 0.5,
    splitHz: 0.9
  }, {
    ratio: 2.71,
    gain: 0.22,
    splitHz: 1.4
  }, {
    ratio: 4.95,
    gain: 0.07,
    splitHz: 2
  }];
function k8(t) {
  if (t.noiseBuffer) return t.noiseBuffer;
  let {
      ctx: e
    } = t,
    a = e.createBuffer(1, Math.floor(e.sampleRate * 0.25), e.sampleRate),
    n = a.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  return t.noiseBuffer = a, a;
}
function O8(t, e, a, n, i) {
  let {
      ctx: l
    } = t,
    s = bf(a),
    r = a <= fi ? 1.25 : a >= Qe ? 0.75 : 1,
    c = l.createGain();
  c.gain.value = n * 0.55, c.connect(e);
  let d = 0;
  for (let g of D8) {
    let A = g.decaySec * r;
    d = Math.max(d, A);
    let b = g.ratio === 1 ? 0.025 : 0.006;
    for (let w of [-1, 1]) {
      let u = l.createOscillator();
      u.type = "sine", u.frequency.value = s * g.ratio + w * g.splitHz / 2;
      let p = l.createGain(),
        y = g.gain / 2;
      p.gain.setValueAtTime(0, i), p.gain.linearRampToValueAtTime(y, i + b), p.gain.exponentialRampToValueAtTime(0.0001, i + A), u.connect(p).connect(c), u.onended = () => {
        u.disconnect(), p.disconnect();
      }, u.start(i), u.stop(i + A + 0.1);
    }
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (i - l.currentTime + d + 0.5) * 1000));
  let f = l.createBufferSource();
  f.buffer = k8(t);
  let h = l.createBiquadFilter();
  h.type = "bandpass", h.frequency.value = Math.min(s * 3, 1800), h.Q.value = 0.8;
  let m = l.createGain();
  m.gain.setValueAtTime(0, i), m.gain.linearRampToValueAtTime(n * 0.08, i + 0.004), m.gain.exponentialRampToValueAtTime(0.0001, i + 0.09), f.connect(h).connect(m).connect(e), f.onended = () => {
    f.disconnect(), h.disconnect(), m.disconnect();
  }, f.start(i), f.stop(i + 0.15);
}
function T8(t, e, a, n, i, l) {
  let {
      ctx: s
    } = t,
    r = bf(a),
    c = s.createGain();
  c.gain.value = n * 0.16, c.connect(e);
  for (let d of N8) for (let f of [-1, 1]) {
    let h = s.createOscillator();
    h.type = "sine", h.frequency.value = r * d.ratio + f * d.splitHz / 2;
    let m = s.createGain(),
      g = d.gain / 2;
    m.gain.setValueAtTime(0, l), m.gain.setTargetAtTime(g, l, i * 0.16), m.gain.setTargetAtTime(0, l + i * 0.55, i * 0.14), h.connect(m).connect(c), h.onended = () => {
      h.disconnect(), m.disconnect();
    }, h.start(l), h.stop(l + i + 2);
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (l - s.currentTime + i + 2.5) * 1000));
}
var Ny = {
  guzheng: {
    loopSec: w8 * Cy,
    wet: 0.42,
    events: x8.map(t => ({
      timeSec: t.beat * Cy,
      play: (e, a, n) => _8(e, a, t, n)
    }))
  },
  bowl: {
    loopSec: C8,
    wet: 0.22,
    events: [...S8].sort((t, e) => t.timeSec - e.timeSec).map(t => ({
      timeSec: t.timeSec,
      play: (e, a, n) => t.kind === "strike" ? O8(e, a, t.midi, t.velocity, n) : T8(e, a, t.midi, t.velocity, t.durationSec ?? 12, n)
    }))
  }
};
function By(t) {
  let e = t.session;
  if (!e) return;
  let a = Ny[t.track],
    n = t.ctx.currentTime + 1.6;
  for (;;) {
    let i = a.events[t.nextIndex];
    if (!i) break;
    let l = t.loopStart + i.timeSec;
    if (l > n) break;
    if (i.play(t, e.gain, Math.max(l, t.ctx.currentTime)), t.nextIndex += 1, t.nextIndex >= a.events.length) t.nextIndex = 0, t.loopStart += a.loopSec;
  }
}
function _y(t, e, a) {
  let n = t.ctx.currentTime;
  e.gain.gain.cancelScheduledValues(n), e.gain.gain.setValueAtTime(e.gain.gain.value, n), e.gain.gain.linearRampToValueAtTime(0, n + a), window.setTimeout(() => {
    e.gain.disconnect(), e.wet.disconnect();
  }, a * 1000 + 300);
}
function ky() {
  let [t, e] = O(!1),
    [a, n] = O(() => localStorage.getItem(Ey) === "bowl" ? "bowl" : "guzheng"),
    [i, l] = O(() => {
      let u = Number(localStorage.getItem(Sy));
      return u > 0 && u <= 1 ? u : 0.65;
    }),
    s = Nt(null),
    r = Nt(i);
  r.current = i;
  let c = Nt(a);
  c.current = a;
  let d = Nt(t);
  d.current = t;
  let f = u => Math.pow(u, 1.6) * 0.85,
    h = wy.find(u => u.id === a) ?? {
      id: "guzheng",
      label: "古箏清音",
      desc: "《江樓晚照》· 程式合成古箏，五聲音階"
    },
    m = () => {
      let u = s.current;
      if (u) return u;
      let p = new AudioContext(),
        y = p.createDynamicsCompressor();
      y.threshold.value = -18, y.ratio.value = 4, y.connect(p.destination);
      let x = p.createGain();
      x.gain.value = 0, x.connect(y);
      let E = p.createConvolver();
      E.buffer = B8(p);
      let S = p.createGain();
      S.gain.value = 0.55, E.connect(S).connect(x);
      let C = p.createGain();
      C.gain.value = 1, C.connect(E);
      let k = {
        ctx: p,
        master: x,
        reverbSend: C,
        cache: new Map(),
        noiseBuffer: null,
        timer: null,
        nextIndex: 0,
        loopStart: 0,
        suspendTimer: null,
        session: null,
        track: c.current
      };
      return s.current = k, k;
    },
    g = (u, p, y) => {
      let x = u.ctx.currentTime;
      if (u.session) _y(u, u.session, 1.1);
      let E = u.ctx.createGain();
      E.gain.setValueAtTime(0, x), E.gain.linearRampToValueAtTime(1, x + y);
      let S = u.ctx.createGain();
      if (S.gain.value = Ny[p].wet, E.connect(u.master), E.connect(S).connect(u.reverbSend), u.session = {
        gain: E,
        wet: S
      }, u.track = p, u.nextIndex = 0, u.loopStart = x + 0.12, By(u), u.timer !== null) window.clearInterval(u.timer);
      u.timer = window.setInterval(() => By(u), 300);
    },
    A = async () => {
      let u = m();
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer), u.suspendTimer = null;
      await u.ctx.resume();
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(f(r.current), p + 0.6), g(u, c.current, 0.8), e(!0);
    },
    b = () => {
      let u = s.current;
      if (e(!1), !u) return;
      if (u.timer !== null) window.clearInterval(u.timer), u.timer = null;
      if (u.session) _y(u, u.session, 0.45), u.session = null;
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(0, p + 0.45), u.suspendTimer = window.setTimeout(() => {
        u.ctx.suspend(), u.suspendTimer = null;
      }, 600);
    },
    w = u => {
      if (u === c.current) return;
      n(u), localStorage.setItem(Ey, u);
      let p = s.current;
      if (p && d.current) g(p, u, 1.2);
    };
  return J(() => {
    localStorage.setItem(Sy, String(i));
    let u = s.current;
    if (u && t) u.master.gain.setTargetAtTime(f(i), u.ctx.currentTime, 0.08);
  }, [i]), J(() => () => {
    let u = s.current;
    if (u) {
      if (u.timer !== null) window.clearInterval(u.timer);
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer);
      u.ctx.close(), s.current = null;
    }
  }, []), v("div", {
    className: `fixed right-4 bottom-safe-offset-4 z-30 flex max-w-[calc(100vw-2rem)] flex-wrap items-center justify-end gap-2 rounded-[1.75rem] border py-1.5 pr-2 pl-3 shadow-lg backdrop-blur transition-colors ${t ? "border-[var(--accent)]/50 bg-[var(--surface)]/95" : "border-[var(--border)] bg-[var(--surface)]/90"}`,
    children: [o("button", {
      type: "button",
      onClick: () => t ? b() : void A(),
      "aria-pressed": t,
      "aria-label": t ? `停止背景音樂（${h.label}）` : `播放背景音樂（${h.label}）`,
      title: h.desc,
      className: "flex min-h-9 items-center gap-1.5 text-sm whitespace-nowrap text-[var(--text)]",
      children: t ? v(kt, {
        children: [v("span", {
          className: "flex items-end gap-[2px] text-[var(--accent)]",
          "aria-hidden": "true",
          children: [o("span", {
            className: "h-2 w-[3px] rounded bg-current motion-safe:animate-pulse"
          }), o("span", {
            className: "h-3 w-[3px] rounded bg-current motion-safe:animate-pulse [animation-delay:150ms]"
          }), o("span", {
            className: "h-1.5 w-[3px] rounded bg-current motion-safe:animate-pulse [animation-delay:300ms]"
          })]
        }), o("span", {
          className: "hidden text-xs text-[var(--accent)] min-[420px]:inline",
          children: "播放中"
        })]
      }) : v(kt, {
        children: [o("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": "true",
          className: "text-[var(--gold)]",
          children: o("path", {
            d: "M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.03 1.03 0 0 0 0-1.76L9.56 4.26A1.03 1.03 0 0 0 8 5.14Z"
          })
        }), o("span", {
          className: "text-xs text-[var(--dim)]",
          children: "播放"
        })]
      })
    }), o("div", {
      role: "group",
      "aria-label": "選擇背景音樂",
      className: "flex rounded-full bg-[var(--surface-2)] p-0.5",
      children: wy.map(u => {
        let p = u.id === a;
        return o("button", {
          type: "button",
          onClick: () => w(u.id),
          "aria-pressed": p,
          "aria-label": `切換到${u.label}`,
          title: u.desc,
          className: `rounded-full px-2.5 py-1 font-poem text-sm whitespace-nowrap transition-colors ${p ? "bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
          children: u.label
        }, u.id);
      })
    }), t && o("input", {
      type: "range",
      min: 0.05,
      max: 1,
      step: 0.01,
      value: i,
      onChange: u => l(Number(u.target.value)),
      "aria-label": "背景音樂音量",
      className: "w-14 accent-[var(--accent)] sm:w-24"
    })]
  });
}
function Af(t, e) {
  return `${ut(t).trim()}-${e.trim()}`;
}
function fl(t, e) {
  return `?poem=${encodeURIComponent(Af(t, e))}`;
}
function Oy(t) {
  let e = t.trim(),
    a = e.lastIndexOf("-");
  if (a <= 0 || a === e.length - 1) return null;
  return {
    title: e.slice(0, a).trim(),
    poet: e.slice(a + 1).trim()
  };
}
var qo = "./assets/ink-landscape-47mdgwhd.webp";
var jo = typeof window < "u" ? window.__POETRY_STATIC__ ?? null : null,
  gt = jo !== null,
  wf = jo ? jo.heroVersion ? `hero.webp?v=${jo.heroVersion}` : null : qo,
  Cf = "https://docs.google.com/forms/d/e/1FAIpQLSd7xFCr7hC7LLSln9PnaQ5JlpZe7y6Owh1NqUmS0_ijXbB9Kg/viewform?usp=publish-editor",
  xf = null;
function Sf(t) {
  if (!gt) return;
  let e = window.location.pathname + window.location.search + window.location.hash;
  if (xf === e) return;
  let a = xf === null;
  if (xf = e, a) return;
  if (typeof window.gtag === "function") window.gtag("event", "page_view", {
    page_path: e,
    page_title: t
  });else if (window.dataLayer) window.dataLayer.push({
    event: "virtualPageview",
    pagePath: e,
    pageTitle: t
  });
}
var z8 = "詩詞酷收錄先秦至現代的詩詞，含唐詩三百首與宋詞三百首全集：依詩詞名、作者、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩詞原文與白話譯文並排對照，生僻字附注音，並附作者背景說明。";
function Ef(t) {
  if (!gt) return;
  document.title = t.title;
  let e = t.description ?? z8,
    a = window.location.origin + window.location.pathname + (t.canonicalPath ?? ""),
    n = (i, l, s) => {
      let r = document.head.querySelector(i);
      if (!r) r = l(), document.head.appendChild(r);
      s(r);
    };
  n('meta[name="description"]', () => {
    let i = document.createElement("meta");
    return __tunnel.setAttr(i, "name", "description"), i;
  }, i => __tunnel.setAttr(i, "content", e)), n('link[rel="canonical"]', () => {
    let i = document.createElement("link");
    return __tunnel.setAttr(i, "rel", "canonical"), i;
  }, i => __tunnel.setAttr(i, "href", a));
  for (let [i, l] of [["og:title", t.title], ["og:description", e], ["og:url", a]]) n(`meta[property="${i}"]`, () => {
    let s = document.createElement("meta");
    return __tunnel.setAttr(s, "property", i), s;
  }, s => __tunnel.setAttr(s, "content", l));
}
var Us = null;
function Ty(t) {
  return new Promise((e, a) => {
    let n = document.createElement("script");
    __tunnel.setUrlProp(n, "src", t), n.onload = () => e(), n.onerror = () => a(Error(t)), document.head.appendChild(n);
  });
}
function Ya() {
  if (!Us) Us = (async () => {
    if (!window.__POETRY_MANIFEST__) try {
      await Ty("data-manifest.js");
    } catch {}
    let t = window.__POETRY_MANIFEST__;
    if (!t || !Array.isArray(t.files)) throw Error("找不到資料清單（data-manifest.js），請確認所有檔案都已上傳到網站根目錄，再重新整理。");
    let e = [];
    if (await Promise.all(t.files.map(async l => {
      try {
        await Ty(`${l.name}?v=${l.v}`);
      } catch {
        e.push(l.name);
      }
    })), e.length > 0) throw Error(`有資料檔載入失敗：${e.join("、")}，請確認這些檔案已上傳到網站根目錄，再重新整理。`);
    let a = [],
      n = new Map();
    for (let l of window.__POETRY_CHUNKS__ ?? []) {
      if (typeof l !== "object" || l === null) continue;
      let s = l;
      if (Array.isArray(s.poems)) a.push(...s.poems);
      if (Array.isArray(s.poets)) for (let r of s.poets) n.set(r.name, r);
    }
    for (let l of a) l.genre = vy(l.genre, l.original);
    a.sort((l, s) => l.updatedAt < s.updatedAt ? 1 : l.updatedAt > s.updatedAt ? -1 : s.id - l.id);
    let i = new Map();
    for (let l of a) i.set(l.poet, (i.get(l.poet) ?? 0) + 1);
    return {
      poems: a,
      poemById: new Map(a.map(l => [l.id, l])),
      poets: n,
      counts: i
    };
  })(), Us.catch(() => {
    Us = null;
  });
  return Us;
}
function ml(t) {
  let e = ut(t.original).split(`
`).map(a => a.trim()).find(a => a.length > 0);
  return {
    id: t.id,
    title: ut(t.title),
    poet: t.poet,
    dynasty: t.dynasty,
    gender: t.gender,
    genre: t.genre,
    status: "published",
    excerpt: e ?? "",
    titleFirstChar: di(t.title).char,
    titleStrokes: t.titleStrokes,
    poetFirstChar: di(t.poet).char,
    poetStrokes: t.poetStrokes,
    hasTranslation: t.translationSource === "manual",
    hasAiTranslation: t.translationSource === "ai",
    updatedAt: t.updatedAt
  };
}
function Bf(t, e) {
  let a = t.poets.get(e),
    n = di(e);
  return {
    name: e,
    dynasty: a?.dynasty ?? "",
    gender: a?.gender ?? "unknown",
    note: a?.note ?? "",
    firstChar: n.char,
    strokes: a?.strokes ?? n.strokes,
    poemCount: t.counts.get(e) ?? 0
  };
}
var ta = {
  async siteCounts() {
    if (!gt) return H.getSiteCounts({});
    let t = await Ya();
    return {
      poems: t.poems.length,
      poets: t.counts.size
    };
  },
  async listPoems(t) {
    if (!gt) return H.listPoems(t);
    let e = await Ya(),
      a = t.keyword ?? "",
      n = t.genre ?? "",
      l = e.poems.filter(s => {
        if (t.status === "draft") return !1;
        if (t.translationSource && t.translationSource !== "all" && s.translationSource !== t.translationSource) return !1;
        if (n && s.genre.trim() !== n.trim()) return !1;
        if (t.dynasty && s.dynasty !== t.dynasty) return !1;
        if (t.gender && s.gender !== t.gender) return !1;
        if (a) {
          let r = [s.title, s.poet, yy(s.genre), s.dynasty, s.original, s.translation, s.note, e.poets.get(s.poet)?.note ?? ""].join(`
`);
          if (!a.split(/\s+/).filter(Boolean).every(d => xy(r, d))) return !1;
        }
        return !0;
      }).map(s => ml(s));
    if (t.sort === "stroke") l.sort((s, r) => _n(s.titleStrokes, s.title, r.titleStrokes, r.title));else if (t.sort === "poetStroke") l.sort((s, r) => {
      let c = _n(s.poetStrokes, s.poet, r.poetStrokes, r.poet);
      return c !== 0 ? c : _n(s.titleStrokes, s.title, r.titleStrokes, r.title);
    });
    return {
      poems: l.slice(0, t.limit ?? 100),
      total: l.length,
      isAdmin: !1
    };
  },
  async listPoets(t) {
    if (!gt) return H.listPoets(t);
    let e = await Ya(),
      n = [...new Set([...e.counts.keys(), ...e.poets.keys()])].map(i => Bf(e, i));
    return n.sort((i, l) => {
      let s = ff(i.dynasty) - ff(l.dynasty);
      return s !== 0 ? s : _n(i.strokes, i.name, l.strokes, l.name);
    }), {
      poets: n,
      isAdmin: !1
    };
  },
  async getPoet(t) {
    if (!gt) return H.getPoet(t);
    let e = await Ya(),
      a = e.poems.filter(i => i.poet === t.name);
    if (!e.poets.has(t.name) && a.length === 0) throw Error("找不到這位詩人");
    let n = a.map(i => ml(i));
    return n.sort((i, l) => _n(i.titleStrokes, i.title, l.titleStrokes, l.title)), {
      poet: Bf(e, t.name),
      poems: n,
      isAdmin: !1
    };
  },
  async browseStrokes(t) {
    if (!gt) return H.browseStrokes(t);
    let e = await Ya(),
      a = new Map();
    for (let i of e.poems) {
      let l = ml(i),
        s = a.get(l.titleStrokes) ?? [];
      s.push(l), a.set(l.titleStrokes, s);
    }
    return {
      groups: [...a.entries()].map(([i, l]) => ({
        strokes: i,
        poems: l.sort((s, r) => _n(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => (i.strokes ?? 999) - (l.strokes ?? 999)),
      isAdmin: !1
    };
  },
  async listGenres(t) {
    if (!gt) return H.listGenres(t);
    let e = await Ya(),
      a = new Map();
    for (let i of e.poems) {
      let l = i.genre.trim() || "未分類",
        s = a.get(l) ?? [];
      s.push(ml(i)), a.set(l, s);
    }
    return {
      genres: [...a.entries()].map(([i, l]) => ({
        genre: i,
        poems: l.sort((s, r) => _n(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => {
        let s = mf(i.genre) - mf(l.genre);
        return s !== 0 ? s : i.genre.localeCompare(l.genre, "zh-Hant");
      }),
      isAdmin: !1
    };
  },
  async getFavorites(t) {
    if (!gt) return H.getFavorites(t);
    let e = await Ya(),
      a = [...new Set(t.poemIds ?? [])].map(i => e.poemById.get(i)).filter(i => i !== void 0).map(i => ml(i)),
      n = [...new Set(t.poetNames ?? [])].filter(i => e.poets.has(i) || (e.counts.get(i) ?? 0) > 0).map(i => Bf(e, i));
    return {
      poems: a,
      poets: n,
      isAdmin: !1
    };
  },
  async findPoemBySlug(t) {
    let e = Oy(t);
    if (!e) {
      let s = Number(t.trim());
      return Number.isInteger(s) && s > 0 ? {
        id: s,
        title: "",
        poet: ""
      } : null;
    }
    if (gt) {
      let s = await Ya(),
        r = s.poems.find(f => ut(f.title).trim() === e.title && f.poet.trim() === e.poet);
      if (r) return {
        id: r.id,
        title: ut(r.title),
        poet: r.poet
      };
      let c = s.poems.filter(f => ut(f.title).trim() === e.title),
        d = c.length === 1 ? c[0] : void 0;
      return d ? {
        id: d.id,
        title: ut(d.title),
        poet: d.poet
      } : null;
    }
    let a = await H.listPoems({
        keyword: e.title,
        genre: "",
        dynasty: "",
        gender: "",
        status: "all",
        translationSource: "all",
        sort: "updated",
        limit: 1000,
        adminToken: ""
      }),
      n = a.poems.find(s => s.title.trim() === e.title && s.poet.trim() === e.poet);
    if (n) return {
      id: n.id,
      title: n.title,
      poet: n.poet
    };
    let i = a.poems.filter(s => s.title.trim() === e.title),
      l = i.length === 1 ? i[0] : void 0;
    return l ? {
      id: l.id,
      title: l.title,
      poet: l.poet
    } : null;
  },
  async getPoem(t) {
    if (!gt) return H.getPoem(t);
    let e = await Ya(),
      a = e.poemById.get(t.id);
    if (!a) throw Error("找不到這首詩");
    return {
      poem: {
        ...ml(a),
        title: a.title,
        original: a.original,
        translation: a.translationSource === "manual" ? a.translation : "",
        aiTranslation: a.translationSource === "ai" ? a.translation : "",
        aiGeneratedAt: a.aiGeneratedAt ?? null,
        note: a.note,
        titleStrokeOverride: null,
        poetNote: e.poets.get(a.poet)?.note ?? "",
        poetStrokeOverride: null,
        createdAt: a.updatedAt
      },
      isAdmin: !1
    };
  }
};
function gl(t) {
  let e = t.trim().toUpperCase();
  return /^(G|GTM)-[A-Z0-9]{4,}$/.test(e) ? e : "";
}
function mi(t) {
  let e = t.match(/(?:ca-)?pub-(\d{10,})/i);
  return e ? `ca-pub-${e[1]}` : "";
}
var zy = {
    fetch: "function(){return window.fetch.apply(window,arguments)}",
    XHR: "window.XMLHttpRequest",
    WebSocket: "window.WebSocket",
    EventSource: "window.EventSource",
    Worker: "window.Worker",
    import: "function(s){return import(s)}",
    Image: "function(w,h){return new Image(w,h)}",
    sendBeacon: "function(){return navigator.sendBeacon?navigator.sendBeacon.apply(navigator,arguments):false}",
    getStyle: "function(x){if(x==null)return x;try{return x.style}catch(e){return undefined}}",
    setStyle: "function(x,n,v){x.style[n]=v}",
    setUrlProp: "function(x,n,v){x[n]=v;return v}",
    setAttr: "function(x){return x.setAttribute.apply(x,[].slice.call(arguments,1))}",
    setAttrNS: "function(x){return x.setAttributeNS.apply(x,[].slice.call(arguments,1))}",
    setInnerHTML: "function(x,v,w){x[w||'innerHTML']=v}",
    setStyleText: "function(x,v){x.textContent=v}",
    insertAdjacentHTML: "function(x,p,v){return x.insertAdjacentHTML(p,v)}",
    _importMeta: "{url:window.location.href}"
  },
  Gy = Object.keys(zy);
function G8() {
  return `<script>window.__tunnel=window.__tunnel||{${Object.entries(zy).map(([e, a]) => `${e}:${a}`).join(",")}};
window.__POETRY_LOAD_ERROR__="";
window.addEventListener("error",function(e){if(e&&e.message)window.__POETRY_LOAD_ERROR__=String(e.message);});
setTimeout(function(){var el=document.getElementById("poetry-loading");if(el){el.textContent="網站程式載入失敗，請重新整理頁面；若仍失敗，請把這個訊息告訴站長"+(window.__POETRY_LOAD_ERROR__?"（"+window.__POETRY_LOAD_ERROR__+"）":"")+"。";}},12000);
<\/script>`;
}
function Ls(t) {
  let e = typeof t === "string" ? new TextEncoder().encode(t) : t,
    a = 2166136261;
  for (let n of e) a ^= n, a = Math.imul(a, 16777619);
  return (a >>> 0).toString(16).padStart(8, "0");
}
var _f = 200,
  R8 = {
    先秦: "xianqin",
    兩漢: "lianghan",
    魏晉: "weijin",
    南北朝: "nanbeichao",
    隋代: "sui",
    唐代: "tang",
    五代: "wudai",
    宋代: "song",
    金朝: "jin",
    元代: "yuan",
    明代: "ming",
    清代: "qing",
    近代: "jindai",
    現代: "xiandai"
  };
function hl(t) {
  let e = Pe.indexOf(t);
  return e === -1 ? Pe.length : e;
}
var pl = "https://allenyaogithub.github.io";
function On(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function U8(t) {
  return On(t).replace(/'/g, "&apos;");
}
function L8(t) {
  return ut(t).split(`
`).map(e => e.trim()).find(e => e.length > 0) ?? "";
}
var F8 = [["關雎", "佚名"], ["蒹葭", "佚名"], ["木蘭詩", "佚名（北朝民歌）"], ["敕勒歌", "佚名（北朝民歌）"], ["春曉", "孟浩然"], ["登鸛雀樓", "王之渙"], ["靜夜思", "李白"], ["望廬山瀑布", "李白"], ["早發白帝城", "李白"], ["送元二使安西", "王維"], ["九月九日憶山東兄弟", "王維"], ["楓橋夜泊", "張繼"], ["江雪", "柳宗元"], ["春望", "杜甫"], ["登高", "杜甫"], ["題西林壁", "蘇軾"], ["飲湖上初晴後雨", "蘇軾"], ["示兒", "陸游"], ["石灰吟", "于謙"], ["竹石", "鄭燮"], ["己亥雜詩", "龔自珍"], ["你是人間的四月天", "林徽因"], ["再別康橋", "徐志摩"]];
function H8(t, e = 30) {
  let a = [],
    n = new Set();
  for (let [r, c] of F8) {
    let d = t.poems.find(f => ut(f.title).trim() === r && f.poet === c) ?? t.poems.find(f => ut(f.title).trim() === r);
    if (d && !n.has(d.id)) a.push(d), n.add(d.id);
  }
  let i = new Map();
  for (let r of [...t.poems].sort((c, d) => c.id - d.id)) {
    let c = r.dynasty || "未分類",
      d = i.get(c) ?? [];
    d.push(r), i.set(c, d);
  }
  let l = [...i.keys()].sort((r, c) => hl(r) - hl(c)),
    s = !0;
  while (a.length < e && s) {
    s = !1;
    for (let r of l) {
      if (a.length >= e) break;
      let c = (i.get(r) ?? []).find(d => !n.has(d.id));
      if (c) a.push(c), n.add(c.id), s = !0;
    }
  }
  return a.slice(0, e);
}
function q8(t) {
  let e = new Map();
  for (let a of t.poems) {
    let n = a.dynasty || "未分類";
    e.set(n, (e.get(n) ?? 0) + 1);
  }
  return [...e.entries()].map(([a, n]) => ({
    dynasty: a,
    count: n
  })).sort((a, n) => hl(a.dynasty) - hl(n.dynasty));
}
function My(t, e) {
  let a = JSON.stringify(e).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `/* 詩詞酷資料檔：${t} */
window.__POETRY_CHUNKS__=window.__POETRY_CHUNKS__||[];window.__POETRY_CHUNKS__.push(${a});
`;
}
function Ry(t, e) {
  let a = [],
    n = (d, f, h, m) => a.push({
      name: d,
      content: f,
      label: h,
      hash: Ls(f),
      group: m
    });
  n("index.html", Q8(t, e), "網站入口（預寫介紹與代表詩詞，載入程式與資料）", "program"), n("sitemap.xml", j8(t), `網站地圖（首頁＋${t.poems.length} 首詩的專屬連結，供 Google 收錄）`, "seo"), n("robots.txt", `User-agent: *
Allow: /

Sitemap: ${pl}/sitemap.xml
`, "搜尋引擎指引（指向網站地圖）", "seo");
  let i = mi(e.adsenseId ?? "");
  if (i) n("ads.txt", `google.com, ${i.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0
`, "Google AdSense 授權宣告（放網站根目錄）", "program");
  let l = t.poets.map(d => ({
    name: d.name,
    dynasty: d.dynasty,
    gender: d.gender,
    note: d.note,
    strokes: d.strokes
  }));
  n("data-poets.js", My(`詩人資料（${l.length} 位）`, {
    poets: l
  }), `詩人資料（${l.length} 位）`, "poets");
  let s = new Map();
  for (let d of t.poems) {
    let f = d.dynasty || "未分類",
      h = s.get(f) ?? [];
    h.push(d), s.set(f, h);
  }
  let r = [...s.keys()].sort((d, f) => hl(d) - hl(f));
  for (let d of r) {
    let f = [...(s.get(d) ?? [])].sort((g, A) => g.id - A.id),
      h = R8[d] ?? "other",
      m = Math.ceil(f.length / _f);
    for (let g = 0; g < m; g++) {
      let A = f.slice(g * _f, (g + 1) * _f),
        b = m > 1 ? `${d}詩詞 第 ${g + 1}/${m} 檔（${A.length} 首）` : `${d}詩詞（${A.length} 首）`;
      n(`data-${h}-${g + 1}.js`, My(b, {
        dynasty: d,
        part: g + 1,
        poems: A
      }), b, d);
    }
  }
  let c = {
    totalPoems: t.poems.length,
    totalPoets: t.poets.length,
    files: a.filter(d => d.name.startsWith("data-")).map(d => ({
      name: d.name,
      v: d.hash
    }))
  };
  return n("data-manifest.js", `/* 詩詞酷資料清單：程式依此載入各資料檔，v 為內容指紋（快取版本） */
window.__POETRY_MANIFEST__=${JSON.stringify(c)};
`, "資料清單（勾選資料時自動附上）", "manifest"), a;
}
function j8(t) {
  let e = l => {
      let s = new Date(l);
      return Number.isNaN(s.getTime()) ? "" : s.toISOString().slice(0, 10);
    },
    a = t.poems.reduce((l, s) => s.updatedAt > l ? s.updatedAt : l, ""),
    n = new Set(),
    i = [];
  for (let l of [...t.poems].sort((s, r) => s.id - r.id)) {
    let s = Af(l.title, l.poet);
    if (n.has(s)) continue;
    n.add(s);
    let r = e(l.updatedAt);
    i.push(`  <url><loc>${U8(`${pl}/${fl(l.title, l.poet)}`)}</loc>${r ? `<lastmod>${r}</lastmod>` : ""}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${pl}/</loc>${a ? `<lastmod>${e(a)}</lastmod>` : ""}</url>
${i.join(`
`)}
</urlset>
`;
}
function K8(t) {
  let e = t.poems.length,
    a = t.poets.filter(r => r.poemCount > 0).length,
    i = q8(t).map(r => `${r.dynasty} ${r.count} 首`).join("、"),
    s = H8(t).map(r => {
      let c = ut(r.title).trim(),
        d = [r.dynasty, r.poet, r.genre].filter(Boolean).join(" · "),
        f = L8(r.original);
      return `      <li style="margin:0 0 0.9rem"><a href="${On(fl(r.title, r.poet))}" style="color:#22302a;text-decoration:none"><strong style="font-size:1.05rem">${On(c)}</strong></a> <span style="color:#6d7a6e;font-size:0.9rem">${On(d)}</span>${f ? `<br><span style="color:#4c5a4e">${On(f)}</span>` : ""}</li>`;
    }).join(`
`);
  return `<main style="max-width:56rem;margin:0 auto;padding:2rem 1rem 3rem;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;color:#22302a;line-height:1.9">
    <h1 style="font-size:2rem;margin:0 0 0.25rem">詩詞酷 <span style="color:#b23a26">Poetry Cool</span></h1>
    <p style="margin:0 0 1rem;color:#6d7a6e">唐詩宋詞，一查便知</p>
    <p>詩詞酷是一個詩詞搜尋網站，收錄先秦至現代共 ${e} 首詩詞、${a} 位詩人的作品（${On(i)}）。可以依詩名、詩人、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。每首詩詞都把原文與白話譯文並排對照，逐行對齊方便對照理解；生僻字附上注音，並附詩人背景說明，讀詩詞的同時也認識作者。看到喜歡的詩詞或作者，點愛心就能加入「我的最愛」，不用註冊帳號。</p>
    <p>本站收錄以年代久遠的古典詩作為主，原文屬於公共領域；詩人背景與詩詞備註為本站整理撰寫。白話譯文標示來源：「自行維護」是站長自行撰寫或修訂，「AI 產生」由人工智慧產生、僅供理解詩意參考，正式引用請以原文為準。每首詩都有自己的專屬連結，可以直接分享給朋友。</p>
    <h2 style="font-size:1.35rem;margin:1.75rem 0 0.75rem">代表詩詞</h2>
    <ul style="list-style:none;margin:0;padding:0">
${s}
    </ul>
    <p style="margin-top:1.5rem;color:#6d7a6e;font-size:0.95rem">完整收錄共 ${e} 首，載入完成後可用搜尋、詩人列表、筆畫檢索與種類瀏覽找其他作品。</p>
  </main>`;
}
function Q8(t, e) {
  let a = gl(e.analyticsId),
    n = a.startsWith("GTM-"),
    i = !a ? "" : n ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${a}');<\/script>` : `<script async src="https://www.googletagmanager.com/gtag/js?id=${a}"><\/script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${a}');<\/script>`,
    l = a && n ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${a}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : "",
    s = mi(e.adsenseId ?? ""),
    r = s ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${s}" crossorigin="anonymous"><\/script>` : "",
    c = `<!-- 詩詞酷 Poetry Cool 靜態站：程式在 app.js／app.css（與 Muse 版同一套），詩詞資料在 data-*.js（依 data-manifest.js 載入），訪客統計：${a || "未嵌入"}，AdSense：${s || "未嵌入"} -->`,
    d = JSON.stringify({
      heroVersion: e.heroVersion
    }),
    f = t.poets.filter(g => g.poemCount > 0).length,
    h = `詩詞酷收錄先秦至現代共 ${t.poems.length} 首詩詞、${f} 位詩人：依詩名、詩人、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩原文與白話譯文並排對照，生僻字附注音，並附詩人背景說明。`,
    m = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "詩詞酷 Poetry Cool",
      url: `${pl}/`,
      description: h,
      inLanguage: "zh-Hant"
    }).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
${c}
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>詩詞酷 Poetry Cool｜唐詩宋詞搜尋，原文與白話譯文對照</title>
<meta name="description" content="${On(h)}">
<link rel="canonical" href="${pl}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="詩詞酷 Poetry Cool">
<meta property="og:title" content="詩詞酷 Poetry Cool｜唐詩宋詞搜尋，原文與白話譯文對照">
<meta property="og:description" content="${On(h)}">
<meta property="og:url" content="${pl}/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${m}<\/script>
<link rel="icon" href="data:,">
${i}
${r}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;600;700;900&display=swap">
<link rel="stylesheet" href="app.css?v=${e.appCssVersion}">
<script>window.__POETRY_STATIC__=${d};<\/script>
${G8()}
<script src="data-manifest.js"><\/script>
<script type="module" src="app.js?v=${e.appJsVersion}"><\/script>
</head>
<body>
${l}
<div data-generated-space-root=""><p id="poetry-loading" style="padding:1rem;text-align:center;font-family:system-ui,-apple-system,'PingFang TC','Microsoft JhengHei',sans-serif;color:#6d7a6e">載入詩詞資料中…</p>${K8(t)}</div>
<noscript><p style="padding:1rem;text-align:center">搜尋與完整閱讀功能需要啟用 JavaScript；上方代表詩詞連結仍可開啟閱讀。</p></noscript>
</body>
</html>
`;
}
var Y8 = (() => {
  let t = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let a = e;
    for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ a >>> 1 : a >>> 1;
    t[e] = a >>> 0;
  }
  return t;
})();
function V8(t) {
  let e = 4294967295;
  for (let a of t) e = (Y8[(e ^ a) & 255] ?? 0) ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}
function Df(t) {
  let e = new TextEncoder(),
    a = new Date(),
    n = a.getHours() << 11 | a.getMinutes() << 5 | a.getSeconds() >> 1,
    i = Math.max(0, a.getFullYear() - 1980) << 9 | a.getMonth() + 1 << 5 | a.getDate(),
    l = [],
    s = [],
    r = 0;
  for (let f of t) {
    let h = e.encode(f.name),
      m = V8(f.bytes),
      g = new DataView(new ArrayBuffer(30));
    g.setUint32(0, 67324752, !0), g.setUint16(4, 20, !0), g.setUint16(8, 0, !0), g.setUint16(10, n, !0), g.setUint16(12, i, !0), g.setUint32(14, m, !0), g.setUint32(18, f.bytes.length, !0), g.setUint32(22, f.bytes.length, !0), g.setUint16(26, h.length, !0), l.push(new Uint8Array(g.buffer), h, f.bytes);
    let A = new DataView(new ArrayBuffer(46));
    A.setUint32(0, 33639248, !0), A.setUint16(4, 20, !0), A.setUint16(6, 20, !0), A.setUint16(12, n, !0), A.setUint16(14, i, !0), A.setUint32(16, m, !0), A.setUint32(20, f.bytes.length, !0), A.setUint32(24, f.bytes.length, !0), A.setUint16(28, h.length, !0), A.setUint32(42, r, !0), s.push(new Uint8Array(A.buffer), h), r += 30 + h.length + f.bytes.length;
  }
  let c = s.reduce((f, h) => f + h.length, 0),
    d = new DataView(new ArrayBuffer(22));
  return d.setUint32(0, 101010256, !0), d.setUint16(8, t.length, !0), d.setUint16(10, t.length, !0), d.setUint32(12, c, !0), d.setUint32(16, r, !0), new Blob([...l, ...s, new Uint8Array(d.buffer)], {
    type: "application/zip"
  });
}
function Uy(t, e, a = [], n = "") {
  let i = new Date(t.exportedAt).toLocaleString("zh-TW", {
      timeZone: "Asia/Taipei",
      hour12: !1
    }),
    l = a.length ? `
## 這次打包的檔案（依打包範圍勾選）

${a.map(s => `- \`${s.name}\`：${s.label}`).join(`
`)}
` : "";
  return `# 詩詞酷 Poetry Cool — GitHub Pages 發布說明

匯出時間：${i}（台北時間）
內容：已發布詩詞 ${t.poems.length} 首、詩人 ${t.poets.length} 位（草稿不匯出）
訪客統計：${e ? `已嵌入 ${e.startsWith("GTM-") ? "Google Tag Manager" : "Google Analytics"}（${e}）` : "未嵌入（匯出時填入 GA 評估 ID 或 GTM 容器 ID 即可加入）"}
Google AdSense：${n ? `已嵌入程式碼片段（${n}）並附 ads.txt，上傳後回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」` : "未嵌入（匯出時填入發布商 ID 即可加入程式碼片段與 ads.txt）"}

網站已拆成多個檔案：index.html 是入口（內含預寫的網站介紹與代表
詩詞，搜尋引擎一打開就看得到內容），app.js／app.css 是網站程式
（與 Muse 版同一套畫面程式，含背景音樂），hero.webp 是首頁水墨圖，
詩詞資料依朝代分檔（同一朝代每 200 首一個檔），另有詩人資料檔、
資料清單、sitemap.xml（網站地圖，列出每首詩的專屬連結供 Google
收錄）與 robots.txt。全部檔案都放在倉庫根目錄，網站會自己載入
需要的資料檔；讀者瀏覽器會快取沒變的檔案，更新後只有異動的
檔案會重新下載。每首詩都有專屬連結（例如
https://allenyaogithub.github.io/?poem=靜夜思-李白），可以直接
分享，搜尋引擎也會把每首詩當成一頁內容收錄。
${l}
## 第一次發布（只需做一次）

1. 登入 GitHub，建立新倉庫（repository）。
   - 建議倉庫名稱用「你的帳號.github.io」（個人站根目錄），
     網址就是 https://你的帳號.github.io/ ，之後放 Google 廣告的 ads.txt 也在根目錄，不用買網域。
   - 若用一般名稱（例如 poetry-cool），網址是 https://你的帳號.github.io/poetry-cool/ ，
     之後廣告的 ads.txt 會放不到根目錄，比較麻煩。
2. 在後台「網站維護」的「打包範圍」勾選「程式」並把朝代全選（預設只勾
   程式、朝代都不選），下載 ZIP，解壓縮後把裡面
   所有檔案一起上傳到倉庫根目錄（Add file → Upload files，可一次選多個檔案）。
3. 上傳畫面下方按綠色的「Commit changes」才算真的上傳完成
   （只把檔案拖進去、沒按 Commit，倉庫裡不會有新檔案）。
4. 倉庫 Settings → Pages → Source 選「Deploy from a branch」，
   Branch 選 main、資料夾選 / (root)，按 Save。
5. 等一兩分鐘，打開 https://你的帳號.github.io/ 確認網站出現。

## 之後更新內容

1. 在 Muse 後台維護詩詞（新增、修改、補譯文）。
2. 到後台「網站維護」的「打包範圍」勾選要更新的範圍：程式（版面功能、
   音樂、圖片、訪客統計／AdSense ID）有異動才勾「程式」；哪個朝代的詩詞
   有更新，就勾哪個朝代。勾選任一朝代時，詩人資料、data-manifest.js
   資料清單與 sitemap.xml 網站地圖會自動一併打包（清單記錄全站資料檔，
   只上傳部分朝代，其他朝代維持線上現有檔案、不受影響；地圖永遠列出
   全站詩詞的專屬連結，新增的詩不會漏）。只勾「程式」打包時也會讀取
   最新資料，index.html 預寫的介紹、代表詩詞與收錄首數才會跟著更新。
   進入網站維護時預設只勾「程式」、朝代都不選；「朝代全選／全不選」
   只作用於朝代，不影響程式勾選。
3. 下載 ZIP，解壓縮後把裡面的檔案上傳到倉庫根目錄即可；
   打包完成也會列出每個檔案並標出「本次異動／未變」，未變的可不傳。
   程式有異動時 index.html、app.js、app.css 會一起標「本次異動」，
   請一起上傳，網站才會載入新版程式。
   上傳後記得按「Commit changes」，等一兩分鐘網站就是新內容，網址不變。
4. 若某個朝代的詩詞減少到少一檔，舊的資料檔留在倉庫裡也沒關係，
   資料清單不會再載入它；想清理可以在 GitHub 上手動刪除。

## 說明

- 靜態版與 Muse 版是同一套程式，版面與功能一致（搜尋、詩人列表、
  筆畫檢索、種類、我的最愛、背景音樂、注音開關都可用）；
  只有後台維護與 AI 即時產生譯文只在 Muse 版，譯文請先在 Muse 補齊再匯出。
- 我的最愛存在讀者自己的瀏覽器，不需帳號。
- 頁尾「鴻雁傳書」連到 Google 表單，讀者有問題或建議可直接寫信給站長；
  頁尾「關於本站」是版權、譯文來源與隱私權政策說明頁（申請 Google 廣告會用到）。
- 上傳完成後，可到 Google Search Console 提交 sitemap.xml 加速收錄；
  AdSense 若曾因「沒有發布商內容的畫面」被退回，上傳這版後回 AdSense
  後台要求重新審查。
- 資料備份 JSON 是這次匯出的原始資料，留著備查即可，不必上傳。
`;
}
var Z8 = "rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] disabled:opacity-50",
  Nf = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] disabled:opacity-50",
  Ly = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]",
  Fs = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
  Ko = "shiciku-ga-id",
  Qo = "shiciku-adsense-id",
  Fy = "ca-pub-2156614958178464";
function Hy(t, e, a) {
  let n = new Blob([e], {
      type: a
    }),
    i = URL.createObjectURL(n),
    l = document.createElement("a");
  return __tunnel.setUrlProp(l, "href", i), l.download = t, document.body.appendChild(l), l.click(), l.remove(), i;
}
async function I8(t, e, a) {
  let n;
  try {
    return await Promise.race([t, new Promise((i, l) => {
      n = setTimeout(() => l(Error(a)), e);
    })]);
  } finally {
    if (n) clearTimeout(n);
  }
}
async function W8() {
  let t = new AbortController(),
    e = setTimeout(() => t.abort(), 8000);
  try {
    let a = await __tunnel.fetch(qo, {
      signal: t.signal
    });
    if (!a.ok) return null;
    return new Uint8Array(await a.arrayBuffer());
  } catch {
    return null;
  } finally {
    clearTimeout(e);
  }
}
async function X8() {
  async function t(r, c = 20000) {
    let d = new AbortController(),
      f = setTimeout(() => d.abort(), c);
    try {
      let h = await __tunnel.fetch(r, {
        signal: d.signal
      });
      if (!h.ok) throw Error(`HTTP ${h.status}`);
      return await h.text();
    } finally {
      clearTimeout(f);
    }
  }
  function e(r, c) {
    let d = [["bundle:port", "attached"].join("-"), ["Tunnel", "WebSocket"].join("")],
      f = new Set();
    for (let m of r.matchAll(/__tunnel\.([A-Za-z_$][\w$]*)/g)) if (m[1]) f.add(m[1]);
    let h = [...f].every(m => Gy.includes(m));
    return r.length > 1e4 && c.length > 1000 && r.includes("__POETRY_STATIC__") && d.every(m => !r.includes(m)) && h && (c.includes(".font-poem") || c.includes("--bg"));
  }
  async function a(r, c) {
    try {
      let [d, f] = await Promise.all([t(r), t(c)]);
      return e(d, f) ? {
        appJs: d,
        appCss: f
      } : null;
    } catch {
      return null;
    }
  }
  function n(r) {
    let c = (d, f, h) => Array.from(r.querySelectorAll(d)).map(m => m.getAttribute(f) ?? "").find(m => m.includes("assets/") && m.split("?")[0]?.endsWith(h));
    return {
      scriptUrl: c('script[type="module"][src]', "src", ".js"),
      styleUrl: c('link[rel="stylesheet"][href]', "href", ".css")
    };
  }
  let i = n(document);
  if (i.scriptUrl && i.styleUrl) {
    let r = await a(i.scriptUrl, i.styleUrl);
    if (r) return r;
  }
  for (let r of ["./index.html", "index.html"]) try {
    let c = await t(r, 8000),
      d = new DOMParser().parseFromString(c, "text/html"),
      {
        scriptUrl: f,
        styleUrl: h
      } = n(d);
    if (f && h) {
      let m = await a(f, h);
      if (m) return m;
    }
  } catch {}
  let l = document.querySelector("script[data-hatch-cvm-bundle]")?.textContent,
    s = document.querySelector("style[data-hatch-cvm-bundle]")?.textContent;
  if (l && s) {
    let r = /\n;\(function \(\) \{/.exec(l),
      c = r ? l.slice(r.index + 1) : l;
    if (e(c, s)) return {
      appJs: c,
      appCss: s
    };
  }
  throw Error("讀不到目前網站的程式檔（app.js／app.css），請重新整理頁面後再打包一次；若仍失敗，請把這個訊息告訴 Lumi。");
}
var Ky = 300000;
async function $8(t, e) {
  async function n(g) {
    let A = null;
    for (let b = 1; b <= 3; b++) try {
      return await I8(H.exportStaticData({
        adminToken: t,
        offset: g,
        limit: 50
      }), 25000, "讀取詩詞資料逾時");
    } catch (w) {
      if (A = w instanceof Error ? w : Error(String(w)), A.message.includes("登入")) throw A;
      if (b < 3) await new Promise(u => setTimeout(u, 800 * b));
    }
    throw Error(`讀取詩詞資料失敗（已自動重試 3 次${A ? `：${A.message}` : ""}），請檢查網路後再按一次。`);
  }
  let i = await n(0),
    l = i.totalPoems,
    s = [i],
    r = i.poems.length;
  e(Math.min(r, l), l);
  let c = [];
  for (let g = 50; g < l; g += 50) c.push(g);
  let d = 0;
  async function f() {
    while (d < c.length) {
      let g = c[d++];
      if (g === void 0) return;
      let A = await n(g);
      s.push(A), r += A.poems.length, e(Math.min(r, l), l);
    }
  }
  await Promise.all(Array.from({
    length: Math.min(4, c.length)
  }, () => f())), s.sort((g, A) => g.offset - A.offset);
  let h = [],
    m = new Set();
  for (let g of s) for (let A of g.poems) if (!m.has(A.id)) m.add(A.id), h.push(A);
  return {
    exportedAt: i.exportedAt,
    totalPoems: h.length,
    offset: 0,
    poems: h,
    poets: i.poets
  };
}
function Yo({
  label: t,
  value: e,
  sub: a
}) {
  return v("div", {
    className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 text-center",
    children: [o("div", {
      className: "font-poem text-3xl font-black text-[var(--accent)]",
      children: e.toLocaleString("zh-TW")
    }), o("div", {
      className: "mt-1 text-sm font-medium",
      children: t
    }), a && o("div", {
      className: "mt-0.5 text-xs text-[var(--dim)]",
      children: a
    })]
  });
}
function qy({
  label: t,
  value: e,
  max: a,
  detail: n
}) {
  let i = a > 0 ? Math.max(2, Math.round(e / a * 100)) : 0;
  return v("div", {
    className: "flex items-center gap-3 py-1.5",
    children: [o("span", {
      className: "font-poem w-16 shrink-0 font-bold",
      children: t
    }), o("span", {
      className: "h-3.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]",
      children: o("span", {
        className: "block h-full rounded-full bg-[var(--accent)]/80",
        style: {
          width: `${i}%`
        }
      })
    }), o("span", {
      className: "w-44 shrink-0 text-right text-sm text-[var(--dim)] max-sm:w-32",
      children: n
    })]
  });
}
function J8({
  data: t,
  onOpenPoem: e
}) {
  let {
      totals: a,
      byDynasty: n,
      byGenre: i,
      byGender: l,
      translation: s,
      recent: r
    } = t,
    c = Math.max(0, ...n.map(m => m.poems)),
    d = Math.max(0, ...i.map(m => m.poems)),
    f = Math.max(1, s.manual + s.ai + s.none),
    h = m => m === "male" ? "男詩人" : m === "female" ? "女詩人" : "性別不詳";
  return v("div", {
    className: "space-y-4",
    children: [v("div", {
      className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
      children: [o(Yo, {
        label: "詩詞總數",
        value: a.poems,
        sub: `已發布 ${a.published} 首`
      }), o(Yo, {
        label: "詩人總數",
        value: a.poets,
        sub: `有作品 ${a.poetsWithPoems} 位`
      }), o(Yo, {
        label: "已發布",
        value: a.published,
        sub: "讀者看得到"
      }), o(Yo, {
        label: "草稿",
        value: a.draft,
        sub: "尚未發布"
      })]
    }), v("section", {
      className: Fs,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "白話譯文覆蓋"
      }), v("div", {
        className: "mt-3 flex h-4 overflow-hidden rounded-full bg-[var(--surface-2)]",
        children: [o("span", {
          className: "bg-[var(--gold)]",
          style: {
            width: `${s.manual / f * 100}%`
          }
        }), o("span", {
          className: "bg-[var(--accent)]/80",
          style: {
            width: `${s.ai / f * 100}%`
          }
        })]
      }), v("p", {
        className: "mt-2 text-sm text-[var(--dim)]",
        children: ["自行維護 ", s.manual, " 首・AI 譯文 ", s.ai, " 首・尚無譯文", " ", s.none, " 首", s.none === 0 && "（全站都有譯文）"]
      }), v("p", {
        className: "mt-1 text-sm text-[var(--dim)]",
        children: ["性別分布：", l.map(m => `${h(m.gender)} ${m.poets} 位（${m.poems} 首）`).join("・")]
      })]
    }), v("div", {
      className: "grid gap-4 lg:grid-cols-2",
      children: [v("section", {
        className: Fs,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各朝代"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依朝代先後排列；還沒收錄的朝代顯示 0，方便規劃補齊。"
        }), o("div", {
          className: "mt-2",
          children: n.map(m => o(qy, {
            label: m.dynasty || "未分類",
            value: m.poems,
            max: c,
            detail: `${m.poets} 位詩人・${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.dynasty || "unclassified"))
        })]
      }), v("section", {
        className: Fs,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各種類"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依常見種類順序排列。"
        }), o("div", {
          className: "mt-2",
          children: i.length === 0 ? o("p", {
            className: "py-2 text-sm text-[var(--dim)]",
            children: "目前還沒有詩詞。"
          }) : i.map(m => o(qy, {
            label: m.genre,
            value: m.poems,
            max: d,
            detail: `${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.genre))
        })]
      })]
    }), v("section", {
      className: Fs,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "最近更新"
      }), v("div", {
        className: "mt-1 divide-y divide-[var(--border)]",
        children: [r.map(m => v("button", {
          type: "button",
          onClick: () => e(m.id),
          className: "flex w-full items-baseline gap-2 py-2 text-left",
          children: [o("span", {
            className: "font-poem font-bold",
            children: m.title
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: [m.dynasty || "未分類", "・", m.poet, m.status === "draft" && "・草稿"]
          }), o("span", {
            className: "ml-auto shrink-0 text-xs text-[var(--dim)]",
            children: new Date(m.updatedAt).toLocaleDateString("zh-TW")
          })]
        }, m.id)), r.length === 0 && o("p", {
          className: "py-2 text-sm text-[var(--dim)]",
          children: "目前還沒有詩詞。"
        })]
      })]
    })]
  });
}
var jy = "shiciku-export-hashes-v1";
function Qy({
  adminToken: t
}) {
  let [e, a] = O(() => localStorage.getItem(Ko) ?? ""),
    [n, i] = O(""),
    l = Nt(!1),
    s = Nt(null),
    [r, c] = O(() => localStorage.getItem(Qo) ?? Fy),
    [d, f] = O(""),
    h = Nt(!1),
    m = Nt(null),
    [g, A] = O(""),
    [b, w] = O(""),
    [u, p] = O(""),
    [y, x] = O(0),
    [E, S] = O(null),
    C = Nt([]),
    [k, z] = O(!0),
    [M, L] = O(new Set()),
    q = ft({
      queryKey: ["dashboard", t],
      staleTime: Ky,
      queryFn: () => H.getDashboard({
        adminToken: t
      }),
      refetchOnMount: "always"
    }),
    R = (q.data?.byDynasty ?? []).filter(N => N.published > 0).map(N => ({
      key: N.dynasty || "未分類",
      published: N.published
    })),
    dt = R.filter(N => M.has(N.key)).map(N => N.key),
    Kt = dt.length,
    Pt = R.filter(N => M.has(N.key)).reduce((N, ot) => N + ot.published, 0),
    bt = R.length > 0 && dt.length === R.length,
    T = dt.length === 0,
    G = !k && T;
  function K(N, ot) {
    L(Ia => {
      let pe = new Set(Ia);
      if (ot) pe.add(N);else pe.delete(N);
      return pe;
    });
  }
  function te() {
    if (bt) L(new Set());else L(new Set(R.map(N => N.key)));
  }
  J(() => () => {
    for (let N of C.current) URL.revokeObjectURL(N);
    if (s.current) clearTimeout(s.current);
    if (m.current) clearTimeout(m.current);
  }, []);
  let ee = ft({
    queryKey: ["site-settings", t],
    queryFn: () => H.getSiteSettings({
      adminToken: t
    })
  });
  J(() => {
    if (!ee.data) return;
    if (!l.current) {
      let N = ee.data.analyticsId;
      if (N) a(N), localStorage.setItem(Ko, N), i("saved");else {
        let ot = gl(localStorage.getItem(Ko) ?? "");
        if (ot) ae(ot);
      }
    }
    if (!h.current) {
      let N = ee.data.adsenseId;
      if (N) c(N), localStorage.setItem(Qo, N), f("saved");else {
        let ot = mi(localStorage.getItem(Qo) ?? Fy);
        if (ot) _e(ot);
      }
    }
  }, [ee.data]);
  async function ae(N) {
    i("saving");
    try {
      await H.saveAnalyticsId({
        adminToken: t,
        analyticsId: N
      }), i("saved");
    } catch {
      i("error");
    }
  }
  function Ct(N) {
    if (l.current = !0, a(N), localStorage.setItem(Ko, N), s.current) clearTimeout(s.current);
    let ot = gl(N);
    if (N.trim() !== "" && !ot) {
      i("");
      return;
    }
    s.current = setTimeout(() => void ae(ot), 800);
  }
  async function _e(N) {
    f("saving");
    try {
      await H.saveAdsenseId({
        adminToken: t,
        adsenseId: N
      }), f("saved");
    } catch {
      f("error");
    }
  }
  function _(N) {
    if (h.current = !0, c(N), localStorage.setItem(Qo, N), m.current) clearTimeout(m.current);
    let ot = mi(N);
    if (N.trim() !== "" && !ot) {
      f("");
      return;
    }
    m.current = setTimeout(() => void _e(ot), 800);
  }
  let Q = Qt({
      mutationFn: async N => {
        A(""), w(""), x(0);
        let ot = Date.now(),
          Ia = setInterval(() => x(Math.floor((Date.now() - ot) / 1000)), 500);
        try {
          let pe = gl(e);
          if (e.trim() !== "" && !pe) throw Error("訪客統計 ID 格式不正確（應為 G- 開頭的評估 ID，或 GTM- 開頭的容器 ID），請確認後再下載；留空則不嵌入統計。");
          let la = mi(r);
          if (r.trim() !== "" && !la) throw Error("AdSense 發布商 ID 格式不正確（應為 ca-pub- 開頭，或直接貼上 AdSense 的程式碼片段），請確認後再下載；留空則不嵌入廣告程式碼。");
          let Dt = k,
            va = dt,
            Ye = va.length > 0;
          if (N !== "json" && !Dt && !Ye) throw Error("尚未勾選任何打包範圍，請至少勾選一項再打包。");
          let Mn = N === "json" || !Dt ? null : W8(),
            pi = N === "json" || !Dt ? null : X8();
          p("讀取已發布詩詞資料…");
          let Ve = await $8(t, (U, Xa) => p(`讀取已發布詩詞資料…（已讀 ${U} / 共 ${Xa} 首）`));
          if (N === "json") {
            p("產生資料備份 JSON…");
            let U = JSON.stringify(Ve, null, 2);
            return Hy("poetry-cool-data.json", U, "application/json;charset=utf-8"), {
              kind: N,
              data: Ve,
              validGa: pe,
              summary: ""
            };
          }
          p(Ye ? "依朝代切分資料檔並打包…" : "產生程式檔案並打包…");
          let zn = Mn ? await Mn : null,
            hi = zn ? Ls(zn) : null,
            ya = pi ? await pi : null,
            Qs = ya ? Ls(ya.appJs) : "",
            Gn = ya ? Ls(ya.appCss) : "",
            Ys = Ry(Ve, {
              analyticsId: pe,
              adsenseId: la,
              heroVersion: hi,
              appJsVersion: Qs,
              appCssVersion: Gn
            }),
            D = U => U === "program" ? Dt : U === "seo" ? Dt || Ye : U === "poets" || U === "manifest" ? Ye : va.includes(U),
            at = new TextEncoder(),
            et = [...Ys.filter(U => D(U.group)).map(U => ({
              name: U.name,
              label: U.label,
              hash: U.hash,
              bytes: at.encode(U.content)
            })), ...(Dt && ya ? [{
              name: "app.js",
              label: "網站程式（與 Muse 版同一套，含背景音樂）",
              hash: Qs,
              bytes: at.encode(ya.appJs)
            }, {
              name: "app.css",
              label: "網站樣式（與 Muse 版同一套）",
              hash: Gn,
              bytes: at.encode(ya.appCss)
            }] : []), ...(Dt && zn && hi ? [{
              name: "hero.webp",
              label: "首頁水墨山水圖",
              hash: hi,
              bytes: zn
            }] : [])],
            he = U => U === "index.html" ? 0 : U === "app.js" ? 1 : U === "app.css" ? 2 : U === "hero.webp" ? 3 : U === "ads.txt" ? 4 : U === "sitemap.xml" ? 5 : U === "robots.txt" ? 6 : 7;
          if (et.sort((U, Xa) => he(U.name) - he(Xa.name)), N === "readme") return p("產生發布說明…"), Hy("README-發布說明.md", Uy(Ve, pe, et, la), "text/markdown;charset=utf-8"), {
            kind: N,
            data: Ve,
            validGa: pe,
            summary: ""
          };
          let se = {};
          try {
            se = JSON.parse(localStorage.getItem(jy) ?? "{}");
          } catch {
            se = {};
          }
          let Rt = {};
          try {
            Rt = (await H.getSiteSettings({
              adminToken: t
            })).exportHashes;
          } catch {
            Rt = {};
          }
          let St = {
              ...se,
              ...Rt
            },
            Ne = U => !(U.name in St) ? "new" : St[U.name] !== U.hash ? "changed" : "same";
          for (let U of C.current) URL.revokeObjectURL(U);
          C.current = [];
          let Wa = U => {
              let Xa = URL.createObjectURL(U);
              return C.current.push(Xa), Xa;
            },
            Ze = et.map(U => ({
              name: U.name,
              label: U.label,
              sizeKb: Math.max(1, Math.round(U.bytes.length / 1024)),
              status: Ne(U),
              url: Wa(new Blob([U.bytes], {
                type: U.name.endsWith(".html") ? "text/html;charset=utf-8" : U.name.endsWith(".css") ? "text/css;charset=utf-8" : U.name.endsWith(".webp") ? "image/webp" : U.name.endsWith(".xml") ? "application/xml;charset=utf-8" : U.name.endsWith(".txt") ? "text/plain;charset=utf-8" : "text/javascript;charset=utf-8"
              }))
            })),
            $t = et.filter(U => Ne(U) !== "same"),
            Rn = Wa(Df(et)),
            Wo = $t.length > 0 && $t.length < et.length ? Wa(Df($t)) : null,
            rb = {
              ...St,
              ...Object.fromEntries(et.map(U => [U.name, U.hash]))
            };
          localStorage.setItem(jy, JSON.stringify(rb));
          try {
            await H.saveExportHashes({
              adminToken: t,
              hashes: Object.fromEntries(et.map(U => [U.name, U.hash]))
            });
          } catch {}
          S({
            files: Ze,
            zipAllUrl: Rn,
            zipChangedUrl: Wo,
            changedCount: $t.length,
            at: new Date().toLocaleTimeString("zh-TW", {
              hour12: !1
            })
          }), p("開始下載…");
          let yl = document.createElement("a");
          __tunnel.setUrlProp(yl, "href", Rn), yl.download = "poetry-cool-site.zip", document.body.appendChild(yl), yl.click(), yl.remove();
          let ob = Math.max(1, Math.round(et.reduce((U, Xa) => U + Xa.bytes.length, 0) / 1024)),
            Lf = R.length > 0 && va.length === R.length,
            Xo = [];
          if (Dt) Xo.push("程式");
          if (Ye) Xo.push(Lf ? `全部朝代資料（${Ve.poems.length} 首）` : `${va.join("、")}資料（${Ve.poems.filter(U => va.includes(U.dynasty || "未分類")).length} 首，詩人資料與資料清單自動附上）`);
          let cb = `已打包 ${et.length} 個檔案（共約 ${ob} KB，範圍：${Xo.join("＋")}）並開始下載 ZIP` + (Dt ? (pe ? `，已嵌入訪客統計（${pe}）` : "，未嵌入訪客統計（填評估 ID 後勾選程式重新打包即可加入）") + (la ? `，已嵌入 AdSense 程式碼片段（${la}）並附 ads.txt` : "，未嵌入 AdSense（填發布商 ID 後勾選程式重新打包即可加入）") : "") + "。解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄，記得按 Commit changes" + (Ye && !Lf ? "；未勾選的朝代維持線上現有檔案、不受影響" : "") + (Dt && la ? "；等一兩分鐘部署完成後，回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。" : "。");
          return {
            kind: N,
            data: Ve,
            validGa: pe,
            summary: cb
          };
        } finally {
          clearInterval(Ia), p("");
        }
      },
      onSuccess: ({
        kind: N,
        summary: ot
      }) => {
        w(""), A(N === "site" ? ot : N === "json" ? "已產生資料備份 JSON 並開始下載（留著備查即可，不必上傳）。" : "已產生發布說明並開始下載。");
      },
      onError: N => {
        A(""), w(`打包失敗：${N.message}`);
      }
    }),
    De = e.trim() !== "" && !gl(e),
    ia = r.trim() !== "" && !mi(r);
  return v("section", {
    className: `${Fs} space-y-3`,
    children: [o("h2", {
      className: "font-poem text-lg font-bold",
      children: "GitHub Pages 發布"
    }), v("p", {
      className: "text-sm leading-relaxed text-[var(--dim)]",
      children: ["把目前已發布的詩詞打包成靜態網站檔案（ZIP）：程式與 Muse 版同一套（", o("code", {
        children: "index.html"
      }), " 內含預寫的網站介紹與代表詩詞、", o("code", {
        children: "app.js"
      }), "、", o("code", {
        children: "app.css"
      }), "，含背景音樂），詩詞資料依朝代分檔（同一朝代每 200 首一個檔），另有詩人資料、資料清單、首頁水墨圖，以及", " ", o("code", {
        children: "sitemap.xml"
      }), " 網站地圖（列出每首詩的專屬連結，如", " ", o("code", {
        children: "?poem=靜夜思-李白"
      }), "，供 Google 逐首收錄）；草稿不會匯出。在下方「打包範圍」勾選這次要打包的項目，解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄即可發布，網址不變。預設只勾選「程式」、朝代都不選；第一次發布請勾選程式並把朝代全選。"]
    }), v("ol", {
      className: "list-decimal space-y-1 pl-5 text-sm leading-relaxed",
      children: [o("li", {
        children: "在 GitHub 建立倉庫，名稱建議用「你的帳號.github.io」（個人站根目錄，網址就是 https://你的帳號.github.io/，之後 Google 廣告的 ads.txt 也能放根目錄）。"
      }), o("li", {
        children: "在下方勾選打包範圍（第一次請勾選程式並把朝代全選），下載 ZIP 解壓縮，把檔案上傳到倉庫根目錄（Add file → Upload files，可一次選多個檔案）。"
      }), o("li", {
        children: "上傳後捲到下方按綠色的「Commit changes」才算真的上傳完成；倉庫 Settings → Pages → Source 選「Deploy from a branch」，Branch 選 main、資料夾 / (root)，等一兩分鐘即可打開網站。"
      })]
    }), v("div", {
      children: [o("label", {
        htmlFor: "ga-id",
        className: "text-sm font-medium",
        children: "訪客統計 ID（選填，Google Analytics 評估 ID 或 GTM 容器 ID）"
      }), o("input", {
        id: "ga-id",
        className: `${Ly} mt-1 max-w-xs`,
        placeholder: "例如 G-XXXXXXXXXX 或 GTM-XXXXXXX",
        value: e,
        onChange: N => Ct(N.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的網站嵌入訪客統計（總累積、日／月／年訪客、即時在線、停留時間、熱門詩詞都可在 Google Analytics 後台看）；G- 開頭與 GTM- 開頭都可以。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", n === "saving" && "儲存中…", n === "saved" && !De && "已記住 ✓", n === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), De && o("span", {
          className: "text-[var(--accent)]",
          children: "目前格式不正確（應為 G- 或 GTM- 開頭），請確認後再打包。"
        })]
      })]
    }), v("div", {
      children: [o("label", {
        htmlFor: "adsense-id",
        className: "text-sm font-medium",
        children: "Google AdSense 發布商 ID（選填，ca-pub- 開頭）"
      }), o("input", {
        id: "adsense-id",
        className: `${Ly} mt-1 max-w-xs`,
        placeholder: "例如 ca-pub-XXXXXXXXXXXXXXXX",
        value: r,
        onChange: N => _(N.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的 index.html 嵌入 AdSense 程式碼片段（驗證網站擁有權用），並多產出一個 ads.txt 授權宣告檔，一起上傳到倉庫根目錄；上傳部署後回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。也可以直接貼上 AdSense 給的整段程式碼片段，會自動抓出 ID。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", d === "saving" && "儲存中…", d === "saved" && !ia && "已記住 ✓", d === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), ia && o("span", {
          className: "text-[var(--accent)]",
          children: "目前格式不正確（應為 ca-pub- 開頭），請確認後再打包。"
        })]
      })]
    }), v("div", {
      role: "group",
      "aria-label": "打包範圍",
      className: "space-y-3 rounded-lg border border-[var(--border)] p-4",
      children: [v("div", {
        className: "flex flex-wrap items-center gap-2",
        children: [o("p", {
          className: "text-sm font-bold",
          children: "打包範圍"
        }), o("p", {
          className: "ml-auto text-xs text-[var(--dim)]",
          children: "預設只勾選程式，朝代需要時再勾"
        })]
      }), v("label", {
        className: "flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border)] px-3 py-2.5",
        children: [o("input", {
          type: "checkbox",
          className: "mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]",
          checked: k,
          onChange: N => z(N.target.checked)
        }), v("span", {
          className: "min-w-0",
          children: [o("span", {
            className: "font-poem font-bold",
            children: "程式"
          }), o("span", {
            className: "mt-0.5 block text-xs leading-relaxed text-[var(--dim)]",
            children: "index.html（預寫網站介紹與代表詩詞）、app.js、app.css（與 Muse 版同一套程式，含版面、搜尋與背景音樂）、首頁水墨圖，以及上方訪客統計 ID、AdSense ID、ads.txt 與 sitemap.xml 網站地圖。程式或 ID 有異動時勾選納入打包。"
          })]
        })]
      }), v("div", {
        children: [v("div", {
          className: "flex flex-wrap items-center gap-2",
          children: [v("p", {
            className: "text-sm font-medium",
            children: ["年代資料", o("span", {
              className: "ml-2 text-xs font-normal text-[var(--dim)]",
              children: "勾選的朝代才會納入打包資料"
            })]
          }), v("label", {
            className: "ml-auto flex cursor-pointer items-center gap-2 text-sm",
            children: [o("input", {
              type: "checkbox",
              className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
              checked: bt,
              disabled: R.length === 0,
              ref: N => {
                if (N) N.indeterminate = !bt && !T;
              },
              onChange: te,
              "aria-label": "全選或全不選朝代"
            }), "朝代全選／全不選"]
          })]
        }), q.isPending && !q.data ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "讀取朝代清單中…（預設朝代都不勾選）"
        }) : q.isError && !q.data ? v("p", {
          className: "mt-2 text-sm text-[var(--accent)]",
          children: ["朝代清單讀取失敗，目前無法勾選朝代，這次打包只會納入已勾選的項目；", o("button", {
            type: "button",
            className: "underline underline-offset-4",
            onClick: () => void q.refetch(),
            children: "重新讀取清單"
          })]
        }) : R.length === 0 ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "目前還沒有已發布的詩詞。"
        }) : o("div", {
          className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
          children: R.map(N => {
            let ot = M.has(N.key);
            return v("label", {
              className: `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${ot ? "border-[var(--accent)]/60 bg-[var(--surface-2)]/60" : "border-[var(--border)]"}`,
              children: [o("input", {
                type: "checkbox",
                className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
                checked: ot,
                onChange: Ia => K(N.key, Ia.target.checked)
              }), o("span", {
                className: "font-poem font-bold",
                children: N.key
              }), v("span", {
                className: "ml-auto shrink-0 text-xs text-[var(--dim)]",
                children: [N.published, " 首"]
              })]
            }, N.key);
          })
        }), o("p", {
          className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
          children: "勾選任一朝代時，詩人資料、資料清單與 sitemap.xml 網站地圖會自動一併打包；清單記錄全站資料檔，只上傳部分朝代，其他朝代維持線上現有檔案、不受影響，新增詩詞的專屬連結也不會漏進地圖。打包時一律讀取最新資料。"
        })]
      }), o("p", {
        className: "text-sm",
        role: "status",
        children: G ? o("span", {
          className: "text-[var(--accent)]",
          children: "尚未勾選任何項目，請至少勾選一項再打包。"
        }) : v(kt, {
          children: ["目前勾選：", [k ? "程式" : null, bt ? `全部朝代資料（共 ${Pt} 首）` : Kt > 0 ? `${Kt} 個朝代（共 ${Pt} 首）` : null].filter(Boolean).join("＋")]
        })
      })]
    }), b && o("p", {
      role: "alert",
      className: "text-sm text-[var(--accent)]",
      children: b
    }), g && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: g
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: Z8,
        disabled: Q.isPending || G,
        onClick: () => Q.mutate("site"),
        children: Q.isPending ? "打包中…" : "下載打包 ZIP（上傳 GitHub 用）"
      }), o("button", {
        type: "button",
        className: Nf,
        disabled: Q.isPending || G,
        onClick: () => Q.mutate("readme"),
        children: "下載發布說明"
      }), o("button", {
        type: "button",
        className: Nf,
        disabled: Q.isPending,
        onClick: () => Q.mutate("json"),
        children: "下載資料備份 JSON"
      })]
    }), Q.isPending && v("p", {
      role: "status",
      className: "text-sm text-[var(--dim)]",
      children: [u || "打包中…", y >= 3 && `（已等待 ${y} 秒；資料分批讀取，單批卡住會自動重試，請稍候）`]
    }), E && !Q.isPending && v("div", {
      className: "space-y-2",
      children: [v("p", {
        className: "text-sm",
        children: [E.at, " 打包的檔案（下載沒有自動開始？", o("a", {
          href: E.zipAllUrl,
          download: "poetry-cool-site.zip",
          className: "font-medium text-[var(--accent)] underline underline-offset-4",
          children: "點這裡下載 ZIP"
        }), "）", E.zipChangedUrl && v(kt, {
          children: ["；只想傳異動的 ", E.changedCount, " 個檔案：", o("a", {
            href: E.zipChangedUrl,
            download: "poetry-cool-changed.zip",
            className: "font-medium text-[var(--accent)] underline underline-offset-4",
            children: "下載異動檔 ZIP"
          })]
        })]
      }), o("ul", {
        className: "divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]",
        children: E.files.map(N => v("li", {
          className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-3 py-2 text-sm",
          children: [o("a", {
            href: N.url,
            download: N.name,
            className: "font-mono font-medium text-[var(--accent)] underline-offset-4 hover:underline",
            children: N.name
          }), v("span", {
            className: "text-[var(--dim)]",
            children: [N.label, "・約 ", N.sizeKb, " KB"]
          }), o("span", {
            className: `ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs ${N.status !== "same" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`,
            children: N.status === "new" ? "首次打包・請上傳" : N.status === "changed" ? "本次異動・請上傳" : "未變・可不傳"
          })]
        }, N.name))
      }), o("p", {
        className: "text-xs leading-relaxed text-[var(--dim)]",
        children: "以上是這次依勾選範圍打包的檔案，未勾選的項目不在 ZIP 裡、線上檔案維持不變。每個檔案都與上次打包的指紋比對（指紋存在後台，換瀏覽器也一樣）：第一次出現的檔案標「首次打包」、內容有變的標「本次異動」、沒變的標「未變・可不傳」，只上傳前兩種即可；不確定時全部上傳覆蓋也可以，結果一樣。上傳後記得按 Commit changes。"
      })]
    }), o("p", {
      className: "text-xs leading-relaxed text-[var(--dim)]",
      children: "靜態版與 Muse 版是同一套程式，版面與功能一致；只有後台維護與 AI 即時產生譯文只在 Muse 版，請先在這裡把內容與譯文維護好再打包。"
    })]
  });
}
function Yy({
  adminToken: t,
  onOpenPoem: e
}) {
  let a = ft({
    queryKey: ["dashboard", t],
    staleTime: Ky,
    queryFn: () => H.getDashboard({
      adminToken: t
    })
  });
  return v("div", {
    className: "mt-4 space-y-4",
    children: [v("div", {
      className: "flex flex-wrap items-center gap-3",
      children: [o("p", {
        className: "text-sm text-[var(--dim)]",
        children: a.data ? `統計時間 ${new Date(a.data.generatedAt).toLocaleString("zh-TW", {
          hour12: !1
        })}` : "網站內容統計"
      }), o("button", {
        type: "button",
        className: `${Nf} ml-auto`,
        disabled: a.isFetching,
        onClick: () => void a.refetch(),
        children: a.isFetching && !a.isPending ? "更新中…" : "更新統計"
      })]
    }), a.isPending ? o("p", {
      className: "py-6 text-center text-sm text-[var(--dim)]",
      children: "統計中…"
    }) : a.isError && !a.data ? v("p", {
      role: "alert",
      className: "py-6 text-center text-sm text-[var(--accent)]",
      children: ["統計失敗：", a.error.message]
    }) : a.data ? o(J8, {
      data: a.data,
      onOpenPoem: e
    }) : null]
  });
}
var Of = gt ? "poetry-cool-favorites-v1" : "shiciku-favorites-v1",
  Zy = 500,
  Iy = 200,
  kf = {
    poemIds: [],
    poetNames: []
  };
function Vy() {
  try {
    let t = localStorage.getItem(Of);
    if (!t) return kf;
    let e = JSON.parse(t);
    if (typeof e !== "object" || e === null) return kf;
    let a = e,
      n = Array.isArray(a.poems) ? [...new Set(a.poems.filter(l => typeof l === "number" && Number.isInteger(l) && l > 0))].slice(0, Zy) : [],
      i = Array.isArray(a.poets) ? [...new Set(a.poets.filter(l => typeof l === "string" && l.trim() !== ""))].slice(0, Iy) : [];
    return {
      poemIds: n,
      poetNames: i
    };
  } catch {
    return kf;
  }
}
var Wy = ba(null);
function Xy({
  children: t
}) {
  let [e, a] = O(Vy);
  J(() => {
    try {
      localStorage.setItem(Of, JSON.stringify({
        poems: e.poemIds,
        poets: e.poetNames
      }));
    } catch {}
  }, [e]), J(() => {
    let d = f => {
      if (f.key === Of) a(Vy());
    };
    return window.addEventListener("storage", d), () => window.removeEventListener("storage", d);
  }, []);
  let n = Oe(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.includes(d) ? f.poemIds.filter(h => h !== d) : [d, ...f.poemIds].slice(0, Zy)
      }));
    }, []),
    i = Oe(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.includes(d) ? f.poetNames.filter(h => h !== d) : [d, ...f.poetNames].slice(0, Iy)
      }));
    }, []),
    l = Oe(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.filter(h => h !== d)
      }));
    }, []),
    s = Oe(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.filter(h => h !== d)
      }));
    }, []),
    r = Oe((d, f) => {
      a(h => ({
        poemIds: h.poemIds.filter(m => d.has(m)),
        poetNames: h.poetNames.filter(m => f.has(m))
      }));
    }, []),
    c = Ln(() => ({
      ...e,
      isPoemFavorite: d => e.poemIds.includes(d),
      isPoetFavorite: d => e.poetNames.includes(d),
      togglePoem: n,
      togglePoet: i,
      removePoem: l,
      removePoet: s,
      pruneMissing: r
    }), [e, n, i, l, s, r]);
  return o(Wy.Provider, {
    value: c,
    children: t
  });
}
function Hs() {
  let t = Aa(Wy);
  if (!t) throw Error("useFavorites 必須在 FavoritesProvider 內使用");
  return t;
}
function Tf({
  active: t,
  className: e = "h-5 w-5",
  tone: a = "accent"
}) {
  let n = a === "current" ? "currentColor" : "var(--accent)";
  return o("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    className: `${e} motion-safe:transition-transform motion-safe:duration-150 ${t ? "scale-110" : ""}`,
    fill: t ? n : "none",
    stroke: t ? n : "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: o("path", {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
    })
  });
}
function $y({
  active: t,
  itemLabel: e,
  onToggle: a,
  iconClassName: n
}) {
  let i = t ? `將${e}從我的最愛移除` : `將${e}加入我的最愛`;
  return o("button", {
    type: "button",
    "aria-label": i,
    "aria-pressed": t,
    title: i,
    onClick: a,
    className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${t ? "text-[var(--accent)]" : "text-[var(--dim)] hover:text-[var(--accent)]"}`,
    children: o(Tf, {
      active: t,
      className: n
    })
  });
}
function Mf({
  poemId: t,
  title: e,
  iconClassName: a
}) {
  let {
    isPoemFavorite: n,
    togglePoem: i
  } = Hs();
  return o($y, {
    active: n(t),
    itemLabel: `《${e}》`,
    onToggle: () => i(t),
    iconClassName: a
  });
}
function Vo({
  name: t,
  iconClassName: e
}) {
  let {
    isPoetFavorite: a,
    togglePoet: n
  } = Hs();
  return o($y, {
    active: a(t),
    itemLabel: t,
    onToggle: () => n(t),
    iconClassName: e
  });
}
hc((t, e) => `操作失敗：${e}`);
var Lt = 300000,
  P8 = {
    mode: "search",
    keywordDraft: "",
    keyword: "",
    statusFilter: "all",
    translationSourceFilter: "all",
    searched: !1,
    selectedDynasty: null,
    selectedPoet: "",
    selectedStrokes: void 0
  },
  zf = "shiciku-admin-token";
function Jy(t) {
  return new Date(t).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  });
}
function Rf({
  text: t,
  showRuby: e = !0
}) {
  let a = [],
    n = /\[([^\]|]+)\|([^\]]+)\]/g,
    i = 0,
    l,
    s = 0;
  while ((l = n.exec(t)) !== null) {
    if (l.index > i) a.push(t.slice(i, l.index));
    let r = l[1] ?? "",
      c = l[2] ?? "";
    a.push(e ? v("ruby", {
      children: [r, o("rp", {
        children: "("
      }), o("rt", {
        children: c
      }), o("rp", {
        children: ")"
      })]
    }, s++) : o("span", {
      children: r
    }, s++)), i = l.index + l[0].length;
  }
  if (i < t.length) a.push(t.slice(i));
  return o(kt, {
    children: a
  });
}
function Xt({
  children: t,
  tone: e
}) {
  return o("span", {
    className: `inline-flex max-w-full items-center rounded-full border px-2 py-0.5 text-xs leading-snug tracking-normal [overflow-wrap:anywhere] ${e === "accent" ? "text-[var(--accent)] border-[var(--accent)]" : e === "gold" ? "text-[var(--gold)] border-[var(--gold)]" : "text-[var(--dim)] border-[var(--border)]"}`,
    children: t
  });
}
function vl({
  poem: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i,
  showFavorite: l = !0
}) {
  let s = v(kt, {
      children: [v("div", {
        className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
        children: [o("span", {
          className: "font-poem min-w-0 text-lg font-bold text-[var(--text)] [overflow-wrap:anywhere]",
          children: t.title
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: [t.dynasty ? `${t.dynasty} · ` : "", t.poet]
        }), t.status === "draft" && o(Xt, {
          tone: "accent",
          children: "草稿"
        })]
      }), t.excerpt && o("p", {
        className: "font-poem mt-1 truncate text-sm text-[var(--dim)]",
        children: t.excerpt
      }), v("div", {
        className: "mt-1.5 flex flex-wrap gap-1.5",
        children: [t.genre && o(Xt, {
          children: t.genre
        }), t.hasTranslation ? o(Xt, {
          tone: "gold",
          children: "自行維護譯文"
        }) : t.hasAiTranslation ? o(Xt, {
          tone: "gold",
          children: "AI 譯文"
        }) : o(Xt, {
          children: "尚無譯文"
        })]
      })]
    }),
    r = gt ? o("a", {
      href: fl(t.title, t.poet),
      onClick: c => {
        if (c.metaKey || c.ctrlKey || c.shiftKey || c.altKey) return;
        c.preventDefault(), e(t.id);
      },
      className: "min-w-0 flex-1 text-left",
      "aria-label": `開啟《${t.title}》`,
      children: s
    }) : o("button", {
      type: "button",
      onClick: () => e(t.id),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `開啟《${t.title}》`,
      children: s
    });
  if (!l) return v("div", {
    id: n,
    className: `flex flex-col gap-2 border-b border-[var(--border)] py-3 transition-colors duration-700 min-[520px]:flex-row min-[520px]:items-stretch ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [r, a]
  });
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [r, v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [o(Mf, {
        poemId: t.id,
        title: t.title
      }), a]
    })]
  });
}
function Py({
  poet: t
}) {
  return v(kt, {
    children: [v("div", {
      className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
      children: [o("span", {
        className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
        children: t.name
      }), v("span", {
        className: "text-sm text-[var(--dim)]",
        children: [t.dynasty || "朝代未分類", " · ", Ka(t.gender)]
      })]
    }), t.note && o("p", {
      className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
      children: t.note
    })]
  });
}
function ib({
  poet: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i
}) {
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [gt ? o("a", {
      href: `#/poet/${encodeURIComponent(t.name)}`,
      onClick: l => {
        if (l.metaKey || l.ctrlKey || l.shiftKey || l.altKey) return;
        l.preventDefault(), e(t.name);
      },
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(Py, {
        poet: t
      })
    }) : o("button", {
      type: "button",
      onClick: () => e(t.name),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(Py, {
        poet: t
      })
    }), v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [v("div", {
        className: "flex items-center gap-1",
        children: [v("span", {
          className: "rounded-full border border-[var(--gold)] px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-[var(--gold)]",
          children: ["收錄 ", t.poemCount, " 首"]
        }), o(Vo, {
          name: t.name
        })]
      }), a]
    })]
  });
}
function Tn(t, e) {
  let [a, n] = O(!1),
    i = Nt(null);
  return J(() => {
    if (t === null) return;
    let l = document.getElementById(t);
    if (!l) return;
    if (i.current !== t) i.current = t, l.scrollIntoView({
      block: "center"
    });
    n(!0);
    let s = setTimeout(() => n(!1), 2600);
    return () => clearTimeout(s);
  }, [t, e]), a;
}
function ea({
  children: t
}) {
  return o("div", {
    className: "rounded-[var(--radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center text-sm text-[var(--dim)]",
    children: t
  });
}
function le() {
  return o("p", {
    className: "py-10 text-center text-sm text-[var(--dim)]",
    children: "載入中…"
  });
}
function _t({
  message: t
}) {
  return o("div", {
    role: "alert",
    className: "rounded-[var(--radius)] border border-[var(--accent)] px-4 py-3 text-sm text-[var(--accent)]",
    children: t
  });
}
var yt = "w-full min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--dim)]",
  jt = "mb-1 block text-sm leading-snug font-medium text-[var(--text)] [overflow-wrap:anywhere]",
  tb = "mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2",
  Gt = "rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 font-medium text-[var(--on-accent)] disabled:opacity-50",
  W = "rounded-[var(--radius)] border border-[var(--border)] px-3 py-2 text-sm leading-snug text-[var(--text)] [overflow-wrap:anywhere] disabled:opacity-50",
  tx = "rounded-[var(--radius)] border border-[var(--ink-panel-text)]/40 bg-[var(--ink-panel-text)]/10 px-3 py-2 text-sm leading-snug text-[var(--ink-panel-text)] [overflow-wrap:anywhere] disabled:opacity-50",
  Zo = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 p-4",
  qs = "font-poem text-sm font-bold tracking-[0.3em] text-[var(--gold)]",
  aa = "overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]",
  ga = "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-3",
  na = "px-4 [&>button:last-child]:border-b-0 [&>div:last-child]:border-b-0",
  Gf = 60;
function Va(t, e, a = -1) {
  let [n, i] = O(Gf),
    [l, s] = O(e);
  if (l !== e) s(e), i(Gf);
  return J(() => {
    if (a >= n) i(a + 1);
  }, [a, n]), {
    visibleCount: Math.min(n, t),
    hasMore: n < t,
    showMore: () => i(r => r + Gf)
  };
}
function Za({
  shown: t,
  total: e,
  unit: a,
  onClick: n
}) {
  return o("div", {
    className: "border-t border-[var(--border)] px-4 py-3 text-center",
    children: v("button", {
      type: "button",
      className: W,
      onClick: n,
      children: ["顯示更多（已顯示 ", t, " / ", e, " ", a, "）"]
    })
  });
}
var Io = t => `rounded-full border px-[0.9rem] py-[0.4rem] text-[0.92rem] leading-snug ${t ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`,
  Uf = "ml-1.5 text-xs opacity-75";
function Ks({
  label: t,
  confirmLabel: e,
  ariaLabel: a,
  className: n,
  disabled: i,
  onConfirm: l
}) {
  let [s, r] = O(!1);
  return J(() => {
    if (!s) return;
    let c = setTimeout(() => r(!1), 4000);
    return () => clearTimeout(c);
  }, [s]), o("button", {
    type: "button",
    className: n ?? W,
    "aria-label": a ?? t,
    disabled: i,
    onClick: () => {
      if (s) r(!1), l();else r(!0);
    },
    children: s ? e : t
  });
}
function js({
  id: t,
  label: e,
  value: a,
  onChange: n,
  autoComplete: i,
  fieldProps: l
}) {
  let [s, r] = O(!1);
  return v("div", {
    children: [o("label", {
      htmlFor: t,
      className: jt,
      children: e
    }), v("div", {
      className: "relative",
      children: [o("input", {
        ...l,
        id: t,
        type: s ? "text" : "password",
        className: `${yt} pr-12`,
        autoComplete: i,
        value: a,
        onChange: c => n(Gs(c.target.value))
      }), o("button", {
        type: "button",
        "aria-label": s ? `隱藏${e}` : `顯示${e}`,
        "aria-pressed": s,
        title: s ? `隱藏${e}` : `顯示${e}`,
        onClick: () => r(!s),
        className: "absolute top-1/2 right-1 flex h-9 w-11 -translate-y-1/2 items-center justify-center rounded-[calc(var(--radius)*0.75)] text-[var(--dim)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
        children: o("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          children: s ? v(kt, {
            children: [o("path", {
              d: "M9.88 9.88a3 3 0 1 0 4.24 4.24"
            }), o("path", {
              d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"
            }), o("path", {
              d: "M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"
            }), o("line", {
              x1: "2",
              x2: "22",
              y1: "2",
              y2: "22"
            })]
          }) : v(kt, {
            children: [o("path", {
              d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
            }), o("circle", {
              cx: "12",
              cy: "12",
              r: "3"
            })]
          })
        })
      })]
    })]
  });
}
function ex(t) {
  switch (t?.kind) {
    case "poet":
      return `← 回${t.name}的作品`;
    case "strokes":
      return t.strokes === null ? "← 回筆畫檢索 · 未知筆畫" : `← 回筆畫檢索 · ${t.strokes} 畫`;
    case "genres":
      return `← 回種類瀏覽 · ${t.genre}`;
    case "favorites":
      return "← 回我的最愛";
    case "home":
      return t.searching ? "← 回查詢結果" : "← 回首頁";
    default:
      return "← 回首頁";
  }
}
function eb(t) {
  switch (t?.kind) {
    case "poet":
      return t.poetBack?.kind === "favorites" ? "favorites" : "poets";
    case "strokes":
      return "strokes";
    case "genres":
      return "genres";
    case "favorites":
      return "favorites";
    default:
      return "home";
  }
}
function ax(t) {
  switch (t?.kind) {
    case "favorites":
      return "← 回我的最愛";
    case "detail":
      return `← 回《${t.title}》`;
    default:
      return "← 回詩人列表";
  }
}
function nx(t) {
  switch (t.kind) {
    case "home":
      return "#/";
    case "poets":
      return "#/poets";
    case "poet":
      return `#/poet/${encodeURIComponent(t.name)}`;
    case "strokes":
      return "#/strokes";
    case "genres":
      return "#/genres";
    case "favorites":
      return "#/favorites";
    case "about":
      return "#/about";
    case "detail":
      return `#/poem/${t.id}`;
    default:
      return null;
  }
}
function ix(t) {
  let e = t.replace(/^#\//, "").split("/");
  switch (e[0]) {
    case "poets":
      return {
        kind: "poets"
      };
    case "poet":
      {
        let a = decodeURIComponent(e.slice(1).join("/"));
        return a ? {
          kind: "poet",
          name: a,
          back: {
            kind: "poets"
          }
        } : {
          kind: "poets"
        };
      }
    case "strokes":
      return {
        kind: "strokes"
      };
    case "genres":
      return {
        kind: "genres"
      };
    case "favorites":
      return {
        kind: "favorites"
      };
    case "about":
      return {
        kind: "about"
      };
    case "poem":
      {
        let a = Number(e[1]);
        return Number.isInteger(a) && a > 0 ? {
          kind: "detail",
          id: a
        } : {
          kind: "home"
        };
      }
    default:
      return {
        kind: "home"
      };
  }
}
function ab() {
  let t = new URLSearchParams(window.location.search).get("poem");
  if (t) return {
    kind: "poemLink",
    slug: t
  };
  return ix(window.location.hash);
}
function lx(t) {
  switch (t.kind) {
    case "home":
      return "詩詞酷 Poetry Cool｜唐詩宋詞搜尋，原文與白話譯文對照";
    case "poets":
      return "詩人列表・詩詞酷";
    case "poet":
      return `${t.name}・詩詞酷`;
    case "strokes":
      return "筆畫檢索・詩詞酷";
    case "genres":
      return "種類瀏覽・詩詞酷";
    case "favorites":
      return "我的最愛・詩詞酷";
    case "about":
      return "關於本站・詩詞酷";
    default:
      return null;
  }
}
function lb() {
  return o(Xy, {
    children: o(sx, {})
  });
}
function sx() {
  let {
      poemIds: t,
      poetNames: e
    } = Hs(),
    a = t.length + e.length,
    [n, i] = O(() => gt ? ab() : {
      kind: "home"
    }),
    [l, s] = O({
      draft: "",
      filters: ""
    }),
    [r, c] = O({
      mode: "dynasty",
      selected: ""
    }),
    [d, f] = O({
      selected: void 0
    }),
    [h, m] = O({
      selected: ""
    }),
    [g, A] = O(null),
    [b, w] = O(null),
    [u, p] = O("poems"),
    [y, x] = O(P8),
    [E, S] = O(null),
    [C, k] = O(() => gt ? "" : localStorage.getItem(zf) ?? ""),
    z = T => {
      if (k(T), T) localStorage.setItem(zf, T);else localStorage.removeItem(zf);
    },
    M = ft({
      queryKey: ["site-counts"],
      queryFn: () => ta.siteCounts(),
      staleTime: Lt
    });
  J(() => {
    if (!gt) return;
    let T = () => {
      A(null), w(null), i(ab());
    };
    return window.addEventListener("hashchange", T), window.addEventListener("popstate", T), () => {
      window.removeEventListener("hashchange", T), window.removeEventListener("popstate", T);
    };
  }, []), J(() => {
    if (!gt) return;
    let T = nx(n),
      G = n.kind === "poemLink" || n.kind === "detail" && n.viaLink;
    if (T && !G) {
      let te = window.location.pathname + (T === "#/" ? "" : T);
      if (window.location.pathname + window.location.search + window.location.hash !== te) window.history.pushState(null, "", te);
    }
    let K = lx(n);
    if (K) Ef({
      title: K
    }), Sf(K);
    if (g === null && b === null) window.scrollTo(0, 0);
  }, [n]);
  let L = [{
      kind: "home",
      label: "首頁搜尋",
      shortLabel: "首頁"
    }, {
      kind: "poets",
      label: "詩人列表",
      shortLabel: "詩人"
    }, {
      kind: "strokes",
      label: "筆畫檢索",
      shortLabel: "筆畫"
    }, {
      kind: "genres",
      label: "種類瀏覽",
      shortLabel: "種類"
    }, {
      kind: "favorites",
      label: "我的最愛",
      shortLabel: "最愛"
    }, ...(gt ? [] : [{
      kind: "admin",
      label: "後台維護",
      shortLabel: "後台"
    }])],
    q = n.kind === "poet" ? n.back?.kind === "favorites" ? "favorites" : n.back?.kind === "detail" ? n.back.fromAdmin ? "admin" : eb(n.back.returnTo) : "poets" : n.kind === "detail" ? n.fromAdmin ? "admin" : eb(n.returnTo) : n.kind === "edit" ? "admin" : n.kind,
    R = () => {
      A(null), w(null);
    },
    dt = (T, G) => {
      R(), i({
        kind: "detail",
        id: T,
        returnTo: G
      });
    },
    Kt = (T, G) => {
      switch (A(T), w(null), G?.kind) {
        case "poet":
          i({
            kind: "poet",
            name: G.name,
            back: G.poetBack
          });
          break;
        case "strokes":
          f(K => ({
            ...K,
            selected: G.strokes
          })), i({
            kind: "strokes"
          });
          break;
        case "genres":
          m({
            selected: G.genre
          }), i({
            kind: "genres"
          });
          break;
        case "favorites":
          i({
            kind: "favorites"
          });
          break;
        default:
          i({
            kind: "home"
          });
      }
    },
    Pt = (T, G) => {
      if (G?.kind === "detail") R(), i({
        kind: "detail",
        id: G.id,
        returnTo: G.returnTo,
        fromAdmin: G.fromAdmin
      });else if (G?.kind === "favorites") A(null), w(T), i({
        kind: "favorites"
      });else A(null), w(T), i({
        kind: "poets"
      });
    },
    bt = (T, G, K) => {
      if (p("poems"), S(K ?? null), T && y.mode === "poets") x({
        ...y,
        selectedPoet: T,
        selectedDynasty: G ?? ""
      });
      i({
        kind: "admin"
      });
    };
  return v("div", {
    className: "min-h-screen bg-[var(--bg)] text-[var(--text)]",
    children: [o("header", {
      className: "sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 pt-safe backdrop-blur",
      children: v("nav", {
        "aria-label": "主要功能",
        className: "mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-3 py-2",
        children: [v("span", {
          className: "font-poem mr-2 hidden shrink-0 text-[1.65rem] leading-none font-black tracking-wide sm:block",
          children: ["詩詞", o("span", {
            className: "text-[var(--accent)]",
            children: "酷"
          })]
        }), L.map(T => v("button", {
          type: "button",
          onClick: () => {
            S(null), R(), i({
              kind: T.kind
            });
          },
          "aria-label": T.label,
          "aria-current": q === T.kind ? "page" : void 0,
          className: `inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap sm:px-3 ${q === T.kind ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
          children: [T.kind === "favorites" && o(Tf, {
            active: a > 0,
            tone: "current",
            className: "h-4 w-4"
          }), o("span", {
            className: "sm:hidden",
            children: T.shortLabel
          }), o("span", {
            className: "hidden sm:inline",
            children: T.label
          }), T.kind === "favorites" && a > 0 && o("span", {
            className: `rounded-full px-1.5 text-xs font-medium ${q === T.kind ? "bg-[var(--on-accent)]/25 text-[var(--on-accent)]" : "bg-[var(--accent)]/12 text-[var(--accent)]"}`,
            children: a
          })]
        }, T.kind)), o("span", {
          className: "ml-auto hidden shrink-0 pl-3 text-sm tracking-[0.35em] whitespace-nowrap text-[var(--gold)] xl:block",
          children: "POETRY COOL"
        })]
      })
    }), v("main", {
      className: "mx-auto max-w-5xl px-4 pb-16",
      children: [n.kind === "home" && o(rx, {
        adminToken: C,
        state: l,
        setState: s,
        highlightPoemId: g,
        onOpenPoem: (T, G) => dt(T, {
          kind: "home",
          searching: G
        })
      }), n.kind === "poets" && o(ox, {
        adminToken: C,
        state: r,
        setState: c,
        highlightPoetName: b,
        onOpenPoet: T => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "poets"
            }
          });
        }
      }), n.kind === "poet" && o(cx, {
        name: n.name,
        adminToken: C,
        highlightPoemId: g,
        onOpenPoem: T => dt(T, {
          kind: "poet",
          name: n.name,
          poetBack: n.back
        }),
        onBack: () => Pt(n.name, n.back),
        backLabel: ax(n.back)
      }), n.kind === "strokes" && o(ux, {
        adminToken: C,
        state: d,
        setState: f,
        highlightPoemId: g,
        onOpenPoem: (T, G) => dt(T, {
          kind: "strokes",
          strokes: G
        })
      }), n.kind === "genres" && o(dx, {
        adminToken: C,
        state: h,
        setState: m,
        highlightPoemId: g,
        onOpenPoem: (T, G) => dt(T, {
          kind: "genres",
          genre: G
        })
      }), n.kind === "favorites" && o(fx, {
        adminToken: C,
        highlightPoemId: g,
        highlightPoetName: b,
        onOpenPoem: T => dt(T, {
          kind: "favorites"
        }),
        onOpenPoet: T => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "favorites"
            }
          });
        },
        onBrowsePoems: () => {
          R(), i({
            kind: "home"
          });
        },
        onBrowsePoets: () => {
          R(), i({
            kind: "poets"
          });
        }
      }), n.kind === "poemLink" && o(mx, {
        slug: n.slug,
        onResolved: T => i({
          kind: "detail",
          id: T,
          viaLink: !0
        }),
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        }
      }), n.kind === "detail" && o(hx, {
        id: n.id,
        adminToken: C,
        onOpenPoet: (T, G) => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "detail",
              id: n.id,
              title: G,
              returnTo: n.returnTo,
              fromAdmin: n.fromAdmin
            }
          });
        },
        onEdit: T => i({
          kind: "edit",
          id: T,
          fromAdmin: n.fromAdmin,
          returnTo: n.returnTo
        }),
        onOpenPoem: T => {
          R(), i({
            kind: "detail",
            id: T,
            fromAdmin: n.fromAdmin,
            returnTo: n.returnTo
          }), window.scrollTo(0, 0);
        },
        onBack: () => Kt(n.id, n.returnTo),
        backLabel: ex(n.returnTo),
        showHomeButton: n.returnTo !== void 0 && n.returnTo.kind !== "home",
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        },
        onBackToAdmin: n.fromAdmin ? (T, G, K) => bt(T, G, K) : void 0,
        backToAdminMode: y.mode
      }), n.kind === "about" && o(px, {
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        }
      }), n.kind === "admin" && o(gx, {
        adminToken: C,
        setAdminToken: z,
        tab: u,
        setTab: p,
        poemsState: y,
        setPoemsState: x,
        highlightPoemId: E,
        onOpenPoem: T => i({
          kind: "detail",
          id: T,
          fromAdmin: !0
        }),
        onEdit: T => i({
          kind: "edit",
          id: T,
          fromAdmin: !0
        })
      }), n.kind === "edit" && o(Sx, {
        id: n.id,
        adminToken: C,
        onDone: T => i(T ? {
          kind: "detail",
          id: T,
          fromAdmin: n.fromAdmin,
          returnTo: n.returnTo
        } : {
          kind: "admin"
        }),
        onCancel: () => n.id !== null && !n.fromAdmin && n.returnTo ? i({
          kind: "detail",
          id: n.id,
          returnTo: n.returnTo
        }) : i({
          kind: "admin"
        })
      }, n.id ?? "new")]
    }), v("footer", {
      className: "mx-auto max-w-5xl px-4 pb-28 sm:pb-16",
      children: [v("div", {
        className: "flex items-start justify-center gap-10 text-center sm:gap-14",
        children: [v("a", {
          href: Cf,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
          className: "group inline-block",
          children: [o("span", {
            className: "font-poem block text-lg font-bold text-[var(--accent)] group-hover:underline group-hover:underline-offset-4",
            children: "鴻雁傳書"
          }), o("span", {
            className: "mt-0.5 block text-sm text-[var(--dim)]",
            children: "有問題或建議，寫信給站長"
          })]
        }), v("button", {
          type: "button",
          onClick: () => {
            R(), i({
              kind: "about"
            }), window.scrollTo(0, 0);
          },
          "aria-label": "關於本站：版權、譯文與隱私說明",
          className: "group inline-block",
          children: [o("span", {
            className: "font-poem block text-lg font-bold text-[var(--accent)] group-hover:underline group-hover:underline-offset-4",
            children: "關於本站"
          }), o("span", {
            className: "mt-0.5 block text-sm text-[var(--dim)]",
            children: "版權、譯文與隱私說明"
          })]
        })]
      }), M.data && v("p", {
        className: "mt-4 text-center text-sm text-[var(--dim)]",
        children: ["詩詞酷 Poetry Cool · 共收錄 ", M.data.poems, " 首詩・", M.data.poets, " 位詩人"]
      })]
    }), o(ky, {})]
  });
}
function rx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      draft: l,
      filters: s
    } = e,
    r = w => a(u => ({
      ...u,
      ...w
    })),
    c = w => r({
      draft: w
    }),
    d = w => r({
      filters: w
    }),
    f = s.trim() !== "",
    h = ft({
      queryKey: ["poems", "home", s, t],
      staleTime: Lt,
      queryFn: () => ta.listPoems({
        keyword: s,
        genre: "",
        dynasty: "",
        gender: "",
        status: "all",
        sort: f ? "stroke" : "updated",
        limit: f ? 1000 : 10,
        adminToken: t
      })
    }),
    m = w => {
      w.preventDefault(), d(l);
    },
    g = () => {
      c(""), d("");
    },
    A = Tn(n === null ? null : `poem-row-${n}`, h.data),
    b = Va(h.data?.poems.length ?? 0, s, (h.data?.poems ?? []).findIndex(w => w.id === n));
  return v("div", {
    children: [v("section", {
      className: "relative mt-6 overflow-hidden rounded-[calc(var(--radius)*1.5)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] px-5 py-6 text-[var(--ink-panel-text)] shadow-[0_10px_30px_rgba(28,43,36,0.25)] sm:px-7 lg:flex lg:min-h-[13.5rem] lg:flex-col lg:justify-center",
      children: [wf && o("img", {
        src: wf,
        alt: "",
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_46%] opacity-80"
      }), o("div", {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--ink-panel)]/88 via-[var(--ink-panel)]/62 to-[var(--ink-panel)]/28"
      }), o("div", {
        "aria-hidden": "true",
        className: "vertical-verse font-poem pointer-events-none absolute top-1/2 right-5 hidden -translate-y-1/2 text-[13px] font-bold whitespace-nowrap text-[var(--ink-panel-gold)] [letter-spacing:0.18em] [text-shadow:0_1px_10px_rgba(0,0,0,0.85),0_0_3px_rgba(0,0,0,0.6)] lg:block",
        children: "海內存知己・天涯若比鄰"
      }), v("div", {
        className: "relative lg:pr-14",
        children: [v("h1", {
          className: "font-poem text-3xl font-black [overflow-wrap:anywhere] [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]",
          children: ["唐詩宋詞，", o("span", {
            className: "text-[var(--ink-panel-accent)]",
            children: "一查便知"
          })]
        }), o("p", {
          className: "mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-panel-text)]/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]",
          children: "依詩詞名、作者、種類、朝代查詢，原文與白話譯文並排對照，生僻字附注音。"
        }), o("form", {
          onSubmit: m,
          className: "mt-5",
          children: v("div", {
            className: "flex gap-2",
            children: [o("input", {
              ...{
                name: "keyword",
                maxLength: 200
              },
              type: "search",
              "aria-label": "關鍵字搜尋",
              className: `${yt} min-w-0 flex-1`,
              placeholder: "詩詞名、作者或名句關鍵字，如：明月、蘇軾",
              value: l,
              onChange: w => c(Gs(w.target.value))
            }), o("button", {
              type: "submit",
              className: `${Gt} shrink-0 whitespace-nowrap`,
              children: "搜尋"
            }), f && o("button", {
              type: "button",
              className: `${tx} shrink-0 whitespace-nowrap`,
              onClick: g,
              children: "清除查詢"
            })]
          })
        })]
      })]
    }), !f && v("section", {
      "aria-label": "本站介紹",
      className: "mt-6 rounded-[calc(var(--radius)*1.5)] border border-[var(--border)] bg-[var(--surface)] px-5 py-5 sm:px-7",
      children: [o("h2", {
        className: "font-poem text-xl font-black",
        children: "關於詩詞酷"
      }), v("p", {
        className: "mt-2 leading-8 text-[var(--text)]/90",
        children: ["詩詞酷收錄先秦至現代的詩詞，含《唐詩三百首》與《宋詞三百首》全集，", h.data ? `共 ${h.data.total} 首` : "", "，可以依詩詞名、作者、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。 每首詩詞都把原文與白話譯文並排對照、逐行對齊，生僻字附上注音，並附作者背景說明，讀詩詞的同時也認識作者。 白話譯文標示來源：自行維護或 AI 產生，AI 譯文僅供理解詩意參考。每首詩詞都有自己的專屬連結，可以直接分享給朋友；看到喜歡的詩詞或作者，點愛心就能加入「我的最愛」，不用註冊帳號。"]
      }), o("div", {
        className: "mt-4 grid gap-3 sm:grid-cols-3",
        children: [["原文・白話對照", "左右逐行對齊，一邊讀原文、一邊對照理解。"], ["生僻字注音", "難字附注音，可一鍵顯示或隱藏。"], ["詩人背景", "朝代、性別與生平風格說明，依朝代或性別瀏覽。"]].map(([w, u]) => v("div", {
          className: "rounded-[var(--radius)] bg-[var(--surface-2)]/60 px-4 py-3",
          children: [o("h3", {
            className: "font-poem font-bold",
            children: w
          }), o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: u
          })]
        }, w))
      })]
    }), v("section", {
      className: `${aa} mt-6`,
      "aria-label": f ? "查詢結果" : "最新更新",
      children: [v("div", {
        className: ga,
        children: [o("h2", {
          className: "font-poem text-xl font-bold",
          children: f ? "查詢結果" : "最新更新"
        }), h.data && o("span", {
          className: "text-sm text-[var(--dim)]",
          children: f ? `共 ${h.data.total} 首` : `共 ${h.data.total} 首，顯示最新更新的 ${h.data.poems.length} 首`
        })]
      }), h.isPending && o(le, {}), h.error && o("div", {
        className: "px-4 py-4",
        children: o(_t, {
          message: `載入失敗：${h.error.message}`
        })
      }), h.data && h.data.poems.length === 0 && o("div", {
        className: "px-4 py-4",
        children: o(ea, {
          children: f ? "查不到符合的詩，換個關鍵字或放寬條件試試。" : gt ? "目前還沒有詩。" : "目前還沒有詩，到「後台維護」新增第一首吧。"
        })
      }), o("div", {
        className: na,
        children: h.data?.poems.slice(0, b.visibleCount).map(w => o(vl, {
          poem: w,
          onOpen: u => i(u, f),
          rowId: `poem-row-${w.id}`,
          highlighted: A && w.id === n
        }, w.id))
      }), b.hasMore && h.data && o(Za, {
        shown: b.visibleCount,
        total: h.data.poems.length,
        unit: "首",
        onClick: b.showMore
      }), !f && h.data && h.data.total > 10 && o("p", {
        className: "border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--dim)]",
        children: "可用上方搜尋，或詩人列表、筆畫檢索、種類瀏覽找其他作品。"
      })]
    })]
  });
}
function ox({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoetName: n,
  onOpenPoet: i
}) {
  let {
      mode: l,
      selected: s
    } = e,
    r = u => a(p => ({
      ...p,
      ...u
    })),
    c = u => r({
      mode: u
    }),
    d = u => r({
      selected: u
    }),
    f = ft({
      queryKey: ["poets", t],
      staleTime: Lt,
      queryFn: () => ta.listPoets({
        adminToken: t
      })
    }),
    h = Ln(() => f.data?.poets ?? [], [f.data]),
    m = Ln(() => {
      if (l === "dynasty") {
        let u = Pe.filter(y => h.some(x => x.dynasty === y)),
          p = h.some(y => !y.dynasty);
        return [...u.map(y => ({
          key: y,
          label: y,
          count: h.filter(x => x.dynasty === y).length,
          poems: h.filter(x => x.dynasty === y).reduce((x, E) => x + E.poemCount, 0)
        })), ...(p ? [{
          key: "",
          label: "未分類",
          count: h.filter(y => !y.dynasty).length,
          poems: h.filter(y => !y.dynasty).reduce((y, x) => y + x.poemCount, 0)
        }] : [])];
      }
      return ["male", "female", "unknown"].map(u => ({
        key: u,
        label: Ka(u),
        count: h.filter(p => p.gender === u).length,
        poems: h.filter(p => p.gender === u).reduce((p, y) => p + y.poemCount, 0)
      })).filter(u => u.count > 0);
    }, [l, h]),
    g = m.some(u => u.key === s) ? s : m[0]?.key ?? "",
    A = h.filter(u => l === "dynasty" ? u.dynasty === g : u.gender === g).sort((u, p) => {
      let y = u.strokes ?? 999,
        x = p.strokes ?? 999;
      return y !== x ? y - x : u.name.localeCompare(p.name, "zh-Hant");
    }),
    b = Tn(n === null ? null : `poet-row-${n}`, f.data),
    w = Va(A.length, `${l}:${g}`, A.findIndex(u => u.name === n));
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "詩人列表"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: l === "dynasty" ? "先選朝代，再看該朝代的詩人；點愛心可加入我的最愛。" : "先選性別，再看該性別的詩人；點愛心可加入我的最愛。"
    }), o("div", {
      className: "mt-4 flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "詩人分類方式",
      children: [["dynasty", "依朝代"], ["gender", "依性別"]].map(([u, p]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": l === u,
        onClick: () => {
          c(u), d("");
        },
        className: Io(l === u),
        children: p
      }, u))
    }), f.isPending && o(le, {}), f.error && o("div", {
      className: "mt-3",
      children: o(_t, {
        message: `載入失敗：${f.error.message}`
      })
    }), f.data && h.length === 0 && o("div", {
      className: "mt-4",
      children: o(ea, {
        children: "目前還沒有詩人資料。"
      })
    }), m.length > 0 && o("div", {
      className: "mt-3 flex flex-wrap gap-2",
      children: m.map(u => v("button", {
        type: "button",
        onClick: () => d(u.key),
        "aria-pressed": g === u.key,
        className: Io(g === u.key),
        children: [u.label, v("span", {
          className: Uf,
          children: [u.count, " 位・", u.poems, " 首"]
        })]
      }, u.key || "unknown"))
    }), m.length > 0 && v("div", {
      className: `${aa} mt-5`,
      children: [v("div", {
        className: ga,
        children: [v("h2", {
          className: "font-poem text-lg font-bold",
          children: [m.find(u => u.key === g)?.label ?? "", l === "dynasty" ? "詩人" : ""]
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: ["共 ", A.length, " 位 · 收錄", " ", A.reduce((u, p) => u + p.poemCount, 0), " 首"]
        })]
      }), o("div", {
        className: na,
        children: A.slice(0, w.visibleCount).map(u => o(ib, {
          poet: u,
          onOpen: i,
          rowId: `poet-row-${u.name}`,
          highlighted: b && u.name === n
        }, u.name))
      }), w.hasMore && o(Za, {
        shown: w.visibleCount,
        total: A.length,
        unit: "位",
        onClick: w.showMore
      })]
    })]
  });
}
function cx({
  name: t,
  adminToken: e,
  highlightPoemId: a,
  onOpenPoem: n,
  onBack: i,
  backLabel: l = "← 回詩人列表"
}) {
  let s = ft({
      queryKey: ["poet", t, e],
      staleTime: Lt,
      queryFn: () => ta.getPoet({
        name: t,
        adminToken: e
      })
    }),
    r = Tn(a === null ? null : `poem-row-${a}`, s.data),
    c = Va(s.data?.poems.length ?? 0, t, (s.data?.poems ?? []).findIndex(d => d.id === a));
  return v("section", {
    className: "py-6",
    children: [o("button", {
      type: "button",
      className: W,
      onClick: i,
      children: l
    }), s.isPending && o(le, {}), s.error && o("div", {
      className: "mt-4",
      children: o(_t, {
        message: s.error.message
      })
    }), s.data && v(kt, {
      children: [v("div", {
        className: "mt-5 flex items-start gap-4",
        children: [o("div", {
          "aria-hidden": "true",
          className: "font-poem flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] text-3xl font-black text-[var(--on-accent)]",
          children: s.data.poet.firstChar || t.slice(0, 1)
        }), v("div", {
          className: "min-w-0",
          children: [v("div", {
            className: "flex items-center gap-1",
            children: [o("h1", {
              className: "font-poem min-w-0 text-3xl font-black [overflow-wrap:anywhere]",
              children: s.data.poet.name
            }), o(Vo, {
              name: s.data.poet.name,
              iconClassName: "h-6 w-6"
            })]
          }), v("div", {
            className: "mt-2 flex flex-wrap gap-1.5",
            children: [o(Xt, {
              children: s.data.poet.dynasty || "朝代未分類"
            }), o(Xt, {
              children: Ka(s.data.poet.gender)
            }), v(Xt, {
              tone: "gold",
              children: ["收錄 ", s.data.poet.poemCount, " 首"]
            })]
          })]
        })]
      }), s.data.poet.note && v("div", {
        className: "mt-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: "詩人背景"
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: s.data.poet.note
        })]
      }), v("div", {
        className: `${aa} mt-6`,
        children: [v("div", {
          className: ga,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: "作品"
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", s.data.poems.length, " 首"]
          })]
        }), s.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "這位詩人目前還沒有作品。"
          })
        }) : o("div", {
          className: na,
          children: s.data.poems.slice(0, c.visibleCount).map(d => o(vl, {
            poem: d,
            onOpen: n,
            rowId: `poem-row-${d.id}`,
            highlighted: r && d.id === a
          }, d.id))
        }), c.hasMore && o(Za, {
          shown: c.visibleCount,
          total: s.data.poems.length,
          unit: "首",
          onClick: c.showMore
        })]
      })]
    })]
  });
}
function ux({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = m => a({
      selected: m
    }),
    r = ft({
      queryKey: ["strokes", t],
      staleTime: Lt,
      queryFn: () => ta.browseStrokes({
        adminToken: t
      })
    }),
    c = r.data?.groups ?? [],
    d = c.find(m => m.strokes === l) ?? c[0] ?? null,
    f = Va(d?.poems.length ?? 0, String(d?.strokes ?? ""), (d?.poems ?? []).findIndex(m => m.id === n)),
    h = Tn(n === null ? null : `poem-row-${n}`, r.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "首字筆畫檢索"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "依詩名第一個字的筆畫數找詩，例如《靜夜思》首字「靜」16 畫。"
    }), r.isPending && o(le, {}), r.error && o(_t, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ea, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && o("div", {
      className: "mt-4 flex flex-wrap gap-2",
      children: c.map(m => v("button", {
        type: "button",
        onClick: () => s(m.strokes),
        "aria-pressed": d?.strokes === m.strokes,
        className: Io(d?.strokes === m.strokes),
        children: [m.strokes === null ? "未知筆畫" : `${m.strokes} 畫`, v("span", {
          className: Uf,
          children: [m.poems.length, " 首"]
        })]
      }, m.strokes ?? "unknown"))
    }), d && v("div", {
      className: `${aa} mt-5`,
      children: [v("div", {
        className: ga,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: d.strokes === null ? "未知筆畫" : `首字 ${d.strokes} 畫`
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: ["共 ", d.poems.length, " 首"]
        })]
      }), o("div", {
        className: na,
        children: d.poems.slice(0, f.visibleCount).map(m => o(vl, {
          poem: m,
          onOpen: g => i(g, d.strokes),
          rowId: `poem-row-${m.id}`,
          highlighted: h && m.id === n
        }, m.id))
      }), f.hasMore && o(Za, {
        shown: f.visibleCount,
        total: d.poems.length,
        unit: "首",
        onClick: f.showMore
      })]
    })]
  });
}
function dx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = b => a({
      selected: b
    }),
    r = ft({
      queryKey: ["genres", t],
      staleTime: Lt,
      queryFn: () => ta.listGenres({
        adminToken: t
      })
    }),
    c = r.data?.genres ?? [],
    d = c.find(b => b.genre === l) ?? c[0] ?? null,
    f = Va(d?.poems.length ?? 0, d?.genre ?? "", (d?.poems ?? []).findIndex(b => b.id === n)),
    h = Tn(n === null ? null : `poem-row-${n}`, r.data),
    m = pf,
    g = zs.filter(b => !m.includes(b)),
    A = [{
      key: "shi",
      label: "詩",
      note: "",
      groups: c.filter(b => g.includes(b.genre))
    }, {
      key: "ci",
      label: "詞",
      note: "依字數分小令（58 字以內）、中調（59–90 字）、長調（91 字以上）",
      groups: c.filter(b => m.includes(b.genre))
    }, {
      key: "other",
      label: "其他",
      note: "",
      groups: c.filter(b => !g.includes(b.genre) && !m.includes(b.genre))
    }].filter(b => b.groups.length > 0);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "種類瀏覽"
    }), o("p", {
      className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
      children: "詩與詞分區陳列，先選種類，再看該種類的作品。詞牌名保留在詞題中，搜尋詞牌名也找得到。"
    }), r.isPending && o(le, {}), r.error && o(_t, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ea, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && v(kt, {
      children: [o("div", {
        className: "mt-5 space-y-5",
        children: A.map(b => v("div", {
          children: [v("div", {
            className: "flex items-center gap-3",
            children: [o("h2", {
              className: "font-poem text-lg font-black",
              children: b.label
            }), v("span", {
              className: "text-sm whitespace-nowrap text-[var(--dim)]",
              children: [b.groups.length, " 種 · 共", " ", b.groups.reduce((w, u) => w + u.poems.length, 0), " ", "首"]
            }), o("div", {
              "aria-hidden": "true",
              className: "min-w-8 flex-1 border-t border-[var(--border)]"
            })]
          }), b.note && o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: b.note
          }), o("div", {
            className: "mt-2.5 flex flex-wrap gap-2",
            role: "group",
            "aria-label": `${b.label}的種類`,
            children: b.groups.map(w => v("button", {
              type: "button",
              onClick: () => s(w.genre),
              "aria-pressed": d?.genre === w.genre,
              className: Io(d?.genre === w.genre),
              children: [w.genre, v("span", {
                className: Uf,
                children: [w.poems.length, " 首"]
              })]
            }, w.genre))
          })]
        }, b.key))
      }), d && v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [o("h3", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: d.genre
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", d.poems.length, " 首"]
          })]
        }), o("div", {
          className: na,
          children: d.poems.slice(0, f.visibleCount).map(b => o(vl, {
            poem: b,
            onOpen: w => i(w, d.genre),
            rowId: `poem-row-${b.id}`,
            highlighted: h && b.id === n
          }, b.id))
        }), f.hasMore && o(Za, {
          shown: f.visibleCount,
          total: d.poems.length,
          unit: "首",
          onClick: f.showMore
        })]
      })]
    })]
  });
}
function fx({
  adminToken: t,
  highlightPoemId: e,
  highlightPoetName: a,
  onOpenPoem: n,
  onOpenPoet: i,
  onBrowsePoems: l,
  onBrowsePoets: s
}) {
  let {
      poemIds: r,
      poetNames: c,
      removePoem: d,
      removePoet: f,
      pruneMissing: h
    } = Hs(),
    m = r.length > 0 || c.length > 0,
    g = ft({
      queryKey: ["favorites", r, c, t],
      staleTime: Lt,
      queryFn: () => ta.getFavorites({
        poemIds: r,
        poetNames: c,
        adminToken: t
      }),
      enabled: m,
      placeholderData: tc
    }),
    A = new Map((g.data?.poems ?? []).map(C => [C.id, C])),
    b = r.map(C => A.get(C)).filter(C => C !== void 0),
    w = new Map((g.data?.poets ?? []).map(C => [C.name, C])),
    u = c.map(C => w.get(C)).filter(C => C !== void 0),
    p = g.data && !g.isFetching ? r.length - b.length + (c.length - u.length) : 0,
    y = Tn(e === null ? null : `poem-row-${e}`, g.data),
    x = Tn(a === null ? null : `poet-row-${a}`, g.data),
    E = Va(b.length, "favorite-poems", b.findIndex(C => C.id === e)),
    S = Va(u.length, "favorite-poets", u.findIndex(C => C.name === a));
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "我的最愛"
    }), o("p", {
      className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
      children: "不用帳號，收藏保存在這台裝置的瀏覽器裡；換裝置或清除瀏覽器資料時不會保留。點詩詞或詩人可直接開啟，點愛心或「移除」可取消收藏。"
    }), !m && v("div", {
      className: "mt-5",
      children: [o(ea, {
        children: "還沒有收藏。在首頁搜尋、詩人列表、筆畫檢索或種類瀏覽時，點詩詞或詩人旁的愛心，就會加入我的最愛。"
      }), v("div", {
        className: "mt-4 flex flex-wrap justify-center gap-2",
        children: [o("button", {
          type: "button",
          className: W,
          onClick: l,
          children: "去找詩"
        }), o("button", {
          type: "button",
          className: W,
          onClick: s,
          children: "看詩人列表"
        })]
      })]
    }), m && g.isPending && o(le, {}), m && g.error && v("div", {
      className: "mt-4",
      children: [o(_t, {
        message: `載入失敗：${g.error.message}`
      }), o("button", {
        type: "button",
        className: `${W} mt-2`,
        onClick: () => g.refetch(),
        children: "再試一次"
      })]
    }), p > 0 && v("div", {
      className: "mt-4 flex flex-wrap items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-3",
      children: [v("p", {
        className: "min-w-0 flex-1 text-sm text-[var(--dim)]",
        children: ["有 ", p, " 項最愛目前無法顯示（可能已被刪除，或是尚未發布的草稿）。"]
      }), o("button", {
        type: "button",
        className: W,
        onClick: () => h(new Set(b.map(C => C.id)), new Set(u.map(C => C.name))),
        children: "清除這些項目"
      })]
    }), m && g.data && v(kt, {
      children: [v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: "最愛詩詞"
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", b.length, " 首，依收藏時間排序，最新收藏在前"]
          })]
        }), b.length === 0 ? o("p", {
          className: "px-4 py-4 text-sm text-[var(--dim)]",
          children: "還沒有最愛詩詞，瀏覽時點詩詞旁的愛心就能收藏。"
        }) : o("div", {
          className: na,
          children: b.slice(0, E.visibleCount).map(C => o(vl, {
            poem: C,
            onOpen: n,
            rowId: `poem-row-${C.id}`,
            highlighted: y && C.id === e,
            trailing: o("button", {
              type: "button",
              className: `${W} text-[var(--accent)]`,
              "aria-label": `移除最愛《${C.title}》`,
              onClick: () => d(C.id),
              children: "移除"
            })
          }, C.id))
        }), E.hasMore && o(Za, {
          shown: E.visibleCount,
          total: b.length,
          unit: "首",
          onClick: E.showMore
        })]
      }), v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: "最愛詩人"
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", u.length, " 位，依收藏時間排序，最新收藏在前"]
          })]
        }), u.length === 0 ? o("p", {
          className: "px-4 py-4 text-sm text-[var(--dim)]",
          children: "還沒有最愛詩人，瀏覽時點詩人旁的愛心就能收藏。"
        }) : o("div", {
          className: na,
          children: u.slice(0, S.visibleCount).map(C => o(ib, {
            poet: C,
            onOpen: i,
            rowId: `poet-row-${C.name}`,
            highlighted: x && C.name === a,
            trailing: o("button", {
              type: "button",
              className: `${W} text-[var(--accent)]`,
              "aria-label": `移除最愛詩人 ${C.name}`,
              onClick: () => f(C.name),
              children: "移除"
            })
          }, C.name))
        }), S.hasMore && o(Za, {
          shown: S.visibleCount,
          total: u.length,
          unit: "位",
          onClick: S.showMore
        })]
      })]
    })]
  });
}
function mx({
  slug: t,
  onResolved: e,
  onBackHome: a
}) {
  let n = ft({
      queryKey: ["poem-link", t],
      staleTime: Lt,
      queryFn: () => ta.findPoemBySlug(t)
    }),
    i = n.data?.id;
  return J(() => {
    if (i !== void 0) e(i);
  }, [i]), v("section", {
    className: "py-10 text-center",
    children: [n.isPending && o(le, {}), n.error && o("div", {
      className: "mx-auto max-w-xl",
      children: o(_t, {
        message: `載入失敗：${n.error.message}`
      })
    }), n.data === null && v(kt, {
      children: [o("h1", {
        className: "font-poem text-2xl font-black",
        children: "找不到這首詩"
      }), o("p", {
        className: "mt-2 text-sm leading-relaxed text-[var(--dim)]",
        children: "連結裡的詩名或詩人可能打錯了，或這首詩已下架。 可以回首頁用搜尋、詩人列表或筆畫檢索找找看。"
      }), o("button", {
        type: "button",
        className: `${Gt} mt-5`,
        onClick: a,
        children: "← 回首頁"
      })]
    })]
  });
}
function px({
  onBackHome: t
}) {
  return v("section", {
    className: "mx-auto max-w-3xl pt-6",
    children: [o("button", {
      type: "button",
      onClick: t,
      className: "rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm",
      children: "← 回首頁"
    }), o("h1", {
      className: "font-poem mt-5 text-3xl font-black",
      children: "關於本站"
    }), o("p", {
      className: "mt-2 text-sm text-[var(--dim)]",
      children: "詩詞酷 Poetry Cool · 最後更新：2026 年 12 月 31 日"
    }), v("div", {
      className: "mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-5 py-6 sm:px-7",
      children: [o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "本站介紹"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "詩詞酷是一個詩詞搜尋網站，收錄先秦至現代的詩詞，含《唐詩三百首》與《宋詞三百首》全集：可以依詩詞名、作者、種類或原文片段搜尋， 也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。 每首詩詞都把原文與白話譯文並排對照、逐行對齊， 生僻字附上注音，並附詩人背景說明，方便讀者一邊讀原文、一邊對照理解。 每首詩詞都有自己的專屬連結，可以直接分享給朋友；看到喜歡的詩詞或作者， 點愛心就能加入「我的最愛」，不用註冊帳號。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "原文與版權"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本站收錄以年代久遠的古典詩詞為主，這些原文早已屬於公共領域，任何人都可以自由閱讀與引用。 詩人背景、詩詞備註等說明文字為本站整理撰寫，僅供閱讀參考；歡迎分享本站連結， 若引用本站整理的內容，請註明出處。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "若本站收錄的近現代作品或任何內容有版權疑慮，或原文有錯字、版本差異， 請透過下方「鴻雁傳書」告知站長，查證後會儘速更正或移除。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "白話譯文來源與免責"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "每首詩詞的白話譯文都標示來源：「自行維護」是站長自行撰寫或修訂的譯文； 「AI 產生」是由人工智慧產生的譯文，僅供理解詩意參考，可能有誤譯、漏譯或不夠精確之處。 正式引用或研究時，請以原文為準，並查閱權威注本。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "發現譯文怪怪的、注音標錯，或想推薦一首好詩詞，都歡迎透過「鴻雁傳書」寫信告訴站長。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "隱私權政策"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本站不需註冊帳號，也不會主動蒐集讀者的姓名、電子郵件等個人資料。 「我的最愛」與音樂音量等個人偏好只儲存在讀者自己的瀏覽器裡，不會上傳到本站； 換裝置或清除瀏覽器資料後，這些紀錄不會保留。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本站使用 Google Analytics 訪客統計，瞭解造訪人數、熱門詩詞與停留情形， 作為改善網站的參考。Google Analytics 會透過 Cookie 蒐集匿名的使用資料 （例如瀏覽的頁面、裝置類型與大致地區），不用於識別讀者個人身分。 讀者可以在瀏覽器設定中封鎖或刪除 Cookie，或安裝 Google Analytics 退出外掛程式， 拒絕這類統計蒐集。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本站刊登 Google AdSense 廣告，Google 及其合作夥伴可能會使用 Cookie， 依讀者造訪本站與其他網站的紀錄投放廣告。讀者可以到 Google 廣告設定中 管理或關閉個人化廣告。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "「鴻雁傳書」聯絡表單由 Google 表單提供，讀者填寫的內容僅用於回覆問題與改善網站； 稱呼與聯絡方式都可以留空，想收到回覆再填寫即可。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本頁內容可能隨網站功能調整而更新，更新日期標示於頁首。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "聯絡方式"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "有問題或建議、發現錯字或譯文問題、版權疑慮，或想推薦詩作， 都可以透過「鴻雁傳書」寫信給站長。"
      }), o("a", {
        href: Cf,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
        className: "mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--on-accent)]",
        children: "鴻雁傳書 · 寫信給站長"
      })]
    })]
  });
}
function hx({
  id: t,
  adminToken: e,
  onOpenPoet: a,
  onEdit: n,
  onOpenPoem: i,
  onBack: l,
  backLabel: s = "← 回首頁",
  showHomeButton: r = !1,
  onBackHome: c,
  onBackToAdmin: d,
  backToAdminMode: f
}) {
  let h = ge(),
    [m, g] = O(20),
    [A, b] = O(!0),
    [w, u] = O(null),
    [p, y] = O(""),
    x = Nt(null);
  J(() => {
    u(null), y("");
  }, [t]);
  let E = ft({
      queryKey: ["poem", t, e],
      staleTime: Lt,
      queryFn: () => ta.getPoem({
        id: t,
        adminToken: e
      })
    }),
    S = E.data?.poem,
    C = Qt({
      mutationFn: G => H.generateTranslation({
        id: t,
        force: G,
        adminToken: e
      }),
      onSuccess: () => {
        y(""), h.invalidateQueries({
          queryKey: ["poem", t]
        }), h.invalidateQueries({
          queryKey: ["poems"]
        });
      },
      onError: G => y(`AI 譯文產生失敗：${G.message}`)
    }),
    k = !gt && S !== void 0 && S.translation.trim() === "" && S.aiTranslation.trim() === "" && S.original.trim() !== "";
  J(() => {
    if (k && x.current !== t) x.current = t, C.mutate(!1);
  }, [k, t]);
  let M = ft({
      queryKey: ["poet", S?.poet ?? "", e],
      staleTime: Lt,
      queryFn: () => ta.getPoet({
        name: S?.poet ?? "",
        adminToken: e
      }),
      enabled: S !== void 0
    }).data?.poems ?? [],
    L = M.findIndex(G => G.id === t),
    q = L > 0 ? M[L - 1] : void 0,
    R = L >= 0 && L < M.length - 1 ? M[L + 1] : void 0;
  J(() => {
    if (!gt || !S) return;
    let G = ut(S.title).trim(),
      K = fl(S.title, S.poet),
      te = window.location.pathname + K;
    if (window.location.pathname + window.location.search + window.location.hash !== te) window.history.replaceState(null, "", te);
    let ae = `${G}・${S.poet}｜詩詞酷`,
      Ct = ut(S.original).split(`
`).map(_ => _.trim()).filter(Boolean).slice(0, 2).join("").slice(0, 80),
      _e = [S.dynasty, S.genre].filter(Boolean).join("・");
    Ef({
      title: ae,
      description: `${G}（${S.poet}${_e ? `，${_e}` : ""}）：${Ct} 原文與白話譯文並排對照，生僻字附注音，附詩人背景說明。`,
      canonicalPath: K
    }), Sf(ae);
  }, [S]);
  let dt = (S?.original ?? "").split(`
`),
    Kt = S ? S.translation.trim() ? S.translation : S.aiTranslation : "",
    Pt = S?.translation.trim() ? "manual" : S?.aiTranslation.trim() ? "ai" : null,
    bt = Kt.split(`
`),
    T = `${Math.round(m * (A ? 2.15 : 1.9))}px`;
  return v("section", {
    className: "py-6",
    children: [v("div", {
      className: "flex flex-wrap items-center gap-2",
      children: [d ? o("button", {
        type: "button",
        className: Gt,
        onClick: () => d(S?.poet, S?.dynasty, t),
        children: f === "poets" && S ? `← 回詩詞維護 · ${S.poet}的作品` : "← 回詩詞維護"
      }) : o("button", {
        type: "button",
        className: Gt,
        onClick: l,
        children: s
      }), r && c && o("button", {
        type: "button",
        className: W,
        onClick: c,
        children: "← 回首頁"
      }), E.data?.isAdmin && o("button", {
        type: "button",
        className: W,
        onClick: () => n(t),
        children: "編輯這首"
      })]
    }), E.isPending && o(le, {}), E.error && o("div", {
      className: "mt-4",
      children: o(_t, {
        message: E.error.message
      })
    }), S && v(kt, {
      children: [v("div", {
        className: "mt-6 text-center",
        children: [v("div", {
          className: "flex items-center justify-center gap-1",
          children: [o("h1", {
            className: "font-poem min-w-0 text-4xl leading-snug font-black [overflow-wrap:anywhere]",
            children: o(Rf, {
              text: S.title,
              showRuby: A
            })
          }), o(Mf, {
            poemId: S.id,
            title: ut(S.title),
            iconClassName: "h-7 w-7"
          })]
        }), v("div", {
          className: "mt-1 flex items-center justify-center gap-0.5",
          children: [v("button", {
            type: "button",
            onClick: () => a(S.poet, ut(S.title)),
            className: "font-poem text-lg text-[var(--dim)] underline decoration-[var(--gold)] underline-offset-4",
            "aria-label": `查看詩人 ${S.poet}`,
            children: [S.dynasty ? `${S.dynasty} · ` : "", S.poet]
          }), o(Vo, {
            name: S.poet
          })]
        }), v("div", {
          className: "mt-3 flex flex-wrap justify-center gap-1.5",
          children: [S.genre && o(Xt, {
            children: S.genre
          }), o(Xt, {
            children: Ka(S.gender)
          }), S.status === "draft" && o(Xt, {
            tone: "accent",
            children: "草稿"
          }), v(Xt, {
            children: ["更新於 ", Jy(S.updatedAt)]
          })]
        })]
      }), v("div", {
        className: "mt-6 flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3",
        children: [o("span", {
          className: "text-sm text-[var(--dim)]",
          children: "字體大小"
        }), o("button", {
          type: "button",
          className: W,
          "aria-label": "縮小字體",
          onClick: () => g(Math.max(16, m - 2)),
          children: "A−"
        }), o("button", {
          type: "button",
          className: W,
          "aria-label": "放大字體",
          onClick: () => g(Math.min(32, m + 2)),
          children: "A＋"
        }), o("button", {
          type: "button",
          className: W,
          "aria-pressed": A,
          onClick: () => b(!A),
          children: A ? "隱藏注音" : "顯示注音"
        }), E.data?.isAdmin && Pt === "ai" && o("button", {
          type: "button",
          className: W,
          disabled: C.isPending,
          onClick: () => C.mutate(!0),
          children: C.isPending ? "重新產生中…" : "重新產生 AI 譯文"
        })]
      }), v("div", {
        className: "mt-4 grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "on-ink-panel rounded-[var(--radius)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] p-4 text-[var(--ink-panel-text)] sm:p-5",
          children: [o("h2", {
            className: "font-poem flex min-h-7 items-center text-sm font-bold tracking-[0.4em] text-[var(--gold)]",
            children: "原文"
          }), v("div", {
            className: "font-poem mt-3",
            style: {
              fontSize: m,
              lineHeight: T
            },
            children: [dt.map((G, K) => G.trim() === "" ? o("div", {
              className: "h-4"
            }, K) : o("button", {
              type: "button",
              onClick: () => u(w === K ? null : K),
              "aria-label": `原文第 ${K + 1} 行：${ut(G)}`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${w === K ? "bg-[var(--accent)]/25 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: o(Rf, {
                text: G,
                showRuby: A
              })
            }, K)), S.original.trim() === "" && o("p", {
              className: "text-base opacity-70",
              children: "（尚無原文）"
            })]
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5",
          children: [v("h2", {
            className: "font-poem flex min-h-7 flex-wrap items-center gap-2 text-sm font-bold tracking-[0.4em] text-[var(--gold)]",
            children: ["白話譯文", Pt === "manual" && o(Xt, {
              tone: "gold",
              children: "自行維護"
            }), Pt === "ai" && o(Xt, {
              tone: "accent",
              children: "AI 產生"
            })]
          }), C.isPending && !Kt && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "這首尚無自備譯文，正在請 AI 即時產生白話譯文…"
          }), p && v("div", {
            className: "mt-4",
            children: [o(_t, {
              message: p
            }), o("button", {
              type: "button",
              className: `${W} mt-2`,
              onClick: () => C.mutate(!1),
              children: "再試一次"
            })]
          }), Kt && o("div", {
            className: "mt-3",
            style: {
              fontSize: Math.max(16, m - 2),
              lineHeight: T
            },
            children: bt.map((G, K) => G.trim() === "" ? o("div", {
              className: "h-4"
            }, K) : o("button", {
              type: "button",
              onClick: () => u(w === K ? null : K),
              "aria-label": `譯文第 ${K + 1} 行`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${w === K ? "bg-[var(--accent)]/15 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: G
            }, K))
          }), Pt === "ai" && S.aiGeneratedAt && v("p", {
            className: "mt-3 text-xs text-[var(--dim)]",
            children: ["AI 譯文產生於 ", Jy(S.aiGeneratedAt), "，僅供參考；後台可改為自行維護的譯文。"]
          }), !Kt && !C.isPending && !p && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "尚無譯文。"
          })]
        })]
      }), S.note && v("div", {
        className: "mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: "備註"
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: S.note
        })]
      }), S.poetNote && v("div", {
        className: "mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [v("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: ["詩人背景 · ", S.poet]
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: S.poetNote
        })]
      }), v("div", {
        className: "mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--border)] pt-6",
        children: [q && v("button", {
          type: "button",
          className: W,
          onClick: () => i(q.id),
          "aria-label": `上一首《${q.title}》`,
          children: ["← 上一首《", q.title, "》"]
        }), d ? o("button", {
          type: "button",
          className: Gt,
          onClick: () => d(S.poet, S.dynasty, t),
          children: f === "poets" ? `← 回詩詞維護 · ${S.poet}的作品` : "← 回詩詞維護"
        }) : o("button", {
          type: "button",
          className: Gt,
          onClick: l,
          children: s
        }), r && c && o("button", {
          type: "button",
          className: W,
          onClick: c,
          children: "← 回首頁"
        }), R && v("button", {
          type: "button",
          className: W,
          onClick: () => i(R.id),
          "aria-label": `下一首《${R.title}》`,
          children: ["下一首《", R.title, "》→"]
        })]
      })]
    })]
  });
}
function gx({
  adminToken: t,
  setAdminToken: e,
  tab: a,
  setTab: n,
  poemsState: i,
  setPoemsState: l,
  highlightPoemId: s,
  onOpenPoem: r,
  onEdit: c
}) {
  let d = ge(),
    f = ft({
      queryKey: ["adminStatus", t],
      staleTime: Lt,
      queryFn: () => H.adminStatus({
        adminToken: t
      })
    });
  if (f.isPending) return o(le, {});
  if (f.error) return o("div", {
    className: "py-6",
    children: o(_t, {
      message: `後台狀態載入失敗：${f.error.message}`
    })
  });
  let {
    configured: h,
    loggedInAs: m,
    isOwner: g
  } = f.data;
  if (!m) return o(vx, {
    configured: h,
    isOwner: g,
    onLoggedIn: A => {
      e(A), d.invalidateQueries();
    }
  });
  return v("section", {
    className: "py-6",
    children: [v("div", {
      className: "flex flex-wrap items-center gap-3",
      children: [o("h1", {
        className: "font-poem text-2xl font-black",
        children: "後台維護"
      }), v("span", {
        className: "text-sm text-[var(--dim)]",
        children: ["登入帳號：", m]
      }), o("button", {
        type: "button",
        className: `${Gt} ml-auto`,
        onClick: () => c(null),
        children: "＋ 新增詩詞"
      })]
    }), o("div", {
      className: "mt-4 grid grid-cols-5 gap-1 sm:gap-2",
      role: "tablist",
      "aria-label": "後台功能",
      children: [["dashboard", "儀表板"], ["poems", "詩詞維護"], ["poets", "詩人維護"], ["site", "網站維護"], ["account", "帳號設定"]].map(([A, b]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": a === A,
        onClick: () => n(A),
        className: `rounded-full px-0.5 py-1.5 text-xs whitespace-nowrap sm:px-4 sm:text-sm ${a === A ? "border border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--dim)]"}`,
        children: b
      }, A))
    }), a === "dashboard" && o(Yy, {
      adminToken: t,
      onOpenPoem: r
    }), a === "poems" && o(yx, {
      adminToken: t,
      state: i,
      setState: l,
      highlightPoemId: s,
      onOpenPoem: r,
      onEdit: c
    }), a === "poets" && o(bx, {
      adminToken: t
    }), a === "site" && v("div", {
      className: "mt-4 space-y-4",
      children: [o(xx, {
        adminToken: t
      }), o(Qy, {
        adminToken: t
      })]
    }), a === "account" && o(wx, {
      adminToken: t,
      setAdminToken: e,
      isOwner: g
    })]
  });
}
function vx({
  configured: t,
  isOwner: e,
  onLoggedIn: a
}) {
  let [n, i] = O(""),
    [l, s] = O(""),
    [r, c] = O(""),
    [d, f] = O(""),
    [h, m] = O(""),
    g = Qt({
      mutationFn: () => H.setupAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    A = Qt({
      mutationFn: () => H.loginAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    b = Qt({
      mutationFn: () => H.resetAdmin({}),
      onSuccess: () => {
        m("後台帳密已重置，請重新設定帳號密碼。"), f("");
      },
      onError: u => f(u.message)
    });
  return v("section", {
    className: "mx-auto max-w-md py-10",
    children: [o("h1", {
      className: "font-poem text-center text-2xl font-black",
      children: t ? "後台登入" : "設定後台帳密"
    }), o("p", {
      className: "mt-2 text-center text-sm text-[var(--dim)]",
      children: t ? "輸入帳號密碼進入維護後台。" : e ? "第一次使用後台，請設定管理員帳號與密碼（至少 8 個字元）。" : "後台帳密尚未設定，請由網站擁有者先行設定。"
    }), h && o("p", {
      role: "status",
      className: "mt-3 text-center text-sm text-[var(--gold)]",
      children: h
    }), (t || e) && v("form", {
      onSubmit: u => {
        if (u.preventDefault(), f(""), !n.trim()) return f("請輸入帳號");
        if (!l) return f("請輸入密碼");
        if (!t) {
          if (l.length < 8) return f("密碼至少需要 8 個字元");
          if (l !== r) return f("兩次輸入的密碼不一致");
          g.mutate();
        } else A.mutate();
      },
      className: "mt-5 space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      children: [v("div", {
        children: [o("label", {
          htmlFor: "admin-username",
          className: jt,
          children: "帳號"
        }), o("input", {
          id: "admin-username",
          ...{
            name: "username",
            minLength: 1,
            required: !0,
            maxLength: 50
          },
          className: yt,
          autoComplete: "username",
          value: n,
          onChange: u => i(hy(u.target.value))
        })]
      }), o(js, {
        id: "admin-password",
        label: "密碼",
        fieldProps: {
          name: "password",
          minLength: 1,
          required: !0,
          maxLength: 128
        },
        autoComplete: t ? "current-password" : "new-password",
        value: l,
        onChange: s
      }), !t && o(js, {
        id: "admin-confirm",
        label: "再次輸入密碼",
        fieldProps: {
          name: "password",
          minLength: 8,
          required: !0,
          maxLength: 128
        },
        autoComplete: "new-password",
        value: r,
        onChange: c
      }), o("p", {
        className: "text-xs leading-relaxed text-[var(--dim)]",
        children: "帳號最多 50 字、密碼最多 128 字；不可使用空白（帳號）、單雙引號、分號、反斜線或角括號等特殊字元，輸入時會自動移除。按密碼欄右邊的眼睛可顯示明碼確認。連續登入失敗 5 次會暫時鎖定 15 分鐘，時間到自動解除，不會永久鎖定帳號。"
      }), d && o(_t, {
        message: d
      }), o("button", {
        type: "submit",
        className: `${Gt} w-full`,
        disabled: g.isPending || A.isPending,
        children: t ? "登入後台" : "設定並登入"
      })]
    }), t && e && o("div", {
      className: "mt-6 text-center",
      children: o(Ks, {
        label: "忘記密碼？由擁有者重置後台帳密",
        confirmLabel: "確定重置？舊帳密與所有登入都會失效，再按一次確認",
        className: "text-sm text-[var(--dim)] underline underline-offset-4",
        disabled: b.isPending,
        onConfirm: () => b.mutate()
      })
    })]
  });
}
function yx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i,
  onEdit: l
}) {
  let s = ge(),
    {
      mode: r,
      keywordDraft: c,
      keyword: d,
      statusFilter: f,
      translationSourceFilter: h,
      searched: m,
      selectedDynasty: g,
      selectedPoet: A,
      selectedStrokes: b
    } = e,
    w = _ => a(Q => ({
      ...Q,
      ..._
    })),
    u = _ => w({
      mode: _
    }),
    p = _ => w({
      keywordDraft: _
    }),
    y = _ => w({
      keyword: _
    }),
    x = _ => w({
      statusFilter: _
    }),
    E = _ => w({
      translationSourceFilter: _
    }),
    S = _ => w({
      searched: _
    }),
    C = _ => w({
      selectedDynasty: _
    }),
    k = _ => w({
      selectedPoet: _
    }),
    z = _ => w({
      selectedStrokes: _
    }),
    [M, L] = O(""),
    q = ft({
      queryKey: ["adminPoems", d, f, h, t],
      staleTime: Lt,
      queryFn: () => H.listPoems({
        keyword: d,
        genre: "",
        dynasty: "",
        gender: "",
        status: f,
        translationSource: h,
        sort: "stroke",
        limit: 1000,
        adminToken: t
      }),
      enabled: r === "search" && m
    }),
    R = ft({
      queryKey: ["poets", t],
      staleTime: Lt,
      queryFn: () => H.listPoets({
        adminToken: t
      }),
      enabled: r === "poets"
    }),
    dt = ft({
      queryKey: ["poet", A, t],
      staleTime: Lt,
      queryFn: () => H.getPoet({
        name: A,
        adminToken: t
      }),
      enabled: r === "poets" && A !== ""
    }),
    Kt = ft({
      queryKey: ["strokes", t],
      staleTime: Lt,
      queryFn: () => H.browseStrokes({
        adminToken: t
      }),
      enabled: r === "strokes"
    }),
    Pt = Qt({
      mutationFn: _ => H.deletePoem({
        id: _,
        adminToken: t
      }),
      onSuccess: () => {
        L("已刪除。"), s.invalidateQueries();
      },
      onError: _ => L(`刪除失敗：${_.message}`)
    }),
    bt = Tn(n === null ? null : `admin-poem-${n}`, [q.data, dt.data, Kt.data]),
    T = _ => h === "all" || (h === "manual" ? _.hasTranslation : h === "ai" ? !_.hasTranslation && _.hasAiTranslation : !_.hasTranslation && !_.hasAiTranslation),
    G = h === "manual" ? "自行維護" : h === "ai" ? "AI 譯文" : h === "none" ? "尚無譯文" : "",
    K = r === "search" ? q.data?.poems ?? [] : r === "poets" ? (dt.data?.poems ?? []).filter(T) : ((Kt.data?.groups ?? []).find(_ => _.strokes === b) ?? Kt.data?.groups[0])?.poems.filter(T) ?? [],
    te = Va(K.length, `${r}:${d}:${f}:${h}:${A}:${b}`, K.findIndex(_ => _.id === n)),
    ee = _ => v(kt, {
      children: [_.slice(0, te.visibleCount).map(Q => o(vl, {
        poem: Q,
        onOpen: i,
        showFavorite: !1,
        rowId: `admin-poem-${Q.id}`,
        highlighted: bt && Q.id === n,
        trailing: v("div", {
          className: "flex shrink-0 flex-wrap gap-1 min-[520px]:flex-col min-[520px]:justify-center",
          children: [o("button", {
            type: "button",
            className: W,
            "aria-label": `編輯《${Q.title}》`,
            onClick: () => l(Q.id),
            children: "編輯"
          }), o(Ks, {
            label: "刪除",
            confirmLabel: "確定刪除？",
            ariaLabel: `刪除《${Q.title}》`,
            className: `${W} text-[var(--accent)]`,
            disabled: Pt.isPending,
            onConfirm: () => Pt.mutate(Q.id)
          })]
        })
      }, Q.id)), te.hasMore && o(Za, {
        shown: te.visibleCount,
        total: _.length,
        unit: "首",
        onClick: te.showMore
      })]
    }),
    ae = (Kt.data?.groups ?? []).map(_ => ({
      ..._,
      poems: _.poems.filter(T)
    })),
    Ct = ae.find(_ => _.strokes === b) ?? ae[0] ?? null,
    _e = (dt.data?.poems ?? []).filter(T);
  return v("div", {
    className: "mt-4",
    children: [o("div", {
      className: "flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "後台找詩詞方式",
      children: [["search", "關鍵字搜尋"], ["poets", "詩人列表"], ["strokes", "筆畫檢索"]].map(([_, Q]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": r === _,
        onClick: () => u(_),
        className: `rounded-full px-3 py-1.5 text-sm ${r === _ ? "bg-[var(--surface-2)] font-medium text-[var(--text)]" : "text-[var(--dim)]"}`,
        children: Q
      }, _))
    }), v("div", {
      className: "mt-3 flex flex-wrap items-center gap-2",
      children: [o("span", {
        className: "text-sm font-medium text-[var(--text)]",
        children: "白話譯文"
      }), v("select", {
        "aria-label": "白話譯文來源篩選",
        className: `${yt} min-w-0 flex-1 basis-40 sm:w-auto sm:flex-none`,
        value: h,
        onChange: _ => E(_.target.value),
        children: [o("option", {
          value: "all",
          children: "全部譯文來源"
        }), o("option", {
          value: "manual",
          children: "自行維護"
        }), o("option", {
          value: "ai",
          children: "AI 譯文"
        }), o("option", {
          value: "none",
          children: "尚無譯文"
        })]
      }), h !== "all" && v("span", {
        className: "text-sm text-[var(--dim)]",
        children: ["只顯示", h === "manual" ? "自行維護譯文" : G, "的詩詞，三種找法都適用"]
      })]
    }), M && o("p", {
      role: "status",
      className: "mt-2 text-sm text-[var(--gold)]",
      children: M
    }), r === "search" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Zo,
        children: [o("p", {
          className: qs,
          children: "搜尋條件"
        }), v("form", {
          className: "mt-3 flex flex-wrap gap-2",
          onSubmit: _ => {
            _.preventDefault(), y(c), S(!0);
          },
          children: [o("input", {
            ...{
              name: "keyword",
              maxLength: 200
            },
            "aria-label": "後台搜尋關鍵字",
            className: `${yt} min-w-0 flex-1 basis-48`,
            placeholder: "搜尋詩名、詩人、種類或內文",
            value: c,
            onChange: _ => p(Gs(_.target.value))
          }), v("select", {
            "aria-label": "狀態篩選",
            className: `${yt} min-w-0 flex-1 basis-32 sm:w-auto sm:flex-none`,
            value: f,
            onChange: _ => x(_.target.value),
            children: [o("option", {
              value: "all",
              children: "全部狀態"
            }), o("option", {
              value: "published",
              children: "已發布"
            }), o("option", {
              value: "draft",
              children: "草稿"
            })]
          }), o("button", {
            type: "submit",
            className: Gt,
            children: "搜尋"
          }), o("button", {
            type: "button",
            className: W,
            onClick: () => {
              p(""), y(""), S(!0);
            },
            children: "顯示全部"
          })]
        })]
      }), !m && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "後台一開始不載入全部詩詞，請先搜尋，或用詩人列表／筆畫檢索找詩詞再編輯。"
      }), m && q.isPending && o(le, {}), q.error && o(_t, {
        message: q.error.message
      }), q.data && v("div", {
        className: `${aa} mt-5`,
        children: [v("p", {
          className: `${ga} text-sm text-[var(--dim)]`,
          children: ["共 ", q.data.total, " 首", h !== "all" && `（${G}）`, q.data.total > q.data.poems.length && `，顯示前 ${q.data.poems.length} 首，請縮小搜尋範圍`]
        }), q.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: ee(q.data.poems)
        })]
      })]
    }), r === "poets" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Zo,
        children: [o("p", {
          className: qs,
          children: "選擇朝代"
        }), R.isPending && o(le, {}), R.error && o("div", {
          className: "mt-3",
          children: o(_t, {
            message: `載入失敗：${R.error.message}`
          })
        }), R.data && (R.data.poets.length === 0 ? o("p", {
          className: "mt-3 text-sm text-[var(--dim)]",
          children: "目前還沒有詩人資料。"
        }) : o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: [...Pe.filter(_ => R.data.poets.some(Q => Q.dynasty === _)).map(_ => ({
            key: _,
            label: _
          })), ...(R.data.poets.some(_ => !_.dynasty) ? [{
            key: "",
            label: "未分類"
          }] : [])].map(({
            key: _,
            label: Q
          }) => {
            let De = R.data.poets.filter(ia => ia.dynasty === _);
            return v("button", {
              type: "button",
              onClick: () => {
                C(_), k("");
              },
              "aria-pressed": g === _,
              className: `rounded-[var(--radius)] border px-3 py-2 text-left ${g === _ ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)]"}`,
              children: [o("span", {
                className: "font-poem font-bold",
                children: Q
              }), v("span", {
                className: "ml-2 text-xs text-[var(--dim)]",
                children: [De.length, " 位詩人 ·", " ", De.reduce((ia, N) => ia + N.poemCount, 0), " 首"]
              })]
            }, _ || "unknown");
          })
        })), g !== null && R.data && v(kt, {
          children: [v("p", {
            className: `${qs} mt-5`,
            children: ["選擇", g || "未分類", "詩人"]
          }), o("div", {
            className: "mt-3 flex flex-wrap gap-2",
            children: R.data.poets.filter(_ => _.dynasty === g).map(_ => v("button", {
              type: "button",
              onClick: () => k(_.name),
              "aria-pressed": A === _.name,
              className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${A === _.name ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
              children: [_.name, v("span", {
                className: "ml-1 text-xs text-[var(--dim)]",
                children: ["收錄 ", _.poemCount, " 首"]
              })]
            }, _.name))
          })]
        })]
      }), g === null && R.data && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "先選朝代，再選該朝代的詩人，就會顯示他的詩詞。"
      }), g !== null && !A && v("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: ["已選", g || "未分類", "，請再選一位詩人查看他的詩詞。"]
      }), A && dt.isPending && o(le, {}), dt.error && o("div", {
        className: "mt-4",
        children: o(_t, {
          message: dt.error.message
        })
      }), A && dt.data && v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [v("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: [g ? `${g} · ` : "", A]
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", _e.length, " 首", h !== "all" && `（${G}）`]
          })]
        }), dt.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "這位詩人目前還沒有詩詞。"
          })
        }) : _e.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: ee(_e)
        })]
      })]
    }), r === "strokes" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Zo,
        children: [o("p", {
          className: qs,
          children: "選擇筆畫"
        }), Kt.isPending && o(le, {}), o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: ae.map(_ => v("button", {
            type: "button",
            onClick: () => z(_.strokes),
            "aria-pressed": Ct?.strokes === _.strokes,
            className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${Ct?.strokes === _.strokes ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
            children: [_.strokes === null ? "未知筆畫" : `${_.strokes} 畫`, v("span", {
              className: "ml-1 text-xs text-[var(--dim)]",
              children: [_.poems.length, " 首"]
            })]
          }, _.strokes ?? "unknown"))
        })]
      }), Ct && v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: Ct.strokes === null ? "未知筆畫" : `首字 ${Ct.strokes} 畫`
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", Ct.poems.length, " 首", h !== "all" && `（${G}）`]
          })]
        }), Ct.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: ee(Ct.poems)
        })]
      })]
    })]
  });
}
function bx({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(null),
    [i, l] = O(""),
    [s, r] = O(""),
    [c, d] = O(""),
    f = ft({
      queryKey: ["poets", t],
      staleTime: Lt,
      queryFn: () => H.listPoets({
        adminToken: t
      })
    }),
    h = f.data?.poets ?? [],
    m = h.filter(u => {
      if (s === "__unknown__" && u.dynasty) return !1;
      if (s && s !== "__unknown__" && u.dynasty !== s) return !1;
      if (c && u.gender !== c) return !1;
      return !0;
    }),
    g = s !== "" || c !== "",
    A = Va(m.length, `${s}:${c}`),
    b = Pe.filter(u => h.some(p => p.dynasty === u)),
    w = h.filter(u => !u.dynasty).length;
  return v("div", {
    className: "mt-4",
    children: [o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "先選朝代、性別縮小範圍，再點「編輯」修改朝代、性別、背景備註或筆畫修正。"
    }), v("div", {
      className: `${Zo} mt-3`,
      children: [o("p", {
        className: qs,
        children: "篩選條件"
      }), v("div", {
        className: "mt-3 grid gap-3 min-[480px]:grid-cols-2 sm:max-w-md [&>*]:min-w-0",
        children: [v("div", {
          children: [o("label", {
            htmlFor: "admin-poets-dynasty",
            className: jt,
            children: "朝代"
          }), v("select", {
            id: "admin-poets-dynasty",
            className: yt,
            value: s,
            onChange: u => {
              r(u.target.value), n(null);
            },
            children: [v("option", {
              value: "",
              children: ["全部朝代（", h.length, " 位）"]
            }), b.map(u => v("option", {
              value: u,
              children: [u, "（", h.filter(p => p.dynasty === u).length, " 位）"]
            }, u)), w > 0 && v("option", {
              value: "__unknown__",
              children: ["未分類（", w, " 位）"]
            })]
          })]
        }), v("div", {
          children: [o("label", {
            htmlFor: "admin-poets-gender",
            className: jt,
            children: "性別"
          }), v("select", {
            id: "admin-poets-gender",
            className: yt,
            value: c,
            onChange: u => {
              d(u.target.value), n(null);
            },
            children: [o("option", {
              value: "",
              children: "全部性別"
            }), ["male", "female", "unknown"].map(u => v("option", {
              value: u,
              children: [Ka(u), "（", h.filter(p => p.gender === u).length, " 位）"]
            }, u))]
          })]
        })]
      }), f.data && v("p", {
        className: "mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: g ? `符合條件的詩人共 ${m.length} 位（全部 ${h.length} 位）` : `共 ${h.length} 位詩人`
        }), g && o("button", {
          type: "button",
          className: "text-[var(--accent)] underline underline-offset-4",
          onClick: () => {
            r(""), d(""), n(null);
          },
          children: "清除篩選"
        })]
      })]
    }), i && o("p", {
      role: "status",
      className: "mt-3 text-sm text-[var(--gold)]",
      children: i
    }), f.isPending && o(le, {}), f.error && o("div", {
      className: "mt-3",
      children: o(_t, {
        message: f.error.message
      })
    }), f.data && m.length === 0 && o("div", {
      className: "mt-5",
      children: o(ea, {
        children: "沒有符合這個朝代與性別組合的詩人，請換個條件或清除篩選。"
      })
    }), m.length > 0 && v("div", {
      className: `${aa} mt-5`,
      children: [o("div", {
        className: na,
        children: m.slice(0, A.visibleCount).map(u => v("div", {
          className: "border-b border-[var(--border)] py-3",
          children: [v("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
              children: u.name
            }), o(Xt, {
              children: u.dynasty || "未分類"
            }), o(Xt, {
              children: Ka(u.gender)
            }), v(Xt, {
              tone: "gold",
              children: ["收錄 ", u.poemCount, " 首"]
            }), o("button", {
              type: "button",
              className: `${W} ml-auto`,
              "aria-label": `編輯詩人 ${u.name}`,
              onClick: () => n(a === u.name ? null : u.name),
              children: a === u.name ? "收起" : "編輯"
            })]
          }), u.note && a !== u.name && o("p", {
            className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
            children: u.note
          }), a === u.name && o(Ax, {
            poet: u,
            adminToken: t,
            onDone: p => {
              l(p), n(null), e.invalidateQueries();
            }
          })]
        }, u.name))
      }), A.hasMore && o(Za, {
        shown: A.visibleCount,
        total: m.length,
        unit: "位",
        onClick: A.showMore
      })]
    })]
  });
}
function Ax({
  poet: t,
  adminToken: e,
  onDone: a
}) {
  let [n, i] = O(t.name),
    [l, s] = O(t.dynasty),
    [r, c] = O(t.gender),
    [d, f] = O(t.note),
    [h, m] = O(""),
    [g, A] = O(""),
    b = di(n || t.name),
    w = Qt({
      mutationFn: () => H.savePoet({
        name: t.name,
        newName: n.trim() !== t.name ? n.trim() : null,
        dynasty: l,
        gender: r,
        note: d,
        strokeOverride: h ? Number(h) : null,
        adminToken: e
      }),
      onSuccess: p => a(`已儲存詩人「${p.name}」的資料。`),
      onError: p => A(p.message)
    }),
    u = Qt({
      mutationFn: () => H.deletePoetRecord({
        name: t.name,
        adminToken: e
      }),
      onSuccess: () => a(`已清除「${t.name}」的詩人資料，作品保留。`),
      onError: p => A(p.message)
    });
  return v("form", {
    className: "mt-3 grid gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/60 p-4 sm:grid-cols-2 [&>*]:min-w-0",
    onSubmit: p => {
      if (p.preventDefault(), !n.trim()) return A("請輸入詩人姓名");
      w.mutate();
    },
    children: [v("div", {
      children: [o("label", {
        htmlFor: `poet-name-${t.name}`,
        className: jt,
        children: "詩人姓名"
      }), o("input", {
        id: `poet-name-${t.name}`,
        ...{
          name: "newName",
          minLength: 1,
          maxLength: 100
        },
        className: yt,
        value: n,
        onChange: p => i(p.target.value)
      }), o("p", {
        className: "mt-1 text-xs text-[var(--dim)]",
        children: "改名會同步更新作品。"
      })]
    }), v("div", {
      children: [o("label", {
        htmlFor: `poet-dynasty-${t.name}`,
        className: jt,
        children: "朝代"
      }), v("select", {
        id: `poet-dynasty-${t.name}`,
        className: yt,
        value: l,
        onChange: p => s(p.target.value),
        children: [o("option", {
          value: "",
          children: "未分類"
        }), Pe.map(p => o("option", {
          value: p,
          children: p
        }, p))]
      })]
    }), v("div", {
      children: [o("label", {
        htmlFor: `poet-gender-${t.name}`,
        className: jt,
        children: "性別"
      }), v("select", {
        id: `poet-gender-${t.name}`,
        className: yt,
        value: r,
        onChange: p => c(p.target.value),
        children: [o("option", {
          value: "male",
          children: "男詩人"
        }), o("option", {
          value: "female",
          children: "女詩人"
        }), o("option", {
          value: "unknown",
          children: "性別不詳"
        })]
      })]
    }), v("div", {
      children: [v("label", {
        htmlFor: `poet-strokes-${t.name}`,
        className: jt,
        children: ["首字筆畫修正（自動判斷：", b.strokes !== null ? `「${b.char}」${b.strokes} 畫` : "查無資料", "）"]
      }), o("input", {
        id: `poet-strokes-${t.name}`,
        ...{
          name: "strokeOverride",
          type: "number",
          step: 1,
          min: 1,
          max: 60
        },
        className: yt,
        placeholder: "留空 = 自動判斷",
        value: h,
        onChange: p => m(p.target.value)
      })]
    }), v("div", {
      className: "sm:col-span-2",
      children: [o("label", {
        htmlFor: `poet-note-${t.name}`,
        className: jt,
        children: "詩人背景備註"
      }), o("textarea", {
        id: `poet-note-${t.name}`,
        ...{
          name: "note",
          maxLength: 4000
        },
        className: yt,
        rows: 3,
        placeholder: "字號、生平、詩風等背景說明，會顯示在詩人頁與詩詳情",
        value: d,
        onChange: p => f(p.target.value)
      })]
    }), g && o("div", {
      className: "sm:col-span-2",
      children: o(_t, {
        message: g
      })
    }), v("div", {
      className: "flex flex-wrap gap-2 sm:col-span-2",
      children: [o("button", {
        type: "submit",
        className: Gt,
        disabled: w.isPending,
        children: w.isPending ? "儲存中…" : "儲存詩人資料"
      }), o(Ks, {
        label: "清除詩人資料",
        confirmLabel: "確定清除？作品保留，詩人回到未分類",
        className: `${W} text-[var(--accent)]`,
        disabled: u.isPending,
        onConfirm: () => u.mutate()
      })]
    })]
  });
}
function xx({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(""),
    [i, l] = O(""),
    s = ft({
      queryKey: ["translation-coverage", t],
      staleTime: Lt,
      queryFn: () => H.listPoems({
        adminToken: t,
        limit: 1000
      })
    }),
    r = s.data?.poems ?? [],
    c = r.filter(m => m.hasTranslation).length,
    d = r.filter(m => !m.hasTranslation && m.hasAiTranslation).length,
    f = r.length - c - d,
    h = Qt({
      mutationFn: async () => {
        let m = 0,
          g = 0;
        for (;;) {
          let A = await H.backfillAiTranslations({
            adminToken: t,
            limit: 40
          });
          if (m += A.generated, g += A.failed, n(`已產生 ${m} 首${g ? `，失敗 ${g} 首` : ""}，尚餘 ${A.remaining} 首…`), e.invalidateQueries({
            queryKey: ["translation-coverage", t]
          }), A.remaining === 0 || A.generated === 0) return {
            generatedTotal: m,
            failedTotal: g,
            remaining: A.remaining
          };
        }
      },
      onSuccess: ({
        generatedTotal: m,
        failedTotal: g,
        remaining: A
      }) => {
        l(""), n(A === 0 ? `補齊完成：本次產生 ${m} 首 AI 白話譯文，全站詩詞都有白話譯文了。` : `本次產生 ${m} 首，失敗 ${g} 首，尚餘 ${A} 首；可再按一次續跑。`), e.invalidateQueries();
      },
      onError: m => {
        n(""), l(m.message);
      }
    });
  return v("section", {
    className: "space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
    children: [o("h2", {
      className: "font-poem text-lg font-bold",
      children: "白話譯文批次補齊"
    }), o("p", {
      className: "text-sm leading-relaxed text-[var(--dim)]",
      children: "為尚無白話譯文的詩詞產生 AI 譯文並存好，讀者打開就看得到，不必等即時產生。 已有自行維護或 AI 譯文的詩詞不會被覆寫。"
    }), s.isPending ? o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "統計中…"
    }) : s.isError && !s.data ? o(_t, {
      message: `統計失敗：${s.error.message}`
    }) : s.data ? v("p", {
      className: "text-sm",
      children: ["目前共 ", s.data.total, " 首：自行維護譯文 ", c, " 首、AI 譯文", " ", d, " 首、尚無譯文 ", f, " 首。", s.dataUpdatedAt > 0 && v("span", {
        className: "text-[var(--dim)]",
        children: ["（最後更新", " ", new Date(s.dataUpdatedAt).toLocaleTimeString("zh-TW", {
          hour12: !1
        }), "）"]
      })]
    }) : null, i && o(_t, {
      message: i
    }), a && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: a
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: Gt,
        disabled: h.isPending || s.isPending || f === 0,
        onClick: () => {
          l(""), n("產生中，詩詞較多時需要幾分鐘，請勿關閉頁面…"), h.mutate();
        },
        children: h.isPending ? "產生中…" : f === 0 ? "已全部補齊" : `批次產生 ${f} 首 AI 譯文`
      }), o("button", {
        type: "button",
        className: W,
        disabled: s.isFetching,
        onClick: async () => {
          l("");
          let m = await s.refetch();
          if (m.isError) l(`更新狀態失敗：${m.error.message}`);else n(h.isPending ? "產生中…上方首數為最新狀態。" : "");
        },
        children: s.isFetching && !s.isPending ? "更新中…" : "更新譯文狀態"
      })]
    }), o("p", {
      className: "text-xs leading-relaxed text-[var(--dim)]",
      children: "批次產生進行中時，按「更新譯文狀態」即可查看最新首數，不必重新整理頁面，也不會跳回首頁或需要重新登入後台。"
    })]
  });
}
function wx({
  adminToken: t,
  setAdminToken: e,
  isOwner: a
}) {
  let n = ge(),
    [i, l] = O(""),
    [s, r] = O(""),
    [c, d] = O(""),
    [f, h] = O(""),
    [m, g] = O(""),
    A = Qt({
      mutationFn: () => H.changeAdminPassword({
        adminToken: t,
        currentPassword: i,
        newPassword: s
      }),
      onSuccess: w => {
        e(w.token), l(""), r(""), d(""), g("密碼已變更，其他裝置的登入已失效。"), h("");
      },
      onError: w => h(w.message)
    }),
    b = Qt({
      mutationFn: () => H.logoutAdmin({
        adminToken: t
      }),
      onSuccess: () => {
        e(""), n.invalidateQueries();
      },
      onError: w => h(w.message)
    });
  return v("div", {
    className: "mt-4 max-w-md space-y-6",
    children: [v("form", {
      className: "space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      onSubmit: w => {
        if (w.preventDefault(), !i) return h("請輸入目前密碼");
        if (s.length < 8) return h("新密碼至少需要 8 個字元");
        if (s !== c) return h("兩次輸入的新密碼不一致");
        A.mutate();
      },
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "變更密碼"
      }), o(js, {
        id: "current-password",
        label: "目前密碼",
        fieldProps: {
          name: "currentPassword",
          minLength: 1,
          required: !0,
          maxLength: 128
        },
        autoComplete: "current-password",
        value: i,
        onChange: l
      }), o(js, {
        id: "new-password",
        label: "新密碼",
        fieldProps: {
          name: "newPassword",
          minLength: 8,
          required: !0,
          maxLength: 128
        },
        autoComplete: "new-password",
        value: s,
        onChange: r
      }), o(js, {
        id: "confirm-password",
        label: "再次輸入新密碼",
        fieldProps: {
          name: "newPassword",
          minLength: 8,
          required: !0,
          maxLength: 128
        },
        autoComplete: "new-password",
        value: c,
        onChange: d
      }), o("p", {
        className: "text-xs leading-relaxed text-[var(--dim)]",
        children: "密碼至少 8 字、最多 128 字；不可使用單雙引號、分號、反斜線或角括號等特殊字元，輸入時會自動移除。按密碼欄右邊的眼睛可顯示明碼確認。"
      }), f && o(_t, {
        message: f
      }), m && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: m
      }), o("button", {
        type: "submit",
        className: Gt,
        disabled: A.isPending,
        children: "變更密碼"
      })]
    }), v("div", {
      className: "border-t border-[var(--border)] pt-4",
      children: [o("button", {
        type: "button",
        className: W,
        disabled: b.isPending,
        onClick: () => b.mutate(),
        children: "登出後台"
      }), a && o("p", {
        className: "mt-3 text-sm text-[var(--dim)]",
        children: "你是網站擁有者：若忘記密碼，登出後可在登入畫面使用「重置後台帳密」。"
      })]
    })]
  });
}
function nb(t) {
  let a = t.trim().match(/^([\u3400-\u9fff]{1,4})([ㄅ-ㄩˊˇˋ˙\s]+|[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+[0-9]?)$/);
  if (!a) return {
    error: "選取格式不正確：請在原文中先打「漢字＋注音」（例如：鸛ㄍㄨㄢˋ），再選取反白這一段。"
  };
  let n = a[1] ?? "",
    i = (a[2] ?? "").trim();
  if (!i) return {
    error: "沒有偵測到注音，請在漢字後面加上注音再選取。"
  };
  if (i.replace(/\s/g, "").length > n.length * 6) return {
    error: "注音看起來太長了，可能選到了原文本文，請只選取「漢字＋注音」。"
  };
  return {
    base: n,
    reading: i
  };
}
function Cx(t, e) {
  let a = window.getComputedStyle(t),
    n = document.createElement("div"),
    i = ["direction", "boxSizing", "width", "height", "overflowX", "overflowY", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "borderStyle", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "fontStyle", "fontVariant", "fontWeight", "fontStretch", "fontSize", "fontSizeAdjust", "lineHeight", "fontFamily", "textAlign", "textTransform", "textIndent", "textDecoration", "letterSpacing", "wordSpacing", "tabSize"];
  for (let r of i) __tunnel.setStyle(n, r, a[r]);
  __tunnel.setStyle(n, "position", "absolute"), __tunnel.setStyle(n, "visibility", "hidden"), __tunnel.setStyle(n, "whiteSpace", "pre-wrap"), __tunnel.setStyle(n, "wordWrap", "break-word"), __tunnel.setStyle(n, "top", "0"), __tunnel.setStyle(n, "left", "-9999px"), n.textContent = t.value.substring(0, e);
  let l = document.createElement("span");
  l.textContent = t.value.substring(e) || ".", n.appendChild(l), document.body.appendChild(n);
  let s = {
    top: l.offsetTop + Number.parseInt(a.borderTopWidth || "0", 10),
    left: l.offsetLeft + Number.parseInt(a.borderLeftWidth || "0", 10),
    lineHeight: Number.parseFloat(a.lineHeight) || 24
  };
  return document.body.removeChild(n), s;
}
function Sx({
  id: t,
  adminToken: e,
  onDone: a,
  onCancel: n
}) {
  let i = ft({
    queryKey: ["poem", t, e],
    staleTime: Lt,
    queryFn: () => H.getPoem({
      id: t ?? 0,
      adminToken: e
    }),
    enabled: t !== null
  });
  if (t !== null && i.isPending) return o(le, {});
  if (t !== null && i.error) return v("div", {
    className: "py-6",
    children: [o(_t, {
      message: i.error.message
    }), o("button", {
      type: "button",
      className: `${W} mt-3`,
      onClick: n,
      children: "回後台"
    })]
  });
  return o(Ex, {
    id: t,
    initial: i.data?.poem ?? null,
    adminToken: e,
    onDone: a,
    onCancel: n
  });
}
function Ex({
  id: t,
  initial: e,
  adminToken: a,
  onDone: n,
  onCancel: i
}) {
  let l = ge(),
    [s, r] = O(e?.title ?? ""),
    [c, d] = O(e?.poet ?? ""),
    [f, h] = O(e?.dynasty ?? ""),
    [m, g] = O(e?.gender ?? "unknown"),
    [A, b] = O(e?.poetNote ?? ""),
    [w, u] = O(e?.genre ?? ""),
    [p, y] = O(e !== null),
    [x, E] = O(e?.status ?? "published"),
    [S, C] = O(e?.original ?? ""),
    [k, z] = O(e?.translation ?? ""),
    [M, L] = O("manual"),
    [q, R] = O(e?.note ?? ""),
    [dt, Kt] = O(e?.titleStrokeOverride ? String(e.titleStrokeOverride) : ""),
    [Pt, bt] = O(""),
    [T, G] = O(""),
    [K, te] = O(!1),
    [ee, ae] = O(null),
    Ct = Nt(null),
    _e = Nt(null),
    [_, Q] = O(null),
    De = () => {
      let D = Ct.current;
      if (!D) return;
      let {
        selectionStart: at,
        selectionEnd: et
      } = D;
      if (at === et) {
        Q(null);
        return;
      }
      let he = D.value.slice(at, et),
        se = he.trim();
      if (!(/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(se) || !("error" in nb(se)))) {
        Q(null);
        return;
      }
      let St = D.getBoundingClientRect(),
        Ne = Cx(D, at),
        Wa = St.left + Ne.left - D.scrollLeft,
        Ze = St.top + Ne.top - D.scrollTop;
      if (Ze < St.top - Ne.lineHeight || Ze > St.bottom || Ze < 0 || Ze > window.innerHeight) {
        Q(null);
        return;
      }
      let $t = 110,
        Rn = Math.min(Math.max(Wa, $t + 8), window.innerWidth - $t - 8),
        Wo = Ze > 72 ? Ze - 52 : Ze + Ne.lineHeight + 8;
      ot(), Q({
        start: at,
        end: et,
        text: he,
        left: Rn,
        top: Wo
      });
    },
    ia = Nt(De);
  ia.current = De;
  let N = Nt(null),
    ot = () => {
      if (N.current !== null) window.clearTimeout(N.current), N.current = null;
    };
  J(() => {
    let D = () => {
      if (document.activeElement === Ct.current) ia.current();
    };
    return document.addEventListener("selectionchange", D), window.addEventListener("scroll", D, !0), window.addEventListener("resize", D), () => {
      document.removeEventListener("selectionchange", D), window.removeEventListener("scroll", D, !0), window.removeEventListener("resize", D);
    };
  }, []);
  let Ia = Nt(e?.poet ?? ""),
    la = ft({
      queryKey: ["poets", a],
      staleTime: Lt,
      queryFn: () => H.listPoets({
        adminToken: a
      })
    }).data?.poets ?? [];
  J(() => {
    let D = c.trim();
    if (!D || Ia.current === D) return;
    let at = la.find(et => et.name === D);
    if (at) Ia.current = D, h(at.dynasty), g(at.gender), b(at.note), G(`已帶入詩人「${D}」的資料：${at.dynasty || "朝代未分類"} · ${Ka(at.gender)}，可再修改。`);
  }, [c, la]);
  let Dt = Ln(() => Ay(s, S), [s, S]);
  J(() => {
    if (!p && Dt) u(Dt);
  }, [Dt, p]);
  let va = di(s),
    Ye = S.split(`
`).filter(D => D.trim()).length,
    Mn = k.split(`
`).filter(D => D.trim()).length,
    pi = Qt({
      mutationFn: () => H.savePoem({
        id: t,
        adminToken: a,
        title: s.trim(),
        poet: c.trim(),
        genre: w.trim(),
        status: x,
        original: S,
        translation: k,
        translationSource: M,
        note: q,
        titleStrokeOverride: dt ? Number(dt) : null,
        poetDynasty: f,
        poetGender: m,
        poetNote: A
      }),
      onSuccess: D => {
        l.invalidateQueries(), n(D.id);
      },
      onError: D => bt(`儲存失敗：${D.message}`)
    }),
    Ve = Qt({
      mutationFn: () => H.deletePoem({
        id: t ?? 0,
        adminToken: a
      }),
      onSuccess: () => {
        l.invalidateQueries(), n(null);
      },
      onError: D => bt(`刪除失敗：${D.message}`)
    }),
    zn = (D, at, et, he, se) => {
      let Rt = `[${et}|${he}]`;
      C(St => St.slice(D, at) === se ? St.slice(0, D) + Rt + St.slice(at) : St), bt(""), Q(null), G(`已標註「${et}」的注音「${he}」，生成 ${Rt}。`), requestAnimationFrame(() => {
        let St = Ct.current;
        if (!St) return;
        St.focus();
        let Ne = D + Rt.length;
        St.setSelectionRange(Ne, Ne);
      });
    },
    hi = async D => {
      let at = Ct.current;
      if (!at || K) return;
      let et = D?.start ?? at.selectionStart,
        he = D?.end ?? at.selectionEnd;
      if (et === he) {
        bt("請先在原文中選取反白一個詞（例如：漢中），再按「標註選取文字」。");
        return;
      }
      let se = S.slice(et, he);
      if (D && se !== D.text) {
        Q(null), bt("原文已變更，請重新選取要標註的詞。");
        return;
      }
      let Rt = se.trim(),
        St = nb(Rt);
      if (!("error" in St)) {
        let $t = se.indexOf(Rt);
        zn(et + $t, et + $t + Rt.length, St.base, St.reading, Rt);
        return;
      }
      if (!/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(Rt)) {
        bt("請選取純漢字的詞（例如：漢中），或選取已手打的「漢字＋注音」（例如：鸛ㄍㄨㄢˋ）。");
        return;
      }
      let Ne = S.lastIndexOf(`
`, et - 1) + 1,
        Wa = S.indexOf(`
`, he),
        Ze = S.slice(Ne, Wa === -1 ? S.length : Wa);
      te(!0), bt(""), G(`正在為「${Rt}」產生注音…`);
      try {
        let $t = await H.generateZhuyin({
          text: Rt,
          context: Ze,
          adminToken: a
        });
        if (Ct.current && S.slice(et, he) !== se) {
          Q(null), bt("原文已變更，請重新選取要標註的詞。"), G("");
          return;
        }
        let Rn = se.indexOf(Rt);
        zn(et + Rn, et + Rn + Rt.length, $t.text, $t.zhuyin, Rt);
      } catch ($t) {
        Q(null), G(""), bt($t instanceof Error ? $t.message : "注音產生失敗，請再試一次。");
      } finally {
        te(!1);
      }
    },
    ya = () => {
      Q(null), C(ut(S)), G("已清除原文中的全部注音標記。");
    },
    Qs = () => {
      if (e?.aiTranslation) z(e.aiTranslation), L("ai"), G("已把 AI 譯文填入欄位，來源標示為 AI 產生，儲存後仍是 AI 譯文；若大幅改寫，可在譯文欄位下方改選「自行維護」再儲存。");
    },
    Gn = Qt({
      mutationFn: D => H.generateFormTranslation({
        title: D.title.trim(),
        poet: D.poet.trim(),
        genre: D.genre.trim(),
        original: D.original,
        adminToken: a
      }),
      onSuccess: (D, at) => {
        z(D.translation), L("ai");
        let et = (Ct.current?.value ?? at.original) !== at.original || (_e.current?.value ?? at.translation) !== at.translation;
        ae({
          kind: "info",
          text: et ? `已取得 AI 白話譯文（${D.lineCount} 行）並填入上方欄位；產生期間原文或譯文有更動，請對照檢查後再儲存。來源已標示為 AI 產生，儲存後仍是 AI 譯文。` : `已取得 AI 白話譯文（${D.lineCount} 行）並填入上方欄位，請檢查後再儲存；來源已標示為 AI 產生，儲存後仍是 AI 譯文，不會變成自備譯文。`
        });
      },
      onError: D => ae({
        kind: "error",
        text: `取得 AI 白話譯文失敗：${D.message}`
      })
    }),
    Ys = () => {
      if (Gn.isPending) return;
      if (!S.replace(/<br\s*\/?>/gi, "").trim()) {
        ae({
          kind: "error",
          text: "請先貼上原文，再取得 AI 白話譯文。"
        }), Ct.current?.focus();
        return;
      }
      ae({
        kind: "info",
        text: "正在依目前原文產生 AI 白話譯文，長詩可能需要一點時間…"
      }), Gn.mutate({
        title: s,
        poet: c,
        genre: w,
        original: S,
        translation: k
      });
    };
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black [overflow-wrap:anywhere]",
      children: t === null ? "新增詩詞" : `編輯《${ut(e?.title ?? "")}》`
    }), v("form", {
      className: "mt-5 space-y-4",
      onSubmit: D => {
        if (D.preventDefault(), !s.trim()) return bt("請輸入詩名");
        if (!c.trim()) return bt("請輸入詩人");
        bt(""), pi.mutate();
      },
      children: [v("div", {
        className: "grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          children: [o("label", {
            htmlFor: "poem-title",
            className: jt,
            children: "詩名"
          }), o("input", {
            id: "poem-title",
            ...{
              name: "title",
              minLength: 1,
              required: !0,
              maxLength: 200
            },
            className: yt,
            placeholder: "例如：靜夜思、登高",
            value: s,
            onChange: D => r(D.target.value)
          }), o("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: "同一位詩人已有同名詩作時視為重複，不會新增；同題組詩請加「·其一」「·其二」區別。"
          })]
        }), v("div", {
          children: [o("label", {
            htmlFor: "poem-genre",
            className: jt,
            children: "種類"
          }), v("div", {
            className: "flex gap-2",
            children: [o("input", {
              id: "poem-genre",
              ...{
                name: "genre",
                maxLength: 60
              },
              className: yt,
              placeholder: "例如：五言絕句、七言律詩、小令、現代詩",
              list: "genre-options",
              value: w,
              onChange: D => {
                u(D.target.value), y(!0);
              }
            }), o("datalist", {
              id: "genre-options",
              children: zs.map(D => o("option", {
                value: D
              }, D))
            }), o("button", {
              type: "button",
              className: `${W} shrink-0`,
              onClick: () => {
                if (Dt) u(Dt), y(!1), G(`已依原文判斷種類為「${Dt}」。`);else G("目前原文不足以判斷種類，請先貼上原文。");
              },
              children: "自動判斷"
            })]
          }), v("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: ["貼上原文後自動判斷，可修改；詞依字數分小令（58 字以內）、中調（59–90 字）、長調（91 字以上）。", Dt && w !== Dt && `依原文判斷為「${Dt}」，目前填的是「${w || "（空白）"}」。`]
          })]
        })]
      }), v("fieldset", {
        className: "min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("legend", {
          className: "font-poem px-1 font-bold",
          children: "詩人資料"
        }), v("div", {
          className: "grid gap-4 sm:grid-cols-3 [&>*]:min-w-0",
          children: [v("div", {
            children: [o("label", {
              htmlFor: "poem-poet",
              className: jt,
              children: "詩人"
            }), o("input", {
              id: "poem-poet",
              ...{
                name: "poet",
                minLength: 1,
                required: !0,
                maxLength: 100
              },
              className: yt,
              placeholder: "例如：李白",
              list: "poet-options",
              value: c,
              onChange: D => d(D.target.value)
            }), o("datalist", {
              id: "poet-options",
              children: la.map(D => v("option", {
                value: D.name,
                children: [D.dynasty, " · ", Ka(D.gender)]
              }, D.name))
            }), o("p", {
              className: "mt-1 text-xs text-[var(--dim)]",
              children: "輸入既有詩人會自動帶入朝代、性別。"
            })]
          }), v("div", {
            children: [o("label", {
              htmlFor: "poem-dynasty",
              className: jt,
              children: "朝代"
            }), v("select", {
              id: "poem-dynasty",
              className: yt,
              value: f,
              onChange: D => h(D.target.value),
              children: [o("option", {
                value: "",
                children: "未分類"
              }), Pe.map(D => o("option", {
                value: D,
                children: D
              }, D))]
            })]
          }), v("div", {
            children: [o("label", {
              htmlFor: "poem-gender",
              className: jt,
              children: "性別"
            }), v("select", {
              id: "poem-gender",
              className: yt,
              value: m,
              onChange: D => g(D.target.value),
              children: [o("option", {
                value: "male",
                children: "男詩人"
              }), o("option", {
                value: "female",
                children: "女詩人"
              }), o("option", {
                value: "unknown",
                children: "性別不詳"
              })]
            })]
          })]
        }), v("div", {
          className: "mt-3",
          children: [o("label", {
            htmlFor: "poem-poet-note",
            className: jt,
            children: "詩人背景備註（顯示在詩人頁與詩詳情）"
          }), o("textarea", {
            id: "poem-poet-note",
            ...{
              name: "poetNote",
              maxLength: 4000
            },
            className: yt,
            rows: 2,
            placeholder: "字號、生平、詩風等，例如：字太白，號青蓮居士，世稱詩仙。",
            value: A,
            onChange: D => b(D.target.value)
          })]
        })]
      }), v("div", {
        className: "grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [o("div", {
            className: tb,
            children: v("label", {
              htmlFor: "poem-original",
              className: "min-w-0 text-sm font-medium",
              children: ["原文（", Ye, " 行）"]
            })
          }), o("textarea", {
            id: "poem-original",
            ref: Ct,
            ...{
              name: "original",
              maxLength: 30000
            },
            className: `${yt} font-poem h-72 leading-loose`,
            placeholder: `一行一句貼上原文，例如：
床前明月光，
疑是地上霜。`,
            value: S,
            onChange: D => {
              if (C(D.target.value), Q(null), !Gn.isPending) ae(null);
            },
            onSelect: De,
            onMouseUp: De,
            onKeyUp: De,
            onScroll: De,
            onTouchEnd: () => {
              window.setTimeout(() => ia.current(), 50);
            },
            onBlur: D => {
              if (K) return;
              if (D.relatedTarget instanceof HTMLElement && D.relatedTarget.dataset.selectionToolbar) return;
              ot(), N.current = window.setTimeout(() => {
                N.current = null, Q(null);
              }, 350);
            }
          }), o("p", {
            className: "mt-2 text-xs text-[var(--dim)]",
            children: "反白選取原文中的一個詞，選取處旁會浮出標註按鈕，按下就自動產生注音，不必捲到下方。"
          }), _ && o("div", {
            className: "fixed z-50 -translate-x-1/2",
            style: {
              left: _.left,
              top: _.top
            },
            children: o("button", {
              type: "button",
              "data-selection-toolbar": "true",
              "aria-label": `標註選取文字「${_.text.trim()}」`,
              className: `${Gt} text-sm whitespace-nowrap shadow-lg`,
              disabled: K,
              onPointerDown: ot,
              onMouseDown: D => D.preventDefault(),
              onClick: () => void hi({
                start: _.start,
                end: _.end,
                text: _.text
              }),
              children: K ? "產生注音中…" : `標註「${_.text.trim().length > 6 ? `${_.text.trim().slice(0, 6)}…` : _.text.trim()}」`
            })
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [v("div", {
            className: tb,
            children: [v("label", {
              htmlFor: "poem-translation",
              className: "min-w-0 text-sm font-medium",
              children: ["白話譯文（", M === "ai" && k.trim() ? "AI 產生" : "自行維護", "，", Mn, " 行）"]
            }), o("div", {
              className: "flex flex-wrap justify-end gap-2",
              children: Gn.isPending ? o("button", {
                type: "button",
                className: `${Gt} text-sm whitespace-nowrap`,
                disabled: !0,
                children: "產生譯文中…"
              }) : k.trim() ? o(Ks, {
                label: "取得 AI 白話譯文",
                confirmLabel: "再按一次取代目前譯文",
                className: `${Gt} text-sm whitespace-nowrap`,
                onConfirm: Ys
              }) : o("button", {
                type: "button",
                className: `${Gt} text-sm whitespace-nowrap`,
                onClick: Ys,
                children: "取得 AI 白話譯文"
              })
            })]
          }), o("textarea", {
            id: "poem-translation",
            ref: _e,
            ...{
              name: "translation",
              maxLength: 30000
            },
            className: `${yt} h-72 leading-loose`,
            placeholder: "自己撰寫的譯文直接填這裡；或按上方「取得 AI 白話譯文」依目前原文產生譯文填入，儲存後仍標示 AI 譯文。留空時，讀者在檢索後會看到 AI 即時產生的白話譯文。",
            value: k,
            onChange: D => {
              if (z(D.target.value), !D.target.value.trim()) L("manual");
            }
          }), k.trim() && v("div", {
            className: "mt-2 flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "text-sm text-[var(--dim)]",
              children: "譯文來源："
            }), o("button", {
              type: "button",
              "aria-pressed": M === "manual",
              className: M === "manual" ? `${Gt} text-sm whitespace-nowrap` : `${W} whitespace-nowrap`,
              onClick: () => L("manual"),
              children: "自行維護"
            }), o("button", {
              type: "button",
              "aria-pressed": M === "ai",
              className: M === "ai" ? `${Gt} text-sm whitespace-nowrap` : `${W} whitespace-nowrap`,
              onClick: () => L("ai"),
              children: "AI 產生"
            }), o("span", {
              className: "text-xs text-[var(--dim)]",
              children: M === "ai" ? "儲存後標示 AI 譯文；若已大幅改寫成自己的譯文，請改選自行維護。" : "儲存後標示自備譯文；若內容是從 AI 取得的，請改選 AI 產生。"
            })]
          }), ee && o("p", {
            role: ee.kind === "error" ? "alert" : "status",
            className: `mt-2 text-sm ${ee.kind === "error" ? "text-[var(--accent)]" : "text-[var(--gold)]"}`,
            children: ee.text
          })]
        })]
      }), Ye > 0 && Mn > 0 && Ye !== Mn && v("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: ["原文 ", Ye, " 行、譯文 ", Mn, " ", "行，行數不同，逐行對照時可能錯位。"]
      }), e?.aiTranslation && !k.trim() && v("div", {
        className: "flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: "這首目前顯示的是 AI 產生的譯文。"
        }), o("button", {
          type: "button",
          className: W,
          onClick: Qs,
          children: "把 AI 譯文填入欄位再修改"
        })]
      }), v("div", {
        className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("h2", {
          className: "font-poem font-bold",
          children: "生僻字注音"
        }), o("p", {
          className: "mt-1 text-sm text-[var(--dim)]",
          children: "在原文中選取反白一個詞（例如：漢中），選取處旁會浮出標註按鈕（或按下方「標註選取文字」），就會自動產生注音，生成 [漢中|ㄏㄢˋㄓㄨㄥ] 格式，顯示時注音會出現在漢字上方。也可以先手打「漢字＋注音」（例如：鸛ㄍㄨㄢˋ）再選取標註，或直接手打這個格式；自動產生的注音請檢查破音字是否正確。"
        }), v("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: [o("button", {
            type: "button",
            className: Gt,
            disabled: K,
            onClick: () => void hi(),
            children: K ? "產生注音中…" : "標註選取文字"
          }), o("button", {
            type: "button",
            className: W,
            onClick: ya,
            children: "清除全部注音"
          })]
        }), S.includes("[") && v("div", {
          className: "on-ink-panel font-poem mt-3 rounded-[var(--radius)] bg-[var(--ink-panel)] p-4 leading-[2.15] text-[var(--ink-panel-text)] [overflow-wrap:anywhere]",
          children: [o("p", {
            className: "mb-1 text-xs tracking-[0.3em] text-[var(--gold)]",
            children: "預覽"
          }), S.split(`
`).map((D, at) => o("div", {
            children: o(Rf, {
              text: D || " "
            })
          }, at))]
        })]
      }), v("div", {
        className: "grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "flex flex-col",
          children: [o("label", {
            htmlFor: "poem-note",
            className: jt,
            children: "詩詞備註"
          }), o("textarea", {
            id: "poem-note",
            ...{
              name: "note",
              maxLength: 4000
            },
            className: `${yt} sm:flex-1`,
            rows: 3,
            placeholder: "寫作背景、賞析、版本說明等",
            value: q,
            onChange: D => R(D.target.value)
          })]
        }), v("div", {
          className: "space-y-4",
          children: [v("div", {
            children: [o("label", {
              htmlFor: "poem-status",
              className: jt,
              children: "狀態"
            }), v("select", {
              id: "poem-status",
              className: yt,
              value: x,
              onChange: D => E(D.target.value),
              children: [o("option", {
                value: "published",
                children: "已發布"
              }), o("option", {
                value: "draft",
                children: "草稿（只有後台看得到）"
              })]
            })]
          }), v("div", {
            children: [v("label", {
              htmlFor: "poem-stroke-override",
              className: jt,
              children: ["詩名首字筆畫修正（自動判斷：", va.strokes !== null ? `「${va.char}」${va.strokes} 畫` : "查無資料", "）"]
            }), o("input", {
              id: "poem-stroke-override",
              ...{
                name: "titleStrokeOverride",
                type: "number",
                step: 1,
                min: 1,
                max: 60
              },
              className: yt,
              placeholder: "留空 = 自動判斷",
              value: dt,
              onChange: D => Kt(D.target.value)
            })]
          })]
        })]
      }), T && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: T
      }), Pt && o(_t, {
        message: Pt
      }), v("div", {
        className: "flex flex-wrap gap-2 pb-safe",
        children: [o("button", {
          type: "submit",
          className: Gt,
          disabled: pi.isPending,
          children: pi.isPending ? "儲存中…" : t === null ? "新增詩詞" : "儲存修改"
        }), o("button", {
          type: "button",
          className: W,
          onClick: i,
          children: "取消"
        }), t !== null && o(Ks, {
          label: "刪除這首",
          confirmLabel: "確定刪除？無法復原，再按一次",
          className: `${W} ml-auto text-[var(--accent)]`,
          disabled: Ve.isPending,
          onConfirm: () => Ve.mutate()
        })]
      })]
    })]
  });
}
var sb = document.querySelector("[data-generated-space-root]");
if (!sb) throw Error("missing generated space root element");
df(sb).render(o(uc, {
  children: o(mc, {
    client: ve,
    children: o("div", {
      className: "hatch-space-root",
      "data-hatch-space-root": !0,
      children: o(lb, {})
    })
  })
}));

})();
