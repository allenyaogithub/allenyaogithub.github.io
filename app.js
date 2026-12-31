;(function () {

var lb = Object.defineProperty;
var sb = (t, e, a) => {
  for (var n in e) lb(t, n, {
    get: e[n],
    set: a[n],
    enumerable: !0,
    configurable: !0
  });
};
var Gn = {};
sb(Gn, {
  unstable_now: () => We,
  unstable_IdlePriority: () => sr,
  unstable_ImmediatePriority: () => rr,
  unstable_LowPriority: () => or,
  unstable_NormalPriority: () => Rn,
  unstable_Profiling: () => tp,
  unstable_UserBlockingPriority: () => cr,
  unstable_cancelCallback: () => ur,
  unstable_forceFrameRate: () => ep,
  unstable_getCurrentPriorityLevel: () => dr,
  unstable_next: () => ap,
  unstable_requestPaint: () => fr,
  unstable_runWithPriority: () => np,
  unstable_scheduleCallback: () => Un,
  unstable_shouldYield: () => mr,
  unstable_wrapCallback: () => ip
}, {
  unstable_now: MC => We = MC,
  unstable_IdlePriority: MC => sr = MC,
  unstable_ImmediatePriority: MC => rr = MC,
  unstable_LowPriority: MC => or = MC,
  unstable_NormalPriority: MC => Rn = MC,
  unstable_Profiling: MC => tp = MC,
  unstable_UserBlockingPriority: MC => cr = MC,
  unstable_cancelCallback: MC => ur = MC,
  unstable_forceFrameRate: MC => ep = MC,
  unstable_getCurrentPriorityLevel: MC => dr = MC,
  unstable_next: MC => ap = MC,
  unstable_requestPaint: MC => fr = MC,
  unstable_runWithPriority: MC => np = MC,
  unstable_scheduleCallback: MC => Un = MC,
  unstable_shouldYield: MC => mr = MC,
  unstable_wrapCallback: MC => ip = MC
});
var De = class {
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
var rb = class extends De {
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
  mi = new rb();
var ob = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
  },
  cb = class {
    #t = ob;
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
  ia = new cb();
function Gf(t) {
  setTimeout(t, 0);
}
var Wo = typeof window > "u" || "Deno" in globalThis;
function xt() {}
function Ff(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function gl(t) {
  return typeof t === "number" && t >= 0 && t !== 1 / 0;
}
function Ks(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function Ie(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function ae(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function Qs(t, e) {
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
      if (e.queryHash !== vl(s, e.options)) return !1;
    } else if (!Mn(e.queryKey, s)) return !1;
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
function Ys(t, e) {
  let {
    exact: a,
    status: n,
    predicate: i,
    mutationKey: l
  } = t;
  if (l) {
    if (!e.options.mutationKey) return !1;
    if (a) {
      if (la(e.options.mutationKey) !== la(l)) return !1;
    } else if (!Mn(e.options.mutationKey, l)) return !1;
  }
  if (n && e.state.status !== n) return !1;
  if (i && !i(e)) return !1;
  return !0;
}
function vl(t, e) {
  return (e?.queryKeyHashFn || la)(t);
}
function la(t) {
  return JSON.stringify(t, (e, a) => Io(a) ? Object.keys(a).sort().reduce((n, i) => (n[i] = a[i], n), {}) : a);
}
function Mn(t, e) {
  if (t === e) return !0;
  if (typeof t !== typeof e) return !1;
  if (t && e && typeof t === "object" && typeof e === "object") return Object.keys(e).every(a => Mn(t[a], e[a]));
  return !1;
}
var ub = Object.prototype.hasOwnProperty;
function Xo(t, e, a = 0) {
  if (t === e) return t;
  if (a > 500) return e;
  let n = Rf(t) && Rf(e);
  if (!n && !(Io(t) && Io(e))) return e;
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
      if (c[h] = m, n ? f < l : ub.call(t, h)) d++;
      continue;
    }
    if (m === null || g === null || typeof m !== "object" || typeof g !== "object") {
      c[h] = g;
      continue;
    }
    let A = Xo(m, g, a + 1);
    if (c[h] = A, A === m) d++;
  }
  return l === r && d === l ? t : c;
}
function pi(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let a in t) if (t[a] !== e[a]) return !1;
  return !0;
}
function Rf(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function Io(t) {
  if (!Uf(t)) return !1;
  let e = t.constructor;
  if (e === void 0) return !0;
  let a = e.prototype;
  if (!Uf(a)) return !1;
  if (!a.hasOwnProperty("isPrototypeOf")) return !1;
  if (Object.getPrototypeOf(t) !== Object.prototype) return !1;
  return !0;
}
function Uf(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Lf(t) {
  return new Promise(e => {
    ia.setTimeout(e, t);
  });
}
function yl(t, e, a) {
  if (typeof a.structuralSharing === "function") return a.structuralSharing(t, e);else if (a.structuralSharing !== !1) return Xo(t, e);
  return e;
}
function Jo(t) {
  return t;
}
function Hf(t, e, a = 0) {
  let n = [...t, e];
  return a && n.length > a ? n.slice(1) : n;
}
function qf(t, e, a = 0) {
  let n = [e, ...t];
  return a && n.length > a ? n.slice(0, -1) : n;
}
var Va = Symbol();
function Vs(t, e) {
  if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
  if (!t.queryFn || t.queryFn === Va) return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
  return t.queryFn;
}
function hi(t, e) {
  if (typeof t === "function") return t(...e);
  return !!t;
}
function jf(t, e, a) {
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
var sa = (() => {
  let t = () => Wo;
  return {
    isServer() {
      return t();
    },
    setIsServer(e) {
      t = e;
    }
  };
})();
function bl() {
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
var Kf = Gf;
function db() {
  let t = [],
    e = 0,
    a = r => {
      r();
    },
    n = r => {
      r();
    },
    i = Kf,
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
var W = db();
var fb = class extends De {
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
  gi = new fb();
function mb(t) {
  return Math.min(1000 * 2 ** t, 30000);
}
function $o(t) {
  return (t ?? "online") === "online" ? gi.isOnline() : !0;
}
var Zs = class extends Error {
  constructor(t) {
    super("CancelledError");
    this.revert = t?.revert, this.silent = t?.silent;
  }
};
function Is(t) {
  let e = !1,
    a = 0,
    n,
    i = bl(),
    l = () => i.status !== "pending",
    s = x => {
      if (!l()) {
        let b = new Zs(x);
        m(b), t.onCancel?.(b);
      }
    },
    r = () => {
      e = !0;
    },
    c = () => {
      e = !1;
    },
    d = () => mi.isFocused() && (t.networkMode === "always" || gi.isOnline()) && t.canRun(),
    f = () => $o(t.networkMode) && t.canRun(),
    h = x => {
      if (!l()) n?.(), i.resolve(x);
    },
    m = x => {
      if (!l()) n?.(), i.reject(x);
    },
    g = () => new Promise(x => {
      n = b => {
        if (l() || d()) x(b);
      }, t.onPause?.();
    }).then(() => {
      if (n = void 0, !l()) t.onContinue?.();
    }),
    A = () => {
      if (l()) return;
      let x,
        b = a === 0 ? t.initialPromise : void 0;
      try {
        x = b ?? t.fn();
      } catch (u) {
        x = Promise.reject(u);
      }
      Promise.resolve(x).then(h).catch(u => {
        if (l()) return;
        let p = t.retry ?? (sa.isServer() ? 0 : 3),
          y = t.retryDelay ?? mb,
          w = typeof y === "function" ? y(a, u) : y,
          C = p === !0 || typeof p === "number" && a < p || typeof p === "function" && p(a, u);
        if (e || !C) {
          m(u);
          return;
        }
        a++, t.onFail?.(a, u), Lf(w).then(() => d() ? void 0 : g()).then(() => {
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
var Ws = class {
  #t;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    if (this.clearGcTimeout(), gl(this.gcTime)) this.#t = ia.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime);
  }
  updateGcTime(t) {
    this.gcTime = Math.max(this.gcTime || 0, t ?? (sa.isServer() ? 1 / 0 : 300000));
  }
  clearGcTimeout() {
    if (this.#t !== void 0) ia.clearTimeout(this.#t), this.#t = void 0;
  }
};
function Yf(t) {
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
              jf(A, () => e.signal, () => f = !0);
            },
            m = Vs(e.options, e.fetchOptions),
            g = async (A, x, b) => {
              if (f) return Promise.reject(e.signal.reason);
              if (x == null && A.pages.length) return Promise.resolve(A);
              let p = (() => {
                  let S = {
                    client: e.client,
                    queryKey: e.queryKey,
                    pageParam: x,
                    direction: b ? "backward" : "forward",
                    meta: e.options.meta
                  };
                  return h(S), S;
                })(),
                y = await m(p),
                {
                  maxPages: w
                } = e.options,
                C = b ? qf : Hf;
              return {
                pages: C(A.pages, y, w),
                pageParams: C(A.pageParams, x, w)
              };
            };
          if (i && l.length) {
            let A = i === "backward",
              x = A ? pb : Qf,
              b = {
                pages: l,
                pageParams: s
              },
              u = x(n, b);
            r = await g(b, u, A);
          } else {
            let A = t ?? l.length;
            do {
              let x = c === 0 ? s[0] ?? n.initialPageParam : Qf(n, r);
              if (c > 0 && x == null) break;
              r = await g(r, x), c++;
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
function Qf(t, {
  pages: e,
  pageParams: a
}) {
  let n = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
}
function pb(t, {
  pages: e,
  pageParams: a
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
}
var If = class extends Ws {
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
    this.#s = !1, this.#r = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#l = t.client, this.#n = this.#l.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = Zf(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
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
      let e = Zf(this.options);
      if (e.data !== void 0) this.setState(Vf(e.data, e.dataUpdatedAt)), this.#e = e;
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") this.#n.remove(this);
  }
  setData(t, e) {
    let a = yl(this.state.data, t, this.options);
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
    return this.#i?.cancel(t), e ? e.then(xt).catch(xt) : Promise.resolve();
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
    return this.observers.some(t => ae(t.options.enabled, this) !== !1);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) return !this.isActive();
    return this.options.queryFn === Va || !this.isFetched();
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
    return !Ks(this.state.dataUpdatedAt, t);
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
        let c = Vs(this.options, e),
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
    if ((this.#t === "infinite" ? Yf(this.options.pages) : this.options.behavior)?.onFetch(s, this), this.#a = this.state, this.state.fetchStatus === "idle" || this.state.fetchMeta !== s.fetchOptions?.meta) this.#o({
      type: "fetch",
      meta: s.fetchOptions?.meta
    });
    this.#i = Is({
      initialPromise: e?.initialPromise,
      fn: s.fetchFn,
      onCancel: c => {
        if (c instanceof Zs && c.revert) this.setState({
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
      if (c instanceof Zs) {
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
            ...Po(a.data, this.options),
            fetchMeta: t.meta ?? null
          };
        case "success":
          let n = {
            ...a,
            ...Vf(t.data, t.dataUpdatedAt),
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
    this.state = e(this.state), W.batch(() => {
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
function Po(t, e) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: $o(e.networkMode) ? "fetching" : "paused",
    ...(t === void 0 && {
      error: null,
      status: "pending"
    })
  };
}
function Vf(t, e) {
  return {
    data: t,
    dataUpdatedAt: e ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function Zf(t) {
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
var ec = class extends De {
  constructor(t, e) {
    super();
    this.options = e, this.#t = t, this.#s = null, this.#r = bl(), this.bindMethods(), this.setOptions(e);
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
      if (this.#e.addObserver(this), Wf(this.#e, this.options)) this.#m();else this.updateResult();
      this.#b();
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) this.destroy();
  }
  shouldFetchOnReconnect() {
    return tc(this.#e, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return tc(this.#e, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set(), this.#A(), this.#x(), this.#e.removeObserver(this);
  }
  setOptions(t) {
    let e = this.options,
      a = this.#e;
    if (this.options = this.#t.defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof ae(this.options.enabled, this.#e) !== "boolean") throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
    if (this.#w(), this.#e.setOptions(this.options), e._defaulted && !pi(this.options, e)) this.#t.getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: this.#e,
      observer: this
    });
    let n = this.hasListeners();
    if (n && Xf(this.#e, a, this.options, e)) this.#m();
    if (this.updateResult(), n && (this.#e !== a || ae(this.options.enabled, this.#e) !== ae(e.enabled, this.#e) || Ie(this.options.staleTime, this.#e) !== Ie(e.staleTime, this.#e))) this.#g();
    let i = this.#v();
    if (n && (this.#e !== a || ae(this.options.enabled, this.#e) !== ae(e.enabled, this.#e) || i !== this.#c)) this.#y(i);
  }
  getOptimisticResult(t) {
    let e = this.#t.getQueryCache().build(this.#t, t),
      a = this.createResult(e, t);
    if (gb(this, a)) this.#n = a, this.#i = this.options, this.#l = this.#e.state;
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
    if (!t?.throwOnError) e = e.catch(xt);
    return e;
  }
  #g() {
    this.#A();
    let t = Ie(this.options.staleTime, this.#e);
    if (sa.isServer() || this.#n.isStale || !gl(t)) return;
    let a = Ks(this.#n.dataUpdatedAt, t) + 1;
    this.#d = ia.setTimeout(() => {
      if (!this.#n.isStale) this.updateResult();
    }, a);
  }
  #v() {
    return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(this.#e) : this.options.refetchInterval) ?? !1;
  }
  #y(t) {
    if (this.#x(), this.#c = t, sa.isServer() || ae(this.options.enabled, this.#e) === !1 || !gl(this.#c) || this.#c === 0) return;
    this.#f = ia.setInterval(() => {
      if (this.options.refetchIntervalInBackground || mi.isFocused()) this.#m();
    }, this.#c);
  }
  #b() {
    this.#g(), this.#y(this.#v());
  }
  #A() {
    if (this.#d !== void 0) ia.clearTimeout(this.#d), this.#d = void 0;
  }
  #x() {
    if (this.#f !== void 0) ia.clearInterval(this.#f), this.#f = void 0;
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
      let N = this.hasListeners(),
        G = !N && Wf(t, e),
        M = N && Xf(t, a, e, n);
      if (G || M) f = {
        ...f,
        ...Po(d.data, t.options)
      };
      if (e._optimisticResults === "isRestoring") f.fetchStatus = "idle";
    }
    let {
      error: g,
      errorUpdatedAt: A,
      status: x
    } = f;
    m = f.data;
    let b = !1;
    if (e.placeholderData !== void 0 && m === void 0 && x === "pending") {
      let N;
      if (i?.isPlaceholderData && e.placeholderData === s?.placeholderData) N = i.data, b = !0;else N = typeof e.placeholderData === "function" ? e.placeholderData(this.#p?.state.data, this.#p) : e.placeholderData;
      if (N !== void 0) x = "success", m = yl(i?.data, N, e), h = !0;
    }
    if (e.select && m !== void 0 && !b) if (i && m === l?.data && e.select === this.#u) m = this.#o;else try {
      this.#u = e.select, m = e.select(m), m = yl(i?.data, m, e), this.#o = m, this.#s = null;
    } catch (N) {
      this.#s = N;
    }
    if (this.#s) g = this.#s, m = this.#o, A = Date.now(), x = "error";
    let u = f.fetchStatus === "fetching",
      p = x === "pending",
      y = x === "error",
      w = p && u,
      C = m !== void 0,
      E = {
        status: x,
        fetchStatus: f.fetchStatus,
        isPending: p,
        isSuccess: x === "success",
        isError: y,
        isInitialLoading: w,
        isLoading: w,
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
        isLoadingError: y && !C,
        isPaused: f.fetchStatus === "paused",
        isPlaceholderData: h,
        isRefetchError: y && C,
        isStale: ac(t, e),
        refetch: this.refetch,
        promise: this.#r,
        isEnabled: ae(e.enabled, t) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      let N = E.data !== void 0,
        G = E.status === "error" && !N,
        M = R => {
          if (G) R.reject(E.error);else if (N) R.resolve(E.data);
        },
        F = () => {
          let R = this.#r = E.promise = bl();
          M(R);
        },
        j = this.#r;
      switch (j.status) {
        case "pending":
          if (t.queryHash === a.queryHash) M(j);
          break;
        case "fulfilled":
          if (G || E.data !== j.value) F();
          break;
        case "rejected":
          if (!G || E.error !== j.reason) F();
          break;
      }
    }
    return E;
  }
  updateResult() {
    let t = this.#n,
      e = this.createResult(this.#e, this.options);
    if (this.#l = this.#e.state, this.#i = this.options, this.#l.data !== void 0) this.#p = this.#e;
    if (pi(e, t)) return;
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
    W.batch(() => {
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
function hb(t, e) {
  return ae(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && ae(e.retryOnMount, t) === !1);
}
function Wf(t, e) {
  return hb(t, e) || t.state.data !== void 0 && tc(t, e, e.refetchOnMount);
}
function tc(t, e, a) {
  if (ae(e.enabled, t) !== !1 && Ie(e.staleTime, t) !== "static") {
    let n = typeof a === "function" ? a(t) : a;
    return n === "always" || n !== !1 && ac(t, e);
  }
  return !1;
}
function Xf(t, e, a, n) {
  return (t !== e || ae(n.enabled, t) === !1) && (!a.suspense || t.state.status !== "error") && ac(t, a);
}
function ac(t, e) {
  return ae(e.enabled, t) !== !1 && t.isStaleByTime(Ie(e.staleTime, t));
}
function gb(t, e) {
  if (!pi(t.getCurrentResult(), e)) return !0;
  return !1;
}
var Jf = class extends Ws {
  #t;
  #e;
  #a;
  #n;
  constructor(t) {
    super();
    this.#t = t.client, this.mutationId = t.mutationId, this.#a = t.mutationCache, this.#e = [], this.state = t.state || nc(), this.setOptions(t.options), this.scheduleGc();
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
    this.#n = Is({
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
    this.state = e(this.state), W.batch(() => {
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
function nc() {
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
var Al = class extends De {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Set(), this.#e = new Map(), this.#a = 0;
  }
  #t;
  #e;
  #a;
  build(t, e, a) {
    let n = new Jf({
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
    let e = Xs(t);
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
      let e = Xs(t);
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
    let e = Xs(t);
    if (typeof e === "string") {
      let n = this.#e.get(e)?.find(i => i.state.status === "pending");
      return !n || n === t;
    } else return !0;
  }
  runNext(t) {
    let e = Xs(t);
    if (typeof e === "string") return this.#e.get(e)?.find(n => n !== t && n.state.isPaused)?.continue() ?? Promise.resolve();else return Promise.resolve();
  }
  clear() {
    W.batch(() => {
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
    return this.getAll().find(a => Ys(e, a));
  }
  findAll(t = {}) {
    return this.getAll().filter(e => Ys(t, e));
  }
  notify(t) {
    W.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  resumePausedMutations() {
    let t = this.getAll().filter(e => e.state.isPaused);
    return W.batch(() => Promise.all(t.map(e => e.continue().catch(xt))));
  }
};
function Xs(t) {
  return t.options.scope?.id;
}
var ic = class extends De {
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
    if (this.options = this.#t.defaultMutationOptions(t), !pi(this.options, e)) this.#t.getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: this.#a,
      observer: this
    });
    if (e?.mutationKey && this.options.mutationKey && la(e.mutationKey) !== la(this.options.mutationKey)) this.reset();else if (this.#a?.state.status === "pending") this.#a.setOptions(this.options);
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
    let t = this.#a?.state ?? nc();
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
    W.batch(() => {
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
var xl = class extends De {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Map();
  }
  #t;
  build(t, e, a) {
    let n = e.queryKey,
      i = e.queryHash ?? vl(n, e),
      l = this.get(i);
    if (!l) l = new If({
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
    W.batch(() => {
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
    return this.getAll().find(a => Qs(e, a));
  }
  findAll(t = {}) {
    let e = this.getAll();
    return Object.keys(t).length > 0 ? e.filter(a => Qs(t, a)) : e;
  }
  notify(t) {
    W.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  onFocus() {
    W.batch(() => {
      this.getAll().forEach(t => {
        t.onFocus();
      });
    });
  }
  onOnline() {
    W.batch(() => {
      this.getAll().forEach(t => {
        t.onOnline();
      });
    });
  }
};
var lc = class {
  #t;
  #e;
  #a;
  #n;
  #l;
  #i;
  #r;
  #s;
  constructor(t = {}) {
    this.#t = t.queryCache || new xl(), this.#e = t.mutationCache || new Al(), this.#a = t.defaultOptions || {}, this.#n = new Map(), this.#l = new Map(), this.#i = 0;
  }
  mount() {
    if (this.#i++, this.#i !== 1) return;
    this.#r = mi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onFocus();
    }), this.#s = gi.subscribe(async t => {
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
      s = Ff(e, l);
    if (s === void 0) return;
    return this.#t.build(this, n).setData(s, {
      ...a,
      manual: !0
    });
  }
  setQueriesData(t, e, a) {
    return W.batch(() => this.#t.findAll(t).map(({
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
    W.batch(() => {
      e.findAll(t).forEach(a => {
        e.remove(a);
      });
    });
  }
  resetQueries(t, e) {
    let a = this.#t;
    return W.batch(() => (a.findAll(t).forEach(n => {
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
      n = W.batch(() => this.#t.findAll(t).map(i => i.cancel(a)));
    return Promise.all(n).then(xt).catch(xt);
  }
  invalidateQueries(t, e = {}) {
    return W.batch(() => {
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
      n = W.batch(() => this.#t.findAll(t).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
        let l = i.fetch(void 0, a);
        if (!a.throwOnError) l = l.catch(xt);
        return i.state.fetchStatus === "paused" ? Promise.resolve() : l;
      }));
    return Promise.all(n).then(xt);
  }
  fetchQuery(t) {
    let e = this.defaultQueryOptions(t);
    if (e.retry === void 0) e.retry = !1;
    let a = this.#t.build(this, e);
    return a.isStaleByTime(Ie(e.staleTime, a)) ? a.fetch(e) : Promise.resolve(a.state.data);
  }
  prefetchQuery(t) {
    return this.fetchQuery(t).then(xt).catch(xt);
  }
  fetchInfiniteQuery(t) {
    return t._type = "infinite", this.fetchQuery(t);
  }
  prefetchInfiniteQuery(t) {
    return this.fetchInfiniteQuery(t).then(xt).catch(xt);
  }
  ensureInfiniteQueryData(t) {
    return t._type = "infinite", this.ensureQueryData(t);
  }
  resumePausedMutations() {
    if (gi.isOnline()) return this.#e.resumePausedMutations();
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
    this.#n.set(la(t), {
      queryKey: t,
      defaultOptions: e
    });
  }
  getQueryDefaults(t) {
    let e = [...this.#n.values()],
      a = {};
    return e.forEach(n => {
      if (Mn(t, n.queryKey)) Object.assign(a, n.defaultOptions);
    }), a;
  }
  setMutationDefaults(t, e) {
    this.#l.set(la(t), {
      mutationKey: t,
      defaultOptions: e
    });
  }
  getMutationDefaults(t) {
    let e = [...this.#l.values()],
      a = {};
    return e.forEach(n => {
      if (Mn(t, n.mutationKey)) Object.assign(a, n.defaultOptions);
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
    if (!e.queryHash) e.queryHash = vl(e.queryKey, e);
    if (e.refetchOnReconnect === void 0) e.refetchOnReconnect = e.networkMode !== "always";
    if (e.throwOnError === void 0) e.throwOnError = !!e.suspense;
    if (!e.networkMode && e.persister) e.networkMode = "offlineFirst";
    if (e.queryFn === Va) e.enabled = !1;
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
var vb = Symbol.for("react.strict_mode");
var yb = Symbol.for("react.consumer"),
  bb = Symbol.for("react.context");
var $f = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  Ab = Object.assign,
  Pf = {};
function wl(t, e, a) {
  this.props = t, this.context = e, this.refs = Pf, this.updater = a || $f;
}
wl.prototype.isReactComponent = {};
wl.prototype.setState = function (t, e) {
  if (typeof t !== "object" && typeof t !== "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, t, e, "setState");
};
wl.prototype.forceUpdate = function (t) {
  this.updater.enqueueForceUpdate(this, t, "forceUpdate");
};
function tm() {}
tm.prototype = wl.prototype;
function em(t, e, a) {
  this.props = t, this.context = e, this.refs = Pf, this.updater = a || $f;
}
var sc = em.prototype = new tm();
sc.constructor = em;
Ab(sc, wl.prototype);
sc.isPureReactComponent = !0;
var Za = {
  H: null,
  A: null,
  T: null,
  S: null
};
var rc = vb;
var Js = Za;
var va = function (t) {
  return t = {
    $$typeof: bb,
    _currentValue: t,
    _currentValue2: t,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  }, t.Provider = t, t.Consumer = {
    $$typeof: yb,
    _context: t
  }, t;
};
var Ne = function (t, e) {
    return Za.H.useCallback(t, e);
  },
  ya = function (t) {
    return Za.H.useContext(t);
  };
var tt = function (t, e) {
  return Za.H.useEffect(t, e);
};
var zn = function (t, e) {
  return Za.H.useMemo(t, e);
};
var kt = function (t) {
    return Za.H.useRef(t);
  },
  O = function (t) {
    return Za.H.useState(t);
  },
  vi = function (t, e, a) {
    return Za.H.useSyncExternalStore(t, e, a);
  };
var oc = "19.2.5";
var xb = Symbol.for("react.transitional.element"),
  wb = Symbol.for("react.fragment");
function am(t, e, a) {
  var n = null;
  if (a !== void 0 && (n = "" + a), e.key !== void 0 && (n = "" + e.key), "key" in e) {
    a = {};
    for (var i in e) i !== "key" && (a[i] = e[i]);
  } else a = e;
  return e = a.ref, {
    $$typeof: xb,
    type: t,
    key: n,
    ref: e !== void 0 ? e : null,
    props: a
  };
}
var Ut = wb,
  o = am,
  v = am;
var cc = va(void 0),
  ge = t => {
    let e = ya(cc);
    if (t) return t;
    if (!e) throw Error("No QueryClient set, use QueryClientProvider to set one");
    return e;
  },
  uc = ({
    client: t,
    children: e
  }) => (tt(() => (t.mount(), () => {
    t.unmount();
  }), [t]), o(cc.Provider, {
    value: t,
    children: e
  }));
function Cb() {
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
var Sb = va(Cb()),
  nm = () => ya(Sb);
var im = (t, e, a) => {
    let n = a?.state.error && typeof t.throwOnError === "function" ? hi(t.throwOnError, [a.state.error, a]) : t.throwOnError;
    if (t.suspense || t.experimental_prefetchInRender || n) {
      if (!e.isReset()) t.retryOnMount = !1;
    }
  },
  lm = t => {
    tt(() => {
      t.clearReset();
    }, [t]);
  },
  sm = ({
    result: t,
    errorResetBoundary: e,
    throwOnError: a,
    query: n,
    suspense: i
  }) => t.isError && !e.isReset() && !t.isFetching && n && (i && t.data === void 0 || hi(a, [t.error, n]));
var rm = va(!1),
  om = () => ya(rm),
  f1 = rm.Provider;
var cm = t => {
    if (t.suspense) {
      let a = i => i === "static" ? i : Math.max(i ?? 1000, 1000),
        n = t.staleTime;
      if (t.staleTime = typeof n === "function" ? (...i) => a(n(...i)) : a(n), typeof t.gcTime === "number") t.gcTime = Math.max(t.gcTime, 1000);
    }
  },
  um = (t, e) => t.isLoading && t.isFetching && !e,
  dm = (t, e) => t?.suspense && e.isPending,
  dc = (t, e, a) => e.fetchOptimistic(t).catch(() => {
    a.clearReset();
  });
function fm(t, e, a) {
  let n = om(),
    i = nm(),
    l = ge(a),
    s = l.defaultQueryOptions(t);
  l.getDefaultOptions().queries?._experimental_beforeQuery?.(s);
  let r = l.getQueryCache().get(s.queryHash);
  s._optimisticResults = n ? "isRestoring" : "optimistic", cm(s), im(s, i, r), lm(i);
  let c = !l.getQueryCache().get(s.queryHash),
    [d] = O(() => new e(l, s)),
    f = d.getOptimisticResult(s),
    h = !n && t.subscribed !== !1;
  if (vi(Ne(m => {
    let g = h ? d.subscribe(W.batchCalls(m)) : xt;
    return d.updateResult(), g;
  }, [d, h]), () => d.getCurrentResult(), () => d.getCurrentResult()), tt(() => {
    d.setOptions(s);
  }, [s, d]), dm(s, f)) throw dc(s, d, i);
  if (sm({
    result: f,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: r,
    suspense: s.suspense
  })) throw f.error;
  if (l.getDefaultOptions().queries?._experimental_afterQuery?.(s, f), s.experimental_prefetchInRender && !sa.isServer() && um(f, n)) (c ? dc(s, d, i) : r?.promise)?.catch(xt).finally(() => {
    d.updateResult();
  });
  return !s.notifyOnChangeProps ? d.trackResult(f) : f;
}
function ft(t, e) {
  return fm(t, ec, e);
}
function Qt(t, e) {
  let a = ge(e),
    [n] = O(() => new ic(a, t));
  tt(() => {
    n.setOptions(t);
  }, [n, t]);
  let i = vi(Ne(s => n.subscribe(W.batchCalls(s)), [n]), () => n.getCurrentResult(), () => n.getCurrentResult()),
    l = Ne((s, r) => {
      n.mutate(s, r).catch(xt);
    }, [n]);
  if (i.error && hi(n.options.throwOnError, [i.error])) throw i.error;
  return {
    ...i,
    mutate: l,
    mutateAsync: i.mutate
  };
}
var mm, pm;
function fc(t) {
  pm = t;
}
function Eb(t) {
  if (t !== null && typeof t === "object" && t.name === "SpaceActionError") {
    let e = t.message;
    if (typeof e === "string" && e.length > 0) return e;
  }
  return "Something went wrong. Please try again.";
}
function hm(t) {
  if (typeof document > "u" || document.body === null) return;
  let e = Eb(t),
    a;
  try {
    a = pm?.(t, e);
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
  n.textContent = a ?? e, n.hidden = !1, clearTimeout(mm), mm = setTimeout(() => {
    if (n !== null) n.hidden = !0;
  }, 6000);
}
var vm = ["light", "dark"],
  Bb = ["blue", "green", "red", "purple", "pink", "orange", "monochrome"];
function mc(t, e) {
  return typeof e === "string" && t.includes(e);
}
function _b(t) {
  if (t == null || typeof t !== "object") return null;
  let e = t;
  if (e.type !== "hatch:space:theme" || e.version !== 1) return null;
  if (!mc(vm, e.colorScheme) || !mc(Bb, e.accentColor)) return null;
  return {
    colorScheme: e.colorScheme,
    accentColor: e.accentColor
  };
}
function pc(t) {
  let e = t.dataset.hatchColorScheme,
    a = mc(vm, e) ? e === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  t.classList.toggle("dark", a);
}
function Db(t, e) {
  e.dataset.hatchColorScheme = t.colorScheme, e.dataset.hatchAccent = t.accentColor, pc(e);
}
var gm = !1;
function ym() {
  if (gm || typeof window > "u") return;
  let t = document.documentElement;
  if (!t.hasAttribute("data-hatch-host-theme")) return;
  if (gm = !0, window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => pc(t)), window.parent !== window) window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    let a = _b(e.data);
    if (a == null) return;
    Db(a, t);
  });
  pc(t);
}
var bm = !1;
function Nb(t) {
  let e = t;
  while (e) {
    if (parseFloat(window.getComputedStyle(e).opacity) === 0) return !0;
    e = e.parentElement;
  }
  return !1;
}
function Cl(t) {
  if (!(t instanceof HTMLElement) || !t.isConnected) return !1;
  if (t.closest('[aria-hidden="true"], [inert]') !== null) return !1;
  let e = window.getComputedStyle(t);
  if (e.display === "none" || e.visibility === "hidden" || Nb(t)) return !1;
  let a = t.getBoundingClientRect();
  return a.width >= 1 && a.height >= 1;
}
function $s(t) {
  return t === "hidden" || t === "clip" || t === "auto" || t === "scroll";
}
function kb(t) {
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
function hc(t) {
  if (!(t instanceof HTMLDialogElement) || !t.open) return !1;
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
function Ob(t) {
  let e = t.getBoundingClientRect(),
    a = 0,
    n = 0,
    {
      innerWidth: i,
      innerHeight: l
    } = window;
  if (!hc(t)) {
    let s = window.getComputedStyle(t).position === "fixed",
      r = t.parentElement;
    while (r && r !== document.body && r !== document.documentElement) {
      let c = window.getComputedStyle(r),
        d = hc(r);
      if (s) {
        if (d) break;
        if (!kb(c)) {
          r = r.parentElement;
          continue;
        }
        s = !1;
      }
      if ($s(c.overflowX) || $s(c.overflowY)) {
        let f = r.getBoundingClientRect();
        if ($s(c.overflowX)) a = Math.max(a, f.left), i = Math.min(i, f.right);
        if ($s(c.overflowY)) n = Math.max(n, f.top), l = Math.min(l, f.bottom);
      }
      if (d) break;
      if (c.position === "fixed") s = !0;
      r = r.parentElement;
    }
  }
  if (i <= a || l <= n) return !1;
  return e.right > a && e.left < i && e.bottom > n && e.top < l;
}
function yi(t) {
  return Cl(t) && Ob(t);
}
function Am(t) {
  if (!yi(t)) return !1;
  return window.getComputedStyle(t).pointerEvents !== "none";
}
function wm(t) {
  if (!Cl(t)) return !1;
  if (window.getComputedStyle(t).pointerEvents === "none") return !1;
  if (t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true") return !1;
  return !0;
}
function Tb(t) {
  return t.hasAttribute("data-base-ui-focusable") || t.hasAttribute("data-floating-ui-focusable") || t.hasAttribute("data-popup") || t.closest("[data-base-ui-portal], [data-floating-ui-portal]") !== null || t.querySelector("[data-base-ui-focusable], [data-floating-ui-focusable]") !== null;
}
function gc(t) {
  if (!Am(t) || Tb(t)) return !1;
  if (t instanceof HTMLDialogElement) {
    if (!hc(t)) return !1;
  } else if (t.getAttribute("aria-modal") !== "true") return !1;
  let e = t.getBoundingClientRect();
  if (e.width < 140 || e.height < 64) return !1;
  let a = Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (a.length > 0 && !a.some(Am)) return !1;
  return !0;
}
function Mb() {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]')).filter(gc);
}
function Cm(t) {
  return Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(Cl);
}
function xm(t) {
  let e = document.activeElement;
  if (t.contains(e)) return;
  let a = t.querySelector("[autofocus]");
  if (a && Cl(a)) {
    a.focus();
    return;
  }
  let n = Cm(t).filter(wm),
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
function zb(t) {
  if (!gc(t) || t instanceof HTMLDialogElement) return;
  let e = t.querySelector('[data-dismiss="modal"]');
  if (e && Cl(e)) e.click();
}
function Sm() {
  if (bm || typeof window > "u" || typeof document > "u") return;
  bm = !0;
  let t = window.scrollTo.bind(window);
  window.scrollTo = (...x) => {
    let b = document.querySelector("[data-generated-space-root]");
    if (b instanceof HTMLElement && b.scrollHeight > b.clientHeight && document.documentElement.scrollHeight <= window.innerHeight + 2) {
      if (x.length === 1 && typeof x[0] === "object" && x[0] !== null) {
        b.scrollTo(x[0]);
        return;
      }
      if (x.length >= 2 && typeof x[0] === "number" && typeof x[1] === "number") {
        b.scrollTo(x[0], x[1]);
        return;
      }
    }
    if (x.length === 1 && typeof x[0] === "object" && x[0] !== null) t(x[0]);else if (x.length >= 2 && typeof x[0] === "number" && typeof x[1] === "number") t(x[0], x[1]);
  };
  let e = [],
    a = null,
    n = [],
    i = !1,
    l = () => {
      for (let x of n) delete x.dataset.hatchFocusVisible;
      n = [];
    },
    s = x => {
      if (l(), !(x instanceof HTMLInputElement) || x.type !== "file") return;
      let b = !1;
      try {
        b = x.matches(":focus-visible");
      } catch {
        b = !1;
      }
      if (!b || !x.labels) return;
      for (let u of Array.from(x.labels)) if (yi(u) && !u.contains(x)) u.dataset.hatchFocusVisible = "1", n.push(u);
    },
    r = x => {
      s(x.target);
      let b = document.activeElement;
      if (b instanceof HTMLElement && b !== document.body && b !== document.documentElement && b.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = b;
    },
    c = x => {
      let b = x.target;
      if (b instanceof Element) {
        let p = b.closest('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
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
      let x = Mb(),
        b = new Set(x);
      for (let y = e.length - 1; y >= 0; y--) {
        let w = e[y];
        if (!w) continue;
        if (!b.has(w.element)) {
          e.splice(y, 1);
          let C = document.activeElement;
          if ((!C || C === document.body || C === document.documentElement || !C.isConnected) && w.opener && wm(w.opener)) w.opener.focus({
            preventScroll: !0
          });
        }
      }
      let u = new Set(e.map(y => y.element));
      for (let y of x) if (!u.has(y)) {
        let w = document.activeElement,
          C = w instanceof HTMLElement && w !== document.body && w !== document.documentElement && !y.contains(w) ? w : a && !y.contains(a) ? a : null;
        e.push({
          element: y,
          opener: C
        }), window.requestAnimationFrame(() => {
          if (gc(y)) xm(y);
        });
      }
      (y => {
        let w = window.innerHeight;
        if (w < 200) return;
        let C = new Set();
        for (let S of y) {
          let E = S.classList.contains("fixed") ? Array.from(S.children).find(F => F instanceof HTMLElement && F.matches("div, form, section, article") && !F.classList.contains("absolute") && F.getAttribute("aria-hidden") !== "true" && yi(F)) : S;
          if (!E) continue;
          if (C.add(E), E.dataset.hatchDialogScroll === "1") delete E.dataset.hatchDialogScroll;
          let G = window.getComputedStyle(E);
          if (!(G.overflowY === "auto" || G.overflowY === "scroll") && E.getBoundingClientRect().height > w + 2) E.dataset.hatchDialogScroll = "1";
        }
        for (let S of Array.from(document.querySelectorAll('[data-hatch-dialog-scroll="1"]'))) if (S instanceof HTMLElement && !C.has(S)) delete S.dataset.hatchDialogScroll;
      })(x);
    },
    f = () => {
      let x = window.innerHeight;
      if (x < 320) return;
      let b = document.querySelectorAll('[class*="sticky"], [data-hatch-unstick="1"]');
      for (let u of Array.from(b)) {
        if (!(u instanceof HTMLElement) || !u.isConnected) continue;
        if (u.matches("header, nav, thead, tr, th, footer") || u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') !== null) continue;
        if (u.dataset.hatchUnstick === "1") delete u.dataset.hatchUnstick;
        let y = window.getComputedStyle(u);
        if (y.position !== "sticky") continue;
        if (y.top === "auto") continue;
        let w = Number.parseFloat(y.top);
        if (!Number.isFinite(w)) continue;
        let C = Math.max(0, w),
          S = u.getBoundingClientRect().height;
        if (!((y.overflowY === "auto" || y.overflowY === "scroll") && u.scrollHeight > u.clientHeight + 2) && S > x - C + 2) u.dataset.hatchUnstick = "1";
      }
    },
    h = () => {
      let x = new Set();
      for (let b of Array.from(document.querySelectorAll("table"))) {
        if (!(b instanceof HTMLTableElement) || !b.isConnected || !yi(b)) continue;
        let u = b.parentElement;
        if (!(u instanceof HTMLElement) || u === document.body || u === document.documentElement || x.has(u)) continue;
        if (u.dataset.hatchTableScroll === "1") delete u.dataset.hatchTableScroll;
        let y = window.getComputedStyle(u);
        if (!(y.overflowX === "auto" || y.overflowX === "scroll") && b.scrollWidth > u.clientWidth + 2) u.dataset.hatchTableScroll = "1", x.add(u);
      }
      for (let b of Array.from(document.querySelectorAll('[data-hatch-table-scroll="1"]'))) if (b instanceof HTMLElement && !x.has(b)) delete b.dataset.hatchTableScroll;
    },
    m = () => {
      if (i) return;
      i = !0, window.requestAnimationFrame(() => {
        i = !1, d(), f(), h();
      });
    };
  window.addEventListener("resize", m, {
    passive: !0
  }), document.addEventListener("keydown", x => {
    if (x.key !== "Tab") return;
    d();
    let b = e[e.length - 1];
    if (!b || !yi(b.element)) return;
    let u = b.element,
      p = Cm(u),
      y = p[0],
      w = p[p.length - 1];
    if (!y || !w) {
      x.preventDefault(), xm(u);
      return;
    }
    let C = document.activeElement;
    if (!C || !u.contains(C) || C === u) x.preventDefault(), (x.shiftKey ? w : y).focus();else if (x.shiftKey && C === y) x.preventDefault(), w.focus();else if (!x.shiftKey && C === w) x.preventDefault(), y.focus();
  }, !0), document.addEventListener("keydown", x => {
    if (x.key !== "Escape" || x.defaultPrevented) return;
    d();
    let b = e[e.length - 1];
    if (!b || !yi(b.element)) return;
    let u = b.element;
    window.setTimeout(() => {
      zb(u), d();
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
class vc extends xl {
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
    W.batch(() => {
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
    if (e.queryFn === void 0 || e.queryFn === Va || l === !1) return n;
    if ((typeof e.initialData === "function" ? e.initialData() : e.initialData) !== void 0) return i.coversInitialData = !0, n.invalidate(), n;
    return this.remove(n), super.build(t, e, a);
  }
}
function Em(t) {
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
    message: Gb(n)
  }));
}
function Bm(t) {
  return [...new Set(t.map(e => e.message))].join(`
`);
}
function Gb(t) {
  let e = typeof t.message === "string" ? t.message.trim() : "";
  return e.length === 0 ? "This value is invalid." : e;
}
var yc = 15000,
  _m = 300000,
  Rb = 2000,
  Ub = new Set([401, 403, 404]);
function Dm(t) {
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
    h = w => {
      for (let C of [...f]) C(w);
    },
    m = () => typeof document > "u" || document.visibilityState !== "hidden",
    g = () => {
      if (d != null) clearTimeout(d), d = null;
      if (a || f.size === 0 || !m()) return;
      d = setTimeout(() => {
        d = null, y().finally(g);
      }, n ?? yc);
    },
    A = w => {
      n = null, l = !0;
      let C = w.present.map(({
          since_ms: F,
          ...j
        }) => ({
          ...j,
          sinceMs: F
        })),
        S = {
          you: w.you,
          host: w.host,
          present: C
        },
        E = e,
        N = E != null && JSON.stringify(E) === JSON.stringify(S);
      if (!N) e = S;
      i = w.cursor;
      let G = [];
      if (E != null) {
        let F = new Map(E.present.map(R => [R.id, R])),
          j = new Map(C.map(R => [R.id, R]));
        for (let R of C) if (!F.has(R.id)) G.push({
          type: "join",
          person: R
        });
        for (let R of E.present) if (!j.has(R.id)) G.push({
          type: "leave",
          person: R
        });
      }
      let M = w.resync === !0 || s;
      s = !1;
      for (let F of w.changes) {
        if (F.call_id != null && t.isKnownCall(F.call_id)) continue;
        M = !0, G.push({
          type: "change",
          by: F.by,
          atMs: F.at_ms
        });
      }
      if (M) t.refresh();
      if (G.length === 0 && !N) h();
      for (let F of G) h(F);
    },
    x = () => (a = !0, e = null, h(), null),
    b = () => {
      if (n = Math.min((n ?? yc) * 2, _m), c = Date.now() + n, i = null, s = l, e != null) e = null, h();
      return null;
    },
    u = w => (n = Math.min(Math.max((n ?? yc) * 2, w ?? 0), _m), c = Date.now() + n, e),
    p = async () => {
      let w = new URL(globalThis.location?.href ?? "https://hatch.invalid/");
      w.hash = "", w.search = "";
      let C = new URL(i == null ? "./_viewer" : `./_viewer/${encodeURIComponent(i)}`, w),
        S;
      try {
        S = await globalThis.fetch(C.toString(), {
          headers: {
            accept: "application/json"
          }
        });
      } catch {
        return e;
      }
      let E = await S.json().catch(() => null);
      if (S.ok && E?.ok !== !0) return x();
      if (!S.ok) {
        let N = E?.error?.code;
        if (N === "peer_operation_unavailable") return b();
        if (S.status === 429 || S.status >= 500) return u(bc(S));
        if (typeof N !== "string") return e;
        if (Ub.has(S.status)) return l ? b() : x();
        return e;
      }
      return A(E?.result), e;
    },
    y = () => {
      if (a) return Promise.resolve(null);
      if (r == null && Date.now() < c) return Promise.resolve(e);
      return r ??= p().catch(() => e).finally(() => {
        r = null, c = Math.max(c, Date.now() + Rb);
      }), r;
    };
  if (typeof document < "u") document.addEventListener("visibilitychange", () => {
    if (f.size > 0 && m()) y().finally(g);else g();
  });
  return {
    get: y,
    current: () => e,
    subscribe(w) {
      if (f.add(w), f.size === 1) y().finally(g);
      return () => {
        f.delete(w), g();
      };
    }
  };
}
function bc(t) {
  let e = t.headers.get("retry-after");
  if (e == null) return;
  let a = Number(e);
  if (Number.isFinite(a)) return Math.max(0, a * 1000);
  let n = Date.parse(e);
  if (Number.isFinite(n)) return Math.max(0, n - Date.now());
  return;
}
class ba extends Error {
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
var Fb = new Set([400, 401, 403, 404, 409, 413, 415, 422]),
  Lb = 3,
  Hb = 1000,
  Nm = 30000,
  Cc = !0;
function qb(t, e) {
  if (e instanceof ba && Fb.has(e.status)) return !1;
  return e instanceof ba && e.retrySafe && t < Lb;
}
function jb(t, e) {
  let a = Math.min(Nm, Hb * 2 ** t);
  return (e instanceof ba && e.retryAfterMs != null ? Math.min(Nm, Math.max(0, e.retryAfterMs)) : 0) + Math.random() * a;
}
var Sl = new vc(),
  ve = new lc({
    queryCache: Sl,
    mutationCache: new Al({
      onSuccess: (t, e, a, n) => {
        if (n.meta?.skipAutoInvalidate === !0) return;
        if (n.options.onSuccess === void 0 && n.options.onSettled === void 0) Qm("all"), Bl();else Bl({
          refetchType: "none"
        });
      },
      onError: (t, e, a, n) => {
        if (Cc && n.options.onError === void 0 && n.options.onSettled === void 0) hm(t);
      }
    }),
    defaultOptions: {
      queries: {
        retry: qb,
        retryDelay: jb,
        staleTime: 30000,
        refetchOnWindowFocus: !1,
        persister: Sl.startRead,
        networkMode: "online"
      }
    }
  });
ve.getMutationCache().subscribe(t => {
  if (t.type === "updated" && t.action.type === "success" && t.mutation.meta?.skipAutoInvalidate !== !0) Sl.dropUnused();
});
var km = "__hatchAuditSettle";
function Kb(t = ve) {
  if (typeof window > "u") return;
  let e = window;
  if (typeof e[km] === "function") return;
  e[km] = () => t.isFetching() + t.isMutating();
}
Kb();
ym();
Sm();
var Qb = "hatch:space:query-invalidated",
  Yb = "hatch:space-action-auth-refresh-required",
  Vb = "hatch:space-action-auth-refresh-result",
  Zb = "hatch:space-unavailable",
  qm = "space_unavailable",
  Ib = ["notary_missing", "notary_expired", "notary_invalid", "credential_stale"],
  Wb = 1e4,
  jm = 1000,
  Km = 30000,
  Xb = 30000;
function Jb(t) {
  return typeof t === "object" && t != null && t.type === Qb;
}
function $b(t) {
  return Ib.includes(t);
}
function Pb(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return $b(e.code);
}
function Om(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return e.code === qm;
}
function Tm(t, e) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Yb,
    reason: t,
    requestId: e
  }, "*"), !0;
}
function t0(t) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Zb,
    reason: qm,
    actionCallId: t
  }, "*"), !0;
}
function e0(t, e) {
  return typeof t === "object" && t != null && t.type === Vb && t.requestId === e;
}
function a0() {
  return `refresh-${Zm()}`;
}
function n0(t) {
  let e = a0(),
    a = typeof window > "u" ? null : window;
  if (a == null || a.parent === a || typeof a.addEventListener !== "function" || typeof a.removeEventListener !== "function") return Tm(t, e), Promise.reject(Error("space action auth refresh is unavailable"));
  return new Promise((n, i) => {
    let l = a.setTimeout(() => {
        s(), i(Error("space action auth refresh timed out"));
      }, Wb),
      s = () => {
        a.clearTimeout(l), a.removeEventListener("message", r);
      },
      r = c => {
        if (c.source !== a.parent) return;
        if (!e0(c.data, e)) return;
        if (s(), c.data.ok === !0) {
          n(c.data);
          return;
        }
        let d = typeof c.data.error === "string" && c.data.error.length > 0 ? c.data.error : "space action auth refresh failed";
        i(Error(d));
      };
    if (a.addEventListener("message", r), !Tm(t, e)) s(), i(Error("space action auth refresh is unavailable"));
  });
}
function i0(t, e) {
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
function l0(t) {
  let e = t.payload?.queryKeys;
  if (!Array.isArray(e)) return null;
  return e.filter(a => Array.isArray(a));
}
var bi = new Map(),
  tr = new Map(),
  Ac = !1,
  El = [];
function _l() {
  return Date.now();
}
function Sc(t) {
  let e = t - Xb;
  while (!0) {
    let a = El[0];
    if (a == null || a.tsMs >= e) break;
    El.shift();
  }
}
function s0(t, e) {
  if (Object.is(t, e)) return !0;
  try {
    return JSON.stringify(t) === JSON.stringify(e);
  } catch {
    return !1;
  }
}
function Mm(t, e) {
  if (e.length > t.length) return !1;
  return e.every((a, n) => s0(a, t[n]));
}
function r0(t, e) {
  return Mm(t, e) || Mm(e, t);
}
function o0(t) {
  let [e] = t;
  if (e == null) return "all";
  if (Array.isArray(e)) return e;
  if (typeof e === "object" && e != null && "queryKey" in e && Array.isArray(e.queryKey)) return e.queryKey;
  return "all";
}
function Qm(t) {
  let e = _l();
  Sc(e), El.push({
    target: t,
    tsMs: e
  });
}
function zm(t, e) {
  let a = _l();
  return Sc(a), El.some(n => n.tsMs >= e && (n.target === "all" || r0(t, n.target)));
}
function Gm(t) {
  let e = _l();
  return Sc(e), El.some(a => a.tsMs >= t);
}
function c0(t) {
  let e = _l();
  if (bi.set(t, e), typeof window > "u") return;
  window.setTimeout(() => {
    if (bi.get(t) === e) bi.delete(t);
  }, Km);
}
function u0(t) {
  let e = _l();
  for (let [a, n] of tr) if (e - n > Km * 2) tr.delete(a);
  tr.set(t, e);
}
function Rm(t) {
  if (Ac) return;
  Ac = !0, ve.cancelQueries(), t0(t);
}
function Ps() {
  if (!Ac) return;
  throw new ba("Space is no longer available", 404);
}
function d0(t) {
  let e = t.payload?.originActionCallId;
  return typeof e === "string" && e.length > 0 ? e : null;
}
function f0(t, e, a) {
  let n = a == null ? void 0 : bi.get(a);
  if (n == null) {
    Um(t, e);
    return;
  }
  if (zm(e, n)) return;
  window.setTimeout(() => {
    if (zm(e, n)) return;
    Um(t, e);
  }, jm);
}
function m0(t, e) {
  let a = e == null ? void 0 : bi.get(e);
  if (a == null) {
    xc(t);
    return;
  }
  if (Gm(a)) return;
  window.setTimeout(() => {
    if (Gm(a)) return;
    xc(t);
  }, jm);
}
var Bl = ve.invalidateQueries.bind(ve);
ve.invalidateQueries = (...t) => {
  let e = o0(t);
  if (e != null) Qm(e);
  return Bl(...t);
};
function Um(t, e) {
  if (t === ve) return Bl({
    queryKey: e
  });
  return t.invalidateQueries({
    queryKey: e
  });
}
function xc(t) {
  if (t === ve) return Bl();
  return t.invalidateQueries();
}
var Fm = !1;
function p0(t = ve) {
  if (Fm || typeof window > "u") return;
  Fm = !0, window.addEventListener("message", e => {
    if (window.parent !== window) {
      if (e.source !== window.parent) return;
    } else if (e.origin !== window.location.origin) return;
    if (!Jb(e.data)) return;
    let a = d0(e.data);
    if (a != null) u0(a);
    let n = l0(e.data);
    if (n == null) return;
    if (n.length === 0) {
      m0(t, a);
      return;
    }
    for (let i of n) f0(t, i, a);
  });
}
p0();
var h0 = "./actions";
function g0(t) {
  let e = globalThis.location?.href;
  if (typeof e !== "string" || e.length === 0) return t;
  let a = new URL(e);
  return a.hash = "", a.search = "", new URL(t, a).toString();
}
function Ym(t = {}) {
  let e = t.endpoint ?? g0(h0),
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
      if (c?.changedData === !0 && r !== void 0 && !d) Sl.recordSave(r);
      return c.data;
    };
  return new Proxy({}, {
    get(l, s) {
      if (typeof s !== "string") return;
      if (s === "then" || s === "catch" || s === "finally") return;
      let r = async c => {
        let d = Sl.startingRead ? void 0 : Date.now();
        Ps();
        let f = Zm();
        c0(f);
        let h = await n(s, c, e, f);
        if (!h.ok) {
          let m = await Hm(h);
          if (h.status === 404 && Om(m)) Rm(f), Ps();
          if (Pb(m)) {
            let g = await n0(m.error.code);
            if (!("retrySafe" in m) || m.retrySafe !== !0) throw new ba("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.", 409);
            let A = i0(e, g.iframeSrc);
            if (A == null) throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);
            Ps();
            let x = await n(s, c, A, f);
            if (!x.ok) {
              let b = await Hm(x);
              if (x.status === 404 && Om(b)) Rm(f), Ps();
              throw Lm(s, "failed after auth refresh", x, b);
            }
            return i(x, s, d);
          }
          throw Lm(s, "failed", h, m);
        }
        return i(h, s, d);
      };
      return c => r(c).catch(d => {
        if (!Cc || d instanceof ba) throw d;
        throw new ba(wc, 0, void 0, !1, void 0, [], String(d));
      });
    }
  });
}
function Lm(t, e, a, n) {
  let i = Em(n),
    l = w0(t, e, a.status, n);
  return new ba(!Cc ? A0(n, l) : i.length > 0 ? Bm(i) : x0(a.status, n), a.status, bc(a), v0(n), Bc(n), i, l);
}
function v0(t) {
  return t !== null && typeof t === "object" && "retrySafe" in t && t.retrySafe === !0;
}
var y0 = "Something went wrong. Please try again.",
  b0 = "The app is busy right now. Please try again in a moment.",
  wc = "The app could not confirm the result. Reload to check your changes before trying again.",
  Ec = new Set(["view_only", "peer_artifact_view_only", "storage_quota_exceeded"]);
function A0(t, e) {
  let a = Vm(t),
    n = Bc(t);
  return n !== void 0 && Ec.has(n) && a !== void 0 && a.length > 0 ? a : e;
}
function x0(t, e) {
  let a = Vm(e),
    n = Bc(e);
  if (n !== void 0 && Ec.has(n) && a !== void 0 && a.length > 0) return a;
  if (n === "shared_artifact_vm_capability_unavailable") return "This isn't available while the app is shared.";
  if (n === "action_outcome_unknown") return wc;
  if (a !== void 0 && /^response validation failed\b/.test(a)) return wc;
  if (t < 502 && a !== void 0 && S0(a)) return a;
  return t === 429 || t >= 502 ? b0 : y0;
}
function w0(t, e, a, n) {
  let i = typeof n === "string" ? n : JSON.stringify(n ?? null);
  return `action ${t} ${e}: ${a} ${i}`;
}
function Vm(t) {
  let e = t !== null && typeof t === "object" && "error" in t ? t.error : void 0,
    a = typeof e === "string" ? e : e?.message;
  return typeof a === "string" ? a.replace(/^Error: /, "").trim() : void 0;
}
var C0 = /^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;
function S0(t) {
  return t.length > 0 && t.length <= 500 && !t.includes(`
`) && !C0.test(t);
}
function Bc(t) {
  if (t === null || typeof t !== "object") return;
  if ("code" in t && typeof t.code === "string") return t.code;
  let e = "error" in t ? t.error : void 0,
    a = e !== null && typeof e === "object" && "code" in e ? e.code : void 0;
  return typeof a === "string" && Ec.has(a) ? a : void 0;
}
async function Hm(t) {
  let e = await t.text();
  if (e.length === 0) return "";
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function Zm() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
var kC = Dm({
  isKnownCall: t => bi.has(t) || tr.has(t),
  refresh: () => {
    xc(ve);
  }
});
function cy() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cy);
  } catch (t) {
    console.error(t);
  }
}
function Dc(t, e) {
  var a = t.length;
  t.push(e);
  t: for (; 0 < a;) {
    var n = a - 1 >>> 1,
      i = t[n];
    if (0 < er(i, e)) t[n] = e, t[a] = i, a = n;else break t;
  }
}
function ra(t) {
  return t.length === 0 ? null : t[0];
}
function lr(t) {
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
      if (0 > er(r, a)) c < i && 0 > er(d, r) ? (t[n] = d, t[c] = a, n = c) : (t[n] = r, t[s] = a, n = s);else if (c < i && 0 > er(d, a)) t[n] = d, t[c] = a, n = c;else break t;
    }
  }
  return e;
}
function er(t, e) {
  var a = t.sortIndex - e.sortIndex;
  return a !== 0 ? a : t.id - e.id;
}
var We = void 0;
if (typeof performance === "object" && typeof performance.now === "function") Nc = performance, We = function () {
  return Nc.now();
};else ar = Date, kc = ar.now(), We = function () {
  return ar.now() - kc;
};
var Nc,
  ar,
  kc,
  Aa = [],
  Wa = [],
  E0 = 1,
  ke = null,
  $t = 3,
  Oc = !1,
  Dl = !1,
  Nl = !1,
  Mc = !1,
  Wm = typeof setTimeout === "function" ? setTimeout : null,
  Xm = typeof clearTimeout === "function" ? clearTimeout : null,
  Im = typeof setImmediate < "u" ? setImmediate : null;
function nr(t) {
  for (var e = ra(Wa); e !== null;) {
    if (e.callback === null) lr(Wa);else if (e.startTime <= t) lr(Wa), e.sortIndex = e.expirationTime, Dc(Aa, e);else break;
    e = ra(Wa);
  }
}
function zc(t) {
  if (Nl = !1, nr(t), !Dl) if (ra(Aa) !== null) Dl = !0, xi || (xi = !0, Ai());else {
    var e = ra(Wa);
    e !== null && Gc(zc, e.startTime - t);
  }
}
var xi = !1,
  kl = -1,
  Jm = 5,
  $m = -1;
function Pm() {
  return Mc ? !0 : Gn.unstable_now() - $m < Jm ? !1 : !0;
}
function _c() {
  if (Mc = !1, xi) {
    var t = Gn.unstable_now();
    $m = t;
    var e = !0;
    try {
      t: {
        Dl = !1, Nl && (Nl = !1, Xm(kl), kl = -1), Oc = !0;
        var a = $t;
        try {
          e: {
            nr(t);
            for (ke = ra(Aa); ke !== null && !(ke.expirationTime > t && Pm());) {
              var n = ke.callback;
              if (typeof n === "function") {
                ke.callback = null, $t = ke.priorityLevel;
                var i = n(ke.expirationTime <= t);
                if (t = Gn.unstable_now(), typeof i === "function") {
                  ke.callback = i, nr(t), e = !0;
                  break e;
                }
                ke === ra(Aa) && lr(Aa), nr(t);
              } else lr(Aa);
              ke = ra(Aa);
            }
            if (ke !== null) e = !0;else {
              var l = ra(Wa);
              l !== null && Gc(zc, l.startTime - t), e = !1;
            }
          }
          break t;
        } finally {
          ke = null, $t = a, Oc = !1;
        }
        e = void 0;
      }
    } finally {
      e ? Ai() : xi = !1;
    }
  }
}
var Ai;
if (typeof Im === "function") Ai = function () {
  Im(_c);
};else if (typeof MessageChannel < "u") ir = new MessageChannel(), Tc = ir.port2, ir.port1.onmessage = _c, Ai = function () {
  Tc.postMessage(null);
};else Ai = function () {
  Wm(_c, 0);
};
var ir, Tc;
function Gc(t, e) {
  kl = Wm(function () {
    t(Gn.unstable_now());
  }, e);
}
var sr = 5,
  rr = 1,
  or = 4,
  Rn = 3,
  tp = null,
  cr = 2,
  ur = function (t) {
    t.callback = null;
  },
  ep = function (t) {
    0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Jm = 0 < t ? Math.floor(1000 / t) : 5;
  },
  dr = function () {
    return $t;
  },
  ap = function (t) {
    switch ($t) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = $t;
    }
    var a = $t;
    $t = e;
    try {
      return t();
    } finally {
      $t = a;
    }
  },
  fr = function () {
    Mc = !0;
  },
  np = function (t, e) {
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
    var a = $t;
    $t = t;
    try {
      return e();
    } finally {
      $t = a;
    }
  },
  Un = function (t, e, a) {
    var n = Gn.unstable_now();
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
      id: E0++,
      callback: e,
      priorityLevel: t,
      startTime: a,
      expirationTime: i,
      sortIndex: -1
    }, a > n ? (t.sortIndex = a, Dc(Wa, t), ra(Aa) === null && t === ra(Wa) && (Nl ? (Xm(kl), kl = -1) : Nl = !0, Gc(zc, a - n))) : (t.sortIndex = i, Dc(Aa, t), Dl || Oc || (Dl = !0, xi || (xi = !0, Ai()))), t;
  },
  mr = Pm,
  ip = function (t) {
    var e = $t;
    return function () {
      var a = $t;
      $t = e;
      try {
        return t.apply(this, arguments);
      } finally {
        $t = a;
      }
    };
  };
function lp() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lp);
  } catch (t) {
    console.error(t);
  }
}
function B0(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function Xa() {}
var _0 = {
  d: {
    f: Xa,
    r: function () {
      throw Error(B0(522));
    },
    D: Xa,
    C: Xa,
    L: Xa,
    m: Xa,
    X: Xa,
    S: Xa,
    M: Xa
  },
  p: 0,
  findDOMNode: null
};
var Rc = _0;
lp();
function B(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function N0(t) {
  return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
}
function bs(t) {
  var e = t,
    a = t;
  if (t.alternate) for (; e.return;) e = e.return;else {
    t = e;
    do e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return; while (t);
  }
  return e.tag === 3 ? a : null;
}
function Nh(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function kh(t) {
  if (t.tag === 31) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function sp(t) {
  if (bs(t) !== t) throw Error(B(188));
}
function k0(t) {
  var e = t.alternate;
  if (!e) {
    if (e = bs(t), e === null) throw Error(B(188));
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
        if (l === a) return sp(i), t;
        if (l === n) return sp(i), e;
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
function Oh(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t;
  for (t = t.child; t !== null;) {
    if (e = Oh(t), e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var ht = Object.assign,
  O0 = Symbol.for("react.element"),
  pr = Symbol.for("react.transitional.element"),
  Ul = Symbol.for("react.portal"),
  _i = Symbol.for("react.fragment"),
  Th = Symbol.for("react.strict_mode"),
  hu = Symbol.for("react.profiler"),
  Mh = Symbol.for("react.consumer"),
  Da = Symbol.for("react.context"),
  fd = Symbol.for("react.forward_ref"),
  gu = Symbol.for("react.suspense"),
  vu = Symbol.for("react.suspense_list"),
  md = Symbol.for("react.memo"),
  Ja = Symbol.for("react.lazy"),
  yu = Symbol.for("react.activity"),
  T0 = Symbol.for("react.memo_cache_sentinel"),
  rp = Symbol.iterator;
function Ol(t) {
  if (t === null || typeof t !== "object") return null;
  return t = rp && t[rp] || t["@@iterator"], typeof t === "function" ? t : null;
}
var M0 = Symbol.for("react.client.reference");
function bu(t) {
  if (t == null) return null;
  if (typeof t === "function") return t.$$typeof === M0 ? null : t.displayName || t.name || null;
  if (typeof t === "string") return t;
  switch (t) {
    case _i:
      return "Fragment";
    case hu:
      return "Profiler";
    case Th:
      return "StrictMode";
    case gu:
      return "Suspense";
    case vu:
      return "SuspenseList";
    case yu:
      return "Activity";
  }
  if (typeof t === "object") switch (t.$$typeof) {
    case Ul:
      return "Portal";
    case Da:
      return t.displayName || "Context";
    case Mh:
      return (t._context.displayName || "Context") + ".Consumer";
    case fd:
      var e = t.render;
      return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
    case md:
      return e = t.displayName || null, e !== null ? e : bu(t.type) || "Memo";
    case Ja:
      e = t._payload, t = t._init;
      try {
        return bu(t(e));
      } catch (a) {}
  }
  return null;
}
var Fl = Array.isArray,
  L = Js,
  J = Rc,
  Qn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  },
  Au = [],
  Di = -1;
function fa(t) {
  return {
    current: t
  };
}
function qt(t) {
  0 > Di || (t.current = Au[Di], Au[Di] = null, Di--);
}
function ot(t, e) {
  Di++, Au[Di] = t.current, t.current = e;
}
var da = fa(null),
  ls = fa(null),
  cn = fa(null),
  Qr = fa(null);
function Yr(t, e) {
  switch (ot(cn, e), ot(ls, t), ot(da, null), e.nodeType) {
    case 9:
    case 11:
      t = (t = e.documentElement) ? (t = t.namespaceURI) ? fh(t) : 0 : 0;
      break;
    default:
      if (t = e.tagName, e = e.namespaceURI) e = fh(e), t = $v(e, t);else switch (t) {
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
  qt(da), ot(da, t);
}
function Vi() {
  qt(da), qt(ls), qt(cn);
}
function xu(t) {
  t.memoizedState !== null && ot(Qr, t);
  var e = da.current,
    a = $v(e, t.type);
  e !== a && (ot(ls, t), ot(da, a));
}
function Vr(t) {
  ls.current === t && (qt(da), qt(ls)), Qr.current === t && (qt(Qr), gs._currentValue = Qn);
}
var Uc, op;
function Ln(t) {
  if (Uc === void 0) try {
    throw Error();
  } catch (a) {
    var e = a.stack.trim().match(/\n( *(at )?)/);
    Uc = e && e[1] || "", op = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
  }
  return `
` + Uc + t + op;
}
var Fc = !1;
function Lc(t, e) {
  if (!t || Fc) return "";
  Fc = !0;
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
    Fc = !1, Error.prepareStackTrace = a;
  }
  return (a = t ? t.displayName || t.name : "") ? Ln(a) : "";
}
function z0(t, e) {
  switch (t.tag) {
    case 26:
    case 27:
    case 5:
      return Ln(t.type);
    case 16:
      return Ln("Lazy");
    case 13:
      return t.child !== e && e !== null ? Ln("Suspense Fallback") : Ln("Suspense");
    case 19:
      return Ln("SuspenseList");
    case 0:
    case 15:
      return Lc(t.type, !1);
    case 11:
      return Lc(t.type.render, !1);
    case 1:
      return Lc(t.type, !0);
    case 31:
      return Ln("Activity");
    default:
      return "";
  }
}
function cp(t) {
  try {
    var e = "",
      a = null;
    do e += z0(t, a), a = t, t = t.return; while (t);
    return e;
  } catch (n) {
    return `
Error generating stack: ` + n.message + `
` + n.stack;
  }
}
var wu = Object.prototype.hasOwnProperty,
  pd = Un,
  Hc = ur,
  G0 = mr,
  R0 = fr,
  we = We,
  U0 = dr,
  zh = rr,
  Gh = cr,
  Zr = Rn,
  F0 = or,
  Rh = sr,
  L0 = void 0,
  H0 = void 0,
  As = null,
  Ce = null;
function nn(t) {
  if (typeof L0 === "function" && H0(t), Ce && typeof Ce.setStrictMode === "function") try {
    Ce.setStrictMode(As, t);
  } catch (e) {}
}
var Se = Math.clz32 ? Math.clz32 : K0,
  {
    log: q0,
    LN2: j0
  } = Math;
function K0(t) {
  return t >>>= 0, t === 0 ? 32 : 31 - (q0(t) / j0 | 0) | 0;
}
var hr = 256,
  gr = 262144,
  vr = 4194304;
function Hn(t) {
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
function Ao(t, e, a) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = t.suspendedLanes,
    s = t.pingedLanes;
  t = t.warmLanes;
  var r = n & 134217727;
  return r !== 0 ? (n = r & ~l, n !== 0 ? i = Hn(n) : (s &= r, s !== 0 ? i = Hn(s) : a || (a = r & ~t, a !== 0 && (i = Hn(a))))) : (r = n & ~l, r !== 0 ? i = Hn(r) : s !== 0 ? i = Hn(s) : a || (a = n & ~t, a !== 0 && (i = Hn(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & l) === 0 && (l = i & -i, a = e & -e, l >= a || l === 32 && (a & 4194048) !== 0) ? e : i;
}
function xs(t, e) {
  return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
}
function Q0(t, e) {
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
function Uh() {
  var t = vr;
  return vr <<= 1, (vr & 62914560) === 0 && (vr = 4194304), t;
}
function qc(t) {
  for (var e = [], a = 0; 31 > a; a++) e.push(t);
  return e;
}
function xo(t, e) {
  t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
}
function Y0(t, e, a, n, i, l) {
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
  n !== 0 && Fh(t, n, 0), l !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(s & ~e));
}
function Fh(t, e, a) {
  t.pendingLanes |= e, t.suspendedLanes &= ~e;
  var n = 31 - Se(e);
  t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | a & 261930;
}
function Lh(t, e) {
  var a = t.entangledLanes |= e;
  for (t = t.entanglements; a;) {
    var n = 31 - Se(a),
      i = 1 << n;
    i & e | t[n] & e && (t[n] |= e), a &= ~i;
  }
}
function Hh(t, e) {
  var a = e & -e;
  return a = (a & 42) !== 0 ? 1 : qh(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
}
function qh(t) {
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
function hd(t) {
  return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
}
function jh() {
  var t = J.p;
  if (t !== 0) return t;
  return t = window.event, t === void 0 ? 32 : ry(t.type);
}
function up(t, e) {
  var a = J.p;
  try {
    return J.p = t, e();
  } finally {
    J.p = a;
  }
}
var An = Math.random().toString(36).slice(2),
  Vt = "__reactFiber$" + An,
  fe = "__reactProps$" + An,
  ws = "__reactContainer$" + An,
  Cu = "__reactEvents$" + An,
  V0 = "__reactListeners$" + An,
  Z0 = "__reactHandles$" + An,
  dp = "__reactResources$" + An,
  Cs = "__reactMarker$" + An;
function gd(t) {
  delete t[Vt], delete t[fe], delete t[Cu], delete t[V0], delete t[Z0];
}
function Ni(t) {
  var e = t[Vt];
  if (e) return e;
  for (var a = t.parentNode; a;) {
    if (e = a[ws] || a[Vt]) {
      if (a = e.alternate, e.child !== null || a !== null && a.child !== null) for (t = vh(t); t !== null;) {
        if (a = t[Vt]) return a;
        t = vh(t);
      }
      return e;
    }
    t = a, a = t.parentNode;
  }
  return null;
}
function nl(t) {
  if (t = t[Vt] || t[ws]) {
    var e = t.tag;
    if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t;
  }
  return null;
}
function Ll(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
  throw Error(B(33));
}
function Li(t) {
  var e = t[dp];
  return e || (e = t[dp] = {
    hoistableStyles: new Map(),
    hoistableScripts: new Map()
  }), e;
}
function Ht(t) {
  t[Cs] = !0;
}
var Kh = new Set(),
  Qh = {};
function ai(t, e) {
  Zi(t, e), Zi(t + "Capture", e);
}
function Zi(t, e) {
  Qh[t] = e;
  for (t = 0; t < e.length; t++) Kh.add(e[t]);
}
var I0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
  fp = {},
  mp = {};
function W0(t) {
  if (wu.call(mp, t)) return !0;
  if (wu.call(fp, t)) return !1;
  if (I0.test(t)) return mp[t] = !0;
  return fp[t] = !0, !1;
}
function Dr(t, e, a) {
  if (W0(e)) if (a === null) t.removeAttribute(e);else {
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
function yr(t, e, a) {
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
function xa(t, e, a, n) {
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
function Te(t) {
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
function Yh(t) {
  var e = t.type;
  return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function X0(t, e, a) {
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
function Su(t) {
  if (!t._valueTracker) {
    var e = Yh(t) ? "checked" : "value";
    t._valueTracker = X0(t, e, "" + t[e]);
  }
}
function Vh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var a = e.getValue(),
    n = "";
  return t && (n = Yh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== a ? (e.setValue(t), !0) : !1;
}
function Ir(t) {
  if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
  try {
    return t.activeElement || t.body;
  } catch (e) {
    return t.body;
  }
}
var J0 = /[\n"\\]/g;
function Ge(t) {
  return t.replace(J0, function (e) {
    return "\\" + e.charCodeAt(0).toString(16) + " ";
  });
}
function Eu(t, e, a, n, i, l, s, r) {
  if (t.name = "", s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" ? t.type = s : t.removeAttribute("type"), e != null) {
    if (s === "number") {
      if (e === 0 && t.value === "" || t.value != e) t.value = "" + Te(e);
    } else t.value !== "" + Te(e) && (t.value = "" + Te(e));
  } else s !== "submit" && s !== "reset" || t.removeAttribute("value");
  e != null ? Bu(t, s, Te(e)) : a != null ? Bu(t, s, Te(a)) : n != null && t.removeAttribute("value"), i == null && l != null && (t.defaultChecked = !!l), i != null && (t.checked = i && typeof i !== "function" && typeof i !== "symbol"), r != null && typeof r !== "function" && typeof r !== "symbol" && typeof r !== "boolean" ? t.name = "" + Te(r) : t.removeAttribute("name");
}
function Zh(t, e, a, n, i, l, s, r) {
  if (l != null && typeof l !== "function" && typeof l !== "symbol" && typeof l !== "boolean" && (t.type = l), e != null || a != null) {
    if (!(l !== "submit" && l !== "reset" || e !== void 0 && e !== null)) {
      Su(t);
      return;
    }
    a = a != null ? "" + Te(a) : "", e = e != null ? "" + Te(e) : a, r || e === t.value || (t.value = e), t.defaultValue = e;
  }
  n = n != null ? n : i, n = typeof n !== "function" && typeof n !== "symbol" && !!n, t.checked = r ? t.checked : !!n, t.defaultChecked = !!n, s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" && (t.name = s), Su(t);
}
function Bu(t, e, a) {
  e === "number" && Ir(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
}
function Hi(t, e, a, n) {
  if (t = t.options, e) {
    e = {};
    for (var i = 0; i < a.length; i++) e["$" + a[i]] = !0;
    for (a = 0; a < t.length; a++) i = e.hasOwnProperty("$" + t[a].value), t[a].selected !== i && (t[a].selected = i), i && n && (t[a].defaultSelected = !0);
  } else {
    a = "" + Te(a), e = null;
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
function Ih(t, e, a) {
  if (e != null && (e = "" + Te(e), e !== t.value && (t.value = e), a == null)) {
    t.defaultValue !== e && (t.defaultValue = e);
    return;
  }
  t.defaultValue = a != null ? "" + Te(a) : "";
}
function Wh(t, e, a, n) {
  if (e == null) {
    if (n != null) {
      if (a != null) throw Error(B(92));
      if (Fl(n)) {
        if (1 < n.length) throw Error(B(93));
        n = n[0];
      }
      a = n;
    }
    a == null && (a = ""), e = a;
  }
  a = Te(e), t.defaultValue = a, n = t.textContent, n === a && n !== "" && n !== null && (t.value = n), Su(t);
}
function Ii(t, e) {
  if (e) {
    var a = t.firstChild;
    if (a && a === t.lastChild && a.nodeType === 3) {
      a.nodeValue = e;
      return;
    }
  }
  t.textContent = e;
}
var $0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
function pp(t, e, a) {
  var n = e.indexOf("--") === 0;
  a == null || typeof a === "boolean" || a === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, a) : typeof a !== "number" || a === 0 || $0.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
}
function Xh(t, e, a) {
  if (e != null && typeof e !== "object") throw Error(B(62));
  if (t = __tunnel.getStyle(t), a != null) {
    for (var n in a) !a.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "");
    for (var i in e) n = e[i], e.hasOwnProperty(i) && a[i] !== n && pp(t, i, n);
  } else for (var l in e) e.hasOwnProperty(l) && pp(t, l, e[l]);
}
function vd(t) {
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
var P0 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
  t9 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function Nr(t) {
  return t9.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
}
function Na() {}
var _u = null;
function yd(t) {
  return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
}
var ki = null,
  qi = null;
function hp(t) {
  var e = nl(t);
  if (e && (t = e.stateNode)) {
    var a = t[fe] || null;
    t: switch (t = e.stateNode, e.type) {
      case "input":
        if (Eu(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), e = a.name, a.type === "radio" && e != null) {
          for (a = t; a.parentNode;) a = a.parentNode;
          a = a.querySelectorAll('input[name="' + Ge("" + e) + '"][type="radio"]');
          for (e = 0; e < a.length; e++) {
            var n = a[e];
            if (n !== t && n.form === t.form) {
              var i = n[fe] || null;
              if (!i) throw Error(B(90));
              Eu(n, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
            }
          }
          for (e = 0; e < a.length; e++) n = a[e], n.form === t.form && Vh(n);
        }
        break t;
      case "textarea":
        Ih(t, a.value, a.defaultValue);
        break t;
      case "select":
        e = a.value, e != null && Hi(t, !!a.multiple, e, !1);
    }
  }
}
var jc = !1;
function Jh(t, e, a) {
  if (jc) return t(e, a);
  jc = !0;
  try {
    var n = t(e);
    return n;
  } finally {
    if (jc = !1, ki !== null || qi !== null) {
      if (Mo(), ki && (e = ki, t = qi, qi = ki = null, hp(e), t)) for (e = 0; e < t.length; e++) hp(t[e]);
    }
  }
}
function ss(t, e) {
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
var za = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
  Du = !1;
if (za) try {
  qn = {}, Object.defineProperty(qn, "passive", {
    get: function () {
      Du = !0;
    }
  }), window.addEventListener("test", qn, qn), window.removeEventListener("test", qn, qn);
} catch (t) {
  Du = !1;
}
var qn,
  ln = null,
  bd = null,
  kr = null;
function $h() {
  if (kr) return kr;
  var t,
    e = bd,
    a = e.length,
    n,
    i = "value" in ln ? ln.value : ln.textContent,
    l = i.length;
  for (t = 0; t < a && e[t] === i[t]; t++);
  var s = a - t;
  for (n = 1; n <= s && e[a - n] === i[l - n]; n++);
  return kr = i.slice(t, 1 < n ? 1 - n : void 0);
}
function Or(t) {
  var e = t.keyCode;
  return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
}
function br() {
  return !0;
}
function gp() {
  return !1;
}
function me(t) {
  function e(a, n, i, l, s) {
    this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = l, this.target = s, this.currentTarget = null;
    for (var r in t) t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(l) : l[r]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? br : gp, this.isPropagationStopped = gp, this;
  }
  return ht(e.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue !== "unknown" && (a.returnValue = !1), this.isDefaultPrevented = br);
    },
    stopPropagation: function () {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = br);
    },
    persist: function () {},
    isPersistent: br
  }), e;
}
var ni = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  },
  wo = me(ni),
  Ss = ht({}, ni, {
    view: 0,
    detail: 0
  }),
  e9 = me(Ss),
  Kc,
  Qc,
  Tl,
  Co = ht({}, Ss, {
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
    getModifierState: Ad,
    button: 0,
    buttons: 0,
    relatedTarget: function (t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function (t) {
      if ("movementX" in t) return t.movementX;
      return t !== Tl && (Tl && t.type === "mousemove" ? (Kc = t.screenX - Tl.screenX, Qc = t.screenY - Tl.screenY) : Qc = Kc = 0, Tl = t), Kc;
    },
    movementY: function (t) {
      return "movementY" in t ? t.movementY : Qc;
    }
  }),
  vp = me(Co),
  a9 = ht({}, Co, {
    dataTransfer: 0
  }),
  n9 = me(a9),
  i9 = ht({}, Ss, {
    relatedTarget: 0
  }),
  Yc = me(i9),
  l9 = ht({}, ni, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  s9 = me(l9),
  r9 = ht({}, ni, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }),
  o9 = me(r9),
  c9 = ht({}, ni, {
    data: 0
  }),
  yp = me(c9),
  u9 = {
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
  d9 = {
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
  f9 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function m9(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = f9[t]) ? !!e[t] : !1;
}
function Ad() {
  return m9;
}
var p9 = ht({}, Ss, {
    key: function (t) {
      if (t.key) {
        var e = u9[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Or(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? d9[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ad,
    charCode: function (t) {
      return t.type === "keypress" ? Or(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress" ? Or(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }),
  h9 = me(p9),
  g9 = ht({}, Co, {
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
  bp = me(g9),
  v9 = ht({}, Ss, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ad
  }),
  y9 = me(v9),
  b9 = ht({}, ni, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  A9 = me(b9),
  x9 = ht({}, Co, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  w9 = me(x9),
  C9 = ht({}, ni, {
    newState: 0,
    oldState: 0
  }),
  S9 = me(C9),
  E9 = [9, 13, 27, 32],
  xd = za && "CompositionEvent" in window,
  Vl = null;
za && "documentMode" in document && (Vl = document.documentMode);
var B9 = za && "TextEvent" in window && !Vl,
  Ph = za && (!xd || Vl && 8 < Vl && 11 >= Vl),
  Ap = String.fromCharCode(32),
  xp = !1;
function tg(t, e) {
  switch (t) {
    case "keyup":
      return E9.indexOf(e.keyCode) !== -1;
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
function eg(t) {
  return t = t.detail, typeof t === "object" && "data" in t ? t.data : null;
}
var Oi = !1;
function _9(t, e) {
  switch (t) {
    case "compositionend":
      return eg(e);
    case "keypress":
      if (e.which !== 32) return null;
      return xp = !0, Ap;
    case "textInput":
      return t = e.data, t === Ap && xp ? null : t;
    default:
      return null;
  }
}
function D9(t, e) {
  if (Oi) return t === "compositionend" || !xd && tg(t, e) ? (t = $h(), kr = bd = ln = null, Oi = !1, t) : null;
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
      return Ph && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var N9 = {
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
function wp(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e === "input" ? !!N9[t.type] : e === "textarea" ? !0 : !1;
}
function ag(t, e, a, n) {
  ki ? qi ? qi.push(n) : qi = [n] : ki = n, e = mo(e, "onChange"), 0 < e.length && (a = new wo("onChange", "change", null, a, n), t.push({
    event: a,
    listeners: e
  }));
}
var Zl = null,
  rs = null;
function k9(t) {
  Iv(t, 0);
}
function So(t) {
  var e = Ll(t);
  if (Vh(e)) return t;
}
function Cp(t, e) {
  if (t === "change") return e;
}
var ng = !1;
if (za) {
  if (za) {
    if (ql = "oninput" in document, !ql) Tr = document.createElement("div"), __tunnel.setAttr(Tr, "oninput", "return;"), ql = typeof Tr.oninput === "function";
    Hl = ql;
  } else Hl = !1;
  ng = Hl && (!document.documentMode || 9 < document.documentMode);
}
var Hl, ql, Tr;
function Sp() {
  Zl && (Zl.detachEvent("onpropertychange", ig), rs = Zl = null);
}
function ig(t) {
  if (t.propertyName === "value" && So(rs)) {
    var e = [];
    ag(e, rs, t, yd(t)), Jh(k9, e);
  }
}
function O9(t, e, a) {
  t === "focusin" ? (Sp(), Zl = e, rs = a, Zl.attachEvent("onpropertychange", ig)) : t === "focusout" && Sp();
}
function T9(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown") return So(rs);
}
function M9(t, e) {
  if (t === "click") return So(e);
}
function z9(t, e) {
  if (t === "input" || t === "change") return So(e);
}
function G9(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
var Ee = typeof Object.is === "function" ? Object.is : G9;
function os(t, e) {
  if (Ee(t, e)) return !0;
  if (typeof t !== "object" || t === null || typeof e !== "object" || e === null) return !1;
  var a = Object.keys(t),
    n = Object.keys(e);
  if (a.length !== n.length) return !1;
  for (n = 0; n < a.length; n++) {
    var i = a[n];
    if (!wu.call(e, i) || !Ee(t[i], e[i])) return !1;
  }
  return !0;
}
function Ep(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function Bp(t, e) {
  var a = Ep(t);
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
    a = Ep(a);
  }
}
function lg(t, e) {
  return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? lg(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
}
function sg(t) {
  t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
  for (var e = Ir(t.document); e instanceof t.HTMLIFrameElement;) {
    try {
      var a = typeof e.contentWindow.location.href === "string";
    } catch (n) {
      a = !1;
    }
    if (a) t = e.contentWindow;else break;
    e = Ir(t.document);
  }
  return e;
}
function wd(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
}
var R9 = za && "documentMode" in document && 11 >= document.documentMode,
  Ti = null,
  Nu = null,
  Il = null,
  ku = !1;
function _p(t, e, a) {
  var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
  ku || Ti == null || Ti !== Ir(n) || (n = Ti, "selectionStart" in n && wd(n) ? n = {
    start: n.selectionStart,
    end: n.selectionEnd
  } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
    anchorNode: n.anchorNode,
    anchorOffset: n.anchorOffset,
    focusNode: n.focusNode,
    focusOffset: n.focusOffset
  }), Il && os(Il, n) || (Il = n, n = mo(Nu, "onSelect"), 0 < n.length && (e = new wo("onSelect", "select", null, e, a), t.push({
    event: e,
    listeners: n
  }), e.target = Ti)));
}
function Fn(t, e) {
  var a = {};
  return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
}
var Mi = {
    animationend: Fn("Animation", "AnimationEnd"),
    animationiteration: Fn("Animation", "AnimationIteration"),
    animationstart: Fn("Animation", "AnimationStart"),
    transitionrun: Fn("Transition", "TransitionRun"),
    transitionstart: Fn("Transition", "TransitionStart"),
    transitioncancel: Fn("Transition", "TransitionCancel"),
    transitionend: Fn("Transition", "TransitionEnd")
  },
  Vc = {},
  rg = {};
za && (rg = __tunnel.getStyle(document.createElement("div")), "AnimationEvent" in window || (delete Mi.animationend.animation, delete Mi.animationiteration.animation, delete Mi.animationstart.animation), "TransitionEvent" in window || delete Mi.transitionend.transition);
function ii(t) {
  if (Vc[t]) return Vc[t];
  if (!Mi[t]) return t;
  var e = Mi[t],
    a;
  for (a in e) if (e.hasOwnProperty(a) && a in rg) return Vc[t] = e[a];
  return t;
}
var og = ii("animationend"),
  cg = ii("animationiteration"),
  ug = ii("animationstart"),
  U9 = ii("transitionrun"),
  F9 = ii("transitionstart"),
  L9 = ii("transitioncancel"),
  dg = ii("transitionend"),
  fg = new Map(),
  Ou = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
Ou.push("scrollEnd");
function $e(t, e) {
  fg.set(t, e), ai(e, [t]);
}
var Wr = typeof reportError === "function" ? reportError : function (t) {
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
  Oe = [],
  zi = 0,
  Cd = 0;
function Eo() {
  for (var t = zi, e = Cd = zi = 0; e < t;) {
    var a = Oe[e];
    Oe[e++] = null;
    var n = Oe[e];
    Oe[e++] = null;
    var i = Oe[e];
    Oe[e++] = null;
    var l = Oe[e];
    if (Oe[e++] = null, n !== null && i !== null) {
      var s = n.pending;
      s === null ? i.next = i : (i.next = s.next, s.next = i), n.pending = i;
    }
    l !== 0 && mg(a, i, l);
  }
}
function Bo(t, e, a, n) {
  Oe[zi++] = t, Oe[zi++] = e, Oe[zi++] = a, Oe[zi++] = n, Cd |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
}
function Sd(t, e, a, n) {
  return Bo(t, e, a, n), Xr(t);
}
function li(t, e) {
  return Bo(t, null, null, e), Xr(t);
}
function mg(t, e, a) {
  t.lanes |= a;
  var n = t.alternate;
  n !== null && (n.lanes |= a);
  for (var i = !1, l = t.return; l !== null;) l.childLanes |= a, n = l.alternate, n !== null && (n.childLanes |= a), l.tag === 22 && (t = l.stateNode, t === null || t._visibility & 1 || (i = !0)), t = l, l = l.return;
  return t.tag === 3 ? (l = t.stateNode, i && e !== null && (i = 31 - Se(a), t = l.hiddenUpdates, n = t[i], n === null ? t[i] = [e] : n.push(e), e.lane = a | 536870912), l) : null;
}
function Xr(t) {
  if (50 < ns) throw ns = 0, $u = null, Error(B(185));
  for (var e = t.return; e !== null;) t = e, e = t.return;
  return t.tag === 3 ? t.stateNode : null;
}
var Gi = {};
function H9(t, e, a, n) {
  this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ae(t, e, a, n) {
  return new H9(t, e, a, n);
}
function Ed(t) {
  return t = t.prototype, !(!t || !t.isReactComponent);
}
function Oa(t, e) {
  var a = t.alternate;
  return a === null ? (a = Ae(t.tag, e, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
}
function pg(t, e) {
  t.flags &= 65011714;
  var a = t.alternate;
  return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }), t;
}
function Mr(t, e, a, n, i, l) {
  var s = 0;
  if (n = t, typeof t === "function") Ed(t) && (s = 1);else if (typeof t === "string") s = VA(t, a, da.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;else t: switch (t) {
    case yu:
      return t = Ae(31, a, e, i), t.elementType = yu, t.lanes = l, t;
    case _i:
      return Yn(a.children, i, l, e);
    case Th:
      s = 8, i |= 24;
      break;
    case hu:
      return t = Ae(12, a, e, i | 2), t.elementType = hu, t.lanes = l, t;
    case gu:
      return t = Ae(13, a, e, i), t.elementType = gu, t.lanes = l, t;
    case vu:
      return t = Ae(19, a, e, i), t.elementType = vu, t.lanes = l, t;
    default:
      if (typeof t === "object" && t !== null) switch (t.$$typeof) {
        case Da:
          s = 10;
          break t;
        case Mh:
          s = 9;
          break t;
        case fd:
          s = 11;
          break t;
        case md:
          s = 14;
          break t;
        case Ja:
          s = 16, n = null;
          break t;
      }
      s = 29, a = Error(B(130, t === null ? "null" : typeof t, "")), n = null;
  }
  return e = Ae(s, a, e, i), e.elementType = t, e.type = n, e.lanes = l, e;
}
function Yn(t, e, a, n) {
  return t = Ae(7, t, n, e), t.lanes = a, t;
}
function Zc(t, e, a) {
  return t = Ae(6, t, null, e), t.lanes = a, t;
}
function hg(t) {
  var e = Ae(18, null, null, 0);
  return e.stateNode = t, e;
}
function Ic(t, e, a) {
  return e = Ae(4, t.children !== null ? t.children : [], t.key, e), e.lanes = a, e.stateNode = {
    containerInfo: t.containerInfo,
    pendingChildren: null,
    implementation: t.implementation
  }, e;
}
var Dp = new WeakMap();
function Re(t, e) {
  if (typeof t === "object" && t !== null) {
    var a = Dp.get(t);
    if (a !== void 0) return a;
    return e = {
      value: t,
      source: e,
      stack: cp(e)
    }, Dp.set(t, e), e;
  }
  return {
    value: t,
    source: e,
    stack: cp(e)
  };
}
var Ri = [],
  Ui = 0,
  Jr = null,
  cs = 0,
  Me = [],
  ze = 0,
  gn = null,
  oa = 1,
  ca = "";
function Ba(t, e) {
  Ri[Ui++] = cs, Ri[Ui++] = Jr, Jr = t, cs = e;
}
function gg(t, e, a) {
  Me[ze++] = oa, Me[ze++] = ca, Me[ze++] = gn, gn = t;
  var n = oa;
  t = ca;
  var i = 32 - Se(n) - 1;
  n &= ~(1 << i), a += 1;
  var l = 32 - Se(e) + i;
  if (30 < l) {
    var s = i - i % 5;
    l = (n & (1 << s) - 1).toString(32), n >>= s, i -= s, oa = 1 << 32 - Se(e) + i | a << i | n, ca = l + t;
  } else oa = 1 << l | a << i | n, ca = t;
}
function Bd(t) {
  t.return !== null && (Ba(t, 1), gg(t, 1, 0));
}
function _d(t) {
  for (; t === Jr;) Jr = Ri[--Ui], Ri[Ui] = null, cs = Ri[--Ui], Ri[Ui] = null;
  for (; t === gn;) gn = Me[--ze], Me[ze] = null, ca = Me[--ze], Me[ze] = null, oa = Me[--ze], Me[ze] = null;
}
function vg(t, e) {
  Me[ze++] = oa, Me[ze++] = ca, Me[ze++] = gn, oa = e.id, ca = e.overflow, gn = t;
}
var Zt = null,
  pt = null,
  Z = !1,
  un = null,
  Ue = !1,
  Tu = Error(B(519));
function vn(t) {
  var e = Error(B(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
  throw us(Re(e, t)), Tu;
}
function Np(t) {
  var {
    stateNode: e,
    type: a,
    memoizedProps: n
  } = t;
  switch (e[Vt] = t, e[fe] = n, a) {
    case "dialog":
      Q("cancel", e), Q("close", e);
      break;
    case "iframe":
    case "object":
    case "embed":
      Q("load", e);
      break;
    case "video":
    case "audio":
      for (a = 0; a < ps.length; a++) Q(ps[a], e);
      break;
    case "source":
      Q("error", e);
      break;
    case "img":
    case "image":
    case "link":
      Q("error", e), Q("load", e);
      break;
    case "details":
      Q("toggle", e);
      break;
    case "input":
      Q("invalid", e), Zh(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
      break;
    case "select":
      Q("invalid", e);
      break;
    case "textarea":
      Q("invalid", e), Wh(e, n.value, n.defaultValue, n.children);
  }
  a = n.children, typeof a !== "string" && typeof a !== "number" && typeof a !== "bigint" || e.textContent === "" + a || n.suppressHydrationWarning === !0 || Jv(e.textContent, a) ? (n.popover != null && (Q("beforetoggle", e), Q("toggle", e)), n.onScroll != null && Q("scroll", e), n.onScrollEnd != null && Q("scrollend", e), n.onClick != null && (e.onclick = Na), e = !0) : e = !1, e || vn(t, !0);
}
function kp(t) {
  for (Zt = t.return; Zt;) switch (Zt.tag) {
    case 5:
    case 31:
    case 13:
      Ue = !1;
      return;
    case 27:
    case 3:
      Ue = !0;
      return;
    default:
      Zt = Zt.return;
  }
}
function wi(t) {
  if (t !== Zt) return !1;
  if (!Z) return kp(t), Z = !0, !1;
  var e = t.tag,
    a;
  if (a = e !== 3 && e !== 27) {
    if (a = e === 5) a = t.type, a = !(a !== "form" && a !== "button") || ld(t.type, t.memoizedProps);
    a = !a;
  }
  if (a && pt && vn(t), kp(t), e === 13) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    pt = gh(t);
  } else if (e === 31) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    pt = gh(t);
  } else e === 27 ? (e = pt, xn(t.type) ? (t = cd, cd = null, pt = t) : pt = e) : pt = Zt ? He(t.stateNode.nextSibling) : null;
  return !0;
}
function Jn() {
  pt = Zt = null, Z = !1;
}
function Wc() {
  var t = un;
  return t !== null && (ue === null ? ue = t : ue.push.apply(ue, t), un = null), t;
}
function us(t) {
  un === null ? un = [t] : un.push(t);
}
var Mu = fa(null),
  si = null,
  ka = null;
function Pa(t, e, a) {
  ot(Mu, e._currentValue), e._currentValue = a;
}
function Ta(t) {
  t._currentValue = Mu.current, qt(Mu);
}
function zu(t, e, a) {
  for (; t !== null;) {
    var n = t.alternate;
    if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === a) break;
    t = t.return;
  }
}
function Gu(t, e, a, n) {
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
          l.lanes |= a, r = l.alternate, r !== null && (r.lanes |= a), zu(l.return, a, t), n || (s = null);
          break t;
        }
        l = r.next;
      }
    } else if (i.tag === 18) {
      if (s = i.return, s === null) throw Error(B(341));
      s.lanes |= a, l = s.alternate, l !== null && (l.lanes |= a), zu(s, a, t), s = null;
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
function il(t, e, a, n) {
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
    } else if (i === Qr.current) {
      if (s = i.alternate, s === null) throw Error(B(387));
      s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(gs) : t = [gs]);
    }
    i = i.return;
  }
  t !== null && Gu(e, t, a, n), e.flags |= 262144;
}
function $r(t) {
  for (t = t.firstContext; t !== null;) {
    if (!Ee(t.context._currentValue, t.memoizedValue)) return !0;
    t = t.next;
  }
  return !1;
}
function $n(t) {
  si = t, ka = null, t = t.dependencies, t !== null && (t.firstContext = null);
}
function It(t) {
  return yg(si, t);
}
function Ar(t, e) {
  return si === null && $n(t), yg(t, e);
}
function yg(t, e) {
  var a = e._currentValue;
  if (e = {
    context: e,
    memoizedValue: a,
    next: null
  }, ka === null) {
    if (t === null) throw Error(B(308));
    ka = e, t.dependencies = {
      lanes: 0,
      firstContext: e
    }, t.flags |= 524288;
  } else ka = ka.next = e;
  return a;
}
var q9 = typeof AbortController < "u" ? AbortController : function () {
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
  j9 = Un,
  K9 = Rn,
  Mt = {
    $$typeof: Da,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
function Dd() {
  return {
    controller: new q9(),
    data: new Map(),
    refCount: 0
  };
}
function Es(t) {
  t.refCount--, t.refCount === 0 && j9(K9, function () {
    t.controller.abort();
  });
}
var Wl = null,
  Ru = 0,
  Wi = 0,
  ji = null;
function Q9(t, e) {
  if (Wl === null) {
    var a = Wl = [];
    Ru = 0, Wi = Pd(), ji = {
      status: "pending",
      value: void 0,
      then: function (n) {
        a.push(n);
      }
    };
  }
  return Ru++, e.then(Op, Op), e;
}
function Op() {
  if (--Ru === 0 && Wl !== null) {
    ji !== null && (ji.status = "fulfilled");
    var t = Wl;
    Wl = null, Wi = 0, ji = null;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
}
function Y9(t, e) {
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
var Tp = L.S;
L.S = function (t, e) {
  Nv = we(), typeof e === "object" && e !== null && typeof e.then === "function" && Q9(t, e), Tp !== null && Tp(t, e);
};
var Vn = fa(null);
function Nd() {
  var t = Vn.current;
  return t !== null ? t : st.pooledCache;
}
function zr(t, e) {
  e === null ? ot(Vn, Vn.current) : ot(Vn, e.pool);
}
function bg() {
  var t = Nd();
  return t === null ? null : {
    parent: Mt._currentValue,
    pool: t
  };
}
var ll = Error(B(460)),
  kd = Error(B(474)),
  _o = Error(B(542)),
  Pr = {
    then: function () {}
  };
function Mp(t) {
  return t = t.status, t === "fulfilled" || t === "rejected";
}
function Ag(t, e, a) {
  switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Na, Na), e = a), e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw t = e.reason, Gp(t), t;
    default:
      if (typeof e.status === "string") e.then(Na, Na);else {
        if (t = st, t !== null && 100 < t.shellSuspendCounter) throw Error(B(482));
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
          throw t = e.reason, Gp(t), t;
      }
      throw Zn = e, ll;
  }
}
function jn(t) {
  try {
    var e = t._init;
    return e(t._payload);
  } catch (a) {
    if (a !== null && typeof a === "object" && typeof a.then === "function") throw Zn = a, ll;
    throw a;
  }
}
var Zn = null;
function zp() {
  if (Zn === null) throw Error(B(459));
  var t = Zn;
  return Zn = null, t;
}
function Gp(t) {
  if (t === ll || t === _o) throw Error(B(483));
}
var Ki = null,
  ds = 0;
function xr(t) {
  var e = ds;
  return ds += 1, Ki === null && (Ki = []), Ag(Ki, t, e);
}
function Ml(t, e) {
  e = e.props.ref, t.ref = e !== void 0 ? e : null;
}
function wr(t, e) {
  if (e.$$typeof === O0) throw Error(B(525));
  throw t = Object.prototype.toString.call(e), Error(B(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t));
}
function xg(t) {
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
    return u = Oa(u, p), u.index = 0, u.sibling = null, u;
  }
  function l(u, p, y) {
    if (u.index = y, !t) return u.flags |= 1048576, p;
    if (y = u.alternate, y !== null) return y = y.index, y < p ? (u.flags |= 67108866, p) : y;
    return u.flags |= 67108866, p;
  }
  function s(u) {
    return t && u.alternate === null && (u.flags |= 67108866), u;
  }
  function r(u, p, y, w) {
    if (p === null || p.tag !== 6) return p = Zc(y, u.mode, w), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function c(u, p, y, w) {
    var C = y.type;
    if (C === _i) return f(u, p, y.props.children, w, y.key);
    if (p !== null && (p.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Ja && jn(C) === p.type)) return p = i(p, y.props), Ml(p, y), p.return = u, p;
    return p = Mr(y.type, y.key, y.props, null, u.mode, w), Ml(p, y), p.return = u, p;
  }
  function d(u, p, y, w) {
    if (p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation) return p = Ic(y, u.mode, w), p.return = u, p;
    return p = i(p, y.children || []), p.return = u, p;
  }
  function f(u, p, y, w, C) {
    if (p === null || p.tag !== 7) return p = Yn(y, u.mode, w, C), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function h(u, p, y) {
    if (typeof p === "string" && p !== "" || typeof p === "number" || typeof p === "bigint") return p = Zc("" + p, u.mode, y), p.return = u, p;
    if (typeof p === "object" && p !== null) {
      switch (p.$$typeof) {
        case pr:
          return y = Mr(p.type, p.key, p.props, null, u.mode, y), Ml(y, p), y.return = u, y;
        case Ul:
          return p = Ic(p, u.mode, y), p.return = u, p;
        case Ja:
          return p = jn(p), h(u, p, y);
      }
      if (Fl(p) || Ol(p)) return p = Yn(p, u.mode, y, null), p.return = u, p;
      if (typeof p.then === "function") return h(u, xr(p), y);
      if (p.$$typeof === Da) return h(u, Ar(u, p), y);
      wr(u, p);
    }
    return null;
  }
  function m(u, p, y, w) {
    var C = p !== null ? p.key : null;
    if (typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint") return C !== null ? null : r(u, p, "" + y, w);
    if (typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case pr:
          return y.key === C ? c(u, p, y, w) : null;
        case Ul:
          return y.key === C ? d(u, p, y, w) : null;
        case Ja:
          return y = jn(y), m(u, p, y, w);
      }
      if (Fl(y) || Ol(y)) return C !== null ? null : f(u, p, y, w, null);
      if (typeof y.then === "function") return m(u, p, xr(y), w);
      if (y.$$typeof === Da) return m(u, p, Ar(u, y), w);
      wr(u, y);
    }
    return null;
  }
  function g(u, p, y, w, C) {
    if (typeof w === "string" && w !== "" || typeof w === "number" || typeof w === "bigint") return u = u.get(y) || null, r(p, u, "" + w, C);
    if (typeof w === "object" && w !== null) {
      switch (w.$$typeof) {
        case pr:
          return u = u.get(w.key === null ? y : w.key) || null, c(p, u, w, C);
        case Ul:
          return u = u.get(w.key === null ? y : w.key) || null, d(p, u, w, C);
        case Ja:
          return w = jn(w), g(u, p, y, w, C);
      }
      if (Fl(w) || Ol(w)) return u = u.get(y) || null, f(p, u, w, C, null);
      if (typeof w.then === "function") return g(u, p, y, xr(w), C);
      if (w.$$typeof === Da) return g(u, p, y, Ar(p, w), C);
      wr(p, w);
    }
    return null;
  }
  function A(u, p, y, w) {
    for (var C = null, S = null, E = p, N = p = 0, G = null; E !== null && N < y.length; N++) {
      E.index > N ? (G = E, E = null) : G = E.sibling;
      var M = m(u, E, y[N], w);
      if (M === null) {
        E === null && (E = G);
        break;
      }
      t && E && M.alternate === null && e(u, E), p = l(M, p, N), S === null ? C = M : S.sibling = M, S = M, E = G;
    }
    if (N === y.length) return a(u, E), Z && Ba(u, N), C;
    if (E === null) {
      for (; N < y.length; N++) E = h(u, y[N], w), E !== null && (p = l(E, p, N), S === null ? C = E : S.sibling = E, S = E);
      return Z && Ba(u, N), C;
    }
    for (E = n(E); N < y.length; N++) G = g(E, u, N, y[N], w), G !== null && (t && G.alternate !== null && E.delete(G.key === null ? N : G.key), p = l(G, p, N), S === null ? C = G : S.sibling = G, S = G);
    return t && E.forEach(function (F) {
      return e(u, F);
    }), Z && Ba(u, N), C;
  }
  function x(u, p, y, w) {
    if (y == null) throw Error(B(151));
    for (var C = null, S = null, E = p, N = p = 0, G = null, M = y.next(); E !== null && !M.done; N++, M = y.next()) {
      E.index > N ? (G = E, E = null) : G = E.sibling;
      var F = m(u, E, M.value, w);
      if (F === null) {
        E === null && (E = G);
        break;
      }
      t && E && F.alternate === null && e(u, E), p = l(F, p, N), S === null ? C = F : S.sibling = F, S = F, E = G;
    }
    if (M.done) return a(u, E), Z && Ba(u, N), C;
    if (E === null) {
      for (; !M.done; N++, M = y.next()) M = h(u, M.value, w), M !== null && (p = l(M, p, N), S === null ? C = M : S.sibling = M, S = M);
      return Z && Ba(u, N), C;
    }
    for (E = n(E); !M.done; N++, M = y.next()) M = g(E, u, N, M.value, w), M !== null && (t && M.alternate !== null && E.delete(M.key === null ? N : M.key), p = l(M, p, N), S === null ? C = M : S.sibling = M, S = M);
    return t && E.forEach(function (j) {
      return e(u, j);
    }), Z && Ba(u, N), C;
  }
  function b(u, p, y, w) {
    if (typeof y === "object" && y !== null && y.type === _i && y.key === null && (y = y.props.children), typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case pr:
          t: {
            for (var C = y.key; p !== null;) {
              if (p.key === C) {
                if (C = y.type, C === _i) {
                  if (p.tag === 7) {
                    a(u, p.sibling), w = i(p, y.props.children), w.return = u, u = w;
                    break t;
                  }
                } else if (p.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Ja && jn(C) === p.type) {
                  a(u, p.sibling), w = i(p, y.props), Ml(w, y), w.return = u, u = w;
                  break t;
                }
                a(u, p);
                break;
              } else e(u, p);
              p = p.sibling;
            }
            y.type === _i ? (w = Yn(y.props.children, u.mode, w, y.key), w.return = u, u = w) : (w = Mr(y.type, y.key, y.props, null, u.mode, w), Ml(w, y), w.return = u, u = w);
          }
          return s(u);
        case Ul:
          t: {
            for (C = y.key; p !== null;) {
              if (p.key === C) {
                if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                  a(u, p.sibling), w = i(p, y.children || []), w.return = u, u = w;
                  break t;
                } else {
                  a(u, p);
                  break;
                }
              } else e(u, p);
              p = p.sibling;
            }
            w = Ic(y, u.mode, w), w.return = u, u = w;
          }
          return s(u);
        case Ja:
          return y = jn(y), b(u, p, y, w);
      }
      if (Fl(y)) return A(u, p, y, w);
      if (Ol(y)) {
        if (C = Ol(y), typeof C !== "function") throw Error(B(150));
        return y = C.call(y), x(u, p, y, w);
      }
      if (typeof y.then === "function") return b(u, p, xr(y), w);
      if (y.$$typeof === Da) return b(u, p, Ar(u, y), w);
      wr(u, y);
    }
    return typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint" ? (y = "" + y, p !== null && p.tag === 6 ? (a(u, p.sibling), w = i(p, y), w.return = u, u = w) : (a(u, p), w = Zc(y, u.mode, w), w.return = u, u = w), s(u)) : a(u, p);
  }
  return function (u, p, y, w) {
    try {
      ds = 0;
      var C = b(u, p, y, w);
      return Ki = null, C;
    } catch (E) {
      if (E === ll || E === _o) throw E;
      var S = Ae(29, E, null, u.mode);
      return S.lanes = w, S.return = u, S;
    } finally {}
  };
}
var Pn = xg(!0),
  wg = xg(!1),
  $a = !1;
function Od(t) {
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
function Uu(t, e) {
  t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
    baseState: t.baseState,
    firstBaseUpdate: t.firstBaseUpdate,
    lastBaseUpdate: t.lastBaseUpdate,
    shared: t.shared,
    callbacks: null
  });
}
function In(t) {
  return {
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  };
}
function Wn(t, e, a) {
  var n = t.updateQueue;
  if (n === null) return null;
  if (n = n.shared, (X & 2) !== 0) {
    var i = n.pending;
    return i === null ? e.next = e : (e.next = i.next, i.next = e), n.pending = e, e = Xr(t), mg(t, null, a), e;
  }
  return Bo(t, n, e, a), Xr(t);
}
function Xl(t, e, a) {
  if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Lh(t, a);
  }
}
function Xc(t, e) {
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
var Fu = !1;
function Jl() {
  if (Fu) {
    var t = ji;
    if (t !== null) throw t;
  }
}
function $l(t, e, a, n) {
  Fu = !1;
  var i = t.updateQueue;
  $a = !1;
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
      if (g ? (V & m) === m : (n & m) === m) {
        m !== 0 && m === Wi && (Fu = !0), f !== null && (f = f.next = {
          lane: 0,
          tag: r.tag,
          payload: r.payload,
          callback: null,
          next: null
        });
        t: {
          var A = t,
            x = r;
          m = e;
          var b = a;
          switch (x.tag) {
            case 1:
              if (A = x.payload, typeof A === "function") {
                h = A.call(b, h, m);
                break t;
              }
              h = A;
              break t;
            case 3:
              A.flags = A.flags & -65537 | 128;
            case 0:
              if (A = x.payload, m = typeof A === "function" ? A.call(b, h, m) : A, m === null || m === void 0) break t;
              h = ht({}, h, m);
              break t;
            case 2:
              $a = !0;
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
    f === null && (c = h), i.baseState = c, i.firstBaseUpdate = d, i.lastBaseUpdate = f, l === null && (i.shared.lanes = 0), bn |= s, t.lanes = s, t.memoizedState = h;
  }
}
function Cg(t, e) {
  if (typeof t !== "function") throw Error(B(191, t));
  t.call(e);
}
function Sg(t, e) {
  var a = t.callbacks;
  if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) Cg(a[t], e);
}
var Xi = fa(null),
  to = fa(0);
function Rp(t, e) {
  t = Fa, ot(to, t), ot(Xi, e), Fa = t | e.baseLanes;
}
function Lu() {
  ot(to, Fa), ot(Xi, Xi.current);
}
function Td() {
  Fa = to.current, qt(Xi), qt(to);
}
var Be = fa(null),
  Fe = null;
function tn(t) {
  var e = t.alternate;
  ot(Et, Et.current & 1), ot(Be, t), Fe === null && (e === null || Xi.current !== null ? Fe = t : e.memoizedState !== null && (Fe = t));
}
function Hu(t) {
  ot(Et, Et.current), ot(Be, t), Fe === null && (Fe = t);
}
function Eg(t) {
  t.tag === 22 ? (ot(Et, Et.current), ot(Be, t), Fe === null && (Fe = t)) : en(t);
}
function en() {
  ot(Et, Et.current), ot(Be, Be.current);
}
function be(t) {
  qt(Be), Fe === t && (Fe = null), qt(Et);
}
var Et = fa(0);
function eo(t) {
  for (var e = t; e !== null;) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (a !== null && (a = a.dehydrated, a === null || rd(a) || od(a))) return e;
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
var Ga = 0,
  H = null,
  lt = null,
  Ot = null,
  ao = !1,
  Qi = !1,
  ti = !1,
  no = 0,
  fs = 0,
  Yi = null,
  V9 = 0;
function wt() {
  throw Error(B(321));
}
function Md(t, e) {
  if (e === null) return !1;
  for (var a = 0; a < e.length && a < t.length; a++) if (!Ee(t[a], e[a])) return !1;
  return !0;
}
function zd(t, e, a, n, i, l) {
  return Ga = l, H = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, L.H = t === null || t.memoizedState === null ? av : Yd, ti = !1, l = a(n, i), ti = !1, Qi && (l = _g(e, a, n, i)), Bg(t), l;
}
function Bg(t) {
  L.H = ms;
  var e = lt !== null && lt.next !== null;
  if (Ga = 0, Ot = lt = H = null, ao = !1, fs = 0, Yi = null, e) throw Error(B(300));
  t === null || zt || (t = t.dependencies, t !== null && $r(t) && (zt = !0));
}
function _g(t, e, a, n) {
  H = t;
  var i = 0;
  do {
    if (Qi && (Yi = null), fs = 0, Qi = !1, 25 <= i) throw Error(B(301));
    if (i += 1, Ot = lt = null, t.updateQueue != null) {
      var l = t.updateQueue;
      l.lastEffect = null, l.events = null, l.stores = null, l.memoCache != null && (l.memoCache.index = 0);
    }
    L.H = nv, l = e(a, n);
  } while (Qi);
  return l;
}
function Z9() {
  var t = L.H,
    e = t.useState()[0];
  return e = typeof e.then === "function" ? Bs(e) : e, t = t.useState()[0], (lt !== null ? lt.memoizedState : null) !== t && (H.flags |= 1024), e;
}
function Gd() {
  var t = no !== 0;
  return no = 0, t;
}
function Rd(t, e, a) {
  e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
}
function Ud(t) {
  if (ao) {
    for (t = t.memoizedState; t !== null;) {
      var e = t.queue;
      e !== null && (e.pending = null), t = t.next;
    }
    ao = !1;
  }
  Ga = 0, Ot = lt = H = null, Qi = !1, fs = no = 0, Yi = null;
}
function ne() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return Ot === null ? H.memoizedState = Ot = t : Ot = Ot.next = t, Ot;
}
function Bt() {
  if (lt === null) {
    var t = H.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = lt.next;
  var e = Ot === null ? H.memoizedState : Ot.next;
  if (e !== null) Ot = e, lt = t;else {
    if (t === null) {
      if (H.alternate === null) throw Error(B(467));
      throw Error(B(310));
    }
    lt = t, t = {
      memoizedState: lt.memoizedState,
      baseState: lt.baseState,
      baseQueue: lt.baseQueue,
      queue: lt.queue,
      next: null
    }, Ot === null ? H.memoizedState = Ot = t : Ot = Ot.next = t;
  }
  return Ot;
}
function Do() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function Bs(t) {
  var e = fs;
  return fs += 1, Yi === null && (Yi = []), t = Ag(Yi, t, e), e = H, (Ot === null ? e.memoizedState : Ot.next) === null && (e = e.alternate, L.H = e === null || e.memoizedState === null ? av : Yd), t;
}
function No(t) {
  if (t !== null && typeof t === "object") {
    if (typeof t.then === "function") return Bs(t);
    if (t.$$typeof === Da) return It(t);
  }
  throw Error(B(438, String(t)));
}
function Fd(t) {
  var e = null,
    a = H.updateQueue;
  if (a !== null && (e = a.memoCache), e == null) {
    var n = H.alternate;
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
  }), a === null && (a = Do(), H.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0) for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = T0;
  return e.index++, a;
}
function Ra(t, e) {
  return typeof e === "function" ? e(t) : e;
}
function Gr(t) {
  var e = Bt();
  return Ld(e, lt, t);
}
function Ld(t, e, a) {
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
      if (h !== d.lane ? (V & h) === h : (Ga & h) === h) {
        var m = d.revertLane;
        if (m === 0) c !== null && (c = c.next = {
          lane: 0,
          revertLane: 0,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }), h === Wi && (f = !0);else if ((Ga & m) === m) {
          d = d.next, m === Wi && (f = !0);
          continue;
        } else h = {
          lane: 0,
          revertLane: d.revertLane,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }, c === null ? (r = c = h, s = l) : c = c.next = h, H.lanes |= m, bn |= m;
        h = d.action, ti && a(l, h), l = d.hasEagerState ? d.eagerState : a(l, h);
      } else m = {
        lane: h,
        revertLane: d.revertLane,
        gesture: d.gesture,
        action: d.action,
        hasEagerState: d.hasEagerState,
        eagerState: d.eagerState,
        next: null
      }, c === null ? (r = c = m, s = l) : c = c.next = m, H.lanes |= h, bn |= h;
      d = d.next;
    } while (d !== null && d !== e);
    if (c === null ? s = l : c.next = r, !Ee(l, t.memoizedState) && (zt = !0, f && (a = ji, a !== null))) throw a;
    t.memoizedState = l, t.baseState = s, t.baseQueue = c, n.lastRenderedState = l;
  }
  return i === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
}
function Jc(t) {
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
function Dg(t, e, a) {
  var n = H,
    i = Bt(),
    l = Z;
  if (l) {
    if (a === void 0) throw Error(B(407));
    a = a();
  } else a = e();
  var s = !Ee((lt || i).memoizedState, a);
  if (s && (i.memoizedState = a, zt = !0), i = i.queue, Hd(Og.bind(null, n, i, t), [t]), i.getSnapshot !== e || s || Ot !== null && Ot.memoizedState.tag & 1) {
    if (n.flags |= 2048, Ji(9, {
      destroy: void 0
    }, kg.bind(null, n, i, a, e), null), st === null) throw Error(B(349));
    l || (Ga & 127) !== 0 || Ng(n, e, a);
  }
  return a;
}
function Ng(t, e, a) {
  t.flags |= 16384, t = {
    getSnapshot: e,
    value: a
  }, e = H.updateQueue, e === null ? (e = Do(), H.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
}
function kg(t, e, a, n) {
  e.value = a, e.getSnapshot = n, Tg(e) && Mg(t);
}
function Og(t, e, a) {
  return a(function () {
    Tg(e) && Mg(t);
  });
}
function Tg(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var a = e();
    return !Ee(t, a);
  } catch (n) {
    return !0;
  }
}
function Mg(t) {
  var e = li(t, 2);
  e !== null && de(e, t, 2);
}
function qu(t) {
  var e = ne();
  if (typeof t === "function") {
    var a = t;
    if (t = a(), ti) {
      nn(!0);
      try {
        a();
      } finally {
        nn(!1);
      }
    }
  }
  return e.memoizedState = e.baseState = t, e.queue = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: Ra,
    lastRenderedState: t
  }, e;
}
function zg(t, e, a, n) {
  return t.baseState = a, Ld(t, lt, typeof n === "function" ? n : Ra);
}
function I9(t, e, a, n, i) {
  if (Oo(t)) throw Error(B(485));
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
    L.T !== null ? a(!0) : l.isTransition = !1, n(l), a = e.pending, a === null ? (l.next = e.pending = l, Gg(e, l)) : (l.next = a.next, e.pending = a.next = l);
  }
}
function Gg(t, e) {
  var {
      action: a,
      payload: n
    } = e,
    i = t.state;
  if (e.isTransition) {
    var l = L.T,
      s = {};
    L.T = s;
    try {
      var r = a(i, n),
        c = L.S;
      c !== null && c(s, r), Up(t, e, r);
    } catch (d) {
      ju(t, e, d);
    } finally {
      l !== null && s.types !== null && (l.types = s.types), L.T = l;
    }
  } else try {
    l = a(i, n), Up(t, e, l);
  } catch (d) {
    ju(t, e, d);
  }
}
function Up(t, e, a) {
  a !== null && typeof a === "object" && typeof a.then === "function" ? a.then(function (n) {
    Fp(t, e, n);
  }, function (n) {
    return ju(t, e, n);
  }) : Fp(t, e, a);
}
function Fp(t, e, a) {
  e.status = "fulfilled", e.value = a, Rg(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Gg(t, a)));
}
function ju(t, e, a) {
  var n = t.pending;
  if (t.pending = null, n !== null) {
    n = n.next;
    do e.status = "rejected", e.reason = a, Rg(e), e = e.next; while (e !== n);
  }
  __tunnel.setUrlProp(t, "action", null);
}
function Rg(t) {
  t = t.listeners;
  for (var e = 0; e < t.length; e++) (0, t[e])();
}
function Ug(t, e) {
  return e;
}
function Lp(t, e) {
  if (Z) {
    var a = st.formState;
    if (a !== null) {
      t: {
        var n = H;
        if (Z) {
          if (pt) {
            e: {
              var i = pt;
              for (var l = Ue; i.nodeType !== 8;) {
                if (!l) {
                  i = null;
                  break e;
                }
                if (i = He(i.nextSibling), i === null) {
                  i = null;
                  break e;
                }
              }
              l = i.data, i = l === "F!" || l === "F" ? i : null;
            }
            if (i) {
              pt = He(i.nextSibling), n = i.data === "F!";
              break t;
            }
          }
          vn(n);
        }
        n = !1;
      }
      n && (e = a[0]);
    }
  }
  return a = ne(), a.memoizedState = a.baseState = e, n = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: Ug,
    lastRenderedState: e
  }, a.queue = n, a = Pg.bind(null, H, n), n.dispatch = a, n = qu(!1), l = Qd.bind(null, H, !1, n.queue), n = ne(), i = {
    state: e,
    dispatch: null,
    action: t,
    pending: null
  }, n.queue = i, a = I9.bind(null, H, i, l, a), i.dispatch = a, n.memoizedState = t, [e, a, !1];
}
function Hp(t) {
  var e = Bt();
  return Fg(e, lt, t);
}
function Fg(t, e, a) {
  if (e = Ld(t, e, Ug)[0], t = Gr(Ra)[0], typeof e === "object" && e !== null && typeof e.then === "function") try {
    var n = Bs(e);
  } catch (s) {
    if (s === ll) throw _o;
    throw s;
  } else n = e;
  e = Bt();
  var i = e.queue,
    l = i.dispatch;
  return a !== e.memoizedState && (H.flags |= 2048, Ji(9, {
    destroy: void 0
  }, W9.bind(null, i, a), null)), [n, l, t];
}
function W9(t, e) {
  __tunnel.setUrlProp(t, "action", e);
}
function qp(t) {
  var e = Bt(),
    a = lt;
  if (a !== null) return Fg(e, a, t);
  Bt(), e = e.memoizedState, a = Bt();
  var n = a.queue.dispatch;
  return a.memoizedState = t, [e, n, !1];
}
function Ji(t, e, a, n) {
  return t = {
    tag: t,
    create: a,
    deps: n,
    inst: e,
    next: null
  }, e = H.updateQueue, e === null && (e = Do(), H.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (n = a.next, a.next = t, t.next = n, e.lastEffect = t), t;
}
function Lg() {
  return Bt().memoizedState;
}
function Rr(t, e, a, n) {
  var i = ne();
  H.flags |= t, i.memoizedState = Ji(1 | e, {
    destroy: void 0
  }, a, n === void 0 ? null : n);
}
function ko(t, e, a, n) {
  var i = Bt();
  n = n === void 0 ? null : n;
  var l = i.memoizedState.inst;
  lt !== null && n !== null && Md(n, lt.memoizedState.deps) ? i.memoizedState = Ji(e, l, a, n) : (H.flags |= t, i.memoizedState = Ji(1 | e, l, a, n));
}
function jp(t, e) {
  Rr(8390656, 8, t, e);
}
function Hd(t, e) {
  ko(2048, 8, t, e);
}
function X9(t) {
  H.flags |= 4;
  var e = H.updateQueue;
  if (e === null) e = Do(), H.updateQueue = e, e.events = [t];else {
    var a = e.events;
    a === null ? e.events = [t] : a.push(t);
  }
}
function Hg(t) {
  var e = Bt().memoizedState;
  return X9({
    ref: e,
    nextImpl: t
  }), function () {
    if ((X & 2) !== 0) throw Error(B(440));
    return e.impl.apply(void 0, arguments);
  };
}
function qg(t, e) {
  return ko(4, 2, t, e);
}
function jg(t, e) {
  return ko(4, 4, t, e);
}
function Kg(t, e) {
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
function Qg(t, e, a) {
  a = a !== null && a !== void 0 ? a.concat([t]) : null, ko(4, 4, Kg.bind(null, e, t), a);
}
function qd() {}
function Yg(t, e) {
  var a = Bt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Md(e, n[1])) return n[0];
  return a.memoizedState = [t, e], t;
}
function Vg(t, e) {
  var a = Bt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Md(e, n[1])) return n[0];
  if (n = t(), ti) {
    nn(!0);
    try {
      t();
    } finally {
      nn(!1);
    }
  }
  return a.memoizedState = [n, e], n;
}
function jd(t, e, a) {
  if (a === void 0 || (Ga & 1073741824) !== 0 && (V & 261930) === 0) return t.memoizedState = e;
  return t.memoizedState = a, t = Ov(), H.lanes |= t, bn |= t, a;
}
function Zg(t, e, a, n) {
  if (Ee(a, e)) return a;
  if (Xi.current !== null) return t = jd(t, a, n), Ee(t, e) || (zt = !0), t;
  if ((Ga & 42) === 0 || (Ga & 1073741824) !== 0 && (V & 261930) === 0) return zt = !0, t.memoizedState = a;
  return t = Ov(), H.lanes |= t, bn |= t, e;
}
function Ig(t, e, a, n, i) {
  var l = J.p;
  J.p = l !== 0 && 8 > l ? l : 8;
  var s = L.T,
    r = {};
  L.T = r, Qd(t, !1, e, a);
  try {
    var c = i(),
      d = L.S;
    if (d !== null && d(r, c), c !== null && typeof c === "object" && typeof c.then === "function") {
      var f = Y9(c, n);
      Pl(t, e, f, Le(t));
    } else Pl(t, e, n, Le(t));
  } catch (h) {
    Pl(t, e, {
      then: function () {},
      status: "rejected",
      reason: h
    }, Le());
  } finally {
    J.p = l, s !== null && r.types !== null && (s.types = r.types), L.T = s;
  }
}
function J9() {}
function Ku(t, e, a, n) {
  if (t.tag !== 5) throw Error(B(476));
  var i = Wg(t).queue;
  Ig(t, i, e, Qn, a === null ? J9 : function () {
    return Xg(t), a(n);
  });
}
function Wg(t) {
  var e = t.memoizedState;
  if (e !== null) return e;
  e = {
    memoizedState: Qn,
    baseState: Qn,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ra,
      lastRenderedState: Qn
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
      lastRenderedReducer: Ra,
      lastRenderedState: a
    },
    next: null
  }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
}
function Xg(t) {
  var e = Wg(t);
  e.next === null && (e = t.alternate.memoizedState), Pl(t, e.next.queue, {}, Le());
}
function Kd() {
  return It(gs);
}
function Jg() {
  return Bt().memoizedState;
}
function $g() {
  return Bt().memoizedState;
}
function $9(t) {
  for (var e = t.return; e !== null;) {
    switch (e.tag) {
      case 24:
      case 3:
        var a = Le();
        t = In(a);
        var n = Wn(e, t, a);
        n !== null && (de(n, e, a), Xl(n, e, a)), e = {
          cache: Dd()
        }, t.payload = e;
        return;
    }
    e = e.return;
  }
}
function P9(t, e, a) {
  var n = Le();
  a = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Oo(t) ? tv(e, a) : (a = Sd(t, e, a, n), a !== null && (de(a, t, n), ev(a, e, n)));
}
function Pg(t, e, a) {
  var n = Le();
  Pl(t, e, a, n);
}
function Pl(t, e, a, n) {
  var i = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (Oo(t)) tv(e, i);else {
    var l = t.alternate;
    if (t.lanes === 0 && (l === null || l.lanes === 0) && (l = e.lastRenderedReducer, l !== null)) try {
      var s = e.lastRenderedState,
        r = l(s, a);
      if (i.hasEagerState = !0, i.eagerState = r, Ee(r, s)) return Bo(t, e, i, 0), st === null && Eo(), !1;
    } catch (c) {} finally {}
    if (a = Sd(t, e, i, n), a !== null) return de(a, t, n), ev(a, e, n), !0;
  }
  return !1;
}
function Qd(t, e, a, n) {
  if (n = {
    lane: 2,
    revertLane: Pd(),
    gesture: null,
    action: n,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Oo(t)) {
    if (e) throw Error(B(479));
  } else e = Sd(t, a, n, 2), e !== null && de(e, t, 2);
}
function Oo(t) {
  var e = t.alternate;
  return t === H || e !== null && e === H;
}
function tv(t, e) {
  Qi = ao = !0;
  var a = t.pending;
  a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
}
function ev(t, e, a) {
  if ((a & 4194048) !== 0) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Lh(t, a);
  }
}
var ms = {
  readContext: It,
  use: No,
  useCallback: wt,
  useContext: wt,
  useEffect: wt,
  useImperativeHandle: wt,
  useLayoutEffect: wt,
  useInsertionEffect: wt,
  useMemo: wt,
  useReducer: wt,
  useRef: wt,
  useState: wt,
  useDebugValue: wt,
  useDeferredValue: wt,
  useTransition: wt,
  useSyncExternalStore: wt,
  useId: wt,
  useHostTransitionStatus: wt,
  useFormState: wt,
  useActionState: wt,
  useOptimistic: wt,
  useMemoCache: wt,
  useCacheRefresh: wt
};
ms.useEffectEvent = wt;
var av = {
    readContext: It,
    use: No,
    useCallback: function (t, e) {
      return ne().memoizedState = [t, e === void 0 ? null : e], t;
    },
    useContext: It,
    useEffect: jp,
    useImperativeHandle: function (t, e, a) {
      a = a !== null && a !== void 0 ? a.concat([t]) : null, Rr(4194308, 4, Kg.bind(null, e, t), a);
    },
    useLayoutEffect: function (t, e) {
      return Rr(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      Rr(4, 2, t, e);
    },
    useMemo: function (t, e) {
      var a = ne();
      e = e === void 0 ? null : e;
      var n = t();
      if (ti) {
        nn(!0);
        try {
          t();
        } finally {
          nn(!1);
        }
      }
      return a.memoizedState = [n, e], n;
    },
    useReducer: function (t, e, a) {
      var n = ne();
      if (a !== void 0) {
        var i = a(e);
        if (ti) {
          nn(!0);
          try {
            a(e);
          } finally {
            nn(!1);
          }
        }
      } else i = e;
      return n.memoizedState = n.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, n.queue = t, t = t.dispatch = P9.bind(null, H, t), [n.memoizedState, t];
    },
    useRef: function (t) {
      var e = ne();
      return t = {
        current: t
      }, e.memoizedState = t;
    },
    useState: function (t) {
      t = qu(t);
      var e = t.queue,
        a = Pg.bind(null, H, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: qd,
    useDeferredValue: function (t, e) {
      var a = ne();
      return jd(a, t, e);
    },
    useTransition: function () {
      var t = qu(!1);
      return t = Ig.bind(null, H, t.queue, !0, !1), ne().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function (t, e, a) {
      var n = H,
        i = ne();
      if (Z) {
        if (a === void 0) throw Error(B(407));
        a = a();
      } else {
        if (a = e(), st === null) throw Error(B(349));
        (V & 127) !== 0 || Ng(n, e, a);
      }
      i.memoizedState = a;
      var l = {
        value: a,
        getSnapshot: e
      };
      return i.queue = l, jp(Og.bind(null, n, l, t), [t]), n.flags |= 2048, Ji(9, {
        destroy: void 0
      }, kg.bind(null, n, l, a, e), null), a;
    },
    useId: function () {
      var t = ne(),
        e = st.identifierPrefix;
      if (Z) {
        var a = ca,
          n = oa;
        a = (n & ~(1 << 32 - Se(n) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = no++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else a = V9++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Kd,
    useFormState: Lp,
    useActionState: Lp,
    useOptimistic: function (t) {
      var e = ne();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = Qd.bind(null, H, !0, a), a.dispatch = e, [t, e];
    },
    useMemoCache: Fd,
    useCacheRefresh: function () {
      return ne().memoizedState = $9.bind(null, H);
    },
    useEffectEvent: function (t) {
      var e = ne(),
        a = {
          impl: t
        };
      return e.memoizedState = a, function () {
        if ((X & 2) !== 0) throw Error(B(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  },
  Yd = {
    readContext: It,
    use: No,
    useCallback: Yg,
    useContext: It,
    useEffect: Hd,
    useImperativeHandle: Qg,
    useInsertionEffect: qg,
    useLayoutEffect: jg,
    useMemo: Vg,
    useReducer: Gr,
    useRef: Lg,
    useState: function () {
      return Gr(Ra);
    },
    useDebugValue: qd,
    useDeferredValue: function (t, e) {
      var a = Bt();
      return Zg(a, lt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Gr(Ra)[0],
        e = Bt().memoizedState;
      return [typeof t === "boolean" ? t : Bs(t), e];
    },
    useSyncExternalStore: Dg,
    useId: Jg,
    useHostTransitionStatus: Kd,
    useFormState: Hp,
    useActionState: Hp,
    useOptimistic: function (t, e) {
      var a = Bt();
      return zg(a, lt, t, e);
    },
    useMemoCache: Fd,
    useCacheRefresh: $g
  };
Yd.useEffectEvent = Hg;
var nv = {
  readContext: It,
  use: No,
  useCallback: Yg,
  useContext: It,
  useEffect: Hd,
  useImperativeHandle: Qg,
  useInsertionEffect: qg,
  useLayoutEffect: jg,
  useMemo: Vg,
  useReducer: Jc,
  useRef: Lg,
  useState: function () {
    return Jc(Ra);
  },
  useDebugValue: qd,
  useDeferredValue: function (t, e) {
    var a = Bt();
    return lt === null ? jd(a, t, e) : Zg(a, lt.memoizedState, t, e);
  },
  useTransition: function () {
    var t = Jc(Ra)[0],
      e = Bt().memoizedState;
    return [typeof t === "boolean" ? t : Bs(t), e];
  },
  useSyncExternalStore: Dg,
  useId: Jg,
  useHostTransitionStatus: Kd,
  useFormState: qp,
  useActionState: qp,
  useOptimistic: function (t, e) {
    var a = Bt();
    if (lt !== null) return zg(a, lt, t, e);
    return a.baseState = t, [t, a.queue.dispatch];
  },
  useMemoCache: Fd,
  useCacheRefresh: $g
};
nv.useEffectEvent = Hg;
function $c(t, e, a, n) {
  e = t.memoizedState, a = a(n, e), a = a === null || a === void 0 ? e : ht({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
}
var Qu = {
  enqueueSetState: function (t, e, a) {
    t = t._reactInternals;
    var n = Le(),
      i = In(n);
    i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (de(e, t, n), Xl(e, t, n));
  },
  enqueueReplaceState: function (t, e, a) {
    t = t._reactInternals;
    var n = Le(),
      i = In(n);
    i.tag = 1, i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (de(e, t, n), Xl(e, t, n));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var a = Le(),
      n = In(a);
    n.tag = 2, e !== void 0 && e !== null && (n.callback = e), e = Wn(t, n, a), e !== null && (de(e, t, a), Xl(e, t, a));
  }
};
function Kp(t, e, a, n, i, l, s) {
  return t = t.stateNode, typeof t.shouldComponentUpdate === "function" ? t.shouldComponentUpdate(n, l, s) : e.prototype && e.prototype.isPureReactComponent ? !os(a, n) || !os(i, l) : !0;
}
function Qp(t, e, a, n) {
  t = e.state, typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(a, n), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(a, n), e.state !== t && Qu.enqueueReplaceState(e, e.state, null);
}
function ei(t, e) {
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
function tA(t) {
  Wr(t);
}
function eA(t) {
  console.error(t);
}
function aA(t) {
  Wr(t);
}
function io(t, e) {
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
function Yp(t, e, a) {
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
function Yu(t, e, a) {
  return a = In(a), a.tag = 3, a.payload = {
    element: null
  }, a.callback = function () {
    io(t, e);
  }, a;
}
function iv(t) {
  return t = In(t), t.tag = 3, t;
}
function lv(t, e, a, n) {
  var i = a.type.getDerivedStateFromError;
  if (typeof i === "function") {
    var l = n.value;
    t.payload = function () {
      return i(l);
    }, t.callback = function () {
      Yp(e, a, n);
    };
  }
  var s = a.stateNode;
  s !== null && typeof s.componentDidCatch === "function" && (t.callback = function () {
    Yp(e, a, n), typeof i !== "function" && (dn === null ? dn = new Set([this]) : dn.add(this));
    var r = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: r !== null ? r : ""
    });
  });
}
function nA(t, e, a, n, i) {
  if (a.flags |= 32768, n !== null && typeof n === "object" && typeof n.then === "function") {
    if (e = a.alternate, e !== null && il(e, a, i, !0), a = Be.current, a !== null) {
      switch (a.tag) {
        case 31:
        case 13:
          return Fe === null ? co() : a.alternate === null && Ct === 0 && (Ct = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === Pr ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([n]) : e.add(n), cu(t, n, i)), !1;
        case 22:
          return a.flags |= 65536, n === Pr ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([n])
          }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([n]) : a.add(n)), cu(t, n, i)), !1;
      }
      throw Error(B(435, a.tag));
    }
    return cu(t, n, i), co(), !1;
  }
  if (Z) return e = Be.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, n !== Tu && (t = Error(B(422), {
    cause: n
  }), us(Re(t, a)))) : (n !== Tu && (e = Error(B(423), {
    cause: n
  }), us(Re(e, a))), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, n = Re(n, a), i = Yu(t.stateNode, n, i), Xc(t, i), Ct !== 4 && (Ct = 2)), !1;
  var l = Error(B(520), {
    cause: n
  });
  if (l = Re(l, a), as === null ? as = [l] : as.push(l), Ct !== 4 && (Ct = 2), e === null) return !0;
  n = Re(n, a), a = e;
  do {
    switch (a.tag) {
      case 3:
        return a.flags |= 65536, t = i & -i, a.lanes |= t, t = Yu(a.stateNode, n, t), Xc(a, t), !1;
      case 1:
        if (e = a.type, l = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError === "function" || l !== null && typeof l.componentDidCatch === "function" && (dn === null || !dn.has(l)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = iv(i), lv(i, t, a, n), Xc(a, i), !1;
    }
    a = a.return;
  } while (a !== null);
  return !1;
}
var Vd = Error(B(461)),
  zt = !1;
function Yt(t, e, a, n) {
  e.child = t === null ? wg(e, null, a, n) : Pn(e, t.child, a, n);
}
function Vp(t, e, a, n, i) {
  a = a.render;
  var l = e.ref;
  if ("ref" in n) {
    var s = {};
    for (var r in n) r !== "ref" && (s[r] = n[r]);
  } else s = n;
  if ($n(e), n = zd(t, e, a, s, l, i), r = Gd(), t !== null && !zt) return Rd(t, e, i), Ua(t, e, i);
  return Z && r && Bd(e), e.flags |= 1, Yt(t, e, n, i), e.child;
}
function Zp(t, e, a, n, i) {
  if (t === null) {
    var l = a.type;
    if (typeof l === "function" && !Ed(l) && l.defaultProps === void 0 && a.compare === null) return e.tag = 15, e.type = l, sv(t, e, l, n, i);
    return t = Mr(a.type, null, n, e, e.mode, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  if (l = t.child, !Zd(t, i)) {
    var s = l.memoizedProps;
    if (a = a.compare, a = a !== null ? a : os, a(s, n) && t.ref === e.ref) return Ua(t, e, i);
  }
  return e.flags |= 1, t = Oa(l, n), t.ref = e.ref, t.return = e, e.child = t;
}
function sv(t, e, a, n, i) {
  if (t !== null) {
    var l = t.memoizedProps;
    if (os(l, n) && t.ref === e.ref) if (zt = !1, e.pendingProps = n = l, Zd(t, i)) (t.flags & 131072) !== 0 && (zt = !0);else return e.lanes = t.lanes, Ua(t, e, i);
  }
  return Vu(t, e, a, n, i);
}
function rv(t, e, a, n) {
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
      return Ip(t, e, l, a, n);
    }
    if ((a & 536870912) !== 0) e.memoizedState = {
      baseLanes: 0,
      cachePool: null
    }, t !== null && zr(e, l !== null ? l.cachePool : null), l !== null ? Rp(e, l) : Lu(), Eg(e);else return n = e.lanes = 536870912, Ip(t, e, l !== null ? l.baseLanes | a : a, a, n);
  } else l !== null ? (zr(e, l.cachePool), Rp(e, l), en(e), e.memoizedState = null) : (t !== null && zr(e, null), Lu(), en(e));
  return Yt(t, e, i, a), e.child;
}
function jl(t, e) {
  return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  }), e.sibling;
}
function Ip(t, e, a, n, i) {
  var l = Nd();
  return l = l === null ? null : {
    parent: Mt._currentValue,
    pool: l
  }, e.memoizedState = {
    baseLanes: a,
    cachePool: l
  }, t !== null && zr(e, null), Lu(), Eg(e), t !== null && il(t, e, n, !0), e.childLanes = i, null;
}
function Ur(t, e) {
  return e = lo({
    mode: e.mode,
    children: e.children
  }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e;
}
function Wp(t, e, a) {
  return Pn(e, t.child, null, a), t = Ur(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
}
function iA(t, e, a) {
  var n = e.pendingProps,
    i = (e.flags & 128) !== 0;
  if (e.flags &= -129, t === null) {
    if (Z) {
      if (n.mode === "hidden") return t = Ur(e, n), e.lanes = 536870912, jl(null, t);
      if (Hu(e), (t = pt) ? (t = ty(t, Ue), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: gn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = hg(t), a.return = e, e.child = a, Zt = e, pt = null)) : t = null, t === null) throw vn(e);
      return e.lanes = 536870912, null;
    }
    return Ur(e, n);
  }
  var l = t.memoizedState;
  if (l !== null) {
    var s = l.dehydrated;
    if (Hu(e), i) {
      if (e.flags & 256) e.flags &= -257, e = Wp(t, e, a);else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;else throw Error(B(558));
    } else if (zt || il(t, e, a, !1), i = (a & t.childLanes) !== 0, zt || i) {
      if (n = st, n !== null && (s = Hh(n, a), s !== 0 && s !== l.retryLane)) throw l.retryLane = s, li(t, s), de(n, t, s), Vd;
      co(), e = Wp(t, e, a);
    } else t = l.treeContext, pt = He(s.nextSibling), Zt = e, Z = !0, un = null, Ue = !1, t !== null && vg(e, t), e = Ur(e, n), e.flags |= 4096;
    return e;
  }
  return t = Oa(t.child, {
    mode: n.mode,
    children: n.children
  }), t.ref = e.ref, e.child = t, t.return = e, t;
}
function Fr(t, e) {
  var a = e.ref;
  if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);else {
    if (typeof a !== "function" && typeof a !== "object") throw Error(B(284));
    if (t === null || t.ref !== a) e.flags |= 4194816;
  }
}
function Vu(t, e, a, n, i) {
  if ($n(e), a = zd(t, e, a, n, void 0, i), n = Gd(), t !== null && !zt) return Rd(t, e, i), Ua(t, e, i);
  return Z && n && Bd(e), e.flags |= 1, Yt(t, e, a, i), e.child;
}
function Xp(t, e, a, n, i, l) {
  if ($n(e), e.updateQueue = null, a = _g(e, n, a, i), Bg(t), n = Gd(), t !== null && !zt) return Rd(t, e, l), Ua(t, e, l);
  return Z && n && Bd(e), e.flags |= 1, Yt(t, e, a, l), e.child;
}
function Jp(t, e, a, n, i) {
  if ($n(e), e.stateNode === null) {
    var l = Gi,
      s = a.contextType;
    typeof s === "object" && s !== null && (l = It(s)), l = new a(n, l), e.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, l.updater = Qu, e.stateNode = l, l._reactInternals = e, l = e.stateNode, l.props = n, l.state = e.memoizedState, l.refs = {}, Od(e), s = a.contextType, l.context = typeof s === "object" && s !== null ? It(s) : Gi, l.state = e.memoizedState, s = a.getDerivedStateFromProps, typeof s === "function" && ($c(e, a, s, n), l.state = e.memoizedState), typeof a.getDerivedStateFromProps === "function" || typeof l.getSnapshotBeforeUpdate === "function" || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (s = l.state, typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount(), s !== l.state && Qu.enqueueReplaceState(l, l.state, null), $l(e, n, l, i), Jl(), l.state = e.memoizedState), typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !0;
  } else if (t === null) {
    l = e.stateNode;
    var r = e.memoizedProps,
      c = ei(a, r);
    l.props = c;
    var d = l.context,
      f = a.contextType;
    s = Gi, typeof f === "object" && f !== null && (s = It(f));
    var h = a.getDerivedStateFromProps;
    f = typeof h === "function" || typeof l.getSnapshotBeforeUpdate === "function", r = e.pendingProps !== r, f || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (r || d !== s) && Qp(e, l, n, s), $a = !1;
    var m = e.memoizedState;
    l.state = m, $l(e, n, l, i), Jl(), d = e.memoizedState, r || m !== d || $a ? (typeof h === "function" && ($c(e, a, h, n), d = e.memoizedState), (c = $a || Kp(e, a, c, n, m, d, s)) ? (f || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount === "function" && (e.flags |= 4194308)) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = d), l.props = n, l.state = d, l.context = s, n = c) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !1);
  } else {
    l = e.stateNode, Uu(t, e), s = e.memoizedProps, f = ei(a, s), l.props = f, h = e.pendingProps, m = l.context, d = a.contextType, c = Gi, typeof d === "object" && d !== null && (c = It(d)), r = a.getDerivedStateFromProps, (d = typeof r === "function" || typeof l.getSnapshotBeforeUpdate === "function") || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (s !== h || m !== c) && Qp(e, l, n, c), $a = !1, m = e.memoizedState, l.state = m, $l(e, n, l, i), Jl();
    var g = e.memoizedState;
    s !== h || m !== g || $a || t !== null && t.dependencies !== null && $r(t.dependencies) ? (typeof r === "function" && ($c(e, a, r, n), g = e.memoizedState), (f = $a || Kp(e, a, f, n, m, g, c) || t !== null && t.dependencies !== null && $r(t.dependencies)) ? (d || typeof l.UNSAFE_componentWillUpdate !== "function" && typeof l.componentWillUpdate !== "function" || (typeof l.componentWillUpdate === "function" && l.componentWillUpdate(n, g, c), typeof l.UNSAFE_componentWillUpdate === "function" && l.UNSAFE_componentWillUpdate(n, g, c)), typeof l.componentDidUpdate === "function" && (e.flags |= 4), typeof l.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024)) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = g), l.props = n, l.state = g, l.context = c, n = f) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), n = !1);
  }
  return l = n, Fr(t, e), n = (e.flags & 128) !== 0, l || n ? (l = e.stateNode, a = n && typeof a.getDerivedStateFromError !== "function" ? null : l.render(), e.flags |= 1, t !== null && n ? (e.child = Pn(e, t.child, null, i), e.child = Pn(e, null, a, i)) : Yt(t, e, a, i), e.memoizedState = l.state, t = e.child) : t = Ua(t, e, i), t;
}
function $p(t, e, a, n) {
  return Jn(), e.flags |= 256, Yt(t, e, a, n), e.child;
}
var Pc = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0,
  hydrationErrors: null
};
function tu(t) {
  return {
    baseLanes: t,
    cachePool: bg()
  };
}
function eu(t, e, a) {
  return t = t !== null ? t.childLanes & ~a : 0, e && (t |= xe), t;
}
function ov(t, e, a) {
  var n = e.pendingProps,
    i = !1,
    l = (e.flags & 128) !== 0,
    s;
  if ((s = l) || (s = t !== null && t.memoizedState === null ? !1 : (Et.current & 2) !== 0), s && (i = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
    if (Z) {
      if (i ? tn(e) : en(e), (t = pt) ? (t = ty(t, Ue), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: gn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = hg(t), a.return = e, e.child = a, Zt = e, pt = null)) : t = null, t === null) throw vn(e);
      return od(t) ? e.lanes = 32 : e.lanes = 536870912, null;
    }
    var r = n.children;
    if (n = n.fallback, i) return en(e), i = e.mode, r = lo({
      mode: "hidden",
      children: r
    }, i), n = Yn(n, i, a, null), r.return = e, n.return = e, r.sibling = n, e.child = r, n = e.child, n.memoizedState = tu(a), n.childLanes = eu(t, s, a), e.memoizedState = Pc, jl(null, n);
    return tn(e), Zu(e, r);
  }
  var c = t.memoizedState;
  if (c !== null && (r = c.dehydrated, r !== null)) {
    if (l) e.flags & 256 ? (tn(e), e.flags &= -257, e = au(t, e, a)) : e.memoizedState !== null ? (en(e), e.child = t.child, e.flags |= 128, e = null) : (en(e), r = n.fallback, i = e.mode, n = lo({
      mode: "visible",
      children: n.children
    }, i), r = Yn(r, i, a, null), r.flags |= 2, n.return = e, r.return = e, n.sibling = r, e.child = n, Pn(e, t.child, null, a), n = e.child, n.memoizedState = tu(a), n.childLanes = eu(t, s, a), e.memoizedState = Pc, e = jl(null, n));else if (tn(e), od(r)) {
      if (s = r.nextSibling && r.nextSibling.dataset, s) var d = s.dgst;
      s = d, n = Error(B(419)), n.stack = "", n.digest = s, us({
        value: n,
        source: null,
        stack: null
      }), e = au(t, e, a);
    } else if (zt || il(t, e, a, !1), s = (a & t.childLanes) !== 0, zt || s) {
      if (s = st, s !== null && (n = Hh(s, a), n !== 0 && n !== c.retryLane)) throw c.retryLane = n, li(t, n), de(s, t, n), Vd;
      rd(r) || co(), e = au(t, e, a);
    } else rd(r) ? (e.flags |= 192, e.child = t.child, e = null) : (t = c.treeContext, pt = He(r.nextSibling), Zt = e, Z = !0, un = null, Ue = !1, t !== null && vg(e, t), e = Zu(e, n.children), e.flags |= 4096);
    return e;
  }
  if (i) return en(e), r = n.fallback, i = e.mode, c = t.child, d = c.sibling, n = Oa(c, {
    mode: "hidden",
    children: n.children
  }), n.subtreeFlags = c.subtreeFlags & 65011712, d !== null ? r = Oa(d, r) : (r = Yn(r, i, a, null), r.flags |= 2), r.return = e, n.return = e, n.sibling = r, e.child = n, jl(null, n), n = e.child, r = t.child.memoizedState, r === null ? r = tu(a) : (i = r.cachePool, i !== null ? (c = Mt._currentValue, i = i.parent !== c ? {
    parent: c,
    pool: c
  } : i) : i = bg(), r = {
    baseLanes: r.baseLanes | a,
    cachePool: i
  }), n.memoizedState = r, n.childLanes = eu(t, s, a), e.memoizedState = Pc, jl(t.child, n);
  return tn(e), a = t.child, t = a.sibling, a = Oa(a, {
    mode: "visible",
    children: n.children
  }), a.return = e, a.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = a, e.memoizedState = null, a;
}
function Zu(t, e) {
  return e = lo({
    mode: "visible",
    children: e
  }, t.mode), e.return = t, t.child = e;
}
function lo(t, e) {
  return t = Ae(22, t, null, e), t.lanes = 0, t;
}
function au(t, e, a) {
  return Pn(e, t.child, null, a), t = Zu(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t;
}
function Pp(t, e, a) {
  t.lanes |= e;
  var n = t.alternate;
  n !== null && (n.lanes |= e), zu(t.return, e, a);
}
function nu(t, e, a, n, i, l) {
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
function cv(t, e, a) {
  var n = e.pendingProps,
    i = n.revealOrder,
    l = n.tail;
  n = n.children;
  var s = Et.current,
    r = (s & 2) !== 0;
  if (r ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, ot(Et, s), Yt(t, e, n, a), n = Z ? cs : 0, !r && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
    if (t.tag === 13) t.memoizedState !== null && Pp(t, a, e);else if (t.tag === 19) Pp(t, a, e);else if (t.child !== null) {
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
      for (i = null; a !== null;) t = a.alternate, t !== null && eo(t) === null && (i = a), a = a.sibling;
      a = i, a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), nu(e, !1, i, a, l, n);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      a = null, i = e.child;
      for (e.child = null; i !== null;) {
        if (t = i.alternate, t !== null && eo(t) === null) {
          e.child = i;
          break;
        }
        t = i.sibling, i.sibling = a, a = i, i = t;
      }
      nu(e, !0, a, null, l, n);
      break;
    case "together":
      nu(e, !1, null, null, void 0, n);
      break;
    default:
      e.memoizedState = null;
  }
  return e.child;
}
function Ua(t, e, a) {
  if (t !== null && (e.dependencies = t.dependencies), bn |= e.lanes, (a & e.childLanes) === 0) if (t !== null) {
    if (il(t, e, a, !1), (a & e.childLanes) === 0) return null;
  } else return null;
  if (t !== null && e.child !== t.child) throw Error(B(153));
  if (e.child !== null) {
    t = e.child, a = Oa(t, t.pendingProps), e.child = a;
    for (a.return = e; t.sibling !== null;) t = t.sibling, a = a.sibling = Oa(t, t.pendingProps), a.return = e;
    a.sibling = null;
  }
  return e.child;
}
function Zd(t, e) {
  if ((t.lanes & e) !== 0) return !0;
  return t = t.dependencies, t !== null && $r(t) ? !0 : !1;
}
function lA(t, e, a) {
  switch (e.tag) {
    case 3:
      Yr(e, e.stateNode.containerInfo), Pa(e, Mt, t.memoizedState.cache), Jn();
      break;
    case 27:
    case 5:
      xu(e);
      break;
    case 4:
      Yr(e, e.stateNode.containerInfo);
      break;
    case 10:
      Pa(e, e.type, e.memoizedProps.value);
      break;
    case 31:
      if (e.memoizedState !== null) return e.flags |= 128, Hu(e), null;
      break;
    case 13:
      var n = e.memoizedState;
      if (n !== null) {
        if (n.dehydrated !== null) return tn(e), e.flags |= 128, null;
        if ((a & e.child.childLanes) !== 0) return ov(t, e, a);
        return tn(e), t = Ua(t, e, a), t !== null ? t.sibling : null;
      }
      tn(e);
      break;
    case 19:
      var i = (t.flags & 128) !== 0;
      if (n = (a & e.childLanes) !== 0, n || (il(t, e, a, !1), n = (a & e.childLanes) !== 0), i) {
        if (n) return cv(t, e, a);
        e.flags |= 128;
      }
      if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ot(Et, Et.current), n) break;else return null;
    case 22:
      return e.lanes = 0, rv(t, e, a, e.pendingProps);
    case 24:
      Pa(e, Mt, t.memoizedState.cache);
  }
  return Ua(t, e, a);
}
function uv(t, e, a) {
  if (t !== null) {
    if (t.memoizedProps !== e.pendingProps) zt = !0;else {
      if (!Zd(t, a) && (e.flags & 128) === 0) return zt = !1, lA(t, e, a);
      zt = (t.flags & 131072) !== 0 ? !0 : !1;
    }
  } else zt = !1, Z && (e.flags & 1048576) !== 0 && gg(e, cs, e.index);
  switch (e.lanes = 0, e.tag) {
    case 16:
      t: {
        var n = e.pendingProps;
        if (t = jn(e.elementType), e.type = t, typeof t === "function") Ed(t) ? (n = ei(t, n), e.tag = 1, e = Jp(null, e, t, n, a)) : (e.tag = 0, e = Vu(null, e, t, n, a));else {
          if (t !== void 0 && t !== null) {
            var i = t.$$typeof;
            if (i === fd) {
              e.tag = 11, e = Vp(null, e, t, n, a);
              break t;
            } else if (i === md) {
              e.tag = 14, e = Zp(null, e, t, n, a);
              break t;
            }
          }
          throw e = bu(t) || t, Error(B(306, e, ""));
        }
      }
      return e;
    case 0:
      return Vu(t, e, e.type, e.pendingProps, a);
    case 1:
      return n = e.type, i = ei(n, e.pendingProps), Jp(t, e, n, i, a);
    case 3:
      t: {
        if (Yr(e, e.stateNode.containerInfo), t === null) throw Error(B(387));
        n = e.pendingProps;
        var l = e.memoizedState;
        i = l.element, Uu(t, e), $l(e, n, null, a);
        var s = e.memoizedState;
        if (n = s.cache, Pa(e, Mt, n), n !== l.cache && Gu(e, [Mt], a, !0), Jl(), n = s.element, l.isDehydrated) {
          if (l = {
            element: n,
            isDehydrated: !1,
            cache: s.cache
          }, e.updateQueue.baseState = l, e.memoizedState = l, e.flags & 256) {
            e = $p(t, e, n, a);
            break t;
          } else if (n !== i) {
            i = Re(Error(B(424)), e), us(i), e = $p(t, e, n, a);
            break t;
          } else {
            switch (t = e.stateNode.containerInfo, t.nodeType) {
              case 9:
                t = t.body;
                break;
              default:
                t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
            }
            pt = He(t.firstChild), Zt = e, Z = !0, un = null, Ue = !0, a = wg(e, null, n, a);
            for (e.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
          }
        } else {
          if (Jn(), n === i) {
            e = Ua(t, e, a);
            break t;
          }
          Yt(t, e, n, a);
        }
        e = e.child;
      }
      return e;
    case 26:
      return Fr(t, e), t === null ? (a = bh(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : Z || (a = e.type, t = e.pendingProps, n = po(cn.current).createElement(a), n[Vt] = e, n[fe] = t, Wt(n, a, t), Ht(n), e.stateNode = n) : e.memoizedState = bh(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
    case 27:
      return xu(e), t === null && Z && (n = e.stateNode = ey(e.type, e.pendingProps, cn.current), Zt = e, Ue = !0, i = pt, xn(e.type) ? (cd = i, pt = He(n.firstChild)) : pt = i), Yt(t, e, e.pendingProps.children, a), Fr(t, e), t === null && (e.flags |= 4194304), e.child;
    case 5:
      if (t === null && Z) {
        if (i = n = pt) n = MA(n, e.type, e.pendingProps, Ue), n !== null ? (e.stateNode = n, Zt = e, pt = He(n.firstChild), Ue = !1, i = !0) : i = !1;
        i || vn(e);
      }
      return xu(e), i = e.type, l = e.pendingProps, s = t !== null ? t.memoizedProps : null, n = l.children, ld(i, l) ? n = null : s !== null && ld(i, s) && (e.flags |= 32), e.memoizedState !== null && (i = zd(t, e, Z9, null, null, a), gs._currentValue = i), Fr(t, e), Yt(t, e, n, a), e.child;
    case 6:
      if (t === null && Z) {
        if (t = a = pt) a = zA(a, e.pendingProps, Ue), a !== null ? (e.stateNode = a, Zt = e, pt = null, t = !0) : t = !1;
        t || vn(e);
      }
      return null;
    case 13:
      return ov(t, e, a);
    case 4:
      return Yr(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = Pn(e, null, n, a) : Yt(t, e, n, a), e.child;
    case 11:
      return Vp(t, e, e.type, e.pendingProps, a);
    case 7:
      return Yt(t, e, e.pendingProps, a), e.child;
    case 8:
      return Yt(t, e, e.pendingProps.children, a), e.child;
    case 12:
      return Yt(t, e, e.pendingProps.children, a), e.child;
    case 10:
      return n = e.pendingProps, Pa(e, e.type, n.value), Yt(t, e, n.children, a), e.child;
    case 9:
      return i = e.type._context, n = e.pendingProps.children, $n(e), i = It(i), n = n(i), e.flags |= 1, Yt(t, e, n, a), e.child;
    case 14:
      return Zp(t, e, e.type, e.pendingProps, a);
    case 15:
      return sv(t, e, e.type, e.pendingProps, a);
    case 19:
      return cv(t, e, a);
    case 31:
      return iA(t, e, a);
    case 22:
      return rv(t, e, a, e.pendingProps);
    case 24:
      return $n(e), n = It(Mt), t === null ? (i = Nd(), i === null && (i = st, l = Dd(), i.pooledCache = l, l.refCount++, l !== null && (i.pooledCacheLanes |= a), i = l), e.memoizedState = {
        parent: n,
        cache: i
      }, Od(e), Pa(e, Mt, i)) : ((t.lanes & a) !== 0 && (Uu(t, e), $l(e, null, null, a), Jl()), i = t.memoizedState, l = e.memoizedState, i.parent !== n ? (i = {
        parent: n,
        cache: n
      }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), Pa(e, Mt, n)) : (n = l.cache, Pa(e, Mt, n), n !== i.cache && Gu(e, [Mt], a, !0))), Yt(t, e, e.pendingProps.children, a), e.child;
    case 29:
      throw e.pendingProps;
  }
  throw Error(B(156, e.tag));
}
function wa(t) {
  t.flags |= 4;
}
function iu(t, e, a, n, i) {
  if (e = (t.mode & 32) !== 0) e = !1;
  if (e) {
    if (t.flags |= 16777216, (i & 335544128) === i) if (t.stateNode.complete) t.flags |= 8192;else if (zv()) t.flags |= 8192;else throw Zn = Pr, kd;
  } else t.flags &= -16777217;
}
function th(t, e) {
  if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;else if (t.flags |= 16777216, !iy(e)) if (zv()) t.flags |= 8192;else throw Zn = Pr, kd;
}
function Cr(t, e) {
  e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Uh() : 536870912, t.lanes |= e, $i |= e);
}
function zl(t, e) {
  if (!Z) switch (t.tailMode) {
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
function sA(t, e, a) {
  var n = e.pendingProps;
  switch (_d(e), e.tag) {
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
      if (a = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Ta(Mt), Vi(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), t === null || t.child === null) wi(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Wc());
      return mt(e), null;
    case 26:
      var {
        type: i,
        memoizedState: l
      } = e;
      return t === null ? (wa(e), l !== null ? (mt(e), th(e, l)) : (mt(e), iu(e, i, null, n, a))) : l ? l !== t.memoizedState ? (wa(e), mt(e), th(e, l)) : (mt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && wa(e), mt(e), iu(e, i, t, n, a)), null;
    case 27:
      if (Vr(e), a = cn.current, i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return mt(e), null;
        }
        t = da.current, wi(e) ? Np(e, t) : (t = ey(i, n, a), e.stateNode = t, wa(e));
      }
      return mt(e), null;
    case 5:
      if (Vr(e), i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return mt(e), null;
        }
        if (l = da.current, wi(e)) Np(e, l);else {
          var s = po(cn.current);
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
          n && wa(e);
        }
      }
      return mt(e), iu(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
    case 6:
      if (t && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (typeof n !== "string" && e.stateNode === null) throw Error(B(166));
        if (t = cn.current, wi(e)) {
          if (t = e.stateNode, a = e.memoizedProps, n = null, i = Zt, i !== null) switch (i.tag) {
            case 27:
            case 5:
              n = i.memoizedProps;
          }
          t[Vt] = e, t = t.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || Jv(t.nodeValue, a) ? !0 : !1, t || vn(e, !0);
        } else t = po(t).createTextNode(n), t[Vt] = e, e.stateNode = t;
      }
      return mt(e), null;
    case 31:
      if (a = e.memoizedState, t === null || t.memoizedState !== null) {
        if (n = wi(e), a !== null) {
          if (t === null) {
            if (!n) throw Error(B(318));
            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(557));
            t[Vt] = e;
          } else Jn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          mt(e), t = !1;
        } else a = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
        if (!t) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
        if ((e.flags & 128) !== 0) throw Error(B(558));
      }
      return mt(e), null;
    case 13:
      if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
        if (i = wi(e), n !== null && n.dehydrated !== null) {
          if (t === null) {
            if (!i) throw Error(B(318));
            if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(B(317));
            i[Vt] = e;
          } else Jn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          mt(e), i = !1;
        } else i = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
        if (!i) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
      }
      if (be(e), (e.flags & 128) !== 0) return e.lanes = a, e;
      return a = n !== null, t = t !== null && t.memoizedState !== null, a && (n = e.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== i && (n.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Cr(e, e.updateQueue), mt(e), null;
    case 4:
      return Vi(), t === null && Wv(e.stateNode.containerInfo), mt(e), null;
    case 10:
      return Ta(e.type), mt(e), null;
    case 19:
      if (qt(Et), n = e.memoizedState, n === null) return mt(e), null;
      if (i = (e.flags & 128) !== 0, l = n.rendering, l === null) {
        if (i) zl(n, !1);else {
          if (Ct !== 0 || t !== null && (t.flags & 128) !== 0) for (t = e.child; t !== null;) {
            if (l = eo(t), l !== null) {
              e.flags |= 128, zl(n, !1), t = l.updateQueue, e.updateQueue = t, Cr(e, t), e.subtreeFlags = 0, t = a;
              for (a = e.child; a !== null;) pg(a, t), a = a.sibling;
              return ot(Et, Et.current & 1 | 2), Z && Ba(e, n.treeForkCount), e.child;
            }
            t = t.sibling;
          }
          n.tail !== null && we() > ro && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        }
      } else {
        if (!i) if (t = eo(l), t !== null) {
          if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, Cr(e, t), zl(n, !0), n.tail === null && n.tailMode === "hidden" && !l.alternate && !Z) return mt(e), null;
        } else 2 * we() - n.renderingStartTime > ro && a !== 536870912 && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        n.isBackwards ? (l.sibling = e.child, e.child = l) : (t = n.last, t !== null ? t.sibling = l : e.child = l, n.last = l);
      }
      if (n.tail !== null) return t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = we(), t.sibling = null, a = Et.current, ot(Et, i ? a & 1 | 2 : a & 1), Z && Ba(e, n.treeForkCount), t;
      return mt(e), null;
    case 22:
    case 23:
      return be(e), Td(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (mt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : mt(e), a = e.updateQueue, a !== null && Cr(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048), t !== null && qt(Vn), null;
    case 24:
      return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ta(Mt), mt(e), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(B(156, e.tag));
}
function rA(t, e) {
  switch (_d(e), e.tag) {
    case 1:
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 3:
      return Ta(Mt), Vi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
    case 26:
    case 27:
    case 5:
      return Vr(e), null;
    case 31:
      if (e.memoizedState !== null) {
        if (be(e), e.alternate === null) throw Error(B(340));
        Jn();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 13:
      if (be(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
        if (e.alternate === null) throw Error(B(340));
        Jn();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 19:
      return qt(Et), null;
    case 4:
      return Vi(), null;
    case 10:
      return Ta(e.type), null;
    case 22:
    case 23:
      return be(e), Td(), t !== null && qt(Vn), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 24:
      return Ta(Mt), null;
    case 25:
      return null;
    default:
      return null;
  }
}
function dv(t, e) {
  switch (_d(e), e.tag) {
    case 3:
      Ta(Mt), Vi();
      break;
    case 26:
    case 27:
    case 5:
      Vr(e);
      break;
    case 4:
      Vi();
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
      Ta(e.type);
      break;
    case 22:
    case 23:
      be(e), Td(), t !== null && qt(Vn);
      break;
    case 24:
      Ta(Mt);
  }
}
function _s(t, e) {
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
    nt(e, e.return, r);
  }
}
function yn(t, e, a) {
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
              nt(i, c, f);
            }
          }
        }
        n = n.next;
      } while (n !== l);
    }
  } catch (f) {
    nt(e, e.return, f);
  }
}
function fv(t) {
  var e = t.updateQueue;
  if (e !== null) {
    var a = t.stateNode;
    try {
      Sg(e, a);
    } catch (n) {
      nt(t, t.return, n);
    }
  }
}
function mv(t, e, a) {
  a.props = ei(t.type, t.memoizedProps), a.state = t.memoizedState;
  try {
    a.componentWillUnmount();
  } catch (n) {
    nt(t, e, n);
  }
}
function ts(t, e) {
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
    nt(t, e, i);
  }
}
function ua(t, e) {
  var a = t.ref,
    n = t.refCleanup;
  if (a !== null) if (typeof n === "function") try {
    n();
  } catch (i) {
    nt(t, e, i);
  } finally {
    t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
  } else if (typeof a === "function") try {
    a(null);
  } catch (i) {
    nt(t, e, i);
  } else a.current = null;
}
function pv(t) {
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
    nt(t, t.return, i);
  }
}
function lu(t, e, a) {
  try {
    var n = t.stateNode;
    _A(n, t.type, a, e), n[fe] = e;
  } catch (i) {
    nt(t, t.return, i);
  }
}
function hv(t) {
  return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && xn(t.type) || t.tag === 4;
}
function su(t) {
  t: for (;;) {
    for (; t.sibling === null;) {
      if (t.return === null || hv(t.return)) return null;
      t = t.return;
    }
    t.sibling.return = t.return;
    for (t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
      if (t.tag === 27 && xn(t.type)) continue t;
      if (t.flags & 2) continue t;
      if (t.child === null || t.tag === 4) continue t;else t.child.return = t, t = t.child;
    }
    if (!(t.flags & 2)) return t.stateNode;
  }
}
function Iu(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a !== null && a !== void 0 || e.onclick !== null || (e.onclick = Na));else if (n !== 4 && (n === 27 && xn(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null)) for (Iu(t, e, a), t = t.sibling; t !== null;) Iu(t, e, a), t = t.sibling;
}
function so(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);else if (n !== 4 && (n === 27 && xn(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (so(t, e, a), t = t.sibling; t !== null;) so(t, e, a), t = t.sibling;
}
function gv(t) {
  var {
    stateNode: e,
    memoizedProps: a
  } = t;
  try {
    for (var n = t.type, i = e.attributes; i.length;) e.removeAttributeNode(i[0]);
    Wt(e, n, a), e[Vt] = t, e[fe] = a;
  } catch (l) {
    nt(t, t.return, l);
  }
}
var _a = !1,
  Tt = !1,
  ru = !1,
  eh = typeof WeakSet === "function" ? WeakSet : Set,
  Lt = null;
function oA(t, e) {
  if (t = t.containerInfo, nd = yo, t = sg(t), wd(t)) {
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
        } catch (x) {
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
  id = {
    focusedElem: t,
    selectionRange: a
  }, yo = !1;
  for (Lt = e; Lt !== null;) if (e = Lt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Lt = t;else for (; Lt !== null;) {
    switch (e = Lt, l = e.alternate, t = e.flags, e.tag) {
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
            var A = ei(a.type, i);
            t = n.getSnapshotBeforeUpdate(A, l), n.__reactInternalSnapshotBeforeUpdate = t;
          } catch (x) {
            nt(a, a.return, x);
          }
        }
        break;
      case 3:
        if ((t & 1024) !== 0) {
          if (t = e.stateNode.containerInfo, a = t.nodeType, a === 9) sd(t);else if (a === 1) switch (t.nodeName) {
            case "HEAD":
            case "HTML":
            case "BODY":
              sd(t);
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
      t.return = e.return, Lt = t;
      break;
    }
    Lt = e.return;
  }
}
function vv(t, e, a) {
  var n = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 15:
      Sa(t, a), n & 4 && _s(5, a);
      break;
    case 1:
      if (Sa(t, a), n & 4) if (t = a.stateNode, e === null) try {
        t.componentDidMount();
      } catch (s) {
        nt(a, a.return, s);
      } else {
        var i = ei(a.type, e.memoizedProps);
        e = e.memoizedState;
        try {
          t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate);
        } catch (s) {
          nt(a, a.return, s);
        }
      }
      n & 64 && fv(a), n & 512 && ts(a, a.return);
      break;
    case 3:
      if (Sa(t, a), n & 64 && (t = a.updateQueue, t !== null)) {
        if (e = null, a.child !== null) switch (a.child.tag) {
          case 27:
          case 5:
            e = a.child.stateNode;
            break;
          case 1:
            e = a.child.stateNode;
        }
        try {
          Sg(t, e);
        } catch (s) {
          nt(a, a.return, s);
        }
      }
      break;
    case 27:
      e === null && n & 4 && gv(a);
    case 26:
    case 5:
      Sa(t, a), e === null && n & 4 && pv(a), n & 512 && ts(a, a.return);
      break;
    case 12:
      Sa(t, a);
      break;
    case 31:
      Sa(t, a), n & 4 && Av(t, a);
      break;
    case 13:
      Sa(t, a), n & 4 && xv(t, a), n & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = vA.bind(null, a), GA(t, a))));
      break;
    case 22:
      if (n = a.memoizedState !== null || _a, !n) {
        e = e !== null && e.memoizedState !== null || Tt, i = _a;
        var l = Tt;
        _a = n, (Tt = e) && !l ? Ea(t, a, (a.subtreeFlags & 8772) !== 0) : Sa(t, a), _a = i, Tt = l;
      }
      break;
    case 30:
      break;
    default:
      Sa(t, a);
  }
}
function yv(t) {
  var e = t.alternate;
  e !== null && (t.alternate = null, yv(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && gd(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
}
var vt = null,
  ce = !1;
function Ca(t, e, a) {
  for (a = a.child; a !== null;) bv(t, e, a), a = a.sibling;
}
function bv(t, e, a) {
  if (Ce && typeof Ce.onCommitFiberUnmount === "function") try {
    Ce.onCommitFiberUnmount(As, a);
  } catch (l) {}
  switch (a.tag) {
    case 26:
      Tt || ua(a, e), Ca(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
      break;
    case 27:
      Tt || ua(a, e);
      var n = vt,
        i = ce;
      xn(a.type) && (vt = a.stateNode, ce = !1), Ca(t, e, a), is(a.stateNode), vt = n, ce = i;
      break;
    case 5:
      Tt || ua(a, e);
    case 6:
      if (n = vt, i = ce, vt = null, Ca(t, e, a), vt = n, ce = i, vt !== null) if (ce) try {
        (vt.nodeType === 9 ? vt.body : vt.nodeName === "HTML" ? vt.ownerDocument.body : vt).removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      } else try {
        vt.removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      }
      break;
    case 18:
      vt !== null && (ce ? (t = vt, ph(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), al(t)) : ph(vt, a.stateNode));
      break;
    case 4:
      n = vt, i = ce, vt = a.stateNode.containerInfo, ce = !0, Ca(t, e, a), vt = n, ce = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      yn(2, a, e), Tt || yn(4, a, e), Ca(t, e, a);
      break;
    case 1:
      Tt || (ua(a, e), n = a.stateNode, typeof n.componentWillUnmount === "function" && mv(a, e, n)), Ca(t, e, a);
      break;
    case 21:
      Ca(t, e, a);
      break;
    case 22:
      Tt = (n = Tt) || a.memoizedState !== null, Ca(t, e, a), Tt = n;
      break;
    default:
      Ca(t, e, a);
  }
}
function Av(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
    t = t.dehydrated;
    try {
      al(t);
    } catch (a) {
      nt(e, e.return, a);
    }
  }
}
function xv(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
    al(t);
  } catch (a) {
    nt(e, e.return, a);
  }
}
function cA(t) {
  switch (t.tag) {
    case 31:
    case 13:
    case 19:
      var e = t.stateNode;
      return e === null && (e = t.stateNode = new eh()), e;
    case 22:
      return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new eh()), e;
    default:
      throw Error(B(435, t.tag));
  }
}
function Sr(t, e) {
  var a = cA(t);
  e.forEach(function (n) {
    if (!a.has(n)) {
      a.add(n);
      var i = yA.bind(null, t, n);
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
          if (xn(r.type)) {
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
    bv(l, s, i), vt = null, ce = !1, l = i.alternate, l !== null && (l.return = null), i.return = null;
  }
  if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) wv(e, t), e = e.sibling;
}
var Je = null;
function wv(t, e) {
  var a = t.alternate,
    n = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      re(e, t), oe(t), n & 4 && (yn(3, t, t.return), _s(3, t), yn(5, t, t.return));
      break;
    case 1:
      re(e, t), oe(t), n & 512 && (Tt || a === null || ua(a, a.return)), n & 64 && _a && (t = t.updateQueue, t !== null && (n = t.callbacks, n !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
      break;
    case 26:
      var i = Je;
      if (re(e, t), oe(t), n & 512 && (Tt || a === null || ua(a, a.return)), n & 4) {
        var l = a !== null ? a.memoizedState : null;
        if (n = t.memoizedState, a === null) {
          if (n === null) {
            if (t.stateNode === null) {
              t: {
                n = t.type, a = t.memoizedProps, i = i.ownerDocument || i;
                e: switch (n) {
                  case "title":
                    if (l = i.getElementsByTagName("title")[0], !l || l[Cs] || l[Vt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) l = i.createElement(n), i.head.insertBefore(l, i.querySelector("head > title"));
                    Wt(l, n, a), l[Vt] = t, Ht(l), n = l;
                    break t;
                  case "link":
                    var s = xh("link", "href", i).get(n + (a.href || ""));
                    if (s) {
                      for (var r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Wt(l, n, a), i.head.appendChild(l);
                    break;
                  case "meta":
                    if (s = xh("meta", "content", i).get(n + (a.content || ""))) {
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
            } else wh(i, t.type, t.stateNode);
          } else t.stateNode = Ah(i, n, t.memoizedProps);
        } else l !== n ? (l === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : l.count--, n === null ? wh(i, t.type, t.stateNode) : Ah(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && lu(t, t.memoizedProps, a.memoizedProps);
      }
      break;
    case 27:
      re(e, t), oe(t), n & 512 && (Tt || a === null || ua(a, a.return)), a !== null && n & 4 && lu(t, t.memoizedProps, a.memoizedProps);
      break;
    case 5:
      if (re(e, t), oe(t), n & 512 && (Tt || a === null || ua(a, a.return)), t.flags & 32) {
        i = t.stateNode;
        try {
          Ii(i, "");
        } catch (A) {
          nt(t, t.return, A);
        }
      }
      n & 4 && t.stateNode != null && (i = t.memoizedProps, lu(t, i, a !== null ? a.memoizedProps : i)), n & 1024 && (ru = !0);
      break;
    case 6:
      if (re(e, t), oe(t), n & 4) {
        if (t.stateNode === null) throw Error(B(162));
        n = t.memoizedProps, a = t.stateNode;
        try {
          a.nodeValue = n;
        } catch (A) {
          nt(t, t.return, A);
        }
      }
      break;
    case 3:
      if (qr = null, i = Je, Je = ho(e.containerInfo), re(e, t), Je = i, oe(t), n & 4 && a !== null && a.memoizedState.isDehydrated) try {
        al(e.containerInfo);
      } catch (A) {
        nt(t, t.return, A);
      }
      ru && (ru = !1, Cv(t));
      break;
    case 4:
      n = Je, Je = ho(t.stateNode.containerInfo), re(e, t), oe(t), Je = n;
      break;
    case 12:
      re(e, t), oe(t);
      break;
    case 31:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Sr(t, n)));
      break;
    case 13:
      re(e, t), oe(t), t.child.flags & 8192 && t.memoizedState !== null !== (a !== null && a.memoizedState !== null) && (To = we()), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Sr(t, n)));
      break;
    case 22:
      i = t.memoizedState !== null;
      var c = a !== null && a.memoizedState !== null,
        d = _a,
        f = Tt;
      if (_a = d || i, Tt = f || c, re(e, t), Tt = f, _a = d, oe(t), n & 8192) t: for (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, i && (a === null || c || _a || Tt || Kn(t)), a = null, e = t;;) {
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
              nt(c, c.return, A);
            }
          }
        } else if (e.tag === 6) {
          if (a === null) {
            c = e;
            try {
              c.stateNode.nodeValue = i ? "" : c.memoizedProps;
            } catch (A) {
              nt(c, c.return, A);
            }
          }
        } else if (e.tag === 18) {
          if (a === null) {
            c = e;
            try {
              var g = c.stateNode;
              i ? hh(g, !0) : hh(c.stateNode, !1);
            } catch (A) {
              nt(c, c.return, A);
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
      n & 4 && (n = t.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, Sr(t, a))));
      break;
    case 19:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Sr(t, n)));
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
        if (hv(n)) {
          a = n;
          break;
        }
        n = n.return;
      }
      if (a == null) throw Error(B(160));
      switch (a.tag) {
        case 27:
          var i = a.stateNode,
            l = su(t);
          so(t, l, i);
          break;
        case 5:
          var s = a.stateNode;
          a.flags & 32 && (Ii(s, ""), a.flags &= -33);
          var r = su(t);
          so(t, r, s);
          break;
        case 3:
        case 4:
          var c = a.stateNode.containerInfo,
            d = su(t);
          Iu(t, d, c);
          break;
        default:
          throw Error(B(161));
      }
    } catch (f) {
      nt(t, t.return, f);
    }
    t.flags &= -3;
  }
  e & 4096 && (t.flags &= -4097);
}
function Cv(t) {
  if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
    var e = t;
    Cv(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
  }
}
function Sa(t, e) {
  if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) vv(t, e.alternate, e), e = e.sibling;
}
function Kn(t) {
  for (t = t.child; t !== null;) {
    var e = t;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        yn(4, e, e.return), Kn(e);
        break;
      case 1:
        ua(e, e.return);
        var a = e.stateNode;
        typeof a.componentWillUnmount === "function" && mv(e, e.return, a), Kn(e);
        break;
      case 27:
        is(e.stateNode);
      case 26:
      case 5:
        ua(e, e.return), Kn(e);
        break;
      case 22:
        e.memoizedState === null && Kn(e);
        break;
      case 30:
        Kn(e);
        break;
      default:
        Kn(e);
    }
    t = t.sibling;
  }
}
function Ea(t, e, a) {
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
        Ea(i, l, a), _s(4, l);
        break;
      case 1:
        if (Ea(i, l, a), n = l, i = n.stateNode, typeof i.componentDidMount === "function") try {
          i.componentDidMount();
        } catch (d) {
          nt(n, n.return, d);
        }
        if (n = l, i = n.updateQueue, i !== null) {
          var r = n.stateNode;
          try {
            var c = i.shared.hiddenCallbacks;
            if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Cg(c[i], r);
          } catch (d) {
            nt(n, n.return, d);
          }
        }
        a && s & 64 && fv(l), ts(l, l.return);
        break;
      case 27:
        gv(l);
      case 26:
      case 5:
        Ea(i, l, a), a && n === null && s & 4 && pv(l), ts(l, l.return);
        break;
      case 12:
        Ea(i, l, a);
        break;
      case 31:
        Ea(i, l, a), a && s & 4 && Av(i, l);
        break;
      case 13:
        Ea(i, l, a), a && s & 4 && xv(i, l);
        break;
      case 22:
        l.memoizedState === null && Ea(i, l, a), ts(l, l.return);
        break;
      case 30:
        break;
      default:
        Ea(i, l, a);
    }
    e = e.sibling;
  }
}
function Id(t, e) {
  var a = null;
  t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Es(a));
}
function Wd(t, e) {
  t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Es(t));
}
function Xe(t, e, a, n) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Sv(t, e, a, n), e = e.sibling;
}
function Sv(t, e, a, n) {
  var i = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 15:
      Xe(t, e, a, n), i & 2048 && _s(9, e);
      break;
    case 1:
      Xe(t, e, a, n);
      break;
    case 3:
      Xe(t, e, a, n), i & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Es(t)));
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
          nt(e, e.return, c);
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
      l = e.stateNode, s = e.alternate, e.memoizedState !== null ? l._visibility & 2 ? Xe(t, e, a, n) : es(t, e) : l._visibility & 2 ? Xe(t, e, a, n) : (l._visibility |= 2, Si(t, e, a, n, (e.subtreeFlags & 10256) !== 0 || !1)), i & 2048 && Id(s, e);
      break;
    case 24:
      Xe(t, e, a, n), i & 2048 && Wd(e.alternate, e);
      break;
    default:
      Xe(t, e, a, n);
  }
}
function Si(t, e, a, n, i) {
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
        Si(l, s, r, c, i), _s(8, s);
        break;
      case 23:
        break;
      case 22:
        var f = s.stateNode;
        s.memoizedState !== null ? f._visibility & 2 ? Si(l, s, r, c, i) : es(l, s) : (f._visibility |= 2, Si(l, s, r, c, i)), i && d & 2048 && Id(s.alternate, s);
        break;
      case 24:
        Si(l, s, r, c, i), i && d & 2048 && Wd(s.alternate, s);
        break;
      default:
        Si(l, s, r, c, i);
    }
    e = e.sibling;
  }
}
function es(t, e) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) {
    var a = t,
      n = e,
      i = n.flags;
    switch (n.tag) {
      case 22:
        es(a, n), i & 2048 && Id(n.alternate, n);
        break;
      case 24:
        es(a, n), i & 2048 && Wd(n.alternate, n);
        break;
      default:
        es(a, n);
    }
    e = e.sibling;
  }
}
var Kl = 8192;
function Ci(t, e, a) {
  if (t.subtreeFlags & Kl) for (t = t.child; t !== null;) Ev(t, e, a), t = t.sibling;
}
function Ev(t, e, a) {
  switch (t.tag) {
    case 26:
      Ci(t, e, a), t.flags & Kl && t.memoizedState !== null && ZA(a, Je, t.memoizedState, t.memoizedProps);
      break;
    case 5:
      Ci(t, e, a);
      break;
    case 3:
    case 4:
      var n = Je;
      Je = ho(t.stateNode.containerInfo), Ci(t, e, a), Je = n;
      break;
    case 22:
      t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Kl, Kl = 16777216, Ci(t, e, a), Kl = n) : Ci(t, e, a));
      break;
    default:
      Ci(t, e, a);
  }
}
function Bv(t) {
  var e = t.alternate;
  if (e !== null && (t = e.child, t !== null)) {
    e.child = null;
    do e = t.sibling, t.sibling = null, t = e; while (t !== null);
  }
}
function Gl(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Lt = n, Dv(n, t);
    }
    Bv(t);
  }
  if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) _v(t), t = t.sibling;
}
function _v(t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
      Gl(t), t.flags & 2048 && yn(9, t, t.return);
      break;
    case 3:
      Gl(t);
      break;
    case 12:
      Gl(t);
      break;
    case 22:
      var e = t.stateNode;
      t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Lr(t)) : Gl(t);
      break;
    default:
      Gl(t);
  }
}
function Lr(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Lt = n, Dv(n, t);
    }
    Bv(t);
  }
  for (t = t.child; t !== null;) {
    switch (e = t, e.tag) {
      case 0:
      case 11:
      case 15:
        yn(8, e, e.return), Lr(e);
        break;
      case 22:
        a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, Lr(e));
        break;
      default:
        Lr(e);
    }
    t = t.sibling;
  }
}
function Dv(t, e) {
  for (; Lt !== null;) {
    var a = Lt;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        yn(8, a, e);
        break;
      case 23:
      case 22:
        if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
          var n = a.memoizedState.cachePool.pool;
          n != null && n.refCount++;
        }
        break;
      case 24:
        Es(a.memoizedState.cache);
    }
    if (n = a.child, n !== null) n.return = a, Lt = n;else t: for (a = t; Lt !== null;) {
      n = Lt;
      var i = n.sibling,
        l = n.return;
      if (yv(n), n === a) {
        Lt = null;
        break t;
      }
      if (i !== null) {
        i.return = l, Lt = i;
        break t;
      }
      Lt = l;
    }
  }
}
var uA = {
    getCacheForType: function (t) {
      var e = It(Mt),
        a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function () {
      return It(Mt).controller.signal;
    }
  },
  dA = typeof WeakMap === "function" ? WeakMap : Map,
  X = 0,
  st = null,
  Y = null,
  V = 0,
  at = 0,
  ye = null,
  sn = !1,
  sl = !1,
  Xd = !1,
  Fa = 0,
  Ct = 0,
  bn = 0,
  Xn = 0,
  Jd = 0,
  xe = 0,
  $i = 0,
  as = null,
  ue = null,
  Wu = !1,
  To = 0,
  Nv = 0,
  ro = 1 / 0,
  oo = null,
  dn = null,
  Ft = 0,
  fn = null,
  Pi = null,
  Ma = 0,
  Xu = 0,
  Ju = null,
  kv = null,
  ns = 0,
  $u = null;
function Le() {
  return (X & 2) !== 0 && V !== 0 ? V & -V : L.T !== null ? Pd() : jh();
}
function Ov() {
  if (xe === 0) if ((V & 536870912) === 0 || Z) {
    var t = gr;
    gr <<= 1, (gr & 3932160) === 0 && (gr = 262144), xe = t;
  } else xe = 536870912;
  return t = Be.current, t !== null && (t.flags |= 32), xe;
}
function de(t, e, a) {
  if (t === st && (at === 2 || at === 9) || t.cancelPendingCommit !== null) tl(t, 0), rn(t, V, xe, !1);
  if (xo(t, a), (X & 2) === 0 || t !== st) t === st && ((X & 2) === 0 && (Xn |= a), Ct === 4 && rn(t, V, xe, !1)), La(t);
}
function Tv(t, e, a) {
  if ((X & 6) !== 0) throw Error(B(327));
  var n = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || xs(t, e),
    i = n ? pA(t, e) : ou(t, e, !0),
    l = n;
  do {
    if (i === 0) {
      sl && !n && rn(t, e, 0, !1);
      break;
    } else {
      if (a = t.current.alternate, l && !fA(a)) {
        i = ou(t, e, !1), l = !1;
        continue;
      }
      if (i === 2) {
        if (l = e, t.errorRecoveryDisabledLanes & l) var s = 0;else s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
        if (s !== 0) {
          e = s;
          t: {
            var r = t;
            i = as;
            var c = r.current.memoizedState.isDehydrated;
            if (c && (tl(r, s).flags |= 256), s = ou(r, s, !1), s !== 2) {
              if (Xd && !c) {
                r.errorRecoveryDisabledLanes |= l, Xn |= l, i = 4;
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
        tl(t, 0), rn(t, e, 0, !0);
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
            rn(n, e, xe, !sn);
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
        if ((e & 62914560) === e && (i = To + 300 - we(), 10 < i)) {
          if (rn(n, e, xe, !sn), Ao(n, 0, !0) !== 0) break t;
          Ma = e, n.timeoutHandle = Pv(ah.bind(null, n, a, ue, oo, Wu, e, xe, Xn, $i, sn, l, "Throttled", -0, 0), i);
          break t;
        }
        ah(n, a, ue, oo, Wu, e, xe, Xn, $i, sn, l, null, -0, 0);
      }
    }
    break;
  } while (1);
  La(t);
}
function ah(t, e, a, n, i, l, s, r, c, d, f, h, m, g) {
  if (t.timeoutHandle = -1, h = e.subtreeFlags, h & 8192 || (h & 16785408) === 16785408) {
    h = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Na
    }, Ev(e, l, h);
    var A = (l & 62914560) === l ? To - we() : (l & 4194048) === l ? Nv - we() : 0;
    if (A = IA(h, A), A !== null) {
      Ma = l, t.cancelPendingCommit = A(ih.bind(null, t, e, l, a, n, i, s, r, c, f, h, null, m, g)), rn(t, l, s, !d);
      return;
    }
  }
  ih(t, e, l, a, n, i, s, r, c);
}
function fA(t) {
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
function rn(t, e, a, n) {
  e &= ~Jd, e &= ~Xn, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
  for (var i = e; 0 < i;) {
    var l = 31 - Se(i),
      s = 1 << l;
    n[l] = -1, i &= ~s;
  }
  a !== 0 && Fh(t, a, e);
}
function Mo() {
  return (X & 6) === 0 ? (Ds(0, !1), !1) : !0;
}
function $d() {
  if (Y !== null) {
    if (at === 0) var t = Y.return;else t = Y, ka = si = null, Ud(t), Ki = null, ds = 0, t = Y;
    for (; t !== null;) dv(t.alternate, t), t = t.return;
    Y = null;
  }
}
function tl(t, e) {
  var a = t.timeoutHandle;
  a !== -1 && (t.timeoutHandle = -1, kA(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ma = 0, $d(), st = t, Y = a = Oa(t.current, null), V = e, at = 0, ye = null, sn = !1, sl = xs(t, e), Xd = !1, $i = xe = Jd = Xn = bn = Ct = 0, ue = as = null, Wu = !1, (e & 8) !== 0 && (e |= e & 32);
  var n = t.entangledLanes;
  if (n !== 0) for (t = t.entanglements, n &= e; 0 < n;) {
    var i = 31 - Se(n),
      l = 1 << i;
    e |= t[i], n &= ~l;
  }
  return Fa = e, Eo(), a;
}
function Mv(t, e) {
  H = null, L.H = ms, e === ll || e === _o ? (e = zp(), at = 3) : e === kd ? (e = zp(), at = 4) : at = e === Vd ? 8 : e !== null && typeof e === "object" && typeof e.then === "function" ? 6 : 1, ye = e, Y === null && (Ct = 1, io(t, Re(e, t.current)));
}
function zv() {
  var t = Be.current;
  return t === null ? !0 : (V & 4194048) === V ? Fe === null ? !0 : !1 : (V & 62914560) === V || (V & 536870912) !== 0 ? t === Fe : !1;
}
function Gv() {
  var t = L.H;
  return L.H = ms, t === null ? ms : t;
}
function Rv() {
  var t = L.A;
  return L.A = uA, t;
}
function co() {
  Ct = 4, sn || (V & 4194048) !== V && Be.current !== null || (sl = !0), (bn & 134217727) === 0 && (Xn & 134217727) === 0 || st === null || rn(st, V, xe, !1);
}
function ou(t, e, a) {
  var n = X;
  X |= 2;
  var i = Gv(),
    l = Rv();
  if (st !== t || V !== e) oo = null, tl(t, e);
  e = !1;
  var s = Ct;
  t: do try {
    if (at !== 0 && Y !== null) {
      var r = Y,
        c = ye;
      switch (at) {
        case 8:
          $d(), s = 6;
          break t;
        case 3:
        case 2:
        case 9:
        case 6:
          Be.current === null && (e = !0);
          var d = at;
          if (at = 0, ye = null, Fi(t, r, c, d), a && sl) {
            s = 0;
            break t;
          }
          break;
        default:
          d = at, at = 0, ye = null, Fi(t, r, c, d);
      }
    }
    mA(), s = Ct;
    break;
  } catch (f) {
    Mv(t, f);
  } while (1);
  return e && t.shellSuspendCounter++, ka = si = null, X = n, L.H = i, L.A = l, Y === null && (st = null, V = 0, Eo()), s;
}
function mA() {
  for (; Y !== null;) Uv(Y);
}
function pA(t, e) {
  var a = X;
  X |= 2;
  var n = Gv(),
    i = Rv();
  st !== t || V !== e ? (oo = null, ro = we() + 500, tl(t, e)) : sl = xs(t, e);
  t: do try {
    if (at !== 0 && Y !== null) {
      e = Y;
      var l = ye;
      e: switch (at) {
        case 1:
          at = 0, ye = null, Fi(t, e, l, 1);
          break;
        case 2:
        case 9:
          if (Mp(l)) {
            at = 0, ye = null, nh(e);
            break;
          }
          e = function () {
            at !== 2 && at !== 9 || st !== t || (at = 7), La(t);
          }, l.then(e, e);
          break t;
        case 3:
          at = 7;
          break t;
        case 4:
          at = 5;
          break t;
        case 7:
          Mp(l) ? (at = 0, ye = null, nh(e)) : (at = 0, ye = null, Fi(t, e, l, 7));
          break;
        case 5:
          var s = null;
          switch (Y.tag) {
            case 26:
              s = Y.memoizedState;
            case 5:
            case 27:
              var r = Y;
              if (s ? iy(s) : r.stateNode.complete) {
                at = 0, ye = null;
                var c = r.sibling;
                if (c !== null) Y = c;else {
                  var d = r.return;
                  d !== null ? (Y = d, zo(d)) : Y = null;
                }
                break e;
              }
          }
          at = 0, ye = null, Fi(t, e, l, 5);
          break;
        case 6:
          at = 0, ye = null, Fi(t, e, l, 6);
          break;
        case 8:
          $d(), Ct = 6;
          break t;
        default:
          throw Error(B(462));
      }
    }
    hA();
    break;
  } catch (f) {
    Mv(t, f);
  } while (1);
  if (ka = si = null, L.H = n, L.A = i, X = a, Y !== null) return 0;
  return st = null, V = 0, Eo(), Ct;
}
function hA() {
  for (; Y !== null && !G0();) Uv(Y);
}
function Uv(t) {
  var e = uv(t.alternate, t, Fa);
  t.memoizedProps = t.pendingProps, e === null ? zo(t) : Y = e;
}
function nh(t) {
  var e = t,
    a = e.alternate;
  switch (e.tag) {
    case 15:
    case 0:
      e = Xp(a, e, e.pendingProps, e.type, void 0, V);
      break;
    case 11:
      e = Xp(a, e, e.pendingProps, e.type.render, e.ref, V);
      break;
    case 5:
      Ud(e);
    default:
      dv(a, e), e = Y = pg(e, Fa), e = uv(a, e, Fa);
  }
  t.memoizedProps = t.pendingProps, e === null ? zo(t) : Y = e;
}
function Fi(t, e, a, n) {
  ka = si = null, Ud(e), Ki = null, ds = 0;
  var i = e.return;
  try {
    if (nA(t, i, e, a, V)) {
      Ct = 1, io(t, Re(a, t.current)), Y = null;
      return;
    }
  } catch (l) {
    if (i !== null) throw Y = i, l;
    Ct = 1, io(t, Re(a, t.current)), Y = null;
    return;
  }
  if (e.flags & 32768) {
    if (Z || n === 1) t = !0;else if (sl || (V & 536870912) !== 0) t = !1;else if (sn = t = !0, n === 2 || n === 9 || n === 3 || n === 6) n = Be.current, n !== null && n.tag === 13 && (n.flags |= 16384);
    Fv(e, t);
  } else zo(e);
}
function zo(t) {
  var e = t;
  do {
    if ((e.flags & 32768) !== 0) {
      Fv(e, sn);
      return;
    }
    t = e.return;
    var a = sA(e.alternate, e, Fa);
    if (a !== null) {
      Y = a;
      return;
    }
    if (e = e.sibling, e !== null) {
      Y = e;
      return;
    }
    Y = e = t;
  } while (e !== null);
  Ct === 0 && (Ct = 5);
}
function Fv(t, e) {
  do {
    var a = rA(t.alternate, t);
    if (a !== null) {
      a.flags &= 32767, Y = a;
      return;
    }
    if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
      Y = t;
      return;
    }
    Y = t = a;
  } while (t !== null);
  Ct = 6, Y = null;
}
function ih(t, e, a, n, i, l, s, r, c) {
  t.cancelPendingCommit = null;
  do Go(); while (Ft !== 0);
  if ((X & 6) !== 0) throw Error(B(327));
  if (e !== null) {
    if (e === t.current) throw Error(B(177));
    if (l = e.lanes | e.childLanes, l |= Cd, Y0(t, a, l, s, r, c), t === st && (Y = st = null, V = 0), Pi = e, fn = t, Ma = a, Xu = l, Ju = i, kv = n, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, bA(Zr, function () {
      return Kv(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = L.T, L.T = null, i = J.p, J.p = 2, s = X, X |= 4;
      try {
        oA(t, e, a);
      } finally {
        X = s, J.p = i, L.T = n;
      }
    }
    Ft = 1, Lv(), Hv(), qv();
  }
}
function Lv() {
  if (Ft === 1) {
    Ft = 0;
    var t = fn,
      e = Pi,
      a = (e.flags & 13878) !== 0;
    if ((e.subtreeFlags & 13878) !== 0 || a) {
      a = L.T, L.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        wv(e, t);
        var l = id,
          s = sg(t.containerInfo),
          {
            focusedElem: r,
            selectionRange: c
          } = l;
        if (s !== r && r && r.ownerDocument && lg(r.ownerDocument.documentElement, r)) {
          if (c !== null && wd(r)) {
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
                  x = Math.min(c.start, A),
                  b = c.end === void 0 ? x : Math.min(c.end, A);
                !g.extend && x > b && (s = b, b = x, x = s);
                var u = Bp(r, x),
                  p = Bp(r, b);
                if (u && p && (g.rangeCount !== 1 || g.anchorNode !== u.node || g.anchorOffset !== u.offset || g.focusNode !== p.node || g.focusOffset !== p.offset)) {
                  var y = h.createRange();
                  y.setStart(u.node, u.offset), g.removeAllRanges(), x > b ? (g.addRange(y), g.extend(p.node, p.offset)) : (y.setEnd(p.node, p.offset), g.addRange(y));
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
            var w = h[r];
            w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
          }
        }
        yo = !!nd, id = nd = null;
      } finally {
        X = i, J.p = n, L.T = a;
      }
    }
    t.current = e, Ft = 2;
  }
}
function Hv() {
  if (Ft === 2) {
    Ft = 0;
    var t = fn,
      e = Pi,
      a = (e.flags & 8772) !== 0;
    if ((e.subtreeFlags & 8772) !== 0 || a) {
      a = L.T, L.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        vv(t, e.alternate, e);
      } finally {
        X = i, J.p = n, L.T = a;
      }
    }
    Ft = 3;
  }
}
function qv() {
  if (Ft === 4 || Ft === 3) {
    Ft = 0, R0();
    var t = fn,
      e = Pi,
      a = Ma,
      n = kv;
    (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Ft = 5 : (Ft = 0, Pi = fn = null, jv(t, t.pendingLanes));
    var i = t.pendingLanes;
    if (i === 0 && (dn = null), hd(a), e = e.stateNode, Ce && typeof Ce.onCommitFiberRoot === "function") try {
      Ce.onCommitFiberRoot(As, e, void 0, (e.current.flags & 128) === 128);
    } catch (c) {}
    if (n !== null) {
      e = L.T, i = J.p, J.p = 2, L.T = null;
      try {
        for (var l = t.onRecoverableError, s = 0; s < n.length; s++) {
          var r = n[s];
          l(r.value, {
            componentStack: r.stack
          });
        }
      } finally {
        L.T = e, J.p = i;
      }
    }
    (Ma & 3) !== 0 && Go(), La(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === $u ? ns++ : (ns = 0, $u = t) : ns = 0, Ds(0, !1);
  }
}
function jv(t, e) {
  (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Es(e)));
}
function Go() {
  return Lv(), Hv(), qv(), Kv();
}
function Kv() {
  if (Ft !== 5) return !1;
  var t = fn,
    e = Xu;
  Xu = 0;
  var a = hd(Ma),
    n = L.T,
    i = J.p;
  try {
    J.p = 32 > a ? 32 : a, L.T = null, a = Ju, Ju = null;
    var l = fn,
      s = Ma;
    if (Ft = 0, Pi = fn = null, Ma = 0, (X & 6) !== 0) throw Error(B(331));
    var r = X;
    if (X |= 4, _v(l.current), Sv(l, l.current, s, a), X = r, Ds(0, !1), Ce && typeof Ce.onPostCommitFiberRoot === "function") try {
      Ce.onPostCommitFiberRoot(As, l);
    } catch (c) {}
    return !0;
  } finally {
    J.p = i, L.T = n, jv(t, e);
  }
}
function lh(t, e, a) {
  e = Re(a, e), e = Yu(t.stateNode, e, 2), t = Wn(t, e, 2), t !== null && (xo(t, 2), La(t));
}
function nt(t, e, a) {
  if (t.tag === 3) lh(t, t, a);else for (; e !== null;) {
    if (e.tag === 3) {
      lh(e, t, a);
      break;
    } else if (e.tag === 1) {
      var n = e.stateNode;
      if (typeof e.type.getDerivedStateFromError === "function" || typeof n.componentDidCatch === "function" && (dn === null || !dn.has(n))) {
        t = Re(a, t), a = iv(2), n = Wn(e, a, 2), n !== null && (lv(a, n, e, t), xo(n, 2), La(n));
        break;
      }
    }
    e = e.return;
  }
}
function cu(t, e, a) {
  var n = t.pingCache;
  if (n === null) {
    n = t.pingCache = new dA();
    var i = new Set();
    n.set(e, i);
  } else i = n.get(e), i === void 0 && (i = new Set(), n.set(e, i));
  i.has(a) || (Xd = !0, i.add(a), t = gA.bind(null, t, e, a), e.then(t, t));
}
function gA(t, e, a) {
  var n = t.pingCache;
  n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, st === t && (V & a) === a && (Ct === 4 || Ct === 3 && (V & 62914560) === V && 300 > we() - To ? (X & 2) === 0 && tl(t, 0) : Jd |= a, $i === V && ($i = 0)), La(t);
}
function Qv(t, e) {
  e === 0 && (e = Uh()), t = li(t, e), t !== null && (xo(t, e), La(t));
}
function vA(t) {
  var e = t.memoizedState,
    a = 0;
  e !== null && (a = e.retryLane), Qv(t, a);
}
function yA(t, e) {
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
  n !== null && n.delete(e), Qv(t, a);
}
function bA(t, e) {
  return pd(t, e);
}
var uo = null,
  Ei = null,
  Pu = !1,
  fo = !1,
  uu = !1,
  on = 0;
function La(t) {
  t !== Ei && t.next === null && (Ei === null ? uo = Ei = t : Ei = Ei.next = t), fo = !0, Pu || (Pu = !0, xA());
}
function Ds(t, e) {
  if (!uu && fo) {
    uu = !0;
    do {
      var a = !1;
      for (var n = uo; n !== null;) {
        if (!e) if (t !== 0) {
          var i = n.pendingLanes;
          if (i === 0) var l = 0;else {
            var s = n.suspendedLanes,
              r = n.pingedLanes;
            l = (1 << 31 - Se(42 | t) + 1) - 1, l &= i & ~(s & ~r), l = l & 201326741 ? l & 201326741 | 1 : l ? l | 2 : 0;
          }
          l !== 0 && (a = !0, sh(n, l));
        } else l = V, l = Ao(n, n === st ? l : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (l & 3) === 0 || xs(n, l) || (a = !0, sh(n, l));
        n = n.next;
      }
    } while (a);
    uu = !1;
  }
}
function AA() {
  Yv();
}
function Yv() {
  fo = Pu = !1;
  var t = 0;
  on !== 0 && NA() && (t = on);
  for (var e = we(), a = null, n = uo; n !== null;) {
    var i = n.next,
      l = Vv(n, e);
    if (l === 0) n.next = null, a === null ? uo = i : a.next = i, i === null && (Ei = a);else if (a = n, t !== 0 || (l & 3) !== 0) fo = !0;
    n = i;
  }
  Ft !== 0 && Ft !== 5 || Ds(t, !1), on !== 0 && (on = 0);
}
function Vv(t, e) {
  for (var {
      suspendedLanes: a,
      pingedLanes: n,
      expirationTimes: i
    } = t, l = t.pendingLanes & -62914561; 0 < l;) {
    var s = 31 - Se(l),
      r = 1 << s,
      c = i[s];
    if (c === -1) {
      if ((r & a) === 0 || (r & n) !== 0) i[s] = Q0(r, e);
    } else c <= e && (t.expiredLanes |= r);
    l &= ~r;
  }
  if (e = st, a = V, a = Ao(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, a === 0 || t === e && (at === 2 || at === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && Hc(n), t.callbackNode = null, t.callbackPriority = 0;
  if ((a & 3) === 0 || xs(t, a)) {
    if (e = a & -a, e === t.callbackPriority) return e;
    switch (n !== null && Hc(n), hd(a)) {
      case 2:
      case 8:
        a = Gh;
        break;
      case 32:
        a = Zr;
        break;
      case 268435456:
        a = Rh;
        break;
      default:
        a = Zr;
    }
    return n = Zv.bind(null, t), a = pd(a, n), t.callbackPriority = e, t.callbackNode = a, e;
  }
  return n !== null && n !== null && Hc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
}
function Zv(t, e) {
  if (Ft !== 0 && Ft !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
  var a = t.callbackNode;
  if (Go() && t.callbackNode !== a) return null;
  var n = V;
  if (n = Ao(t, t === st ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0) return null;
  return Tv(t, n, e), Vv(t, we()), t.callbackNode != null && t.callbackNode === a ? Zv.bind(null, t) : null;
}
function sh(t, e) {
  if (Go()) return null;
  Tv(t, e, !0);
}
function xA() {
  OA(function () {
    (X & 6) !== 0 ? pd(zh, AA) : Yv();
  });
}
function Pd() {
  if (on === 0) {
    var t = Wi;
    t === 0 && (t = hr, hr <<= 1, (hr & 261888) === 0 && (hr = 256)), on = t;
  }
  return on;
}
function rh(t) {
  return t == null || typeof t === "symbol" || typeof t === "boolean" ? null : typeof t === "function" ? t : Nr("" + t);
}
function oh(t, e) {
  var a = e.ownerDocument.createElement("input");
  return a.name = e.name, a.value = e.value, t.id && __tunnel.setAttr(a, "form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
}
function wA(t, e, a, n, i) {
  if (e === "submit" && a && a.stateNode === i) {
    var l = rh((i[fe] || null).action),
      s = n.submitter;
    s && (e = (e = s[fe] || null) ? rh(e.formAction) : s.getAttribute("formAction"), e !== null && (l = e, s = null));
    var r = new wo("action", "action", null, n, i);
    t.push({
      event: r,
      listeners: [{
        instance: null,
        listener: function () {
          if (n.defaultPrevented) {
            if (on !== 0) {
              var c = s ? oh(i, s) : new FormData(i);
              Ku(a, {
                pending: !0,
                data: c,
                method: i.method,
                action: l
              }, null, c);
            }
          } else typeof l === "function" && (r.preventDefault(), c = s ? oh(i, s) : new FormData(i), Ku(a, {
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
for (Ql = 0; Ql < Ou.length; Ql++) Yl = Ou[Ql], td = Yl.toLowerCase(), ed = Yl[0].toUpperCase() + Yl.slice(1), $e(td, "on" + ed);
var Yl, td, ed, Ql;
$e(og, "onAnimationEnd");
$e(cg, "onAnimationIteration");
$e(ug, "onAnimationStart");
$e("dblclick", "onDoubleClick");
$e("focusin", "onFocus");
$e("focusout", "onBlur");
$e(U9, "onTransitionRun");
$e(F9, "onTransitionStart");
$e(L9, "onTransitionCancel");
$e(dg, "onTransitionEnd");
Zi("onMouseEnter", ["mouseout", "mouseover"]);
Zi("onMouseLeave", ["mouseout", "mouseover"]);
Zi("onPointerEnter", ["pointerout", "pointerover"]);
Zi("onPointerLeave", ["pointerout", "pointerover"]);
ai("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
ai("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
ai("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ai("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
ai("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
ai("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var ps = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
  CA = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ps));
function Iv(t, e) {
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
          Wr(f);
        }
        i.currentTarget = null, l = c;
      } else for (s = 0; s < n.length; s++) {
        if (r = n[s], c = r.instance, d = r.currentTarget, r = r.listener, c !== l && i.isPropagationStopped()) break t;
        l = r, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Wr(f);
        }
        i.currentTarget = null, l = c;
      }
    }
  }
}
function Q(t, e) {
  var a = e[Cu];
  a === void 0 && (a = e[Cu] = new Set());
  var n = t + "__bubble";
  a.has(n) || (Xv(e, t, 2, !1), a.add(n));
}
function du(t, e, a) {
  var n = 0;
  e && (n |= 4), Xv(a, t, n, e);
}
var Er = "_reactListening" + Math.random().toString(36).slice(2);
function Wv(t) {
  if (!t[Er]) {
    t[Er] = !0, Kh.forEach(function (a) {
      a !== "selectionchange" && (CA.has(a) || du(a, !1, t), du(a, !0, t));
    });
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[Er] || (e[Er] = !0, du("selectionchange", !1, e));
  }
}
function Xv(t, e, a, n) {
  switch (ry(e)) {
    case 2:
      var i = PA;
      break;
    case 8:
      i = t8;
      break;
    default:
      i = nf;
  }
  a = i.bind(null, e, a, t), i = void 0, !Du || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), n ? i !== void 0 ? t.addEventListener(e, a, {
    capture: !0,
    passive: i
  }) : t.addEventListener(e, a, !0) : i !== void 0 ? t.addEventListener(e, a, {
    passive: i
  }) : t.addEventListener(e, a, !1);
}
function fu(t, e, a, n, i) {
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
        if (s = Ni(r), s === null) return;
        if (c = s.tag, c === 5 || c === 6 || c === 26 || c === 27) {
          n = l = s;
          continue t;
        }
        r = r.parentNode;
      }
    }
    n = n.return;
  }
  Jh(function () {
    var d = l,
      f = yd(a),
      h = [];
    t: {
      var m = fg.get(t);
      if (m !== void 0) {
        var g = wo,
          A = t;
        switch (t) {
          case "keypress":
            if (Or(a) === 0) break t;
          case "keydown":
          case "keyup":
            g = h9;
            break;
          case "focusin":
            A = "focus", g = Yc;
            break;
          case "focusout":
            A = "blur", g = Yc;
            break;
          case "beforeblur":
          case "afterblur":
            g = Yc;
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
            g = vp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = n9;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = y9;
            break;
          case og:
          case cg:
          case ug:
            g = s9;
            break;
          case dg:
            g = A9;
            break;
          case "scroll":
          case "scrollend":
            g = e9;
            break;
          case "wheel":
            g = w9;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = o9;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = bp;
            break;
          case "toggle":
          case "beforetoggle":
            g = S9;
        }
        var x = (e & 4) !== 0,
          b = !x && (t === "scroll" || t === "scrollend"),
          u = x ? m !== null ? m + "Capture" : null : m;
        x = [];
        for (var p = d, y; p !== null;) {
          var w = p;
          if (y = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || y === null || u === null || (w = ss(p, u), w != null && x.push(hs(p, w, y))), b) break;
          p = p.return;
        }
        0 < x.length && (m = new g(m, A, null, a, f), h.push({
          event: m,
          listeners: x
        }));
      }
    }
    if ((e & 7) === 0) {
      t: {
        if (m = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", m && a !== _u && (A = a.relatedTarget || a.fromElement) && (Ni(A) || A[ws])) break t;
        if (g || m) {
          if (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, g) {
            if (A = a.relatedTarget || a.toElement, g = d, A = A ? Ni(A) : null, A !== null && (b = bs(A), x = A.tag, A !== b || x !== 5 && x !== 27 && x !== 6)) A = null;
          } else g = null, A = d;
          if (g !== A) {
            if (x = vp, w = "onMouseLeave", u = "onMouseEnter", p = "mouse", t === "pointerout" || t === "pointerover") x = bp, w = "onPointerLeave", u = "onPointerEnter", p = "pointer";
            if (b = g == null ? m : Ll(g), y = A == null ? m : Ll(A), m = new x(w, p + "leave", g, a, f), m.target = b, m.relatedTarget = y, w = null, Ni(f) === d && (x = new x(u, p + "enter", A, a, f), x.target = y, x.relatedTarget = b, w = x), b = w, g && A) e: {
              x = SA, u = g, p = A, y = 0;
              for (w = u; w; w = x(w)) y++;
              w = 0;
              for (var C = p; C; C = x(C)) w++;
              for (; 0 < y - w;) u = x(u), y--;
              for (; 0 < w - y;) p = x(p), w--;
              for (; y--;) {
                if (u === p || p !== null && u === p.alternate) {
                  x = u;
                  break e;
                }
                u = x(u), p = x(p);
              }
              x = null;
            } else x = null;
            g !== null && ch(h, m, g, x, !1), A !== null && b !== null && ch(h, b, A, x, !0);
          }
        }
      }
      t: {
        if (m = d ? Ll(d) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var S = Cp;else if (wp(m)) {
          if (ng) S = z9;else {
            S = T9;
            var E = O9;
          }
        } else g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? d && vd(d.elementType) && (S = Cp) : S = M9;
        if (S && (S = S(t, d))) {
          ag(h, S, a, f);
          break t;
        }
        E && E(t, m, d), t === "focusout" && d && m.type === "number" && d.memoizedProps.value != null && Bu(m, "number", m.value);
      }
      switch (E = d ? Ll(d) : window, t) {
        case "focusin":
          if (wp(E) || E.contentEditable === "true") Ti = E, Nu = d, Il = null;
          break;
        case "focusout":
          Il = Nu = Ti = null;
          break;
        case "mousedown":
          ku = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ku = !1, _p(h, a, f);
          break;
        case "selectionchange":
          if (R9) break;
        case "keydown":
        case "keyup":
          _p(h, a, f);
      }
      var N;
      if (xd) t: {
        switch (t) {
          case "compositionstart":
            var G = "onCompositionStart";
            break t;
          case "compositionend":
            G = "onCompositionEnd";
            break t;
          case "compositionupdate":
            G = "onCompositionUpdate";
            break t;
        }
        G = void 0;
      } else Oi ? tg(t, a) && (G = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (G = "onCompositionStart");
      if (G && (Ph && a.locale !== "ko" && (Oi || G !== "onCompositionStart" ? G === "onCompositionEnd" && Oi && (N = $h()) : (ln = f, bd = "value" in ln ? ln.value : ln.textContent, Oi = !0)), E = mo(d, G), 0 < E.length && (G = new yp(G, t, null, a, f), h.push({
        event: G,
        listeners: E
      }), N ? __tunnel.setUrlProp(G, "data", N) : (N = eg(a), N !== null && __tunnel.setUrlProp(G, "data", N)))), N = B9 ? _9(t, a) : D9(t, a)) G = mo(d, "onBeforeInput"), 0 < G.length && (E = new yp("onBeforeInput", "beforeinput", null, a, f), h.push({
        event: E,
        listeners: G
      }), __tunnel.setUrlProp(E, "data", N));
      wA(h, t, d, a, f);
    }
    Iv(h, e);
  });
}
function hs(t, e, a) {
  return {
    instance: t,
    listener: e,
    currentTarget: a
  };
}
function mo(t, e) {
  for (var a = e + "Capture", n = []; t !== null;) {
    var i = t,
      l = i.stateNode;
    if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || l === null || (i = ss(t, a), i != null && n.unshift(hs(t, i, l)), i = ss(t, e), i != null && n.push(hs(t, i, l))), t.tag === 3) return n;
    t = t.return;
  }
  return [];
}
function SA(t) {
  if (t === null) return null;
  do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
  return t ? t : null;
}
function ch(t, e, a, n, i) {
  for (var l = e._reactName, s = []; a !== null && a !== n;) {
    var r = a,
      c = r.alternate,
      d = r.stateNode;
    if (r = r.tag, c !== null && c === n) break;
    r !== 5 && r !== 26 && r !== 27 || d === null || (c = d, i ? (d = ss(a, l), d != null && s.unshift(hs(a, d, c))) : i || (d = ss(a, l), d != null && s.push(hs(a, d, c)))), a = a.return;
  }
  s.length !== 0 && t.push({
    event: e,
    listeners: s
  });
}
var EA = /\r\n?/g,
  BA = /\u0000|\uFFFD/g;
function uh(t) {
  return (typeof t === "string" ? t : "" + t).replace(EA, `
`).replace(BA, "");
}
function Jv(t, e) {
  return e = uh(e), uh(t) === e ? !0 : !1;
}
function it(t, e, a, n, i, l) {
  switch (a) {
    case "children":
      typeof n === "string" ? e === "body" || e === "textarea" && n === "" || Ii(t, n) : (typeof n === "number" || typeof n === "bigint") && e !== "body" && Ii(t, "" + n);
      break;
    case "className":
      yr(t, "class", n);
      break;
    case "tabIndex":
      yr(t, "tabindex", n);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      yr(t, a, n);
      break;
    case "style":
      Xh(t, n, l);
      break;
    case "data":
      if (e !== "object") {
        yr(t, "data", n);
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
      n = Nr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "action":
    case "formAction":
      if (typeof n === "function") {
        __tunnel.setAttr(t, a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
        break;
      } else typeof l === "function" && (a === "formAction" ? (e !== "input" && it(t, e, "name", i.name, i, null), it(t, e, "formEncType", i.formEncType, i, null), it(t, e, "formMethod", i.formMethod, i, null), it(t, e, "formTarget", i.formTarget, i, null)) : (it(t, e, "encType", i.encType, i, null), it(t, e, "method", i.method, i, null), it(t, e, "target", i.target, i, null)));
      if (n == null || typeof n === "symbol" || typeof n === "boolean") {
        t.removeAttribute(a);
        break;
      }
      n = Nr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "onClick":
      n != null && (t.onclick = Na);
      break;
    case "onScroll":
      n != null && Q("scroll", t);
      break;
    case "onScrollEnd":
      n != null && Q("scrollend", t);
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
      a = Nr("" + n), __tunnel.setAttrNS(t, "http://www.w3.org/1999/xlink", "xlink:href", a);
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
      Q("beforetoggle", t), Q("toggle", t), Dr(t, "popover", n);
      break;
    case "xlinkActuate":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
      break;
    case "xlinkArcrole":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
      break;
    case "xlinkRole":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
      break;
    case "xlinkShow":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
      break;
    case "xlinkTitle":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
      break;
    case "xlinkType":
      xa(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
      break;
    case "xmlBase":
      xa(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
      break;
    case "xmlLang":
      xa(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
      break;
    case "xmlSpace":
      xa(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
      break;
    case "is":
      Dr(t, "is", n);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = P0.get(a) || a, Dr(t, a, n);
  }
}
function ad(t, e, a, n, i, l) {
  switch (a) {
    case "style":
      Xh(t, n, l);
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
      typeof n === "string" ? Ii(t, n) : (typeof n === "number" || typeof n === "bigint") && Ii(t, "" + n);
      break;
    case "onScroll":
      n != null && Q("scroll", t);
      break;
    case "onScrollEnd":
      n != null && Q("scrollend", t);
      break;
    case "onClick":
      n != null && (t.onclick = Na);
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
      if (!Qh.hasOwnProperty(a)) t: {
        if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), e = a.slice(2, i ? a.length - 7 : void 0), l = t[fe] || null, l = l != null ? l[a] : null, typeof l === "function" && t.removeEventListener(e, l, i), typeof n === "function")) {
          typeof l !== "function" && l !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, n, i);
          break t;
        }
        a in t ? t[a] = n : n === !0 ? __tunnel.setAttr(t, a, "") : Dr(t, a, n);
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
      Q("error", t), Q("load", t);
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
            it(t, e, l, s, a, null);
        }
      }
      i && it(t, e, "srcSet", a.srcSet, a, null), n && it(t, e, "src", a.src, a, null);
      return;
    case "input":
      Q("invalid", t);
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
            it(t, e, n, f, a, null);
        }
      }
      Zh(t, l, r, c, d, s, i, !1);
      return;
    case "select":
      Q("invalid", t), n = s = l = null;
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
          it(t, e, i, r, a, null);
      }
      e = l, a = s, t.multiple = !!n, e != null ? Hi(t, !!n, e, !1) : a != null && Hi(t, !!n, a, !0);
      return;
    case "textarea":
      Q("invalid", t), l = i = n = null;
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
          it(t, e, s, r, a, null);
      }
      Wh(t, n, i, l);
      return;
    case "option":
      for (c in a) if (a.hasOwnProperty(c) && (n = a[c], n != null)) switch (c) {
        case "selected":
          t.selected = n && typeof n !== "function" && typeof n !== "symbol";
          break;
        default:
          it(t, e, c, n, a, null);
      }
      return;
    case "dialog":
      Q("beforetoggle", t), Q("toggle", t), Q("cancel", t), Q("close", t);
      break;
    case "iframe":
    case "object":
      Q("load", t);
      break;
    case "video":
    case "audio":
      for (n = 0; n < ps.length; n++) Q(ps[n], t);
      break;
    case "image":
      Q("error", t), Q("load", t);
      break;
    case "details":
      Q("toggle", t);
      break;
    case "embed":
    case "source":
    case "link":
      Q("error", t), Q("load", t);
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
          it(t, e, d, n, a, null);
      }
      return;
    default:
      if (vd(e)) {
        for (f in a) a.hasOwnProperty(f) && (n = a[f], n !== void 0 && ad(t, e, f, n, a, void 0));
        return;
      }
  }
  for (r in a) a.hasOwnProperty(r) && (n = a[r], n != null && it(t, e, r, n, a, null));
}
function _A(t, e, a, n) {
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
            n.hasOwnProperty(g) || it(t, e, g, null, n, h);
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
            g !== h && it(t, e, m, g, n, h);
        }
      }
      Eu(t, s, r, c, d, f, l, i);
      return;
    case "select":
      g = s = r = m = null;
      for (l in a) if (c = a[l], a.hasOwnProperty(l) && c != null) switch (l) {
        case "value":
          break;
        case "multiple":
          g = c;
        default:
          n.hasOwnProperty(l) || it(t, e, l, null, n, c);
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
          l !== c && it(t, e, i, l, n, c);
      }
      e = r, a = s, n = g, m != null ? Hi(t, !!a, m, !1) : !!n !== !!a && (e != null ? Hi(t, !!a, e, !0) : Hi(t, !!a, a ? [] : "", !1));
      return;
    case "textarea":
      g = m = null;
      for (r in a) if (i = a[r], a.hasOwnProperty(r) && i != null && !n.hasOwnProperty(r)) switch (r) {
        case "value":
          break;
        case "children":
          break;
        default:
          it(t, e, r, null, n, i);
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
          i !== l && it(t, e, s, i, n, l);
      }
      Ih(t, m, g);
      return;
    case "option":
      for (var A in a) if (m = a[A], a.hasOwnProperty(A) && m != null && !n.hasOwnProperty(A)) switch (A) {
        case "selected":
          t.selected = !1;
          break;
        default:
          it(t, e, A, null, n, m);
      }
      for (c in n) if (m = n[c], g = a[c], n.hasOwnProperty(c) && m !== g && (m != null || g != null)) switch (c) {
        case "selected":
          t.selected = m && typeof m !== "function" && typeof m !== "symbol";
          break;
        default:
          it(t, e, c, m, n, g);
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
      for (var x in a) m = a[x], a.hasOwnProperty(x) && m != null && !n.hasOwnProperty(x) && it(t, e, x, null, n, m);
      for (d in n) if (m = n[d], g = a[d], n.hasOwnProperty(d) && m !== g && (m != null || g != null)) switch (d) {
        case "children":
        case "dangerouslySetInnerHTML":
          if (m != null) throw Error(B(137, e));
          break;
        default:
          it(t, e, d, m, n, g);
      }
      return;
    default:
      if (vd(e)) {
        for (var b in a) m = a[b], a.hasOwnProperty(b) && m !== void 0 && !n.hasOwnProperty(b) && ad(t, e, b, void 0, n, m);
        for (f in n) m = n[f], g = a[f], !n.hasOwnProperty(f) || m === g || m === void 0 && g === void 0 || ad(t, e, f, m, n, g);
        return;
      }
  }
  for (var u in a) m = a[u], a.hasOwnProperty(u) && m != null && !n.hasOwnProperty(u) && it(t, e, u, null, n, m);
  for (h in n) m = n[h], g = a[h], !n.hasOwnProperty(h) || m === g || m == null && g == null || it(t, e, h, m, n, g);
}
function dh(t) {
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
function DA() {
  if (typeof performance.getEntriesByType === "function") {
    for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
      var i = a[n],
        {
          transferSize: l,
          initiatorType: s,
          duration: r
        } = i;
      if (l && r && dh(s)) {
        s = 0, r = i.responseEnd;
        for (n += 1; n < a.length; n++) {
          var c = a[n],
            d = c.startTime;
          if (d > r) break;
          var f = c.transferSize,
            h = c.initiatorType;
          f && dh(h) && (c = c.responseEnd, s += f * (c < r ? 1 : (r - d) / (c - d)));
        }
        if (--n, e += 8 * (l + s) / (i.duration / 1000), t++, 10 < t) break;
      }
    }
    if (0 < t) return e / t / 1e6;
  }
  return navigator.connection && (t = navigator.connection.downlink, typeof t === "number") ? t : 5;
}
var nd = null,
  id = null;
function po(t) {
  return t.nodeType === 9 ? t : t.ownerDocument;
}
function fh(t) {
  switch (t) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function $v(t, e) {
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
function ld(t, e) {
  return t === "textarea" || t === "noscript" || typeof e.children === "string" || typeof e.children === "number" || typeof e.children === "bigint" || typeof e.dangerouslySetInnerHTML === "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
}
var mu = null;
function NA() {
  var t = window.event;
  if (t && t.type === "popstate") {
    if (t === mu) return !1;
    return mu = t, !0;
  }
  return mu = null, !1;
}
var Pv = typeof setTimeout === "function" ? setTimeout : void 0,
  kA = typeof clearTimeout === "function" ? clearTimeout : void 0,
  mh = typeof Promise === "function" ? Promise : void 0,
  OA = typeof queueMicrotask === "function" ? queueMicrotask : typeof mh < "u" ? function (t) {
    return mh.resolve(null).then(t).catch(TA);
  } : Pv;
function TA(t) {
  setTimeout(function () {
    throw t;
  });
}
function xn(t) {
  return t === "head";
}
function ph(t, e) {
  var a = e,
    n = 0;
  do {
    var i = a.nextSibling;
    if (t.removeChild(a), i && i.nodeType === 8) if (a = i.data, a === "/$" || a === "/&") {
      if (n === 0) {
        t.removeChild(i), al(e);
        return;
      }
      n--;
    } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") n++;else if (a === "html") is(t.ownerDocument.documentElement);else if (a === "head") {
      a = t.ownerDocument.head, is(a);
      for (var l = a.firstChild; l;) {
        var s = l.nextSibling,
          r = l.nodeName;
        l[Cs] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && l.rel.toLowerCase() === "stylesheet" || a.removeChild(l), l = s;
      }
    } else a === "body" && is(t.ownerDocument.body);
    a = i;
  } while (a);
  al(e);
}
function hh(t, e) {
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
function sd(t) {
  var e = t.firstChild;
  e && e.nodeType === 10 && (e = e.nextSibling);
  for (; e;) {
    var a = e;
    switch (e = e.nextSibling, a.nodeName) {
      case "HTML":
      case "HEAD":
      case "BODY":
        sd(a), gd(a);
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
function MA(t, e, a, n) {
  for (; t.nodeType === 1;) {
    var i = a;
    if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
      if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
    } else if (!n) {
      if (e === "input" && t.type === "hidden") {
        var l = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === l) return t;
      } else return t;
    } else if (!t[Cs]) switch (e) {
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
    if (t = He(t.nextSibling), t === null) break;
  }
  return null;
}
function zA(t, e, a) {
  if (e === "") return null;
  for (; t.nodeType !== 3;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a) return null;
    if (t = He(t.nextSibling), t === null) return null;
  }
  return t;
}
function ty(t, e) {
  for (; t.nodeType !== 8;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e) return null;
    if (t = He(t.nextSibling), t === null) return null;
  }
  return t;
}
function rd(t) {
  return t.data === "$?" || t.data === "$~";
}
function od(t) {
  return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
}
function GA(t, e) {
  var a = t.ownerDocument;
  if (t.data === "$~") t._reactRetry = e;else if (t.data !== "$?" || a.readyState !== "loading") e();else {
    var n = function () {
      e(), a.removeEventListener("DOMContentLoaded", n);
    };
    a.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
  }
}
function He(t) {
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
var cd = null;
function gh(t) {
  t = t.nextSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var a = t.data;
      if (a === "/$" || a === "/&") {
        if (e === 0) return He(t.nextSibling);
        e--;
      } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
    }
    t = t.nextSibling;
  }
  return null;
}
function vh(t) {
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
function ey(t, e, a) {
  switch (e = po(a), t) {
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
function is(t) {
  for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
  gd(t);
}
var qe = new Map(),
  yh = new Set();
function ho(t) {
  return typeof t.getRootNode === "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
}
var Ha = J.d;
J.d = {
  f: RA,
  r: UA,
  D: FA,
  C: LA,
  L: HA,
  m: qA,
  X: KA,
  S: jA,
  M: QA
};
function RA() {
  var t = Ha.f(),
    e = Mo();
  return t || e;
}
function UA(t) {
  var e = nl(t);
  e !== null && e.tag === 5 && e.type === "form" ? Xg(e) : Ha.r(t);
}
var rl = typeof document > "u" ? null : document;
function ay(t, e, a) {
  var n = rl;
  if (n && typeof e === "string" && e) {
    var i = Ge(e);
    i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a === "string" && (i += '[crossorigin="' + a + '"]'), yh.has(i) || (yh.add(i), t = {
      rel: t,
      crossOrigin: a,
      href: e
    }, n.querySelector(i) === null && (e = n.createElement("link"), Wt(e, "link", t), Ht(e), n.head.appendChild(e)));
  }
}
function FA(t) {
  Ha.D(t), ay("dns-prefetch", t, null);
}
function LA(t, e) {
  Ha.C(t, e), ay("preconnect", t, e);
}
function HA(t, e, a) {
  Ha.L(t, e, a);
  var n = rl;
  if (n && t && e) {
    var i = 'link[rel="preload"][as="' + Ge(e) + '"]';
    e === "image" ? a && a.imageSrcSet ? (i += '[imagesrcset="' + Ge(a.imageSrcSet) + '"]', typeof a.imageSizes === "string" && (i += '[imagesizes="' + Ge(a.imageSizes) + '"]')) : i += '[href="' + Ge(t) + '"]' : i += '[href="' + Ge(t) + '"]';
    var l = i;
    switch (e) {
      case "style":
        l = el(t);
        break;
      case "script":
        l = ol(t);
    }
    qe.has(l) || (t = ht({
      rel: "preload",
      href: e === "image" && a && a.imageSrcSet ? void 0 : t,
      as: e
    }, a), qe.set(l, t), n.querySelector(i) !== null || e === "style" && n.querySelector(Ns(l)) || e === "script" && n.querySelector(ks(l)) || (e = n.createElement("link"), Wt(e, "link", t), Ht(e), n.head.appendChild(e)));
  }
}
function qA(t, e) {
  Ha.m(t, e);
  var a = rl;
  if (a && t) {
    var n = e && typeof e.as === "string" ? e.as : "script",
      i = 'link[rel="modulepreload"][as="' + Ge(n) + '"][href="' + Ge(t) + '"]',
      l = i;
    switch (n) {
      case "audioworklet":
      case "paintworklet":
      case "serviceworker":
      case "sharedworker":
      case "worker":
      case "script":
        l = ol(t);
    }
    if (!qe.has(l) && (t = ht({
      rel: "modulepreload",
      href: t
    }, e), qe.set(l, t), a.querySelector(i) === null)) {
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          if (a.querySelector(ks(l))) return;
      }
      n = a.createElement("link"), Wt(n, "link", t), Ht(n), a.head.appendChild(n);
    }
  }
}
function jA(t, e, a) {
  Ha.S(t, e, a);
  var n = rl;
  if (n && t) {
    var i = Li(n).hoistableStyles,
      l = el(t);
    e = e || "default";
    var s = i.get(l);
    if (!s) {
      var r = {
        loading: 0,
        preload: null
      };
      if (s = n.querySelector(Ns(l))) r.loading = 5;else {
        t = ht({
          rel: "stylesheet",
          href: t,
          "data-precedence": e
        }, a), (a = qe.get(l)) && tf(t, a);
        var c = s = n.createElement("link");
        Ht(c), Wt(c, "link", t), c._p = new Promise(function (d, f) {
          c.onload = d, c.onerror = f;
        }), c.addEventListener("load", function () {
          r.loading |= 1;
        }), c.addEventListener("error", function () {
          r.loading |= 2;
        }), r.loading |= 4, Hr(s, e, n);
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
function KA(t, e) {
  Ha.X(t, e);
  var a = rl;
  if (a && t) {
    var n = Li(a).hoistableScripts,
      i = ol(t),
      l = n.get(i);
    l || (l = a.querySelector(ks(i)), l || (t = ht({
      src: t,
      async: !0
    }, e), (e = qe.get(i)) && ef(t, e), l = a.createElement("script"), Ht(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function QA(t, e) {
  Ha.M(t, e);
  var a = rl;
  if (a && t) {
    var n = Li(a).hoistableScripts,
      i = ol(t),
      l = n.get(i);
    l || (l = a.querySelector(ks(i)), l || (t = ht({
      src: t,
      async: !0,
      type: "module"
    }, e), (e = qe.get(i)) && ef(t, e), l = a.createElement("script"), Ht(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function bh(t, e, a, n) {
  var i = (i = cn.current) ? ho(i) : null;
  if (!i) throw Error(B(446));
  switch (t) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof a.precedence === "string" && typeof a.href === "string" ? (e = el(a.href), a = Li(i).hoistableStyles, n = a.get(e), n || (n = {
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
        t = el(a.href);
        var l = Li(i).hoistableStyles,
          s = l.get(t);
        if (s || (i = i.ownerDocument || i, s = {
          type: "stylesheet",
          instance: null,
          count: 0,
          state: {
            loading: 0,
            preload: null
          }
        }, l.set(t, s), (l = i.querySelector(Ns(t))) && !l._p && (s.instance = l, s.state.loading = 5), qe.has(t) || (a = {
          rel: "preload",
          as: "style",
          href: a.href,
          crossOrigin: a.crossOrigin,
          integrity: a.integrity,
          media: a.media,
          hrefLang: a.hrefLang,
          referrerPolicy: a.referrerPolicy
        }, qe.set(t, a), l || YA(i, t, a, s.state))), e && n === null) throw Error(B(528, ""));
        return s;
      }
      if (e && n !== null) throw Error(B(529, ""));
      return null;
    case "script":
      return e = a.async, a = a.src, typeof a === "string" && e && typeof e !== "function" && typeof e !== "symbol" ? (e = ol(a), a = Li(i).hoistableScripts, n = a.get(e), n || (n = {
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
function el(t) {
  return 'href="' + Ge(t) + '"';
}
function Ns(t) {
  return 'link[rel="stylesheet"][' + t + "]";
}
function ny(t) {
  return ht({}, t, {
    "data-precedence": t.precedence,
    precedence: null
  });
}
function YA(t, e, a, n) {
  t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"), n.preload = e, e.addEventListener("load", function () {
    return n.loading |= 1;
  }), e.addEventListener("error", function () {
    return n.loading |= 2;
  }), Wt(e, "link", a), Ht(e), t.head.appendChild(e));
}
function ol(t) {
  return '[src="' + Ge(t) + '"]';
}
function ks(t) {
  return "script[async]" + t;
}
function Ah(t, e, a) {
  if (e.count++, e.instance === null) switch (e.type) {
    case "style":
      var n = t.querySelector('style[data-href~="' + Ge(a.href) + '"]');
      if (n) return e.instance = n, Ht(n), n;
      var i = ht({}, a, {
        "data-href": a.href,
        "data-precedence": a.precedence,
        href: null,
        precedence: null
      });
      return n = (t.ownerDocument || t).createElement("style"), Ht(n), Wt(n, "style", i), Hr(n, a.precedence, t), e.instance = n;
    case "stylesheet":
      i = el(a.href);
      var l = t.querySelector(Ns(i));
      if (l) return e.state.loading |= 4, e.instance = l, Ht(l), l;
      n = ny(a), (i = qe.get(i)) && tf(n, i), l = (t.ownerDocument || t).createElement("link"), Ht(l);
      var s = l;
      return s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), e.state.loading |= 4, Hr(l, a.precedence, t), e.instance = l;
    case "script":
      if (l = ol(a.src), i = t.querySelector(ks(l))) return e.instance = i, Ht(i), i;
      if (n = a, i = qe.get(l)) n = ht({}, a), ef(n, i);
      return t = t.ownerDocument || t, i = t.createElement("script"), Ht(i), Wt(i, "link", n), t.head.appendChild(i), e.instance = i;
    case "void":
      return null;
    default:
      throw Error(B(443, e.type));
  } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Hr(n, a.precedence, t));
  return e.instance;
}
function Hr(t, e, a) {
  for (var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = n.length ? n[n.length - 1] : null, l = i, s = 0; s < n.length; s++) {
    var r = n[s];
    if (r.dataset.precedence === e) l = r;else if (l !== i) break;
  }
  l ? l.parentNode.insertBefore(t, l.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
}
function tf(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
}
function ef(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
}
var qr = null;
function xh(t, e, a) {
  if (qr === null) {
    var n = new Map(),
      i = qr = new Map();
    i.set(a, n);
  } else i = qr, n = i.get(a), n || (n = new Map(), i.set(a, n));
  if (n.has(t)) return n;
  n.set(t, null), a = a.getElementsByTagName(t);
  for (i = 0; i < a.length; i++) {
    var l = a[i];
    if (!(l[Cs] || l[Vt] || t === "link" && l.getAttribute("rel") === "stylesheet") && l.namespaceURI !== "http://www.w3.org/2000/svg") {
      var s = l.getAttribute(e) || "";
      s = t + s;
      var r = n.get(s);
      r ? r.push(l) : n.set(s, [l]);
    }
  }
  return n;
}
function wh(t, e, a) {
  t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null);
}
function VA(t, e, a) {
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
function iy(t) {
  return t.type === "stylesheet" && (t.state.loading & 3) === 0 ? !1 : !0;
}
function ZA(t, e, a, n) {
  if (a.type === "stylesheet" && (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
    if (a.instance === null) {
      var i = el(n.href),
        l = e.querySelector(Ns(i));
      if (l) {
        e = l._p, e !== null && typeof e === "object" && typeof e.then === "function" && (t.count++, t = go.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = l, Ht(l);
        return;
      }
      l = e.ownerDocument || e, n = ny(n), (i = qe.get(i)) && tf(n, i), l = l.createElement("link"), Ht(l);
      var s = l;
      s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), a.instance = l;
    }
    t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = go.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
  }
}
var pu = 0;
function IA(t, e) {
  return t.stylesheets && t.count === 0 && jr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (a) {
    var n = setTimeout(function () {
      if (t.stylesheets && jr(t, t.stylesheets), t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, 60000 + e);
    0 < t.imgBytes && pu === 0 && (pu = 62500 * DA());
    var i = setTimeout(function () {
      if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && jr(t, t.stylesheets), t.unsuspend)) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, (t.imgBytes > pu ? 50 : 800) + e);
    return t.unsuspend = a, function () {
      t.unsuspend = null, clearTimeout(n), clearTimeout(i);
    };
  } : null;
}
function go() {
  if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets) jr(this, this.stylesheets);else if (this.unsuspend) {
      var t = this.unsuspend;
      this.unsuspend = null, t();
    }
  }
}
var vo = null;
function jr(t, e) {
  t.stylesheets = null, t.unsuspend !== null && (t.count++, vo = new Map(), e.forEach(WA, t), vo = null, go.call(t));
}
function WA(t, e) {
  if (!(e.state.loading & 4)) {
    var a = vo.get(t);
    if (a) var n = a.get(null);else {
      a = new Map(), vo.set(t, a);
      for (var i = t.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < i.length; l++) {
        var s = i[l];
        if (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") a.set(s.dataset.precedence, s), n = s;
      }
      n && a.set(null, n);
    }
    i = e.instance, s = i.getAttribute("data-precedence"), l = a.get(s) || n, l === n && a.set(null, i), a.set(s, i), this.count++, n = go.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), l ? l.parentNode.insertBefore(i, l.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
  }
}
var gs = {
  $$typeof: Da,
  Provider: null,
  Consumer: null,
  _currentValue: Qn,
  _currentValue2: Qn,
  _threadCount: 0
};
function XA(t, e, a, n, i, l, s, r, c) {
  this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qc(0), this.hiddenUpdates = qc(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = l, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
}
function JA(t, e, a, n, i, l, s, r, c, d, f, h) {
  return t = new XA(t, e, a, s, c, d, f, h, r), e = 1, l === !0 && (e |= 24), l = Ae(3, null, null, e), t.current = l, l.stateNode = t, e = Dd(), e.refCount++, t.pooledCache = e, e.refCount++, l.memoizedState = {
    element: n,
    isDehydrated: a,
    cache: e
  }, Od(l), t;
}
function $A(t) {
  if (!t) return Gi;
  return t = Gi, t;
}
function ly(t, e, a, n, i, l) {
  i = $A(i), n.context === null ? n.context = i : n.pendingContext = i, n = In(e), n.payload = {
    element: a
  }, l = l === void 0 ? null : l, l !== null && (n.callback = l), a = Wn(t, n, e), a !== null && (de(a, t, e), Xl(a, t, e));
}
function Ch(t, e) {
  if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
    var a = t.retryLane;
    t.retryLane = a !== 0 && a < e ? a : e;
  }
}
function af(t, e) {
  Ch(t, e), (t = t.alternate) && Ch(t, e);
}
function sy(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = li(t, 67108864);
    e !== null && de(e, t, 67108864), af(t, 67108864);
  }
}
function Sh(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = Le();
    e = qh(e);
    var a = li(t, e);
    a !== null && de(a, t, e), af(t, e);
  }
}
var yo = !0;
function PA(t, e, a, n) {
  var i = L.T;
  L.T = null;
  var l = J.p;
  try {
    J.p = 2, nf(t, e, a, n);
  } finally {
    J.p = l, L.T = i;
  }
}
function t8(t, e, a, n) {
  var i = L.T;
  L.T = null;
  var l = J.p;
  try {
    J.p = 8, nf(t, e, a, n);
  } finally {
    J.p = l, L.T = i;
  }
}
function nf(t, e, a, n) {
  if (yo) {
    var i = ud(n);
    if (i === null) fu(t, e, n, bo, a), Eh(t, n);else if (a8(i, t, e, a, n)) n.stopPropagation();else if (Eh(t, n), e & 4 && -1 < e8.indexOf(t)) {
      for (; i !== null;) {
        var l = nl(i);
        if (l !== null) switch (l.tag) {
          case 3:
            if (l = l.stateNode, l.current.memoizedState.isDehydrated) {
              var s = Hn(l.pendingLanes);
              if (s !== 0) {
                var r = l;
                r.pendingLanes |= 2;
                for (r.entangledLanes |= 2; s;) {
                  var c = 1 << 31 - Se(s);
                  r.entanglements[1] |= c, s &= ~c;
                }
                La(l), (X & 6) === 0 && (ro = we() + 500, Ds(0, !1));
              }
            }
            break;
          case 31:
          case 13:
            r = li(l, 2), r !== null && de(r, l, 2), Mo(), af(l, 2);
        }
        if (l = ud(n), l === null && fu(t, e, n, bo, a), l === i) break;
        i = l;
      }
      i !== null && n.stopPropagation();
    } else fu(t, e, n, null, a);
  }
}
function ud(t) {
  return t = yd(t), lf(t);
}
var bo = null;
function lf(t) {
  if (bo = null, t = Ni(t), t !== null) {
    var e = bs(t);
    if (e === null) t = null;else {
      var a = e.tag;
      if (a === 13) {
        if (t = Nh(e), t !== null) return t;
        t = null;
      } else if (a === 31) {
        if (t = kh(e), t !== null) return t;
        t = null;
      } else if (a === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    }
  }
  return bo = t, null;
}
function ry(t) {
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
      switch (U0()) {
        case zh:
          return 2;
        case Gh:
          return 8;
        case Zr:
        case F0:
          return 32;
        case Rh:
          return 268435456;
        default:
          return 32;
      }
    default:
      return 32;
  }
}
var dd = !1,
  mn = null,
  pn = null,
  hn = null,
  vs = new Map(),
  ys = new Map(),
  an = [],
  e8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
function Eh(t, e) {
  switch (t) {
    case "focusin":
    case "focusout":
      mn = null;
      break;
    case "dragenter":
    case "dragleave":
      pn = null;
      break;
    case "mouseover":
    case "mouseout":
      hn = null;
      break;
    case "pointerover":
    case "pointerout":
      vs.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ys.delete(e.pointerId);
  }
}
function Rl(t, e, a, n, i, l) {
  if (t === null || t.nativeEvent !== l) return t = {
    blockedOn: e,
    domEventName: a,
    eventSystemFlags: n,
    nativeEvent: l,
    targetContainers: [i]
  }, e !== null && (e = nl(e), e !== null && sy(e)), t;
  return t.eventSystemFlags |= n, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t;
}
function a8(t, e, a, n, i) {
  switch (e) {
    case "focusin":
      return mn = Rl(mn, t, e, a, n, i), !0;
    case "dragenter":
      return pn = Rl(pn, t, e, a, n, i), !0;
    case "mouseover":
      return hn = Rl(hn, t, e, a, n, i), !0;
    case "pointerover":
      var l = i.pointerId;
      return vs.set(l, Rl(vs.get(l) || null, t, e, a, n, i)), !0;
    case "gotpointercapture":
      return l = i.pointerId, ys.set(l, Rl(ys.get(l) || null, t, e, a, n, i)), !0;
  }
  return !1;
}
function oy(t) {
  var e = Ni(t.target);
  if (e !== null) {
    var a = bs(e);
    if (a !== null) {
      if (e = a.tag, e === 13) {
        if (e = Nh(a), e !== null) {
          t.blockedOn = e, up(t.priority, function () {
            Sh(a);
          });
          return;
        }
      } else if (e === 31) {
        if (e = kh(a), e !== null) {
          t.blockedOn = e, up(t.priority, function () {
            Sh(a);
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
function Kr(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var a = ud(t.nativeEvent);
    if (a === null) {
      a = t.nativeEvent;
      var n = new a.constructor(a.type, a);
      _u = n, a.target.dispatchEvent(n), _u = null;
    } else return e = nl(a), e !== null && sy(e), t.blockedOn = a, !1;
    e.shift();
  }
  return !0;
}
function Bh(t, e, a) {
  Kr(t) && a.delete(e);
}
function n8() {
  dd = !1, mn !== null && Kr(mn) && (mn = null), pn !== null && Kr(pn) && (pn = null), hn !== null && Kr(hn) && (hn = null), vs.forEach(Bh), ys.forEach(Bh);
}
function Br(t, e) {
  t.blockedOn === e && (t.blockedOn = null, dd || (dd = !0, Un(Rn, n8)));
}
var _r = null;
function _h(t) {
  _r !== t && (_r = t, Un(Rn, function () {
    _r === t && (_r = null);
    for (var e = 0; e < t.length; e += 3) {
      var a = t[e],
        n = t[e + 1],
        i = t[e + 2];
      if (typeof n !== "function") if (lf(n || a) === null) continue;else break;
      var l = nl(a);
      l !== null && (t.splice(e, 3), e -= 3, Ku(l, {
        pending: !0,
        data: i,
        method: a.method,
        action: n
      }, n, i));
    }
  }));
}
function al(t) {
  function e(c) {
    return Br(c, t);
  }
  mn !== null && Br(mn, t), pn !== null && Br(pn, t), hn !== null && Br(hn, t), vs.forEach(e), ys.forEach(e);
  for (var a = 0; a < an.length; a++) {
    var n = an[a];
    n.blockedOn === t && (n.blockedOn = null);
  }
  for (; 0 < an.length && (a = an[0], a.blockedOn === null);) oy(a), a.blockedOn === null && an.shift();
  if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (n = 0; n < a.length; n += 3) {
    var i = a[n],
      l = a[n + 1],
      s = i[fe] || null;
    if (typeof l === "function") s || _h(a);else if (s) {
      var r = null;
      if (l && l.hasAttribute("formAction")) {
        if (i = l, s = l[fe] || null) r = s.formAction;else if (lf(i) !== null) continue;
      } else r = s.action;
      typeof r === "function" ? a[n + 1] = r : (a.splice(n, 3), n -= 3), _h(a);
    }
  }
}
function i8() {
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
function sf(t) {
  this._internalRoot = t;
}
rf.prototype.render = sf.prototype.render = function (t) {
  var e = this._internalRoot;
  if (e === null) throw Error(B(409));
  var a = e.current,
    n = Le();
  ly(a, n, t, e, null, null);
};
rf.prototype.unmount = sf.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    ly(t.current, 2, null, t, null, null), Mo(), e[ws] = null;
  }
};
function rf(t) {
  this._internalRoot = t;
}
rf.prototype.unstable_scheduleHydration = function (t) {
  if (t) {
    var e = jh();
    t = {
      blockedOn: null,
      target: t,
      priority: e
    };
    for (var a = 0; a < an.length && e !== 0 && e < an[a].priority; a++);
    an.splice(a, 0, t), a === 0 && oy(t);
  }
};
var Dh = oc;
if (Dh !== "19.2.5") throw Error(B(527, Dh, "19.2.5"));
J.findDOMNode = function (t) {
  var e = t._reactInternals;
  if (e === void 0) {
    if (typeof t.render === "function") throw Error(B(188));
    throw t = Object.keys(t).join(","), Error(B(268, t));
  }
  return t = k0(e), t = t !== null ? Oh(t) : null, t = t === null ? null : t.stateNode, t;
};
var l8 = {
  bundleType: 0,
  version: "19.2.5",
  rendererPackageName: "react-dom",
  currentDispatcherRef: L,
  reconcilerVersion: "19.2.5"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  if (Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Bi.isDisabled && Bi.supportsFiber) try {
    As = Bi.inject(l8), Ce = Bi;
  } catch (t) {}
}
var Bi;
var of = function (t, e) {
  if (!N0(t)) throw Error(B(299));
  var a = !1,
    n = "",
    i = tA,
    l = eA,
    s = aA;
  return e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (l = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = JA(t, 1, !1, null, null, a, n, null, i, l, s, i8), t[ws] = e.current, Wv(t), new sf(e);
};
cy();
var q = Ym();
var Pe = ["先秦", "兩漢", "魏晉", "南北朝", "隋代", "唐代", "五代", "宋代", "金朝", "元代", "明代", "清代", "近代", "現代"];
function cf(t) {
  let e = Pe.indexOf(t);
  return e === -1 ? Pe.length : e;
}
function Ts(t) {
  return t.replace(/[\u0000-\u001f\u007f'"`\\;<>]/g, "").replace(/--|\/\*|\*\//g, "");
}
function dy(t) {
  return Ts(t).replace(/\s/g, "");
}
function qa(t) {
  return t === "male" ? "男詩人" : t === "female" ? "女詩人" : "性別不詳";
}
var Os = ["五言絕句", "七言絕句", "六言絕句", "五言律詩", "七言律詩", "五言排律", "七言排律", "四言古詩", "五言古詩", "六言古詩", "七言古詩", "雜言古詩", "樂府", "歌行", "楚辭", "小令", "中調", "長調", "現代詩"],
  o8 = ["一剪梅", "一叢花", "一萼紅", "三姝媚", "三臺", "二郎神", "人南渡", "八六子", "八歸", "八聲甘州", "六丑", "六么令", "六州歌頭", "劍器近", "千秋歲", "千秋歲引", "南浦", "南鄉子", "卜算子", "唐多令", "喜遷鶯", "夜半樂", "夜合花", "夜游宮", "夜飛鵲", "大有", "大酺", "天仙子", "天門謠", "天香", "女冠子", "好事近", "如夢令", "安公子", "定風波", "宴山亭", "宴清都", "寶鼎現", "尉遲杯", "小重山", "少年游", "帝臺春", "御街行", "念奴嬌", "思遠人", "惜分飛", "惜黃花慢", "慶宮春", "憶少年", "憶王孫", "憶秦娥", "憶江南", "望江南", "相見歡", "烏夜啼", "長相思", "漁歌子", "應天長", "戚氏", "拜星月慢", "揚州慢", "摸魚兒", "暗香", "曲游春", "曲玉管", "月下笛", "望海潮", "望湘人", "木蘭花", "木蘭花慢", "玉樓春", "杏花天", "東風第一枝", "柳梢青", "桂枝香", "武陵春", "水調歌頭", "水龍吟", "永遇樂", "江城子", "江神子慢", "法曲獻仙音", "洞仙歌", "浣溪沙", "浪淘沙", "浪淘沙慢", "淡黃柳", "清平樂", "減字木蘭花", "渡江雲", "湘春夜月", "滿庭芳", "滿江紅", "漁家傲", "漢宮春", "澡蘭香", "燭影搖紅", "玉京秋", "玉蝴蝶", "琵琶仙", "瑞鶴仙", "瑞龍吟", "瑣寒窗", "瑤華", "生查子", "留春令", "疏影", "眉嫵", "眼兒媚", "石州慢", "破陣子", "祝英臺近", "秋霽", "竹馬子", "紫萸香慢", "綠頭鴨", "綺寮怨", "綺羅香", "翠樓吟", "聲聲慢", "臨江仙", "花犯", "菩薩蠻", "薄倖", "蘇幕遮", "蘇武慢", "蘭陵王", "虞美人", "蝶戀花", "西江月", "西河", "解語花", "解連環", "訴衷情", "謝池春", "賀新郎", "踏莎行", "迷神引", "過秦樓", "醉垂鞭", "醉花陰", "醜奴兒", "采桑子", "采蓮令", "金明池", "釵頭鳳", "長亭怨慢", "關河令", "阮郎歸", "雙雙燕", "雨霖鈴", "霓裳中序第一", "霜天曉角", "霜葉飛", "青玉案", "青門引", "青門飲", "風入松", "風流子", "驀山溪", "高陽臺", "鳳凰臺上憶吹簫", "鳳簫吟", "鵲橋仙", "鶯啼序", "鷓鴣天", "點絳唇", "齊天樂", "沁園春", "行香子", "朝中措", "畫堂春", "更漏子", "酒泉子", "離亭燕", "燕歸梁", "玲瓏四犯", "醉落魄", "訴衷情近", "感皇恩", "鳳凰閣", "巫山一段雲", "調笑令", "搗練子", "定西番", "河傳", "歸國遙"];
function uf(t) {
  let e = t.replace(/（.*）$/, ""),
    a = e === "詞" ? "小令" : e,
    n = Os.indexOf(a);
  return n === -1 ? Os.length : n;
}
var df = ["小令", "中調", "長調"];
function fy(t) {
  let e = hy(ct(t));
  if (e === 0) return "";
  if (e <= 58) return "小令";
  if (e <= 90) return "中調";
  return "長調";
}
function my(t, e) {
  let a = t.trim();
  if (a === "詞" || /^詞[（(].+[）)]$/.test(a)) return fy(e) || a;
  return a;
}
function py(t) {
  return df.includes(t.trim()) ? `${t} 詞` : t;
}
function ct(t) {
  return t.replace(/\[([^\]|]+)\|[^\]]*\]/g, "$1");
}
function hy(t) {
  let e = 0;
  for (let a of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) e += 1;
  return e;
}
function gy(t, e) {
  let a = ct(t).trim();
  if ([...o8].sort((f, h) => h.length - f.length).find(f => a === f || a.startsWith(`${f}・`) || a.startsWith(`${f}·`) || a.startsWith(`${f}（`) || a.startsWith(`${f}(`))) return fy(e);
  let l = ct(e).split(/[\n，。；！？、,.!?;：:]/).map(f => hy(f)).filter(f => f > 0);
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
function wn(t, e, a, n) {
  let i = t ?? Number.MAX_SAFE_INTEGER,
    l = a ?? Number.MAX_SAFE_INTEGER;
  if (i !== l) return i - l;
  return e.localeCompare(n, "zh-Hant");
}
var c8 = {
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
function uy(t) {
  let e = "";
  for (let a of ct(t).normalize("NFKC").toLowerCase()) e += c8[a] ?? a;
  return e.replace(/[\s・、。．.,!！?？:：;；「」『』（）()[\]〈〉《》\-_=~〜'"“”‘’/\\|]/g, "");
}
function vy(t, e) {
  let a = uy(t),
    n = uy(e);
  if (!n) return !0;
  if (a.includes(n)) return !0;
  let i = 0;
  for (let l of a) {
    if (l === n[i]) i += 1;
    if (i >= n.length) return !0;
  }
  return !1;
}
function u8(t) {
  let e = t.codePointAt(0);
  if (e === void 0 || e < 13312 || e > 40959) return null;
  let a = "566332633344555566666677788899999;;;<@C4886678=A555555556666666667777777788888888888888999999999999:;:::::::::;;;;;<<<<<<<<=======>>>>>>>>>>>>>>>????????@@@@AABBCCCDDDEEGJ68:;B556777779D8;;<=F449<?46678888899:::;<<=>;6555667788888899999:::::;;;;;;<<<<<==>>>>>>>>>>>>?@@@AABCD5666778889:::;<>AAAAB;<=48;E77;===>J7<466=82378666777889:::<=>>?AH4:;;?446789<>>55566677777777777777888888888999999999999999::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>>??????????@@@@@@@@@@AAAABBBBBBBCCCDDEEEFGGIJ556889:>D5777777777788888999999999::::::::;;;;;;;<<<<<<<<<<<=======>>>>>>>?????????@@@@@@@AAAABBBCCDHI<?99958<>>B56667788888899;;;<=@5666666777777788888888888888888899999999999:::::::::::::::::::7::::;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>??????@@@@@AABBCCCCDDDEFJJ67789::<=?@I45566777789999::::;;;;;;;<<=====>>>>???BEJ578:<:<>?678899:;;;;<<==566788899999:;;<<>>>??C4755556666666677777777788888888888999::::::::::::::::;;;;;;;;;;;;;;;<<<<<<<<<<=========>>>>>>>>>>>>????????????@@@@@@@AAAAABBBCCCCDEEFL64::<?58;556667777778887999999::;;;;;;<<<<<<<<=====>>>>??@@@AADDFF<<>@66677888888889999999:::::;;;;;<<<<=>>>>???@@@@CD68>?@79=46666778888999999::;;;<<<===>??E8@67888;<<>?@56778899999999::;;;;;;<<<<<=>>>??@@ACD4667667887787777778998888888898999999::99:99999:::99;:;:;::;::::9;::;;;<;;;;;;<;;<;;<;<<;;;<<;;;<<<<<<<<<==<=<=<<<===>==>===>>>>=>>>>?>??>?>>>>???@???????@??@A@BBABBBABBDDCCCDDDFFK578889:::;<=>??A7889955566677777777788888898888888899999999999::999::;:::::;;;;;;;;;;;;;;<;<<<==<<<<<<<<<<<====================>>>>>>>>>>>>>>??>>>>>>???????????????@A@@@@@@AAAAAABBBBBBBBBBBBCCDDDEEEEGGGII8::;<77889999:::;;;;;<<<<<<<<<<<<=====>>>>???@@@@BBDE7:=6589:;<?AG99::<>?68:9:9:;;;<??667777778889999999999::::::::::;;;;;;<<<<<<<<<<<<============>>>>??????@@@@@@@@@AAABBBBBBCCDFFGI6@A8::;;<<=>???@A67777788888888889999999::::::::::::::::;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<=========================>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????@??@@@@@@@@@@@@@?@@@@@@@@@AAAAAAAAAAAAABBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEDFFGGGG778888999999:::::;;;;<<<<<:<======>>>??@@AAAACDFGI677999<<>B68888999:;;<<<<<<=====>>>>??@@@ADDG78::;<<<=>@@@AB96888889:;;;;;;;<<<<=====>>>>>>@@@@@BBCJ:8;?@455656767777777777788888888888999999999;9999::::::::::::::::;;;;;;;;<;;;;;;;;<;<;;;;;;;<<<<<<<<<<<<<<<<<<<<<<=======================>>>>>>>>>>>>>>??????????????@????@@@@@@@@@@@A@@@@@@AAAAAAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFEFFGGGHHJ667778888899999999::::::;;;;;;;;;<<<<<<<<<<<<=================>>>>>>>>>>>>????????@@@@@@@@@@@AAAAAABBCCDCDDDEFGGJ88;>9:;=89<88:::>ABE4:6778888899999::::;;;;;;;;<<<>====>>>?????@@@AAABBCEF877778888888888999999::::::::;;;;;;;;<<<<<<=======>>>>>>??????@@@AAABCCDDDDH6666777789888889:999999::::::::::;;;;;;;;<<<<<<=<<<<<==========>>>>??????????@@@@AA@@ABAAABCCCCDG99::;;<>>>??BJ78899:::::;;;;;;<<<<=======>>>>>>???@@@@AAAAAAABBCCFHI:=>?A<?@777999::;;<<====>???@ABBCDG=778888999999:::::::::::::;;;;;;;;;<<<<<<<<<<<<<<<========>>>>>>>>>>>>????????????@@@@@@@AABBBBBBCCCDEEEFGHHL79:;;=>>?@CEI899::;;<==>>??@BD899:::;;<==>@@ACEFM77888889999999999::::::::;;;;;;;;<<<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>>???????????@@@@@@@@@AAAAAAAAABBBBBBBDDDDEEFGGIN89;>AAADH:::;<=>678899999::::::::::;;;;;;;<<<<<<<=================>>>>>>>>>???????@@@@@@@A@AAAAAAAABBBBBBBCDDDEEEEFFHJ79999:::;;;<<<<========>>>>>??@@@@@ABBCDEM7788888899999999::::;;;;;;;;;;;;;;;;;<<<<<<<<<============>>>>>>>>>>>>???????????@@@@@@@AAABBBBBBBDDEEEEFFN789999:::;;;;;;;<<<<<====>>???@@@@@@AAAAAAABBCCDF68899::::;<<====@ABC9:::::::;;;;;;;;;<<<<<<<<<<<<<<============>>>>>>>>>>>>>????????????????????????????@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCBBBBBBBBBBBCCCCCCCCBCDEEEEEEEEFFFFGGGGHJKN9::;;;;<<<<<<======>>>>>>???????@@AAAAAAABBBBBBBCCCDDEFGGII89999::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<========>>>>>>>>>>>>??????????????????@@@@@@@AAAAAAAAAABBBBBBCCCCCCCDDDDDEEFFFFGHHHHIIK9;:;<<=>??@C9:;;;;;;<>>@G589999:::;<<===>>@@ABCEH:::;;;;<<<=>>>>>?@@ABBF::;;;;;;;<<<<====>>>>>@@BBBDE9<<<99:9;==>>>>>??AAABE7::;;<==>>>>>??@@@AAAABDF=66778:88888888888899999999:::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<===============>>>>>@>>>>>>>>>??????????@@@@@@@@@AAAABBBBCCCDDEEEEF;B9=:;>?@::;?>@E8999::;;;;<<<<<==>>>>>>>>???@@@AAAAAAABBBD9;@@BBF3666777778888888888889999999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<<<<<===>==========>>>>>>>>>>>>>>>>>>???????????????@???????????????@@@@@@@@@@@@@@@B@@@@@A@?@AAAAAAAAAAAABBBBBBBBBBBBCCDCCCCCDDDDDDDDDDDDDEEEEEFFFGGHHJIJKKKLLQ89::::;;<<=====?@ABBC7999:::;;;;;;;;;<<<<<<<<<=========>>>>>>>>>>>>??????????>?@@@@@@@@AAAAAAAAAAAAAAAABBBBBCCCCCCCCDDDDDDEEEFFFFFGGGIL9:;=>?:<@@D88999:::;;;;;;<<<<<<<====>>>>>>>>>>>>>>>>???????????@@@@@@AAAAAAAAAABBBBBBCCDDDDEFGGHHIK9:;<<::;;;<<<<==>>??@@@@AAABBCCCCCEJO;===>?????@@@@AABCCDDCI999::;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>????????????????@@@@@AAAAABBBBBBBBCCCCCCCDDDDDDDEEEEEEFFFG;8?AABG9:<<>?ABF8;<=>>>?@@@@@AAAEI:;;;=???@@BCCEFII;;;;<<>??@ABBCCCC;;<<<<<<<===>>>?????????@@@@@@AABCDFG=??@@:=>>E:::;;;;<<<<<<<<======>>>>>>>>??????@@@@AAAABBBBBBCDDDDEFFFGHI99::;;;;;;;;<<<<<<<<<<<<<<<======>>>>>>>>?>???????????????@@@@@@@@@@AAAAAAABBBBBCCCCCDDEEFGGHIL<<<<<====?@AACDG999:;;;;;;;;;<<<<=====>>>>????@@@@@AAAAAABBBBBBBCCCCDEEEFFHJKO:;9?D=>?DD77888899:::::::;;;<<<<<=>>>>????@@@@ABBCH5677788899=99999:::::>>;;;;;;<<<===A=>>>>>????@AGG99::;;;;;<<<=<<======>>????@@@@@@@@@AAAABCCCCCEEFFHHL;:;<<<<===>>>>>>>????????@@@@AAAAAABBBBBBBBBBBCCCCCCCCCCCCDDDDDDDDDEEEEEEEEEEFFFFFFFFGGGGGGHHHIM<<<===>?BDDDL;==>C;;<<<<===>>>>>>>????@@@@@@@@@AAAAAAACDEEEF>?A55677:7788899999:::::::;;;;;;;<<<======>>>>???@@?@AAACDE:;;<<<====>??@@@AABCDDDFIP;<<=>>>>>>>>???@@@@AAAAAAABBBBBBCCCCCDDFFFGGHIKTdF;;<?D===>>>@@ADEEFH<<<======>>>>>>?@@@@@@@@AAAAAAABBBBBBBCCCCCCDDDEEEEEEFFGGHIIJJK=>>>>@ABBBCCEFG=?ACCDEG<<<=>@@BCCF<<===>>>>>>>>>????@@@@@@@@AAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDEEEEEEFFFHHI;<====>>>>>>??@@@@@AAAAAABBBBBBBCCCDDEGHAB;<<<=====>>>>>>>>>>???????@@@@@@@AAAAABBBBBBBBCCCCCDDDEEEEEFFFFGGGGHJJKLE??BC>AAAK<==>>>>>>>>???????@@@@@@@@AAAAABBBBBBBBBCCCCCCCDDDDDDDEEEEEEEEFFFFFGGGHHHIJKLMR@AD;<>>?????@@@@@@AAAAAABBCCCCDEFGHI<=>CFI<<>>>>>>??@@AAAABBBBBBBCCCCDDDDEEFHHHHIIJMDE>>?@FI>??@@BBBBCCDFFFGHHR<=>>>????????@@@@@@@@@@@AAAAABBBBBBBBBBCCCCCCCCCCCCCCCCCCDDDDDDDDDDEEEEEEEEEFFFFFFFFFFFGGGGGGGHHHHHHIIIJKK\\?@@DDEEB=>>>>>>?????????????@@@@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBBCCCCCCCCCDDDDDDDDDDDEEEEEEFFFFFFFGGGGGGGGGHHHHHIIJKORS?AACDEH?BEGI>???@@@BCEFHH>>>??@@@@ABBBCCCCCEEEFFGHFI?DD@BCDEGH?@@DDDEEEFGI=>?A@AABBBBCCDDDEEEGHIIIJBCFH@HHBBBCE@ABCEFGGBBCDDEKNAABCCDDDEEFFGGHHHIIJJKLMMSF99CDEEEIK?56388<=<:000000000000000000000000000000000000000000000000000000000000000012222223333334344444555555555566666777881233344445789:1234455891112223333334455556666789:111223333444445666666666778888889999:;;;<===1234678233334444445666878892344666677788999999:<<==@E22333344444444444444444444555555555555555555555555556666666666665666666666666666666666666666666666666666666666666667777777777777776777777777777777877777777777777777777767677778888888888888888888888888888888888888888888888888888888888888888888889999999999989999999999999999999999999999999999999999899999999999::::::::::::::::::::::::::::::::::;::::::::::::::::::::::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;:;;;;;;;;;;;;;;:;;<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<;<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<;<<<========<================<==<===>===>=>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>??>?????????>????>?????????@@@@@@@@@??@@@@AAAA@AAAAAAA@ABBBABACCBDEEEEFEGH234445666666777777788878999::;;;<<=>@D234689244445666678889:9:;==@B24444445555657899::;24455667899:::::::;>?2555566666777777788888999:::::::::::;;;<<<<<=>????@@A2333455566667888;<<>>2455555689<2223344445555566666666666666787777777777777777888888888888888888888999899999999999::::::::::::::::::::::;<;;;;:;;;<;<<;=========>>>>>????????????@@@@ACEEGG2344556566666677777777778788888888888999999899999::::::;;;;;;;;;<<<<<=====>===>>>>>???>?@AAACD234444444455555678889:;;<;;?245;;2555566667778999::;;;=>>>?@ACD244789;;;233344445565466488888899;<E244555577888;233455566777788988999;:==24444555666677778888999999::::;;;;<<<<<;=<>>>=>??@CN2444555667888;;<>?2344444555678888899999::=@B3555555555555555555555555555666666666666666666666666677777777777777777777777777777777677777777777777777777777777777777777788888888888888888889898888888888888888888888888888888878888888888799999999999999999999999999999999999999999999999899999999999999999::::::::::9:::::::::::::::::::::::::::::::::9::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<;;<<<<<<<<================<==<===<<======<<====================<=====>>=>>>>>>>><>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>=?????@????@????????????????????>???????>????????????@@?@?@@@@?@@@@@@@@@@@@???@@@@@@AAAAAA@@A@AAAAAAAAAAAAABBBBBBBBBABBBBBBBCCCCCCCCCACCDDDDDDDDDDEDDDDEEEEEFEFEFFFFHFGGHGHIIL355555666666677777777777777777788888888899::::::;;;;;<<<<<=====>>>>?@@FJ3445555556666666666666666666777677777777777777777777777777777777778888888888888888888888888888888888888888889999999999999999999999999999999999999999999:::9:::::::::::9::::::::99::::::::::::;;;;;;;;;;;;;9;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<;<<<<<<<=<<<<<<<<<<<===========<==========<<=====<======<====>=>>>>>>>=>>>>?>>>>>>>>>>>>>=>>>>>>>>>>>>>>??>????????????>>??????>??=>??@@@@@@@@@@@@@@@@@@AAAAA@AAAAABACCCBCCCCCDDDDFGHI34567777899:;;<<<=>=?>@345678993789::>BCCE355566688:;;<>>>>?334444455555556666666677777788878889888999999899::::;;;;;<<<<<<===>>?>?@@BFG3555666666666666666666777777777777777777777777777777777778888888888888888888888788888877888888878897899999999999999999999:9999999999999999999999999999::::9:::::::::9::::9::::::::::::::9;:::9::::;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;;9;;;;;;;;;<;;;;;;;;;;;;;;:;;;;<<<<<;<<<<<<<<<<<<<<<;<;<=<<<<<;<<<<<<<<<<<<<<<<;<<<<<<<<======<========<==<==<=========;=====>>>>>>>>>>=>>>>>>>>>>>=>>>=>>>>???>?>???????????=??????????@@@@@@@@?@@@@@?@@@@AAAAA@@AAAAAAAAA@@AAABCABBCCCDDDDDDDEEDFFFFHG333345666677777888888888999:::;;;<;<=>=>@@AACDDF355556666677777777788888888888888899999:99999::::::::::::::::;:;;;;;;;;;;;<<<<<<<<<<<<=========>>>>>>>>>>???????@AACCCDE35666777899::::;;;<<<>?344555566688999<==>34467678777899<<=<=?AA344556777777888888899999::::::::::;;;;<<<<>>????ABBCEH34634555556666666666667777777667777777777777777888788888888888888888888888888888888888889999999999999999999999999999999999:::9::::::::::::9:::::::::::::;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<=============<===<===<===>>?>>>>>>>>>>>=>>>>>>>>>?>>????????????>???????@@@@@@@@@?@?@@@@@AAAAA@AAABABCCCCDDDDECDFDEFFFFFGFGHG3236676;;?355566799:<>3334789:998:<344455556667777777788888888888899999999999::::::::::;;;;;;;;;;;<;<<<<<<<<<<<=======>>>>=>>>=>>???????>??@@@?@AAAB@CD3566688=3459<3555566677777777777777888888988889999999:::::::::9;;;;;;;;;;;;<<;<<<<<=<===<===>><>=>>=>>>>??>????????@@@@@@BCCDDDEFI368777998:34456777899:>345666<=3444556666777778888888889:999::::;;;;;;<<<<<=====>>>@?>@@AAFG3356889;<==@@BBCI377799::;;;;<=>>?F366677777888888888999999999::::::9:;;;;<;;;;;;<;;;<<<<<<<=====>?>>?>????@@AACDDE435456556777677766667766678878786787778777777777778777777787878877777888888988898888898888988988999889888888889888889998998889:999999999:999::9999::99::99:99999:9:9:9:999:9:999:::::9999999;::::::;::;;:::::;:::::::;:::::::;;:;;;::;:;;;:::;;<<;;<;;<;;;;;;;<;;<;;;;<;;<;<;;<<;;;<;;;;;;;;;<<<<;<;;;<<<;;;;<<<=<<<=<=<<<<<<<==<<<=<=<<<<=<=<<<<<<<=<===<<<=<<<<<;<<>===>=====<>====>=<>===>=>>==<=>===><===>=>>=>>?>?>>??>>=>>>?=??<=>?>??>?>>>>>?>??>>?>??>>????>?>?@?@??>?@????@@?@??>@??@????@???@????????@?@A@@@@@@@?@@@@?A@@@A@A?A@@@?@A@@@BBAB@AA@A@BAAABAAAAAABBBABCBACBBBCCDDDCEDEFGGFGGIIL45556666777788889:;;;;<<=======>>>>>>???@@ABAF44457778888999::::;<<43345555555566666666666666666666667777677777777777778777777777777777777777777777777777777778888888888888888887888888888888888888888898878888888889887888888888899999999::99999999999:99999999:9999999:99999999:::999999999999::9:::::::;::::9::99:::::::::::::::::::::::9:::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;<;;;;;;;;;;;;;;<;;;;;;;;;;;;<<;;;;;;;;;;;;<;<<<<<=<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<=<<<=<<<<<=<<<;;<<<<<<<<<<<<<<<===========<=<<=======<========<=====>=<==<===>======>=<=>============>>>>>><=>>>>>=>=>>>>><>>>>>>??>>>>>??>>>>>>>>>>>>>?>?>>?>??>?@????????????>>??????????????>????????>?>????=?????@@>@@@@@@@>@@@A@@@@?@??@@??@A@@?@@@AAAAAABABAABAA@AAAAA@ABBBBBBBBBBACABABBBCCCCCCCCCCCCDDDDDDDCEEEFFFEFGFGFFGGGGHHI469<@446677777889999999:::::::;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<======>>>@?>?????@@@@AAAACDD478::<;;;<<=@BEH47::;;<<=>>?A45888899;;<<=<>?@AABI48889999::::::;;;:;;;;;<<==<=>>@@ABCCBC449;<4556666666677777777788888888888878888888888888888888858999999999999999999999999999999999999:::::::::::::::::::::::;;;;;;;;;:;;;;;;;;<<<<<<<<<<<<<<<=<<<<<<<<<<<==========<<==========>=>>>>>>>>>>>>>????????>??????@@@@?@@@@@??>>@@@@@@@@A?AAAA@AAABBABBCBCBCCDDDDDDEGGGHGI45667789:;::;;<<<<<=>>@E4688889999::::;:;;;;<<<<<=>@@@AD44555555566666666666666666667777777777777777777777777777777777777788888888888888888888888788888888888888888888888888888888888888888888999999999999999:99999999999899999999999999999989999:999999999999999999:99998999999999999999999999999:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::9::9:::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;:;;;;:;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<:<<=<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<;<<<<<<<<<<<<<<<<<<<=<======================<=<============;<===<===========<======<=<====<=======================>>>>>>><>>>==>>>>>>>>>>>>>>>>>>>>>>>>>=>=>>>>>>>>=>>>>>>>=>>>>>=>=>=>>>>>>>>>>>>>>>>>??>???>???????>??????????????????>>?>>???>????????????????????????>>??@?????????@@@@@@@@>@@@@@@@@@?@@@@@@@@@@@@@@@@@@?@@A@@@@@@??@@?@@@@@@@@@@@@@@@@@@@@@@@@AAAAA@AAA@AAAAAA@AAAAAAA@AA@A?A@AA@AAA@AA@@AABABBBBBBBABBBBBBBBBBBBBBBBBABBBBCCCBCCCBCBCCBCBBACCCCCBCACCCCDDDCDBDDDDCDDCDFDDEEEDEDEEDEEEFFFFEFEEFGGGGHHGIHIIIIJILL46687888999;::::::;;:;;;;<<<<<<<====<====>>>>>???????@@A@@@AAABACF4567888898::<<>===>??@B456788888999999:::9;;;;;;;;<<<<<<<<=>>=>>?????@@@@@AAABCCE4899:;;:;<<<====>>??@@BG44567789>46999:A4778899:::::::::;;;;<<<<<<<<======<>??>?@@@@@AAAACFJ45568456667788899999:::::::;;<<<<<==>43555555665555755565556666666666667666666676666667777777877777677776777777778777777777877777777877797777787777777777777888898888888888888888888888888988888878888888889788888888788888888888:8789998888888899999999999999:99999999:99999:999999999999999999:79999999999999999:9998:999999999999999::::::::::::::::::::::::::::::::::::::::::::::::::::::::99::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;<:<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<;<<=<<<<;<<<<<<;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<=============<===<=<===========<=====<===========<==<=========<==>======?========<==>==========>=>>>>>>>>=>>>>>>>>>?>>>>>>>>>>>>>>>?>?=>>>>>>>>>>>>=>>=>>?>=>>>>=>>>>>>>>>=>>>>>?>?>?>=>>>>>>>>>>>???>???????@???@???>??????>?????????>>???????????A??@?????>???????????=????>???@@@@@@@@@@@A@?@@@@@@@?@@@@@@@?@@?@@@@@>@?@?@@@A??@?@@@AA@@AAA@AAAAAAAAAAAA@AAAA@AAAAACAAAB@ABABBBABABB@BBABBBBBBABBBBBBCCCCCCCCCACCABCCCBCCCDCCCCCDDDCDDDDDDDDDDDDDDDEEEDEEEEEEEJEEFFGFEFFFGGGGHHHHGIIJKJKKOP44566666677777777777778888888888888888888888888888889999999999999899999999999999999999999::::::::::8::::::::::::::::::::::::::::::::;;;;;;::;;;;:;;;;;;;;;;;;;;;;;;;;;;:;;;;;;<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<===============<<===>====<>=====<===============<=======>=>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>???????>??>??????>?????????@@@@@@?A@?@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAA@AA@AA@AAAAAAAAAA@AABBBBBBBBBBCBBCCBCCCDBCCDDCDDDCDBDEEEFEFEFFGHHIILNQ4488999:<>?A468:=49;>489:=>?A4899<<<=====>>???C4<446667777788888888999999999:::::;;;;;<;<<<<<<<<<<=<====>>>>>>????@@@@ABCCCCCDDEIK43555666667667777777877777777898888888888888888888899999999999999999999::::::::::::9::::;;<;;;;<<;;;:;<;;;;;;;;;;;;;;;<<<<<;<<<<<<=<<<<<<<<=<<====<=<==>>==<===?>>?=>>?=>>???>>??????>?@?@?@@@@@@@AAAAAA@BBACCCDDDDFFFFG59:;;5545566667777777777888888888888888888888899999999:9:999989999999999999999:::::::::::::::::::::::::::::::::;;;;<;:;;;:;;;;;;;;;;;;:;;;;;;;;;<<<<<<<<<<=<<<<<:<<=<<<<<<<<<<<<<<<;<<<<<<==========================<==<====>>>>>=>>>?>>?>><=>>=>=>>>>?????@???>????>>???>?@A@@>@@?A@@@A?@@@@?@@@@ABAAAAA@AAAA@AAABCBBDBBCBBBAACCCCCCCCBDBDDDDDEEFEFEFGH58::;=@CFH5777888898898999::;;;;;<<<<<=====>>>???@?@@@@AAACD589;;==59:;;<<<>5567799<555555677778788888888899999999999999:::::::::::::;;;;;;;;;<<<<<<;<<<<======>>>??@@@AABCCDDF58:<<>>577777888888888899999999999999:::::;::::9:::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<==================<========>>>>>>>>===>>=>>>>>?????>???>?>?>?>??@@@@@@@@@@@@@@@@?@@@@AA@AAAAAA?AAAABBBBBBBBBABBBBBBCCCCCBDDEEEEEFFEGGHHJLN58999<<566777789999;:::9;;;;<<<<<===?????@@@A?AABBBCDDEF58::;<<=>>>>?@ABD5778999999:::::::::;;;;;;;<<<<===>>>>?@@@AAABBD57888888999999999999999999999999:::::::::::::::::::::::;;:9::::;;;;;;;;;;;;;;;;;;:<;<<<<<<<<<<<<<<<<============================>>=>>>>>>=>=>>>>>>>>>>=>>>?????>??????@@@@@?@@@?@@@@@@A@AAAAAAAAAA@?AAAAAAABBBBBBBBBBCCCBBCCCCCDCDEEDEFHHHIHJ59:<<=I5788999:;;<<=AABD577788888888888999999999999998999999999999:::::::::;::::::9::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<;<<<<<<<<<<<<<;<<<<<<<<<<========;============================>>>>>=>=>>>>>>>>>>>=>>>>>>>>>??????>>????>?>??>???????>??@???@@@?@@@@@@?@@@@@@@@@@AAA@AAAAAAA@AAAAAAAAAAABAABBBBABBBBBBBBBCCCBCBCBCBBCCCDCDDDCDDEEEEEEEEFFFHH5566877677888898888989999999:9:9999:::9;9::;;:;::::;::;;;;;;;;;<<<<<<===<<=<<<=====<=>==========>>?>>>>>>>??A@@?@@A@BABBBEEFGG499;;=57777788888889999999999999::::::::::::::::::::99:::;;;;;;;;;;;;;;<<<<<<<;<<<<<<<<=======================>>>>>>>>>>>>>>?>???????????>??@@@@@A>@@@@@@@@@@AAAAAAAAAAABBBBCBCCCCCBCDDDFFHH5677888899999999::9::::::::;;;;;;;<<<<;<<<==========>=>>>>???????@@@@@@@@@A@AAAABBBDEEF5778899999999:::::::;;;<<<<<<===;>>>>>@AAABDDF68899999999::::9::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=======<======<======<=>===========>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????>???????=????????@??????????@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@A@@AA@A@AAABAAAAAAAAAAA@AAAAAAA@AAAAAAABBBBBBBBBBBBBBABBBCCBBBBBBCCCBCCCCACCCCCCCDDCCDCDDDDDDDEEEEEDEFFFFFFFGFFFGGGGGFGHHIHIIJJNP6888999999999999:::::::::::::::;;:;;;;;;;;;<<<<<;<<<<<<<<<<========>>>>>>>>>>=>?????????????@@@@@?@@@@@@AAAAAAA@BBBBBBCCCCCDDDFDJFFIJ667788889999999999::::::::::::::::9:::::::::::::;;<<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=====<<==<============<=======<=====>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>????????????>???????????????????????>@????????????@@@??@?@@@?@@@@@@?@@@@@@@@@@@@@@@A@@A@AAAAAAAAAA@A@AAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBCBBABBBBCCCCCCCCBCCCCCCBCCDDDCDDDDDCEEEEEDEEEEEEFFGGGGHIIIIKKM35666666666667777777777777777777888888888888888888999999999999999:::::::::;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<;<<<<<<<<<<<============>>>>>>>????@@@@@C689::::;<<<>>@AAABBBCCDEFFG6548788989::::::::;<<<========>>>>>>????@@@?AAABABBCCCFHH687999:9:::;:9::;;;;:;<<<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<<<<<==>>>>>>>?????????@@@@AA@AABBBBBACCDD646:9:9;9:<699999689:::::;;;;;:<==>>>??@@@AABBCEFF67899:::::::::::;;;;;;;;;;;<<<<<<<====>>>>>>><>>>????????@?@AA@AAABBBCDDDDFF64::8=<=>>656666877777777777777777888888888888888888888888888888888999999999999989999<99999999999999999999999;:::::::::::::::::<::::::::::9::::::::::<;;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<><<<<<<<<<<======<===============<==<===========>>>>=>>=>>>>>>>>@>????>??@??>????????A@@@@@@@@@@@@@@@?@?A@AA?AAAAAAAAAA@@AACABBBBBABCCDBCDDDDEFEIIG688<>AA67::<<<?@69<<<<<>@6899::;<<=>>@@A=6888:;<>>>??@BC6<=>689999:::::::::::::;;;;;;;;;;<<<<=======<==>>>>???????@?@?@AAAABBBCCCCBDCCDEFGH678A6:;<CH6455556665666666777766666676966678777677877878776778888778787787778:78787777777777787778888998898888989987878998888888888988888889888888889998889888898888<898:999899:9:999:99999999999999:999::9:9<9979:9999:999:99999999:9:9:99999999:999:9:::99999999:::;::::::::;::9::::::::::;:::;::;9:::::;:99::::::::;::;:::;:=:::::::::::;;=:;<;<;;:;;<;;;<;;;;;<;;;;;;;;;;;<;;;;;;;;;:;;<;;;;;<;<<;<;;;;;;;;;;;;;;<;;;;;;;;<;<;;<;;;;;;;;;;;;;;;;;;;=<<;<<<=<=<<=<<<;<<;<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<=<<<=<<<<<===<<<<<<<<=<<<<<<<<<<<<<=<<<<<<;=<<<<<<<?<<<<<<===>>===>==>=>===<===>====<======>=========>=<>===<===<;==>=>==>=========<==>@=============?>=>><>>>>>>>??>>=>>=>>?>>><>>>>>>>>>?>>>>>>>>>>=>>>>?>>>?>>>>>>?=>=>=>>?>>>>>?>>>?????@?????@@????>??????>@??????????@??????????@?>??????@@?@?@@@@@@?@@A@@@@@@@>@@@@@@@@@>@?@@A@@@@@?@@@@A@@@@@@@@BBAA@AAAAAABAA@AAAAAAAAA@AAABABBBAAAAEBBABBBBBBBBBABBBCBBBBBBABCBBABBBBCBBCCCCCCCCCCCCCDCCCCCDCCCCCCCCCEDDDDDDDDCDDCCDDDCDDDDEDDDDFEDEEDEFFEFFFFFFHHGJGHGHHJMK6889::::;;;;;;<=<==>=?@@@@AABJ6788888899999999999999999:::::::::::::::::::::::::::::::::::::::;:;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================<<<====>>>>>>>>>>>=>>>>>>>>>>>>>>>>>?>>>=>>>>>>>>>>>>=>>>>>?=???????>?????????????????>???>????????????>?????????>@@@?@@@@?@@@@@@@@@@?@@@@@@?@@@@@@@@@@@@AAA@A@AAAA@A@AAAAAAAAAAAAAAAA@AAAAAAAAAA@ABCBBBBBBBAABBBBBBABBBBBBBBBBCBBBBBCCCCCCBBCCCABCBCBBCCCCCCACDDDCDDCDDDDDEECEEEEDEFFFFEFEFFGGGGGGFHHHGHHIJKKK699::;<<<<DH699::;;;;<<<==????@@@@H66888888889:9:899999:99:999:99:9:9:99;::;;:::::::::::::::::;:;:::;::::::;;;::;;<;;;;;;;;;;;;;;<<;;<;<;;=<<<<=<<<<=<<<=<====<==<<<<<>====>=======>>>===>=>=>===<===>>?>>>>>>>>>>?>>>>>>>=>?>>??>?????@>@>??@@?@@????@@@@AAAA@@@A@@A?AAAAAAAAAA@A@A@AABBBABBBCBBBBCCCCCDDCDDDDEEEFFFGFFHHGHGI6669:<<=BCCGI79::;;;;;;<;<<<<==>>>>>????@@@@@AAAAABBBBCCCBCDDDEEFFI467888999:;<<=>??799;;;;:<<=<<=========>>>>?????@AABBCDDCEFEFGI779999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;<<<<<<<<<<==<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<==========================================>>>>>>>>>==>>>>>>>>>>=>>>>>>>>>>>>>>??????????????????????????????=??????????????@@@@@@@?@@@@@?@@@@@@@@@@@@@@@@@@@@?@@@@@AAAAA@@AAA@@AAAA@AAAAAAAAAAAAAABBBBABABBBBBBABBBBBBAABBBBCBCBACBCECBCCCCCDCCCCCCCCCCCCCCCDDDDDCDDDCDDDCDDDDDDDDEDEEEEEEEEDFFFEEFFFFGGFGGGGGGGHHHGHHIIHJIKJKM244444555555555555666666666666666777777777777777777888888888888888888888889999999999999::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;<<<<<<<<<=====>>>>>>???C7:;;;=>?AAABBFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>?@@@AA@AABBCC7:::;;<<<<<<=======>>>??@@@?AAABABCHK7999::::;;;;;;;;;;<<<=<<<;<<<<<<<<<<<=============>>>>>>>>>>?????????????????????@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDCDEEEEEFFFFGGHH4666778888888888888999999999999:::::::::::;;;;<<<<<<<<<<<==>>>>?@@@@AAE7;;;===>@?@A769999:::;;;;;;;;<<<<<<<<<<<=========>>>>>>??????????@@@ABBCCCDEEGJ79::::;;;;;;:;;;;;<<<<<<<<<<<=<<<<<<<<<<<<<<======================<======>>>>>>>>>>>>>>>>>>>??????????????????????????????=??@@@@@@@?@@??@@@@@@@?@@@AA@AAAAAAAAAABABBBBBBBBBBBBBBBABBCBCCCCCCCCCCCCCCCCCCCCCCBDCDDDDBDCEEEEEEFEFFFFFFGGFGGHHHGIIIHIJJLKJ7:;;;<===>>???????@@BBBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@AAAAAAAAABBBBBABCCCCCCCCCDDDDDEEDEEFFFGGJ4567778888899999999999::::::::;;;<<<<<<<<======>>>?@@7<<===>>>?@@@@@@ABCDE7:=?C74456555576676667677677778878777777887777878888898888988988988899::99999:99:::::::9::9:::::;::::::::;;::::;;:;;::::;;;;;;<;;;<;;<;;<<;;=;=<===<=<<=<<<=<<=<<<<===<<==<=>==>===>==>>=?>?>>>>>>?=????????@@@@@?@A@@?AAABBBCEFF7455:555555556666776676667;67777777777677778888898888888888=89889=88899899999:99999:999:::::;:::8::::?::;@;;<;;:;;;;;;;;=;;<<<<<<<<<=<<==<===========>?B>>>>?>>>>>??????@@AAAAABCBCCDDEE799:::::::;;;;;;;;;;;;<<<<<<<<===========>>>>>>>>>>>>>>?????????????@@?@@@@@@@@A@@@@@AAAAAAABBBABBBBCCCCCDDDDDDDEEEGHHHHJHJJJ78;<<D79;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<>=================================================================<=====>>>>>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????>?????????>>??????????????????????>?????>????>????????@@@@@@@@@@@@@@@@@@@@@@@@@@@??@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@?@@@@?@@@@@@@@@@@@A@AA@AAAAAAAAAAAAAAAAAAAAAAA@AAAAA@AAAAAAAAAAA@AAAA@AAAAAA@AAAAAAABBBBBBBBBBBBBBBBBABBABBBABBBBBBBBABBBB@BBBBBBBBBAABBBABCCCCCBCCBCBCBCBCCCCCCCCCCCCCCCCCBCCCCCCCCCCCCCCCCCCDEBDDDDDDDEDDDDDDCCCDDDCDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEDEDECEEEEEEEDECEEDDEEEEFFFFFFFEEFFFFFFFFEFGFGGGGFGEGGGGGGGGGFHHHHHIHIIIIIJIIJJJJKKKKLLLLML5667777788888888888999999999999999999999999:::::::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================>=>>>>>>>>>>>>>>>>>>????????????????@@@@@@@@@@@AAAAAAAAAAABBBBBBCDDFF87:;<?CE4899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??>>?>????@@@@@@@@@@@A@@AAAAAAAAAA@AABBBBBBBBBCCCCCCDDDEEEDEF345666667777777788999999999::::;;;;;;;;;;<<<<<====>@83555555566666666666667676677777778877778777878989889888889999:9999:9999:99999::::::;:::::;::::;:<;;;;<;;;<;;;<<;;;;;<<<<<<;<<=>==<===>>?>?>>>@>@@@@@@@ABC8@A8:::::;;<<<<<<<<===>===>>>?@@ABABBBBBBBBCBCEHHL8;;;<;<<<<<<===========>>>????>????@@@@@@@@@@@@@A@AAAAAAAABBBBCBCBCCCCDDDDECDDEEEEEEFFFEEGHHHHGHHIJKKKKMW88<<==>>>?@@B8<?C98>?@EG9;<<<<<<<======<=>>>>>>>>>>>>>????????????@@@@?@@AAAAAAAABBBBBBBBBBABBBBCCBCCCCCCDDEECEFFFEFGHHGIM9<>>???@AAABBBBBCCCBCCCEFGH479<==>9<?@AC9==>>@BACCDDDF9;;;<<<<===========>>>>>>>?????????@@???????@@@@@?@@@@@@@@@@@BBAAAAAAAAAAABBBBBBBBBBBCCCCCCCBCDDDDDEEEEEFFFGFGGHIIKJ6889999:::::::::;;;;<<<<<<<=======>??????@@@@BBCDEG9<<==>>>>>??@@AABBBCBCBCCDDDDEEEEEEFJK47999<==>>?@@9EK399;:::;;<<<<<=<==<=<=====>=?======>>>>>>>?>??>?>>@?????????@@@?@@@@@@@A@@@@AAAABAAAAA@AAAABBBBABABBABCCBCBCDDDDDDDDDDFFEDEDEEGHIIKKN35566777777788888899999999::::::;;;;<<<<<=====>>??I9;A9=>>>@@@AAABBCBDEGK:<<=======>>>>=>>>>>>>>>>>>>???????>?????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCBCCCCCCCCCBCCCDDCDDDDCDDDDCDEEEEEEEDDEEEEDEFEDFGFFFFFFFFFGGGGGGGHHHJJJJKJKKLKMN356667777888888888888999999999::::::;;;;;;;<<<<<====>>>?ACDD:;<<<<<===>>?>>>?????@@?AABBBBCCCCBCCDDDEFEEFGGI:;>?BFG:<==>>>>>>>>??@???????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDDDDEEEFFFFFGGGHHIK:>?@BDEIHK:KM:@ABBCDEEF:<====>>?>>?@@AAAAABCCDCDEDGGG;====>>>>??>????????????????????@@@@@@@@@@@@A@@@@@@@@@@@@@?@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBABBBBBBBBABBBBBCCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDDBDDDDDDDDDDDDDDDDCDDDDDDDDDDCDDEEEEDEEEEEDEEEEEEEEEDEEFFFFEFFFFFFFFDEFEFFFFFFGFFGGGHFGGGGGGGGGGFGHHHHHHHHHHIHGHIIHHHIJJIJIKKLNQ8:;<<<<<=============>>>>>>>>>>>>>>>?????????????@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCCCCCCCCCDDDDEEEEF;<=====9====>>>>>>???????????????????@????@@@@@?@@@@@@@A@@@@@@@@@@@@@@@@AAAA@AAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBB@BBBBBBBBBBCBBBBCACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDCDDDDDDDDDDCDDDDEEEEEEEEEEEEEEEDEEEDDEEEEEEEEEEEEEEEFFFFEFFFFFFFFEFFFGGGGGGGEFGHFGGGGGGGGFGGGHHGGHHHHHHHHHHHHHHIHIIHIIHJJKKKLLLLMNN57788899999:::::::::::::;;;;;;;;;<<<<<<<<<============>>>>>>>>????????@@@@AAAABBBBBBFF;?@CDDEHH@;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILNQ;7>????@@@AABBCCDEM;?@;>>?ACDG<;??@@@AAH<?AF<;?@@@@@?AAAAABBBCCDDDDDDDEEEEEFFGGGIJKL<@AC=8ABBBCCEGGHIJ<=D=>>>?==BBCFEEEFIHI=8AAABBBBBBBBCCDDEFFFFGGGGL>@@AABCFGGHHIKT>ABCEG6??@ABCCCDDDEDDDDDADEEEEEEFFFGGGGGHHHHHHIHIILLS8:;<====>>??AA@BCCDEFFFPQ`5;;@FL7AEFIJJ?@:A9<@EK=45B@2444568CA?=;E=B<:A8877;A<9;<E79<?<79<=@HFKD<EQ>?BFGIKMA@::=@?8>F=??ACC<BB=<>".charCodeAt(e - 13312) - 48;
  return a > 0 ? a : null;
}
function ri(t) {
  let e = t.replace(/\[[^\]|]*\|[^\]]*\]/g, a => a.slice(1, a.indexOf("|")));
  for (let a of e) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) return {
    char: a,
    strokes: u8(a)
  };
  return {
    char: "",
    strokes: null
  };
}
var yy = [{
    id: "guzheng",
    label: "古箏清音",
    desc: "《江樓晚照》· 程式合成古箏，五聲音階"
  }, {
    id: "bowl",
    label: "頌缽靜心",
    desc: "程式合成頌缽泛音，慢敲靜心"
  }],
  by = 1.12,
  Ay = "shiciku-music-volume",
  xy = "shiciku-music-track",
  Ro = 45,
  ff = 47,
  oi = 50,
  Sy = 54,
  Ms = 57,
  mf = 59,
  je = 62,
  ja = 64,
  Cn = 66,
  ma = 69,
  Sn = 71,
  En = 74,
  Uo = 76,
  hf = 78,
  d8 = [[[ma, 2], [Sn, 1], [En, 2], [Sn, 1], [ma, 1.5], [Cn, 0.5], [ja, 2], [je, 3], [0, 1]], [[ja, 1], [Cn, 1], [ma, 2], [Sn, 1], [ma, 1], [Cn, 2], [ja, 1], [je, 1], [mf, 3], [0, 1]], [[En, 2], [Uo, 1], [hf, 2], [Uo, 1], [En, 1], [Sn, 2], [ma, 1], [Sn, 1], [En, 3], [0, 1]], [[Sn, 1], [ma, 1], [Cn, 2], [ja, 1], [Cn, 1], [ja, 1], [je, 1], [mf, 2], [Ms, 3], [0, 1]], [[ma, 1], [En, 2], [Uo, 1], [En, 1], [Sn, 1], [ma, 2], [Cn, 1], [ja, 1], [je, 2], [0, 2]], [[ja, 1], [Cn, 1], [ja, 1], [je, 1], [mf, 2], [je, 4], [0, 4]]],
  f8 = [[[0, oi, 0.3], [7, Ro, 0.24]], [[0, ff, 0.28], [6, Sy, 0.22]], [[0, oi, 0.3], [8, Ro, 0.24]], [[0, ff, 0.28], [7, Ro, 0.22]], [[0, oi, 0.28], [6, ff, 0.22]], [[0, Ro, 0.24], [6, oi, 0.32]]],
  m8 = new Set([2, 4]),
  pf = [je, ja, Cn, ma, Sn, En, Uo, hf],
  p8 = new Set([`0-${ma}`, `0-${En}`, `2-${hf}`, `5-${je}`]);
function h8() {
  let t = [],
    e = 0;
  return d8.forEach((a, n) => {
    if (m8.has(n)) pf.forEach((l, s) => {
      t.push({
        beat: e - 1 + s / pf.length * 0.92,
        midi: l,
        velocity: 0.1 + s / pf.length * 0.16,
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
          slide: p8.has(`${n}-${l}`) && s >= 2
        });
      }
      i += s;
    });
    for (let [l, s, r] of f8[n] ?? []) t.push({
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
    events: g8,
    loopBeats: v8
  } = h8(),
  y8 = 72,
  b8 = [{
    timeSec: 0,
    midi: oi,
    velocity: 0.9,
    kind: "strike"
  }, {
    timeSec: 4,
    midi: je,
    velocity: 0.5,
    kind: "rub",
    durationSec: 13
  }, {
    timeSec: 11,
    midi: Ms,
    velocity: 0.55,
    kind: "strike"
  }, {
    timeSec: 20,
    midi: je,
    velocity: 0.4,
    kind: "strike"
  }, {
    timeSec: 28,
    midi: Ms,
    velocity: 0.48,
    kind: "strike"
  }, {
    timeSec: 37,
    midi: oi,
    velocity: 0.85,
    kind: "strike"
  }, {
    timeSec: 41,
    midi: Ms,
    velocity: 0.45,
    kind: "rub",
    durationSec: 12
  }, {
    timeSec: 48,
    midi: Sy,
    velocity: 0.42,
    kind: "strike"
  }, {
    timeSec: 56,
    midi: Ms,
    velocity: 0.52,
    kind: "strike"
  }, {
    timeSec: 64,
    midi: je,
    velocity: 0.36,
    kind: "strike"
  }];
function gf(t) {
  return 440 * Math.pow(2, (t - 69) / 12);
}
function A8(t, e, a) {
  let n = e.get(a);
  if (n) return n;
  let i = gf(a),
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
  let x = Math.min(0.999, Math.exp(-6.91 / (i * s)));
  for (let u = h; u < c; u++) {
    let p = f[u - h] ?? 0,
      y = f[u - h - 1] ?? p;
    f[u] = x * 0.5 * (p + y);
  }
  let b = 0;
  for (let u = 0; u < c; u++) b = Math.max(b, Math.abs(f[u] ?? 0));
  if (b > 0) {
    let u = 0.9 / b;
    for (let p = 0; p < c; p++) f[p] = (f[p] ?? 0) * u;
  }
  return e.set(a, d), d;
}
function x8(t) {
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
function w8(t, e, a, n) {
  let {
      ctx: i
    } = t,
    l = i.createBufferSource();
  if (l.buffer = A8(i, t.cache, a.midi), a.slide) l.playbackRate.setValueAtTime(0.94, n), l.playbackRate.exponentialRampToValueAtTime(1, n + 0.22);else if (a.kind === "melody" && a.beats >= 2) {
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
var C8 = [{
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
  S8 = [{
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
function E8(t) {
  if (t.noiseBuffer) return t.noiseBuffer;
  let {
      ctx: e
    } = t,
    a = e.createBuffer(1, Math.floor(e.sampleRate * 0.25), e.sampleRate),
    n = a.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  return t.noiseBuffer = a, a;
}
function B8(t, e, a, n, i) {
  let {
      ctx: l
    } = t,
    s = gf(a),
    r = a <= oi ? 1.25 : a >= je ? 0.75 : 1,
    c = l.createGain();
  c.gain.value = n * 0.55, c.connect(e);
  let d = 0;
  for (let g of C8) {
    let A = g.decaySec * r;
    d = Math.max(d, A);
    let x = g.ratio === 1 ? 0.025 : 0.006;
    for (let b of [-1, 1]) {
      let u = l.createOscillator();
      u.type = "sine", u.frequency.value = s * g.ratio + b * g.splitHz / 2;
      let p = l.createGain(),
        y = g.gain / 2;
      p.gain.setValueAtTime(0, i), p.gain.linearRampToValueAtTime(y, i + x), p.gain.exponentialRampToValueAtTime(0.0001, i + A), u.connect(p).connect(c), u.onended = () => {
        u.disconnect(), p.disconnect();
      }, u.start(i), u.stop(i + A + 0.1);
    }
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (i - l.currentTime + d + 0.5) * 1000));
  let f = l.createBufferSource();
  f.buffer = E8(t);
  let h = l.createBiquadFilter();
  h.type = "bandpass", h.frequency.value = Math.min(s * 3, 1800), h.Q.value = 0.8;
  let m = l.createGain();
  m.gain.setValueAtTime(0, i), m.gain.linearRampToValueAtTime(n * 0.08, i + 0.004), m.gain.exponentialRampToValueAtTime(0.0001, i + 0.09), f.connect(h).connect(m).connect(e), f.onended = () => {
    f.disconnect(), h.disconnect(), m.disconnect();
  }, f.start(i), f.stop(i + 0.15);
}
function _8(t, e, a, n, i, l) {
  let {
      ctx: s
    } = t,
    r = gf(a),
    c = s.createGain();
  c.gain.value = n * 0.16, c.connect(e);
  for (let d of S8) for (let f of [-1, 1]) {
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
var Ey = {
  guzheng: {
    loopSec: v8 * by,
    wet: 0.42,
    events: g8.map(t => ({
      timeSec: t.beat * by,
      play: (e, a, n) => w8(e, a, t, n)
    }))
  },
  bowl: {
    loopSec: y8,
    wet: 0.22,
    events: [...b8].sort((t, e) => t.timeSec - e.timeSec).map(t => ({
      timeSec: t.timeSec,
      play: (e, a, n) => t.kind === "strike" ? B8(e, a, t.midi, t.velocity, n) : _8(e, a, t.midi, t.velocity, t.durationSec ?? 12, n)
    }))
  }
};
function wy(t) {
  let e = t.session;
  if (!e) return;
  let a = Ey[t.track],
    n = t.ctx.currentTime + 1.6;
  for (;;) {
    let i = a.events[t.nextIndex];
    if (!i) break;
    let l = t.loopStart + i.timeSec;
    if (l > n) break;
    if (i.play(t, e.gain, Math.max(l, t.ctx.currentTime)), t.nextIndex += 1, t.nextIndex >= a.events.length) t.nextIndex = 0, t.loopStart += a.loopSec;
  }
}
function Cy(t, e, a) {
  let n = t.ctx.currentTime;
  e.gain.gain.cancelScheduledValues(n), e.gain.gain.setValueAtTime(e.gain.gain.value, n), e.gain.gain.linearRampToValueAtTime(0, n + a), window.setTimeout(() => {
    e.gain.disconnect(), e.wet.disconnect();
  }, a * 1000 + 300);
}
function By() {
  let [t, e] = O(!1),
    [a, n] = O(() => localStorage.getItem(xy) === "bowl" ? "bowl" : "guzheng"),
    [i, l] = O(() => {
      let u = Number(localStorage.getItem(Ay));
      return u > 0 && u <= 1 ? u : 0.65;
    }),
    s = kt(null),
    r = kt(i);
  r.current = i;
  let c = kt(a);
  c.current = a;
  let d = kt(t);
  d.current = t;
  let f = u => Math.pow(u, 1.6) * 0.85,
    h = yy.find(u => u.id === a) ?? {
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
      let w = p.createGain();
      w.gain.value = 0, w.connect(y);
      let C = p.createConvolver();
      C.buffer = x8(p);
      let S = p.createGain();
      S.gain.value = 0.55, C.connect(S).connect(w);
      let E = p.createGain();
      E.gain.value = 1, E.connect(C);
      let N = {
        ctx: p,
        master: w,
        reverbSend: E,
        cache: new Map(),
        noiseBuffer: null,
        timer: null,
        nextIndex: 0,
        loopStart: 0,
        suspendTimer: null,
        session: null,
        track: c.current
      };
      return s.current = N, N;
    },
    g = (u, p, y) => {
      let w = u.ctx.currentTime;
      if (u.session) Cy(u, u.session, 1.1);
      let C = u.ctx.createGain();
      C.gain.setValueAtTime(0, w), C.gain.linearRampToValueAtTime(1, w + y);
      let S = u.ctx.createGain();
      if (S.gain.value = Ey[p].wet, C.connect(u.master), C.connect(S).connect(u.reverbSend), u.session = {
        gain: C,
        wet: S
      }, u.track = p, u.nextIndex = 0, u.loopStart = w + 0.12, wy(u), u.timer !== null) window.clearInterval(u.timer);
      u.timer = window.setInterval(() => wy(u), 300);
    },
    A = async () => {
      let u = m();
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer), u.suspendTimer = null;
      await u.ctx.resume();
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(f(r.current), p + 0.6), g(u, c.current, 0.8), e(!0);
    },
    x = () => {
      let u = s.current;
      if (e(!1), !u) return;
      if (u.timer !== null) window.clearInterval(u.timer), u.timer = null;
      if (u.session) Cy(u, u.session, 0.45), u.session = null;
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(0, p + 0.45), u.suspendTimer = window.setTimeout(() => {
        u.ctx.suspend(), u.suspendTimer = null;
      }, 600);
    },
    b = u => {
      if (u === c.current) return;
      n(u), localStorage.setItem(xy, u);
      let p = s.current;
      if (p && d.current) g(p, u, 1.2);
    };
  return tt(() => {
    localStorage.setItem(Ay, String(i));
    let u = s.current;
    if (u && t) u.master.gain.setTargetAtTime(f(i), u.ctx.currentTime, 0.08);
  }, [i]), tt(() => () => {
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
      onClick: () => t ? x() : void A(),
      "aria-pressed": t,
      "aria-label": t ? `停止背景音樂（${h.label}）` : `播放背景音樂（${h.label}）`,
      title: h.desc,
      className: "flex min-h-9 items-center gap-1.5 text-sm whitespace-nowrap text-[var(--text)]",
      children: t ? v(Ut, {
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
      }) : v(Ut, {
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
      children: yy.map(u => {
        let p = u.id === a;
        return o("button", {
          type: "button",
          onClick: () => b(u.id),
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
function vf(t, e) {
  return `${ct(t).trim()}-${e.trim()}`;
}
function cl(t, e) {
  return `?poem=${encodeURIComponent(vf(t, e))}`;
}
function _y(t) {
  let e = t.trim(),
    a = e.lastIndexOf("-");
  if (a <= 0 || a === e.length - 1) return null;
  return {
    title: e.slice(0, a).trim(),
    poet: e.slice(a + 1).trim()
  };
}
var Fo = "./assets/ink-landscape-47mdgwhd.webp";
var Lo = typeof window < "u" ? window.__POETRY_STATIC__ ?? null : null,
  yt = Lo !== null,
  bf = Lo ? Lo.heroVersion ? `hero.webp?v=${Lo.heroVersion}` : null : Fo,
  Af = "https://docs.google.com/forms/d/e/1FAIpQLSd7xFCr7hC7LLSln9PnaQ5JlpZe7y6Owh1NqUmS0_ijXbB9Kg/viewform?usp=publish-editor",
  yf = null;
function xf(t) {
  if (!yt) return;
  let e = window.location.pathname + window.location.search + window.location.hash;
  if (yf === e) return;
  let a = yf === null;
  if (yf = e, a) return;
  if (typeof window.gtag === "function") window.gtag("event", "page_view", {
    page_path: e,
    page_title: t
  });else if (window.dataLayer) window.dataLayer.push({
    event: "virtualPageview",
    pagePath: e,
    pageTitle: t
  });
}
var N8 = "詩詞酷收錄先秦至現代的詩詞，含唐詩三百首與宋詞三百首全集：依詩詞名、作者、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩詞原文與白話譯文並排對照，生僻字附注音，並附作者背景說明。";
function wf(t) {
  if (!yt) return;
  document.title = t.title;
  let e = t.description ?? N8,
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
var zs = null;
function Dy(t) {
  return new Promise((e, a) => {
    let n = document.createElement("script");
    __tunnel.setUrlProp(n, "src", t), n.onload = () => e(), n.onerror = () => a(Error(t)), document.head.appendChild(n);
  });
}
function Bn() {
  if (!zs) zs = (async () => {
    if (!window.__POETRY_MANIFEST__) try {
      await Dy("data-manifest.js");
    } catch {}
    let t = window.__POETRY_MANIFEST__;
    if (!t || !Array.isArray(t.files)) throw Error("找不到資料清單（data-manifest.js），請確認所有檔案都已上傳到網站根目錄，再重新整理。");
    let e = [];
    if (await Promise.all(t.files.map(async l => {
      try {
        await Dy(`${l.name}?v=${l.v}`);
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
    for (let l of a) l.genre = my(l.genre, l.original);
    a.sort((l, s) => l.updatedAt < s.updatedAt ? 1 : l.updatedAt > s.updatedAt ? -1 : s.id - l.id);
    let i = new Map();
    for (let l of a) i.set(l.poet, (i.get(l.poet) ?? 0) + 1);
    return {
      poems: a,
      poemById: new Map(a.map(l => [l.id, l])),
      poets: n,
      counts: i
    };
  })(), zs.catch(() => {
    zs = null;
  });
  return zs;
}
function ul(t) {
  let e = ct(t.original).split(`
`).map(a => a.trim()).find(a => a.length > 0);
  return {
    id: t.id,
    title: ct(t.title),
    poet: t.poet,
    dynasty: t.dynasty,
    gender: t.gender,
    genre: t.genre,
    status: "published",
    excerpt: e ?? "",
    titleFirstChar: ri(t.title).char,
    titleStrokes: t.titleStrokes,
    poetFirstChar: ri(t.poet).char,
    poetStrokes: t.poetStrokes,
    hasTranslation: t.translationSource === "manual",
    hasAiTranslation: t.translationSource === "ai",
    updatedAt: t.updatedAt
  };
}
function Cf(t, e) {
  let a = t.poets.get(e),
    n = ri(e);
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
var Ke = {
  async listPoems(t) {
    if (!yt) return q.listPoems(t);
    let e = await Bn(),
      a = t.keyword ?? "",
      n = t.genre ?? "",
      l = e.poems.filter(s => {
        if (t.status === "draft") return !1;
        if (t.translationSource && t.translationSource !== "all" && s.translationSource !== t.translationSource) return !1;
        if (n && s.genre.trim() !== n.trim()) return !1;
        if (t.dynasty && s.dynasty !== t.dynasty) return !1;
        if (t.gender && s.gender !== t.gender) return !1;
        if (a) {
          let r = [s.title, s.poet, py(s.genre), s.dynasty, s.original, s.translation, s.note, e.poets.get(s.poet)?.note ?? ""].join(`
`);
          if (!a.split(/\s+/).filter(Boolean).every(d => vy(r, d))) return !1;
        }
        return !0;
      }).map(s => ul(s));
    if (t.sort === "stroke") l.sort((s, r) => wn(s.titleStrokes, s.title, r.titleStrokes, r.title));else if (t.sort === "poetStroke") l.sort((s, r) => {
      let c = wn(s.poetStrokes, s.poet, r.poetStrokes, r.poet);
      return c !== 0 ? c : wn(s.titleStrokes, s.title, r.titleStrokes, r.title);
    });
    return {
      poems: l.slice(0, t.limit ?? 100),
      total: l.length,
      isAdmin: !1
    };
  },
  async listPoets(t) {
    if (!yt) return q.listPoets(t);
    let e = await Bn(),
      n = [...new Set([...e.counts.keys(), ...e.poets.keys()])].map(i => Cf(e, i));
    return n.sort((i, l) => {
      let s = cf(i.dynasty) - cf(l.dynasty);
      return s !== 0 ? s : wn(i.strokes, i.name, l.strokes, l.name);
    }), {
      poets: n,
      isAdmin: !1
    };
  },
  async getPoet(t) {
    if (!yt) return q.getPoet(t);
    let e = await Bn(),
      a = e.poems.filter(i => i.poet === t.name);
    if (!e.poets.has(t.name) && a.length === 0) throw Error("找不到這位詩人");
    let n = a.map(i => ul(i));
    return n.sort((i, l) => wn(i.titleStrokes, i.title, l.titleStrokes, l.title)), {
      poet: Cf(e, t.name),
      poems: n,
      isAdmin: !1
    };
  },
  async browseStrokes(t) {
    if (!yt) return q.browseStrokes(t);
    let e = await Bn(),
      a = new Map();
    for (let i of e.poems) {
      let l = ul(i),
        s = a.get(l.titleStrokes) ?? [];
      s.push(l), a.set(l.titleStrokes, s);
    }
    return {
      groups: [...a.entries()].map(([i, l]) => ({
        strokes: i,
        poems: l.sort((s, r) => wn(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => (i.strokes ?? 999) - (l.strokes ?? 999)),
      isAdmin: !1
    };
  },
  async listGenres(t) {
    if (!yt) return q.listGenres(t);
    let e = await Bn(),
      a = new Map();
    for (let i of e.poems) {
      let l = i.genre.trim() || "未分類",
        s = a.get(l) ?? [];
      s.push(ul(i)), a.set(l, s);
    }
    return {
      genres: [...a.entries()].map(([i, l]) => ({
        genre: i,
        poems: l.sort((s, r) => wn(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => {
        let s = uf(i.genre) - uf(l.genre);
        return s !== 0 ? s : i.genre.localeCompare(l.genre, "zh-Hant");
      }),
      isAdmin: !1
    };
  },
  async getFavorites(t) {
    if (!yt) return q.getFavorites(t);
    let e = await Bn(),
      a = [...new Set(t.poemIds ?? [])].map(i => e.poemById.get(i)).filter(i => i !== void 0).map(i => ul(i)),
      n = [...new Set(t.poetNames ?? [])].filter(i => e.poets.has(i) || (e.counts.get(i) ?? 0) > 0).map(i => Cf(e, i));
    return {
      poems: a,
      poets: n,
      isAdmin: !1
    };
  },
  async findPoemBySlug(t) {
    let e = _y(t);
    if (!e) {
      let s = Number(t.trim());
      return Number.isInteger(s) && s > 0 ? {
        id: s,
        title: "",
        poet: ""
      } : null;
    }
    if (yt) {
      let s = await Bn(),
        r = s.poems.find(f => ct(f.title).trim() === e.title && f.poet.trim() === e.poet);
      if (r) return {
        id: r.id,
        title: ct(r.title),
        poet: r.poet
      };
      let c = s.poems.filter(f => ct(f.title).trim() === e.title),
        d = c.length === 1 ? c[0] : void 0;
      return d ? {
        id: d.id,
        title: ct(d.title),
        poet: d.poet
      } : null;
    }
    let a = await q.listPoems({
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
    if (!yt) return q.getPoem(t);
    let e = await Bn(),
      a = e.poemById.get(t.id);
    if (!a) throw Error("找不到這首詩");
    return {
      poem: {
        ...ul(a),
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
function ml(t) {
  let e = t.trim().toUpperCase();
  return /^(G|GTM)-[A-Z0-9]{4,}$/.test(e) ? e : "";
}
function ci(t) {
  let e = t.match(/(?:ca-)?pub-(\d{10,})/i);
  return e ? `ca-pub-${e[1]}` : "";
}
var ky = {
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
  Oy = Object.keys(ky);
function k8() {
  return `<script>window.__tunnel=window.__tunnel||{${Object.entries(ky).map(([e, a]) => `${e}:${a}`).join(",")}};
window.__POETRY_LOAD_ERROR__="";
window.addEventListener("error",function(e){if(e&&e.message)window.__POETRY_LOAD_ERROR__=String(e.message);});
setTimeout(function(){var el=document.getElementById("poetry-loading");if(el){el.textContent="網站程式載入失敗，請重新整理頁面；若仍失敗，請把這個訊息告訴站長"+(window.__POETRY_LOAD_ERROR__?"（"+window.__POETRY_LOAD_ERROR__+"）":"")+"。";}},12000);
<\/script>`;
}
function Gs(t) {
  let e = typeof t === "string" ? new TextEncoder().encode(t) : t,
    a = 2166136261;
  for (let n of e) a ^= n, a = Math.imul(a, 16777619);
  return (a >>> 0).toString(16).padStart(8, "0");
}
var Sf = 200,
  O8 = {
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
function fl(t) {
  let e = Pe.indexOf(t);
  return e === -1 ? Pe.length : e;
}
var dl = "https://allenyaogithub.github.io";
function _n(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function T8(t) {
  return _n(t).replace(/'/g, "&apos;");
}
function M8(t) {
  return ct(t).split(`
`).map(e => e.trim()).find(e => e.length > 0) ?? "";
}
var z8 = [["關雎", "佚名"], ["蒹葭", "佚名"], ["木蘭詩", "佚名（北朝民歌）"], ["敕勒歌", "佚名（北朝民歌）"], ["春曉", "孟浩然"], ["登鸛雀樓", "王之渙"], ["靜夜思", "李白"], ["望廬山瀑布", "李白"], ["早發白帝城", "李白"], ["送元二使安西", "王維"], ["九月九日憶山東兄弟", "王維"], ["楓橋夜泊", "張繼"], ["江雪", "柳宗元"], ["春望", "杜甫"], ["登高", "杜甫"], ["題西林壁", "蘇軾"], ["飲湖上初晴後雨", "蘇軾"], ["示兒", "陸游"], ["石灰吟", "于謙"], ["竹石", "鄭燮"], ["己亥雜詩", "龔自珍"], ["你是人間的四月天", "林徽因"], ["再別康橋", "徐志摩"]];
function G8(t, e = 30) {
  let a = [],
    n = new Set();
  for (let [r, c] of z8) {
    let d = t.poems.find(f => ct(f.title).trim() === r && f.poet === c) ?? t.poems.find(f => ct(f.title).trim() === r);
    if (d && !n.has(d.id)) a.push(d), n.add(d.id);
  }
  let i = new Map();
  for (let r of [...t.poems].sort((c, d) => c.id - d.id)) {
    let c = r.dynasty || "未分類",
      d = i.get(c) ?? [];
    d.push(r), i.set(c, d);
  }
  let l = [...i.keys()].sort((r, c) => fl(r) - fl(c)),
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
function R8(t) {
  let e = new Map();
  for (let a of t.poems) {
    let n = a.dynasty || "未分類";
    e.set(n, (e.get(n) ?? 0) + 1);
  }
  return [...e.entries()].map(([a, n]) => ({
    dynasty: a,
    count: n
  })).sort((a, n) => fl(a.dynasty) - fl(n.dynasty));
}
function Ny(t, e) {
  let a = JSON.stringify(e).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `/* 詩詞酷資料檔：${t} */
window.__POETRY_CHUNKS__=window.__POETRY_CHUNKS__||[];window.__POETRY_CHUNKS__.push(${a});
`;
}
function Ty(t, e) {
  let a = [],
    n = (d, f, h, m) => a.push({
      name: d,
      content: f,
      label: h,
      hash: Gs(f),
      group: m
    });
  n("index.html", L8(t, e), "網站入口（預寫介紹與代表詩詞，載入程式與資料）", "program"), n("sitemap.xml", U8(t), `網站地圖（首頁＋${t.poems.length} 首詩的專屬連結，供 Google 收錄）`, "seo"), n("robots.txt", `User-agent: *
Allow: /

Sitemap: ${dl}/sitemap.xml
`, "搜尋引擎指引（指向網站地圖）", "seo");
  let i = ci(e.adsenseId ?? "");
  if (i) n("ads.txt", `google.com, ${i.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0
`, "Google AdSense 授權宣告（放網站根目錄）", "program");
  let l = t.poets.map(d => ({
    name: d.name,
    dynasty: d.dynasty,
    gender: d.gender,
    note: d.note,
    strokes: d.strokes
  }));
  n("data-poets.js", Ny(`詩人資料（${l.length} 位）`, {
    poets: l
  }), `詩人資料（${l.length} 位）`, "poets");
  let s = new Map();
  for (let d of t.poems) {
    let f = d.dynasty || "未分類",
      h = s.get(f) ?? [];
    h.push(d), s.set(f, h);
  }
  let r = [...s.keys()].sort((d, f) => fl(d) - fl(f));
  for (let d of r) {
    let f = [...(s.get(d) ?? [])].sort((g, A) => g.id - A.id),
      h = O8[d] ?? "other",
      m = Math.ceil(f.length / Sf);
    for (let g = 0; g < m; g++) {
      let A = f.slice(g * Sf, (g + 1) * Sf),
        x = m > 1 ? `${d}詩詞 第 ${g + 1}/${m} 檔（${A.length} 首）` : `${d}詩詞（${A.length} 首）`;
      n(`data-${h}-${g + 1}.js`, Ny(x, {
        dynasty: d,
        part: g + 1,
        poems: A
      }), x, d);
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
function U8(t) {
  let e = l => {
      let s = new Date(l);
      return Number.isNaN(s.getTime()) ? "" : s.toISOString().slice(0, 10);
    },
    a = t.poems.reduce((l, s) => s.updatedAt > l ? s.updatedAt : l, ""),
    n = new Set(),
    i = [];
  for (let l of [...t.poems].sort((s, r) => s.id - r.id)) {
    let s = vf(l.title, l.poet);
    if (n.has(s)) continue;
    n.add(s);
    let r = e(l.updatedAt);
    i.push(`  <url><loc>${T8(`${dl}/${cl(l.title, l.poet)}`)}</loc>${r ? `<lastmod>${r}</lastmod>` : ""}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${dl}/</loc>${a ? `<lastmod>${e(a)}</lastmod>` : ""}</url>
${i.join(`
`)}
</urlset>
`;
}
function F8(t) {
  let e = t.poems.length,
    a = t.poets.filter(r => r.poemCount > 0).length,
    i = R8(t).map(r => `${r.dynasty} ${r.count} 首`).join("、"),
    s = G8(t).map(r => {
      let c = ct(r.title).trim(),
        d = [r.dynasty, r.poet, r.genre].filter(Boolean).join(" · "),
        f = M8(r.original);
      return `      <li style="margin:0 0 0.9rem"><a href="${_n(cl(r.title, r.poet))}" style="color:#22302a;text-decoration:none"><strong style="font-size:1.05rem">${_n(c)}</strong></a> <span style="color:#6d7a6e;font-size:0.9rem">${_n(d)}</span>${f ? `<br><span style="color:#4c5a4e">${_n(f)}</span>` : ""}</li>`;
    }).join(`
`);
  return `<main style="max-width:56rem;margin:0 auto;padding:2rem 1rem 3rem;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;color:#22302a;line-height:1.9">
    <h1 style="font-size:2rem;margin:0 0 0.25rem">詩詞酷 <span style="color:#b23a26">Poetry Cool</span></h1>
    <p style="margin:0 0 1rem;color:#6d7a6e">唐詩宋詞，一查便知</p>
    <p>詩詞酷是一個詩詞搜尋網站，收錄先秦至現代共 ${e} 首詩詞、${a} 位詩人的作品（${_n(i)}）。可以依詩名、詩人、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。每首詩詞都把原文與白話譯文並排對照，逐行對齊方便對照理解；生僻字附上注音，並附詩人背景說明，讀詩詞的同時也認識作者。看到喜歡的詩詞或作者，點愛心就能加入「我的最愛」，不用註冊帳號。</p>
    <p>本站收錄以年代久遠的古典詩作為主，原文屬於公共領域；詩人背景與詩詞備註為本站整理撰寫。白話譯文標示來源：「自行維護」是站長自行撰寫或修訂，「AI 產生」由人工智慧產生、僅供理解詩意參考，正式引用請以原文為準。每首詩都有自己的專屬連結，可以直接分享給朋友。</p>
    <h2 style="font-size:1.35rem;margin:1.75rem 0 0.75rem">代表詩詞</h2>
    <ul style="list-style:none;margin:0;padding:0">
${s}
    </ul>
    <p style="margin-top:1.5rem;color:#6d7a6e;font-size:0.95rem">完整收錄共 ${e} 首，載入完成後可用搜尋、詩人列表、筆畫檢索與種類瀏覽找其他作品。</p>
  </main>`;
}
function L8(t, e) {
  let a = ml(e.analyticsId),
    n = a.startsWith("GTM-"),
    i = !a ? "" : n ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${a}');<\/script>` : `<script async src="https://www.googletagmanager.com/gtag/js?id=${a}"><\/script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${a}');<\/script>`,
    l = a && n ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${a}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : "",
    s = ci(e.adsenseId ?? ""),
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
      url: `${dl}/`,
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
<meta name="description" content="${_n(h)}">
<link rel="canonical" href="${dl}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="詩詞酷 Poetry Cool">
<meta property="og:title" content="詩詞酷 Poetry Cool｜唐詩宋詞搜尋，原文與白話譯文對照">
<meta property="og:description" content="${_n(h)}">
<meta property="og:url" content="${dl}/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${m}<\/script>
<link rel="icon" href="data:,">
${i}
${r}
<link rel="stylesheet" href="app.css?v=${e.appCssVersion}">
<script>window.__POETRY_STATIC__=${d};<\/script>
${k8()}
<script src="data-manifest.js"><\/script>
<script type="module" src="app.js?v=${e.appJsVersion}"><\/script>
</head>
<body>
${l}
<div data-generated-space-root=""><p id="poetry-loading" style="padding:1rem;text-align:center;font-family:system-ui,-apple-system,'PingFang TC','Microsoft JhengHei',sans-serif;color:#6d7a6e">載入詩詞資料中…</p>${F8(t)}</div>
<noscript><p style="padding:1rem;text-align:center">搜尋與完整閱讀功能需要啟用 JavaScript；上方代表詩詞連結仍可開啟閱讀。</p></noscript>
</body>
</html>
`;
}
var H8 = (() => {
  let t = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let a = e;
    for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ a >>> 1 : a >>> 1;
    t[e] = a >>> 0;
  }
  return t;
})();
function q8(t) {
  let e = 4294967295;
  for (let a of t) e = (H8[(e ^ a) & 255] ?? 0) ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}
function Ef(t) {
  let e = new TextEncoder(),
    a = new Date(),
    n = a.getHours() << 11 | a.getMinutes() << 5 | a.getSeconds() >> 1,
    i = Math.max(0, a.getFullYear() - 1980) << 9 | a.getMonth() + 1 << 5 | a.getDate(),
    l = [],
    s = [],
    r = 0;
  for (let f of t) {
    let h = e.encode(f.name),
      m = q8(f.bytes),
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
function My(t, e, a = [], n = "") {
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
var j8 = "rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] disabled:opacity-50",
  Bf = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] disabled:opacity-50",
  zy = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]",
  Rs = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
  Ho = "shiciku-ga-id",
  qo = "shiciku-adsense-id",
  Gy = "ca-pub-2156614958178464";
function Ry(t, e, a) {
  let n = new Blob([e], {
      type: a
    }),
    i = URL.createObjectURL(n),
    l = document.createElement("a");
  return __tunnel.setUrlProp(l, "href", i), l.download = t, document.body.appendChild(l), l.click(), l.remove(), i;
}
async function K8(t, e, a) {
  let n;
  try {
    return await Promise.race([t, new Promise((i, l) => {
      n = setTimeout(() => l(Error(a)), e);
    })]);
  } finally {
    if (n) clearTimeout(n);
  }
}
async function Q8() {
  let t = new AbortController(),
    e = setTimeout(() => t.abort(), 8000);
  try {
    let a = await __tunnel.fetch(Fo, {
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
async function Y8() {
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
    let h = [...f].every(m => Oy.includes(m));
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
async function V8(t, e) {
  async function n(g) {
    let A = null;
    for (let x = 1; x <= 3; x++) try {
      return await K8(q.exportStaticData({
        adminToken: t,
        offset: g,
        limit: 50
      }), 25000, "讀取詩詞資料逾時");
    } catch (b) {
      if (A = b instanceof Error ? b : Error(String(b)), A.message.includes("登入")) throw A;
      if (x < 3) await new Promise(u => setTimeout(u, 800 * x));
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
function jo({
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
function Uy({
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
function Z8({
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
      children: [o(jo, {
        label: "詩詞總數",
        value: a.poems,
        sub: `已發布 ${a.published} 首`
      }), o(jo, {
        label: "詩人總數",
        value: a.poets,
        sub: `有作品 ${a.poetsWithPoems} 位`
      }), o(jo, {
        label: "已發布",
        value: a.published,
        sub: "讀者看得到"
      }), o(jo, {
        label: "草稿",
        value: a.draft,
        sub: "尚未發布"
      })]
    }), v("section", {
      className: Rs,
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
        className: Rs,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各朝代"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依朝代先後排列；還沒收錄的朝代顯示 0，方便規劃補齊。"
        }), o("div", {
          className: "mt-2",
          children: n.map(m => o(Uy, {
            label: m.dynasty || "未分類",
            value: m.poems,
            max: c,
            detail: `${m.poets} 位詩人・${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.dynasty || "unclassified"))
        })]
      }), v("section", {
        className: Rs,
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
          }) : i.map(m => o(Uy, {
            label: m.genre,
            value: m.poems,
            max: d,
            detail: `${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.genre))
        })]
      })]
    }), v("section", {
      className: Rs,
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
var Fy = "shiciku-export-hashes-v1";
function Ly({
  adminToken: t
}) {
  let [e, a] = O(() => localStorage.getItem(Ho) ?? ""),
    [n, i] = O(""),
    l = kt(!1),
    s = kt(null),
    [r, c] = O(() => localStorage.getItem(qo) ?? Gy),
    [d, f] = O(""),
    h = kt(!1),
    m = kt(null),
    [g, A] = O(""),
    [x, b] = O(""),
    [u, p] = O(""),
    [y, w] = O(0),
    [C, S] = O(null),
    E = kt([]),
    [N, G] = O(!0),
    [M, F] = O(new Set()),
    j = ft({
      queryKey: ["dashboard", t],
      queryFn: () => q.getDashboard({
        adminToken: t
      }),
      refetchOnMount: "always"
    }),
    R = (j.data?.byDynasty ?? []).filter(k => k.published > 0).map(k => ({
      key: k.dynasty || "未分類",
      published: k.published
    })),
    gt = R.filter(k => M.has(k.key)).map(k => k.key),
    Pt = gt.length,
    te = R.filter(k => M.has(k.key)).reduce((k, rt) => k + rt.published, 0),
    At = R.length > 0 && gt.length === R.length,
    T = gt.length === 0,
    z = !N && T;
  function K(k, rt) {
    F(Ka => {
      let pe = new Set(Ka);
      if (rt) pe.add(k);else pe.delete(k);
      return pe;
    });
  }
  function le() {
    if (At) F(new Set());else F(new Set(R.map(k => k.key)));
  }
  tt(() => () => {
    for (let k of E.current) URL.revokeObjectURL(k);
    if (s.current) clearTimeout(s.current);
    if (m.current) clearTimeout(m.current);
  }, []);
  let Dt = ft({
    queryKey: ["site-settings", t],
    queryFn: () => q.getSiteSettings({
      adminToken: t
    })
  });
  tt(() => {
    if (!Dt.data) return;
    if (!l.current) {
      let k = Dt.data.analyticsId;
      if (k) a(k), localStorage.setItem(Ho, k), i("saved");else {
        let rt = ml(localStorage.getItem(Ho) ?? "");
        if (rt) ee(rt);
      }
    }
    if (!h.current) {
      let k = Dt.data.adsenseId;
      if (k) c(k), localStorage.setItem(qo, k), f("saved");else {
        let rt = ci(localStorage.getItem(qo) ?? Gy);
        if (rt) ut(rt);
      }
    }
  }, [Dt.data]);
  async function ee(k) {
    i("saving");
    try {
      await q.saveAnalyticsId({
        adminToken: t,
        analyticsId: k
      }), i("saved");
    } catch {
      i("error");
    }
  }
  function D(k) {
    if (l.current = !0, a(k), localStorage.setItem(Ho, k), s.current) clearTimeout(s.current);
    let rt = ml(k);
    if (k.trim() !== "" && !rt) {
      i("");
      return;
    }
    s.current = setTimeout(() => void ee(rt), 800);
  }
  async function ut(k) {
    f("saving");
    try {
      await q.saveAdsenseId({
        adminToken: t,
        adsenseId: k
      }), f("saved");
    } catch {
      f("error");
    }
  }
  function Kt(k) {
    if (h.current = !0, c(k), localStorage.setItem(qo, k), m.current) clearTimeout(m.current);
    let rt = ci(k);
    if (k.trim() !== "" && !rt) {
      f("");
      return;
    }
    m.current = setTimeout(() => void ut(rt), 800);
  }
  let dt = Qt({
      mutationFn: async k => {
        A(""), b(""), w(0);
        let rt = Date.now(),
          Ka = setInterval(() => w(Math.floor((Date.now() - rt) / 1000)), 500);
        try {
          let pe = ml(e);
          if (e.trim() !== "" && !pe) throw Error("訪客統計 ID 格式不正確（應為 G- 開頭的評估 ID，或 GTM- 開頭的容器 ID），請確認後再下載；留空則不嵌入統計。");
          let na = ci(r);
          if (r.trim() !== "" && !na) throw Error("AdSense 發布商 ID 格式不正確（應為 ca-pub- 開頭，或直接貼上 AdSense 的程式碼片段），請確認後再下載；留空則不嵌入廣告程式碼。");
          let Nt = N,
            ha = gt,
            Ye = ha.length > 0;
          if (k !== "json" && !Nt && !Ye) throw Error("尚未勾選任何打包範圍，請至少勾選一項再打包。");
          let Nn = k === "json" || !Nt ? null : Q8(),
            di = k === "json" || !Nt ? null : Y8();
          p("讀取已發布詩詞資料…");
          let Ve = await V8(t, (U, Ya) => p(`讀取已發布詩詞資料…（已讀 ${U} / 共 ${Ya} 首）`));
          if (k === "json") {
            p("產生資料備份 JSON…");
            let U = JSON.stringify(Ve, null, 2);
            return Ry("poetry-cool-data.json", U, "application/json;charset=utf-8"), {
              kind: k,
              data: Ve,
              validGa: pe,
              summary: ""
            };
          }
          p(Ye ? "依朝代切分資料檔並打包…" : "產生程式檔案並打包…");
          let kn = Nn ? await Nn : null,
            fi = kn ? Gs(kn) : null,
            ga = di ? await di : null,
            qs = ga ? Gs(ga.appJs) : "",
            On = ga ? Gs(ga.appCss) : "",
            js = Ty(Ve, {
              analyticsId: pe,
              adsenseId: na,
              heroVersion: fi,
              appJsVersion: qs,
              appCssVersion: On
            }),
            _ = U => U === "program" ? Nt : U === "seo" ? Nt || Ye : U === "poets" || U === "manifest" ? Ye : ha.includes(U),
            et = new TextEncoder(),
            P = [...js.filter(U => _(U.group)).map(U => ({
              name: U.name,
              label: U.label,
              hash: U.hash,
              bytes: et.encode(U.content)
            })), ...(Nt && ga ? [{
              name: "app.js",
              label: "網站程式（與 Muse 版同一套，含背景音樂）",
              hash: qs,
              bytes: et.encode(ga.appJs)
            }, {
              name: "app.css",
              label: "網站樣式（與 Muse 版同一套）",
              hash: On,
              bytes: et.encode(ga.appCss)
            }] : []), ...(Nt && kn && fi ? [{
              name: "hero.webp",
              label: "首頁水墨山水圖",
              hash: fi,
              bytes: kn
            }] : [])],
            he = U => U === "index.html" ? 0 : U === "app.js" ? 1 : U === "app.css" ? 2 : U === "hero.webp" ? 3 : U === "ads.txt" ? 4 : U === "sitemap.xml" ? 5 : U === "robots.txt" ? 6 : 7;
          if (P.sort((U, Ya) => he(U.name) - he(Ya.name)), k === "readme") return p("產生發布說明…"), Ry("README-發布說明.md", My(Ve, pe, P, na), "text/markdown;charset=utf-8"), {
            kind: k,
            data: Ve,
            validGa: pe,
            summary: ""
          };
          let se = {};
          try {
            se = JSON.parse(localStorage.getItem(Fy) ?? "{}");
          } catch {
            se = {};
          }
          let Rt = {};
          try {
            Rt = (await q.getSiteSettings({
              adminToken: t
            })).exportHashes;
          } catch {
            Rt = {};
          }
          let St = {
              ...se,
              ...Rt
            },
            _e = U => !(U.name in St) ? "new" : St[U.name] !== U.hash ? "changed" : "same";
          for (let U of E.current) URL.revokeObjectURL(U);
          E.current = [];
          let Qa = U => {
              let Ya = URL.createObjectURL(U);
              return E.current.push(Ya), Ya;
            },
            Ze = P.map(U => ({
              name: U.name,
              label: U.label,
              sizeKb: Math.max(1, Math.round(U.bytes.length / 1024)),
              status: _e(U),
              url: Qa(new Blob([U.bytes], {
                type: U.name.endsWith(".html") ? "text/html;charset=utf-8" : U.name.endsWith(".css") ? "text/css;charset=utf-8" : U.name.endsWith(".webp") ? "image/webp" : U.name.endsWith(".xml") ? "application/xml;charset=utf-8" : U.name.endsWith(".txt") ? "text/plain;charset=utf-8" : "text/javascript;charset=utf-8"
              }))
            })),
            Jt = P.filter(U => _e(U) !== "same"),
            Tn = Qa(Ef(P)),
            Vo = Jt.length > 0 && Jt.length < P.length ? Qa(Ef(Jt)) : null,
            ab = {
              ...St,
              ...Object.fromEntries(P.map(U => [U.name, U.hash]))
            };
          localStorage.setItem(Fy, JSON.stringify(ab));
          try {
            await q.saveExportHashes({
              adminToken: t,
              hashes: Object.fromEntries(P.map(U => [U.name, U.hash]))
            });
          } catch {}
          S({
            files: Ze,
            zipAllUrl: Tn,
            zipChangedUrl: Vo,
            changedCount: Jt.length,
            at: new Date().toLocaleTimeString("zh-TW", {
              hour12: !1
            })
          }), p("開始下載…");
          let hl = document.createElement("a");
          __tunnel.setUrlProp(hl, "href", Tn), hl.download = "poetry-cool-site.zip", document.body.appendChild(hl), hl.click(), hl.remove();
          let nb = Math.max(1, Math.round(P.reduce((U, Ya) => U + Ya.bytes.length, 0) / 1024)),
            zf = R.length > 0 && ha.length === R.length,
            Zo = [];
          if (Nt) Zo.push("程式");
          if (Ye) Zo.push(zf ? `全部朝代資料（${Ve.poems.length} 首）` : `${ha.join("、")}資料（${Ve.poems.filter(U => ha.includes(U.dynasty || "未分類")).length} 首，詩人資料與資料清單自動附上）`);
          let ib = `已打包 ${P.length} 個檔案（共約 ${nb} KB，範圍：${Zo.join("＋")}）並開始下載 ZIP` + (Nt ? (pe ? `，已嵌入訪客統計（${pe}）` : "，未嵌入訪客統計（填評估 ID 後勾選程式重新打包即可加入）") + (na ? `，已嵌入 AdSense 程式碼片段（${na}）並附 ads.txt` : "，未嵌入 AdSense（填發布商 ID 後勾選程式重新打包即可加入）") : "") + "。解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄，記得按 Commit changes" + (Ye && !zf ? "；未勾選的朝代維持線上現有檔案、不受影響" : "") + (Nt && na ? "；等一兩分鐘部署完成後，回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。" : "。");
          return {
            kind: k,
            data: Ve,
            validGa: pe,
            summary: ib
          };
        } finally {
          clearInterval(Ka), p("");
        }
      },
      onSuccess: ({
        kind: k,
        summary: rt
      }) => {
        b(""), A(k === "site" ? rt : k === "json" ? "已產生資料備份 JSON 並開始下載（留著備查即可，不必上傳）。" : "已產生發布說明並開始下載。");
      },
      onError: k => {
        A(""), b(`打包失敗：${k.message}`);
      }
    }),
    Qe = e.trim() !== "" && !ml(e),
    ui = r.trim() !== "" && !ci(r);
  return v("section", {
    className: `${Rs} space-y-3`,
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
        className: `${zy} mt-1 max-w-xs`,
        placeholder: "例如 G-XXXXXXXXXX 或 GTM-XXXXXXX",
        value: e,
        onChange: k => D(k.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的網站嵌入訪客統計（總累積、日／月／年訪客、即時在線、停留時間、熱門詩詞都可在 Google Analytics 後台看）；G- 開頭與 GTM- 開頭都可以。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", n === "saving" && "儲存中…", n === "saved" && !Qe && "已記住 ✓", n === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), Qe && o("span", {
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
        className: `${zy} mt-1 max-w-xs`,
        placeholder: "例如 ca-pub-XXXXXXXXXXXXXXXX",
        value: r,
        onChange: k => Kt(k.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的 index.html 嵌入 AdSense 程式碼片段（驗證網站擁有權用），並多產出一個 ads.txt 授權宣告檔，一起上傳到倉庫根目錄；上傳部署後回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。也可以直接貼上 AdSense 給的整段程式碼片段，會自動抓出 ID。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", d === "saving" && "儲存中…", d === "saved" && !ui && "已記住 ✓", d === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), ui && o("span", {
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
          checked: N,
          onChange: k => G(k.target.checked)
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
              checked: At,
              disabled: R.length === 0,
              ref: k => {
                if (k) k.indeterminate = !At && !T;
              },
              onChange: le,
              "aria-label": "全選或全不選朝代"
            }), "朝代全選／全不選"]
          })]
        }), j.isPending && !j.data ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "讀取朝代清單中…（預設朝代都不勾選）"
        }) : j.isError && !j.data ? v("p", {
          className: "mt-2 text-sm text-[var(--accent)]",
          children: ["朝代清單讀取失敗，目前無法勾選朝代，這次打包只會納入已勾選的項目；", o("button", {
            type: "button",
            className: "underline underline-offset-4",
            onClick: () => void j.refetch(),
            children: "重新讀取清單"
          })]
        }) : R.length === 0 ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "目前還沒有已發布的詩詞。"
        }) : o("div", {
          className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
          children: R.map(k => {
            let rt = M.has(k.key);
            return v("label", {
              className: `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${rt ? "border-[var(--accent)]/60 bg-[var(--surface-2)]/60" : "border-[var(--border)]"}`,
              children: [o("input", {
                type: "checkbox",
                className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
                checked: rt,
                onChange: Ka => K(k.key, Ka.target.checked)
              }), o("span", {
                className: "font-poem font-bold",
                children: k.key
              }), v("span", {
                className: "ml-auto shrink-0 text-xs text-[var(--dim)]",
                children: [k.published, " 首"]
              })]
            }, k.key);
          })
        }), o("p", {
          className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
          children: "勾選任一朝代時，詩人資料、資料清單與 sitemap.xml 網站地圖會自動一併打包；清單記錄全站資料檔，只上傳部分朝代，其他朝代維持線上現有檔案、不受影響，新增詩詞的專屬連結也不會漏進地圖。打包時一律讀取最新資料。"
        })]
      }), o("p", {
        className: "text-sm",
        role: "status",
        children: z ? o("span", {
          className: "text-[var(--accent)]",
          children: "尚未勾選任何項目，請至少勾選一項再打包。"
        }) : v(Ut, {
          children: ["目前勾選：", [N ? "程式" : null, At ? `全部朝代資料（共 ${te} 首）` : Pt > 0 ? `${Pt} 個朝代（共 ${te} 首）` : null].filter(Boolean).join("＋")]
        })
      })]
    }), x && o("p", {
      role: "alert",
      className: "text-sm text-[var(--accent)]",
      children: x
    }), g && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: g
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: j8,
        disabled: dt.isPending || z,
        onClick: () => dt.mutate("site"),
        children: dt.isPending ? "打包中…" : "下載打包 ZIP（上傳 GitHub 用）"
      }), o("button", {
        type: "button",
        className: Bf,
        disabled: dt.isPending || z,
        onClick: () => dt.mutate("readme"),
        children: "下載發布說明"
      }), o("button", {
        type: "button",
        className: Bf,
        disabled: dt.isPending,
        onClick: () => dt.mutate("json"),
        children: "下載資料備份 JSON"
      })]
    }), dt.isPending && v("p", {
      role: "status",
      className: "text-sm text-[var(--dim)]",
      children: [u || "打包中…", y >= 3 && `（已等待 ${y} 秒；資料分批讀取，單批卡住會自動重試，請稍候）`]
    }), C && !dt.isPending && v("div", {
      className: "space-y-2",
      children: [v("p", {
        className: "text-sm",
        children: [C.at, " 打包的檔案（下載沒有自動開始？", o("a", {
          href: C.zipAllUrl,
          download: "poetry-cool-site.zip",
          className: "font-medium text-[var(--accent)] underline underline-offset-4",
          children: "點這裡下載 ZIP"
        }), "）", C.zipChangedUrl && v(Ut, {
          children: ["；只想傳異動的 ", C.changedCount, " 個檔案：", o("a", {
            href: C.zipChangedUrl,
            download: "poetry-cool-changed.zip",
            className: "font-medium text-[var(--accent)] underline underline-offset-4",
            children: "下載異動檔 ZIP"
          })]
        })]
      }), o("ul", {
        className: "divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]",
        children: C.files.map(k => v("li", {
          className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-3 py-2 text-sm",
          children: [o("a", {
            href: k.url,
            download: k.name,
            className: "font-mono font-medium text-[var(--accent)] underline-offset-4 hover:underline",
            children: k.name
          }), v("span", {
            className: "text-[var(--dim)]",
            children: [k.label, "・約 ", k.sizeKb, " KB"]
          }), o("span", {
            className: `ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs ${k.status !== "same" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`,
            children: k.status === "new" ? "首次打包・請上傳" : k.status === "changed" ? "本次異動・請上傳" : "未變・可不傳"
          })]
        }, k.name))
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
function Hy({
  adminToken: t,
  onOpenPoem: e
}) {
  let a = ft({
    queryKey: ["dashboard", t],
    queryFn: () => q.getDashboard({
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
        className: `${Bf} ml-auto`,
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
    }) : a.data ? o(Z8, {
      data: a.data,
      onOpenPoem: e
    }) : null]
  });
}
var Df = yt ? "poetry-cool-favorites-v1" : "shiciku-favorites-v1",
  jy = 500,
  Ky = 200,
  _f = {
    poemIds: [],
    poetNames: []
  };
function qy() {
  try {
    let t = localStorage.getItem(Df);
    if (!t) return _f;
    let e = JSON.parse(t);
    if (typeof e !== "object" || e === null) return _f;
    let a = e,
      n = Array.isArray(a.poems) ? [...new Set(a.poems.filter(l => typeof l === "number" && Number.isInteger(l) && l > 0))].slice(0, jy) : [],
      i = Array.isArray(a.poets) ? [...new Set(a.poets.filter(l => typeof l === "string" && l.trim() !== ""))].slice(0, Ky) : [];
    return {
      poemIds: n,
      poetNames: i
    };
  } catch {
    return _f;
  }
}
var Qy = va(null);
function Yy({
  children: t
}) {
  let [e, a] = O(qy);
  tt(() => {
    try {
      localStorage.setItem(Df, JSON.stringify({
        poems: e.poemIds,
        poets: e.poetNames
      }));
    } catch {}
  }, [e]), tt(() => {
    let d = f => {
      if (f.key === Df) a(qy());
    };
    return window.addEventListener("storage", d), () => window.removeEventListener("storage", d);
  }, []);
  let n = Ne(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.includes(d) ? f.poemIds.filter(h => h !== d) : [d, ...f.poemIds].slice(0, jy)
      }));
    }, []),
    i = Ne(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.includes(d) ? f.poetNames.filter(h => h !== d) : [d, ...f.poetNames].slice(0, Ky)
      }));
    }, []),
    l = Ne(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.filter(h => h !== d)
      }));
    }, []),
    s = Ne(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.filter(h => h !== d)
      }));
    }, []),
    r = Ne((d, f) => {
      a(h => ({
        poemIds: h.poemIds.filter(m => d.has(m)),
        poetNames: h.poetNames.filter(m => f.has(m))
      }));
    }, []),
    c = zn(() => ({
      ...e,
      isPoemFavorite: d => e.poemIds.includes(d),
      isPoetFavorite: d => e.poetNames.includes(d),
      togglePoem: n,
      togglePoet: i,
      removePoem: l,
      removePoet: s,
      pruneMissing: r
    }), [e, n, i, l, s, r]);
  return o(Qy.Provider, {
    value: c,
    children: t
  });
}
function Us() {
  let t = ya(Qy);
  if (!t) throw Error("useFavorites 必須在 FavoritesProvider 內使用");
  return t;
}
function Nf({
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
function Vy({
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
    children: o(Nf, {
      active: t,
      className: n
    })
  });
}
function kf({
  poemId: t,
  title: e,
  iconClassName: a
}) {
  let {
    isPoemFavorite: n,
    togglePoem: i
  } = Us();
  return o(Vy, {
    active: n(t),
    itemLabel: `《${e}》`,
    onToggle: () => i(t),
    iconClassName: a
  });
}
function Ko({
  name: t,
  iconClassName: e
}) {
  let {
    isPoetFavorite: a,
    togglePoet: n
  } = Us();
  return o(Vy, {
    active: a(t),
    itemLabel: t,
    onToggle: () => n(t),
    iconClassName: e
  });
}
fc((t, e) => `操作失敗：${e}`);
var I8 = {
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
  Of = "shiciku-admin-token";
function Zy(t) {
  return new Date(t).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  });
}
function Tf({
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
  return o(Ut, {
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
function pl({
  poem: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i,
  showFavorite: l = !0
}) {
  let s = v(Ut, {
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
    r = yt ? o("a", {
      href: cl(t.title, t.poet),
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
      children: [o(kf, {
        poemId: t.id,
        title: t.title
      }), a]
    })]
  });
}
function Iy({
  poet: t
}) {
  return v(Ut, {
    children: [v("div", {
      className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
      children: [o("span", {
        className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
        children: t.name
      }), v("span", {
        className: "text-sm text-[var(--dim)]",
        children: [t.dynasty || "朝代未分類", " · ", qa(t.gender)]
      })]
    }), t.note && o("p", {
      className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
      children: t.note
    })]
  });
}
function Py({
  poet: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i
}) {
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [yt ? o("a", {
      href: `#/poet/${encodeURIComponent(t.name)}`,
      onClick: l => {
        if (l.metaKey || l.ctrlKey || l.shiftKey || l.altKey) return;
        l.preventDefault(), e(t.name);
      },
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(Iy, {
        poet: t
      })
    }) : o("button", {
      type: "button",
      onClick: () => e(t.name),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(Iy, {
        poet: t
      })
    }), v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [v("div", {
        className: "flex items-center gap-1",
        children: [v("span", {
          className: "rounded-full border border-[var(--gold)] px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-[var(--gold)]",
          children: ["收錄 ", t.poemCount, " 首"]
        }), o(Ko, {
          name: t.name
        })]
      }), a]
    })]
  });
}
function Dn(t, e) {
  let [a, n] = O(!1),
    i = kt(null);
  return tt(() => {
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
function ta({
  children: t
}) {
  return o("div", {
    className: "rounded-[var(--radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center text-sm text-[var(--dim)]",
    children: t
  });
}
function ie() {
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
var bt = "w-full min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--dim)]",
  jt = "mb-1 block text-sm leading-snug font-medium text-[var(--text)] [overflow-wrap:anywhere]",
  Wy = "mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2",
  Gt = "rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 font-medium text-[var(--on-accent)] disabled:opacity-50",
  I = "rounded-[var(--radius)] border border-[var(--border)] px-3 py-2 text-sm leading-snug text-[var(--text)] [overflow-wrap:anywhere] disabled:opacity-50",
  W8 = "rounded-[var(--radius)] border border-[var(--ink-panel-text)]/40 bg-[var(--ink-panel-text)]/10 px-3 py-2 text-sm leading-snug text-[var(--ink-panel-text)] [overflow-wrap:anywhere] disabled:opacity-50",
  Qo = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 p-4",
  Fs = "font-poem text-sm font-bold tracking-[0.3em] text-[var(--gold)]",
  ea = "overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]",
  pa = "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-3",
  aa = "px-4 [&>button:last-child]:border-b-0 [&>div:last-child]:border-b-0",
  Yo = t => `rounded-full border px-[0.9rem] py-[0.4rem] text-[0.92rem] leading-snug ${t ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`,
  Mf = "ml-1.5 text-xs opacity-75";
function Hs({
  label: t,
  confirmLabel: e,
  ariaLabel: a,
  className: n,
  disabled: i,
  onConfirm: l
}) {
  let [s, r] = O(!1);
  return tt(() => {
    if (!s) return;
    let c = setTimeout(() => r(!1), 4000);
    return () => clearTimeout(c);
  }, [s]), o("button", {
    type: "button",
    className: n ?? I,
    "aria-label": a ?? t,
    disabled: i,
    onClick: () => {
      if (s) r(!1), l();else r(!0);
    },
    children: s ? e : t
  });
}
function Ls({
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
        className: `${bt} pr-12`,
        autoComplete: i,
        value: a,
        onChange: c => n(Ts(c.target.value))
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
          children: s ? v(Ut, {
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
          }) : v(Ut, {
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
function X8(t) {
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
function Xy(t) {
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
function J8(t) {
  switch (t?.kind) {
    case "favorites":
      return "← 回我的最愛";
    case "detail":
      return `← 回《${t.title}》`;
    default:
      return "← 回詩人列表";
  }
}
function $8(t) {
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
function P8(t) {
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
function Jy() {
  let t = new URLSearchParams(window.location.search).get("poem");
  if (t) return {
    kind: "poemLink",
    slug: t
  };
  return P8(window.location.hash);
}
function tx(t) {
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
function tb() {
  return o(Yy, {
    children: o(ex, {})
  });
}
function ex() {
  let {
      poemIds: t,
      poetNames: e
    } = Us(),
    a = t.length + e.length,
    [n, i] = O(() => yt ? Jy() : {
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
    [x, b] = O(null),
    [u, p] = O("poems"),
    [y, w] = O(I8),
    [C, S] = O(null),
    [E, N] = O(() => yt ? "" : localStorage.getItem(Of) ?? ""),
    G = T => {
      if (N(T), T) localStorage.setItem(Of, T);else localStorage.removeItem(Of);
    },
    M = ft({
      queryKey: ["site-counts"],
      queryFn: async () => {
        let [T, z] = await Promise.all([Ke.listPoems({
          keyword: "",
          genre: "",
          dynasty: "",
          gender: "",
          status: "all",
          translationSource: "all",
          sort: "updated",
          limit: 1,
          adminToken: ""
        }), Ke.listPoets({
          adminToken: ""
        })]);
        return {
          poems: T.total,
          poets: z.poets.filter(K => K.poemCount > 0).length
        };
      },
      staleTime: 300000
    });
  tt(() => {
    if (!yt) return;
    let T = () => {
      A(null), b(null), i(Jy());
    };
    return window.addEventListener("hashchange", T), window.addEventListener("popstate", T), () => {
      window.removeEventListener("hashchange", T), window.removeEventListener("popstate", T);
    };
  }, []), tt(() => {
    if (!yt) return;
    let T = $8(n),
      z = n.kind === "poemLink" || n.kind === "detail" && n.viaLink;
    if (T && !z) {
      let le = window.location.pathname + (T === "#/" ? "" : T);
      if (window.location.pathname + window.location.search + window.location.hash !== le) window.history.pushState(null, "", le);
    }
    let K = tx(n);
    if (K) wf({
      title: K
    }), xf(K);
    if (g === null && x === null) window.scrollTo(0, 0);
  }, [n]);
  let F = [{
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
    }, ...(yt ? [] : [{
      kind: "admin",
      label: "後台維護",
      shortLabel: "後台"
    }])],
    j = n.kind === "poet" ? n.back?.kind === "favorites" ? "favorites" : n.back?.kind === "detail" ? n.back.fromAdmin ? "admin" : Xy(n.back.returnTo) : "poets" : n.kind === "detail" ? n.fromAdmin ? "admin" : Xy(n.returnTo) : n.kind === "edit" ? "admin" : n.kind,
    R = () => {
      A(null), b(null);
    },
    gt = (T, z) => {
      R(), i({
        kind: "detail",
        id: T,
        returnTo: z
      });
    },
    Pt = (T, z) => {
      switch (A(T), b(null), z?.kind) {
        case "poet":
          i({
            kind: "poet",
            name: z.name,
            back: z.poetBack
          });
          break;
        case "strokes":
          f(K => ({
            ...K,
            selected: z.strokes
          })), i({
            kind: "strokes"
          });
          break;
        case "genres":
          m({
            selected: z.genre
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
    te = (T, z) => {
      if (z?.kind === "detail") R(), i({
        kind: "detail",
        id: z.id,
        returnTo: z.returnTo,
        fromAdmin: z.fromAdmin
      });else if (z?.kind === "favorites") A(null), b(T), i({
        kind: "favorites"
      });else A(null), b(T), i({
        kind: "poets"
      });
    },
    At = (T, z, K) => {
      if (p("poems"), S(K ?? null), T && y.mode === "poets") w({
        ...y,
        selectedPoet: T,
        selectedDynasty: z ?? ""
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
        }), F.map(T => v("button", {
          type: "button",
          onClick: () => {
            S(null), R(), i({
              kind: T.kind
            });
          },
          "aria-label": T.label,
          "aria-current": j === T.kind ? "page" : void 0,
          className: `inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap sm:px-3 ${j === T.kind ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
          children: [T.kind === "favorites" && o(Nf, {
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
            className: `rounded-full px-1.5 text-xs font-medium ${j === T.kind ? "bg-[var(--on-accent)]/25 text-[var(--on-accent)]" : "bg-[var(--accent)]/12 text-[var(--accent)]"}`,
            children: a
          })]
        }, T.kind)), o("span", {
          className: "ml-auto hidden shrink-0 pl-3 text-sm tracking-[0.35em] whitespace-nowrap text-[var(--gold)] xl:block",
          children: "POETRY COOL"
        })]
      })
    }), v("main", {
      className: "mx-auto max-w-5xl px-4 pb-16",
      children: [n.kind === "home" && o(ax, {
        adminToken: E,
        state: l,
        setState: s,
        highlightPoemId: g,
        onOpenPoem: (T, z) => gt(T, {
          kind: "home",
          searching: z
        })
      }), n.kind === "poets" && o(nx, {
        adminToken: E,
        state: r,
        setState: c,
        highlightPoetName: x,
        onOpenPoet: T => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "poets"
            }
          });
        }
      }), n.kind === "poet" && o(ix, {
        name: n.name,
        adminToken: E,
        highlightPoemId: g,
        onOpenPoem: T => gt(T, {
          kind: "poet",
          name: n.name,
          poetBack: n.back
        }),
        onBack: () => te(n.name, n.back),
        backLabel: J8(n.back)
      }), n.kind === "strokes" && o(lx, {
        adminToken: E,
        state: d,
        setState: f,
        highlightPoemId: g,
        onOpenPoem: (T, z) => gt(T, {
          kind: "strokes",
          strokes: z
        })
      }), n.kind === "genres" && o(sx, {
        adminToken: E,
        state: h,
        setState: m,
        highlightPoemId: g,
        onOpenPoem: (T, z) => gt(T, {
          kind: "genres",
          genre: z
        })
      }), n.kind === "favorites" && o(rx, {
        adminToken: E,
        highlightPoemId: g,
        highlightPoetName: x,
        onOpenPoem: T => gt(T, {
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
      }), n.kind === "poemLink" && o(ox, {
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
      }), n.kind === "detail" && o(ux, {
        id: n.id,
        adminToken: E,
        onOpenPoet: (T, z) => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "detail",
              id: n.id,
              title: z,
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
        onBack: () => Pt(n.id, n.returnTo),
        backLabel: X8(n.returnTo),
        showHomeButton: n.returnTo !== void 0 && n.returnTo.kind !== "home",
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        },
        onBackToAdmin: n.fromAdmin ? (T, z, K) => At(T, z, K) : void 0,
        backToAdminMode: y.mode
      }), n.kind === "about" && o(cx, {
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        }
      }), n.kind === "admin" && o(dx, {
        adminToken: E,
        setAdminToken: G,
        tab: u,
        setTab: p,
        poemsState: y,
        setPoemsState: w,
        highlightPoemId: C,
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
      }), n.kind === "edit" && o(bx, {
        id: n.id,
        adminToken: E,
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
          href: Af,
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
    }), o(By, {})]
  });
}
function ax({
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
    r = x => a(b => ({
      ...b,
      ...x
    })),
    c = x => r({
      draft: x
    }),
    d = x => r({
      filters: x
    }),
    f = s.trim() !== "",
    h = ft({
      queryKey: ["poems", "home", s, t],
      queryFn: () => Ke.listPoems({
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
    m = x => {
      x.preventDefault(), d(l);
    },
    g = () => {
      c(""), d("");
    },
    A = Dn(n === null ? null : `poem-row-${n}`, h.data);
  return v("div", {
    children: [v("section", {
      className: "relative mt-6 overflow-hidden rounded-[calc(var(--radius)*1.5)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] px-5 py-6 text-[var(--ink-panel-text)] shadow-[0_10px_30px_rgba(28,43,36,0.25)] sm:px-7 lg:flex lg:min-h-[13.5rem] lg:flex-col lg:justify-center",
      children: [bf && o("img", {
        src: bf,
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
              className: `${bt} min-w-0 flex-1`,
              placeholder: "詩詞名、作者或名句關鍵字，如：明月、蘇軾",
              value: l,
              onChange: x => c(Ts(x.target.value))
            }), o("button", {
              type: "submit",
              className: `${Gt} shrink-0 whitespace-nowrap`,
              children: "搜尋"
            }), f && o("button", {
              type: "button",
              className: `${W8} shrink-0 whitespace-nowrap`,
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
        children: [["原文・白話對照", "左右逐行對齊，一邊讀原文、一邊對照理解。"], ["生僻字注音", "難字附注音，可一鍵顯示或隱藏。"], ["詩人背景", "朝代、性別與生平風格說明，依朝代或性別瀏覽。"]].map(([x, b]) => v("div", {
          className: "rounded-[var(--radius)] bg-[var(--surface-2)]/60 px-4 py-3",
          children: [o("h3", {
            className: "font-poem font-bold",
            children: x
          }), o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: b
          })]
        }, x))
      })]
    }), v("section", {
      className: `${ea} mt-6`,
      "aria-label": f ? "查詢結果" : "最新更新",
      children: [v("div", {
        className: pa,
        children: [o("h2", {
          className: "font-poem text-xl font-bold",
          children: f ? "查詢結果" : "最新更新"
        }), h.data && o("span", {
          className: "text-sm text-[var(--dim)]",
          children: f ? `共 ${h.data.total} 首` : `共 ${h.data.total} 首，顯示最新更新的 ${h.data.poems.length} 首`
        })]
      }), h.isPending && o(ie, {}), h.error && o("div", {
        className: "px-4 py-4",
        children: o(_t, {
          message: `載入失敗：${h.error.message}`
        })
      }), h.data && h.data.poems.length === 0 && o("div", {
        className: "px-4 py-4",
        children: o(ta, {
          children: f ? "查不到符合的詩，換個關鍵字或放寬條件試試。" : yt ? "目前還沒有詩。" : "目前還沒有詩，到「後台維護」新增第一首吧。"
        })
      }), o("div", {
        className: aa,
        children: h.data?.poems.map(x => o(pl, {
          poem: x,
          onOpen: b => i(b, f),
          rowId: `poem-row-${x.id}`,
          highlighted: A && x.id === n
        }, x.id))
      }), !f && h.data && h.data.total > 10 && o("p", {
        className: "border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--dim)]",
        children: "可用上方搜尋，或詩人列表、筆畫檢索、種類瀏覽找其他作品。"
      })]
    })]
  });
}
function nx({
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
    r = b => a(u => ({
      ...u,
      ...b
    })),
    c = b => r({
      mode: b
    }),
    d = b => r({
      selected: b
    }),
    f = ft({
      queryKey: ["poets", t],
      queryFn: () => Ke.listPoets({
        adminToken: t
      })
    }),
    h = zn(() => f.data?.poets ?? [], [f.data]),
    m = zn(() => {
      if (l === "dynasty") {
        let b = Pe.filter(p => h.some(y => y.dynasty === p)),
          u = h.some(p => !p.dynasty);
        return [...b.map(p => ({
          key: p,
          label: p,
          count: h.filter(y => y.dynasty === p).length,
          poems: h.filter(y => y.dynasty === p).reduce((y, w) => y + w.poemCount, 0)
        })), ...(u ? [{
          key: "",
          label: "未分類",
          count: h.filter(p => !p.dynasty).length,
          poems: h.filter(p => !p.dynasty).reduce((p, y) => p + y.poemCount, 0)
        }] : [])];
      }
      return ["male", "female", "unknown"].map(b => ({
        key: b,
        label: qa(b),
        count: h.filter(u => u.gender === b).length,
        poems: h.filter(u => u.gender === b).reduce((u, p) => u + p.poemCount, 0)
      })).filter(b => b.count > 0);
    }, [l, h]),
    g = m.some(b => b.key === s) ? s : m[0]?.key ?? "",
    A = h.filter(b => l === "dynasty" ? b.dynasty === g : b.gender === g).sort((b, u) => {
      let p = b.strokes ?? 999,
        y = u.strokes ?? 999;
      return p !== y ? p - y : b.name.localeCompare(u.name, "zh-Hant");
    }),
    x = Dn(n === null ? null : `poet-row-${n}`, f.data);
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
      children: [["dynasty", "依朝代"], ["gender", "依性別"]].map(([b, u]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": l === b,
        onClick: () => {
          c(b), d("");
        },
        className: Yo(l === b),
        children: u
      }, b))
    }), f.isPending && o(ie, {}), f.error && o("div", {
      className: "mt-3",
      children: o(_t, {
        message: `載入失敗：${f.error.message}`
      })
    }), f.data && h.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩人資料。"
      })
    }), m.length > 0 && o("div", {
      className: "mt-3 flex flex-wrap gap-2",
      children: m.map(b => v("button", {
        type: "button",
        onClick: () => d(b.key),
        "aria-pressed": g === b.key,
        className: Yo(g === b.key),
        children: [b.label, v("span", {
          className: Mf,
          children: [b.count, " 位・", b.poems, " 首"]
        })]
      }, b.key || "unknown"))
    }), m.length > 0 && v("div", {
      className: `${ea} mt-5`,
      children: [v("div", {
        className: pa,
        children: [v("h2", {
          className: "font-poem text-lg font-bold",
          children: [m.find(b => b.key === g)?.label ?? "", l === "dynasty" ? "詩人" : ""]
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: ["共 ", A.length, " 位 · 收錄", " ", A.reduce((b, u) => b + u.poemCount, 0), " 首"]
        })]
      }), o("div", {
        className: aa,
        children: A.map(b => o(Py, {
          poet: b,
          onOpen: i,
          rowId: `poet-row-${b.name}`,
          highlighted: x && b.name === n
        }, b.name))
      })]
    })]
  });
}
function ix({
  name: t,
  adminToken: e,
  highlightPoemId: a,
  onOpenPoem: n,
  onBack: i,
  backLabel: l = "← 回詩人列表"
}) {
  let s = ft({
      queryKey: ["poet", t, e],
      queryFn: () => Ke.getPoet({
        name: t,
        adminToken: e
      })
    }),
    r = Dn(a === null ? null : `poem-row-${a}`, s.data);
  return v("section", {
    className: "py-6",
    children: [o("button", {
      type: "button",
      className: I,
      onClick: i,
      children: l
    }), s.isPending && o(ie, {}), s.error && o("div", {
      className: "mt-4",
      children: o(_t, {
        message: s.error.message
      })
    }), s.data && v(Ut, {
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
            }), o(Ko, {
              name: s.data.poet.name,
              iconClassName: "h-6 w-6"
            })]
          }), v("div", {
            className: "mt-2 flex flex-wrap gap-1.5",
            children: [o(Xt, {
              children: s.data.poet.dynasty || "朝代未分類"
            }), o(Xt, {
              children: qa(s.data.poet.gender)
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
        className: `${ea} mt-6`,
        children: [v("div", {
          className: pa,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: "作品"
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", s.data.poems.length, " 首"]
          })]
        }), s.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "這位詩人目前還沒有作品。"
          })
        }) : o("div", {
          className: aa,
          children: s.data.poems.map(c => o(pl, {
            poem: c,
            onOpen: n,
            rowId: `poem-row-${c.id}`,
            highlighted: r && c.id === a
          }, c.id))
        })]
      })]
    })]
  });
}
function lx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = h => a({
      selected: h
    }),
    r = ft({
      queryKey: ["strokes", t],
      queryFn: () => Ke.browseStrokes({
        adminToken: t
      })
    }),
    c = r.data?.groups ?? [],
    d = c.find(h => h.strokes === l) ?? c[0] ?? null,
    f = Dn(n === null ? null : `poem-row-${n}`, r.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "首字筆畫檢索"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "依詩名第一個字的筆畫數找詩，例如《靜夜思》首字「靜」16 畫。"
    }), r.isPending && o(ie, {}), r.error && o(_t, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && o("div", {
      className: "mt-4 flex flex-wrap gap-2",
      children: c.map(h => v("button", {
        type: "button",
        onClick: () => s(h.strokes),
        "aria-pressed": d?.strokes === h.strokes,
        className: Yo(d?.strokes === h.strokes),
        children: [h.strokes === null ? "未知筆畫" : `${h.strokes} 畫`, v("span", {
          className: Mf,
          children: [h.poems.length, " 首"]
        })]
      }, h.strokes ?? "unknown"))
    }), d && v("div", {
      className: `${ea} mt-5`,
      children: [v("div", {
        className: pa,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: d.strokes === null ? "未知筆畫" : `首字 ${d.strokes} 畫`
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: ["共 ", d.poems.length, " 首"]
        })]
      }), o("div", {
        className: aa,
        children: d.poems.map(h => o(pl, {
          poem: h,
          onOpen: m => i(m, d.strokes),
          rowId: `poem-row-${h.id}`,
          highlighted: f && h.id === n
        }, h.id))
      })]
    })]
  });
}
function sx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = A => a({
      selected: A
    }),
    r = ft({
      queryKey: ["genres", t],
      queryFn: () => Ke.listGenres({
        adminToken: t
      })
    }),
    c = r.data?.genres ?? [],
    d = c.find(A => A.genre === l) ?? c[0] ?? null,
    f = Dn(n === null ? null : `poem-row-${n}`, r.data),
    h = df,
    m = Os.filter(A => !h.includes(A)),
    g = [{
      key: "shi",
      label: "詩",
      note: "",
      groups: c.filter(A => m.includes(A.genre))
    }, {
      key: "ci",
      label: "詞",
      note: "依字數分小令（58 字以內）、中調（59–90 字）、長調（91 字以上）",
      groups: c.filter(A => h.includes(A.genre))
    }, {
      key: "other",
      label: "其他",
      note: "",
      groups: c.filter(A => !m.includes(A.genre) && !h.includes(A.genre))
    }].filter(A => A.groups.length > 0);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "種類瀏覽"
    }), o("p", {
      className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
      children: "詩與詞分區陳列，先選種類，再看該種類的作品。詞牌名保留在詞題中，搜尋詞牌名也找得到。"
    }), r.isPending && o(ie, {}), r.error && o(_t, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && v(Ut, {
      children: [o("div", {
        className: "mt-5 space-y-5",
        children: g.map(A => v("div", {
          children: [v("div", {
            className: "flex items-center gap-3",
            children: [o("h2", {
              className: "font-poem text-lg font-black",
              children: A.label
            }), v("span", {
              className: "text-sm whitespace-nowrap text-[var(--dim)]",
              children: [A.groups.length, " 種 · 共", " ", A.groups.reduce((x, b) => x + b.poems.length, 0), " ", "首"]
            }), o("div", {
              "aria-hidden": "true",
              className: "min-w-8 flex-1 border-t border-[var(--border)]"
            })]
          }), A.note && o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: A.note
          }), o("div", {
            className: "mt-2.5 flex flex-wrap gap-2",
            role: "group",
            "aria-label": `${A.label}的種類`,
            children: A.groups.map(x => v("button", {
              type: "button",
              onClick: () => s(x.genre),
              "aria-pressed": d?.genre === x.genre,
              className: Yo(d?.genre === x.genre),
              children: [x.genre, v("span", {
                className: Mf,
                children: [x.poems.length, " 首"]
              })]
            }, x.genre))
          })]
        }, A.key))
      }), d && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [o("h3", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: d.genre
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", d.poems.length, " 首"]
          })]
        }), o("div", {
          className: aa,
          children: d.poems.map(A => o(pl, {
            poem: A,
            onOpen: x => i(x, d.genre),
            rowId: `poem-row-${A.id}`,
            highlighted: f && A.id === n
          }, A.id))
        })]
      })]
    })]
  });
}
function rx({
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
    } = Us(),
    m = r.length > 0 || c.length > 0,
    g = ft({
      queryKey: ["favorites", r, c, t],
      queryFn: () => Ke.getFavorites({
        poemIds: r,
        poetNames: c,
        adminToken: t
      }),
      enabled: m,
      placeholderData: Jo
    }),
    A = new Map((g.data?.poems ?? []).map(C => [C.id, C])),
    x = r.map(C => A.get(C)).filter(C => C !== void 0),
    b = new Map((g.data?.poets ?? []).map(C => [C.name, C])),
    u = c.map(C => b.get(C)).filter(C => C !== void 0),
    p = g.data && !g.isFetching ? r.length - x.length + (c.length - u.length) : 0,
    y = Dn(e === null ? null : `poem-row-${e}`, g.data),
    w = Dn(a === null ? null : `poet-row-${a}`, g.data);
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
      children: [o(ta, {
        children: "還沒有收藏。在首頁搜尋、詩人列表、筆畫檢索或種類瀏覽時，點詩詞或詩人旁的愛心，就會加入我的最愛。"
      }), v("div", {
        className: "mt-4 flex flex-wrap justify-center gap-2",
        children: [o("button", {
          type: "button",
          className: I,
          onClick: l,
          children: "去找詩"
        }), o("button", {
          type: "button",
          className: I,
          onClick: s,
          children: "看詩人列表"
        })]
      })]
    }), m && g.isPending && o(ie, {}), m && g.error && v("div", {
      className: "mt-4",
      children: [o(_t, {
        message: `載入失敗：${g.error.message}`
      }), o("button", {
        type: "button",
        className: `${I} mt-2`,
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
        className: I,
        onClick: () => h(new Set(x.map(C => C.id)), new Set(u.map(C => C.name))),
        children: "清除這些項目"
      })]
    }), m && g.data && v(Ut, {
      children: [v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: "最愛詩詞"
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", x.length, " 首，依收藏時間排序，最新收藏在前"]
          })]
        }), x.length === 0 ? o("p", {
          className: "px-4 py-4 text-sm text-[var(--dim)]",
          children: "還沒有最愛詩詞，瀏覽時點詩詞旁的愛心就能收藏。"
        }) : o("div", {
          className: aa,
          children: x.map(C => o(pl, {
            poem: C,
            onOpen: n,
            rowId: `poem-row-${C.id}`,
            highlighted: y && C.id === e,
            trailing: o("button", {
              type: "button",
              className: `${I} text-[var(--accent)]`,
              "aria-label": `移除最愛《${C.title}》`,
              onClick: () => d(C.id),
              children: "移除"
            })
          }, C.id))
        })]
      }), v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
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
          className: aa,
          children: u.map(C => o(Py, {
            poet: C,
            onOpen: i,
            rowId: `poet-row-${C.name}`,
            highlighted: w && C.name === a,
            trailing: o("button", {
              type: "button",
              className: `${I} text-[var(--accent)]`,
              "aria-label": `移除最愛詩人 ${C.name}`,
              onClick: () => f(C.name),
              children: "移除"
            })
          }, C.name))
        })]
      })]
    })]
  });
}
function ox({
  slug: t,
  onResolved: e,
  onBackHome: a
}) {
  let n = ft({
      queryKey: ["poem-link", t],
      queryFn: () => Ke.findPoemBySlug(t)
    }),
    i = n.data?.id;
  return tt(() => {
    if (i !== void 0) e(i);
  }, [i]), v("section", {
    className: "py-10 text-center",
    children: [n.isPending && o(ie, {}), n.error && o("div", {
      className: "mx-auto max-w-xl",
      children: o(_t, {
        message: `載入失敗：${n.error.message}`
      })
    }), n.data === null && v(Ut, {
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
function cx({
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
        href: Af,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
        className: "mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--on-accent)]",
        children: "鴻雁傳書 · 寫信給站長"
      })]
    })]
  });
}
function ux({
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
    [A, x] = O(!0),
    [b, u] = O(null),
    [p, y] = O(""),
    w = kt(null);
  tt(() => {
    u(null), y("");
  }, [t]);
  let C = ft({
      queryKey: ["poem", t, e],
      queryFn: () => Ke.getPoem({
        id: t,
        adminToken: e
      })
    }),
    S = C.data?.poem,
    E = Qt({
      mutationFn: z => q.generateTranslation({
        id: t,
        force: z,
        adminToken: e
      }),
      onSuccess: () => {
        y(""), h.invalidateQueries({
          queryKey: ["poem", t]
        }), h.invalidateQueries({
          queryKey: ["poems"]
        });
      },
      onError: z => y(`AI 譯文產生失敗：${z.message}`)
    }),
    N = !yt && S !== void 0 && S.translation.trim() === "" && S.aiTranslation.trim() === "" && S.original.trim() !== "";
  tt(() => {
    if (N && w.current !== t) w.current = t, E.mutate(!1);
  }, [N, t]);
  let M = ft({
      queryKey: ["poet", S?.poet ?? "", e],
      queryFn: () => Ke.getPoet({
        name: S?.poet ?? "",
        adminToken: e
      }),
      enabled: S !== void 0
    }).data?.poems ?? [],
    F = M.findIndex(z => z.id === t),
    j = F > 0 ? M[F - 1] : void 0,
    R = F >= 0 && F < M.length - 1 ? M[F + 1] : void 0;
  tt(() => {
    if (!yt || !S) return;
    let z = ct(S.title).trim(),
      K = cl(S.title, S.poet),
      le = window.location.pathname + K;
    if (window.location.pathname + window.location.search + window.location.hash !== le) window.history.replaceState(null, "", le);
    let ee = `${z}・${S.poet}｜詩詞酷`,
      D = ct(S.original).split(`
`).map(Kt => Kt.trim()).filter(Boolean).slice(0, 2).join("").slice(0, 80),
      ut = [S.dynasty, S.genre].filter(Boolean).join("・");
    wf({
      title: ee,
      description: `${z}（${S.poet}${ut ? `，${ut}` : ""}）：${D} 原文與白話譯文並排對照，生僻字附注音，附詩人背景說明。`,
      canonicalPath: K
    }), xf(ee);
  }, [S]);
  let gt = (S?.original ?? "").split(`
`),
    Pt = S ? S.translation.trim() ? S.translation : S.aiTranslation : "",
    te = S?.translation.trim() ? "manual" : S?.aiTranslation.trim() ? "ai" : null,
    At = Pt.split(`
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
        className: I,
        onClick: c,
        children: "← 回首頁"
      }), C.data?.isAdmin && o("button", {
        type: "button",
        className: I,
        onClick: () => n(t),
        children: "編輯這首"
      })]
    }), C.isPending && o(ie, {}), C.error && o("div", {
      className: "mt-4",
      children: o(_t, {
        message: C.error.message
      })
    }), S && v(Ut, {
      children: [v("div", {
        className: "mt-6 text-center",
        children: [v("div", {
          className: "flex items-center justify-center gap-1",
          children: [o("h1", {
            className: "font-poem min-w-0 text-4xl leading-snug font-black [overflow-wrap:anywhere]",
            children: o(Tf, {
              text: S.title,
              showRuby: A
            })
          }), o(kf, {
            poemId: S.id,
            title: ct(S.title),
            iconClassName: "h-7 w-7"
          })]
        }), v("div", {
          className: "mt-1 flex items-center justify-center gap-0.5",
          children: [v("button", {
            type: "button",
            onClick: () => a(S.poet, ct(S.title)),
            className: "font-poem text-lg text-[var(--dim)] underline decoration-[var(--gold)] underline-offset-4",
            "aria-label": `查看詩人 ${S.poet}`,
            children: [S.dynasty ? `${S.dynasty} · ` : "", S.poet]
          }), o(Ko, {
            name: S.poet
          })]
        }), v("div", {
          className: "mt-3 flex flex-wrap justify-center gap-1.5",
          children: [S.genre && o(Xt, {
            children: S.genre
          }), o(Xt, {
            children: qa(S.gender)
          }), S.status === "draft" && o(Xt, {
            tone: "accent",
            children: "草稿"
          }), v(Xt, {
            children: ["更新於 ", Zy(S.updatedAt)]
          })]
        })]
      }), v("div", {
        className: "mt-6 flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3",
        children: [o("span", {
          className: "text-sm text-[var(--dim)]",
          children: "字體大小"
        }), o("button", {
          type: "button",
          className: I,
          "aria-label": "縮小字體",
          onClick: () => g(Math.max(16, m - 2)),
          children: "A−"
        }), o("button", {
          type: "button",
          className: I,
          "aria-label": "放大字體",
          onClick: () => g(Math.min(32, m + 2)),
          children: "A＋"
        }), o("button", {
          type: "button",
          className: I,
          "aria-pressed": A,
          onClick: () => x(!A),
          children: A ? "隱藏注音" : "顯示注音"
        }), C.data?.isAdmin && te === "ai" && o("button", {
          type: "button",
          className: I,
          disabled: E.isPending,
          onClick: () => E.mutate(!0),
          children: E.isPending ? "重新產生中…" : "重新產生 AI 譯文"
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
            children: [gt.map((z, K) => z.trim() === "" ? o("div", {
              className: "h-4"
            }, K) : o("button", {
              type: "button",
              onClick: () => u(b === K ? null : K),
              "aria-label": `原文第 ${K + 1} 行：${ct(z)}`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${b === K ? "bg-[var(--accent)]/25 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: o(Tf, {
                text: z,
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
            children: ["白話譯文", te === "manual" && o(Xt, {
              tone: "gold",
              children: "自行維護"
            }), te === "ai" && o(Xt, {
              tone: "accent",
              children: "AI 產生"
            })]
          }), E.isPending && !Pt && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "這首尚無自備譯文，正在請 AI 即時產生白話譯文…"
          }), p && v("div", {
            className: "mt-4",
            children: [o(_t, {
              message: p
            }), o("button", {
              type: "button",
              className: `${I} mt-2`,
              onClick: () => E.mutate(!1),
              children: "再試一次"
            })]
          }), Pt && o("div", {
            className: "mt-3",
            style: {
              fontSize: Math.max(16, m - 2),
              lineHeight: T
            },
            children: At.map((z, K) => z.trim() === "" ? o("div", {
              className: "h-4"
            }, K) : o("button", {
              type: "button",
              onClick: () => u(b === K ? null : K),
              "aria-label": `譯文第 ${K + 1} 行`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${b === K ? "bg-[var(--accent)]/15 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: z
            }, K))
          }), te === "ai" && S.aiGeneratedAt && v("p", {
            className: "mt-3 text-xs text-[var(--dim)]",
            children: ["AI 譯文產生於 ", Zy(S.aiGeneratedAt), "，僅供參考；後台可改為自行維護的譯文。"]
          }), !Pt && !E.isPending && !p && o("p", {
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
        children: [j && v("button", {
          type: "button",
          className: I,
          onClick: () => i(j.id),
          "aria-label": `上一首《${j.title}》`,
          children: ["← 上一首《", j.title, "》"]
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
          className: I,
          onClick: c,
          children: "← 回首頁"
        }), R && v("button", {
          type: "button",
          className: I,
          onClick: () => i(R.id),
          "aria-label": `下一首《${R.title}》`,
          children: ["下一首《", R.title, "》→"]
        })]
      })]
    })]
  });
}
function dx({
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
      queryFn: () => q.adminStatus({
        adminToken: t
      })
    });
  if (f.isPending) return o(ie, {});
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
  if (!m) return o(fx, {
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
      children: [["dashboard", "儀表板"], ["poems", "詩詞維護"], ["poets", "詩人維護"], ["site", "網站維護"], ["account", "帳號設定"]].map(([A, x]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": a === A,
        onClick: () => n(A),
        className: `rounded-full px-0.5 py-1.5 text-xs whitespace-nowrap sm:px-4 sm:text-sm ${a === A ? "border border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--dim)]"}`,
        children: x
      }, A))
    }), a === "dashboard" && o(Hy, {
      adminToken: t,
      onOpenPoem: r
    }), a === "poems" && o(mx, {
      adminToken: t,
      state: i,
      setState: l,
      highlightPoemId: s,
      onOpenPoem: r,
      onEdit: c
    }), a === "poets" && o(px, {
      adminToken: t
    }), a === "site" && v("div", {
      className: "mt-4 space-y-4",
      children: [o(gx, {
        adminToken: t
      }), o(Ly, {
        adminToken: t
      })]
    }), a === "account" && o(vx, {
      adminToken: t,
      setAdminToken: e,
      isOwner: g
    })]
  });
}
function fx({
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
      mutationFn: () => q.setupAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    A = Qt({
      mutationFn: () => q.loginAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    x = Qt({
      mutationFn: () => q.resetAdmin({}),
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
          className: bt,
          autoComplete: "username",
          value: n,
          onChange: u => i(dy(u.target.value))
        })]
      }), o(Ls, {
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
      }), !t && o(Ls, {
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
      children: o(Hs, {
        label: "忘記密碼？由擁有者重置後台帳密",
        confirmLabel: "確定重置？舊帳密與所有登入都會失效，再按一次確認",
        className: "text-sm text-[var(--dim)] underline underline-offset-4",
        disabled: x.isPending,
        onConfirm: () => x.mutate()
      })
    })]
  });
}
function mx({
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
      selectedStrokes: x
    } = e,
    b = D => a(ut => ({
      ...ut,
      ...D
    })),
    u = D => b({
      mode: D
    }),
    p = D => b({
      keywordDraft: D
    }),
    y = D => b({
      keyword: D
    }),
    w = D => b({
      statusFilter: D
    }),
    C = D => b({
      translationSourceFilter: D
    }),
    S = D => b({
      searched: D
    }),
    E = D => b({
      selectedDynasty: D
    }),
    N = D => b({
      selectedPoet: D
    }),
    G = D => b({
      selectedStrokes: D
    }),
    [M, F] = O(""),
    j = ft({
      queryKey: ["adminPoems", d, f, h, t],
      queryFn: () => q.listPoems({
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
      queryFn: () => q.listPoets({
        adminToken: t
      }),
      enabled: r === "poets"
    }),
    gt = ft({
      queryKey: ["poet", A, t],
      queryFn: () => q.getPoet({
        name: A,
        adminToken: t
      }),
      enabled: r === "poets" && A !== ""
    }),
    Pt = ft({
      queryKey: ["strokes", t],
      queryFn: () => q.browseStrokes({
        adminToken: t
      }),
      enabled: r === "strokes"
    }),
    te = Qt({
      mutationFn: D => q.deletePoem({
        id: D,
        adminToken: t
      }),
      onSuccess: () => {
        F("已刪除。"), s.invalidateQueries();
      },
      onError: D => F(`刪除失敗：${D.message}`)
    }),
    At = Dn(n === null ? null : `admin-poem-${n}`, [j.data, gt.data, Pt.data]),
    T = D => h === "all" || (h === "manual" ? D.hasTranslation : h === "ai" ? !D.hasTranslation && D.hasAiTranslation : !D.hasTranslation && !D.hasAiTranslation),
    z = h === "manual" ? "自行維護" : h === "ai" ? "AI 譯文" : h === "none" ? "尚無譯文" : "",
    K = D => D.map(ut => o(pl, {
      poem: ut,
      onOpen: i,
      showFavorite: !1,
      rowId: `admin-poem-${ut.id}`,
      highlighted: At && ut.id === n,
      trailing: v("div", {
        className: "flex shrink-0 flex-wrap gap-1 min-[520px]:flex-col min-[520px]:justify-center",
        children: [o("button", {
          type: "button",
          className: I,
          "aria-label": `編輯《${ut.title}》`,
          onClick: () => l(ut.id),
          children: "編輯"
        }), o(Hs, {
          label: "刪除",
          confirmLabel: "確定刪除？",
          ariaLabel: `刪除《${ut.title}》`,
          className: `${I} text-[var(--accent)]`,
          disabled: te.isPending,
          onConfirm: () => te.mutate(ut.id)
        })]
      })
    }, ut.id)),
    le = (Pt.data?.groups ?? []).map(D => ({
      ...D,
      poems: D.poems.filter(T)
    })),
    Dt = le.find(D => D.strokes === x) ?? le[0] ?? null,
    ee = (gt.data?.poems ?? []).filter(T);
  return v("div", {
    className: "mt-4",
    children: [o("div", {
      className: "flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "後台找詩詞方式",
      children: [["search", "關鍵字搜尋"], ["poets", "詩人列表"], ["strokes", "筆畫檢索"]].map(([D, ut]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": r === D,
        onClick: () => u(D),
        className: `rounded-full px-3 py-1.5 text-sm ${r === D ? "bg-[var(--surface-2)] font-medium text-[var(--text)]" : "text-[var(--dim)]"}`,
        children: ut
      }, D))
    }), v("div", {
      className: "mt-3 flex flex-wrap items-center gap-2",
      children: [o("span", {
        className: "text-sm font-medium text-[var(--text)]",
        children: "白話譯文"
      }), v("select", {
        "aria-label": "白話譯文來源篩選",
        className: `${bt} min-w-0 flex-1 basis-40 sm:w-auto sm:flex-none`,
        value: h,
        onChange: D => C(D.target.value),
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
        children: ["只顯示", h === "manual" ? "自行維護譯文" : z, "的詩詞，三種找法都適用"]
      })]
    }), M && o("p", {
      role: "status",
      className: "mt-2 text-sm text-[var(--gold)]",
      children: M
    }), r === "search" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Qo,
        children: [o("p", {
          className: Fs,
          children: "搜尋條件"
        }), v("form", {
          className: "mt-3 flex flex-wrap gap-2",
          onSubmit: D => {
            D.preventDefault(), y(c), S(!0);
          },
          children: [o("input", {
            ...{
              name: "keyword",
              maxLength: 200
            },
            "aria-label": "後台搜尋關鍵字",
            className: `${bt} min-w-0 flex-1 basis-48`,
            placeholder: "搜尋詩名、詩人、種類或內文",
            value: c,
            onChange: D => p(Ts(D.target.value))
          }), v("select", {
            "aria-label": "狀態篩選",
            className: `${bt} min-w-0 flex-1 basis-32 sm:w-auto sm:flex-none`,
            value: f,
            onChange: D => w(D.target.value),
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
            className: I,
            onClick: () => {
              p(""), y(""), S(!0);
            },
            children: "顯示全部"
          })]
        })]
      }), !m && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "後台一開始不載入全部詩詞，請先搜尋，或用詩人列表／筆畫檢索找詩詞再編輯。"
      }), m && j.isPending && o(ie, {}), j.error && o(_t, {
        message: j.error.message
      }), j.data && v("div", {
        className: `${ea} mt-5`,
        children: [v("p", {
          className: `${pa} text-sm text-[var(--dim)]`,
          children: ["共 ", j.data.total, " 首", h !== "all" && `（${z}）`, j.data.total > j.data.poems.length && `，顯示前 ${j.data.poems.length} 首，請縮小搜尋範圍`]
        }), j.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: K(j.data.poems)
        })]
      })]
    }), r === "poets" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Qo,
        children: [o("p", {
          className: Fs,
          children: "選擇朝代"
        }), R.isPending && o(ie, {}), R.error && o("div", {
          className: "mt-3",
          children: o(_t, {
            message: `載入失敗：${R.error.message}`
          })
        }), R.data && (R.data.poets.length === 0 ? o("p", {
          className: "mt-3 text-sm text-[var(--dim)]",
          children: "目前還沒有詩人資料。"
        }) : o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: [...Pe.filter(D => R.data.poets.some(ut => ut.dynasty === D)).map(D => ({
            key: D,
            label: D
          })), ...(R.data.poets.some(D => !D.dynasty) ? [{
            key: "",
            label: "未分類"
          }] : [])].map(({
            key: D,
            label: ut
          }) => {
            let Kt = R.data.poets.filter(dt => dt.dynasty === D);
            return v("button", {
              type: "button",
              onClick: () => {
                E(D), N("");
              },
              "aria-pressed": g === D,
              className: `rounded-[var(--radius)] border px-3 py-2 text-left ${g === D ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)]"}`,
              children: [o("span", {
                className: "font-poem font-bold",
                children: ut
              }), v("span", {
                className: "ml-2 text-xs text-[var(--dim)]",
                children: [Kt.length, " 位詩人 ·", " ", Kt.reduce((dt, Qe) => dt + Qe.poemCount, 0), " 首"]
              })]
            }, D || "unknown");
          })
        })), g !== null && R.data && v(Ut, {
          children: [v("p", {
            className: `${Fs} mt-5`,
            children: ["選擇", g || "未分類", "詩人"]
          }), o("div", {
            className: "mt-3 flex flex-wrap gap-2",
            children: R.data.poets.filter(D => D.dynasty === g).map(D => v("button", {
              type: "button",
              onClick: () => N(D.name),
              "aria-pressed": A === D.name,
              className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${A === D.name ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
              children: [D.name, v("span", {
                className: "ml-1 text-xs text-[var(--dim)]",
                children: ["收錄 ", D.poemCount, " 首"]
              })]
            }, D.name))
          })]
        })]
      }), g === null && R.data && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "先選朝代，再選該朝代的詩人，就會顯示他的詩詞。"
      }), g !== null && !A && v("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: ["已選", g || "未分類", "，請再選一位詩人查看他的詩詞。"]
      }), A && gt.isPending && o(ie, {}), gt.error && o("div", {
        className: "mt-4",
        children: o(_t, {
          message: gt.error.message
        })
      }), A && gt.data && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [v("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: [g ? `${g} · ` : "", A]
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", ee.length, " 首", h !== "all" && `（${z}）`]
          })]
        }), gt.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "這位詩人目前還沒有詩詞。"
          })
        }) : ee.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: K(ee)
        })]
      })]
    }), r === "strokes" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: Qo,
        children: [o("p", {
          className: Fs,
          children: "選擇筆畫"
        }), Pt.isPending && o(ie, {}), o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: le.map(D => v("button", {
            type: "button",
            onClick: () => G(D.strokes),
            "aria-pressed": Dt?.strokes === D.strokes,
            className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${Dt?.strokes === D.strokes ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
            children: [D.strokes === null ? "未知筆畫" : `${D.strokes} 畫`, v("span", {
              className: "ml-1 text-xs text-[var(--dim)]",
              children: [D.poems.length, " 首"]
            })]
          }, D.strokes ?? "unknown"))
        })]
      }), Dt && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: Dt.strokes === null ? "未知筆畫" : `首字 ${Dt.strokes} 畫`
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", Dt.poems.length, " 首", h !== "all" && `（${z}）`]
          })]
        }), Dt.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: K(Dt.poems)
        })]
      })]
    })]
  });
}
function px({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(null),
    [i, l] = O(""),
    [s, r] = O(""),
    [c, d] = O(""),
    f = ft({
      queryKey: ["poets", t],
      queryFn: () => q.listPoets({
        adminToken: t
      })
    }),
    h = f.data?.poets ?? [],
    m = h.filter(b => {
      if (s === "__unknown__" && b.dynasty) return !1;
      if (s && s !== "__unknown__" && b.dynasty !== s) return !1;
      if (c && b.gender !== c) return !1;
      return !0;
    }),
    g = s !== "" || c !== "",
    A = Pe.filter(b => h.some(u => u.dynasty === b)),
    x = h.filter(b => !b.dynasty).length;
  return v("div", {
    className: "mt-4",
    children: [o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "先選朝代、性別縮小範圍，再點「編輯」修改朝代、性別、背景備註或筆畫修正。"
    }), v("div", {
      className: `${Qo} mt-3`,
      children: [o("p", {
        className: Fs,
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
            className: bt,
            value: s,
            onChange: b => {
              r(b.target.value), n(null);
            },
            children: [v("option", {
              value: "",
              children: ["全部朝代（", h.length, " 位）"]
            }), A.map(b => v("option", {
              value: b,
              children: [b, "（", h.filter(u => u.dynasty === b).length, " 位）"]
            }, b)), x > 0 && v("option", {
              value: "__unknown__",
              children: ["未分類（", x, " 位）"]
            })]
          })]
        }), v("div", {
          children: [o("label", {
            htmlFor: "admin-poets-gender",
            className: jt,
            children: "性別"
          }), v("select", {
            id: "admin-poets-gender",
            className: bt,
            value: c,
            onChange: b => {
              d(b.target.value), n(null);
            },
            children: [o("option", {
              value: "",
              children: "全部性別"
            }), ["male", "female", "unknown"].map(b => v("option", {
              value: b,
              children: [qa(b), "（", h.filter(u => u.gender === b).length, " 位）"]
            }, b))]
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
    }), f.isPending && o(ie, {}), f.error && o("div", {
      className: "mt-3",
      children: o(_t, {
        message: f.error.message
      })
    }), f.data && m.length === 0 && o("div", {
      className: "mt-5",
      children: o(ta, {
        children: "沒有符合這個朝代與性別組合的詩人，請換個條件或清除篩選。"
      })
    }), m.length > 0 && o("div", {
      className: `${ea} mt-5`,
      children: o("div", {
        className: aa,
        children: m.map(b => v("div", {
          className: "border-b border-[var(--border)] py-3",
          children: [v("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
              children: b.name
            }), o(Xt, {
              children: b.dynasty || "未分類"
            }), o(Xt, {
              children: qa(b.gender)
            }), v(Xt, {
              tone: "gold",
              children: ["收錄 ", b.poemCount, " 首"]
            }), o("button", {
              type: "button",
              className: `${I} ml-auto`,
              "aria-label": `編輯詩人 ${b.name}`,
              onClick: () => n(a === b.name ? null : b.name),
              children: a === b.name ? "收起" : "編輯"
            })]
          }), b.note && a !== b.name && o("p", {
            className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
            children: b.note
          }), a === b.name && o(hx, {
            poet: b,
            adminToken: t,
            onDone: u => {
              l(u), n(null), e.invalidateQueries();
            }
          })]
        }, b.name))
      })
    })]
  });
}
function hx({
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
    x = ri(n || t.name),
    b = Qt({
      mutationFn: () => q.savePoet({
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
      mutationFn: () => q.deletePoetRecord({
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
      b.mutate();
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
        className: bt,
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
        className: bt,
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
        className: bt,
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
        children: ["首字筆畫修正（自動判斷：", x.strokes !== null ? `「${x.char}」${x.strokes} 畫` : "查無資料", "）"]
      }), o("input", {
        id: `poet-strokes-${t.name}`,
        ...{
          name: "strokeOverride",
          type: "number",
          step: 1,
          min: 1,
          max: 60
        },
        className: bt,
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
        className: bt,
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
        disabled: b.isPending,
        children: b.isPending ? "儲存中…" : "儲存詩人資料"
      }), o(Hs, {
        label: "清除詩人資料",
        confirmLabel: "確定清除？作品保留，詩人回到未分類",
        className: `${I} text-[var(--accent)]`,
        disabled: u.isPending,
        onConfirm: () => u.mutate()
      })]
    })]
  });
}
function gx({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(""),
    [i, l] = O(""),
    s = ft({
      queryKey: ["translation-coverage", t],
      queryFn: () => q.listPoems({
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
          let A = await q.backfillAiTranslations({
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
        className: I,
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
function vx({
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
      mutationFn: () => q.changeAdminPassword({
        adminToken: t,
        currentPassword: i,
        newPassword: s
      }),
      onSuccess: b => {
        e(b.token), l(""), r(""), d(""), g("密碼已變更，其他裝置的登入已失效。"), h("");
      },
      onError: b => h(b.message)
    }),
    x = Qt({
      mutationFn: () => q.logoutAdmin({
        adminToken: t
      }),
      onSuccess: () => {
        e(""), n.invalidateQueries();
      },
      onError: b => h(b.message)
    });
  return v("div", {
    className: "mt-4 max-w-md space-y-6",
    children: [v("form", {
      className: "space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      onSubmit: b => {
        if (b.preventDefault(), !i) return h("請輸入目前密碼");
        if (s.length < 8) return h("新密碼至少需要 8 個字元");
        if (s !== c) return h("兩次輸入的新密碼不一致");
        A.mutate();
      },
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "變更密碼"
      }), o(Ls, {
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
      }), o(Ls, {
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
      }), o(Ls, {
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
        className: I,
        disabled: x.isPending,
        onClick: () => x.mutate(),
        children: "登出後台"
      }), a && o("p", {
        className: "mt-3 text-sm text-[var(--dim)]",
        children: "你是網站擁有者：若忘記密碼，登出後可在登入畫面使用「重置後台帳密」。"
      })]
    })]
  });
}
function $y(t) {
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
function yx(t, e) {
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
function bx({
  id: t,
  adminToken: e,
  onDone: a,
  onCancel: n
}) {
  let i = ft({
    queryKey: ["poem", t, e],
    queryFn: () => q.getPoem({
      id: t ?? 0,
      adminToken: e
    }),
    enabled: t !== null
  });
  if (t !== null && i.isPending) return o(ie, {});
  if (t !== null && i.error) return v("div", {
    className: "py-6",
    children: [o(_t, {
      message: i.error.message
    }), o("button", {
      type: "button",
      className: `${I} mt-3`,
      onClick: n,
      children: "回後台"
    })]
  });
  return o(Ax, {
    id: t,
    initial: i.data?.poem ?? null,
    adminToken: e,
    onDone: a,
    onCancel: n
  });
}
function Ax({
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
    [A, x] = O(e?.poetNote ?? ""),
    [b, u] = O(e?.genre ?? ""),
    [p, y] = O(e !== null),
    [w, C] = O(e?.status ?? "published"),
    [S, E] = O(e?.original ?? ""),
    [N, G] = O(e?.translation ?? ""),
    [M, F] = O("manual"),
    [j, R] = O(e?.note ?? ""),
    [gt, Pt] = O(e?.titleStrokeOverride ? String(e.titleStrokeOverride) : ""),
    [te, At] = O(""),
    [T, z] = O(""),
    [K, le] = O(!1),
    [Dt, ee] = O(null),
    D = kt(null),
    ut = kt(null),
    [Kt, dt] = O(null),
    Qe = () => {
      let _ = D.current;
      if (!_) return;
      let {
        selectionStart: et,
        selectionEnd: P
      } = _;
      if (et === P) {
        dt(null);
        return;
      }
      let he = _.value.slice(et, P),
        se = he.trim();
      if (!(/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(se) || !("error" in $y(se)))) {
        dt(null);
        return;
      }
      let St = _.getBoundingClientRect(),
        _e = yx(_, et),
        Qa = St.left + _e.left - _.scrollLeft,
        Ze = St.top + _e.top - _.scrollTop;
      if (Ze < St.top - _e.lineHeight || Ze > St.bottom || Ze < 0 || Ze > window.innerHeight) {
        dt(null);
        return;
      }
      let Jt = 110,
        Tn = Math.min(Math.max(Qa, Jt + 8), window.innerWidth - Jt - 8),
        Vo = Ze > 72 ? Ze - 52 : Ze + _e.lineHeight + 8;
      rt(), dt({
        start: et,
        end: P,
        text: he,
        left: Tn,
        top: Vo
      });
    },
    ui = kt(Qe);
  ui.current = Qe;
  let k = kt(null),
    rt = () => {
      if (k.current !== null) window.clearTimeout(k.current), k.current = null;
    };
  tt(() => {
    let _ = () => {
      if (document.activeElement === D.current) ui.current();
    };
    return document.addEventListener("selectionchange", _), window.addEventListener("scroll", _, !0), window.addEventListener("resize", _), () => {
      document.removeEventListener("selectionchange", _), window.removeEventListener("scroll", _, !0), window.removeEventListener("resize", _);
    };
  }, []);
  let Ka = kt(e?.poet ?? ""),
    na = ft({
      queryKey: ["poets", a],
      queryFn: () => q.listPoets({
        adminToken: a
      })
    }).data?.poets ?? [];
  tt(() => {
    let _ = c.trim();
    if (!_ || Ka.current === _) return;
    let et = na.find(P => P.name === _);
    if (et) Ka.current = _, h(et.dynasty), g(et.gender), x(et.note), z(`已帶入詩人「${_}」的資料：${et.dynasty || "朝代未分類"} · ${qa(et.gender)}，可再修改。`);
  }, [c, na]);
  let Nt = zn(() => gy(s, S), [s, S]);
  tt(() => {
    if (!p && Nt) u(Nt);
  }, [Nt, p]);
  let ha = ri(s),
    Ye = S.split(`
`).filter(_ => _.trim()).length,
    Nn = N.split(`
`).filter(_ => _.trim()).length,
    di = Qt({
      mutationFn: () => q.savePoem({
        id: t,
        adminToken: a,
        title: s.trim(),
        poet: c.trim(),
        genre: b.trim(),
        status: w,
        original: S,
        translation: N,
        translationSource: M,
        note: j,
        titleStrokeOverride: gt ? Number(gt) : null,
        poetDynasty: f,
        poetGender: m,
        poetNote: A
      }),
      onSuccess: _ => {
        l.invalidateQueries(), n(_.id);
      },
      onError: _ => At(`儲存失敗：${_.message}`)
    }),
    Ve = Qt({
      mutationFn: () => q.deletePoem({
        id: t ?? 0,
        adminToken: a
      }),
      onSuccess: () => {
        l.invalidateQueries(), n(null);
      },
      onError: _ => At(`刪除失敗：${_.message}`)
    }),
    kn = (_, et, P, he, se) => {
      let Rt = `[${P}|${he}]`;
      E(St => St.slice(_, et) === se ? St.slice(0, _) + Rt + St.slice(et) : St), At(""), dt(null), z(`已標註「${P}」的注音「${he}」，生成 ${Rt}。`), requestAnimationFrame(() => {
        let St = D.current;
        if (!St) return;
        St.focus();
        let _e = _ + Rt.length;
        St.setSelectionRange(_e, _e);
      });
    },
    fi = async _ => {
      let et = D.current;
      if (!et || K) return;
      let P = _?.start ?? et.selectionStart,
        he = _?.end ?? et.selectionEnd;
      if (P === he) {
        At("請先在原文中選取反白一個詞（例如：漢中），再按「標註選取文字」。");
        return;
      }
      let se = S.slice(P, he);
      if (_ && se !== _.text) {
        dt(null), At("原文已變更，請重新選取要標註的詞。");
        return;
      }
      let Rt = se.trim(),
        St = $y(Rt);
      if (!("error" in St)) {
        let Jt = se.indexOf(Rt);
        kn(P + Jt, P + Jt + Rt.length, St.base, St.reading, Rt);
        return;
      }
      if (!/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(Rt)) {
        At("請選取純漢字的詞（例如：漢中），或選取已手打的「漢字＋注音」（例如：鸛ㄍㄨㄢˋ）。");
        return;
      }
      let _e = S.lastIndexOf(`
`, P - 1) + 1,
        Qa = S.indexOf(`
`, he),
        Ze = S.slice(_e, Qa === -1 ? S.length : Qa);
      le(!0), At(""), z(`正在為「${Rt}」產生注音…`);
      try {
        let Jt = await q.generateZhuyin({
          text: Rt,
          context: Ze,
          adminToken: a
        });
        if (D.current && S.slice(P, he) !== se) {
          dt(null), At("原文已變更，請重新選取要標註的詞。"), z("");
          return;
        }
        let Tn = se.indexOf(Rt);
        kn(P + Tn, P + Tn + Rt.length, Jt.text, Jt.zhuyin, Rt);
      } catch (Jt) {
        dt(null), z(""), At(Jt instanceof Error ? Jt.message : "注音產生失敗，請再試一次。");
      } finally {
        le(!1);
      }
    },
    ga = () => {
      dt(null), E(ct(S)), z("已清除原文中的全部注音標記。");
    },
    qs = () => {
      if (e?.aiTranslation) G(e.aiTranslation), F("ai"), z("已把 AI 譯文填入欄位，來源標示為 AI 產生，儲存後仍是 AI 譯文；若大幅改寫，可在譯文欄位下方改選「自行維護」再儲存。");
    },
    On = Qt({
      mutationFn: _ => q.generateFormTranslation({
        title: _.title.trim(),
        poet: _.poet.trim(),
        genre: _.genre.trim(),
        original: _.original,
        adminToken: a
      }),
      onSuccess: (_, et) => {
        G(_.translation), F("ai");
        let P = (D.current?.value ?? et.original) !== et.original || (ut.current?.value ?? et.translation) !== et.translation;
        ee({
          kind: "info",
          text: P ? `已取得 AI 白話譯文（${_.lineCount} 行）並填入上方欄位；產生期間原文或譯文有更動，請對照檢查後再儲存。來源已標示為 AI 產生，儲存後仍是 AI 譯文。` : `已取得 AI 白話譯文（${_.lineCount} 行）並填入上方欄位，請檢查後再儲存；來源已標示為 AI 產生，儲存後仍是 AI 譯文，不會變成自備譯文。`
        });
      },
      onError: _ => ee({
        kind: "error",
        text: `取得 AI 白話譯文失敗：${_.message}`
      })
    }),
    js = () => {
      if (On.isPending) return;
      if (!S.replace(/<br\s*\/?>/gi, "").trim()) {
        ee({
          kind: "error",
          text: "請先貼上原文，再取得 AI 白話譯文。"
        }), D.current?.focus();
        return;
      }
      ee({
        kind: "info",
        text: "正在依目前原文產生 AI 白話譯文，長詩可能需要一點時間…"
      }), On.mutate({
        title: s,
        poet: c,
        genre: b,
        original: S,
        translation: N
      });
    };
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black [overflow-wrap:anywhere]",
      children: t === null ? "新增詩詞" : `編輯《${ct(e?.title ?? "")}》`
    }), v("form", {
      className: "mt-5 space-y-4",
      onSubmit: _ => {
        if (_.preventDefault(), !s.trim()) return At("請輸入詩名");
        if (!c.trim()) return At("請輸入詩人");
        At(""), di.mutate();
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
            className: bt,
            placeholder: "例如：靜夜思、登高",
            value: s,
            onChange: _ => r(_.target.value)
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
              className: bt,
              placeholder: "例如：五言絕句、七言律詩、小令、現代詩",
              list: "genre-options",
              value: b,
              onChange: _ => {
                u(_.target.value), y(!0);
              }
            }), o("datalist", {
              id: "genre-options",
              children: Os.map(_ => o("option", {
                value: _
              }, _))
            }), o("button", {
              type: "button",
              className: `${I} shrink-0`,
              onClick: () => {
                if (Nt) u(Nt), y(!1), z(`已依原文判斷種類為「${Nt}」。`);else z("目前原文不足以判斷種類，請先貼上原文。");
              },
              children: "自動判斷"
            })]
          }), v("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: ["貼上原文後自動判斷，可修改；詞依字數分小令（58 字以內）、中調（59–90 字）、長調（91 字以上）。", Nt && b !== Nt && `依原文判斷為「${Nt}」，目前填的是「${b || "（空白）"}」。`]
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
              className: bt,
              placeholder: "例如：李白",
              list: "poet-options",
              value: c,
              onChange: _ => d(_.target.value)
            }), o("datalist", {
              id: "poet-options",
              children: na.map(_ => v("option", {
                value: _.name,
                children: [_.dynasty, " · ", qa(_.gender)]
              }, _.name))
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
              className: bt,
              value: f,
              onChange: _ => h(_.target.value),
              children: [o("option", {
                value: "",
                children: "未分類"
              }), Pe.map(_ => o("option", {
                value: _,
                children: _
              }, _))]
            })]
          }), v("div", {
            children: [o("label", {
              htmlFor: "poem-gender",
              className: jt,
              children: "性別"
            }), v("select", {
              id: "poem-gender",
              className: bt,
              value: m,
              onChange: _ => g(_.target.value),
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
            className: bt,
            rows: 2,
            placeholder: "字號、生平、詩風等，例如：字太白，號青蓮居士，世稱詩仙。",
            value: A,
            onChange: _ => x(_.target.value)
          })]
        })]
      }), v("div", {
        className: "grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [o("div", {
            className: Wy,
            children: v("label", {
              htmlFor: "poem-original",
              className: "min-w-0 text-sm font-medium",
              children: ["原文（", Ye, " 行）"]
            })
          }), o("textarea", {
            id: "poem-original",
            ref: D,
            ...{
              name: "original",
              maxLength: 30000
            },
            className: `${bt} font-poem h-72 leading-loose`,
            placeholder: `一行一句貼上原文，例如：
床前明月光，
疑是地上霜。`,
            value: S,
            onChange: _ => {
              if (E(_.target.value), dt(null), !On.isPending) ee(null);
            },
            onSelect: Qe,
            onMouseUp: Qe,
            onKeyUp: Qe,
            onScroll: Qe,
            onTouchEnd: () => {
              window.setTimeout(() => ui.current(), 50);
            },
            onBlur: _ => {
              if (K) return;
              if (_.relatedTarget instanceof HTMLElement && _.relatedTarget.dataset.selectionToolbar) return;
              rt(), k.current = window.setTimeout(() => {
                k.current = null, dt(null);
              }, 350);
            }
          }), o("p", {
            className: "mt-2 text-xs text-[var(--dim)]",
            children: "反白選取原文中的一個詞，選取處旁會浮出標註按鈕，按下就自動產生注音，不必捲到下方。"
          }), Kt && o("div", {
            className: "fixed z-50 -translate-x-1/2",
            style: {
              left: Kt.left,
              top: Kt.top
            },
            children: o("button", {
              type: "button",
              "data-selection-toolbar": "true",
              "aria-label": `標註選取文字「${Kt.text.trim()}」`,
              className: `${Gt} text-sm whitespace-nowrap shadow-lg`,
              disabled: K,
              onPointerDown: rt,
              onMouseDown: _ => _.preventDefault(),
              onClick: () => void fi({
                start: Kt.start,
                end: Kt.end,
                text: Kt.text
              }),
              children: K ? "產生注音中…" : `標註「${Kt.text.trim().length > 6 ? `${Kt.text.trim().slice(0, 6)}…` : Kt.text.trim()}」`
            })
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [v("div", {
            className: Wy,
            children: [v("label", {
              htmlFor: "poem-translation",
              className: "min-w-0 text-sm font-medium",
              children: ["白話譯文（", M === "ai" && N.trim() ? "AI 產生" : "自行維護", "，", Nn, " 行）"]
            }), o("div", {
              className: "flex flex-wrap justify-end gap-2",
              children: On.isPending ? o("button", {
                type: "button",
                className: `${Gt} text-sm whitespace-nowrap`,
                disabled: !0,
                children: "產生譯文中…"
              }) : N.trim() ? o(Hs, {
                label: "取得 AI 白話譯文",
                confirmLabel: "再按一次取代目前譯文",
                className: `${Gt} text-sm whitespace-nowrap`,
                onConfirm: js
              }) : o("button", {
                type: "button",
                className: `${Gt} text-sm whitespace-nowrap`,
                onClick: js,
                children: "取得 AI 白話譯文"
              })
            })]
          }), o("textarea", {
            id: "poem-translation",
            ref: ut,
            ...{
              name: "translation",
              maxLength: 30000
            },
            className: `${bt} h-72 leading-loose`,
            placeholder: "自己撰寫的譯文直接填這裡；或按上方「取得 AI 白話譯文」依目前原文產生譯文填入，儲存後仍標示 AI 譯文。留空時，讀者在檢索後會看到 AI 即時產生的白話譯文。",
            value: N,
            onChange: _ => {
              if (G(_.target.value), !_.target.value.trim()) F("manual");
            }
          }), N.trim() && v("div", {
            className: "mt-2 flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "text-sm text-[var(--dim)]",
              children: "譯文來源："
            }), o("button", {
              type: "button",
              "aria-pressed": M === "manual",
              className: M === "manual" ? `${Gt} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => F("manual"),
              children: "自行維護"
            }), o("button", {
              type: "button",
              "aria-pressed": M === "ai",
              className: M === "ai" ? `${Gt} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => F("ai"),
              children: "AI 產生"
            }), o("span", {
              className: "text-xs text-[var(--dim)]",
              children: M === "ai" ? "儲存後標示 AI 譯文；若已大幅改寫成自己的譯文，請改選自行維護。" : "儲存後標示自備譯文；若內容是從 AI 取得的，請改選 AI 產生。"
            })]
          }), Dt && o("p", {
            role: Dt.kind === "error" ? "alert" : "status",
            className: `mt-2 text-sm ${Dt.kind === "error" ? "text-[var(--accent)]" : "text-[var(--gold)]"}`,
            children: Dt.text
          })]
        })]
      }), Ye > 0 && Nn > 0 && Ye !== Nn && v("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: ["原文 ", Ye, " 行、譯文 ", Nn, " ", "行，行數不同，逐行對照時可能錯位。"]
      }), e?.aiTranslation && !N.trim() && v("div", {
        className: "flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: "這首目前顯示的是 AI 產生的譯文。"
        }), o("button", {
          type: "button",
          className: I,
          onClick: qs,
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
            onClick: () => void fi(),
            children: K ? "產生注音中…" : "標註選取文字"
          }), o("button", {
            type: "button",
            className: I,
            onClick: ga,
            children: "清除全部注音"
          })]
        }), S.includes("[") && v("div", {
          className: "on-ink-panel font-poem mt-3 rounded-[var(--radius)] bg-[var(--ink-panel)] p-4 leading-[2.15] text-[var(--ink-panel-text)] [overflow-wrap:anywhere]",
          children: [o("p", {
            className: "mb-1 text-xs tracking-[0.3em] text-[var(--gold)]",
            children: "預覽"
          }), S.split(`
`).map((_, et) => o("div", {
            children: o(Tf, {
              text: _ || " "
            })
          }, et))]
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
            className: `${bt} sm:flex-1`,
            rows: 3,
            placeholder: "寫作背景、賞析、版本說明等",
            value: j,
            onChange: _ => R(_.target.value)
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
              className: bt,
              value: w,
              onChange: _ => C(_.target.value),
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
              children: ["詩名首字筆畫修正（自動判斷：", ha.strokes !== null ? `「${ha.char}」${ha.strokes} 畫` : "查無資料", "）"]
            }), o("input", {
              id: "poem-stroke-override",
              ...{
                name: "titleStrokeOverride",
                type: "number",
                step: 1,
                min: 1,
                max: 60
              },
              className: bt,
              placeholder: "留空 = 自動判斷",
              value: gt,
              onChange: _ => Pt(_.target.value)
            })]
          })]
        })]
      }), T && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: T
      }), te && o(_t, {
        message: te
      }), v("div", {
        className: "flex flex-wrap gap-2 pb-safe",
        children: [o("button", {
          type: "submit",
          className: Gt,
          disabled: di.isPending,
          children: di.isPending ? "儲存中…" : t === null ? "新增詩詞" : "儲存修改"
        }), o("button", {
          type: "button",
          className: I,
          onClick: i,
          children: "取消"
        }), t !== null && o(Hs, {
          label: "刪除這首",
          confirmLabel: "確定刪除？無法復原，再按一次",
          className: `${I} ml-auto text-[var(--accent)]`,
          disabled: Ve.isPending,
          onConfirm: () => Ve.mutate()
        })]
      })]
    })]
  });
}
var eb = document.querySelector("[data-generated-space-root]");
if (!eb) throw Error("missing generated space root element");
of(eb).render(o(rc, {
  children: o(uc, {
    client: ve,
    children: o("div", {
      className: "hatch-space-root",
      "data-hatch-space-root": !0,
      children: o(tb, {})
    })
  })
}));

})();
