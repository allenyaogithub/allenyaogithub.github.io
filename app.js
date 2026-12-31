;(function () {

var db = Object.defineProperty;
var fb = (t, e, a) => {
  for (var n in e) db(t, n, {
    get: e[n],
    set: a[n],
    enumerable: !0,
    configurable: !0
  });
};
var Un = {};
fb(Un, {
  unstable_now: () => Ze,
  unstable_IdlePriority: () => us,
  unstable_ImmediatePriority: () => ds,
  unstable_LowPriority: () => fs,
  unstable_NormalPriority: () => Ln,
  unstable_Profiling: () => ip,
  unstable_UserBlockingPriority: () => ms,
  unstable_cancelCallback: () => ps,
  unstable_forceFrameRate: () => lp,
  unstable_getCurrentPriorityLevel: () => hs,
  unstable_next: () => rp,
  unstable_requestPaint: () => gs,
  unstable_runWithPriority: () => sp,
  unstable_scheduleCallback: () => qn,
  unstable_shouldYield: () => vs,
  unstable_wrapCallback: () => op
}, {
  unstable_now: US => Ze = US,
  unstable_IdlePriority: US => us = US,
  unstable_ImmediatePriority: US => ds = US,
  unstable_LowPriority: US => fs = US,
  unstable_NormalPriority: US => Ln = US,
  unstable_Profiling: US => ip = US,
  unstable_UserBlockingPriority: US => ms = US,
  unstable_cancelCallback: US => ps = US,
  unstable_forceFrameRate: US => lp = US,
  unstable_getCurrentPriorityLevel: US => hs = US,
  unstable_next: US => rp = US,
  unstable_requestPaint: US => gs = US,
  unstable_runWithPriority: US => sp = US,
  unstable_scheduleCallback: US => qn = US,
  unstable_shouldYield: US => vs = US,
  unstable_wrapCallback: US => op = US
});
var Me = class {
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
var mb = class extends Me {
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
  gi = new mb();
var pb = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
  },
  hb = class {
    #t = pb;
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
  ra = new hb();
function Uf(t) {
  setTimeout(t, 0);
}
var Wo = typeof window > "u" || "Deno" in globalThis;
function xt() {}
function Qf(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function bl(t) {
  return typeof t === "number" && t >= 0 && t !== 1 / 0;
}
function Vr(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function Ie(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function ne(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function Xr(t, e) {
  let {
    type: a = "all",
    exact: n,
    fetchStatus: i,
    predicate: l,
    queryKey: r,
    stale: s
  } = t;
  if (r) {
    if (n) {
      if (e.queryHash !== Al(r, e.options)) return !1;
    } else if (!zn(e.queryKey, r)) return !1;
  }
  if (a !== "all") {
    let c = e.isActive();
    if (a === "active" && !c) return !1;
    if (a === "inactive" && c) return !1;
  }
  if (typeof s === "boolean" && e.isStale() !== s) return !1;
  if (i && i !== e.state.fetchStatus) return !1;
  if (l && !l(e)) return !1;
  return !0;
}
function $r(t, e) {
  let {
    exact: a,
    status: n,
    predicate: i,
    mutationKey: l
  } = t;
  if (l) {
    if (!e.options.mutationKey) return !1;
    if (a) {
      if (sa(e.options.mutationKey) !== sa(l)) return !1;
    } else if (!zn(e.options.mutationKey, l)) return !1;
  }
  if (n && e.state.status !== n) return !1;
  if (i && !i(e)) return !1;
  return !0;
}
function Al(t, e) {
  return (e?.queryKeyHashFn || sa)(t);
}
function sa(t) {
  return JSON.stringify(t, (e, a) => Po(a) ? Object.keys(a).sort().reduce((n, i) => (n[i] = a[i], n), {}) : a);
}
function zn(t, e) {
  if (t === e) return !0;
  if (typeof t !== typeof e) return !1;
  if (t && e && typeof t === "object" && typeof e === "object") return Object.keys(e).every(a => zn(t[a], e[a]));
  return !1;
}
var gb = Object.prototype.hasOwnProperty;
function tc(t, e, a = 0) {
  if (t === e) return t;
  if (a > 500) return e;
  let n = Lf(t) && Lf(e);
  if (!n && !(Po(t) && Po(e))) return e;
  let l = (n ? t : Object.keys(t)).length,
    r = n ? e : Object.keys(e),
    s = r.length,
    c = n ? Array(s) : {},
    d = 0;
  for (let f = 0; f < s; f++) {
    let h = n ? f : r[f],
      m = t[h],
      g = e[h];
    if (m === g) {
      if (c[h] = m, n ? f < l : gb.call(t, h)) d++;
      continue;
    }
    if (m === null || g === null || typeof m !== "object" || typeof g !== "object") {
      c[h] = g;
      continue;
    }
    let A = tc(m, g, a + 1);
    if (c[h] = A, A === m) d++;
  }
  return l === s && d === l ? t : c;
}
function vi(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let a in t) if (t[a] !== e[a]) return !1;
  return !0;
}
function Lf(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function Po(t) {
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
function jf(t) {
  return new Promise(e => {
    ra.setTimeout(e, t);
  });
}
function xl(t, e, a) {
  if (typeof a.structuralSharing === "function") return a.structuralSharing(t, e);else if (a.structuralSharing !== !1) return tc(t, e);
  return e;
}
function Ir(t) {
  return t;
}
function Kf(t, e, a = 0) {
  let n = [...t, e];
  return a && n.length > a ? n.slice(1) : n;
}
function Yf(t, e, a = 0) {
  let n = [e, ...t];
  return a && n.length > a ? n.slice(0, -1) : n;
}
var Ja = Symbol();
function Zr(t, e) {
  if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
  if (!t.queryFn || t.queryFn === Ja) return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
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
function Cl() {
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
var Xf = Uf;
function vb() {
  let t = [],
    e = 0,
    a = s => {
      s();
    },
    n = s => {
      s();
    },
    i = Xf,
    l = s => {
      if (e) t.push(s);else i(() => {
        a(s);
      });
    },
    r = () => {
      let s = t;
      if (t = [], s.length) i(() => {
        n(() => {
          s.forEach(c => {
            a(c);
          });
        });
      });
    };
  return {
    batch: s => {
      let c;
      e++;
      try {
        c = s();
      } finally {
        if (e--, !e) r();
      }
      return c;
    },
    batchCalls: s => (...c) => {
      l(() => {
        s(...c);
      });
    },
    schedule: l,
    setNotifyFunction: s => {
      a = s;
    },
    setBatchNotifyFunction: s => {
      n = s;
    },
    setScheduler: s => {
      i = s;
    }
  };
}
var P = vb();
var yb = class extends Me {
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
  bi = new yb();
function bb(t) {
  return Math.min(1000 * 2 ** t, 30000);
}
function ec(t) {
  return (t ?? "online") === "online" ? bi.isOnline() : !0;
}
var Jr = class extends Error {
  constructor(t) {
    super("CancelledError");
    this.revert = t?.revert, this.silent = t?.silent;
  }
};
function Pr(t) {
  let e = !1,
    a = 0,
    n,
    i = Cl(),
    l = () => i.status !== "pending",
    r = b => {
      if (!l()) {
        let C = new Jr(b);
        m(C), t.onCancel?.(C);
      }
    },
    s = () => {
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
      n = C => {
        if (l() || d()) b(C);
      }, t.onPause?.();
    }).then(() => {
      if (n = void 0, !l()) t.onContinue?.();
    }),
    A = () => {
      if (l()) return;
      let b,
        C = a === 0 ? t.initialPromise : void 0;
      try {
        b = C ?? t.fn();
      } catch (u) {
        b = Promise.reject(u);
      }
      Promise.resolve(b).then(h).catch(u => {
        if (l()) return;
        let p = t.retry ?? (oa.isServer() ? 0 : 3),
          y = t.retryDelay ?? bb,
          x = typeof y === "function" ? y(a, u) : y,
          E = p === !0 || typeof p === "number" && a < p || typeof p === "function" && p(a, u);
        if (e || !E) {
          m(u);
          return;
        }
        a++, t.onFail?.(a, u), jf(x).then(() => d() ? void 0 : g()).then(() => {
          if (e) m(u);else A();
        });
      });
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: r,
    continue: () => (n?.(), i),
    cancelRetry: s,
    continueRetry: c,
    canStart: f,
    start: () => {
      if (f()) A();else g().then(A);
      return i;
    }
  };
}
var Wr = class {
  #t;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    if (this.clearGcTimeout(), bl(this.gcTime)) this.#t = ra.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime);
  }
  updateGcTime(t) {
    this.gcTime = Math.max(this.gcTime || 0, t ?? (oa.isServer() ? 1 / 0 : 300000));
  }
  clearGcTimeout() {
    if (this.#t !== void 0) ra.clearTimeout(this.#t), this.#t = void 0;
  }
};
function If(t) {
  return {
    onFetch: (e, a) => {
      let n = e.options,
        i = e.fetchOptions?.meta?.fetchMore?.direction,
        l = e.state.data?.pages || [],
        r = e.state.data?.pageParams || [],
        s = {
          pages: [],
          pageParams: []
        },
        c = 0,
        d = async () => {
          let f = !1,
            h = A => {
              Vf(A, () => e.signal, () => f = !0);
            },
            m = Zr(e.options, e.fetchOptions),
            g = async (A, b, C) => {
              if (f) return Promise.reject(e.signal.reason);
              if (b == null && A.pages.length) return Promise.resolve(A);
              let p = (() => {
                  let w = {
                    client: e.client,
                    queryKey: e.queryKey,
                    pageParam: b,
                    direction: C ? "backward" : "forward",
                    meta: e.options.meta
                  };
                  return h(w), w;
                })(),
                y = await m(p),
                {
                  maxPages: x
                } = e.options,
                E = C ? Yf : Kf;
              return {
                pages: E(A.pages, y, x),
                pageParams: E(A.pageParams, b, x)
              };
            };
          if (i && l.length) {
            let A = i === "backward",
              b = A ? Ab : $f,
              C = {
                pages: l,
                pageParams: r
              },
              u = b(n, C);
            s = await g(C, u, A);
          } else {
            let A = t ?? l.length;
            do {
              let b = c === 0 ? r[0] ?? n.initialPageParam : $f(n, s);
              if (c > 0 && b == null) break;
              s = await g(s, b), c++;
            } while (c < A);
          }
          return s;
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
function $f(t, {
  pages: e,
  pageParams: a
}) {
  let n = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
}
function Ab(t, {
  pages: e,
  pageParams: a
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
}
var Pf = class extends Wr {
  #t;
  #e;
  #a;
  #n;
  #l;
  #i;
  #s;
  #r;
  constructor(t) {
    super();
    this.#r = !1, this.#s = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#l = t.client, this.#n = this.#l.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = Jf(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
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
      ...this.#s,
      ...t
    }, t?._type) this.#t = t._type;
    if (this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
      let e = Jf(this.options);
      if (e.data !== void 0) this.setState(Zf(e.data, e.dataUpdatedAt)), this.#e = e;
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
    return this.observers.some(t => ne(t.options.enabled, this) !== !1);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) return !this.isActive();
    return this.options.queryFn === Ja || !this.isFetched();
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
    return !Vr(this.state.dataUpdatedAt, t);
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
        if (this.#i) if (this.#r || this.#u()) this.#i.cancel({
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
          get: () => (this.#r = !0, a.signal)
        });
      },
      i = () => {
        let c = Zr(this.options, e),
          f = (() => {
            let h = {
              client: this.#l,
              queryKey: this.queryKey,
              meta: this.meta
            };
            return n(h), h;
          })();
        if (this.#r = !1, this.options.persister) return this.options.persister(c, f, this);
        return c(f);
      },
      r = (() => {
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
    if ((this.#t === "infinite" ? If(this.options.pages) : this.options.behavior)?.onFetch(r, this), this.#a = this.state, this.state.fetchStatus === "idle" || this.state.fetchMeta !== r.fetchOptions?.meta) this.#o({
      type: "fetch",
      meta: r.fetchOptions?.meta
    });
    this.#i = Pr({
      initialPromise: e?.initialPromise,
      fn: r.fetchFn,
      onCancel: c => {
        if (c instanceof Jr && c.revert) this.setState({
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
      retry: r.options.retry,
      retryDelay: r.options.retryDelay,
      networkMode: r.options.networkMode,
      canRun: () => !0
    });
    try {
      let c = await this.#i.start();
      if (c === void 0) throw Error(`${this.queryHash} data is undefined`);
      return this.setData(c), this.#n.config.onSuccess?.(c, this), this.#n.config.onSettled?.(c, this.state.error, this), c;
    } catch (c) {
      if (c instanceof Jr) {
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
            ...Zf(t.data, t.dataUpdatedAt),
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
    this.state = e(this.state), P.batch(() => {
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
function Zf(t, e) {
  return {
    data: t,
    dataUpdatedAt: e ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function Jf(t) {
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
var ic = class extends Me {
  constructor(t, e) {
    super();
    this.options = e, this.#t = t, this.#r = null, this.#s = Cl(), this.bindMethods(), this.setOptions(e);
  }
  #t;
  #e = void 0;
  #a = void 0;
  #n = void 0;
  #l;
  #i;
  #s;
  #r;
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
    if (this.#C(), this.#e.setOptions(this.options), e._defaulted && !vi(this.options, e)) this.#t.getQueryCache().notify({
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
    if (Cb(this, a)) this.#n = a, this.#i = this.options, this.#l = this.#e.state;
    return a;
  }
  getCurrentResult() {
    return this.#n;
  }
  trackResult(t, e) {
    return new Proxy(t, {
      get: (a, n) => {
        if (this.trackProp(n), e?.(n), n === "promise") {
          if (this.trackProp("data"), !this.options.experimental_prefetchInRender && this.#s.status === "pending") this.#s.reject(Error("experimental_prefetchInRender feature flag is not enabled"));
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
    this.#C();
    let e = this.#e.fetch(this.options, t);
    if (!t?.throwOnError) e = e.catch(xt);
    return e;
  }
  #g() {
    this.#A();
    let t = Ie(this.options.staleTime, this.#e);
    if (oa.isServer() || this.#n.isStale || !bl(t)) return;
    let a = Vr(this.#n.dataUpdatedAt, t) + 1;
    this.#d = ra.setTimeout(() => {
      if (!this.#n.isStale) this.updateResult();
    }, a);
  }
  #v() {
    return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(this.#e) : this.options.refetchInterval) ?? !1;
  }
  #y(t) {
    if (this.#x(), this.#c = t, oa.isServer() || ne(this.options.enabled, this.#e) === !1 || !bl(this.#c) || this.#c === 0) return;
    this.#f = ra.setInterval(() => {
      if (this.options.refetchIntervalInBackground || gi.isFocused()) this.#m();
    }, this.#c);
  }
  #b() {
    this.#g(), this.#y(this.#v());
  }
  #A() {
    if (this.#d !== void 0) ra.clearTimeout(this.#d), this.#d = void 0;
  }
  #x() {
    if (this.#f !== void 0) ra.clearInterval(this.#f), this.#f = void 0;
  }
  createResult(t, e) {
    let a = this.#e,
      n = this.options,
      i = this.#n,
      l = this.#l,
      r = this.#i,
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
      let M = this.hasListeners(),
        H = !M && Wf(t, e),
        _ = M && tm(t, a, e, n);
      if (H || _) f = {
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
    let C = !1;
    if (e.placeholderData !== void 0 && m === void 0 && b === "pending") {
      let M;
      if (i?.isPlaceholderData && e.placeholderData === r?.placeholderData) M = i.data, C = !0;else M = typeof e.placeholderData === "function" ? e.placeholderData(this.#p?.state.data, this.#p) : e.placeholderData;
      if (M !== void 0) b = "success", m = xl(i?.data, M, e), h = !0;
    }
    if (e.select && m !== void 0 && !C) if (i && m === l?.data && e.select === this.#u) m = this.#o;else try {
      this.#u = e.select, m = e.select(m), m = xl(i?.data, m, e), this.#o = m, this.#r = null;
    } catch (M) {
      this.#r = M;
    }
    if (this.#r) g = this.#r, m = this.#o, A = Date.now(), b = "error";
    let u = f.fetchStatus === "fetching",
      p = b === "pending",
      y = b === "error",
      x = p && u,
      E = m !== void 0,
      S = {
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
        promise: this.#s,
        isEnabled: ne(e.enabled, t) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      let M = S.data !== void 0,
        H = S.status === "error" && !M,
        _ = F => {
          if (H) F.reject(S.error);else if (M) F.resolve(S.data);
        },
        z = () => {
          let F = this.#s = S.promise = Cl();
          _(F);
        },
        Q = this.#s;
      switch (Q.status) {
        case "pending":
          if (t.queryHash === a.queryHash) _(Q);
          break;
        case "fulfilled":
          if (H || S.data !== Q.value) z();
          break;
        case "rejected":
          if (!H || S.error !== Q.reason) z();
          break;
      }
    }
    return S;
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
      return Object.keys(this.#n).some(r => {
        let s = r;
        return this.#n[s] !== t[s] && l.has(s);
      });
    };
    this.#S({
      listeners: a()
    });
  }
  #C() {
    let t = this.#t.getQueryCache().build(this.#t, this.options);
    if (t === this.#e) return;
    let e = this.#e;
    if (this.#e = t, this.#a = t.state, this.hasListeners()) e?.removeObserver(this), t.addObserver(this);
  }
  onQueryUpdate() {
    if (this.updateResult(), this.hasListeners()) this.#b();
  }
  #S(t) {
    P.batch(() => {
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
function xb(t, e) {
  return ne(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && ne(e.retryOnMount, t) === !1);
}
function Wf(t, e) {
  return xb(t, e) || t.state.data !== void 0 && nc(t, e, e.refetchOnMount);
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
function Cb(t, e) {
  if (!vi(t.getCurrentResult(), e)) return !0;
  return !1;
}
var em = class extends Wr {
  #t;
  #e;
  #a;
  #n;
  constructor(t) {
    super();
    this.#t = t.client, this.mutationId = t.mutationId, this.#a = t.mutationCache, this.#e = [], this.state = t.state || rc(), this.setOptions(t.options), this.scheduleGc();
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
    this.#n = Pr({
      fn: () => {
        if (!this.options.mutationFn) return Promise.reject(Error("No mutationFn found"));
        return this.options.mutationFn(t, a);
      },
      onFail: (l, r) => {
        this.#l({
          type: "failed",
          failureCount: l,
          error: r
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
        let r = await this.options.onMutate?.(t, a);
        if (r !== this.state.context) this.#l({
          type: "pending",
          context: r,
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
      } catch (r) {
        Promise.reject(r);
      }
      try {
        await this.options.onError?.(l, t, this.state.context, a);
      } catch (r) {
        Promise.reject(r);
      }
      try {
        await this.#a.config.onSettled?.(void 0, l, this.state.variables, this.state.context, this, a);
      } catch (r) {
        Promise.reject(r);
      }
      try {
        await this.options.onSettled?.(void 0, l, t, this.state.context, a);
      } catch (r) {
        Promise.reject(r);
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
    this.state = e(this.state), P.batch(() => {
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
function rc() {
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
var Sl = class extends Me {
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
    let e = ts(t);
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
      let e = ts(t);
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
    let e = ts(t);
    if (typeof e === "string") {
      let n = this.#e.get(e)?.find(i => i.state.status === "pending");
      return !n || n === t;
    } else return !0;
  }
  runNext(t) {
    let e = ts(t);
    if (typeof e === "string") return this.#e.get(e)?.find(n => n !== t && n.state.isPaused)?.continue() ?? Promise.resolve();else return Promise.resolve();
  }
  clear() {
    P.batch(() => {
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
    return this.getAll().find(a => $r(e, a));
  }
  findAll(t = {}) {
    return this.getAll().filter(e => $r(t, e));
  }
  notify(t) {
    P.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  resumePausedMutations() {
    let t = this.getAll().filter(e => e.state.isPaused);
    return P.batch(() => Promise.all(t.map(e => e.continue().catch(xt))));
  }
};
function ts(t) {
  return t.options.scope?.id;
}
var sc = class extends Me {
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
    if (e?.mutationKey && this.options.mutationKey && sa(e.mutationKey) !== sa(this.options.mutationKey)) this.reset();else if (this.#a?.state.status === "pending") this.#a.setOptions(this.options);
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
    let t = this.#a?.state ?? rc();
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
    P.batch(() => {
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
var wl = class extends Me {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Map();
  }
  #t;
  build(t, e, a) {
    let n = e.queryKey,
      i = e.queryHash ?? Al(n, e),
      l = this.get(i);
    if (!l) l = new Pf({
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
    P.batch(() => {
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
    return this.getAll().find(a => Xr(e, a));
  }
  findAll(t = {}) {
    let e = this.getAll();
    return Object.keys(t).length > 0 ? e.filter(a => Xr(t, a)) : e;
  }
  notify(t) {
    P.batch(() => {
      this.listeners.forEach(e => {
        e(t);
      });
    });
  }
  onFocus() {
    P.batch(() => {
      this.getAll().forEach(t => {
        t.onFocus();
      });
    });
  }
  onOnline() {
    P.batch(() => {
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
  #s;
  #r;
  constructor(t = {}) {
    this.#t = t.queryCache || new wl(), this.#e = t.mutationCache || new Sl(), this.#a = t.defaultOptions || {}, this.#n = new Map(), this.#l = new Map(), this.#i = 0;
  }
  mount() {
    if (this.#i++, this.#i !== 1) return;
    this.#s = gi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onFocus();
    }), this.#r = bi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onOnline();
    });
  }
  unmount() {
    if (this.#i--, this.#i !== 0) return;
    this.#s?.(), this.#s = void 0, this.#r?.(), this.#r = void 0;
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
      r = Qf(e, l);
    if (r === void 0) return;
    return this.#t.build(this, n).setData(r, {
      ...a,
      manual: !0
    });
  }
  setQueriesData(t, e, a) {
    return P.batch(() => this.#t.findAll(t).map(({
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
    P.batch(() => {
      e.findAll(t).forEach(a => {
        e.remove(a);
      });
    });
  }
  resetQueries(t, e) {
    let a = this.#t;
    return P.batch(() => (a.findAll(t).forEach(n => {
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
      n = P.batch(() => this.#t.findAll(t).map(i => i.cancel(a)));
    return Promise.all(n).then(xt).catch(xt);
  }
  invalidateQueries(t, e = {}) {
    return P.batch(() => {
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
      n = P.batch(() => this.#t.findAll(t).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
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
    this.#n.set(sa(t), {
      queryKey: t,
      defaultOptions: e
    });
  }
  getQueryDefaults(t) {
    let e = [...this.#n.values()],
      a = {};
    return e.forEach(n => {
      if (zn(t, n.queryKey)) Object.assign(a, n.defaultOptions);
    }), a;
  }
  setMutationDefaults(t, e) {
    this.#l.set(sa(t), {
      mutationKey: t,
      defaultOptions: e
    });
  }
  getMutationDefaults(t) {
    let e = [...this.#l.values()],
      a = {};
    return e.forEach(n => {
      if (zn(t, n.mutationKey)) Object.assign(a, n.defaultOptions);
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
    if (e.queryFn === Ja) e.enabled = !1;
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
var Sb = Symbol.for("react.strict_mode");
var wb = Symbol.for("react.consumer"),
  Eb = Symbol.for("react.context");
var am = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  Bb = Object.assign,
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
Bb(cc, El.prototype);
cc.isPureReactComponent = !0;
var Pa = {
  H: null,
  A: null,
  T: null,
  S: null
};
var uc = Sb;
var es = Pa;
var ba = function (t) {
  return t = {
    $$typeof: Eb,
    _currentValue: t,
    _currentValue2: t,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  }, t.Provider = t, t.Consumer = {
    $$typeof: wb,
    _context: t
  }, t;
};
var Oe = function (t, e) {
    return Pa.H.useCallback(t, e);
  },
  Aa = function (t) {
    return Pa.H.useContext(t);
  };
var J = function (t, e) {
  return Pa.H.useEffect(t, e);
};
var Fn = function (t, e) {
  return Pa.H.useMemo(t, e);
};
var _t = function (t) {
    return Pa.H.useRef(t);
  },
  O = function (t) {
    return Pa.H.useState(t);
  },
  Ai = function (t, e, a) {
    return Pa.H.useSyncExternalStore(t, e, a);
  };
var dc = "19.2.5";
var Db = Symbol.for("react.transitional.element"),
  Nb = Symbol.for("react.fragment");
function rm(t, e, a) {
  var n = null;
  if (a !== void 0 && (n = "" + a), e.key !== void 0 && (n = "" + e.key), "key" in e) {
    a = {};
    for (var i in e) i !== "key" && (a[i] = e[i]);
  } else a = e;
  return e = a.ref, {
    $$typeof: Db,
    type: t,
    key: n,
    ref: e !== void 0 ? e : null,
    props: a
  };
}
var Ht = Nb,
  o = rm,
  v = rm;
var fc = ba(void 0),
  se = t => {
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
function Tb() {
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
var kb = ba(Tb()),
  sm = () => Aa(kb);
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
  yC = dm.Provider;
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
    i = sm(),
    l = se(a),
    r = l.defaultQueryOptions(t);
  l.getDefaultOptions().queries?._experimental_beforeQuery?.(r);
  let s = l.getQueryCache().get(r.queryHash);
  r._optimisticResults = n ? "isRestoring" : "optimistic", mm(r), om(r, i, s), cm(i);
  let c = !l.getQueryCache().get(r.queryHash),
    [d] = O(() => new e(l, r)),
    f = d.getOptimisticResult(r),
    h = !n && t.subscribed !== !1;
  if (Ai(Oe(m => {
    let g = h ? d.subscribe(P.batchCalls(m)) : xt;
    return d.updateResult(), g;
  }, [d, h]), () => d.getCurrentResult(), () => d.getCurrentResult()), J(() => {
    d.setOptions(r);
  }, [r, d]), hm(r, f)) throw pc(r, d, i);
  if (um({
    result: f,
    errorResetBoundary: i,
    throwOnError: r.throwOnError,
    query: s,
    suspense: r.suspense
  })) throw f.error;
  if (l.getDefaultOptions().queries?._experimental_afterQuery?.(r, f), r.experimental_prefetchInRender && !oa.isServer() && pm(f, n)) (c ? pc(r, d, i) : s?.promise)?.catch(xt).finally(() => {
    d.updateResult();
  });
  return !r.notifyOnChangeProps ? d.trackResult(f) : f;
}
function mt(t, e) {
  return gm(t, ic, e);
}
function Vt(t, e) {
  let a = se(e),
    [n] = O(() => new sc(a, t));
  J(() => {
    n.setOptions(t);
  }, [n, t]);
  let i = Ai(Oe(r => n.subscribe(P.batchCalls(r)), [n]), () => n.getCurrentResult(), () => n.getCurrentResult()),
    l = Oe((r, s) => {
      n.mutate(r, s).catch(xt);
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
function Mb(t) {
  if (t !== null && typeof t === "object" && t.name === "SpaceActionError") {
    let e = t.message;
    if (typeof e === "string" && e.length > 0) return e;
  }
  return "Something went wrong. Please try again.";
}
function bm(t) {
  if (typeof document > "u" || document.body === null) return;
  let e = Mb(t),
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
function _b(t) {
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
function Hb(t, e) {
  e.dataset.hatchColorScheme = t.colorScheme, e.dataset.hatchAccent = t.accentColor, vc(e);
}
var Am = !1;
function Cm() {
  if (Am || typeof window > "u") return;
  let t = document.documentElement;
  if (!t.hasAttribute("data-hatch-host-theme")) return;
  if (Am = !0, window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => vc(t)), window.parent !== window) window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    let a = _b(e.data);
    if (a == null) return;
    Hb(a, t);
  });
  vc(t);
}
var Sm = !1;
function Rb(t) {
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
  if (e.display === "none" || e.visibility === "hidden" || Rb(t)) return !1;
  let a = t.getBoundingClientRect();
  return a.width >= 1 && a.height >= 1;
}
function as(t) {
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
function zb(t) {
  let e = t.getBoundingClientRect(),
    a = 0,
    n = 0,
    {
      innerWidth: i,
      innerHeight: l
    } = window;
  if (!yc(t)) {
    let r = window.getComputedStyle(t).position === "fixed",
      s = t.parentElement;
    while (s && s !== document.body && s !== document.documentElement) {
      let c = window.getComputedStyle(s),
        d = yc(s);
      if (r) {
        if (d) break;
        if (!Gb(c)) {
          s = s.parentElement;
          continue;
        }
        r = !1;
      }
      if (as(c.overflowX) || as(c.overflowY)) {
        let f = s.getBoundingClientRect();
        if (as(c.overflowX)) a = Math.max(a, f.left), i = Math.min(i, f.right);
        if (as(c.overflowY)) n = Math.max(n, f.top), l = Math.min(l, f.bottom);
      }
      if (d) break;
      if (c.position === "fixed") r = !0;
      s = s.parentElement;
    }
  }
  if (i <= a || l <= n) return !1;
  return e.right > a && e.left < i && e.bottom > n && e.top < l;
}
function xi(t) {
  return Bl(t) && zb(t);
}
function wm(t) {
  if (!xi(t)) return !1;
  return window.getComputedStyle(t).pointerEvents !== "none";
}
function Bm(t) {
  if (!Bl(t)) return !1;
  if (window.getComputedStyle(t).pointerEvents === "none") return !1;
  if (t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true") return !1;
  return !0;
}
function Fb(t) {
  return t.hasAttribute("data-base-ui-focusable") || t.hasAttribute("data-floating-ui-focusable") || t.hasAttribute("data-popup") || t.closest("[data-base-ui-portal], [data-floating-ui-portal]") !== null || t.querySelector("[data-base-ui-focusable], [data-floating-ui-focusable]") !== null;
}
function bc(t) {
  if (!wm(t) || Fb(t)) return !1;
  if (t instanceof HTMLDialogElement) {
    if (!yc(t)) return !1;
  } else if (t.getAttribute("aria-modal") !== "true") return !1;
  let e = t.getBoundingClientRect();
  if (e.width < 140 || e.height < 64) return !1;
  let a = Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (a.length > 0 && !a.some(wm)) return !1;
  return !0;
}
function Ub() {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]')).filter(bc);
}
function Dm(t) {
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
  let n = Dm(t).filter(Bm),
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
function Lb(t) {
  if (!bc(t) || t instanceof HTMLDialogElement) return;
  let e = t.querySelector('[data-dismiss="modal"]');
  if (e && Bl(e)) e.click();
}
function Nm() {
  if (Sm || typeof window > "u" || typeof document > "u") return;
  Sm = !0;
  let t = window.scrollTo.bind(window);
  window.scrollTo = (...b) => {
    let C = document.querySelector("[data-generated-space-root]");
    if (C instanceof HTMLElement && C.scrollHeight > C.clientHeight && document.documentElement.scrollHeight <= window.innerHeight + 2) {
      if (b.length === 1 && typeof b[0] === "object" && b[0] !== null) {
        C.scrollTo(b[0]);
        return;
      }
      if (b.length >= 2 && typeof b[0] === "number" && typeof b[1] === "number") {
        C.scrollTo(b[0], b[1]);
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
    r = b => {
      if (l(), !(b instanceof HTMLInputElement) || b.type !== "file") return;
      let C = !1;
      try {
        C = b.matches(":focus-visible");
      } catch {
        C = !1;
      }
      if (!C || !b.labels) return;
      for (let u of Array.from(b.labels)) if (xi(u) && !u.contains(b)) u.dataset.hatchFocusVisible = "1", n.push(u);
    },
    s = b => {
      r(b.target);
      let C = document.activeElement;
      if (C instanceof HTMLElement && C !== document.body && C !== document.documentElement && C.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = C;
    },
    c = b => {
      let C = b.target;
      if (C instanceof Element) {
        let p = C.closest('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (p instanceof HTMLElement && p.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) {
          a = p;
          return;
        }
      }
      let u = document.activeElement;
      if (u instanceof HTMLElement && u !== document.body && u !== document.documentElement && u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = u;
    };
  document.addEventListener("focusin", s, !0), document.addEventListener("focusout", l, !0), document.addEventListener("pointerdown", c, !0);
  let d = () => {
      let b = Ub(),
        C = new Set(b);
      for (let y = e.length - 1; y >= 0; y--) {
        let x = e[y];
        if (!x) continue;
        if (!C.has(x.element)) {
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
        for (let w of y) {
          let S = w.classList.contains("fixed") ? Array.from(w.children).find(z => z instanceof HTMLElement && z.matches("div, form, section, article") && !z.classList.contains("absolute") && z.getAttribute("aria-hidden") !== "true" && xi(z)) : w;
          if (!S) continue;
          if (E.add(S), S.dataset.hatchDialogScroll === "1") delete S.dataset.hatchDialogScroll;
          let H = window.getComputedStyle(S);
          if (!(H.overflowY === "auto" || H.overflowY === "scroll") && S.getBoundingClientRect().height > x + 2) S.dataset.hatchDialogScroll = "1";
        }
        for (let w of Array.from(document.querySelectorAll('[data-hatch-dialog-scroll="1"]'))) if (w instanceof HTMLElement && !E.has(w)) delete w.dataset.hatchDialogScroll;
      })(b);
    },
    f = () => {
      let b = window.innerHeight;
      if (b < 320) return;
      let C = document.querySelectorAll('[class*="sticky"], [data-hatch-unstick="1"]');
      for (let u of Array.from(C)) {
        if (!(u instanceof HTMLElement) || !u.isConnected) continue;
        if (u.matches("header, nav, thead, tr, th, footer") || u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') !== null) continue;
        if (u.dataset.hatchUnstick === "1") delete u.dataset.hatchUnstick;
        let y = window.getComputedStyle(u);
        if (y.position !== "sticky") continue;
        if (y.top === "auto") continue;
        let x = Number.parseFloat(y.top);
        if (!Number.isFinite(x)) continue;
        let E = Math.max(0, x),
          w = u.getBoundingClientRect().height;
        if (!((y.overflowY === "auto" || y.overflowY === "scroll") && u.scrollHeight > u.clientHeight + 2) && w > b - E + 2) u.dataset.hatchUnstick = "1";
      }
    },
    h = () => {
      let b = new Set();
      for (let C of Array.from(document.querySelectorAll("table"))) {
        if (!(C instanceof HTMLTableElement) || !C.isConnected || !xi(C)) continue;
        let u = C.parentElement;
        if (!(u instanceof HTMLElement) || u === document.body || u === document.documentElement || b.has(u)) continue;
        if (u.dataset.hatchTableScroll === "1") delete u.dataset.hatchTableScroll;
        let y = window.getComputedStyle(u);
        if (!(y.overflowX === "auto" || y.overflowX === "scroll") && C.scrollWidth > u.clientWidth + 2) u.dataset.hatchTableScroll = "1", b.add(u);
      }
      for (let C of Array.from(document.querySelectorAll('[data-hatch-table-scroll="1"]'))) if (C instanceof HTMLElement && !b.has(C)) delete C.dataset.hatchTableScroll;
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
    let C = e[e.length - 1];
    if (!C || !xi(C.element)) return;
    let u = C.element,
      p = Dm(u),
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
    let C = e[e.length - 1];
    if (!C || !xi(C.element)) return;
    let u = C.element;
    window.setTimeout(() => {
      Lb(u), d();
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
class Ac extends wl {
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
    P.batch(() => {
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
    if (e.queryFn === void 0 || e.queryFn === Ja || l === !1) return n;
    if ((typeof e.initialData === "function" ? e.initialData() : e.initialData) !== void 0) return i.coversInitialData = !0, n.invalidate(), n;
    return this.remove(n), super.build(t, e, a);
  }
}
function Tm(t) {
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
    message: qb(n)
  }));
}
function km(t) {
  return [...new Set(t.map(e => e.message))].join(`
`);
}
function qb(t) {
  let e = typeof t.message === "string" ? t.message.trim() : "";
  return e.length === 0 ? "This value is invalid." : e;
}
var xc = 15000,
  Mm = 300000,
  Qb = 2000,
  jb = new Set([401, 403, 404]);
function Om(t) {
  let e = null,
    a = !1,
    n = null,
    i = null,
    l = !1,
    r = !1,
    s = null,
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
          since_ms: z,
          ...Q
        }) => ({
          ...Q,
          sinceMs: z
        })),
        w = {
          you: x.you,
          host: x.host,
          present: E
        },
        S = e,
        M = S != null && JSON.stringify(S) === JSON.stringify(w);
      if (!M) e = w;
      i = x.cursor;
      let H = [];
      if (S != null) {
        let z = new Map(S.present.map(F => [F.id, F])),
          Q = new Map(E.map(F => [F.id, F]));
        for (let F of E) if (!z.has(F.id)) H.push({
          type: "join",
          person: F
        });
        for (let F of S.present) if (!Q.has(F.id)) H.push({
          type: "leave",
          person: F
        });
      }
      let _ = x.resync === !0 || r;
      r = !1;
      for (let z of x.changes) {
        if (z.call_id != null && t.isKnownCall(z.call_id)) continue;
        _ = !0, H.push({
          type: "change",
          by: z.by,
          atMs: z.at_ms
        });
      }
      if (_) t.refresh();
      if (H.length === 0 && !M) h();
      for (let z of H) h(z);
    },
    b = () => (a = !0, e = null, h(), null),
    C = () => {
      if (n = Math.min((n ?? xc) * 2, Mm), c = Date.now() + n, i = null, r = l, e != null) e = null, h();
      return null;
    },
    u = x => (n = Math.min(Math.max((n ?? xc) * 2, x ?? 0), Mm), c = Date.now() + n, e),
    p = async () => {
      let x = new URL(globalThis.location?.href ?? "https://hatch.invalid/");
      x.hash = "", x.search = "";
      let E = new URL(i == null ? "./_viewer" : `./_viewer/${encodeURIComponent(i)}`, x),
        w;
      try {
        w = await globalThis.fetch(E.toString(), {
          headers: {
            accept: "application/json"
          }
        });
      } catch {
        return e;
      }
      let S = await w.json().catch(() => null);
      if (w.ok && S?.ok !== !0) return b();
      if (!w.ok) {
        let M = S?.error?.code;
        if (M === "peer_operation_unavailable") return C();
        if (w.status === 429 || w.status >= 500) return u(Cc(w));
        if (typeof M !== "string") return e;
        if (jb.has(w.status)) return l ? C() : b();
        return e;
      }
      return A(S?.result), e;
    },
    y = () => {
      if (a) return Promise.resolve(null);
      if (s == null && Date.now() < c) return Promise.resolve(e);
      return s ??= p().catch(() => e).finally(() => {
        s = null, c = Math.max(c, Date.now() + Qb);
      }), s;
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
function Cc(t) {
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
  constructor(t, e, a, n = !1, i, l = [], r = t) {
    super(t);
    this.status = e, this.retryAfterMs = a, this.retrySafe = n, this.code = i, this.issues = l, this.detail = r, this.name = "SpaceActionError";
  }
}
var Kb = new Set([400, 401, 403, 404, 409, 413, 415, 422]),
  Yb = 3,
  Vb = 1000,
  _m = 30000,
  Bc = !0;
function Xb(t, e) {
  if (e instanceof xa && Kb.has(e.status)) return !1;
  return e instanceof xa && e.retrySafe && t < Yb;
}
function $b(t, e) {
  let a = Math.min(_m, Vb * 2 ** t);
  return (e instanceof xa && e.retryAfterMs != null ? Math.min(_m, Math.max(0, e.retryAfterMs)) : 0) + Math.random() * a;
}
var Dl = new Ac(),
  ye = new oc({
    queryCache: Dl,
    mutationCache: new Sl({
      onSuccess: (t, e, a, n) => {
        if (n.meta?.skipAutoInvalidate === !0) return;
        if (n.options.onSuccess === void 0 && n.options.onSettled === void 0) $m("all"), Tl();else Tl({
          refetchType: "none"
        });
      },
      onError: (t, e, a, n) => {
        if (Bc && n.options.onError === void 0 && n.options.onSettled === void 0) bm(t);
      }
    }),
    defaultOptions: {
      queries: {
        retry: Xb,
        retryDelay: $b,
        staleTime: 30000,
        refetchOnWindowFocus: !1,
        persister: Dl.startRead,
        networkMode: "online"
      }
    }
  });
ye.getMutationCache().subscribe(t => {
  if (t.type === "updated" && t.action.type === "success" && t.mutation.meta?.skipAutoInvalidate !== !0) Dl.dropUnused();
});
var Hm = "__hatchAuditSettle";
function Ib(t = ye) {
  if (typeof window > "u") return;
  let e = window;
  if (typeof e[Hm] === "function") return;
  e[Hm] = () => t.isFetching() + t.isMutating();
}
Ib();
Cm();
Nm();
var Zb = "hatch:space:query-invalidated",
  Jb = "hatch:space-action-auth-refresh-required",
  Pb = "hatch:space-action-auth-refresh-result",
  Wb = "hatch:space-unavailable",
  Ym = "space_unavailable",
  t0 = ["notary_missing", "notary_expired", "notary_invalid", "credential_stale"],
  e0 = 1e4,
  Vm = 1000,
  Xm = 30000,
  a0 = 30000;
function n0(t) {
  return typeof t === "object" && t != null && t.type === Zb;
}
function i0(t) {
  return t0.includes(t);
}
function l0(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return i0(e.code);
}
function Rm(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return e.code === Ym;
}
function Gm(t, e) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Jb,
    reason: t,
    requestId: e
  }, "*"), !0;
}
function r0(t) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Wb,
    reason: Ym,
    actionCallId: t
  }, "*"), !0;
}
function s0(t, e) {
  return typeof t === "object" && t != null && t.type === Pb && t.requestId === e;
}
function o0() {
  return `refresh-${Jm()}`;
}
function c0(t) {
  let e = o0(),
    a = typeof window > "u" ? null : window;
  if (a == null || a.parent === a || typeof a.addEventListener !== "function" || typeof a.removeEventListener !== "function") return Gm(t, e), Promise.reject(Error("space action auth refresh is unavailable"));
  return new Promise((n, i) => {
    let l = a.setTimeout(() => {
        r(), i(Error("space action auth refresh timed out"));
      }, e0),
      r = () => {
        a.clearTimeout(l), a.removeEventListener("message", s);
      },
      s = c => {
        if (c.source !== a.parent) return;
        if (!s0(c.data, e)) return;
        if (r(), c.data.ok === !0) {
          n(c.data);
          return;
        }
        let d = typeof c.data.error === "string" && c.data.error.length > 0 ? c.data.error : "space action auth refresh failed";
        i(Error(d));
      };
    if (a.addEventListener("message", s), !Gm(t, e)) r(), i(Error("space action auth refresh is unavailable"));
  });
}
function u0(t, e) {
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
function d0(t) {
  let e = t.payload?.queryKeys;
  if (!Array.isArray(e)) return null;
  return e.filter(a => Array.isArray(a));
}
var Ci = new Map(),
  is = new Map(),
  Sc = !1,
  Nl = [];
function kl() {
  return Date.now();
}
function Dc(t) {
  let e = t - a0;
  while (!0) {
    let a = Nl[0];
    if (a == null || a.tsMs >= e) break;
    Nl.shift();
  }
}
function f0(t, e) {
  if (Object.is(t, e)) return !0;
  try {
    return JSON.stringify(t) === JSON.stringify(e);
  } catch {
    return !1;
  }
}
function zm(t, e) {
  if (e.length > t.length) return !1;
  return e.every((a, n) => f0(a, t[n]));
}
function m0(t, e) {
  return zm(t, e) || zm(e, t);
}
function p0(t) {
  let [e] = t;
  if (e == null) return "all";
  if (Array.isArray(e)) return e;
  if (typeof e === "object" && e != null && "queryKey" in e && Array.isArray(e.queryKey)) return e.queryKey;
  return "all";
}
function $m(t) {
  let e = kl();
  Dc(e), Nl.push({
    target: t,
    tsMs: e
  });
}
function Fm(t, e) {
  let a = kl();
  return Dc(a), Nl.some(n => n.tsMs >= e && (n.target === "all" || m0(t, n.target)));
}
function Um(t) {
  let e = kl();
  return Dc(e), Nl.some(a => a.tsMs >= t);
}
function h0(t) {
  let e = kl();
  if (Ci.set(t, e), typeof window > "u") return;
  window.setTimeout(() => {
    if (Ci.get(t) === e) Ci.delete(t);
  }, Xm);
}
function g0(t) {
  let e = kl();
  for (let [a, n] of is) if (e - n > Xm * 2) is.delete(a);
  is.set(t, e);
}
function Lm(t) {
  if (Sc) return;
  Sc = !0, ye.cancelQueries(), r0(t);
}
function ns() {
  if (!Sc) return;
  throw new xa("Space is no longer available", 404);
}
function v0(t) {
  let e = t.payload?.originActionCallId;
  return typeof e === "string" && e.length > 0 ? e : null;
}
function y0(t, e, a) {
  let n = a == null ? void 0 : Ci.get(a);
  if (n == null) {
    qm(t, e);
    return;
  }
  if (Fm(e, n)) return;
  window.setTimeout(() => {
    if (Fm(e, n)) return;
    qm(t, e);
  }, Vm);
}
function b0(t, e) {
  let a = e == null ? void 0 : Ci.get(e);
  if (a == null) {
    wc(t);
    return;
  }
  if (Um(a)) return;
  window.setTimeout(() => {
    if (Um(a)) return;
    wc(t);
  }, Vm);
}
var Tl = ye.invalidateQueries.bind(ye);
ye.invalidateQueries = (...t) => {
  let e = p0(t);
  if (e != null) $m(e);
  return Tl(...t);
};
function qm(t, e) {
  if (t === ye) return Tl({
    queryKey: e
  });
  return t.invalidateQueries({
    queryKey: e
  });
}
function wc(t) {
  if (t === ye) return Tl();
  return t.invalidateQueries();
}
var Qm = !1;
function A0(t = ye) {
  if (Qm || typeof window > "u") return;
  Qm = !0, window.addEventListener("message", e => {
    if (window.parent !== window) {
      if (e.source !== window.parent) return;
    } else if (e.origin !== window.location.origin) return;
    if (!n0(e.data)) return;
    let a = v0(e.data);
    if (a != null) g0(a);
    let n = d0(e.data);
    if (n == null) return;
    if (n.length === 0) {
      b0(t, a);
      return;
    }
    for (let i of n) y0(t, i, a);
  });
}
A0();
var x0 = "./actions";
function C0(t) {
  let e = globalThis.location?.href;
  if (typeof e !== "string" || e.length === 0) return t;
  let a = new URL(e);
  return a.hash = "", a.search = "", new URL(t, a).toString();
}
function Im(t = {}) {
  let e = t.endpoint ?? C0(x0),
    a = t.fetch ?? globalThis.fetch,
    n = (l, r, s, c) => a(s, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-request-id": c
      },
      body: JSON.stringify({
        action: l,
        args: r ?? {},
        actionCallId: c
      })
    }),
    i = async (l, r, s) => {
      let c = await l.json();
      if (c && typeof c === "object" && "error" in c && c.error) throw Error(`action ${r} error: ${String(c.error)}`);
      let d = ye.isMutating({
        predicate: ({
          meta: f
        }) => f?.skipAutoInvalidate === !0
      }) > 0;
      if (c?.changedData === !0 && s !== void 0 && !d) Dl.recordSave(s);
      return c.data;
    };
  return new Proxy({}, {
    get(l, r) {
      if (typeof r !== "string") return;
      if (r === "then" || r === "catch" || r === "finally") return;
      let s = async c => {
        let d = Dl.startingRead ? void 0 : Date.now();
        ns();
        let f = Jm();
        h0(f);
        let h = await n(r, c, e, f);
        if (!h.ok) {
          let m = await Km(h);
          if (h.status === 404 && Rm(m)) Lm(f), ns();
          if (l0(m)) {
            let g = await c0(m.error.code);
            if (!("retrySafe" in m) || m.retrySafe !== !0) throw new xa("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.", 409);
            let A = u0(e, g.iframeSrc);
            if (A == null) throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);
            ns();
            let b = await n(r, c, A, f);
            if (!b.ok) {
              let C = await Km(b);
              if (b.status === 404 && Rm(C)) Lm(f), ns();
              throw jm(r, "failed after auth refresh", b, C);
            }
            return i(b, r, d);
          }
          throw jm(r, "failed", h, m);
        }
        return i(h, r, d);
      };
      return c => s(c).catch(d => {
        if (!Bc || d instanceof xa) throw d;
        throw new xa(Ec, 0, void 0, !1, void 0, [], String(d));
      });
    }
  });
}
function jm(t, e, a, n) {
  let i = Tm(n),
    l = N0(t, e, a.status, n);
  return new xa(!Bc ? B0(n, l) : i.length > 0 ? km(i) : D0(a.status, n), a.status, Cc(a), S0(n), Tc(n), i, l);
}
function S0(t) {
  return t !== null && typeof t === "object" && "retrySafe" in t && t.retrySafe === !0;
}
var w0 = "Something went wrong. Please try again.",
  E0 = "The app is busy right now. Please try again in a moment.",
  Ec = "The app could not confirm the result. Reload to check your changes before trying again.",
  Nc = new Set(["view_only", "peer_artifact_view_only", "storage_quota_exceeded"]);
function B0(t, e) {
  let a = Zm(t),
    n = Tc(t);
  return n !== void 0 && Nc.has(n) && a !== void 0 && a.length > 0 ? a : e;
}
function D0(t, e) {
  let a = Zm(e),
    n = Tc(e);
  if (n !== void 0 && Nc.has(n) && a !== void 0 && a.length > 0) return a;
  if (n === "shared_artifact_vm_capability_unavailable") return "This isn't available while the app is shared.";
  if (n === "action_outcome_unknown") return Ec;
  if (a !== void 0 && /^response validation failed\b/.test(a)) return Ec;
  if (t < 502 && a !== void 0 && k0(a)) return a;
  return t === 429 || t >= 502 ? E0 : w0;
}
function N0(t, e, a, n) {
  let i = typeof n === "string" ? n : JSON.stringify(n ?? null);
  return `action ${t} ${e}: ${a} ${i}`;
}
function Zm(t) {
  let e = t !== null && typeof t === "object" && "error" in t ? t.error : void 0,
    a = typeof e === "string" ? e : e?.message;
  return typeof a === "string" ? a.replace(/^Error: /, "").trim() : void 0;
}
var T0 = /^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;
function k0(t) {
  return t.length > 0 && t.length <= 500 && !t.includes(`
`) && !T0.test(t);
}
function Tc(t) {
  if (t === null || typeof t !== "object") return;
  if ("code" in t && typeof t.code === "string") return t.code;
  let e = "error" in t ? t.error : void 0,
    a = e !== null && typeof e === "object" && "code" in e ? e.code : void 0;
  return typeof a === "string" && Nc.has(a) ? a : void 0;
}
async function Km(t) {
  let e = await t.text();
  if (e.length === 0) return "";
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function Jm() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
var GS = Om({
  isKnownCall: t => Ci.has(t) || is.has(t),
  refresh: () => {
    wc(ye);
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
function Mc(t, e) {
  var a = t.length;
  t.push(e);
  t: for (; 0 < a;) {
    var n = a - 1 >>> 1,
      i = t[n];
    if (0 < ls(i, e)) t[n] = e, t[a] = i, a = n;else break t;
  }
}
function ca(t) {
  return t.length === 0 ? null : t[0];
}
function cs(t) {
  if (t.length === 0) return null;
  var e = t[0],
    a = t.pop();
  if (a !== e) {
    t[0] = a;
    t: for (var n = 0, i = t.length, l = i >>> 1; n < l;) {
      var r = 2 * (n + 1) - 1,
        s = t[r],
        c = r + 1,
        d = t[c];
      if (0 > ls(s, a)) c < i && 0 > ls(d, s) ? (t[n] = d, t[c] = a, n = c) : (t[n] = s, t[r] = a, n = r);else if (c < i && 0 > ls(d, a)) t[n] = d, t[c] = a, n = c;else break t;
    }
  }
  return e;
}
function ls(t, e) {
  var a = t.sortIndex - e.sortIndex;
  return a !== 0 ? a : t.id - e.id;
}
var Ze = void 0;
if (typeof performance === "object" && typeof performance.now === "function") Oc = performance, Ze = function () {
  return Oc.now();
};else rs = Date, _c = rs.now(), Ze = function () {
  return rs.now() - _c;
};
var Oc,
  rs,
  _c,
  Ca = [],
  tn = [],
  M0 = 1,
  _e = null,
  te = 3,
  Hc = !1,
  Ml = !1,
  Ol = !1,
  Gc = !1,
  Wm = typeof setTimeout === "function" ? setTimeout : null,
  tp = typeof clearTimeout === "function" ? clearTimeout : null,
  Pm = typeof setImmediate < "u" ? setImmediate : null;
function ss(t) {
  for (var e = ca(tn); e !== null;) {
    if (e.callback === null) cs(tn);else if (e.startTime <= t) cs(tn), e.sortIndex = e.expirationTime, Mc(Ca, e);else break;
    e = ca(tn);
  }
}
function zc(t) {
  if (Ol = !1, ss(t), !Ml) if (ca(Ca) !== null) Ml = !0, wi || (wi = !0, Si());else {
    var e = ca(tn);
    e !== null && Fc(zc, e.startTime - t);
  }
}
var wi = !1,
  _l = -1,
  ep = 5,
  ap = -1;
function np() {
  return Gc ? !0 : Un.unstable_now() - ap < ep ? !1 : !0;
}
function kc() {
  if (Gc = !1, wi) {
    var t = Un.unstable_now();
    ap = t;
    var e = !0;
    try {
      t: {
        Ml = !1, Ol && (Ol = !1, tp(_l), _l = -1), Hc = !0;
        var a = te;
        try {
          e: {
            ss(t);
            for (_e = ca(Ca); _e !== null && !(_e.expirationTime > t && np());) {
              var n = _e.callback;
              if (typeof n === "function") {
                _e.callback = null, te = _e.priorityLevel;
                var i = n(_e.expirationTime <= t);
                if (t = Un.unstable_now(), typeof i === "function") {
                  _e.callback = i, ss(t), e = !0;
                  break e;
                }
                _e === ca(Ca) && cs(Ca), ss(t);
              } else cs(Ca);
              _e = ca(Ca);
            }
            if (_e !== null) e = !0;else {
              var l = ca(tn);
              l !== null && Fc(zc, l.startTime - t), e = !1;
            }
          }
          break t;
        } finally {
          _e = null, te = a, Hc = !1;
        }
        e = void 0;
      }
    } finally {
      e ? Si() : wi = !1;
    }
  }
}
var Si;
if (typeof Pm === "function") Si = function () {
  Pm(kc);
};else if (typeof MessageChannel < "u") os = new MessageChannel(), Rc = os.port2, os.port1.onmessage = kc, Si = function () {
  Rc.postMessage(null);
};else Si = function () {
  Wm(kc, 0);
};
var os, Rc;
function Fc(t, e) {
  _l = Wm(function () {
    t(Un.unstable_now());
  }, e);
}
var us = 5,
  ds = 1,
  fs = 4,
  Ln = 3,
  ip = null,
  ms = 2,
  ps = function (t) {
    t.callback = null;
  },
  lp = function (t) {
    0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ep = 0 < t ? Math.floor(1000 / t) : 5;
  },
  hs = function () {
    return te;
  },
  rp = function (t) {
    switch (te) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = te;
    }
    var a = te;
    te = e;
    try {
      return t();
    } finally {
      te = a;
    }
  },
  gs = function () {
    Gc = !0;
  },
  sp = function (t, e) {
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
    var a = te;
    te = t;
    try {
      return e();
    } finally {
      te = a;
    }
  },
  qn = function (t, e, a) {
    var n = Un.unstable_now();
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
      id: M0++,
      callback: e,
      priorityLevel: t,
      startTime: a,
      expirationTime: i,
      sortIndex: -1
    }, a > n ? (t.sortIndex = a, Mc(tn, t), ca(Ca) === null && t === ca(tn) && (Ol ? (tp(_l), _l = -1) : Ol = !0, Fc(zc, a - n))) : (t.sortIndex = i, Mc(Ca, t), Ml || Hc || (Ml = !0, wi || (wi = !0, Si()))), t;
  },
  vs = np,
  op = function (t) {
    var e = te;
    return function () {
      var a = te;
      te = e;
      try {
        return t.apply(this, arguments);
      } finally {
        te = a;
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
var _0 = {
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
var Uc = _0;
cp();
function B(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function R0(t) {
  return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
}
function Cr(t) {
  var e = t,
    a = t;
  if (t.alternate) for (; e.return;) e = e.return;else {
    t = e;
    do e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return; while (t);
  }
  return e.tag === 3 ? a : null;
}
function _h(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function Hh(t) {
  if (t.tag === 31) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function up(t) {
  if (Cr(t) !== t) throw Error(B(188));
}
function G0(t) {
  var e = t.alternate;
  if (!e) {
    if (e = Cr(t), e === null) throw Error(B(188));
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
      for (var r = !1, s = i.child; s;) {
        if (s === a) {
          r = !0, a = i, n = l;
          break;
        }
        if (s === n) {
          r = !0, n = i, a = l;
          break;
        }
        s = s.sibling;
      }
      if (!r) {
        for (s = l.child; s;) {
          if (s === a) {
            r = !0, a = l, n = i;
            break;
          }
          if (s === n) {
            r = !0, n = l, a = i;
            break;
          }
          s = s.sibling;
        }
        if (!r) throw Error(B(189));
      }
    }
    if (a.alternate !== n) throw Error(B(190));
  }
  if (a.tag !== 3) throw Error(B(188));
  return a.stateNode.current === a ? t : e;
}
function Rh(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t;
  for (t = t.child; t !== null;) {
    if (e = Rh(t), e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var gt = Object.assign,
  z0 = Symbol.for("react.element"),
  ys = Symbol.for("react.transitional.element"),
  Ll = Symbol.for("react.portal"),
  ki = Symbol.for("react.fragment"),
  Gh = Symbol.for("react.strict_mode"),
  yu = Symbol.for("react.profiler"),
  zh = Symbol.for("react.consumer"),
  ka = Symbol.for("react.context"),
  hd = Symbol.for("react.forward_ref"),
  bu = Symbol.for("react.suspense"),
  Au = Symbol.for("react.suspense_list"),
  gd = Symbol.for("react.memo"),
  an = Symbol.for("react.lazy"),
  xu = Symbol.for("react.activity"),
  F0 = Symbol.for("react.memo_cache_sentinel"),
  dp = Symbol.iterator;
function Hl(t) {
  if (t === null || typeof t !== "object") return null;
  return t = dp && t[dp] || t["@@iterator"], typeof t === "function" ? t : null;
}
var U0 = Symbol.for("react.client.reference");
function Cu(t) {
  if (t == null) return null;
  if (typeof t === "function") return t.$$typeof === U0 ? null : t.displayName || t.name || null;
  if (typeof t === "string") return t;
  switch (t) {
    case ki:
      return "Fragment";
    case yu:
      return "Profiler";
    case Gh:
      return "StrictMode";
    case bu:
      return "Suspense";
    case Au:
      return "SuspenseList";
    case xu:
      return "Activity";
  }
  if (typeof t === "object") switch (t.$$typeof) {
    case Ll:
      return "Portal";
    case ka:
      return t.displayName || "Context";
    case zh:
      return (t._context.displayName || "Context") + ".Consumer";
    case hd:
      var e = t.render;
      return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
    case gd:
      return e = t.displayName || null, e !== null ? e : Cu(t.type) || "Memo";
    case an:
      e = t._payload, t = t._init;
      try {
        return Cu(t(e));
      } catch (a) {}
  }
  return null;
}
var ql = Array.isArray,
  U = es,
  tt = Uc,
  $n = {
    pending: !1,
    data: null,
    method: null,
    action: null
  },
  Su = [],
  Mi = -1;
function pa(t) {
  return {
    current: t
  };
}
function Kt(t) {
  0 > Mi || (t.current = Su[Mi], Su[Mi] = null, Mi--);
}
function ut(t, e) {
  Mi++, Su[Mi] = t.current, t.current = e;
}
var ma = pa(null),
  or = pa(null),
  pn = pa(null),
  $s = pa(null);
function Is(t, e) {
  switch (ut(pn, e), ut(or, t), ut(ma, null), e.nodeType) {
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
  Kt(ma), ut(ma, t);
}
function Ii() {
  Kt(ma), Kt(or), Kt(pn);
}
function wu(t) {
  t.memoizedState !== null && ut($s, t);
  var e = ma.current,
    a = ay(e, t.type);
  e !== a && (ut(or, t), ut(ma, a));
}
function Zs(t) {
  or.current === t && (Kt(ma), Kt(or)), $s.current === t && (Kt($s), br._currentValue = $n);
}
var Lc, fp;
function jn(t) {
  if (Lc === void 0) try {
    throw Error();
  } catch (a) {
    var e = a.stack.trim().match(/\n( *(at )?)/);
    Lc = e && e[1] || "", fp = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
  }
  return `
` + Lc + t + fp;
}
var qc = !1;
function Qc(t, e) {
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
      r = l[0],
      s = l[1];
    if (r && s) {
      var c = r.split(`
`),
        d = s.split(`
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
  return (a = t ? t.displayName || t.name : "") ? jn(a) : "";
}
function L0(t, e) {
  switch (t.tag) {
    case 26:
    case 27:
    case 5:
      return jn(t.type);
    case 16:
      return jn("Lazy");
    case 13:
      return t.child !== e && e !== null ? jn("Suspense Fallback") : jn("Suspense");
    case 19:
      return jn("SuspenseList");
    case 0:
    case 15:
      return Qc(t.type, !1);
    case 11:
      return Qc(t.type.render, !1);
    case 1:
      return Qc(t.type, !0);
    case 31:
      return jn("Activity");
    default:
      return "";
  }
}
function mp(t) {
  try {
    var e = "",
      a = null;
    do e += L0(t, a), a = t, t = t.return; while (t);
    return e;
  } catch (n) {
    return `
Error generating stack: ` + n.message + `
` + n.stack;
  }
}
var Eu = Object.prototype.hasOwnProperty,
  vd = qn,
  jc = ps,
  q0 = vs,
  Q0 = gs,
  Se = Ze,
  j0 = hs,
  Fh = ds,
  Uh = ms,
  Js = Ln,
  K0 = fs,
  Lh = us,
  Y0 = void 0,
  V0 = void 0,
  Sr = null,
  we = null;
function cn(t) {
  if (typeof Y0 === "function" && V0(t), we && typeof we.setStrictMode === "function") try {
    we.setStrictMode(Sr, t);
  } catch (e) {}
}
var Ee = Math.clz32 ? Math.clz32 : I0,
  {
    log: X0,
    LN2: $0
  } = Math;
function I0(t) {
  return t >>>= 0, t === 0 ? 32 : 31 - (X0(t) / $0 | 0) | 0;
}
var bs = 256,
  As = 262144,
  xs = 4194304;
function Kn(t) {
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
function wo(t, e, a) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = t.suspendedLanes,
    r = t.pingedLanes;
  t = t.warmLanes;
  var s = n & 134217727;
  return s !== 0 ? (n = s & ~l, n !== 0 ? i = Kn(n) : (r &= s, r !== 0 ? i = Kn(r) : a || (a = s & ~t, a !== 0 && (i = Kn(a))))) : (s = n & ~l, s !== 0 ? i = Kn(s) : r !== 0 ? i = Kn(r) : a || (a = n & ~t, a !== 0 && (i = Kn(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & l) === 0 && (l = i & -i, a = e & -e, l >= a || l === 32 && (a & 4194048) !== 0) ? e : i;
}
function wr(t, e) {
  return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
}
function Z0(t, e) {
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
  var t = xs;
  return xs <<= 1, (xs & 62914560) === 0 && (xs = 4194304), t;
}
function Kc(t) {
  for (var e = [], a = 0; 31 > a; a++) e.push(t);
  return e;
}
function Eo(t, e) {
  t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
}
function J0(t, e, a, n, i, l) {
  var r = t.pendingLanes;
  t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
  var {
    entanglements: s,
    expirationTimes: c,
    hiddenUpdates: d
  } = t;
  for (a = r & ~a; 0 < a;) {
    var f = 31 - Ee(a),
      h = 1 << f;
    s[f] = 0, c[f] = -1;
    var m = d[f];
    if (m !== null) for (d[f] = null, f = 0; f < m.length; f++) {
      var g = m[f];
      g !== null && (g.lane &= -536870913);
    }
    a &= ~h;
  }
  n !== 0 && Qh(t, n, 0), l !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(r & ~e));
}
function Qh(t, e, a) {
  t.pendingLanes |= e, t.suspendedLanes &= ~e;
  var n = 31 - Ee(e);
  t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | a & 261930;
}
function jh(t, e) {
  var a = t.entangledLanes |= e;
  for (t = t.entanglements; a;) {
    var n = 31 - Ee(a),
      i = 1 << n;
    i & e | t[n] & e && (t[n] |= e), a &= ~i;
  }
}
function Kh(t, e) {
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
  $t = "__reactFiber$" + En,
  me = "__reactProps$" + En,
  Er = "__reactContainer$" + En,
  Bu = "__reactEvents$" + En,
  P0 = "__reactListeners$" + En,
  W0 = "__reactHandles$" + En,
  hp = "__reactResources$" + En,
  Br = "__reactMarker$" + En;
function bd(t) {
  delete t[$t], delete t[me], delete t[Bu], delete t[P0], delete t[W0];
}
function Oi(t) {
  var e = t[$t];
  if (e) return e;
  for (var a = t.parentNode; a;) {
    if (e = a[Er] || a[$t]) {
      if (a = e.alternate, e.child !== null || a !== null && a.child !== null) for (t = xh(t); t !== null;) {
        if (a = t[$t]) return a;
        t = xh(t);
      }
      return e;
    }
    t = a, a = t.parentNode;
  }
  return null;
}
function rl(t) {
  if (t = t[$t] || t[Er]) {
    var e = t.tag;
    if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t;
  }
  return null;
}
function Ql(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
  throw Error(B(33));
}
function Qi(t) {
  var e = t[hp];
  return e || (e = t[hp] = {
    hoistableStyles: new Map(),
    hoistableScripts: new Map()
  }), e;
}
function jt(t) {
  t[Br] = !0;
}
var Xh = new Set(),
  $h = {};
function ri(t, e) {
  Zi(t, e), Zi(t + "Capture", e);
}
function Zi(t, e) {
  $h[t] = e;
  for (t = 0; t < e.length; t++) Xh.add(e[t]);
}
var tA = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
  gp = {},
  vp = {};
function eA(t) {
  if (Eu.call(vp, t)) return !0;
  if (Eu.call(gp, t)) return !1;
  if (tA.test(t)) return vp[t] = !0;
  return gp[t] = !0, !1;
}
function Os(t, e, a) {
  if (eA(e)) if (a === null) t.removeAttribute(e);else {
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
function Cs(t, e, a) {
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
function Sa(t, e, a, n) {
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
function Re(t) {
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
function Ih(t) {
  var e = t.type;
  return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function aA(t, e, a) {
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
      set: function (r) {
        a = "" + r, l.call(this, r);
      }
    }), Object.defineProperty(t, e, {
      enumerable: n.enumerable
    }), {
      getValue: function () {
        return a;
      },
      setValue: function (r) {
        a = "" + r;
      },
      stopTracking: function () {
        t._valueTracker = null, delete t[e];
      }
    };
  }
}
function Du(t) {
  if (!t._valueTracker) {
    var e = Ih(t) ? "checked" : "value";
    t._valueTracker = aA(t, e, "" + t[e]);
  }
}
function Zh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var a = e.getValue(),
    n = "";
  return t && (n = Ih(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== a ? (e.setValue(t), !0) : !1;
}
function Ps(t) {
  if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
  try {
    return t.activeElement || t.body;
  } catch (e) {
    return t.body;
  }
}
var nA = /[\n"\\]/g;
function Fe(t) {
  return t.replace(nA, function (e) {
    return "\\" + e.charCodeAt(0).toString(16) + " ";
  });
}
function Nu(t, e, a, n, i, l, r, s) {
  if (t.name = "", r != null && typeof r !== "function" && typeof r !== "symbol" && typeof r !== "boolean" ? t.type = r : t.removeAttribute("type"), e != null) {
    if (r === "number") {
      if (e === 0 && t.value === "" || t.value != e) t.value = "" + Re(e);
    } else t.value !== "" + Re(e) && (t.value = "" + Re(e));
  } else r !== "submit" && r !== "reset" || t.removeAttribute("value");
  e != null ? Tu(t, r, Re(e)) : a != null ? Tu(t, r, Re(a)) : n != null && t.removeAttribute("value"), i == null && l != null && (t.defaultChecked = !!l), i != null && (t.checked = i && typeof i !== "function" && typeof i !== "symbol"), s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" ? t.name = "" + Re(s) : t.removeAttribute("name");
}
function Jh(t, e, a, n, i, l, r, s) {
  if (l != null && typeof l !== "function" && typeof l !== "symbol" && typeof l !== "boolean" && (t.type = l), e != null || a != null) {
    if (!(l !== "submit" && l !== "reset" || e !== void 0 && e !== null)) {
      Du(t);
      return;
    }
    a = a != null ? "" + Re(a) : "", e = e != null ? "" + Re(e) : a, s || e === t.value || (t.value = e), t.defaultValue = e;
  }
  n = n != null ? n : i, n = typeof n !== "function" && typeof n !== "symbol" && !!n, t.checked = s ? t.checked : !!n, t.defaultChecked = !!n, r != null && typeof r !== "function" && typeof r !== "symbol" && typeof r !== "boolean" && (t.name = r), Du(t);
}
function Tu(t, e, a) {
  e === "number" && Ps(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
}
function ji(t, e, a, n) {
  if (t = t.options, e) {
    e = {};
    for (var i = 0; i < a.length; i++) e["$" + a[i]] = !0;
    for (a = 0; a < t.length; a++) i = e.hasOwnProperty("$" + t[a].value), t[a].selected !== i && (t[a].selected = i), i && n && (t[a].defaultSelected = !0);
  } else {
    a = "" + Re(a), e = null;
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
function Ph(t, e, a) {
  if (e != null && (e = "" + Re(e), e !== t.value && (t.value = e), a == null)) {
    t.defaultValue !== e && (t.defaultValue = e);
    return;
  }
  t.defaultValue = a != null ? "" + Re(a) : "";
}
function Wh(t, e, a, n) {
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
  a = Re(e), t.defaultValue = a, n = t.textContent, n === a && n !== "" && n !== null && (t.value = n), Du(t);
}
function Ji(t, e) {
  if (e) {
    var a = t.firstChild;
    if (a && a === t.lastChild && a.nodeType === 3) {
      a.nodeValue = e;
      return;
    }
  }
  t.textContent = e;
}
var iA = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
function yp(t, e, a) {
  var n = e.indexOf("--") === 0;
  a == null || typeof a === "boolean" || a === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, a) : typeof a !== "number" || a === 0 || iA.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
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
var lA = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
  rA = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function _s(t) {
  return rA.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
}
function Ma() {}
var ku = null;
function xd(t) {
  return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
}
var _i = null,
  Ki = null;
function bp(t) {
  var e = rl(t);
  if (e && (t = e.stateNode)) {
    var a = t[me] || null;
    t: switch (t = e.stateNode, e.type) {
      case "input":
        if (Nu(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), e = a.name, a.type === "radio" && e != null) {
          for (a = t; a.parentNode;) a = a.parentNode;
          a = a.querySelectorAll('input[name="' + Fe("" + e) + '"][type="radio"]');
          for (e = 0; e < a.length; e++) {
            var n = a[e];
            if (n !== t && n.form === t.form) {
              var i = n[me] || null;
              if (!i) throw Error(B(90));
              Nu(n, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
            }
          }
          for (e = 0; e < a.length; e++) n = a[e], n.form === t.form && Zh(n);
        }
        break t;
      case "textarea":
        Ph(t, a.value, a.defaultValue);
        break t;
      case "select":
        e = a.value, e != null && ji(t, !!a.multiple, e, !1);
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
    if (Yc = !1, _i !== null || Ki !== null) {
      if (zo(), _i && (e = _i, t = Ki, Ki = _i = null, bp(e), t)) for (e = 0; e < t.length; e++) bp(t[e]);
    }
  }
}
function cr(t, e) {
  var a = t.stateNode;
  if (a === null) return null;
  var n = a[me] || null;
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
var Ga = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
  Mu = !1;
if (Ga) try {
  Yn = {}, Object.defineProperty(Yn, "passive", {
    get: function () {
      Mu = !0;
    }
  }), window.addEventListener("test", Yn, Yn), window.removeEventListener("test", Yn, Yn);
} catch (t) {
  Mu = !1;
}
var Yn,
  un = null,
  Cd = null,
  Hs = null;
function ag() {
  if (Hs) return Hs;
  var t,
    e = Cd,
    a = e.length,
    n,
    i = "value" in un ? un.value : un.textContent,
    l = i.length;
  for (t = 0; t < a && e[t] === i[t]; t++);
  var r = a - t;
  for (n = 1; n <= r && e[a - n] === i[l - n]; n++);
  return Hs = i.slice(t, 1 < n ? 1 - n : void 0);
}
function Rs(t) {
  var e = t.keyCode;
  return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
}
function Ss() {
  return !0;
}
function Ap() {
  return !1;
}
function pe(t) {
  function e(a, n, i, l, r) {
    this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = l, this.target = r, this.currentTarget = null;
    for (var s in t) t.hasOwnProperty(s) && (a = t[s], this[s] = a ? a(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? Ss : Ap, this.isPropagationStopped = Ap, this;
  }
  return gt(e.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue !== "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ss);
    },
    stopPropagation: function () {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ss);
    },
    persist: function () {},
    isPersistent: Ss
  }), e;
}
var si = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  },
  Bo = pe(si),
  Dr = gt({}, si, {
    view: 0,
    detail: 0
  }),
  sA = pe(Dr),
  Vc,
  Xc,
  Rl,
  Do = gt({}, Dr, {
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
    getModifierState: Sd,
    button: 0,
    buttons: 0,
    relatedTarget: function (t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function (t) {
      if ("movementX" in t) return t.movementX;
      return t !== Rl && (Rl && t.type === "mousemove" ? (Vc = t.screenX - Rl.screenX, Xc = t.screenY - Rl.screenY) : Xc = Vc = 0, Rl = t), Vc;
    },
    movementY: function (t) {
      return "movementY" in t ? t.movementY : Xc;
    }
  }),
  xp = pe(Do),
  oA = gt({}, Do, {
    dataTransfer: 0
  }),
  cA = pe(oA),
  uA = gt({}, Dr, {
    relatedTarget: 0
  }),
  $c = pe(uA),
  dA = gt({}, si, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  fA = pe(dA),
  mA = gt({}, si, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }),
  pA = pe(mA),
  hA = gt({}, si, {
    data: 0
  }),
  Cp = pe(hA),
  gA = {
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
  vA = {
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
  yA = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function bA(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = yA[t]) ? !!e[t] : !1;
}
function Sd() {
  return bA;
}
var AA = gt({}, Dr, {
    key: function (t) {
      if (t.key) {
        var e = gA[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Rs(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? vA[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Sd,
    charCode: function (t) {
      return t.type === "keypress" ? Rs(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress" ? Rs(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }),
  xA = pe(AA),
  CA = gt({}, Do, {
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
  Sp = pe(CA),
  SA = gt({}, Dr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Sd
  }),
  wA = pe(SA),
  EA = gt({}, si, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  BA = pe(EA),
  DA = gt({}, Do, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  NA = pe(DA),
  TA = gt({}, si, {
    newState: 0,
    oldState: 0
  }),
  kA = pe(TA),
  MA = [9, 13, 27, 32],
  wd = Ga && "CompositionEvent" in window,
  Il = null;
Ga && "documentMode" in document && (Il = document.documentMode);
var OA = Ga && "TextEvent" in window && !Il,
  ng = Ga && (!wd || Il && 8 < Il && 11 >= Il),
  wp = String.fromCharCode(32),
  Ep = !1;
function ig(t, e) {
  switch (t) {
    case "keyup":
      return MA.indexOf(e.keyCode) !== -1;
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
var Hi = !1;
function _A(t, e) {
  switch (t) {
    case "compositionend":
      return lg(e);
    case "keypress":
      if (e.which !== 32) return null;
      return Ep = !0, wp;
    case "textInput":
      return t = e.data, t === wp && Ep ? null : t;
    default:
      return null;
  }
}
function HA(t, e) {
  if (Hi) return t === "compositionend" || !wd && ig(t, e) ? (t = ag(), Hs = Cd = un = null, Hi = !1, t) : null;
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
var RA = {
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
  return e === "input" ? !!RA[t.type] : e === "textarea" ? !0 : !1;
}
function rg(t, e, a, n) {
  _i ? Ki ? Ki.push(n) : Ki = [n] : _i = n, e = vo(e, "onChange"), 0 < e.length && (a = new Bo("onChange", "change", null, a, n), t.push({
    event: a,
    listeners: e
  }));
}
var Zl = null,
  ur = null;
function GA(t) {
  Pv(t, 0);
}
function No(t) {
  var e = Ql(t);
  if (Zh(e)) return t;
}
function Dp(t, e) {
  if (t === "change") return e;
}
var sg = !1;
if (Ga) {
  if (Ga) {
    if (Kl = "oninput" in document, !Kl) Gs = document.createElement("div"), __tunnel.setAttr(Gs, "oninput", "return;"), Kl = typeof Gs.oninput === "function";
    jl = Kl;
  } else jl = !1;
  sg = jl && (!document.documentMode || 9 < document.documentMode);
}
var jl, Kl, Gs;
function Np() {
  Zl && (Zl.detachEvent("onpropertychange", og), ur = Zl = null);
}
function og(t) {
  if (t.propertyName === "value" && No(ur)) {
    var e = [];
    rg(e, ur, t, xd(t)), eg(GA, e);
  }
}
function zA(t, e, a) {
  t === "focusin" ? (Np(), Zl = e, ur = a, Zl.attachEvent("onpropertychange", og)) : t === "focusout" && Np();
}
function FA(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown") return No(ur);
}
function UA(t, e) {
  if (t === "click") return No(e);
}
function LA(t, e) {
  if (t === "input" || t === "change") return No(e);
}
function qA(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
var Be = typeof Object.is === "function" ? Object.is : qA;
function dr(t, e) {
  if (Be(t, e)) return !0;
  if (typeof t !== "object" || t === null || typeof e !== "object" || e === null) return !1;
  var a = Object.keys(t),
    n = Object.keys(e);
  if (a.length !== n.length) return !1;
  for (n = 0; n < a.length; n++) {
    var i = a[n];
    if (!Eu.call(e, i) || !Be(t[i], e[i])) return !1;
  }
  return !0;
}
function Tp(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function kp(t, e) {
  var a = Tp(t);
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
    a = Tp(a);
  }
}
function cg(t, e) {
  return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? cg(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
}
function ug(t) {
  t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
  for (var e = Ps(t.document); e instanceof t.HTMLIFrameElement;) {
    try {
      var a = typeof e.contentWindow.location.href === "string";
    } catch (n) {
      a = !1;
    }
    if (a) t = e.contentWindow;else break;
    e = Ps(t.document);
  }
  return e;
}
function Ed(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
}
var QA = Ga && "documentMode" in document && 11 >= document.documentMode,
  Ri = null,
  Ou = null,
  Jl = null,
  _u = !1;
function Mp(t, e, a) {
  var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
  _u || Ri == null || Ri !== Ps(n) || (n = Ri, "selectionStart" in n && Ed(n) ? n = {
    start: n.selectionStart,
    end: n.selectionEnd
  } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
    anchorNode: n.anchorNode,
    anchorOffset: n.anchorOffset,
    focusNode: n.focusNode,
    focusOffset: n.focusOffset
  }), Jl && dr(Jl, n) || (Jl = n, n = vo(Ou, "onSelect"), 0 < n.length && (e = new Bo("onSelect", "select", null, e, a), t.push({
    event: e,
    listeners: n
  }), e.target = Ri)));
}
function Qn(t, e) {
  var a = {};
  return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
}
var Gi = {
    animationend: Qn("Animation", "AnimationEnd"),
    animationiteration: Qn("Animation", "AnimationIteration"),
    animationstart: Qn("Animation", "AnimationStart"),
    transitionrun: Qn("Transition", "TransitionRun"),
    transitionstart: Qn("Transition", "TransitionStart"),
    transitioncancel: Qn("Transition", "TransitionCancel"),
    transitionend: Qn("Transition", "TransitionEnd")
  },
  Ic = {},
  dg = {};
Ga && (dg = __tunnel.getStyle(document.createElement("div")), "AnimationEvent" in window || (delete Gi.animationend.animation, delete Gi.animationiteration.animation, delete Gi.animationstart.animation), "TransitionEvent" in window || delete Gi.transitionend.transition);
function oi(t) {
  if (Ic[t]) return Ic[t];
  if (!Gi[t]) return t;
  var e = Gi[t],
    a;
  for (a in e) if (e.hasOwnProperty(a) && a in dg) return Ic[t] = e[a];
  return t;
}
var fg = oi("animationend"),
  mg = oi("animationiteration"),
  pg = oi("animationstart"),
  jA = oi("transitionrun"),
  KA = oi("transitionstart"),
  YA = oi("transitioncancel"),
  hg = oi("transitionend"),
  gg = new Map(),
  Hu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
Hu.push("scrollEnd");
function We(t, e) {
  gg.set(t, e), ri(e, [t]);
}
var Ws = typeof reportError === "function" ? reportError : function (t) {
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
  He = [],
  zi = 0,
  Bd = 0;
function To() {
  for (var t = zi, e = Bd = zi = 0; e < t;) {
    var a = He[e];
    He[e++] = null;
    var n = He[e];
    He[e++] = null;
    var i = He[e];
    He[e++] = null;
    var l = He[e];
    if (He[e++] = null, n !== null && i !== null) {
      var r = n.pending;
      r === null ? i.next = i : (i.next = r.next, r.next = i), n.pending = i;
    }
    l !== 0 && vg(a, i, l);
  }
}
function ko(t, e, a, n) {
  He[zi++] = t, He[zi++] = e, He[zi++] = a, He[zi++] = n, Bd |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
}
function Dd(t, e, a, n) {
  return ko(t, e, a, n), to(t);
}
function ci(t, e) {
  return ko(t, null, null, e), to(t);
}
function vg(t, e, a) {
  t.lanes |= a;
  var n = t.alternate;
  n !== null && (n.lanes |= a);
  for (var i = !1, l = t.return; l !== null;) l.childLanes |= a, n = l.alternate, n !== null && (n.childLanes |= a), l.tag === 22 && (t = l.stateNode, t === null || t._visibility & 1 || (i = !0)), t = l, l = l.return;
  return t.tag === 3 ? (l = t.stateNode, i && e !== null && (i = 31 - Ee(a), t = l.hiddenUpdates, n = t[i], n === null ? t[i] = [e] : n.push(e), e.lane = a | 536870912), l) : null;
}
function to(t) {
  if (50 < rr) throw rr = 0, ed = null, Error(B(185));
  for (var e = t.return; e !== null;) t = e, e = t.return;
  return t.tag === 3 ? t.stateNode : null;
}
var Fi = {};
function VA(t, e, a, n) {
  this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function xe(t, e, a, n) {
  return new VA(t, e, a, n);
}
function Nd(t) {
  return t = t.prototype, !(!t || !t.isReactComponent);
}
function _a(t, e) {
  var a = t.alternate;
  return a === null ? (a = xe(t.tag, e, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : {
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
function zs(t, e, a, n, i, l) {
  var r = 0;
  if (n = t, typeof t === "function") Nd(t) && (r = 1);else if (typeof t === "string") r = P9(t, a, ma.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;else t: switch (t) {
    case xu:
      return t = xe(31, a, e, i), t.elementType = xu, t.lanes = l, t;
    case ki:
      return In(a.children, i, l, e);
    case Gh:
      r = 8, i |= 24;
      break;
    case yu:
      return t = xe(12, a, e, i | 2), t.elementType = yu, t.lanes = l, t;
    case bu:
      return t = xe(13, a, e, i), t.elementType = bu, t.lanes = l, t;
    case Au:
      return t = xe(19, a, e, i), t.elementType = Au, t.lanes = l, t;
    default:
      if (typeof t === "object" && t !== null) switch (t.$$typeof) {
        case ka:
          r = 10;
          break t;
        case zh:
          r = 9;
          break t;
        case hd:
          r = 11;
          break t;
        case gd:
          r = 14;
          break t;
        case an:
          r = 16, n = null;
          break t;
      }
      r = 29, a = Error(B(130, t === null ? "null" : typeof t, "")), n = null;
  }
  return e = xe(r, a, e, i), e.elementType = t, e.type = n, e.lanes = l, e;
}
function In(t, e, a, n) {
  return t = xe(7, t, n, e), t.lanes = a, t;
}
function Zc(t, e, a) {
  return t = xe(6, t, null, e), t.lanes = a, t;
}
function bg(t) {
  var e = xe(18, null, null, 0);
  return e.stateNode = t, e;
}
function Jc(t, e, a) {
  return e = xe(4, t.children !== null ? t.children : [], t.key, e), e.lanes = a, e.stateNode = {
    containerInfo: t.containerInfo,
    pendingChildren: null,
    implementation: t.implementation
  }, e;
}
var Op = new WeakMap();
function Ue(t, e) {
  if (typeof t === "object" && t !== null) {
    var a = Op.get(t);
    if (a !== void 0) return a;
    return e = {
      value: t,
      source: e,
      stack: mp(e)
    }, Op.set(t, e), e;
  }
  return {
    value: t,
    source: e,
    stack: mp(e)
  };
}
var Ui = [],
  Li = 0,
  eo = null,
  fr = 0,
  Ge = [],
  ze = 0,
  xn = null,
  ua = 1,
  da = "";
function Na(t, e) {
  Ui[Li++] = fr, Ui[Li++] = eo, eo = t, fr = e;
}
function Ag(t, e, a) {
  Ge[ze++] = ua, Ge[ze++] = da, Ge[ze++] = xn, xn = t;
  var n = ua;
  t = da;
  var i = 32 - Ee(n) - 1;
  n &= ~(1 << i), a += 1;
  var l = 32 - Ee(e) + i;
  if (30 < l) {
    var r = i - i % 5;
    l = (n & (1 << r) - 1).toString(32), n >>= r, i -= r, ua = 1 << 32 - Ee(e) + i | a << i | n, da = l + t;
  } else ua = 1 << l | a << i | n, da = t;
}
function Td(t) {
  t.return !== null && (Na(t, 1), Ag(t, 1, 0));
}
function kd(t) {
  for (; t === eo;) eo = Ui[--Li], Ui[Li] = null, fr = Ui[--Li], Ui[Li] = null;
  for (; t === xn;) xn = Ge[--ze], Ge[ze] = null, da = Ge[--ze], Ge[ze] = null, ua = Ge[--ze], Ge[ze] = null;
}
function xg(t, e) {
  Ge[ze++] = ua, Ge[ze++] = da, Ge[ze++] = xn, ua = e.id, da = e.overflow, xn = t;
}
var It = null,
  ht = null,
  X = !1,
  hn = null,
  Le = !1,
  Ru = Error(B(519));
function Cn(t) {
  var e = Error(B(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
  throw mr(Ue(e, t)), Ru;
}
function _p(t) {
  var {
    stateNode: e,
    type: a,
    memoizedProps: n
  } = t;
  switch (e[$t] = t, e[me] = n, a) {
    case "dialog":
      K("cancel", e), K("close", e);
      break;
    case "iframe":
    case "object":
    case "embed":
      K("load", e);
      break;
    case "video":
    case "audio":
      for (a = 0; a < vr.length; a++) K(vr[a], e);
      break;
    case "source":
      K("error", e);
      break;
    case "img":
    case "image":
    case "link":
      K("error", e), K("load", e);
      break;
    case "details":
      K("toggle", e);
      break;
    case "input":
      K("invalid", e), Jh(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
      break;
    case "select":
      K("invalid", e);
      break;
    case "textarea":
      K("invalid", e), Wh(e, n.value, n.defaultValue, n.children);
  }
  a = n.children, typeof a !== "string" && typeof a !== "number" && typeof a !== "bigint" || e.textContent === "" + a || n.suppressHydrationWarning === !0 || ey(e.textContent, a) ? (n.popover != null && (K("beforetoggle", e), K("toggle", e)), n.onScroll != null && K("scroll", e), n.onScrollEnd != null && K("scrollend", e), n.onClick != null && (e.onclick = Ma), e = !0) : e = !1, e || Cn(t, !0);
}
function Hp(t) {
  for (It = t.return; It;) switch (It.tag) {
    case 5:
    case 31:
    case 13:
      Le = !1;
      return;
    case 27:
    case 3:
      Le = !0;
      return;
    default:
      It = It.return;
  }
}
function Ei(t) {
  if (t !== It) return !1;
  if (!X) return Hp(t), X = !0, !1;
  var e = t.tag,
    a;
  if (a = e !== 3 && e !== 27) {
    if (a = e === 5) a = t.type, a = !(a !== "form" && a !== "button") || od(t.type, t.memoizedProps);
    a = !a;
  }
  if (a && ht && Cn(t), Hp(t), e === 13) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    ht = Ah(t);
  } else if (e === 31) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    ht = Ah(t);
  } else e === 27 ? (e = ht, Bn(t.type) ? (t = fd, fd = null, ht = t) : ht = e) : ht = It ? je(t.stateNode.nextSibling) : null;
  return !0;
}
function ei() {
  ht = It = null, X = !1;
}
function Pc() {
  var t = hn;
  return t !== null && (de === null ? de = t : de.push.apply(de, t), hn = null), t;
}
function mr(t) {
  hn === null ? hn = [t] : hn.push(t);
}
var Gu = pa(null),
  ui = null,
  Oa = null;
function ln(t, e, a) {
  ut(Gu, e._currentValue), e._currentValue = a;
}
function Ha(t) {
  t._currentValue = Gu.current, Kt(Gu);
}
function zu(t, e, a) {
  for (; t !== null;) {
    var n = t.alternate;
    if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === a) break;
    t = t.return;
  }
}
function Fu(t, e, a, n) {
  var i = t.child;
  i !== null && (i.return = t);
  for (; i !== null;) {
    var l = i.dependencies;
    if (l !== null) {
      var r = i.child;
      l = l.firstContext;
      t: for (; l !== null;) {
        var s = l;
        l = i;
        for (var c = 0; c < e.length; c++) if (s.context === e[c]) {
          l.lanes |= a, s = l.alternate, s !== null && (s.lanes |= a), zu(l.return, a, t), n || (r = null);
          break t;
        }
        l = s.next;
      }
    } else if (i.tag === 18) {
      if (r = i.return, r === null) throw Error(B(341));
      r.lanes |= a, l = r.alternate, l !== null && (l.lanes |= a), zu(r, a, t), r = null;
    } else r = i.child;
    if (r !== null) r.return = i;else for (r = i; r !== null;) {
      if (r === t) {
        r = null;
        break;
      }
      if (i = r.sibling, i !== null) {
        i.return = r.return, r = i;
        break;
      }
      r = r.return;
    }
    i = r;
  }
}
function sl(t, e, a, n) {
  t = null;
  for (var i = e, l = !1; i !== null;) {
    if (!l) {
      if ((i.flags & 524288) !== 0) l = !0;else if ((i.flags & 262144) !== 0) break;
    }
    if (i.tag === 10) {
      var r = i.alternate;
      if (r === null) throw Error(B(387));
      if (r = r.memoizedProps, r !== null) {
        var s = i.type;
        Be(i.pendingProps.value, r.value) || (t !== null ? t.push(s) : t = [s]);
      }
    } else if (i === $s.current) {
      if (r = i.alternate, r === null) throw Error(B(387));
      r.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(br) : t = [br]);
    }
    i = i.return;
  }
  t !== null && Fu(e, t, a, n), e.flags |= 262144;
}
function ao(t) {
  for (t = t.firstContext; t !== null;) {
    if (!Be(t.context._currentValue, t.memoizedValue)) return !0;
    t = t.next;
  }
  return !1;
}
function ai(t) {
  ui = t, Oa = null, t = t.dependencies, t !== null && (t.firstContext = null);
}
function Zt(t) {
  return Cg(ui, t);
}
function ws(t, e) {
  return ui === null && ai(t), Cg(t, e);
}
function Cg(t, e) {
  var a = e._currentValue;
  if (e = {
    context: e,
    memoizedValue: a,
    next: null
  }, Oa === null) {
    if (t === null) throw Error(B(308));
    Oa = e, t.dependencies = {
      lanes: 0,
      firstContext: e
    }, t.flags |= 524288;
  } else Oa = Oa.next = e;
  return a;
}
var XA = typeof AbortController < "u" ? AbortController : function () {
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
  $A = qn,
  IA = Ln,
  zt = {
    $$typeof: ka,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
function Md() {
  return {
    controller: new XA(),
    data: new Map(),
    refCount: 0
  };
}
function Nr(t) {
  t.refCount--, t.refCount === 0 && $A(IA, function () {
    t.controller.abort();
  });
}
var Pl = null,
  Uu = 0,
  Pi = 0,
  Yi = null;
function ZA(t, e) {
  if (Pl === null) {
    var a = Pl = [];
    Uu = 0, Pi = af(), Yi = {
      status: "pending",
      value: void 0,
      then: function (n) {
        a.push(n);
      }
    };
  }
  return Uu++, e.then(Rp, Rp), e;
}
function Rp() {
  if (--Uu === 0 && Pl !== null) {
    Yi !== null && (Yi.status = "fulfilled");
    var t = Pl;
    Pl = null, Pi = 0, Yi = null;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
}
function JA(t, e) {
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
var Gp = U.S;
U.S = function (t, e) {
  _v = Se(), typeof e === "object" && e !== null && typeof e.then === "function" && ZA(t, e), Gp !== null && Gp(t, e);
};
var Zn = pa(null);
function Od() {
  var t = Zn.current;
  return t !== null ? t : st.pooledCache;
}
function Fs(t, e) {
  e === null ? ut(Zn, Zn.current) : ut(Zn, e.pool);
}
function Sg() {
  var t = Od();
  return t === null ? null : {
    parent: zt._currentValue,
    pool: t
  };
}
var ol = Error(B(460)),
  _d = Error(B(474)),
  Mo = Error(B(542)),
  no = {
    then: function () {}
  };
function zp(t) {
  return t = t.status, t === "fulfilled" || t === "rejected";
}
function wg(t, e, a) {
  switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Ma, Ma), e = a), e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw t = e.reason, Up(t), t;
    default:
      if (typeof e.status === "string") e.then(Ma, Ma);else {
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
          throw t = e.reason, Up(t), t;
      }
      throw Jn = e, ol;
  }
}
function Vn(t) {
  try {
    var e = t._init;
    return e(t._payload);
  } catch (a) {
    if (a !== null && typeof a === "object" && typeof a.then === "function") throw Jn = a, ol;
    throw a;
  }
}
var Jn = null;
function Fp() {
  if (Jn === null) throw Error(B(459));
  var t = Jn;
  return Jn = null, t;
}
function Up(t) {
  if (t === ol || t === Mo) throw Error(B(483));
}
var Vi = null,
  pr = 0;
function Es(t) {
  var e = pr;
  return pr += 1, Vi === null && (Vi = []), wg(Vi, t, e);
}
function Gl(t, e) {
  e = e.props.ref, t.ref = e !== void 0 ? e : null;
}
function Bs(t, e) {
  if (e.$$typeof === z0) throw Error(B(525));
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
    return u = _a(u, p), u.index = 0, u.sibling = null, u;
  }
  function l(u, p, y) {
    if (u.index = y, !t) return u.flags |= 1048576, p;
    if (y = u.alternate, y !== null) return y = y.index, y < p ? (u.flags |= 67108866, p) : y;
    return u.flags |= 67108866, p;
  }
  function r(u) {
    return t && u.alternate === null && (u.flags |= 67108866), u;
  }
  function s(u, p, y, x) {
    if (p === null || p.tag !== 6) return p = Zc(y, u.mode, x), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function c(u, p, y, x) {
    var E = y.type;
    if (E === ki) return f(u, p, y.props.children, x, y.key);
    if (p !== null && (p.elementType === E || typeof E === "object" && E !== null && E.$$typeof === an && Vn(E) === p.type)) return p = i(p, y.props), Gl(p, y), p.return = u, p;
    return p = zs(y.type, y.key, y.props, null, u.mode, x), Gl(p, y), p.return = u, p;
  }
  function d(u, p, y, x) {
    if (p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation) return p = Jc(y, u.mode, x), p.return = u, p;
    return p = i(p, y.children || []), p.return = u, p;
  }
  function f(u, p, y, x, E) {
    if (p === null || p.tag !== 7) return p = In(y, u.mode, x, E), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function h(u, p, y) {
    if (typeof p === "string" && p !== "" || typeof p === "number" || typeof p === "bigint") return p = Zc("" + p, u.mode, y), p.return = u, p;
    if (typeof p === "object" && p !== null) {
      switch (p.$$typeof) {
        case ys:
          return y = zs(p.type, p.key, p.props, null, u.mode, y), Gl(y, p), y.return = u, y;
        case Ll:
          return p = Jc(p, u.mode, y), p.return = u, p;
        case an:
          return p = Vn(p), h(u, p, y);
      }
      if (ql(p) || Hl(p)) return p = In(p, u.mode, y, null), p.return = u, p;
      if (typeof p.then === "function") return h(u, Es(p), y);
      if (p.$$typeof === ka) return h(u, ws(u, p), y);
      Bs(u, p);
    }
    return null;
  }
  function m(u, p, y, x) {
    var E = p !== null ? p.key : null;
    if (typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint") return E !== null ? null : s(u, p, "" + y, x);
    if (typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case ys:
          return y.key === E ? c(u, p, y, x) : null;
        case Ll:
          return y.key === E ? d(u, p, y, x) : null;
        case an:
          return y = Vn(y), m(u, p, y, x);
      }
      if (ql(y) || Hl(y)) return E !== null ? null : f(u, p, y, x, null);
      if (typeof y.then === "function") return m(u, p, Es(y), x);
      if (y.$$typeof === ka) return m(u, p, ws(u, y), x);
      Bs(u, y);
    }
    return null;
  }
  function g(u, p, y, x, E) {
    if (typeof x === "string" && x !== "" || typeof x === "number" || typeof x === "bigint") return u = u.get(y) || null, s(p, u, "" + x, E);
    if (typeof x === "object" && x !== null) {
      switch (x.$$typeof) {
        case ys:
          return u = u.get(x.key === null ? y : x.key) || null, c(p, u, x, E);
        case Ll:
          return u = u.get(x.key === null ? y : x.key) || null, d(p, u, x, E);
        case an:
          return x = Vn(x), g(u, p, y, x, E);
      }
      if (ql(x) || Hl(x)) return u = u.get(y) || null, f(p, u, x, E, null);
      if (typeof x.then === "function") return g(u, p, y, Es(x), E);
      if (x.$$typeof === ka) return g(u, p, y, ws(p, x), E);
      Bs(p, x);
    }
    return null;
  }
  function A(u, p, y, x) {
    for (var E = null, w = null, S = p, M = p = 0, H = null; S !== null && M < y.length; M++) {
      S.index > M ? (H = S, S = null) : H = S.sibling;
      var _ = m(u, S, y[M], x);
      if (_ === null) {
        S === null && (S = H);
        break;
      }
      t && S && _.alternate === null && e(u, S), p = l(_, p, M), w === null ? E = _ : w.sibling = _, w = _, S = H;
    }
    if (M === y.length) return a(u, S), X && Na(u, M), E;
    if (S === null) {
      for (; M < y.length; M++) S = h(u, y[M], x), S !== null && (p = l(S, p, M), w === null ? E = S : w.sibling = S, w = S);
      return X && Na(u, M), E;
    }
    for (S = n(S); M < y.length; M++) H = g(S, u, M, y[M], x), H !== null && (t && H.alternate !== null && S.delete(H.key === null ? M : H.key), p = l(H, p, M), w === null ? E = H : w.sibling = H, w = H);
    return t && S.forEach(function (z) {
      return e(u, z);
    }), X && Na(u, M), E;
  }
  function b(u, p, y, x) {
    if (y == null) throw Error(B(151));
    for (var E = null, w = null, S = p, M = p = 0, H = null, _ = y.next(); S !== null && !_.done; M++, _ = y.next()) {
      S.index > M ? (H = S, S = null) : H = S.sibling;
      var z = m(u, S, _.value, x);
      if (z === null) {
        S === null && (S = H);
        break;
      }
      t && S && z.alternate === null && e(u, S), p = l(z, p, M), w === null ? E = z : w.sibling = z, w = z, S = H;
    }
    if (_.done) return a(u, S), X && Na(u, M), E;
    if (S === null) {
      for (; !_.done; M++, _ = y.next()) _ = h(u, _.value, x), _ !== null && (p = l(_, p, M), w === null ? E = _ : w.sibling = _, w = _);
      return X && Na(u, M), E;
    }
    for (S = n(S); !_.done; M++, _ = y.next()) _ = g(S, u, M, _.value, x), _ !== null && (t && _.alternate !== null && S.delete(_.key === null ? M : _.key), p = l(_, p, M), w === null ? E = _ : w.sibling = _, w = _);
    return t && S.forEach(function (Q) {
      return e(u, Q);
    }), X && Na(u, M), E;
  }
  function C(u, p, y, x) {
    if (typeof y === "object" && y !== null && y.type === ki && y.key === null && (y = y.props.children), typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case ys:
          t: {
            for (var E = y.key; p !== null;) {
              if (p.key === E) {
                if (E = y.type, E === ki) {
                  if (p.tag === 7) {
                    a(u, p.sibling), x = i(p, y.props.children), x.return = u, u = x;
                    break t;
                  }
                } else if (p.elementType === E || typeof E === "object" && E !== null && E.$$typeof === an && Vn(E) === p.type) {
                  a(u, p.sibling), x = i(p, y.props), Gl(x, y), x.return = u, u = x;
                  break t;
                }
                a(u, p);
                break;
              } else e(u, p);
              p = p.sibling;
            }
            y.type === ki ? (x = In(y.props.children, u.mode, x, y.key), x.return = u, u = x) : (x = zs(y.type, y.key, y.props, null, u.mode, x), Gl(x, y), x.return = u, u = x);
          }
          return r(u);
        case Ll:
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
            x = Jc(y, u.mode, x), x.return = u, u = x;
          }
          return r(u);
        case an:
          return y = Vn(y), C(u, p, y, x);
      }
      if (ql(y)) return A(u, p, y, x);
      if (Hl(y)) {
        if (E = Hl(y), typeof E !== "function") throw Error(B(150));
        return y = E.call(y), b(u, p, y, x);
      }
      if (typeof y.then === "function") return C(u, p, Es(y), x);
      if (y.$$typeof === ka) return C(u, p, ws(u, y), x);
      Bs(u, y);
    }
    return typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint" ? (y = "" + y, p !== null && p.tag === 6 ? (a(u, p.sibling), x = i(p, y), x.return = u, u = x) : (a(u, p), x = Zc(y, u.mode, x), x.return = u, u = x), r(u)) : a(u, p);
  }
  return function (u, p, y, x) {
    try {
      pr = 0;
      var E = C(u, p, y, x);
      return Vi = null, E;
    } catch (S) {
      if (S === ol || S === Mo) throw S;
      var w = xe(29, S, null, u.mode);
      return w.lanes = x, w.return = u, w;
    } finally {}
  };
}
var ni = Eg(!0),
  Bg = Eg(!1),
  nn = !1;
function Hd(t) {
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
function Lu(t, e) {
  t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
    baseState: t.baseState,
    firstBaseUpdate: t.firstBaseUpdate,
    lastBaseUpdate: t.lastBaseUpdate,
    shared: t.shared,
    callbacks: null
  });
}
function Pn(t) {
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
  if (n = n.shared, (W & 2) !== 0) {
    var i = n.pending;
    return i === null ? e.next = e : (e.next = i.next, i.next = e), n.pending = e, e = to(t), vg(t, null, a), e;
  }
  return ko(t, n, e, a), to(t);
}
function Wl(t, e, a) {
  if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, jh(t, a);
  }
}
function Wc(t, e) {
  var a = t.updateQueue,
    n = t.alternate;
  if (n !== null && (n = n.updateQueue, a === n)) {
    var i = null,
      l = null;
    if (a = a.firstBaseUpdate, a !== null) {
      do {
        var r = {
          lane: a.lane,
          tag: a.tag,
          payload: a.payload,
          callback: null,
          next: null
        };
        l === null ? i = l = r : l = l.next = r, a = a.next;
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
function tr() {
  if (qu) {
    var t = Yi;
    if (t !== null) throw t;
  }
}
function er(t, e, a, n) {
  qu = !1;
  var i = t.updateQueue;
  nn = !1;
  var {
      firstBaseUpdate: l,
      lastBaseUpdate: r
    } = i,
    s = i.shared.pending;
  if (s !== null) {
    i.shared.pending = null;
    var c = s,
      d = c.next;
    c.next = null, r === null ? l = d : r.next = d, r = c;
    var f = t.alternate;
    f !== null && (f = f.updateQueue, s = f.lastBaseUpdate, s !== r && (s === null ? f.firstBaseUpdate = d : s.next = d, f.lastBaseUpdate = c));
  }
  if (l !== null) {
    var h = i.baseState;
    r = 0, f = d = c = null, s = l;
    do {
      var m = s.lane & -536870913,
        g = m !== s.lane;
      if (g ? (V & m) === m : (n & m) === m) {
        m !== 0 && m === Pi && (qu = !0), f !== null && (f = f.next = {
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: null,
          next: null
        });
        t: {
          var A = t,
            b = s;
          m = e;
          var C = a;
          switch (b.tag) {
            case 1:
              if (A = b.payload, typeof A === "function") {
                h = A.call(C, h, m);
                break t;
              }
              h = A;
              break t;
            case 3:
              A.flags = A.flags & -65537 | 128;
            case 0:
              if (A = b.payload, m = typeof A === "function" ? A.call(C, h, m) : A, m === null || m === void 0) break t;
              h = gt({}, h, m);
              break t;
            case 2:
              nn = !0;
          }
        }
        m = s.callback, m !== null && (t.flags |= 64, g && (t.flags |= 8192), g = i.callbacks, g === null ? i.callbacks = [m] : g.push(m));
      } else g = {
        lane: m,
        tag: s.tag,
        payload: s.payload,
        callback: s.callback,
        next: null
      }, f === null ? (d = f = g, c = h) : f = f.next = g, r |= m;
      if (s = s.next, s === null) if (s = i.shared.pending, s === null) break;else g = s, s = g.next, g.next = null, i.lastBaseUpdate = g, i.shared.pending = null;
    } while (1);
    f === null && (c = h), i.baseState = c, i.firstBaseUpdate = d, i.lastBaseUpdate = f, l === null && (i.shared.lanes = 0), wn |= r, t.lanes = r, t.memoizedState = h;
  }
}
function Dg(t, e) {
  if (typeof t !== "function") throw Error(B(191, t));
  t.call(e);
}
function Ng(t, e) {
  var a = t.callbacks;
  if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) Dg(a[t], e);
}
var Wi = pa(null),
  io = pa(0);
function Lp(t, e) {
  t = La, ut(io, t), ut(Wi, e), La = t | e.baseLanes;
}
function Qu() {
  ut(io, La), ut(Wi, Wi.current);
}
function Rd() {
  La = io.current, Kt(Wi), Kt(io);
}
var De = pa(null),
  qe = null;
function rn(t) {
  var e = t.alternate;
  ut(Nt, Nt.current & 1), ut(De, t), qe === null && (e === null || Wi.current !== null ? qe = t : e.memoizedState !== null && (qe = t));
}
function ju(t) {
  ut(Nt, Nt.current), ut(De, t), qe === null && (qe = t);
}
function Tg(t) {
  t.tag === 22 ? (ut(Nt, Nt.current), ut(De, t), qe === null && (qe = t)) : sn(t);
}
function sn() {
  ut(Nt, Nt.current), ut(De, De.current);
}
function Ae(t) {
  Kt(De), qe === t && (qe = null), Kt(Nt);
}
var Nt = pa(0);
function lo(t) {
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
var za = 0,
  q = null,
  rt = null,
  Rt = null,
  ro = !1,
  Xi = !1,
  ii = !1,
  so = 0,
  hr = 0,
  $i = null,
  PA = 0;
function Ct() {
  throw Error(B(321));
}
function Gd(t, e) {
  if (e === null) return !1;
  for (var a = 0; a < e.length && a < t.length; a++) if (!Be(t[a], e[a])) return !1;
  return !0;
}
function zd(t, e, a, n, i, l) {
  return za = l, q = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, U.H = t === null || t.memoizedState === null ? rv : $d, ii = !1, l = a(n, i), ii = !1, Xi && (l = Mg(e, a, n, i)), kg(t), l;
}
function kg(t) {
  U.H = gr;
  var e = rt !== null && rt.next !== null;
  if (za = 0, Rt = rt = q = null, ro = !1, hr = 0, $i = null, e) throw Error(B(300));
  t === null || Ft || (t = t.dependencies, t !== null && ao(t) && (Ft = !0));
}
function Mg(t, e, a, n) {
  q = t;
  var i = 0;
  do {
    if (Xi && ($i = null), hr = 0, Xi = !1, 25 <= i) throw Error(B(301));
    if (i += 1, Rt = rt = null, t.updateQueue != null) {
      var l = t.updateQueue;
      l.lastEffect = null, l.events = null, l.stores = null, l.memoCache != null && (l.memoCache.index = 0);
    }
    U.H = sv, l = e(a, n);
  } while (Xi);
  return l;
}
function WA() {
  var t = U.H,
    e = t.useState()[0];
  return e = typeof e.then === "function" ? Tr(e) : e, t = t.useState()[0], (rt !== null ? rt.memoizedState : null) !== t && (q.flags |= 1024), e;
}
function Fd() {
  var t = so !== 0;
  return so = 0, t;
}
function Ud(t, e, a) {
  e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
}
function Ld(t) {
  if (ro) {
    for (t = t.memoizedState; t !== null;) {
      var e = t.queue;
      e !== null && (e.pending = null), t = t.next;
    }
    ro = !1;
  }
  za = 0, Rt = rt = q = null, Xi = !1, hr = so = 0, $i = null;
}
function ie() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return Rt === null ? q.memoizedState = Rt = t : Rt = Rt.next = t, Rt;
}
function Tt() {
  if (rt === null) {
    var t = q.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = rt.next;
  var e = Rt === null ? q.memoizedState : Rt.next;
  if (e !== null) Rt = e, rt = t;else {
    if (t === null) {
      if (q.alternate === null) throw Error(B(467));
      throw Error(B(310));
    }
    rt = t, t = {
      memoizedState: rt.memoizedState,
      baseState: rt.baseState,
      baseQueue: rt.baseQueue,
      queue: rt.queue,
      next: null
    }, Rt === null ? q.memoizedState = Rt = t : Rt = Rt.next = t;
  }
  return Rt;
}
function Oo() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function Tr(t) {
  var e = hr;
  return hr += 1, $i === null && ($i = []), t = wg($i, t, e), e = q, (Rt === null ? e.memoizedState : Rt.next) === null && (e = e.alternate, U.H = e === null || e.memoizedState === null ? rv : $d), t;
}
function _o(t) {
  if (t !== null && typeof t === "object") {
    if (typeof t.then === "function") return Tr(t);
    if (t.$$typeof === ka) return Zt(t);
  }
  throw Error(B(438, String(t)));
}
function qd(t) {
  var e = null,
    a = q.updateQueue;
  if (a !== null && (e = a.memoCache), e == null) {
    var n = q.alternate;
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
  }), a === null && (a = Oo(), q.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0) for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = F0;
  return e.index++, a;
}
function Fa(t, e) {
  return typeof e === "function" ? e(t) : e;
}
function Us(t) {
  var e = Tt();
  return Qd(e, rt, t);
}
function Qd(t, e, a) {
  var n = t.queue;
  if (n === null) throw Error(B(311));
  n.lastRenderedReducer = a;
  var i = t.baseQueue,
    l = n.pending;
  if (l !== null) {
    if (i !== null) {
      var r = i.next;
      i.next = l.next, l.next = r;
    }
    e.baseQueue = i = l, n.pending = null;
  }
  if (l = t.baseState, i === null) t.memoizedState = l;else {
    e = i.next;
    var s = r = null,
      c = null,
      d = e,
      f = !1;
    do {
      var h = d.lane & -536870913;
      if (h !== d.lane ? (V & h) === h : (za & h) === h) {
        var m = d.revertLane;
        if (m === 0) c !== null && (c = c.next = {
          lane: 0,
          revertLane: 0,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }), h === Pi && (f = !0);else if ((za & m) === m) {
          d = d.next, m === Pi && (f = !0);
          continue;
        } else h = {
          lane: 0,
          revertLane: d.revertLane,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }, c === null ? (s = c = h, r = l) : c = c.next = h, q.lanes |= m, wn |= m;
        h = d.action, ii && a(l, h), l = d.hasEagerState ? d.eagerState : a(l, h);
      } else m = {
        lane: h,
        revertLane: d.revertLane,
        gesture: d.gesture,
        action: d.action,
        hasEagerState: d.hasEagerState,
        eagerState: d.eagerState,
        next: null
      }, c === null ? (s = c = m, r = l) : c = c.next = m, q.lanes |= h, wn |= h;
      d = d.next;
    } while (d !== null && d !== e);
    if (c === null ? r = l : c.next = s, !Be(l, t.memoizedState) && (Ft = !0, f && (a = Yi, a !== null))) throw a;
    t.memoizedState = l, t.baseState = r, t.baseQueue = c, n.lastRenderedState = l;
  }
  return i === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
}
function tu(t) {
  var e = Tt(),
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
    var r = i = i.next;
    do l = t(l, r.action), r = r.next; while (r !== i);
    Be(l, e.memoizedState) || (Ft = !0), e.memoizedState = l, e.baseQueue === null && (e.baseState = l), a.lastRenderedState = l;
  }
  return [l, n];
}
function Og(t, e, a) {
  var n = q,
    i = Tt(),
    l = X;
  if (l) {
    if (a === void 0) throw Error(B(407));
    a = a();
  } else a = e();
  var r = !Be((rt || i).memoizedState, a);
  if (r && (i.memoizedState = a, Ft = !0), i = i.queue, jd(Rg.bind(null, n, i, t), [t]), i.getSnapshot !== e || r || Rt !== null && Rt.memoizedState.tag & 1) {
    if (n.flags |= 2048, tl(9, {
      destroy: void 0
    }, Hg.bind(null, n, i, a, e), null), st === null) throw Error(B(349));
    l || (za & 127) !== 0 || _g(n, e, a);
  }
  return a;
}
function _g(t, e, a) {
  t.flags |= 16384, t = {
    getSnapshot: e,
    value: a
  }, e = q.updateQueue, e === null ? (e = Oo(), q.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
}
function Hg(t, e, a, n) {
  e.value = a, e.getSnapshot = n, Gg(e) && zg(t);
}
function Rg(t, e, a) {
  return a(function () {
    Gg(e) && zg(t);
  });
}
function Gg(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var a = e();
    return !Be(t, a);
  } catch (n) {
    return !0;
  }
}
function zg(t) {
  var e = ci(t, 2);
  e !== null && fe(e, t, 2);
}
function Ku(t) {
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
    lastRenderedReducer: Fa,
    lastRenderedState: t
  }, e;
}
function Fg(t, e, a, n) {
  return t.baseState = a, Qd(t, rt, typeof n === "function" ? n : Fa);
}
function t9(t, e, a, n, i) {
  if (Ro(t)) throw Error(B(485));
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
      then: function (r) {
        l.listeners.push(r);
      }
    };
    U.T !== null ? a(!0) : l.isTransition = !1, n(l), a = e.pending, a === null ? (l.next = e.pending = l, Ug(e, l)) : (l.next = a.next, e.pending = a.next = l);
  }
}
function Ug(t, e) {
  var {
      action: a,
      payload: n
    } = e,
    i = t.state;
  if (e.isTransition) {
    var l = U.T,
      r = {};
    U.T = r;
    try {
      var s = a(i, n),
        c = U.S;
      c !== null && c(r, s), qp(t, e, s);
    } catch (d) {
      Yu(t, e, d);
    } finally {
      l !== null && r.types !== null && (l.types = r.types), U.T = l;
    }
  } else try {
    l = a(i, n), qp(t, e, l);
  } catch (d) {
    Yu(t, e, d);
  }
}
function qp(t, e, a) {
  a !== null && typeof a === "object" && typeof a.then === "function" ? a.then(function (n) {
    Qp(t, e, n);
  }, function (n) {
    return Yu(t, e, n);
  }) : Qp(t, e, a);
}
function Qp(t, e, a) {
  e.status = "fulfilled", e.value = a, Lg(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Ug(t, a)));
}
function Yu(t, e, a) {
  var n = t.pending;
  if (t.pending = null, n !== null) {
    n = n.next;
    do e.status = "rejected", e.reason = a, Lg(e), e = e.next; while (e !== n);
  }
  __tunnel.setUrlProp(t, "action", null);
}
function Lg(t) {
  t = t.listeners;
  for (var e = 0; e < t.length; e++) (0, t[e])();
}
function qg(t, e) {
  return e;
}
function jp(t, e) {
  if (X) {
    var a = st.formState;
    if (a !== null) {
      t: {
        var n = q;
        if (X) {
          if (ht) {
            e: {
              var i = ht;
              for (var l = Le; i.nodeType !== 8;) {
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
              ht = je(i.nextSibling), n = i.data === "F!";
              break t;
            }
          }
          Cn(n);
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
  }, a.queue = n, a = nv.bind(null, q, n), n.dispatch = a, n = Ku(!1), l = Xd.bind(null, q, !1, n.queue), n = ie(), i = {
    state: e,
    dispatch: null,
    action: t,
    pending: null
  }, n.queue = i, a = t9.bind(null, q, i, l, a), i.dispatch = a, n.memoizedState = t, [e, a, !1];
}
function Kp(t) {
  var e = Tt();
  return Qg(e, rt, t);
}
function Qg(t, e, a) {
  if (e = Qd(t, e, qg)[0], t = Us(Fa)[0], typeof e === "object" && e !== null && typeof e.then === "function") try {
    var n = Tr(e);
  } catch (r) {
    if (r === ol) throw Mo;
    throw r;
  } else n = e;
  e = Tt();
  var i = e.queue,
    l = i.dispatch;
  return a !== e.memoizedState && (q.flags |= 2048, tl(9, {
    destroy: void 0
  }, e9.bind(null, i, a), null)), [n, l, t];
}
function e9(t, e) {
  __tunnel.setUrlProp(t, "action", e);
}
function Yp(t) {
  var e = Tt(),
    a = rt;
  if (a !== null) return Qg(e, a, t);
  Tt(), e = e.memoizedState, a = Tt();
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
  }, e = q.updateQueue, e === null && (e = Oo(), q.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (n = a.next, a.next = t, t.next = n, e.lastEffect = t), t;
}
function jg() {
  return Tt().memoizedState;
}
function Ls(t, e, a, n) {
  var i = ie();
  q.flags |= t, i.memoizedState = tl(1 | e, {
    destroy: void 0
  }, a, n === void 0 ? null : n);
}
function Ho(t, e, a, n) {
  var i = Tt();
  n = n === void 0 ? null : n;
  var l = i.memoizedState.inst;
  rt !== null && n !== null && Gd(n, rt.memoizedState.deps) ? i.memoizedState = tl(e, l, a, n) : (q.flags |= t, i.memoizedState = tl(1 | e, l, a, n));
}
function Vp(t, e) {
  Ls(8390656, 8, t, e);
}
function jd(t, e) {
  Ho(2048, 8, t, e);
}
function a9(t) {
  q.flags |= 4;
  var e = q.updateQueue;
  if (e === null) e = Oo(), q.updateQueue = e, e.events = [t];else {
    var a = e.events;
    a === null ? e.events = [t] : a.push(t);
  }
}
function Kg(t) {
  var e = Tt().memoizedState;
  return a9({
    ref: e,
    nextImpl: t
  }), function () {
    if ((W & 2) !== 0) throw Error(B(440));
    return e.impl.apply(void 0, arguments);
  };
}
function Yg(t, e) {
  return Ho(4, 2, t, e);
}
function Vg(t, e) {
  return Ho(4, 4, t, e);
}
function Xg(t, e) {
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
function $g(t, e, a) {
  a = a !== null && a !== void 0 ? a.concat([t]) : null, Ho(4, 4, Xg.bind(null, e, t), a);
}
function Kd() {}
function Ig(t, e) {
  var a = Tt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Gd(e, n[1])) return n[0];
  return a.memoizedState = [t, e], t;
}
function Zg(t, e) {
  var a = Tt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Gd(e, n[1])) return n[0];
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
  if (a === void 0 || (za & 1073741824) !== 0 && (V & 261930) === 0) return t.memoizedState = e;
  return t.memoizedState = a, t = Rv(), q.lanes |= t, wn |= t, a;
}
function Jg(t, e, a, n) {
  if (Be(a, e)) return a;
  if (Wi.current !== null) return t = Yd(t, a, n), Be(t, e) || (Ft = !0), t;
  if ((za & 42) === 0 || (za & 1073741824) !== 0 && (V & 261930) === 0) return Ft = !0, t.memoizedState = a;
  return t = Rv(), q.lanes |= t, wn |= t, e;
}
function Pg(t, e, a, n, i) {
  var l = tt.p;
  tt.p = l !== 0 && 8 > l ? l : 8;
  var r = U.T,
    s = {};
  U.T = s, Xd(t, !1, e, a);
  try {
    var c = i(),
      d = U.S;
    if (d !== null && d(s, c), c !== null && typeof c === "object" && typeof c.then === "function") {
      var f = JA(c, n);
      ar(t, e, f, Qe(t));
    } else ar(t, e, n, Qe(t));
  } catch (h) {
    ar(t, e, {
      then: function () {},
      status: "rejected",
      reason: h
    }, Qe());
  } finally {
    tt.p = l, r !== null && s.types !== null && (r.types = s.types), U.T = r;
  }
}
function n9() {}
function Vu(t, e, a, n) {
  if (t.tag !== 5) throw Error(B(476));
  var i = Wg(t).queue;
  Pg(t, i, e, $n, a === null ? n9 : function () {
    return tv(t), a(n);
  });
}
function Wg(t) {
  var e = t.memoizedState;
  if (e !== null) return e;
  e = {
    memoizedState: $n,
    baseState: $n,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fa,
      lastRenderedState: $n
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
      lastRenderedReducer: Fa,
      lastRenderedState: a
    },
    next: null
  }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
}
function tv(t) {
  var e = Wg(t);
  e.next === null && (e = t.alternate.memoizedState), ar(t, e.next.queue, {}, Qe());
}
function Vd() {
  return Zt(br);
}
function ev() {
  return Tt().memoizedState;
}
function av() {
  return Tt().memoizedState;
}
function i9(t) {
  for (var e = t.return; e !== null;) {
    switch (e.tag) {
      case 24:
      case 3:
        var a = Qe();
        t = Pn(a);
        var n = Wn(e, t, a);
        n !== null && (fe(n, e, a), Wl(n, e, a)), e = {
          cache: Md()
        }, t.payload = e;
        return;
    }
    e = e.return;
  }
}
function l9(t, e, a) {
  var n = Qe();
  a = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Ro(t) ? iv(e, a) : (a = Dd(t, e, a, n), a !== null && (fe(a, t, n), lv(a, e, n)));
}
function nv(t, e, a) {
  var n = Qe();
  ar(t, e, a, n);
}
function ar(t, e, a, n) {
  var i = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (Ro(t)) iv(e, i);else {
    var l = t.alternate;
    if (t.lanes === 0 && (l === null || l.lanes === 0) && (l = e.lastRenderedReducer, l !== null)) try {
      var r = e.lastRenderedState,
        s = l(r, a);
      if (i.hasEagerState = !0, i.eagerState = s, Be(s, r)) return ko(t, e, i, 0), st === null && To(), !1;
    } catch (c) {} finally {}
    if (a = Dd(t, e, i, n), a !== null) return fe(a, t, n), lv(a, e, n), !0;
  }
  return !1;
}
function Xd(t, e, a, n) {
  if (n = {
    lane: 2,
    revertLane: af(),
    gesture: null,
    action: n,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Ro(t)) {
    if (e) throw Error(B(479));
  } else e = Dd(t, a, n, 2), e !== null && fe(e, t, 2);
}
function Ro(t) {
  var e = t.alternate;
  return t === q || e !== null && e === q;
}
function iv(t, e) {
  Xi = ro = !0;
  var a = t.pending;
  a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
}
function lv(t, e, a) {
  if ((a & 4194048) !== 0) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, jh(t, a);
  }
}
var gr = {
  readContext: Zt,
  use: _o,
  useCallback: Ct,
  useContext: Ct,
  useEffect: Ct,
  useImperativeHandle: Ct,
  useLayoutEffect: Ct,
  useInsertionEffect: Ct,
  useMemo: Ct,
  useReducer: Ct,
  useRef: Ct,
  useState: Ct,
  useDebugValue: Ct,
  useDeferredValue: Ct,
  useTransition: Ct,
  useSyncExternalStore: Ct,
  useId: Ct,
  useHostTransitionStatus: Ct,
  useFormState: Ct,
  useActionState: Ct,
  useOptimistic: Ct,
  useMemoCache: Ct,
  useCacheRefresh: Ct
};
gr.useEffectEvent = Ct;
var rv = {
    readContext: Zt,
    use: _o,
    useCallback: function (t, e) {
      return ie().memoizedState = [t, e === void 0 ? null : e], t;
    },
    useContext: Zt,
    useEffect: Vp,
    useImperativeHandle: function (t, e, a) {
      a = a !== null && a !== void 0 ? a.concat([t]) : null, Ls(4194308, 4, Xg.bind(null, e, t), a);
    },
    useLayoutEffect: function (t, e) {
      return Ls(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      Ls(4, 2, t, e);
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
      }, n.queue = t, t = t.dispatch = l9.bind(null, q, t), [n.memoizedState, t];
    },
    useRef: function (t) {
      var e = ie();
      return t = {
        current: t
      }, e.memoizedState = t;
    },
    useState: function (t) {
      t = Ku(t);
      var e = t.queue,
        a = nv.bind(null, q, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Kd,
    useDeferredValue: function (t, e) {
      var a = ie();
      return Yd(a, t, e);
    },
    useTransition: function () {
      var t = Ku(!1);
      return t = Pg.bind(null, q, t.queue, !0, !1), ie().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function (t, e, a) {
      var n = q,
        i = ie();
      if (X) {
        if (a === void 0) throw Error(B(407));
        a = a();
      } else {
        if (a = e(), st === null) throw Error(B(349));
        (V & 127) !== 0 || _g(n, e, a);
      }
      i.memoizedState = a;
      var l = {
        value: a,
        getSnapshot: e
      };
      return i.queue = l, Vp(Rg.bind(null, n, l, t), [t]), n.flags |= 2048, tl(9, {
        destroy: void 0
      }, Hg.bind(null, n, l, a, e), null), a;
    },
    useId: function () {
      var t = ie(),
        e = st.identifierPrefix;
      if (X) {
        var a = da,
          n = ua;
        a = (n & ~(1 << 32 - Ee(n) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = so++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else a = PA++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Vd,
    useFormState: jp,
    useActionState: jp,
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
      return e.queue = a, e = Xd.bind(null, q, !0, a), a.dispatch = e, [t, e];
    },
    useMemoCache: qd,
    useCacheRefresh: function () {
      return ie().memoizedState = i9.bind(null, q);
    },
    useEffectEvent: function (t) {
      var e = ie(),
        a = {
          impl: t
        };
      return e.memoizedState = a, function () {
        if ((W & 2) !== 0) throw Error(B(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  },
  $d = {
    readContext: Zt,
    use: _o,
    useCallback: Ig,
    useContext: Zt,
    useEffect: jd,
    useImperativeHandle: $g,
    useInsertionEffect: Yg,
    useLayoutEffect: Vg,
    useMemo: Zg,
    useReducer: Us,
    useRef: jg,
    useState: function () {
      return Us(Fa);
    },
    useDebugValue: Kd,
    useDeferredValue: function (t, e) {
      var a = Tt();
      return Jg(a, rt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Us(Fa)[0],
        e = Tt().memoizedState;
      return [typeof t === "boolean" ? t : Tr(t), e];
    },
    useSyncExternalStore: Og,
    useId: ev,
    useHostTransitionStatus: Vd,
    useFormState: Kp,
    useActionState: Kp,
    useOptimistic: function (t, e) {
      var a = Tt();
      return Fg(a, rt, t, e);
    },
    useMemoCache: qd,
    useCacheRefresh: av
  };
$d.useEffectEvent = Kg;
var sv = {
  readContext: Zt,
  use: _o,
  useCallback: Ig,
  useContext: Zt,
  useEffect: jd,
  useImperativeHandle: $g,
  useInsertionEffect: Yg,
  useLayoutEffect: Vg,
  useMemo: Zg,
  useReducer: tu,
  useRef: jg,
  useState: function () {
    return tu(Fa);
  },
  useDebugValue: Kd,
  useDeferredValue: function (t, e) {
    var a = Tt();
    return rt === null ? Yd(a, t, e) : Jg(a, rt.memoizedState, t, e);
  },
  useTransition: function () {
    var t = tu(Fa)[0],
      e = Tt().memoizedState;
    return [typeof t === "boolean" ? t : Tr(t), e];
  },
  useSyncExternalStore: Og,
  useId: ev,
  useHostTransitionStatus: Vd,
  useFormState: Yp,
  useActionState: Yp,
  useOptimistic: function (t, e) {
    var a = Tt();
    if (rt !== null) return Fg(a, rt, t, e);
    return a.baseState = t, [t, a.queue.dispatch];
  },
  useMemoCache: qd,
  useCacheRefresh: av
};
sv.useEffectEvent = Kg;
function eu(t, e, a, n) {
  e = t.memoizedState, a = a(n, e), a = a === null || a === void 0 ? e : gt({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
}
var Xu = {
  enqueueSetState: function (t, e, a) {
    t = t._reactInternals;
    var n = Qe(),
      i = Pn(n);
    i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (fe(e, t, n), Wl(e, t, n));
  },
  enqueueReplaceState: function (t, e, a) {
    t = t._reactInternals;
    var n = Qe(),
      i = Pn(n);
    i.tag = 1, i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (fe(e, t, n), Wl(e, t, n));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var a = Qe(),
      n = Pn(a);
    n.tag = 2, e !== void 0 && e !== null && (n.callback = e), e = Wn(t, n, a), e !== null && (fe(e, t, a), Wl(e, t, a));
  }
};
function Xp(t, e, a, n, i, l, r) {
  return t = t.stateNode, typeof t.shouldComponentUpdate === "function" ? t.shouldComponentUpdate(n, l, r) : e.prototype && e.prototype.isPureReactComponent ? !dr(a, n) || !dr(i, l) : !0;
}
function $p(t, e, a, n) {
  t = e.state, typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(a, n), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(a, n), e.state !== t && Xu.enqueueReplaceState(e, e.state, null);
}
function li(t, e) {
  var a = e;
  if ("ref" in e) {
    a = {};
    for (var n in e) n !== "ref" && (a[n] = e[n]);
  }
  if (t = t.defaultProps) {
    a === e && (a = gt({}, a));
    for (var i in t) a[i] === void 0 && (a[i] = t[i]);
  }
  return a;
}
function r9(t) {
  Ws(t);
}
function s9(t) {
  console.error(t);
}
function o9(t) {
  Ws(t);
}
function oo(t, e) {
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
function Ip(t, e, a) {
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
function $u(t, e, a) {
  return a = Pn(a), a.tag = 3, a.payload = {
    element: null
  }, a.callback = function () {
    oo(t, e);
  }, a;
}
function ov(t) {
  return t = Pn(t), t.tag = 3, t;
}
function cv(t, e, a, n) {
  var i = a.type.getDerivedStateFromError;
  if (typeof i === "function") {
    var l = n.value;
    t.payload = function () {
      return i(l);
    }, t.callback = function () {
      Ip(e, a, n);
    };
  }
  var r = a.stateNode;
  r !== null && typeof r.componentDidCatch === "function" && (t.callback = function () {
    Ip(e, a, n), typeof i !== "function" && (gn === null ? gn = new Set([this]) : gn.add(this));
    var s = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: s !== null ? s : ""
    });
  });
}
function c9(t, e, a, n, i) {
  if (a.flags |= 32768, n !== null && typeof n === "object" && typeof n.then === "function") {
    if (e = a.alternate, e !== null && sl(e, a, i, !0), a = De.current, a !== null) {
      switch (a.tag) {
        case 31:
        case 13:
          return qe === null ? po() : a.alternate === null && St === 0 && (St = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === no ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([n]) : e.add(n), fu(t, n, i)), !1;
        case 22:
          return a.flags |= 65536, n === no ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([n])
          }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([n]) : a.add(n)), fu(t, n, i)), !1;
      }
      throw Error(B(435, a.tag));
    }
    return fu(t, n, i), po(), !1;
  }
  if (X) return e = De.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, n !== Ru && (t = Error(B(422), {
    cause: n
  }), mr(Ue(t, a)))) : (n !== Ru && (e = Error(B(423), {
    cause: n
  }), mr(Ue(e, a))), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, n = Ue(n, a), i = $u(t.stateNode, n, i), Wc(t, i), St !== 4 && (St = 2)), !1;
  var l = Error(B(520), {
    cause: n
  });
  if (l = Ue(l, a), lr === null ? lr = [l] : lr.push(l), St !== 4 && (St = 2), e === null) return !0;
  n = Ue(n, a), a = e;
  do {
    switch (a.tag) {
      case 3:
        return a.flags |= 65536, t = i & -i, a.lanes |= t, t = $u(a.stateNode, n, t), Wc(a, t), !1;
      case 1:
        if (e = a.type, l = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError === "function" || l !== null && typeof l.componentDidCatch === "function" && (gn === null || !gn.has(l)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = ov(i), cv(i, t, a, n), Wc(a, i), !1;
    }
    a = a.return;
  } while (a !== null);
  return !1;
}
var Id = Error(B(461)),
  Ft = !1;
function Xt(t, e, a, n) {
  e.child = t === null ? Bg(e, null, a, n) : ni(e, t.child, a, n);
}
function Zp(t, e, a, n, i) {
  a = a.render;
  var l = e.ref;
  if ("ref" in n) {
    var r = {};
    for (var s in n) s !== "ref" && (r[s] = n[s]);
  } else r = n;
  if (ai(e), n = zd(t, e, a, r, l, i), s = Fd(), t !== null && !Ft) return Ud(t, e, i), Ua(t, e, i);
  return X && s && Td(e), e.flags |= 1, Xt(t, e, n, i), e.child;
}
function Jp(t, e, a, n, i) {
  if (t === null) {
    var l = a.type;
    if (typeof l === "function" && !Nd(l) && l.defaultProps === void 0 && a.compare === null) return e.tag = 15, e.type = l, uv(t, e, l, n, i);
    return t = zs(a.type, null, n, e, e.mode, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  if (l = t.child, !Zd(t, i)) {
    var r = l.memoizedProps;
    if (a = a.compare, a = a !== null ? a : dr, a(r, n) && t.ref === e.ref) return Ua(t, e, i);
  }
  return e.flags |= 1, t = _a(l, n), t.ref = e.ref, t.return = e, e.child = t;
}
function uv(t, e, a, n, i) {
  if (t !== null) {
    var l = t.memoizedProps;
    if (dr(l, n) && t.ref === e.ref) if (Ft = !1, e.pendingProps = n = l, Zd(t, i)) (t.flags & 131072) !== 0 && (Ft = !0);else return e.lanes = t.lanes, Ua(t, e, i);
  }
  return Iu(t, e, a, n, i);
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
      return Pp(t, e, l, a, n);
    }
    if ((a & 536870912) !== 0) e.memoizedState = {
      baseLanes: 0,
      cachePool: null
    }, t !== null && Fs(e, l !== null ? l.cachePool : null), l !== null ? Lp(e, l) : Qu(), Tg(e);else return n = e.lanes = 536870912, Pp(t, e, l !== null ? l.baseLanes | a : a, a, n);
  } else l !== null ? (Fs(e, l.cachePool), Lp(e, l), sn(e), e.memoizedState = null) : (t !== null && Fs(e, null), Qu(), sn(e));
  return Xt(t, e, i, a), e.child;
}
function Yl(t, e) {
  return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  }), e.sibling;
}
function Pp(t, e, a, n, i) {
  var l = Od();
  return l = l === null ? null : {
    parent: zt._currentValue,
    pool: l
  }, e.memoizedState = {
    baseLanes: a,
    cachePool: l
  }, t !== null && Fs(e, null), Qu(), Tg(e), t !== null && sl(t, e, n, !0), e.childLanes = i, null;
}
function qs(t, e) {
  return e = co({
    mode: e.mode,
    children: e.children
  }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e;
}
function Wp(t, e, a) {
  return ni(e, t.child, null, a), t = qs(e, e.pendingProps), t.flags |= 2, Ae(e), e.memoizedState = null, t;
}
function u9(t, e, a) {
  var n = e.pendingProps,
    i = (e.flags & 128) !== 0;
  if (e.flags &= -129, t === null) {
    if (X) {
      if (n.mode === "hidden") return t = qs(e, n), e.lanes = 536870912, Yl(null, t);
      if (ju(e), (t = ht) ? (t = iy(t, Le), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: xn !== null ? {
          id: ua,
          overflow: da
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = bg(t), a.return = e, e.child = a, It = e, ht = null)) : t = null, t === null) throw Cn(e);
      return e.lanes = 536870912, null;
    }
    return qs(e, n);
  }
  var l = t.memoizedState;
  if (l !== null) {
    var r = l.dehydrated;
    if (ju(e), i) {
      if (e.flags & 256) e.flags &= -257, e = Wp(t, e, a);else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;else throw Error(B(558));
    } else if (Ft || sl(t, e, a, !1), i = (a & t.childLanes) !== 0, Ft || i) {
      if (n = st, n !== null && (r = Kh(n, a), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ci(t, r), fe(n, t, r), Id;
      po(), e = Wp(t, e, a);
    } else t = l.treeContext, ht = je(r.nextSibling), It = e, X = !0, hn = null, Le = !1, t !== null && xg(e, t), e = qs(e, n), e.flags |= 4096;
    return e;
  }
  return t = _a(t.child, {
    mode: n.mode,
    children: n.children
  }), t.ref = e.ref, e.child = t, t.return = e, t;
}
function Qs(t, e) {
  var a = e.ref;
  if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);else {
    if (typeof a !== "function" && typeof a !== "object") throw Error(B(284));
    if (t === null || t.ref !== a) e.flags |= 4194816;
  }
}
function Iu(t, e, a, n, i) {
  if (ai(e), a = zd(t, e, a, n, void 0, i), n = Fd(), t !== null && !Ft) return Ud(t, e, i), Ua(t, e, i);
  return X && n && Td(e), e.flags |= 1, Xt(t, e, a, i), e.child;
}
function th(t, e, a, n, i, l) {
  if (ai(e), e.updateQueue = null, a = Mg(e, n, a, i), kg(t), n = Fd(), t !== null && !Ft) return Ud(t, e, l), Ua(t, e, l);
  return X && n && Td(e), e.flags |= 1, Xt(t, e, a, l), e.child;
}
function eh(t, e, a, n, i) {
  if (ai(e), e.stateNode === null) {
    var l = Fi,
      r = a.contextType;
    typeof r === "object" && r !== null && (l = Zt(r)), l = new a(n, l), e.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, l.updater = Xu, e.stateNode = l, l._reactInternals = e, l = e.stateNode, l.props = n, l.state = e.memoizedState, l.refs = {}, Hd(e), r = a.contextType, l.context = typeof r === "object" && r !== null ? Zt(r) : Fi, l.state = e.memoizedState, r = a.getDerivedStateFromProps, typeof r === "function" && (eu(e, a, r, n), l.state = e.memoizedState), typeof a.getDerivedStateFromProps === "function" || typeof l.getSnapshotBeforeUpdate === "function" || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (r = l.state, typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount(), r !== l.state && Xu.enqueueReplaceState(l, l.state, null), er(e, n, l, i), tr(), l.state = e.memoizedState), typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !0;
  } else if (t === null) {
    l = e.stateNode;
    var s = e.memoizedProps,
      c = li(a, s);
    l.props = c;
    var d = l.context,
      f = a.contextType;
    r = Fi, typeof f === "object" && f !== null && (r = Zt(f));
    var h = a.getDerivedStateFromProps;
    f = typeof h === "function" || typeof l.getSnapshotBeforeUpdate === "function", s = e.pendingProps !== s, f || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (s || d !== r) && $p(e, l, n, r), nn = !1;
    var m = e.memoizedState;
    l.state = m, er(e, n, l, i), tr(), d = e.memoizedState, s || m !== d || nn ? (typeof h === "function" && (eu(e, a, h, n), d = e.memoizedState), (c = nn || Xp(e, a, c, n, m, d, r)) ? (f || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount === "function" && (e.flags |= 4194308)) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = d), l.props = n, l.state = d, l.context = r, n = c) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !1);
  } else {
    l = e.stateNode, Lu(t, e), r = e.memoizedProps, f = li(a, r), l.props = f, h = e.pendingProps, m = l.context, d = a.contextType, c = Fi, typeof d === "object" && d !== null && (c = Zt(d)), s = a.getDerivedStateFromProps, (d = typeof s === "function" || typeof l.getSnapshotBeforeUpdate === "function") || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (r !== h || m !== c) && $p(e, l, n, c), nn = !1, m = e.memoizedState, l.state = m, er(e, n, l, i), tr();
    var g = e.memoizedState;
    r !== h || m !== g || nn || t !== null && t.dependencies !== null && ao(t.dependencies) ? (typeof s === "function" && (eu(e, a, s, n), g = e.memoizedState), (f = nn || Xp(e, a, f, n, m, g, c) || t !== null && t.dependencies !== null && ao(t.dependencies)) ? (d || typeof l.UNSAFE_componentWillUpdate !== "function" && typeof l.componentWillUpdate !== "function" || (typeof l.componentWillUpdate === "function" && l.componentWillUpdate(n, g, c), typeof l.UNSAFE_componentWillUpdate === "function" && l.UNSAFE_componentWillUpdate(n, g, c)), typeof l.componentDidUpdate === "function" && (e.flags |= 4), typeof l.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024)) : (typeof l.componentDidUpdate !== "function" || r === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || r === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = g), l.props = n, l.state = g, l.context = c, n = f) : (typeof l.componentDidUpdate !== "function" || r === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || r === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), n = !1);
  }
  return l = n, Qs(t, e), n = (e.flags & 128) !== 0, l || n ? (l = e.stateNode, a = n && typeof a.getDerivedStateFromError !== "function" ? null : l.render(), e.flags |= 1, t !== null && n ? (e.child = ni(e, t.child, null, i), e.child = ni(e, null, a, i)) : Xt(t, e, a, i), e.memoizedState = l.state, t = e.child) : t = Ua(t, e, i), t;
}
function ah(t, e, a, n) {
  return ei(), e.flags |= 256, Xt(t, e, a, n), e.child;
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
    cachePool: Sg()
  };
}
function iu(t, e, a) {
  return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ce), t;
}
function fv(t, e, a) {
  var n = e.pendingProps,
    i = !1,
    l = (e.flags & 128) !== 0,
    r;
  if ((r = l) || (r = t !== null && t.memoizedState === null ? !1 : (Nt.current & 2) !== 0), r && (i = !0, e.flags &= -129), r = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
    if (X) {
      if (i ? rn(e) : sn(e), (t = ht) ? (t = iy(t, Le), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: xn !== null ? {
          id: ua,
          overflow: da
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = bg(t), a.return = e, e.child = a, It = e, ht = null)) : t = null, t === null) throw Cn(e);
      return dd(t) ? e.lanes = 32 : e.lanes = 536870912, null;
    }
    var s = n.children;
    if (n = n.fallback, i) return sn(e), i = e.mode, s = co({
      mode: "hidden",
      children: s
    }, i), n = In(n, i, a, null), s.return = e, n.return = e, s.sibling = n, e.child = s, n = e.child, n.memoizedState = nu(a), n.childLanes = iu(t, r, a), e.memoizedState = au, Yl(null, n);
    return rn(e), Zu(e, s);
  }
  var c = t.memoizedState;
  if (c !== null && (s = c.dehydrated, s !== null)) {
    if (l) e.flags & 256 ? (rn(e), e.flags &= -257, e = lu(t, e, a)) : e.memoizedState !== null ? (sn(e), e.child = t.child, e.flags |= 128, e = null) : (sn(e), s = n.fallback, i = e.mode, n = co({
      mode: "visible",
      children: n.children
    }, i), s = In(s, i, a, null), s.flags |= 2, n.return = e, s.return = e, n.sibling = s, e.child = n, ni(e, t.child, null, a), n = e.child, n.memoizedState = nu(a), n.childLanes = iu(t, r, a), e.memoizedState = au, e = Yl(null, n));else if (rn(e), dd(s)) {
      if (r = s.nextSibling && s.nextSibling.dataset, r) var d = r.dgst;
      r = d, n = Error(B(419)), n.stack = "", n.digest = r, mr({
        value: n,
        source: null,
        stack: null
      }), e = lu(t, e, a);
    } else if (Ft || sl(t, e, a, !1), r = (a & t.childLanes) !== 0, Ft || r) {
      if (r = st, r !== null && (n = Kh(r, a), n !== 0 && n !== c.retryLane)) throw c.retryLane = n, ci(t, n), fe(r, t, n), Id;
      ud(s) || po(), e = lu(t, e, a);
    } else ud(s) ? (e.flags |= 192, e.child = t.child, e = null) : (t = c.treeContext, ht = je(s.nextSibling), It = e, X = !0, hn = null, Le = !1, t !== null && xg(e, t), e = Zu(e, n.children), e.flags |= 4096);
    return e;
  }
  if (i) return sn(e), s = n.fallback, i = e.mode, c = t.child, d = c.sibling, n = _a(c, {
    mode: "hidden",
    children: n.children
  }), n.subtreeFlags = c.subtreeFlags & 65011712, d !== null ? s = _a(d, s) : (s = In(s, i, a, null), s.flags |= 2), s.return = e, n.return = e, n.sibling = s, e.child = n, Yl(null, n), n = e.child, s = t.child.memoizedState, s === null ? s = nu(a) : (i = s.cachePool, i !== null ? (c = zt._currentValue, i = i.parent !== c ? {
    parent: c,
    pool: c
  } : i) : i = Sg(), s = {
    baseLanes: s.baseLanes | a,
    cachePool: i
  }), n.memoizedState = s, n.childLanes = iu(t, r, a), e.memoizedState = au, Yl(t.child, n);
  return rn(e), a = t.child, t = a.sibling, a = _a(a, {
    mode: "visible",
    children: n.children
  }), a.return = e, a.sibling = null, t !== null && (r = e.deletions, r === null ? (e.deletions = [t], e.flags |= 16) : r.push(t)), e.child = a, e.memoizedState = null, a;
}
function Zu(t, e) {
  return e = co({
    mode: "visible",
    children: e
  }, t.mode), e.return = t, t.child = e;
}
function co(t, e) {
  return t = xe(22, t, null, e), t.lanes = 0, t;
}
function lu(t, e, a) {
  return ni(e, t.child, null, a), t = Zu(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t;
}
function nh(t, e, a) {
  t.lanes |= e;
  var n = t.alternate;
  n !== null && (n.lanes |= e), zu(t.return, e, a);
}
function ru(t, e, a, n, i, l) {
  var r = t.memoizedState;
  r === null ? t.memoizedState = {
    isBackwards: e,
    rendering: null,
    renderingStartTime: 0,
    last: n,
    tail: a,
    tailMode: i,
    treeForkCount: l
  } : (r.isBackwards = e, r.rendering = null, r.renderingStartTime = 0, r.last = n, r.tail = a, r.tailMode = i, r.treeForkCount = l);
}
function mv(t, e, a) {
  var n = e.pendingProps,
    i = n.revealOrder,
    l = n.tail;
  n = n.children;
  var r = Nt.current,
    s = (r & 2) !== 0;
  if (s ? (r = r & 1 | 2, e.flags |= 128) : r &= 1, ut(Nt, r), Xt(t, e, n, a), n = X ? fr : 0, !s && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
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
      for (i = null; a !== null;) t = a.alternate, t !== null && lo(t) === null && (i = a), a = a.sibling;
      a = i, a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), ru(e, !1, i, a, l, n);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      a = null, i = e.child;
      for (e.child = null; i !== null;) {
        if (t = i.alternate, t !== null && lo(t) === null) {
          e.child = i;
          break;
        }
        t = i.sibling, i.sibling = a, a = i, i = t;
      }
      ru(e, !0, a, null, l, n);
      break;
    case "together":
      ru(e, !1, null, null, void 0, n);
      break;
    default:
      e.memoizedState = null;
  }
  return e.child;
}
function Ua(t, e, a) {
  if (t !== null && (e.dependencies = t.dependencies), wn |= e.lanes, (a & e.childLanes) === 0) if (t !== null) {
    if (sl(t, e, a, !1), (a & e.childLanes) === 0) return null;
  } else return null;
  if (t !== null && e.child !== t.child) throw Error(B(153));
  if (e.child !== null) {
    t = e.child, a = _a(t, t.pendingProps), e.child = a;
    for (a.return = e; t.sibling !== null;) t = t.sibling, a = a.sibling = _a(t, t.pendingProps), a.return = e;
    a.sibling = null;
  }
  return e.child;
}
function Zd(t, e) {
  if ((t.lanes & e) !== 0) return !0;
  return t = t.dependencies, t !== null && ao(t) ? !0 : !1;
}
function d9(t, e, a) {
  switch (e.tag) {
    case 3:
      Is(e, e.stateNode.containerInfo), ln(e, zt, t.memoizedState.cache), ei();
      break;
    case 27:
    case 5:
      wu(e);
      break;
    case 4:
      Is(e, e.stateNode.containerInfo);
      break;
    case 10:
      ln(e, e.type, e.memoizedProps.value);
      break;
    case 31:
      if (e.memoizedState !== null) return e.flags |= 128, ju(e), null;
      break;
    case 13:
      var n = e.memoizedState;
      if (n !== null) {
        if (n.dehydrated !== null) return rn(e), e.flags |= 128, null;
        if ((a & e.child.childLanes) !== 0) return fv(t, e, a);
        return rn(e), t = Ua(t, e, a), t !== null ? t.sibling : null;
      }
      rn(e);
      break;
    case 19:
      var i = (t.flags & 128) !== 0;
      if (n = (a & e.childLanes) !== 0, n || (sl(t, e, a, !1), n = (a & e.childLanes) !== 0), i) {
        if (n) return mv(t, e, a);
        e.flags |= 128;
      }
      if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ut(Nt, Nt.current), n) break;else return null;
    case 22:
      return e.lanes = 0, dv(t, e, a, e.pendingProps);
    case 24:
      ln(e, zt, t.memoizedState.cache);
  }
  return Ua(t, e, a);
}
function pv(t, e, a) {
  if (t !== null) {
    if (t.memoizedProps !== e.pendingProps) Ft = !0;else {
      if (!Zd(t, a) && (e.flags & 128) === 0) return Ft = !1, d9(t, e, a);
      Ft = (t.flags & 131072) !== 0 ? !0 : !1;
    }
  } else Ft = !1, X && (e.flags & 1048576) !== 0 && Ag(e, fr, e.index);
  switch (e.lanes = 0, e.tag) {
    case 16:
      t: {
        var n = e.pendingProps;
        if (t = Vn(e.elementType), e.type = t, typeof t === "function") Nd(t) ? (n = li(t, n), e.tag = 1, e = eh(null, e, t, n, a)) : (e.tag = 0, e = Iu(null, e, t, n, a));else {
          if (t !== void 0 && t !== null) {
            var i = t.$$typeof;
            if (i === hd) {
              e.tag = 11, e = Zp(null, e, t, n, a);
              break t;
            } else if (i === gd) {
              e.tag = 14, e = Jp(null, e, t, n, a);
              break t;
            }
          }
          throw e = Cu(t) || t, Error(B(306, e, ""));
        }
      }
      return e;
    case 0:
      return Iu(t, e, e.type, e.pendingProps, a);
    case 1:
      return n = e.type, i = li(n, e.pendingProps), eh(t, e, n, i, a);
    case 3:
      t: {
        if (Is(e, e.stateNode.containerInfo), t === null) throw Error(B(387));
        n = e.pendingProps;
        var l = e.memoizedState;
        i = l.element, Lu(t, e), er(e, n, null, a);
        var r = e.memoizedState;
        if (n = r.cache, ln(e, zt, n), n !== l.cache && Fu(e, [zt], a, !0), tr(), n = r.element, l.isDehydrated) {
          if (l = {
            element: n,
            isDehydrated: !1,
            cache: r.cache
          }, e.updateQueue.baseState = l, e.memoizedState = l, e.flags & 256) {
            e = ah(t, e, n, a);
            break t;
          } else if (n !== i) {
            i = Ue(Error(B(424)), e), mr(i), e = ah(t, e, n, a);
            break t;
          } else {
            switch (t = e.stateNode.containerInfo, t.nodeType) {
              case 9:
                t = t.body;
                break;
              default:
                t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
            }
            ht = je(t.firstChild), It = e, X = !0, hn = null, Le = !0, a = Bg(e, null, n, a);
            for (e.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
          }
        } else {
          if (ei(), n === i) {
            e = Ua(t, e, a);
            break t;
          }
          Xt(t, e, n, a);
        }
        e = e.child;
      }
      return e;
    case 26:
      return Qs(t, e), t === null ? (a = Sh(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : X || (a = e.type, t = e.pendingProps, n = yo(pn.current).createElement(a), n[$t] = e, n[me] = t, Jt(n, a, t), jt(n), e.stateNode = n) : e.memoizedState = Sh(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
    case 27:
      return wu(e), t === null && X && (n = e.stateNode = ly(e.type, e.pendingProps, pn.current), It = e, Le = !0, i = ht, Bn(e.type) ? (fd = i, ht = je(n.firstChild)) : ht = i), Xt(t, e, e.pendingProps.children, a), Qs(t, e), t === null && (e.flags |= 4194304), e.child;
    case 5:
      if (t === null && X) {
        if (i = n = ht) n = U9(n, e.type, e.pendingProps, Le), n !== null ? (e.stateNode = n, It = e, ht = je(n.firstChild), Le = !1, i = !0) : i = !1;
        i || Cn(e);
      }
      return wu(e), i = e.type, l = e.pendingProps, r = t !== null ? t.memoizedProps : null, n = l.children, od(i, l) ? n = null : r !== null && od(i, r) && (e.flags |= 32), e.memoizedState !== null && (i = zd(t, e, WA, null, null, a), br._currentValue = i), Qs(t, e), Xt(t, e, n, a), e.child;
    case 6:
      if (t === null && X) {
        if (t = a = ht) a = L9(a, e.pendingProps, Le), a !== null ? (e.stateNode = a, It = e, ht = null, t = !0) : t = !1;
        t || Cn(e);
      }
      return null;
    case 13:
      return fv(t, e, a);
    case 4:
      return Is(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = ni(e, null, n, a) : Xt(t, e, n, a), e.child;
    case 11:
      return Zp(t, e, e.type, e.pendingProps, a);
    case 7:
      return Xt(t, e, e.pendingProps, a), e.child;
    case 8:
      return Xt(t, e, e.pendingProps.children, a), e.child;
    case 12:
      return Xt(t, e, e.pendingProps.children, a), e.child;
    case 10:
      return n = e.pendingProps, ln(e, e.type, n.value), Xt(t, e, n.children, a), e.child;
    case 9:
      return i = e.type._context, n = e.pendingProps.children, ai(e), i = Zt(i), n = n(i), e.flags |= 1, Xt(t, e, n, a), e.child;
    case 14:
      return Jp(t, e, e.type, e.pendingProps, a);
    case 15:
      return uv(t, e, e.type, e.pendingProps, a);
    case 19:
      return mv(t, e, a);
    case 31:
      return u9(t, e, a);
    case 22:
      return dv(t, e, a, e.pendingProps);
    case 24:
      return ai(e), n = Zt(zt), t === null ? (i = Od(), i === null && (i = st, l = Md(), i.pooledCache = l, l.refCount++, l !== null && (i.pooledCacheLanes |= a), i = l), e.memoizedState = {
        parent: n,
        cache: i
      }, Hd(e), ln(e, zt, i)) : ((t.lanes & a) !== 0 && (Lu(t, e), er(e, null, null, a), tr()), i = t.memoizedState, l = e.memoizedState, i.parent !== n ? (i = {
        parent: n,
        cache: n
      }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), ln(e, zt, n)) : (n = l.cache, ln(e, zt, n), n !== i.cache && Fu(e, [zt], a, !0))), Xt(t, e, e.pendingProps.children, a), e.child;
    case 29:
      throw e.pendingProps;
  }
  throw Error(B(156, e.tag));
}
function wa(t) {
  t.flags |= 4;
}
function su(t, e, a, n, i) {
  if (e = (t.mode & 32) !== 0) e = !1;
  if (e) {
    if (t.flags |= 16777216, (i & 335544128) === i) if (t.stateNode.complete) t.flags |= 8192;else if (Fv()) t.flags |= 8192;else throw Jn = no, _d;
  } else t.flags &= -16777217;
}
function ih(t, e) {
  if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;else if (t.flags |= 16777216, !oy(e)) if (Fv()) t.flags |= 8192;else throw Jn = no, _d;
}
function Ds(t, e) {
  e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? qh() : 536870912, t.lanes |= e, el |= e);
}
function zl(t, e) {
  if (!X) switch (t.tailMode) {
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
function pt(t) {
  var e = t.alternate !== null && t.alternate.child === t.child,
    a = 0,
    n = 0;
  if (e) for (var i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = t, i = i.sibling;else for (i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = t, i = i.sibling;
  return t.subtreeFlags |= n, t.childLanes = a, e;
}
function f9(t, e, a) {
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
      return pt(e), null;
    case 1:
      return pt(e), null;
    case 3:
      if (a = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Ha(zt), Ii(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), t === null || t.child === null) Ei(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Pc());
      return pt(e), null;
    case 26:
      var {
        type: i,
        memoizedState: l
      } = e;
      return t === null ? (wa(e), l !== null ? (pt(e), ih(e, l)) : (pt(e), su(e, i, null, n, a))) : l ? l !== t.memoizedState ? (wa(e), pt(e), ih(e, l)) : (pt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && wa(e), pt(e), su(e, i, t, n, a)), null;
    case 27:
      if (Zs(e), a = pn.current, i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return pt(e), null;
        }
        t = ma.current, Ei(e) ? _p(e, t) : (t = ly(i, n, a), e.stateNode = t, wa(e));
      }
      return pt(e), null;
    case 5:
      if (Zs(e), i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return pt(e), null;
        }
        if (l = ma.current, Ei(e)) _p(e, l);else {
          var r = yo(pn.current);
          switch (l) {
            case 1:
              l = r.createElementNS("http://www.w3.org/2000/svg", i);
              break;
            case 2:
              l = r.createElementNS("http://www.w3.org/1998/Math/MathML", i);
              break;
            default:
              switch (i) {
                case "svg":
                  l = r.createElementNS("http://www.w3.org/2000/svg", i);
                  break;
                case "math":
                  l = r.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                  break;
                case "script":
                  l = r.createElement("div"), __tunnel.setInnerHTML(l, "<script><\/script>", "innerHTML"), l = l.removeChild(l.firstChild);
                  break;
                case "select":
                  l = typeof n.is === "string" ? r.createElement("select", {
                    is: n.is
                  }) : r.createElement("select"), n.multiple ? l.multiple = !0 : n.size && (l.size = n.size);
                  break;
                default:
                  l = typeof n.is === "string" ? r.createElement(i, {
                    is: n.is
                  }) : r.createElement(i);
              }
          }
          l[$t] = e, l[me] = n;
          t: for (r = e.child; r !== null;) {
            if (r.tag === 5 || r.tag === 6) l.appendChild(r.stateNode);else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
              r.child.return = r, r = r.child;
              continue;
            }
            if (r === e) break t;
            for (; r.sibling === null;) {
              if (r.return === null || r.return === e) break t;
              r = r.return;
            }
            r.sibling.return = r.return, r = r.sibling;
          }
          e.stateNode = l;
          t: switch (Jt(l, i, n), i) {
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
      return pt(e), su(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
    case 6:
      if (t && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (typeof n !== "string" && e.stateNode === null) throw Error(B(166));
        if (t = pn.current, Ei(e)) {
          if (t = e.stateNode, a = e.memoizedProps, n = null, i = It, i !== null) switch (i.tag) {
            case 27:
            case 5:
              n = i.memoizedProps;
          }
          t[$t] = e, t = t.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || ey(t.nodeValue, a) ? !0 : !1, t || Cn(e, !0);
        } else t = yo(t).createTextNode(n), t[$t] = e, e.stateNode = t;
      }
      return pt(e), null;
    case 31:
      if (a = e.memoizedState, t === null || t.memoizedState !== null) {
        if (n = Ei(e), a !== null) {
          if (t === null) {
            if (!n) throw Error(B(318));
            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(557));
            t[$t] = e;
          } else ei(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          pt(e), t = !1;
        } else a = Pc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
        if (!t) {
          if (e.flags & 256) return Ae(e), e;
          return Ae(e), null;
        }
        if ((e.flags & 128) !== 0) throw Error(B(558));
      }
      return pt(e), null;
    case 13:
      if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
        if (i = Ei(e), n !== null && n.dehydrated !== null) {
          if (t === null) {
            if (!i) throw Error(B(318));
            if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(B(317));
            i[$t] = e;
          } else ei(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          pt(e), i = !1;
        } else i = Pc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
        if (!i) {
          if (e.flags & 256) return Ae(e), e;
          return Ae(e), null;
        }
      }
      if (Ae(e), (e.flags & 128) !== 0) return e.lanes = a, e;
      return a = n !== null, t = t !== null && t.memoizedState !== null, a && (n = e.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== i && (n.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Ds(e, e.updateQueue), pt(e), null;
    case 4:
      return Ii(), t === null && Wv(e.stateNode.containerInfo), pt(e), null;
    case 10:
      return Ha(e.type), pt(e), null;
    case 19:
      if (Kt(Nt), n = e.memoizedState, n === null) return pt(e), null;
      if (i = (e.flags & 128) !== 0, l = n.rendering, l === null) {
        if (i) zl(n, !1);else {
          if (St !== 0 || t !== null && (t.flags & 128) !== 0) for (t = e.child; t !== null;) {
            if (l = lo(t), l !== null) {
              e.flags |= 128, zl(n, !1), t = l.updateQueue, e.updateQueue = t, Ds(e, t), e.subtreeFlags = 0, t = a;
              for (a = e.child; a !== null;) yg(a, t), a = a.sibling;
              return ut(Nt, Nt.current & 1 | 2), X && Na(e, n.treeForkCount), e.child;
            }
            t = t.sibling;
          }
          n.tail !== null && Se() > fo && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        }
      } else {
        if (!i) if (t = lo(l), t !== null) {
          if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, Ds(e, t), zl(n, !0), n.tail === null && n.tailMode === "hidden" && !l.alternate && !X) return pt(e), null;
        } else 2 * Se() - n.renderingStartTime > fo && a !== 536870912 && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        n.isBackwards ? (l.sibling = e.child, e.child = l) : (t = n.last, t !== null ? t.sibling = l : e.child = l, n.last = l);
      }
      if (n.tail !== null) return t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Se(), t.sibling = null, a = Nt.current, ut(Nt, i ? a & 1 | 2 : a & 1), X && Na(e, n.treeForkCount), t;
      return pt(e), null;
    case 22:
    case 23:
      return Ae(e), Rd(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (pt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : pt(e), a = e.updateQueue, a !== null && Ds(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048), t !== null && Kt(Zn), null;
    case 24:
      return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ha(zt), pt(e), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(B(156, e.tag));
}
function m9(t, e) {
  switch (kd(e), e.tag) {
    case 1:
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 3:
      return Ha(zt), Ii(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
    case 26:
    case 27:
    case 5:
      return Zs(e), null;
    case 31:
      if (e.memoizedState !== null) {
        if (Ae(e), e.alternate === null) throw Error(B(340));
        ei();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 13:
      if (Ae(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
        if (e.alternate === null) throw Error(B(340));
        ei();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 19:
      return Kt(Nt), null;
    case 4:
      return Ii(), null;
    case 10:
      return Ha(e.type), null;
    case 22:
    case 23:
      return Ae(e), Rd(), t !== null && Kt(Zn), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 24:
      return Ha(zt), null;
    case 25:
      return null;
    default:
      return null;
  }
}
function hv(t, e) {
  switch (kd(e), e.tag) {
    case 3:
      Ha(zt), Ii();
      break;
    case 26:
    case 27:
    case 5:
      Zs(e);
      break;
    case 4:
      Ii();
      break;
    case 31:
      e.memoizedState !== null && Ae(e);
      break;
    case 13:
      Ae(e);
      break;
    case 19:
      Kt(Nt);
      break;
    case 10:
      Ha(e.type);
      break;
    case 22:
    case 23:
      Ae(e), Rd(), t !== null && Kt(Zn);
      break;
    case 24:
      Ha(zt);
  }
}
function kr(t, e) {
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
            r = a.inst;
          n = l(), r.destroy = n;
        }
        a = a.next;
      } while (a !== i);
    }
  } catch (s) {
    it(e, e.return, s);
  }
}
function Sn(t, e, a) {
  try {
    var n = e.updateQueue,
      i = n !== null ? n.lastEffect : null;
    if (i !== null) {
      var l = i.next;
      n = l;
      do {
        if ((n.tag & t) === t) {
          var r = n.inst,
            s = r.destroy;
          if (s !== void 0) {
            r.destroy = void 0, i = e;
            var c = a,
              d = s;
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
      Ng(e, a);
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
function nr(t, e) {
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
    _9(n, t.type, a, e), n[me] = e;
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
function Ju(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a !== null && a !== void 0 || e.onclick !== null || (e.onclick = Ma));else if (n !== 4 && (n === 27 && Bn(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null)) for (Ju(t, e, a), t = t.sibling; t !== null;) Ju(t, e, a), t = t.sibling;
}
function uo(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);else if (n !== 4 && (n === 27 && Bn(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (uo(t, e, a), t = t.sibling; t !== null;) uo(t, e, a), t = t.sibling;
}
function Av(t) {
  var {
    stateNode: e,
    memoizedProps: a
  } = t;
  try {
    for (var n = t.type, i = e.attributes; i.length;) e.removeAttributeNode(i[0]);
    Jt(e, n, a), e[$t] = t, e[me] = a;
  } catch (l) {
    it(t, t.return, l);
  }
}
var Ta = !1,
  Gt = !1,
  uu = !1,
  lh = typeof WeakSet === "function" ? WeakSet : Set,
  Qt = null;
function p9(t, e) {
  if (t = t.containerInfo, rd = Co, t = ug(t), Ed(t)) {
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
        var r = 0,
          s = -1,
          c = -1,
          d = 0,
          f = 0,
          h = t,
          m = null;
        e: for (;;) {
          for (var g;;) {
            if (h !== a || i !== 0 && h.nodeType !== 3 || (s = r + i), h !== l || n !== 0 && h.nodeType !== 3 || (c = r + n), h.nodeType === 3 && (r += h.nodeValue.length), (g = h.firstChild) === null) break;
            m = h, h = g;
          }
          for (;;) {
            if (h === t) break e;
            if (m === a && ++d === i && (s = r), m === l && ++f === n && (c = r), (g = h.nextSibling) !== null) break;
            h = m, m = h.parentNode;
          }
          h = g;
        }
        a = s === -1 || c === -1 ? null : {
          start: s,
          end: c
        };
      } else a = null;
    }
    a = a || {
      start: 0,
      end: 0
    };
  } else a = null;
  sd = {
    focusedElem: t,
    selectionRange: a
  }, Co = !1;
  for (Qt = e; Qt !== null;) if (e = Qt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Qt = t;else for (; Qt !== null;) {
    switch (e = Qt, l = e.alternate, t = e.flags, e.tag) {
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
      t.return = e.return, Qt = t;
      break;
    }
    Qt = e.return;
  }
}
function xv(t, e, a) {
  var n = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 15:
      Ba(t, a), n & 4 && kr(5, a);
      break;
    case 1:
      if (Ba(t, a), n & 4) if (t = a.stateNode, e === null) try {
        t.componentDidMount();
      } catch (r) {
        it(a, a.return, r);
      } else {
        var i = li(a.type, e.memoizedProps);
        e = e.memoizedState;
        try {
          t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate);
        } catch (r) {
          it(a, a.return, r);
        }
      }
      n & 64 && gv(a), n & 512 && nr(a, a.return);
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
          Ng(t, e);
        } catch (r) {
          it(a, a.return, r);
        }
      }
      break;
    case 27:
      e === null && n & 4 && Av(a);
    case 26:
    case 5:
      Ba(t, a), e === null && n & 4 && yv(a), n & 512 && nr(a, a.return);
      break;
    case 12:
      Ba(t, a);
      break;
    case 31:
      Ba(t, a), n & 4 && wv(t, a);
      break;
    case 13:
      Ba(t, a), n & 4 && Ev(t, a), n & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = S9.bind(null, a), q9(t, a))));
      break;
    case 22:
      if (n = a.memoizedState !== null || Ta, !n) {
        e = e !== null && e.memoizedState !== null || Gt, i = Ta;
        var l = Gt;
        Ta = n, (Gt = e) && !l ? Da(t, a, (a.subtreeFlags & 8772) !== 0) : Ba(t, a), Ta = i, Gt = l;
      }
      break;
    case 30:
      break;
    default:
      Ba(t, a);
  }
}
function Cv(t) {
  var e = t.alternate;
  e !== null && (t.alternate = null, Cv(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && bd(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
}
var yt = null,
  ue = !1;
function Ea(t, e, a) {
  for (a = a.child; a !== null;) Sv(t, e, a), a = a.sibling;
}
function Sv(t, e, a) {
  if (we && typeof we.onCommitFiberUnmount === "function") try {
    we.onCommitFiberUnmount(Sr, a);
  } catch (l) {}
  switch (a.tag) {
    case 26:
      Gt || fa(a, e), Ea(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
      break;
    case 27:
      Gt || fa(a, e);
      var n = yt,
        i = ue;
      Bn(a.type) && (yt = a.stateNode, ue = !1), Ea(t, e, a), sr(a.stateNode), yt = n, ue = i;
      break;
    case 5:
      Gt || fa(a, e);
    case 6:
      if (n = yt, i = ue, yt = null, Ea(t, e, a), yt = n, ue = i, yt !== null) if (ue) try {
        (yt.nodeType === 9 ? yt.body : yt.nodeName === "HTML" ? yt.ownerDocument.body : yt).removeChild(a.stateNode);
      } catch (l) {
        it(a, e, l);
      } else try {
        yt.removeChild(a.stateNode);
      } catch (l) {
        it(a, e, l);
      }
      break;
    case 18:
      yt !== null && (ue ? (t = yt, yh(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), ll(t)) : yh(yt, a.stateNode));
      break;
    case 4:
      n = yt, i = ue, yt = a.stateNode.containerInfo, ue = !0, Ea(t, e, a), yt = n, ue = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      Sn(2, a, e), Gt || Sn(4, a, e), Ea(t, e, a);
      break;
    case 1:
      Gt || (fa(a, e), n = a.stateNode, typeof n.componentWillUnmount === "function" && vv(a, e, n)), Ea(t, e, a);
      break;
    case 21:
      Ea(t, e, a);
      break;
    case 22:
      Gt = (n = Gt) || a.memoizedState !== null, Ea(t, e, a), Gt = n;
      break;
    default:
      Ea(t, e, a);
  }
}
function wv(t, e) {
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
function h9(t) {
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
function Ns(t, e) {
  var a = h9(t);
  e.forEach(function (n) {
    if (!a.has(n)) {
      a.add(n);
      var i = w9.bind(null, t, n);
      n.then(i, i);
    }
  });
}
function oe(t, e) {
  var a = e.deletions;
  if (a !== null) for (var n = 0; n < a.length; n++) {
    var i = a[n],
      l = t,
      r = e,
      s = r;
    t: for (; s !== null;) {
      switch (s.tag) {
        case 27:
          if (Bn(s.type)) {
            yt = s.stateNode, ue = !1;
            break t;
          }
          break;
        case 5:
          yt = s.stateNode, ue = !1;
          break t;
        case 3:
        case 4:
          yt = s.stateNode.containerInfo, ue = !0;
          break t;
      }
      s = s.return;
    }
    if (yt === null) throw Error(B(160));
    Sv(l, r, i), yt = null, ue = !1, l = i.alternate, l !== null && (l.return = null), i.return = null;
  }
  if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) Bv(e, t), e = e.sibling;
}
var Pe = null;
function Bv(t, e) {
  var a = t.alternate,
    n = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      oe(e, t), ce(t), n & 4 && (Sn(3, t, t.return), kr(3, t), Sn(5, t, t.return));
      break;
    case 1:
      oe(e, t), ce(t), n & 512 && (Gt || a === null || fa(a, a.return)), n & 64 && Ta && (t = t.updateQueue, t !== null && (n = t.callbacks, n !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
      break;
    case 26:
      var i = Pe;
      if (oe(e, t), ce(t), n & 512 && (Gt || a === null || fa(a, a.return)), n & 4) {
        var l = a !== null ? a.memoizedState : null;
        if (n = t.memoizedState, a === null) {
          if (n === null) {
            if (t.stateNode === null) {
              t: {
                n = t.type, a = t.memoizedProps, i = i.ownerDocument || i;
                e: switch (n) {
                  case "title":
                    if (l = i.getElementsByTagName("title")[0], !l || l[Br] || l[$t] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) l = i.createElement(n), i.head.insertBefore(l, i.querySelector("head > title"));
                    Jt(l, n, a), l[$t] = t, jt(l), n = l;
                    break t;
                  case "link":
                    var r = Eh("link", "href", i).get(n + (a.href || ""));
                    if (r) {
                      for (var s = 0; s < r.length; s++) if (l = r[s], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        r.splice(s, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Jt(l, n, a), i.head.appendChild(l);
                    break;
                  case "meta":
                    if (r = Eh("meta", "content", i).get(n + (a.content || ""))) {
                      for (s = 0; s < r.length; s++) if (l = r[s], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                        r.splice(s, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Jt(l, n, a), i.head.appendChild(l);
                    break;
                  default:
                    throw Error(B(468, n));
                }
                l[$t] = t, jt(l), n = l;
              }
              t.stateNode = n;
            } else Bh(i, t.type, t.stateNode);
          } else t.stateNode = wh(i, n, t.memoizedProps);
        } else l !== n ? (l === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : l.count--, n === null ? Bh(i, t.type, t.stateNode) : wh(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && ou(t, t.memoizedProps, a.memoizedProps);
      }
      break;
    case 27:
      oe(e, t), ce(t), n & 512 && (Gt || a === null || fa(a, a.return)), a !== null && n & 4 && ou(t, t.memoizedProps, a.memoizedProps);
      break;
    case 5:
      if (oe(e, t), ce(t), n & 512 && (Gt || a === null || fa(a, a.return)), t.flags & 32) {
        i = t.stateNode;
        try {
          Ji(i, "");
        } catch (A) {
          it(t, t.return, A);
        }
      }
      n & 4 && t.stateNode != null && (i = t.memoizedProps, ou(t, i, a !== null ? a.memoizedProps : i)), n & 1024 && (uu = !0);
      break;
    case 6:
      if (oe(e, t), ce(t), n & 4) {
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
      if (Ys = null, i = Pe, Pe = bo(e.containerInfo), oe(e, t), Pe = i, ce(t), n & 4 && a !== null && a.memoizedState.isDehydrated) try {
        ll(e.containerInfo);
      } catch (A) {
        it(t, t.return, A);
      }
      uu && (uu = !1, Dv(t));
      break;
    case 4:
      n = Pe, Pe = bo(t.stateNode.containerInfo), oe(e, t), ce(t), Pe = n;
      break;
    case 12:
      oe(e, t), ce(t);
      break;
    case 31:
      oe(e, t), ce(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Ns(t, n)));
      break;
    case 13:
      oe(e, t), ce(t), t.child.flags & 8192 && t.memoizedState !== null !== (a !== null && a.memoizedState !== null) && (Go = Se()), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Ns(t, n)));
      break;
    case 22:
      i = t.memoizedState !== null;
      var c = a !== null && a.memoizedState !== null,
        d = Ta,
        f = Gt;
      if (Ta = d || i, Gt = f || c, oe(e, t), Gt = f, Ta = d, ce(t), n & 8192) t: for (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, i && (a === null || c || Ta || Gt || Xn(t)), a = null, e = t;;) {
        if (e.tag === 5 || e.tag === 26) {
          if (a === null) {
            c = a = e;
            try {
              if (l = c.stateNode, i) r = __tunnel.getStyle(l), typeof r.setProperty === "function" ? r.setProperty("display", "none", "important") : r.display = "none";else {
                s = c.stateNode;
                var h = __tunnel.getStyle(c.memoizedProps),
                  m = h !== void 0 && h !== null && h.hasOwnProperty("display") ? h.display : null;
                __tunnel.setStyle(s, "display", m == null || typeof m === "boolean" ? "" : ("" + m).trim());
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
      n & 4 && (n = t.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, Ns(t, a))));
      break;
    case 19:
      oe(e, t), ce(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Ns(t, n)));
      break;
    case 30:
      break;
    case 21:
      break;
    default:
      oe(e, t), ce(t);
  }
}
function ce(t) {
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
          uo(t, l, i);
          break;
        case 5:
          var r = a.stateNode;
          a.flags & 32 && (Ji(r, ""), a.flags &= -33);
          var s = cu(t);
          uo(t, s, r);
          break;
        case 3:
        case 4:
          var c = a.stateNode.containerInfo,
            d = cu(t);
          Ju(t, d, c);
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
function Dv(t) {
  if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
    var e = t;
    Dv(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
  }
}
function Ba(t, e) {
  if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) xv(t, e.alternate, e), e = e.sibling;
}
function Xn(t) {
  for (t = t.child; t !== null;) {
    var e = t;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Sn(4, e, e.return), Xn(e);
        break;
      case 1:
        fa(e, e.return);
        var a = e.stateNode;
        typeof a.componentWillUnmount === "function" && vv(e, e.return, a), Xn(e);
        break;
      case 27:
        sr(e.stateNode);
      case 26:
      case 5:
        fa(e, e.return), Xn(e);
        break;
      case 22:
        e.memoizedState === null && Xn(e);
        break;
      case 30:
        Xn(e);
        break;
      default:
        Xn(e);
    }
    t = t.sibling;
  }
}
function Da(t, e, a) {
  a = a && (e.subtreeFlags & 8772) !== 0;
  for (e = e.child; e !== null;) {
    var n = e.alternate,
      i = t,
      l = e,
      r = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Da(i, l, a), kr(4, l);
        break;
      case 1:
        if (Da(i, l, a), n = l, i = n.stateNode, typeof i.componentDidMount === "function") try {
          i.componentDidMount();
        } catch (d) {
          it(n, n.return, d);
        }
        if (n = l, i = n.updateQueue, i !== null) {
          var s = n.stateNode;
          try {
            var c = i.shared.hiddenCallbacks;
            if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Dg(c[i], s);
          } catch (d) {
            it(n, n.return, d);
          }
        }
        a && r & 64 && gv(l), nr(l, l.return);
        break;
      case 27:
        Av(l);
      case 26:
      case 5:
        Da(i, l, a), a && n === null && r & 4 && yv(l), nr(l, l.return);
        break;
      case 12:
        Da(i, l, a);
        break;
      case 31:
        Da(i, l, a), a && r & 4 && wv(i, l);
        break;
      case 13:
        Da(i, l, a), a && r & 4 && Ev(i, l);
        break;
      case 22:
        l.memoizedState === null && Da(i, l, a), nr(l, l.return);
        break;
      case 30:
        break;
      default:
        Da(i, l, a);
    }
    e = e.sibling;
  }
}
function Jd(t, e) {
  var a = null;
  t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Nr(a));
}
function Pd(t, e) {
  t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Nr(t));
}
function Je(t, e, a, n) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Nv(t, e, a, n), e = e.sibling;
}
function Nv(t, e, a, n) {
  var i = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 15:
      Je(t, e, a, n), i & 2048 && kr(9, e);
      break;
    case 1:
      Je(t, e, a, n);
      break;
    case 3:
      Je(t, e, a, n), i & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Nr(t)));
      break;
    case 12:
      if (i & 2048) {
        Je(t, e, a, n), t = e.stateNode;
        try {
          var l = e.memoizedProps,
            r = l.id,
            s = l.onPostCommit;
          typeof s === "function" && s(r, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0);
        } catch (c) {
          it(e, e.return, c);
        }
      } else Je(t, e, a, n);
      break;
    case 31:
      Je(t, e, a, n);
      break;
    case 13:
      Je(t, e, a, n);
      break;
    case 23:
      break;
    case 22:
      l = e.stateNode, r = e.alternate, e.memoizedState !== null ? l._visibility & 2 ? Je(t, e, a, n) : ir(t, e) : l._visibility & 2 ? Je(t, e, a, n) : (l._visibility |= 2, Di(t, e, a, n, (e.subtreeFlags & 10256) !== 0 || !1)), i & 2048 && Jd(r, e);
      break;
    case 24:
      Je(t, e, a, n), i & 2048 && Pd(e.alternate, e);
      break;
    default:
      Je(t, e, a, n);
  }
}
function Di(t, e, a, n, i) {
  i = i && ((e.subtreeFlags & 10256) !== 0 || !1);
  for (e = e.child; e !== null;) {
    var l = t,
      r = e,
      s = a,
      c = n,
      d = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        Di(l, r, s, c, i), kr(8, r);
        break;
      case 23:
        break;
      case 22:
        var f = r.stateNode;
        r.memoizedState !== null ? f._visibility & 2 ? Di(l, r, s, c, i) : ir(l, r) : (f._visibility |= 2, Di(l, r, s, c, i)), i && d & 2048 && Jd(r.alternate, r);
        break;
      case 24:
        Di(l, r, s, c, i), i && d & 2048 && Pd(r.alternate, r);
        break;
      default:
        Di(l, r, s, c, i);
    }
    e = e.sibling;
  }
}
function ir(t, e) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) {
    var a = t,
      n = e,
      i = n.flags;
    switch (n.tag) {
      case 22:
        ir(a, n), i & 2048 && Jd(n.alternate, n);
        break;
      case 24:
        ir(a, n), i & 2048 && Pd(n.alternate, n);
        break;
      default:
        ir(a, n);
    }
    e = e.sibling;
  }
}
var Vl = 8192;
function Bi(t, e, a) {
  if (t.subtreeFlags & Vl) for (t = t.child; t !== null;) Tv(t, e, a), t = t.sibling;
}
function Tv(t, e, a) {
  switch (t.tag) {
    case 26:
      Bi(t, e, a), t.flags & Vl && t.memoizedState !== null && W9(a, Pe, t.memoizedState, t.memoizedProps);
      break;
    case 5:
      Bi(t, e, a);
      break;
    case 3:
    case 4:
      var n = Pe;
      Pe = bo(t.stateNode.containerInfo), Bi(t, e, a), Pe = n;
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
function Fl(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Qt = n, Ov(n, t);
    }
    kv(t);
  }
  if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Mv(t), t = t.sibling;
}
function Mv(t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
      Fl(t), t.flags & 2048 && Sn(9, t, t.return);
      break;
    case 3:
      Fl(t);
      break;
    case 12:
      Fl(t);
      break;
    case 22:
      var e = t.stateNode;
      t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, js(t)) : Fl(t);
      break;
    default:
      Fl(t);
  }
}
function js(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Qt = n, Ov(n, t);
    }
    kv(t);
  }
  for (t = t.child; t !== null;) {
    switch (e = t, e.tag) {
      case 0:
      case 11:
      case 15:
        Sn(8, e, e.return), js(e);
        break;
      case 22:
        a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, js(e));
        break;
      default:
        js(e);
    }
    t = t.sibling;
  }
}
function Ov(t, e) {
  for (; Qt !== null;) {
    var a = Qt;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Sn(8, a, e);
        break;
      case 23:
      case 22:
        if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
          var n = a.memoizedState.cachePool.pool;
          n != null && n.refCount++;
        }
        break;
      case 24:
        Nr(a.memoizedState.cache);
    }
    if (n = a.child, n !== null) n.return = a, Qt = n;else t: for (a = t; Qt !== null;) {
      n = Qt;
      var i = n.sibling,
        l = n.return;
      if (Cv(n), n === a) {
        Qt = null;
        break t;
      }
      if (i !== null) {
        i.return = l, Qt = i;
        break t;
      }
      Qt = l;
    }
  }
}
var g9 = {
    getCacheForType: function (t) {
      var e = Zt(zt),
        a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function () {
      return Zt(zt).controller.signal;
    }
  },
  v9 = typeof WeakMap === "function" ? WeakMap : Map,
  W = 0,
  st = null,
  Y = null,
  V = 0,
  nt = 0,
  be = null,
  dn = !1,
  cl = !1,
  Wd = !1,
  La = 0,
  St = 0,
  wn = 0,
  ti = 0,
  tf = 0,
  Ce = 0,
  el = 0,
  lr = null,
  de = null,
  Pu = !1,
  Go = 0,
  _v = 0,
  fo = 1 / 0,
  mo = null,
  gn = null,
  qt = 0,
  vn = null,
  al = null,
  Ra = 0,
  Wu = 0,
  td = null,
  Hv = null,
  rr = 0,
  ed = null;
function Qe() {
  return (W & 2) !== 0 && V !== 0 ? V & -V : U.T !== null ? af() : Vh();
}
function Rv() {
  if (Ce === 0) if ((V & 536870912) === 0 || X) {
    var t = As;
    As <<= 1, (As & 3932160) === 0 && (As = 262144), Ce = t;
  } else Ce = 536870912;
  return t = De.current, t !== null && (t.flags |= 32), Ce;
}
function fe(t, e, a) {
  if (t === st && (nt === 2 || nt === 9) || t.cancelPendingCommit !== null) nl(t, 0), fn(t, V, Ce, !1);
  if (Eo(t, a), (W & 2) === 0 || t !== st) t === st && ((W & 2) === 0 && (ti |= a), St === 4 && fn(t, V, Ce, !1)), qa(t);
}
function Gv(t, e, a) {
  if ((W & 6) !== 0) throw Error(B(327));
  var n = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || wr(t, e),
    i = n ? A9(t, e) : du(t, e, !0),
    l = n;
  do {
    if (i === 0) {
      cl && !n && fn(t, e, 0, !1);
      break;
    } else {
      if (a = t.current.alternate, l && !y9(a)) {
        i = du(t, e, !1), l = !1;
        continue;
      }
      if (i === 2) {
        if (l = e, t.errorRecoveryDisabledLanes & l) var r = 0;else r = t.pendingLanes & -536870913, r = r !== 0 ? r : r & 536870912 ? 536870912 : 0;
        if (r !== 0) {
          e = r;
          t: {
            var s = t;
            i = lr;
            var c = s.current.memoizedState.isDehydrated;
            if (c && (nl(s, r).flags |= 256), r = du(s, r, !1), r !== 2) {
              if (Wd && !c) {
                s.errorRecoveryDisabledLanes |= l, ti |= l, i = 4;
                break t;
              }
              l = de, de = i, l !== null && (de === null ? de = l : de.push.apply(de, l));
            }
            i = r;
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
            fn(n, e, Ce, !dn);
            break t;
          case 2:
            de = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(B(329));
        }
        if ((e & 62914560) === e && (i = Go + 300 - Se(), 10 < i)) {
          if (fn(n, e, Ce, !dn), wo(n, 0, !0) !== 0) break t;
          Ra = e, n.timeoutHandle = ny(rh.bind(null, n, a, de, mo, Pu, e, Ce, ti, el, dn, l, "Throttled", -0, 0), i);
          break t;
        }
        rh(n, a, de, mo, Pu, e, Ce, ti, el, dn, l, null, -0, 0);
      }
    }
    break;
  } while (1);
  qa(t);
}
function rh(t, e, a, n, i, l, r, s, c, d, f, h, m, g) {
  if (t.timeoutHandle = -1, h = e.subtreeFlags, h & 8192 || (h & 16785408) === 16785408) {
    h = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ma
    }, Tv(e, l, h);
    var A = (l & 62914560) === l ? Go - Se() : (l & 4194048) === l ? _v - Se() : 0;
    if (A = t8(h, A), A !== null) {
      Ra = l, t.cancelPendingCommit = A(oh.bind(null, t, e, l, a, n, i, r, s, c, f, h, null, m, g)), fn(t, l, r, !d);
      return;
    }
  }
  oh(t, e, l, a, n, i, r, s, c);
}
function y9(t) {
  for (var e = t;;) {
    var a = e.tag;
    if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null))) for (var n = 0; n < a.length; n++) {
      var i = a[n],
        l = i.getSnapshot;
      i = i.value;
      try {
        if (!Be(l(), i)) return !1;
      } catch (r) {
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
    var l = 31 - Ee(i),
      r = 1 << l;
    n[l] = -1, i &= ~r;
  }
  a !== 0 && Qh(t, a, e);
}
function zo() {
  return (W & 6) === 0 ? (Mr(0, !1), !1) : !0;
}
function ef() {
  if (Y !== null) {
    if (nt === 0) var t = Y.return;else t = Y, Oa = ui = null, Ld(t), Vi = null, pr = 0, t = Y;
    for (; t !== null;) hv(t.alternate, t), t = t.return;
    Y = null;
  }
}
function nl(t, e) {
  var a = t.timeoutHandle;
  a !== -1 && (t.timeoutHandle = -1, G9(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ra = 0, ef(), st = t, Y = a = _a(t.current, null), V = e, nt = 0, be = null, dn = !1, cl = wr(t, e), Wd = !1, el = Ce = tf = ti = wn = St = 0, de = lr = null, Pu = !1, (e & 8) !== 0 && (e |= e & 32);
  var n = t.entangledLanes;
  if (n !== 0) for (t = t.entanglements, n &= e; 0 < n;) {
    var i = 31 - Ee(n),
      l = 1 << i;
    e |= t[i], n &= ~l;
  }
  return La = e, To(), a;
}
function zv(t, e) {
  q = null, U.H = gr, e === ol || e === Mo ? (e = Fp(), nt = 3) : e === _d ? (e = Fp(), nt = 4) : nt = e === Id ? 8 : e !== null && typeof e === "object" && typeof e.then === "function" ? 6 : 1, be = e, Y === null && (St = 1, oo(t, Ue(e, t.current)));
}
function Fv() {
  var t = De.current;
  return t === null ? !0 : (V & 4194048) === V ? qe === null ? !0 : !1 : (V & 62914560) === V || (V & 536870912) !== 0 ? t === qe : !1;
}
function Uv() {
  var t = U.H;
  return U.H = gr, t === null ? gr : t;
}
function Lv() {
  var t = U.A;
  return U.A = g9, t;
}
function po() {
  St = 4, dn || (V & 4194048) !== V && De.current !== null || (cl = !0), (wn & 134217727) === 0 && (ti & 134217727) === 0 || st === null || fn(st, V, Ce, !1);
}
function du(t, e, a) {
  var n = W;
  W |= 2;
  var i = Uv(),
    l = Lv();
  if (st !== t || V !== e) mo = null, nl(t, e);
  e = !1;
  var r = St;
  t: do try {
    if (nt !== 0 && Y !== null) {
      var s = Y,
        c = be;
      switch (nt) {
        case 8:
          ef(), r = 6;
          break t;
        case 3:
        case 2:
        case 9:
        case 6:
          De.current === null && (e = !0);
          var d = nt;
          if (nt = 0, be = null, qi(t, s, c, d), a && cl) {
            r = 0;
            break t;
          }
          break;
        default:
          d = nt, nt = 0, be = null, qi(t, s, c, d);
      }
    }
    b9(), r = St;
    break;
  } catch (f) {
    zv(t, f);
  } while (1);
  return e && t.shellSuspendCounter++, Oa = ui = null, W = n, U.H = i, U.A = l, Y === null && (st = null, V = 0, To()), r;
}
function b9() {
  for (; Y !== null;) qv(Y);
}
function A9(t, e) {
  var a = W;
  W |= 2;
  var n = Uv(),
    i = Lv();
  st !== t || V !== e ? (mo = null, fo = Se() + 500, nl(t, e)) : cl = wr(t, e);
  t: do try {
    if (nt !== 0 && Y !== null) {
      e = Y;
      var l = be;
      e: switch (nt) {
        case 1:
          nt = 0, be = null, qi(t, e, l, 1);
          break;
        case 2:
        case 9:
          if (zp(l)) {
            nt = 0, be = null, sh(e);
            break;
          }
          e = function () {
            nt !== 2 && nt !== 9 || st !== t || (nt = 7), qa(t);
          }, l.then(e, e);
          break t;
        case 3:
          nt = 7;
          break t;
        case 4:
          nt = 5;
          break t;
        case 7:
          zp(l) ? (nt = 0, be = null, sh(e)) : (nt = 0, be = null, qi(t, e, l, 7));
          break;
        case 5:
          var r = null;
          switch (Y.tag) {
            case 26:
              r = Y.memoizedState;
            case 5:
            case 27:
              var s = Y;
              if (r ? oy(r) : s.stateNode.complete) {
                nt = 0, be = null;
                var c = s.sibling;
                if (c !== null) Y = c;else {
                  var d = s.return;
                  d !== null ? (Y = d, Fo(d)) : Y = null;
                }
                break e;
              }
          }
          nt = 0, be = null, qi(t, e, l, 5);
          break;
        case 6:
          nt = 0, be = null, qi(t, e, l, 6);
          break;
        case 8:
          ef(), St = 6;
          break t;
        default:
          throw Error(B(462));
      }
    }
    x9();
    break;
  } catch (f) {
    zv(t, f);
  } while (1);
  if (Oa = ui = null, U.H = n, U.A = i, W = a, Y !== null) return 0;
  return st = null, V = 0, To(), St;
}
function x9() {
  for (; Y !== null && !q0();) qv(Y);
}
function qv(t) {
  var e = pv(t.alternate, t, La);
  t.memoizedProps = t.pendingProps, e === null ? Fo(t) : Y = e;
}
function sh(t) {
  var e = t,
    a = e.alternate;
  switch (e.tag) {
    case 15:
    case 0:
      e = th(a, e, e.pendingProps, e.type, void 0, V);
      break;
    case 11:
      e = th(a, e, e.pendingProps, e.type.render, e.ref, V);
      break;
    case 5:
      Ld(e);
    default:
      hv(a, e), e = Y = yg(e, La), e = pv(a, e, La);
  }
  t.memoizedProps = t.pendingProps, e === null ? Fo(t) : Y = e;
}
function qi(t, e, a, n) {
  Oa = ui = null, Ld(e), Vi = null, pr = 0;
  var i = e.return;
  try {
    if (c9(t, i, e, a, V)) {
      St = 1, oo(t, Ue(a, t.current)), Y = null;
      return;
    }
  } catch (l) {
    if (i !== null) throw Y = i, l;
    St = 1, oo(t, Ue(a, t.current)), Y = null;
    return;
  }
  if (e.flags & 32768) {
    if (X || n === 1) t = !0;else if (cl || (V & 536870912) !== 0) t = !1;else if (dn = t = !0, n === 2 || n === 9 || n === 3 || n === 6) n = De.current, n !== null && n.tag === 13 && (n.flags |= 16384);
    Qv(e, t);
  } else Fo(e);
}
function Fo(t) {
  var e = t;
  do {
    if ((e.flags & 32768) !== 0) {
      Qv(e, dn);
      return;
    }
    t = e.return;
    var a = f9(e.alternate, e, La);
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
  St === 0 && (St = 5);
}
function Qv(t, e) {
  do {
    var a = m9(t.alternate, t);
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
  St = 6, Y = null;
}
function oh(t, e, a, n, i, l, r, s, c) {
  t.cancelPendingCommit = null;
  do Uo(); while (qt !== 0);
  if ((W & 6) !== 0) throw Error(B(327));
  if (e !== null) {
    if (e === t.current) throw Error(B(177));
    if (l = e.lanes | e.childLanes, l |= Bd, J0(t, a, l, r, s, c), t === st && (Y = st = null, V = 0), al = e, vn = t, Ra = a, Wu = l, td = i, Hv = n, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, E9(Js, function () {
      return Xv(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = U.T, U.T = null, i = tt.p, tt.p = 2, r = W, W |= 4;
      try {
        p9(t, e, a);
      } finally {
        W = r, tt.p = i, U.T = n;
      }
    }
    qt = 1, jv(), Kv(), Yv();
  }
}
function jv() {
  if (qt === 1) {
    qt = 0;
    var t = vn,
      e = al,
      a = (e.flags & 13878) !== 0;
    if ((e.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null;
      var n = tt.p;
      tt.p = 2;
      var i = W;
      W |= 4;
      try {
        Bv(e, t);
        var l = sd,
          r = ug(t.containerInfo),
          {
            focusedElem: s,
            selectionRange: c
          } = l;
        if (r !== s && s && s.ownerDocument && cg(s.ownerDocument.documentElement, s)) {
          if (c !== null && Ed(s)) {
            var {
              start: d,
              end: f
            } = c;
            if (f === void 0 && (f = d), "selectionStart" in s) s.selectionStart = d, s.selectionEnd = Math.min(f, s.value.length);else {
              var h = s.ownerDocument || document,
                m = h && h.defaultView || window;
              if (m.getSelection) {
                var g = m.getSelection(),
                  A = s.textContent.length,
                  b = Math.min(c.start, A),
                  C = c.end === void 0 ? b : Math.min(c.end, A);
                !g.extend && b > C && (r = C, C = b, b = r);
                var u = kp(s, b),
                  p = kp(s, C);
                if (u && p && (g.rangeCount !== 1 || g.anchorNode !== u.node || g.anchorOffset !== u.offset || g.focusNode !== p.node || g.focusOffset !== p.offset)) {
                  var y = h.createRange();
                  y.setStart(u.node, u.offset), g.removeAllRanges(), b > C ? (g.addRange(y), g.extend(p.node, p.offset)) : (y.setEnd(p.node, p.offset), g.addRange(y));
                }
              }
            }
          }
          h = [];
          for (g = s; g = g.parentNode;) g.nodeType === 1 && h.push({
            element: g,
            left: g.scrollLeft,
            top: g.scrollTop
          });
          typeof s.focus === "function" && s.focus();
          for (s = 0; s < h.length; s++) {
            var x = h[s];
            x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
          }
        }
        Co = !!rd, sd = rd = null;
      } finally {
        W = i, tt.p = n, U.T = a;
      }
    }
    t.current = e, qt = 2;
  }
}
function Kv() {
  if (qt === 2) {
    qt = 0;
    var t = vn,
      e = al,
      a = (e.flags & 8772) !== 0;
    if ((e.subtreeFlags & 8772) !== 0 || a) {
      a = U.T, U.T = null;
      var n = tt.p;
      tt.p = 2;
      var i = W;
      W |= 4;
      try {
        xv(t, e.alternate, e);
      } finally {
        W = i, tt.p = n, U.T = a;
      }
    }
    qt = 3;
  }
}
function Yv() {
  if (qt === 4 || qt === 3) {
    qt = 0, Q0();
    var t = vn,
      e = al,
      a = Ra,
      n = Hv;
    (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? qt = 5 : (qt = 0, al = vn = null, Vv(t, t.pendingLanes));
    var i = t.pendingLanes;
    if (i === 0 && (gn = null), yd(a), e = e.stateNode, we && typeof we.onCommitFiberRoot === "function") try {
      we.onCommitFiberRoot(Sr, e, void 0, (e.current.flags & 128) === 128);
    } catch (c) {}
    if (n !== null) {
      e = U.T, i = tt.p, tt.p = 2, U.T = null;
      try {
        for (var l = t.onRecoverableError, r = 0; r < n.length; r++) {
          var s = n[r];
          l(s.value, {
            componentStack: s.stack
          });
        }
      } finally {
        U.T = e, tt.p = i;
      }
    }
    (Ra & 3) !== 0 && Uo(), qa(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === ed ? rr++ : (rr = 0, ed = t) : rr = 0, Mr(0, !1);
  }
}
function Vv(t, e) {
  (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Nr(e)));
}
function Uo() {
  return jv(), Kv(), Yv(), Xv();
}
function Xv() {
  if (qt !== 5) return !1;
  var t = vn,
    e = Wu;
  Wu = 0;
  var a = yd(Ra),
    n = U.T,
    i = tt.p;
  try {
    tt.p = 32 > a ? 32 : a, U.T = null, a = td, td = null;
    var l = vn,
      r = Ra;
    if (qt = 0, al = vn = null, Ra = 0, (W & 6) !== 0) throw Error(B(331));
    var s = W;
    if (W |= 4, Mv(l.current), Nv(l, l.current, r, a), W = s, Mr(0, !1), we && typeof we.onPostCommitFiberRoot === "function") try {
      we.onPostCommitFiberRoot(Sr, l);
    } catch (c) {}
    return !0;
  } finally {
    tt.p = i, U.T = n, Vv(t, e);
  }
}
function ch(t, e, a) {
  e = Ue(a, e), e = $u(t.stateNode, e, 2), t = Wn(t, e, 2), t !== null && (Eo(t, 2), qa(t));
}
function it(t, e, a) {
  if (t.tag === 3) ch(t, t, a);else for (; e !== null;) {
    if (e.tag === 3) {
      ch(e, t, a);
      break;
    } else if (e.tag === 1) {
      var n = e.stateNode;
      if (typeof e.type.getDerivedStateFromError === "function" || typeof n.componentDidCatch === "function" && (gn === null || !gn.has(n))) {
        t = Ue(a, t), a = ov(2), n = Wn(e, a, 2), n !== null && (cv(a, n, e, t), Eo(n, 2), qa(n));
        break;
      }
    }
    e = e.return;
  }
}
function fu(t, e, a) {
  var n = t.pingCache;
  if (n === null) {
    n = t.pingCache = new v9();
    var i = new Set();
    n.set(e, i);
  } else i = n.get(e), i === void 0 && (i = new Set(), n.set(e, i));
  i.has(a) || (Wd = !0, i.add(a), t = C9.bind(null, t, e, a), e.then(t, t));
}
function C9(t, e, a) {
  var n = t.pingCache;
  n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, st === t && (V & a) === a && (St === 4 || St === 3 && (V & 62914560) === V && 300 > Se() - Go ? (W & 2) === 0 && nl(t, 0) : tf |= a, el === V && (el = 0)), qa(t);
}
function $v(t, e) {
  e === 0 && (e = qh()), t = ci(t, e), t !== null && (Eo(t, e), qa(t));
}
function S9(t) {
  var e = t.memoizedState,
    a = 0;
  e !== null && (a = e.retryLane), $v(t, a);
}
function w9(t, e) {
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
  n !== null && n.delete(e), $v(t, a);
}
function E9(t, e) {
  return vd(t, e);
}
var ho = null,
  Ni = null,
  ad = !1,
  go = !1,
  mu = !1,
  mn = 0;
function qa(t) {
  t !== Ni && t.next === null && (Ni === null ? ho = Ni = t : Ni = Ni.next = t), go = !0, ad || (ad = !0, D9());
}
function Mr(t, e) {
  if (!mu && go) {
    mu = !0;
    do {
      var a = !1;
      for (var n = ho; n !== null;) {
        if (!e) if (t !== 0) {
          var i = n.pendingLanes;
          if (i === 0) var l = 0;else {
            var r = n.suspendedLanes,
              s = n.pingedLanes;
            l = (1 << 31 - Ee(42 | t) + 1) - 1, l &= i & ~(r & ~s), l = l & 201326741 ? l & 201326741 | 1 : l ? l | 2 : 0;
          }
          l !== 0 && (a = !0, uh(n, l));
        } else l = V, l = wo(n, n === st ? l : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (l & 3) === 0 || wr(n, l) || (a = !0, uh(n, l));
        n = n.next;
      }
    } while (a);
    mu = !1;
  }
}
function B9() {
  Iv();
}
function Iv() {
  go = ad = !1;
  var t = 0;
  mn !== 0 && R9() && (t = mn);
  for (var e = Se(), a = null, n = ho; n !== null;) {
    var i = n.next,
      l = Zv(n, e);
    if (l === 0) n.next = null, a === null ? ho = i : a.next = i, i === null && (Ni = a);else if (a = n, t !== 0 || (l & 3) !== 0) go = !0;
    n = i;
  }
  qt !== 0 && qt !== 5 || Mr(t, !1), mn !== 0 && (mn = 0);
}
function Zv(t, e) {
  for (var {
      suspendedLanes: a,
      pingedLanes: n,
      expirationTimes: i
    } = t, l = t.pendingLanes & -62914561; 0 < l;) {
    var r = 31 - Ee(l),
      s = 1 << r,
      c = i[r];
    if (c === -1) {
      if ((s & a) === 0 || (s & n) !== 0) i[r] = Z0(s, e);
    } else c <= e && (t.expiredLanes |= s);
    l &= ~s;
  }
  if (e = st, a = V, a = wo(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, a === 0 || t === e && (nt === 2 || nt === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && jc(n), t.callbackNode = null, t.callbackPriority = 0;
  if ((a & 3) === 0 || wr(t, a)) {
    if (e = a & -a, e === t.callbackPriority) return e;
    switch (n !== null && jc(n), yd(a)) {
      case 2:
      case 8:
        a = Uh;
        break;
      case 32:
        a = Js;
        break;
      case 268435456:
        a = Lh;
        break;
      default:
        a = Js;
    }
    return n = Jv.bind(null, t), a = vd(a, n), t.callbackPriority = e, t.callbackNode = a, e;
  }
  return n !== null && n !== null && jc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
}
function Jv(t, e) {
  if (qt !== 0 && qt !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
  var a = t.callbackNode;
  if (Uo() && t.callbackNode !== a) return null;
  var n = V;
  if (n = wo(t, t === st ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0) return null;
  return Gv(t, n, e), Zv(t, Se()), t.callbackNode != null && t.callbackNode === a ? Jv.bind(null, t) : null;
}
function uh(t, e) {
  if (Uo()) return null;
  Gv(t, e, !0);
}
function D9() {
  z9(function () {
    (W & 6) !== 0 ? vd(Fh, B9) : Iv();
  });
}
function af() {
  if (mn === 0) {
    var t = Pi;
    t === 0 && (t = bs, bs <<= 1, (bs & 261888) === 0 && (bs = 256)), mn = t;
  }
  return mn;
}
function dh(t) {
  return t == null || typeof t === "symbol" || typeof t === "boolean" ? null : typeof t === "function" ? t : _s("" + t);
}
function fh(t, e) {
  var a = e.ownerDocument.createElement("input");
  return a.name = e.name, a.value = e.value, t.id && __tunnel.setAttr(a, "form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
}
function N9(t, e, a, n, i) {
  if (e === "submit" && a && a.stateNode === i) {
    var l = dh((i[me] || null).action),
      r = n.submitter;
    r && (e = (e = r[me] || null) ? dh(e.formAction) : r.getAttribute("formAction"), e !== null && (l = e, r = null));
    var s = new Bo("action", "action", null, n, i);
    t.push({
      event: s,
      listeners: [{
        instance: null,
        listener: function () {
          if (n.defaultPrevented) {
            if (mn !== 0) {
              var c = r ? fh(i, r) : new FormData(i);
              Vu(a, {
                pending: !0,
                data: c,
                method: i.method,
                action: l
              }, null, c);
            }
          } else typeof l === "function" && (s.preventDefault(), c = r ? fh(i, r) : new FormData(i), Vu(a, {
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
for (Xl = 0; Xl < Hu.length; Xl++) $l = Hu[Xl], nd = $l.toLowerCase(), id = $l[0].toUpperCase() + $l.slice(1), We(nd, "on" + id);
var $l, nd, id, Xl;
We(fg, "onAnimationEnd");
We(mg, "onAnimationIteration");
We(pg, "onAnimationStart");
We("dblclick", "onDoubleClick");
We("focusin", "onFocus");
We("focusout", "onBlur");
We(jA, "onTransitionRun");
We(KA, "onTransitionStart");
We(YA, "onTransitionCancel");
We(hg, "onTransitionEnd");
Zi("onMouseEnter", ["mouseout", "mouseover"]);
Zi("onMouseLeave", ["mouseout", "mouseover"]);
Zi("onPointerEnter", ["pointerout", "pointerover"]);
Zi("onPointerLeave", ["pointerout", "pointerover"]);
ri("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
ri("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
ri("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ri("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
ri("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
ri("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var vr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
  T9 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vr));
function Pv(t, e) {
  e = (e & 4) !== 0;
  for (var a = 0; a < t.length; a++) {
    var n = t[a],
      i = n.event;
    n = n.listeners;
    t: {
      var l = void 0;
      if (e) for (var r = n.length - 1; 0 <= r; r--) {
        var s = n[r],
          c = s.instance,
          d = s.currentTarget;
        if (s = s.listener, c !== l && i.isPropagationStopped()) break t;
        l = s, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Ws(f);
        }
        i.currentTarget = null, l = c;
      } else for (r = 0; r < n.length; r++) {
        if (s = n[r], c = s.instance, d = s.currentTarget, s = s.listener, c !== l && i.isPropagationStopped()) break t;
        l = s, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Ws(f);
        }
        i.currentTarget = null, l = c;
      }
    }
  }
}
function K(t, e) {
  var a = e[Bu];
  a === void 0 && (a = e[Bu] = new Set());
  var n = t + "__bubble";
  a.has(n) || (ty(e, t, 2, !1), a.add(n));
}
function pu(t, e, a) {
  var n = 0;
  e && (n |= 4), ty(a, t, n, e);
}
var Ts = "_reactListening" + Math.random().toString(36).slice(2);
function Wv(t) {
  if (!t[Ts]) {
    t[Ts] = !0, Xh.forEach(function (a) {
      a !== "selectionchange" && (T9.has(a) || pu(a, !1, t), pu(a, !0, t));
    });
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[Ts] || (e[Ts] = !0, pu("selectionchange", !1, e));
  }
}
function ty(t, e, a, n) {
  switch (dy(e)) {
    case 2:
      var i = l8;
      break;
    case 8:
      i = r8;
      break;
    default:
      i = sf;
  }
  a = i.bind(null, e, a, t), i = void 0, !Mu || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), n ? i !== void 0 ? t.addEventListener(e, a, {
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
    var r = n.tag;
    if (r === 3 || r === 4) {
      var s = n.stateNode.containerInfo;
      if (s === i) break;
      if (r === 4) for (r = n.return; r !== null;) {
        var c = r.tag;
        if ((c === 3 || c === 4) && r.stateNode.containerInfo === i) return;
        r = r.return;
      }
      for (; s !== null;) {
        if (r = Oi(s), r === null) return;
        if (c = r.tag, c === 5 || c === 6 || c === 26 || c === 27) {
          n = l = r;
          continue t;
        }
        s = s.parentNode;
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
        var g = Bo,
          A = t;
        switch (t) {
          case "keypress":
            if (Rs(a) === 0) break t;
          case "keydown":
          case "keyup":
            g = xA;
            break;
          case "focusin":
            A = "focus", g = $c;
            break;
          case "focusout":
            A = "blur", g = $c;
            break;
          case "beforeblur":
          case "afterblur":
            g = $c;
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
            g = cA;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = wA;
            break;
          case fg:
          case mg:
          case pg:
            g = fA;
            break;
          case hg:
            g = BA;
            break;
          case "scroll":
          case "scrollend":
            g = sA;
            break;
          case "wheel":
            g = NA;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = pA;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Sp;
            break;
          case "toggle":
          case "beforetoggle":
            g = kA;
        }
        var b = (e & 4) !== 0,
          C = !b && (t === "scroll" || t === "scrollend"),
          u = b ? m !== null ? m + "Capture" : null : m;
        b = [];
        for (var p = d, y; p !== null;) {
          var x = p;
          if (y = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || y === null || u === null || (x = cr(p, u), x != null && b.push(yr(p, x, y))), C) break;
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
        if (m = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", m && a !== ku && (A = a.relatedTarget || a.fromElement) && (Oi(A) || A[Er])) break t;
        if (g || m) {
          if (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, g) {
            if (A = a.relatedTarget || a.toElement, g = d, A = A ? Oi(A) : null, A !== null && (C = Cr(A), b = A.tag, A !== C || b !== 5 && b !== 27 && b !== 6)) A = null;
          } else g = null, A = d;
          if (g !== A) {
            if (b = xp, x = "onMouseLeave", u = "onMouseEnter", p = "mouse", t === "pointerout" || t === "pointerover") b = Sp, x = "onPointerLeave", u = "onPointerEnter", p = "pointer";
            if (C = g == null ? m : Ql(g), y = A == null ? m : Ql(A), m = new b(x, p + "leave", g, a, f), m.target = C, m.relatedTarget = y, x = null, Oi(f) === d && (b = new b(u, p + "enter", A, a, f), b.target = y, b.relatedTarget = C, x = b), C = x, g && A) e: {
              b = k9, u = g, p = A, y = 0;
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
            g !== null && mh(h, m, g, b, !1), A !== null && C !== null && mh(h, C, A, b, !0);
          }
        }
      }
      t: {
        if (m = d ? Ql(d) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var w = Dp;else if (Bp(m)) {
          if (sg) w = LA;else {
            w = FA;
            var S = zA;
          }
        } else g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? d && Ad(d.elementType) && (w = Dp) : w = UA;
        if (w && (w = w(t, d))) {
          rg(h, w, a, f);
          break t;
        }
        S && S(t, m, d), t === "focusout" && d && m.type === "number" && d.memoizedProps.value != null && Tu(m, "number", m.value);
      }
      switch (S = d ? Ql(d) : window, t) {
        case "focusin":
          if (Bp(S) || S.contentEditable === "true") Ri = S, Ou = d, Jl = null;
          break;
        case "focusout":
          Jl = Ou = Ri = null;
          break;
        case "mousedown":
          _u = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          _u = !1, Mp(h, a, f);
          break;
        case "selectionchange":
          if (QA) break;
        case "keydown":
        case "keyup":
          Mp(h, a, f);
      }
      var M;
      if (wd) t: {
        switch (t) {
          case "compositionstart":
            var H = "onCompositionStart";
            break t;
          case "compositionend":
            H = "onCompositionEnd";
            break t;
          case "compositionupdate":
            H = "onCompositionUpdate";
            break t;
        }
        H = void 0;
      } else Hi ? ig(t, a) && (H = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (H = "onCompositionStart");
      if (H && (ng && a.locale !== "ko" && (Hi || H !== "onCompositionStart" ? H === "onCompositionEnd" && Hi && (M = ag()) : (un = f, Cd = "value" in un ? un.value : un.textContent, Hi = !0)), S = vo(d, H), 0 < S.length && (H = new Cp(H, t, null, a, f), h.push({
        event: H,
        listeners: S
      }), M ? __tunnel.setUrlProp(H, "data", M) : (M = lg(a), M !== null && __tunnel.setUrlProp(H, "data", M)))), M = OA ? _A(t, a) : HA(t, a)) H = vo(d, "onBeforeInput"), 0 < H.length && (S = new Cp("onBeforeInput", "beforeinput", null, a, f), h.push({
        event: S,
        listeners: H
      }), __tunnel.setUrlProp(S, "data", M));
      N9(h, t, d, a, f);
    }
    Pv(h, e);
  });
}
function yr(t, e, a) {
  return {
    instance: t,
    listener: e,
    currentTarget: a
  };
}
function vo(t, e) {
  for (var a = e + "Capture", n = []; t !== null;) {
    var i = t,
      l = i.stateNode;
    if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || l === null || (i = cr(t, a), i != null && n.unshift(yr(t, i, l)), i = cr(t, e), i != null && n.push(yr(t, i, l))), t.tag === 3) return n;
    t = t.return;
  }
  return [];
}
function k9(t) {
  if (t === null) return null;
  do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
  return t ? t : null;
}
function mh(t, e, a, n, i) {
  for (var l = e._reactName, r = []; a !== null && a !== n;) {
    var s = a,
      c = s.alternate,
      d = s.stateNode;
    if (s = s.tag, c !== null && c === n) break;
    s !== 5 && s !== 26 && s !== 27 || d === null || (c = d, i ? (d = cr(a, l), d != null && r.unshift(yr(a, d, c))) : i || (d = cr(a, l), d != null && r.push(yr(a, d, c)))), a = a.return;
  }
  r.length !== 0 && t.push({
    event: e,
    listeners: r
  });
}
var M9 = /\r\n?/g,
  O9 = /\u0000|\uFFFD/g;
function ph(t) {
  return (typeof t === "string" ? t : "" + t).replace(M9, `
`).replace(O9, "");
}
function ey(t, e) {
  return e = ph(e), ph(t) === e ? !0 : !1;
}
function lt(t, e, a, n, i, l) {
  switch (a) {
    case "children":
      typeof n === "string" ? e === "body" || e === "textarea" && n === "" || Ji(t, n) : (typeof n === "number" || typeof n === "bigint") && e !== "body" && Ji(t, "" + n);
      break;
    case "className":
      Cs(t, "class", n);
      break;
    case "tabIndex":
      Cs(t, "tabindex", n);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      Cs(t, a, n);
      break;
    case "style":
      tg(t, n, l);
      break;
    case "data":
      if (e !== "object") {
        Cs(t, "data", n);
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
      n = _s("" + n), __tunnel.setAttr(t, a, n);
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
      n = _s("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "onClick":
      n != null && (t.onclick = Ma);
      break;
    case "onScroll":
      n != null && K("scroll", t);
      break;
    case "onScrollEnd":
      n != null && K("scrollend", t);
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
      a = _s("" + n), __tunnel.setAttrNS(t, "http://www.w3.org/1999/xlink", "xlink:href", a);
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
      K("beforetoggle", t), K("toggle", t), Os(t, "popover", n);
      break;
    case "xlinkActuate":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
      break;
    case "xlinkArcrole":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
      break;
    case "xlinkRole":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
      break;
    case "xlinkShow":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
      break;
    case "xlinkTitle":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
      break;
    case "xlinkType":
      Sa(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
      break;
    case "xmlBase":
      Sa(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
      break;
    case "xmlLang":
      Sa(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
      break;
    case "xmlSpace":
      Sa(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
      break;
    case "is":
      Os(t, "is", n);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = lA.get(a) || a, Os(t, a, n);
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
      typeof n === "string" ? Ji(t, n) : (typeof n === "number" || typeof n === "bigint") && Ji(t, "" + n);
      break;
    case "onScroll":
      n != null && K("scroll", t);
      break;
    case "onScrollEnd":
      n != null && K("scrollend", t);
      break;
    case "onClick":
      n != null && (t.onclick = Ma);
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
      if (!$h.hasOwnProperty(a)) t: {
        if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), e = a.slice(2, i ? a.length - 7 : void 0), l = t[me] || null, l = l != null ? l[a] : null, typeof l === "function" && t.removeEventListener(e, l, i), typeof n === "function")) {
          typeof l !== "function" && l !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, n, i);
          break t;
        }
        a in t ? t[a] = n : n === !0 ? __tunnel.setAttr(t, a, "") : Os(t, a, n);
      }
  }
}
function Jt(t, e, a) {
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
      K("error", t), K("load", t);
      var n = !1,
        i = !1,
        l;
      for (l in a) if (a.hasOwnProperty(l)) {
        var r = a[l];
        if (r != null) switch (l) {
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
            lt(t, e, l, r, a, null);
        }
      }
      i && lt(t, e, "srcSet", a.srcSet, a, null), n && lt(t, e, "src", a.src, a, null);
      return;
    case "input":
      K("invalid", t);
      var s = l = r = i = null,
        c = null,
        d = null;
      for (n in a) if (a.hasOwnProperty(n)) {
        var f = a[n];
        if (f != null) switch (n) {
          case "name":
            i = f;
            break;
          case "type":
            r = f;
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
            s = f;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            if (f != null) throw Error(B(137, e));
            break;
          default:
            lt(t, e, n, f, a, null);
        }
      }
      Jh(t, l, s, c, d, r, i, !1);
      return;
    case "select":
      K("invalid", t), n = r = l = null;
      for (i in a) if (a.hasOwnProperty(i) && (s = a[i], s != null)) switch (i) {
        case "value":
          l = s;
          break;
        case "defaultValue":
          r = s;
          break;
        case "multiple":
          n = s;
        default:
          lt(t, e, i, s, a, null);
      }
      e = l, a = r, t.multiple = !!n, e != null ? ji(t, !!n, e, !1) : a != null && ji(t, !!n, a, !0);
      return;
    case "textarea":
      K("invalid", t), l = i = n = null;
      for (r in a) if (a.hasOwnProperty(r) && (s = a[r], s != null)) switch (r) {
        case "value":
          n = s;
          break;
        case "defaultValue":
          i = s;
          break;
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          if (s != null) throw Error(B(91));
          break;
        default:
          lt(t, e, r, s, a, null);
      }
      Wh(t, n, i, l);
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
      K("beforetoggle", t), K("toggle", t), K("cancel", t), K("close", t);
      break;
    case "iframe":
    case "object":
      K("load", t);
      break;
    case "video":
    case "audio":
      for (n = 0; n < vr.length; n++) K(vr[n], t);
      break;
    case "image":
      K("error", t), K("load", t);
      break;
    case "details":
      K("toggle", t);
      break;
    case "embed":
    case "source":
    case "link":
      K("error", t), K("load", t);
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
  for (s in a) a.hasOwnProperty(s) && (n = a[s], n != null && lt(t, e, s, n, a, null));
}
function _9(t, e, a, n) {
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
        r = null,
        s = null,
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
            r = g;
            break;
          case "defaultValue":
            s = g;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            if (g != null) throw Error(B(137, e));
            break;
          default:
            g !== h && lt(t, e, m, g, n, h);
        }
      }
      Nu(t, r, s, c, d, f, l, i);
      return;
    case "select":
      g = r = s = m = null;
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
          s = l;
          break;
        case "multiple":
          r = l;
        default:
          l !== c && lt(t, e, i, l, n, c);
      }
      e = s, a = r, n = g, m != null ? ji(t, !!a, m, !1) : !!n !== !!a && (e != null ? ji(t, !!a, e, !0) : ji(t, !!a, a ? [] : "", !1));
      return;
    case "textarea":
      g = m = null;
      for (s in a) if (i = a[s], a.hasOwnProperty(s) && i != null && !n.hasOwnProperty(s)) switch (s) {
        case "value":
          break;
        case "children":
          break;
        default:
          lt(t, e, s, null, n, i);
      }
      for (r in n) if (i = n[r], l = a[r], n.hasOwnProperty(r) && (i != null || l != null)) switch (r) {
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
          i !== l && lt(t, e, r, i, n, l);
      }
      Ph(t, m, g);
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
        for (var C in a) m = a[C], a.hasOwnProperty(C) && m !== void 0 && !n.hasOwnProperty(C) && ld(t, e, C, void 0, n, m);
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
function H9() {
  if (typeof performance.getEntriesByType === "function") {
    for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
      var i = a[n],
        {
          transferSize: l,
          initiatorType: r,
          duration: s
        } = i;
      if (l && s && hh(r)) {
        r = 0, s = i.responseEnd;
        for (n += 1; n < a.length; n++) {
          var c = a[n],
            d = c.startTime;
          if (d > s) break;
          var f = c.transferSize,
            h = c.initiatorType;
          f && hh(h) && (c = c.responseEnd, r += f * (c < s ? 1 : (s - d) / (c - d)));
        }
        if (--n, e += 8 * (l + r) / (i.duration / 1000), t++, 10 < t) break;
      }
    }
    if (0 < t) return e / t / 1e6;
  }
  return navigator.connection && (t = navigator.connection.downlink, typeof t === "number") ? t : 5;
}
var rd = null,
  sd = null;
function yo(t) {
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
function R9() {
  var t = window.event;
  if (t && t.type === "popstate") {
    if (t === gu) return !1;
    return gu = t, !0;
  }
  return gu = null, !1;
}
var ny = typeof setTimeout === "function" ? setTimeout : void 0,
  G9 = typeof clearTimeout === "function" ? clearTimeout : void 0,
  vh = typeof Promise === "function" ? Promise : void 0,
  z9 = typeof queueMicrotask === "function" ? queueMicrotask : typeof vh < "u" ? function (t) {
    return vh.resolve(null).then(t).catch(F9);
  } : ny;
function F9(t) {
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
    } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") n++;else if (a === "html") sr(t.ownerDocument.documentElement);else if (a === "head") {
      a = t.ownerDocument.head, sr(a);
      for (var l = a.firstChild; l;) {
        var r = l.nextSibling,
          s = l.nodeName;
        l[Br] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && l.rel.toLowerCase() === "stylesheet" || a.removeChild(l), l = r;
      }
    } else a === "body" && sr(t.ownerDocument.body);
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
function U9(t, e, a, n) {
  for (; t.nodeType === 1;) {
    var i = a;
    if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
      if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
    } else if (!n) {
      if (e === "input" && t.type === "hidden") {
        var l = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === l) return t;
      } else return t;
    } else if (!t[Br]) switch (e) {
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
function L9(t, e, a) {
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
function q9(t, e) {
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
  switch (e = yo(a), t) {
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
function sr(t) {
  for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
  bd(t);
}
var Ke = new Map(),
  Ch = new Set();
function bo(t) {
  return typeof t.getRootNode === "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
}
var Qa = tt.d;
tt.d = {
  f: Q9,
  r: j9,
  D: K9,
  C: Y9,
  L: V9,
  m: X9,
  X: I9,
  S: $9,
  M: Z9
};
function Q9() {
  var t = Qa.f(),
    e = zo();
  return t || e;
}
function j9(t) {
  var e = rl(t);
  e !== null && e.tag === 5 && e.type === "form" ? tv(e) : Qa.r(t);
}
var ul = typeof document > "u" ? null : document;
function ry(t, e, a) {
  var n = ul;
  if (n && typeof e === "string" && e) {
    var i = Fe(e);
    i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a === "string" && (i += '[crossorigin="' + a + '"]'), Ch.has(i) || (Ch.add(i), t = {
      rel: t,
      crossOrigin: a,
      href: e
    }, n.querySelector(i) === null && (e = n.createElement("link"), Jt(e, "link", t), jt(e), n.head.appendChild(e)));
  }
}
function K9(t) {
  Qa.D(t), ry("dns-prefetch", t, null);
}
function Y9(t, e) {
  Qa.C(t, e), ry("preconnect", t, e);
}
function V9(t, e, a) {
  Qa.L(t, e, a);
  var n = ul;
  if (n && t && e) {
    var i = 'link[rel="preload"][as="' + Fe(e) + '"]';
    e === "image" ? a && a.imageSrcSet ? (i += '[imagesrcset="' + Fe(a.imageSrcSet) + '"]', typeof a.imageSizes === "string" && (i += '[imagesizes="' + Fe(a.imageSizes) + '"]')) : i += '[href="' + Fe(t) + '"]' : i += '[href="' + Fe(t) + '"]';
    var l = i;
    switch (e) {
      case "style":
        l = il(t);
        break;
      case "script":
        l = dl(t);
    }
    Ke.has(l) || (t = gt({
      rel: "preload",
      href: e === "image" && a && a.imageSrcSet ? void 0 : t,
      as: e
    }, a), Ke.set(l, t), n.querySelector(i) !== null || e === "style" && n.querySelector(Or(l)) || e === "script" && n.querySelector(_r(l)) || (e = n.createElement("link"), Jt(e, "link", t), jt(e), n.head.appendChild(e)));
  }
}
function X9(t, e) {
  Qa.m(t, e);
  var a = ul;
  if (a && t) {
    var n = e && typeof e.as === "string" ? e.as : "script",
      i = 'link[rel="modulepreload"][as="' + Fe(n) + '"][href="' + Fe(t) + '"]',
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
    if (!Ke.has(l) && (t = gt({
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
          if (a.querySelector(_r(l))) return;
      }
      n = a.createElement("link"), Jt(n, "link", t), jt(n), a.head.appendChild(n);
    }
  }
}
function $9(t, e, a) {
  Qa.S(t, e, a);
  var n = ul;
  if (n && t) {
    var i = Qi(n).hoistableStyles,
      l = il(t);
    e = e || "default";
    var r = i.get(l);
    if (!r) {
      var s = {
        loading: 0,
        preload: null
      };
      if (r = n.querySelector(Or(l))) s.loading = 5;else {
        t = gt({
          rel: "stylesheet",
          href: t,
          "data-precedence": e
        }, a), (a = Ke.get(l)) && nf(t, a);
        var c = r = n.createElement("link");
        jt(c), Jt(c, "link", t), c._p = new Promise(function (d, f) {
          c.onload = d, c.onerror = f;
        }), c.addEventListener("load", function () {
          s.loading |= 1;
        }), c.addEventListener("error", function () {
          s.loading |= 2;
        }), s.loading |= 4, Ks(r, e, n);
      }
      r = {
        type: "stylesheet",
        instance: r,
        count: 1,
        state: s
      }, i.set(l, r);
    }
  }
}
function I9(t, e) {
  Qa.X(t, e);
  var a = ul;
  if (a && t) {
    var n = Qi(a).hoistableScripts,
      i = dl(t),
      l = n.get(i);
    l || (l = a.querySelector(_r(i)), l || (t = gt({
      src: t,
      async: !0
    }, e), (e = Ke.get(i)) && lf(t, e), l = a.createElement("script"), jt(l), Jt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function Z9(t, e) {
  Qa.M(t, e);
  var a = ul;
  if (a && t) {
    var n = Qi(a).hoistableScripts,
      i = dl(t),
      l = n.get(i);
    l || (l = a.querySelector(_r(i)), l || (t = gt({
      src: t,
      async: !0,
      type: "module"
    }, e), (e = Ke.get(i)) && lf(t, e), l = a.createElement("script"), jt(l), Jt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function Sh(t, e, a, n) {
  var i = (i = pn.current) ? bo(i) : null;
  if (!i) throw Error(B(446));
  switch (t) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof a.precedence === "string" && typeof a.href === "string" ? (e = il(a.href), a = Qi(i).hoistableStyles, n = a.get(e), n || (n = {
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
        var l = Qi(i).hoistableStyles,
          r = l.get(t);
        if (r || (i = i.ownerDocument || i, r = {
          type: "stylesheet",
          instance: null,
          count: 0,
          state: {
            loading: 0,
            preload: null
          }
        }, l.set(t, r), (l = i.querySelector(Or(t))) && !l._p && (r.instance = l, r.state.loading = 5), Ke.has(t) || (a = {
          rel: "preload",
          as: "style",
          href: a.href,
          crossOrigin: a.crossOrigin,
          integrity: a.integrity,
          media: a.media,
          hrefLang: a.hrefLang,
          referrerPolicy: a.referrerPolicy
        }, Ke.set(t, a), l || J9(i, t, a, r.state))), e && n === null) throw Error(B(528, ""));
        return r;
      }
      if (e && n !== null) throw Error(B(529, ""));
      return null;
    case "script":
      return e = a.async, a = a.src, typeof a === "string" && e && typeof e !== "function" && typeof e !== "symbol" ? (e = dl(a), a = Qi(i).hoistableScripts, n = a.get(e), n || (n = {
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
  return 'href="' + Fe(t) + '"';
}
function Or(t) {
  return 'link[rel="stylesheet"][' + t + "]";
}
function sy(t) {
  return gt({}, t, {
    "data-precedence": t.precedence,
    precedence: null
  });
}
function J9(t, e, a, n) {
  t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"), n.preload = e, e.addEventListener("load", function () {
    return n.loading |= 1;
  }), e.addEventListener("error", function () {
    return n.loading |= 2;
  }), Jt(e, "link", a), jt(e), t.head.appendChild(e));
}
function dl(t) {
  return '[src="' + Fe(t) + '"]';
}
function _r(t) {
  return "script[async]" + t;
}
function wh(t, e, a) {
  if (e.count++, e.instance === null) switch (e.type) {
    case "style":
      var n = t.querySelector('style[data-href~="' + Fe(a.href) + '"]');
      if (n) return e.instance = n, jt(n), n;
      var i = gt({}, a, {
        "data-href": a.href,
        "data-precedence": a.precedence,
        href: null,
        precedence: null
      });
      return n = (t.ownerDocument || t).createElement("style"), jt(n), Jt(n, "style", i), Ks(n, a.precedence, t), e.instance = n;
    case "stylesheet":
      i = il(a.href);
      var l = t.querySelector(Or(i));
      if (l) return e.state.loading |= 4, e.instance = l, jt(l), l;
      n = sy(a), (i = Ke.get(i)) && nf(n, i), l = (t.ownerDocument || t).createElement("link"), jt(l);
      var r = l;
      return r._p = new Promise(function (s, c) {
        r.onload = s, r.onerror = c;
      }), Jt(l, "link", n), e.state.loading |= 4, Ks(l, a.precedence, t), e.instance = l;
    case "script":
      if (l = dl(a.src), i = t.querySelector(_r(l))) return e.instance = i, jt(i), i;
      if (n = a, i = Ke.get(l)) n = gt({}, a), lf(n, i);
      return t = t.ownerDocument || t, i = t.createElement("script"), jt(i), Jt(i, "link", n), t.head.appendChild(i), e.instance = i;
    case "void":
      return null;
    default:
      throw Error(B(443, e.type));
  } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Ks(n, a.precedence, t));
  return e.instance;
}
function Ks(t, e, a) {
  for (var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = n.length ? n[n.length - 1] : null, l = i, r = 0; r < n.length; r++) {
    var s = n[r];
    if (s.dataset.precedence === e) l = s;else if (l !== i) break;
  }
  l ? l.parentNode.insertBefore(t, l.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
}
function nf(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
}
function lf(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
}
var Ys = null;
function Eh(t, e, a) {
  if (Ys === null) {
    var n = new Map(),
      i = Ys = new Map();
    i.set(a, n);
  } else i = Ys, n = i.get(a), n || (n = new Map(), i.set(a, n));
  if (n.has(t)) return n;
  n.set(t, null), a = a.getElementsByTagName(t);
  for (i = 0; i < a.length; i++) {
    var l = a[i];
    if (!(l[Br] || l[$t] || t === "link" && l.getAttribute("rel") === "stylesheet") && l.namespaceURI !== "http://www.w3.org/2000/svg") {
      var r = l.getAttribute(e) || "";
      r = t + r;
      var s = n.get(r);
      s ? s.push(l) : n.set(r, [l]);
    }
  }
  return n;
}
function Bh(t, e, a) {
  t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null);
}
function P9(t, e, a) {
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
function W9(t, e, a, n) {
  if (a.type === "stylesheet" && (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
    if (a.instance === null) {
      var i = il(n.href),
        l = e.querySelector(Or(i));
      if (l) {
        e = l._p, e !== null && typeof e === "object" && typeof e.then === "function" && (t.count++, t = Ao.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = l, jt(l);
        return;
      }
      l = e.ownerDocument || e, n = sy(n), (i = Ke.get(i)) && nf(n, i), l = l.createElement("link"), jt(l);
      var r = l;
      r._p = new Promise(function (s, c) {
        r.onload = s, r.onerror = c;
      }), Jt(l, "link", n), a.instance = l;
    }
    t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = Ao.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
  }
}
var vu = 0;
function t8(t, e) {
  return t.stylesheets && t.count === 0 && Vs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (a) {
    var n = setTimeout(function () {
      if (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, 60000 + e);
    0 < t.imgBytes && vu === 0 && (vu = 62500 * H9());
    var i = setTimeout(function () {
      if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend)) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, (t.imgBytes > vu ? 50 : 800) + e);
    return t.unsuspend = a, function () {
      t.unsuspend = null, clearTimeout(n), clearTimeout(i);
    };
  } : null;
}
function Ao() {
  if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets) Vs(this, this.stylesheets);else if (this.unsuspend) {
      var t = this.unsuspend;
      this.unsuspend = null, t();
    }
  }
}
var xo = null;
function Vs(t, e) {
  t.stylesheets = null, t.unsuspend !== null && (t.count++, xo = new Map(), e.forEach(e8, t), xo = null, Ao.call(t));
}
function e8(t, e) {
  if (!(e.state.loading & 4)) {
    var a = xo.get(t);
    if (a) var n = a.get(null);else {
      a = new Map(), xo.set(t, a);
      for (var i = t.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < i.length; l++) {
        var r = i[l];
        if (r.nodeName === "LINK" || r.getAttribute("media") !== "not all") a.set(r.dataset.precedence, r), n = r;
      }
      n && a.set(null, n);
    }
    i = e.instance, r = i.getAttribute("data-precedence"), l = a.get(r) || n, l === n && a.set(null, i), a.set(r, i), this.count++, n = Ao.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), l ? l.parentNode.insertBefore(i, l.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
  }
}
var br = {
  $$typeof: ka,
  Provider: null,
  Consumer: null,
  _currentValue: $n,
  _currentValue2: $n,
  _threadCount: 0
};
function a8(t, e, a, n, i, l, r, s, c) {
  this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Kc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kc(0), this.hiddenUpdates = Kc(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = l, this.onRecoverableError = r, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
}
function n8(t, e, a, n, i, l, r, s, c, d, f, h) {
  return t = new a8(t, e, a, r, c, d, f, h, s), e = 1, l === !0 && (e |= 24), l = xe(3, null, null, e), t.current = l, l.stateNode = t, e = Md(), e.refCount++, t.pooledCache = e, e.refCount++, l.memoizedState = {
    element: n,
    isDehydrated: a,
    cache: e
  }, Hd(l), t;
}
function i8(t) {
  if (!t) return Fi;
  return t = Fi, t;
}
function cy(t, e, a, n, i, l) {
  i = i8(i), n.context === null ? n.context = i : n.pendingContext = i, n = Pn(e), n.payload = {
    element: a
  }, l = l === void 0 ? null : l, l !== null && (n.callback = l), a = Wn(t, n, e), a !== null && (fe(a, t, e), Wl(a, t, e));
}
function Dh(t, e) {
  if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
    var a = t.retryLane;
    t.retryLane = a !== 0 && a < e ? a : e;
  }
}
function rf(t, e) {
  Dh(t, e), (t = t.alternate) && Dh(t, e);
}
function uy(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = ci(t, 67108864);
    e !== null && fe(e, t, 67108864), rf(t, 67108864);
  }
}
function Nh(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = Qe();
    e = Yh(e);
    var a = ci(t, e);
    a !== null && fe(a, t, e), rf(t, e);
  }
}
var Co = !0;
function l8(t, e, a, n) {
  var i = U.T;
  U.T = null;
  var l = tt.p;
  try {
    tt.p = 2, sf(t, e, a, n);
  } finally {
    tt.p = l, U.T = i;
  }
}
function r8(t, e, a, n) {
  var i = U.T;
  U.T = null;
  var l = tt.p;
  try {
    tt.p = 8, sf(t, e, a, n);
  } finally {
    tt.p = l, U.T = i;
  }
}
function sf(t, e, a, n) {
  if (Co) {
    var i = md(n);
    if (i === null) hu(t, e, n, So, a), Th(t, n);else if (o8(i, t, e, a, n)) n.stopPropagation();else if (Th(t, n), e & 4 && -1 < s8.indexOf(t)) {
      for (; i !== null;) {
        var l = rl(i);
        if (l !== null) switch (l.tag) {
          case 3:
            if (l = l.stateNode, l.current.memoizedState.isDehydrated) {
              var r = Kn(l.pendingLanes);
              if (r !== 0) {
                var s = l;
                s.pendingLanes |= 2;
                for (s.entangledLanes |= 2; r;) {
                  var c = 1 << 31 - Ee(r);
                  s.entanglements[1] |= c, r &= ~c;
                }
                qa(l), (W & 6) === 0 && (fo = Se() + 500, Mr(0, !1));
              }
            }
            break;
          case 31:
          case 13:
            s = ci(l, 2), s !== null && fe(s, l, 2), zo(), rf(l, 2);
        }
        if (l = md(n), l === null && hu(t, e, n, So, a), l === i) break;
        i = l;
      }
      i !== null && n.stopPropagation();
    } else hu(t, e, n, null, a);
  }
}
function md(t) {
  return t = xd(t), of(t);
}
var So = null;
function of(t) {
  if (So = null, t = Oi(t), t !== null) {
    var e = Cr(t);
    if (e === null) t = null;else {
      var a = e.tag;
      if (a === 13) {
        if (t = _h(e), t !== null) return t;
        t = null;
      } else if (a === 31) {
        if (t = Hh(e), t !== null) return t;
        t = null;
      } else if (a === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    }
  }
  return So = t, null;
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
        case Fh:
          return 2;
        case Uh:
          return 8;
        case Js:
        case K0:
          return 32;
        case Lh:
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
  Ar = new Map(),
  xr = new Map(),
  on = [],
  s8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
function Th(t, e) {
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
      Ar.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      xr.delete(e.pointerId);
  }
}
function Ul(t, e, a, n, i, l) {
  if (t === null || t.nativeEvent !== l) return t = {
    blockedOn: e,
    domEventName: a,
    eventSystemFlags: n,
    nativeEvent: l,
    targetContainers: [i]
  }, e !== null && (e = rl(e), e !== null && uy(e)), t;
  return t.eventSystemFlags |= n, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t;
}
function o8(t, e, a, n, i) {
  switch (e) {
    case "focusin":
      return yn = Ul(yn, t, e, a, n, i), !0;
    case "dragenter":
      return bn = Ul(bn, t, e, a, n, i), !0;
    case "mouseover":
      return An = Ul(An, t, e, a, n, i), !0;
    case "pointerover":
      var l = i.pointerId;
      return Ar.set(l, Ul(Ar.get(l) || null, t, e, a, n, i)), !0;
    case "gotpointercapture":
      return l = i.pointerId, xr.set(l, Ul(xr.get(l) || null, t, e, a, n, i)), !0;
  }
  return !1;
}
function fy(t) {
  var e = Oi(t.target);
  if (e !== null) {
    var a = Cr(e);
    if (a !== null) {
      if (e = a.tag, e === 13) {
        if (e = _h(a), e !== null) {
          t.blockedOn = e, pp(t.priority, function () {
            Nh(a);
          });
          return;
        }
      } else if (e === 31) {
        if (e = Hh(a), e !== null) {
          t.blockedOn = e, pp(t.priority, function () {
            Nh(a);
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
function Xs(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var a = md(t.nativeEvent);
    if (a === null) {
      a = t.nativeEvent;
      var n = new a.constructor(a.type, a);
      ku = n, a.target.dispatchEvent(n), ku = null;
    } else return e = rl(a), e !== null && uy(e), t.blockedOn = a, !1;
    e.shift();
  }
  return !0;
}
function kh(t, e, a) {
  Xs(t) && a.delete(e);
}
function c8() {
  pd = !1, yn !== null && Xs(yn) && (yn = null), bn !== null && Xs(bn) && (bn = null), An !== null && Xs(An) && (An = null), Ar.forEach(kh), xr.forEach(kh);
}
function ks(t, e) {
  t.blockedOn === e && (t.blockedOn = null, pd || (pd = !0, qn(Ln, c8)));
}
var Ms = null;
function Mh(t) {
  Ms !== t && (Ms = t, qn(Ln, function () {
    Ms === t && (Ms = null);
    for (var e = 0; e < t.length; e += 3) {
      var a = t[e],
        n = t[e + 1],
        i = t[e + 2];
      if (typeof n !== "function") if (of(n || a) === null) continue;else break;
      var l = rl(a);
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
    return ks(c, t);
  }
  yn !== null && ks(yn, t), bn !== null && ks(bn, t), An !== null && ks(An, t), Ar.forEach(e), xr.forEach(e);
  for (var a = 0; a < on.length; a++) {
    var n = on[a];
    n.blockedOn === t && (n.blockedOn = null);
  }
  for (; 0 < on.length && (a = on[0], a.blockedOn === null);) fy(a), a.blockedOn === null && on.shift();
  if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (n = 0; n < a.length; n += 3) {
    var i = a[n],
      l = a[n + 1],
      r = i[me] || null;
    if (typeof l === "function") r || Mh(a);else if (r) {
      var s = null;
      if (l && l.hasAttribute("formAction")) {
        if (i = l, r = l[me] || null) s = r.formAction;else if (of(i) !== null) continue;
      } else s = r.action;
      typeof s === "function" ? a[n + 1] = s : (a.splice(n, 3), n -= 3), Mh(a);
    }
  }
}
function u8() {
  function t(l) {
    l.canIntercept && l.info === "react-transition" && l.intercept({
      handler: function () {
        return new Promise(function (r) {
          return i = r;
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
    n = Qe();
  cy(a, n, t, e, null, null);
};
uf.prototype.unmount = cf.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    cy(t.current, 2, null, t, null, null), zo(), e[Er] = null;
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
var Oh = dc;
if (Oh !== "19.2.5") throw Error(B(527, Oh, "19.2.5"));
tt.findDOMNode = function (t) {
  var e = t._reactInternals;
  if (e === void 0) {
    if (typeof t.render === "function") throw Error(B(188));
    throw t = Object.keys(t).join(","), Error(B(268, t));
  }
  return t = G0(e), t = t !== null ? Rh(t) : null, t = t === null ? null : t.stateNode, t;
};
var d8 = {
  bundleType: 0,
  version: "19.2.5",
  rendererPackageName: "react-dom",
  currentDispatcherRef: U,
  reconcilerVersion: "19.2.5"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  if (Ti = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Ti.isDisabled && Ti.supportsFiber) try {
    Sr = Ti.inject(d8), we = Ti;
  } catch (t) {}
}
var Ti;
var df = function (t, e) {
  if (!R0(t)) throw Error(B(299));
  var a = !1,
    n = "",
    i = r9,
    l = s9,
    r = o9;
  return e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (l = e.onCaughtError), e.onRecoverableError !== void 0 && (r = e.onRecoverableError)), e = n8(t, 1, !1, null, null, a, n, null, i, l, r, u8), t[Er] = e.current, Wv(t), new cf(e);
};
my();
var L = Im();
var ta = ["先秦", "兩漢", "魏晉", "南北朝", "隋代", "唐代", "五代", "宋代", "金朝", "元代", "明代", "清代", "近代", "現代"];
function ff(t) {
  let e = ta.indexOf(t);
  return e === -1 ? ta.length : e;
}
function Rr(t) {
  return t.replace(/[\u0000-\u001f\u007f'"`\\;<>]/g, "").replace(/--|\/\*|\*\//g, "");
}
function hy(t) {
  return Rr(t).replace(/\s/g, "");
}
function ja(t) {
  return t === "male" ? "男詩人" : t === "female" ? "女詩人" : "性別不詳";
}
var Hr = ["五言絕句", "七言絕句", "六言絕句", "五言律詩", "七言律詩", "五言排律", "七言排律", "四言古詩", "五言古詩", "六言古詩", "七言古詩", "雜言古詩", "樂府", "歌行", "楚辭", "小令", "中調", "長調", "現代詩"],
  p8 = ["一剪梅", "一叢花", "一萼紅", "三姝媚", "三臺", "二郎神", "人南渡", "八六子", "八歸", "八聲甘州", "六丑", "六么令", "六州歌頭", "劍器近", "千秋歲", "千秋歲引", "南浦", "南鄉子", "卜算子", "唐多令", "喜遷鶯", "夜半樂", "夜合花", "夜游宮", "夜飛鵲", "大有", "大酺", "天仙子", "天門謠", "天香", "女冠子", "好事近", "如夢令", "安公子", "定風波", "宴山亭", "宴清都", "寶鼎現", "尉遲杯", "小重山", "少年游", "帝臺春", "御街行", "念奴嬌", "思遠人", "惜分飛", "惜黃花慢", "慶宮春", "憶少年", "憶王孫", "憶秦娥", "憶江南", "望江南", "相見歡", "烏夜啼", "長相思", "漁歌子", "應天長", "戚氏", "拜星月慢", "揚州慢", "摸魚兒", "暗香", "曲游春", "曲玉管", "月下笛", "望海潮", "望湘人", "木蘭花", "木蘭花慢", "玉樓春", "杏花天", "東風第一枝", "柳梢青", "桂枝香", "武陵春", "水調歌頭", "水龍吟", "永遇樂", "江城子", "江神子慢", "法曲獻仙音", "洞仙歌", "浣溪沙", "浪淘沙", "浪淘沙慢", "淡黃柳", "清平樂", "減字木蘭花", "渡江雲", "湘春夜月", "滿庭芳", "滿江紅", "漁家傲", "漢宮春", "澡蘭香", "燭影搖紅", "玉京秋", "玉蝴蝶", "琵琶仙", "瑞鶴仙", "瑞龍吟", "瑣寒窗", "瑤華", "生查子", "留春令", "疏影", "眉嫵", "眼兒媚", "石州慢", "破陣子", "祝英臺近", "秋霽", "竹馬子", "紫萸香慢", "綠頭鴨", "綺寮怨", "綺羅香", "翠樓吟", "聲聲慢", "臨江仙", "花犯", "菩薩蠻", "薄倖", "蘇幕遮", "蘇武慢", "蘭陵王", "虞美人", "蝶戀花", "西江月", "西河", "解語花", "解連環", "訴衷情", "謝池春", "賀新郎", "踏莎行", "迷神引", "過秦樓", "醉垂鞭", "醉花陰", "醜奴兒", "采桑子", "采蓮令", "金明池", "釵頭鳳", "長亭怨慢", "關河令", "阮郎歸", "雙雙燕", "雨霖鈴", "霓裳中序第一", "霜天曉角", "霜葉飛", "青玉案", "青門引", "青門飲", "風入松", "風流子", "驀山溪", "高陽臺", "鳳凰臺上憶吹簫", "鳳簫吟", "鵲橋仙", "鶯啼序", "鷓鴣天", "點絳唇", "齊天樂", "沁園春", "行香子", "朝中措", "畫堂春", "更漏子", "酒泉子", "離亭燕", "燕歸梁", "玲瓏四犯", "醉落魄", "訴衷情近", "感皇恩", "鳳凰閣", "巫山一段雲", "調笑令", "搗練子", "定西番", "河傳", "歸國遙"];
function mf(t) {
  let e = t.replace(/（.*）$/, ""),
    a = e === "詞" ? "小令" : e,
    n = Hr.indexOf(a);
  return n === -1 ? Hr.length : n;
}
var pf = ["小令", "中調", "長調"];
function gy(t) {
  let e = by(dt(t));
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
function dt(t) {
  return t.replace(/\[([^\]|]+)\|[^\]]*\]/g, "$1");
}
function by(t) {
  let e = 0;
  for (let a of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) e += 1;
  return e;
}
function Ay(t, e) {
  let a = dt(t).trim();
  if ([...p8].sort((f, h) => h.length - f.length).find(f => a === f || a.startsWith(`${f}・`) || a.startsWith(`${f}·`) || a.startsWith(`${f}（`) || a.startsWith(`${f}(`))) return gy(e);
  let l = dt(e).split(/[\n，。；！？、,.!?;：:]/).map(f => by(f)).filter(f => f > 0);
  if (l.length === 0) return "";
  let r = l[0] ?? 0;
  if (!l.every(f => f === r)) return "雜言古詩";
  let c = l.length,
    d = r === 4 ? "四言" : r === 5 ? "五言" : r === 6 ? "六言" : r === 7 ? "七言" : "";
  if (!d) return "雜言古詩";
  if (c === 4 && (r === 5 || r === 7 || r === 6)) return `${d}絕句`;
  if (c === 8 && (r === 5 || r === 7)) return `${d}律詩`;
  return `${d}古詩`;
}
function Dn(t, e, a, n) {
  let i = t ?? Number.MAX_SAFE_INTEGER,
    l = a ?? Number.MAX_SAFE_INTEGER;
  if (i !== l) return i - l;
  return e.localeCompare(n, "zh-Hant");
}
var xy = {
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
  桃: "桃",
  轼: "軾",
  弃: "棄",
  观: "觀",
  阳: "陽",
  欧: "歐",
  韩: "韓",
  维: "維",
  龄: "齡",
  隐: "隱",
  贺: "賀",
  贾: "賈",
  韦: "韋",
  应: "應",
  刘: "劉",
  锡: "錫",
  张: "張",
  继: "繼",
  郑: "鄭",
  冯: "馮",
  陆: "陸",
  严: "嚴",
  卢: "盧",
  罗: "羅",
  龚: "龔",
  毕: "畢",
  钱: "錢",
  孙: "孫",
  赵: "趙",
  吴: "吳",
  陈: "陳",
  卫: "衛",
  蒋: "蔣",
  谢: "謝",
  邹: "鄒",
  鲁: "魯",
  鲍: "鮑",
  汤: "湯",
  颜: "顏",
  谭: "譚",
  顾: "顧",
  赖: "賴",
  庞: "龐",
  邓: "鄧",
  阎: "閻",
  吕: "呂",
  华: "華",
  厉: "厲",
  齐: "齊",
  经: "經",
  缪: "繆",
  单: "單",
  诸: "諸",
  钮: "鈕",
  荣: "榮",
  宁: "寧",
  轩: "軒",
  迟: "遲",
  鲜: "鮮",
  阴: "陰",
  苍: "蒼",
  双: "雙",
  闻: "聞",
  党: "黨",
  劳: "勞",
  农: "農",
  庄: "莊",
  连: "連",
  习: "習",
  终: "終",
  禄: "祿",
  东: "東",
  师: "師",
  巩: "鞏",
  简: "簡",
  饶: "饒",
  养: "養",
  须: "須",
  丰: "豐",
  荆: "荊",
  权: "權",
  盖: "蓋",
  贡: "貢",
  乔: "喬",
  储: "儲",
  蓟: "薊",
  蔺: "藺",
  费: "費",
  窦: "竇",
  凤: "鳳",
  许: "許",
  纪: "紀",
  萧: "蕭",
  尘: "塵",
  尽: "盡",
  无: "無",
  岁: "歲",
  断: "斷",
  残: "殘",
  惊: "驚",
  莲: "蓮",
  兰: "蘭",
  枣: "棗",
  灯: "燈",
  烛: "燭",
  镜: "鏡",
  枪: "槍",
  筝: "箏",
  箫: "簫",
  丝: "絲",
  银: "銀",
  铜: "銅",
  铁: "鐵",
  墙: "牆",
  帘: "簾",
  帐: "帳",
  鱼: "魚",
  鸡: "雞",
  鸭: "鴨",
  鹅: "鵝",
  鹤: "鶴",
  鹰: "鷹",
  鸦: "鴉",
  鹊: "鵲",
  莺: "鶯",
  蚕: "蠶",
  龟: "龜",
  狮: "獅",
  猫: "貓",
  猪: "豬"
};
function py(t) {
  let e = "";
  for (let a of dt(t).normalize("NFKC").toLowerCase()) e += xy[a] ?? a;
  return e.replace(/[\s・、。．.,!！?？:：;；「」『』（）()[\]〈〉《》\-_=~〜'"“”‘’/\\|]/g, "");
}
var h8 = {};
for (let [t, e] of Object.entries(xy)) if ([...t].length === 1 && [...e].length === 1) (h8[e] ??= []).push(t);
function Cy(t, e) {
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
function g8(t) {
  let e = t.codePointAt(0);
  if (e === void 0 || e < 13312 || e > 40959) return null;
  let a = "566332633344555566666677788899999;;;<@C4886678=A555555556666666667777777788888888888888999999999999:;:::::::::;;;;;<<<<<<<<=======>>>>>>>>>>>>>>>????????@@@@AABBCCCDDDEEGJ68:;B556777779D8;;<=F449<?46678888899:::;<<=>;6555667788888899999:::::;;;;;;<<<<<==>>>>>>>>>>>>?@@@AABCD5666778889:::;<>AAAAB;<=48;E77;===>J7<466=82378666777889:::<=>>?AH4:;;?446789<>>55566677777777777777888888888999999999999999::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>>??????????@@@@@@@@@@AAAABBBBBBBCCCDDEEEFGGIJ556889:>D5777777777788888999999999::::::::;;;;;;;<<<<<<<<<<<=======>>>>>>>?????????@@@@@@@AAAABBBCCDHI<?99958<>>B56667788888899;;;<=@5666666777777788888888888888888899999999999:::::::::::::::::::7::::;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>??????@@@@@AABBCCCCDDDEFJJ67789::<=?@I45566777789999::::;;;;;;;<<=====>>>>???BEJ578:<:<>?678899:;;;;<<==566788899999:;;<<>>>??C4755556666666677777777788888888888999::::::::::::::::;;;;;;;;;;;;;;;<<<<<<<<<<=========>>>>>>>>>>>>????????????@@@@@@@AAAAABBBCCCCDEEFL64::<?58;556667777778887999999::;;;;;;<<<<<<<<=====>>>>??@@@AADDFF<<>@66677888888889999999:::::;;;;;<<<<=>>>>???@@@@CD68>?@79=46666778888999999::;;;<<<===>??E8@67888;<<>?@56778899999999::;;;;;;<<<<<=>>>??@@ACD4667667887787777778998888888898999999::99:99999:::99;:;:;::;::::9;::;;;<;;;;;;<;;<;;<;<<;;;<<;;;<<<<<<<<<==<=<=<<<===>==>===>>>>=>>>>?>??>?>>>>???@???????@??@A@BBABBBABBDDCCCDDDFFK578889:::;<=>??A7889955566677777777788888898888888899999999999::999::;:::::;;;;;;;;;;;;;;<;<<<==<<<<<<<<<<<====================>>>>>>>>>>>>>>??>>>>>>???????????????@A@@@@@@AAAAAABBBBBBBBBBBBCCDDDEEEEGGGII8::;<77889999:::;;;;;<<<<<<<<<<<<=====>>>>???@@@@BBDE7:=6589:;<?AG99::<>?68:9:9:;;;<??667777778889999999999::::::::::;;;;;;<<<<<<<<<<<<============>>>>??????@@@@@@@@@AAABBBBBBCCDFFGI6@A8::;;<<=>???@A67777788888888889999999::::::::::::::::;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<=========================>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????@??@@@@@@@@@@@@@?@@@@@@@@@AAAAAAAAAAAAABBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEDFFGGGG778888999999:::::;;;;<<<<<:<======>>>??@@AAAACDFGI677999<<>B68888999:;;<<<<<<=====>>>>??@@@ADDG78::;<<<=>@@@AB96888889:;;;;;;;<<<<=====>>>>>>@@@@@BBCJ:8;?@455656767777777777788888888888999999999;9999::::::::::::::::;;;;;;;;<;;;;;;;;<;<;;;;;;;<<<<<<<<<<<<<<<<<<<<<<=======================>>>>>>>>>>>>>>??????????????@????@@@@@@@@@@@A@@@@@@AAAAAAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFEFFGGGHHJ667778888899999999::::::;;;;;;;;;<<<<<<<<<<<<=================>>>>>>>>>>>>????????@@@@@@@@@@@AAAAAABBCCDCDDDEFGGJ88;>9:;=89<88:::>ABE4:6778888899999::::;;;;;;;;<<<>====>>>?????@@@AAABBCEF877778888888888999999::::::::;;;;;;;;<<<<<<=======>>>>>>??????@@@AAABCCDDDDH6666777789888889:999999::::::::::;;;;;;;;<<<<<<=<<<<<==========>>>>??????????@@@@AA@@ABAAABCCCCDG99::;;<>>>??BJ78899:::::;;;;;;<<<<=======>>>>>>???@@@@AAAAAAABBCCFHI:=>?A<?@777999::;;<<====>???@ABBCDG=778888999999:::::::::::::;;;;;;;;;<<<<<<<<<<<<<<<========>>>>>>>>>>>>????????????@@@@@@@AABBBBBBCCCDEEEFGHHL79:;;=>>?@CEI899::;;<==>>??@BD899:::;;<==>@@ACEFM77888889999999999::::::::;;;;;;;;<<<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>>???????????@@@@@@@@@AAAAAAAAABBBBBBBDDDDEEFGGIN89;>AAADH:::;<=>678899999::::::::::;;;;;;;<<<<<<<=================>>>>>>>>>???????@@@@@@@A@AAAAAAAABBBBBBBCDDDEEEEFFHJ79999:::;;;<<<<========>>>>>??@@@@@ABBCDEM7788888899999999::::;;;;;;;;;;;;;;;;;<<<<<<<<<============>>>>>>>>>>>>???????????@@@@@@@AAABBBBBBBDDEEEEFFN789999:::;;;;;;;<<<<<====>>???@@@@@@AAAAAAABBCCDF68899::::;<<====@ABC9:::::::;;;;;;;;;<<<<<<<<<<<<<<============>>>>>>>>>>>>>????????????????????????????@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCBBBBBBBBBBBCCCCCCCCBCDEEEEEEEEFFFFGGGGHJKN9::;;;;<<<<<<======>>>>>>???????@@AAAAAAABBBBBBBCCCDDEFGGII89999::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<========>>>>>>>>>>>>??????????????????@@@@@@@AAAAAAAAAABBBBBBCCCCCCCDDDDDEEFFFFGHHHHIIK9;:;<<=>??@C9:;;;;;;<>>@G589999:::;<<===>>@@ABCEH:::;;;;<<<=>>>>>?@@ABBF::;;;;;;;<<<<====>>>>>@@BBBDE9<<<99:9;==>>>>>??AAABE7::;;<==>>>>>??@@@AAAABDF=66778:88888888888899999999:::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<===============>>>>>@>>>>>>>>>??????????@@@@@@@@@AAAABBBBCCCDDEEEEF;B9=:;>?@::;?>@E8999::;;;;<<<<<==>>>>>>>>???@@@AAAAAAABBBD9;@@BBF3666777778888888888889999999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<<<<<===>==========>>>>>>>>>>>>>>>>>>???????????????@???????????????@@@@@@@@@@@@@@@B@@@@@A@?@AAAAAAAAAAAABBBBBBBBBBBBCCDCCCCCDDDDDDDDDDDDDEEEEEFFFGGHHJIJKKKLLQ89::::;;<<=====?@ABBC7999:::;;;;;;;;;<<<<<<<<<=========>>>>>>>>>>>>??????????>?@@@@@@@@AAAAAAAAAAAAAAAABBBBBCCCCCCCCDDDDDDEEEFFFFFGGGIL9:;=>?:<@@D88999:::;;;;;;<<<<<<<====>>>>>>>>>>>>>>>>???????????@@@@@@AAAAAAAAAABBBBBBCCDDDDEFGGHHIK9:;<<::;;;<<<<==>>??@@@@AAABBCCCCCEJO;===>?????@@@@AABCCDDCI999::;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>????????????????@@@@@AAAAABBBBBBBBCCCCCCCDDDDDDDEEEEEEFFFG;8?AABG9:<<>?ABF8;<=>>>?@@@@@AAAEI:;;;=???@@BCCEFII;;;;<<>??@ABBCCCC;;<<<<<<<===>>>?????????@@@@@@AABCDFG=??@@:=>>E:::;;;;<<<<<<<<======>>>>>>>>??????@@@@AAAABBBBBBCDDDDEFFFGHI99::;;;;;;;;<<<<<<<<<<<<<<<======>>>>>>>>?>???????????????@@@@@@@@@@AAAAAAABBBBBCCCCCDDEEFGGHIL<<<<<====?@AACDG999:;;;;;;;;;<<<<=====>>>>????@@@@@AAAAAABBBBBBBCCCCDEEEFFHJKO:;9?D=>?DD77888899:::::::;;;<<<<<=>>>>????@@@@ABBCH5677788899=99999:::::>>;;;;;;<<<===A=>>>>>????@AGG99::;;;;;<<<=<<======>>????@@@@@@@@@AAAABCCCCCEEFFHHL;:;<<<<===>>>>>>>????????@@@@AAAAAABBBBBBBBBBBCCCCCCCCCCCCDDDDDDDDDEEEEEEEEEEFFFFFFFFGGGGGGHHHIM<<<===>?BDDDL;==>C;;<<<<===>>>>>>>????@@@@@@@@@AAAAAAACDEEEF>?A55677:7788899999:::::::;;;;;;;<<<======>>>>???@@?@AAACDE:;;<<<====>??@@@AABCDDDFIP;<<=>>>>>>>>???@@@@AAAAAAABBBBBBCCCCCDDFFFGGHIKTdF;;<?D===>>>@@ADEEFH<<<======>>>>>>?@@@@@@@@AAAAAAABBBBBBBCCCCCCDDDEEEEEEFFGGHIIJJK=>>>>@ABBBCCEFG=?ACCDEG<<<=>@@BCCF<<===>>>>>>>>>????@@@@@@@@AAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDEEEEEEFFFHHI;<====>>>>>>??@@@@@AAAAAABBBBBBBCCCDDEGHAB;<<<=====>>>>>>>>>>???????@@@@@@@AAAAABBBBBBBBCCCCCDDDEEEEEFFFFGGGGHJJKLE??BC>AAAK<==>>>>>>>>???????@@@@@@@@AAAAABBBBBBBBBCCCCCCCDDDDDDDEEEEEEEEFFFFFGGGHHHIJKLMR@AD;<>>?????@@@@@@AAAAAABBCCCCDEFGHI<=>CFI<<>>>>>>??@@AAAABBBBBBBCCCCDDDDEEFHHHHIIJMDE>>?@FI>??@@BBBBCCDFFFGHHR<=>>>????????@@@@@@@@@@@AAAAABBBBBBBBBBCCCCCCCCCCCCCCCCCCDDDDDDDDDDEEEEEEEEEFFFFFFFFFFFGGGGGGGHHHHHHIIIJKK\\?@@DDEEB=>>>>>>?????????????@@@@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBBCCCCCCCCCDDDDDDDDDDDEEEEEEFFFFFFFGGGGGGGGGHHHHHIIJKORS?AACDEH?BEGI>???@@@BCEFHH>>>??@@@@ABBBCCCCCEEEFFGHFI?DD@BCDEGH?@@DDDEEEFGI=>?A@AABBBBCCDDDEEEGHIIIJBCFH@HHBBBCE@ABCEFGGBBCDDEKNAABCCDDDEEFFGGHHHIIJJKLMMSF99CDEEEIK?56388<=<:000000000000000000000000000000000000000000000000000000000000000012222223333334344444555555555566666777881233344445789:1234455891112223333334455556666789:111223333444445666666666778888889999:;;;<===1234678233334444445666878892344666677788999999:<<==@E22333344444444444444444444555555555555555555555555556666666666665666666666666666666666666666666666666666666666666667777777777777776777777777777777877777777777777777777767677778888888888888888888888888888888888888888888888888888888888888888888889999999999989999999999999999999999999999999999999999899999999999::::::::::::::::::::::::::::::::::;::::::::::::::::::::::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;:;;;;;;;;;;;;;;:;;<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<;<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<;<<<========<================<==<===>===>=>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>??>?????????>????>?????????@@@@@@@@@??@@@@AAAA@AAAAAAA@ABBBABACCBDEEEEFEGH234445666666777777788878999::;;;<<=>@D234689244445666678889:9:;==@B24444445555657899::;24455667899:::::::;>?2555566666777777788888999:::::::::::;;;<<<<<=>????@@A2333455566667888;<<>>2455555689<2223344445555566666666666666787777777777777777888888888888888888888999899999999999::::::::::::::::::::::;<;;;;:;;;<;<<;=========>>>>>????????????@@@@ACEEGG2344556566666677777777778788888888888999999899999::::::;;;;;;;;;<<<<<=====>===>>>>>???>?@AAACD234444444455555678889:;;<;;?245;;2555566667778999::;;;=>>>?@ACD244789;;;233344445565466488888899;<E244555577888;233455566777788988999;:==24444555666677778888999999::::;;;;<<<<<;=<>>>=>??@CN2444555667888;;<>?2344444555678888899999::=@B3555555555555555555555555555666666666666666666666666677777777777777777777777777777777677777777777777777777777777777777777788888888888888888889898888888888888888888888888888888878888888888799999999999999999999999999999999999999999999999899999999999999999::::::::::9:::::::::::::::::::::::::::::::::9::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<;;<<<<<<<<================<==<===<<======<<====================<=====>>=>>>>>>>><>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>=?????@????@????????????????????>???????>????????????@@?@?@@@@?@@@@@@@@@@@@???@@@@@@AAAAAA@@A@AAAAAAAAAAAAABBBBBBBBBABBBBBBBCCCCCCCCCACCDDDDDDDDDDEDDDDEEEEEFEFEFFFFHFGGHGHIIL355555666666677777777777777777788888888899::::::;;;;;<<<<<=====>>>>?@@FJ3445555556666666666666666666777677777777777777777777777777777777778888888888888888888888888888888888888888889999999999999999999999999999999999999999999:::9:::::::::::9::::::::99::::::::::::;;;;;;;;;;;;;9;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<;<<<<<<<=<<<<<<<<<<<===========<==========<<=====<======<====>=>>>>>>>=>>>>?>>>>>>>>>>>>>=>>>>>>>>>>>>>>??>????????????>>??????>??=>??@@@@@@@@@@@@@@@@@@AAAAA@AAAAABACCCBCCCCCDDDDFGHI34567777899:;;<<<=>=?>@345678993789::>BCCE355566688:;;<>>>>?334444455555556666666677777788878889888999999899::::;;;;;<<<<<<===>>?>?@@BFG3555666666666666666666777777777777777777777777777777777778888888888888888888888788888877888888878897899999999999999999999:9999999999999999999999999999::::9:::::::::9::::9::::::::::::::9;:::9::::;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;;9;;;;;;;;;<;;;;;;;;;;;;;;:;;;;<<<<<;<<<<<<<<<<<<<<<;<;<=<<<<<;<<<<<<<<<<<<<<<<;<<<<<<<<======<========<==<==<=========;=====>>>>>>>>>>=>>>>>>>>>>>=>>>=>>>>???>?>???????????=??????????@@@@@@@@?@@@@@?@@@@AAAAA@@AAAAAAAAA@@AAABCABBCCCDDDDDDDEEDFFFFHG333345666677777888888888999:::;;;<;<=>=>@@AACDDF355556666677777777788888888888888899999:99999::::::::::::::::;:;;;;;;;;;;;<<<<<<<<<<<<=========>>>>>>>>>>???????@AACCCDE35666777899::::;;;<<<>?344555566688999<==>34467678777899<<=<=?AA344556777777888888899999::::::::::;;;;<<<<>>????ABBCEH34634555556666666666667777777667777777777777777888788888888888888888888888888888888888889999999999999999999999999999999999:::9::::::::::::9:::::::::::::;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<=============<===<===<===>>?>>>>>>>>>>>=>>>>>>>>>?>>????????????>???????@@@@@@@@@?@?@@@@@AAAAA@AAABABCCCCDDDDECDFDEFFFFFGFGHG3236676;;?355566799:<>3334789:998:<344455556667777777788888888888899999999999::::::::::;;;;;;;;;;;<;<<<<<<<<<<<=======>>>>=>>>=>>???????>??@@@?@AAAB@CD3566688=3459<3555566677777777777777888888988889999999:::::::::9;;;;;;;;;;;;<<;<<<<<=<===<===>><>=>>=>>>>??>????????@@@@@@BCCDDDEFI368777998:34456777899:>345666<=3444556666777778888888889:999::::;;;;;;<<<<<=====>>>@?>@@AAFG3356889;<==@@BBCI377799::;;;;<=>>?F366677777888888888999999999::::::9:;;;;<;;;;;;<;;;<<<<<<<=====>?>>?>????@@AACDDE435456556777677766667766678878786787778777777777778777777787878877777888888988898888898888988988999889888888889888889998998889:999999999:999::9999::99::99:99999:9:9:9:999:9:999:::::9999999;::::::;::;;:::::;:::::::;:::::::;;:;;;::;:;;;:::;;<<;;<;;<;;;;;;;<;;<;;;;<;;<;<;;<<;;;<;;;;;;;;;<<<<;<;;;<<<;;;;<<<=<<<=<=<<<<<<<==<<<=<=<<<<=<=<<<<<<<=<===<<<=<<<<<;<<>===>=====<>====>=<>===>=>>==<=>===><===>=>>=>>?>?>>??>>=>>>?=??<=>?>??>?>>>>>?>??>>?>??>>????>?>?@?@??>?@????@@?@??>@??@????@???@????????@?@A@@@@@@@?@@@@?A@@@A@A?A@@@?@A@@@BBAB@AA@A@BAAABAAAAAABBBABCBACBBBCCDDDCEDEFGGFGGIIL45556666777788889:;;;;<<=======>>>>>>???@@ABAF44457778888999::::;<<43345555555566666666666666666666667777677777777777778777777777777777777777777777777777777778888888888888888887888888888888888888888898878888888889887888888888899999999::99999999999:99999999:9999999:99999999:::999999999999::9:::::::;::::9::99:::::::::::::::::::::::9:::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;<;;;;;;;;;;;;;;<;;;;;;;;;;;;<<;;;;;;;;;;;;<;<<<<<=<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<=<<<=<<<<<=<<<;;<<<<<<<<<<<<<<<===========<=<<=======<========<=====>=<==<===>======>=<=>============>>>>>><=>>>>>=>=>>>>><>>>>>>??>>>>>??>>>>>>>>>>>>>?>?>>?>??>?@????????????>>??????????????>????????>?>????=?????@@>@@@@@@@>@@@A@@@@?@??@@??@A@@?@@@AAAAAABABAABAA@AAAAA@ABBBBBBBBBBACABABBBCCCCCCCCCCCCDDDDDDDCEEEFFFEFGFGFFGGGGHHI469<@446677777889999999:::::::;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<======>>>@?>?????@@@@AAAACDD478::<;;;<<=@BEH47::;;<<=>>?A45888899;;<<=<>?@AABI48889999::::::;;;:;;;;;<<==<=>>@@ABCCBC449;<4556666666677777777788888888888878888888888888888888858999999999999999999999999999999999999:::::::::::::::::::::::;;;;;;;;;:;;;;;;;;<<<<<<<<<<<<<<<=<<<<<<<<<<<==========<<==========>=>>>>>>>>>>>>>????????>??????@@@@?@@@@@??>>@@@@@@@@A?AAAA@AAABBABBCBCBCCDDDDDDEGGGHGI45667789:;::;;<<<<<=>>@E4688889999::::;:;;;;<<<<<=>@@@AD44555555566666666666666666667777777777777777777777777777777777777788888888888888888888888788888888888888888888888888888888888888888888999999999999999:99999999999899999999999999999989999:999999999999999999:99998999999999999999999999999:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::9::9:::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;:;;;;:;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<:<<=<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<;<<<<<<<<<<<<<<<<<<<=<======================<=<============;<===<===========<======<=<====<=======================>>>>>>><>>>==>>>>>>>>>>>>>>>>>>>>>>>>>=>=>>>>>>>>=>>>>>>>=>>>>>=>=>=>>>>>>>>>>>>>>>>>??>???>???????>??????????????????>>?>>???>????????????????????????>>??@?????????@@@@@@@@>@@@@@@@@@?@@@@@@@@@@@@@@@@@@?@@A@@@@@@??@@?@@@@@@@@@@@@@@@@@@@@@@@@AAAAA@AAA@AAAAAA@AAAAAAA@AA@A?A@AA@AAA@AA@@AABABBBBBBBABBBBBBBBBBBBBBBBBABBBBCCCBCCCBCBCCBCBBACCCCCBCACCCCDDDCDBDDDDCDDCDFDDEEEDEDEEDEEEFFFFEFEEFGGGGHHGIHIIIIJILL46687888999;::::::;;:;;;;<<<<<<<====<====>>>>>???????@@A@@@AAABACF4567888898::<<>===>??@B456788888999999:::9;;;;;;;;<<<<<<<<=>>=>>?????@@@@@AAABCCE4899:;;:;<<<====>>??@@BG44567789>46999:A4778899:::::::::;;;;<<<<<<<<======<>??>?@@@@@AAAACFJ45568456667788899999:::::::;;<<<<<==>43555555665555755565556666666666667666666676666667777777877777677776777777778777777777877777777877797777787777777777777888898888888888888888888888888988888878888888889788888888788888888888:8789998888888899999999999999:99999999:99999:999999999999999999:79999999999999999:9998:999999999999999::::::::::::::::::::::::::::::::::::::::::::::::::::::::99::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;<:<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<;<<=<<<<;<<<<<<;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<=============<===<=<===========<=====<===========<==<=========<==>======?========<==>==========>=>>>>>>>>=>>>>>>>>>?>>>>>>>>>>>>>>>?>?=>>>>>>>>>>>>=>>=>>?>=>>>>=>>>>>>>>>=>>>>>?>?>?>=>>>>>>>>>>>???>???????@???@???>??????>?????????>>???????????A??@?????>???????????=????>???@@@@@@@@@@@A@?@@@@@@@?@@@@@@@?@@?@@@@@>@?@?@@@A??@?@@@AA@@AAA@AAAAAAAAAAAA@AAAA@AAAAACAAAB@ABABBBABABB@BBABBBBBBABBBBBBCCCCCCCCCACCABCCCBCCCDCCCCCDDDCDDDDDDDDDDDDDDDEEEDEEEEEEEJEEFFGFEFFFGGGGHHHHGIIJKJKKOP44566666677777777777778888888888888888888888888888889999999999999899999999999999999999999::::::::::8::::::::::::::::::::::::::::::::;;;;;;::;;;;:;;;;;;;;;;;;;;;;;;;;;;:;;;;;;<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<===============<<===>====<>=====<===============<=======>=>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>???????>??>??????>?????????@@@@@@?A@?@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAA@AA@AA@AAAAAAAAAA@AABBBBBBBBBBCBBCCBCCCDBCCDDCDDDCDBDEEEFEFEFFGHHIILNQ4488999:<>?A468:=49;>489:=>?A4899<<<=====>>???C4<446667777788888888999999999:::::;;;;;<;<<<<<<<<<<=<====>>>>>>????@@@@ABCCCCCDDEIK43555666667667777777877777777898888888888888888888899999999999999999999::::::::::::9::::;;<;;;;<<;;;:;<;;;;;;;;;;;;;;;<<<<<;<<<<<<=<<<<<<<<=<<====<=<==>>==<===?>>?=>>?=>>???>>??????>?@?@?@@@@@@@AAAAAA@BBACCCDDDDFFFFG59:;;5545566667777777777888888888888888888888899999999:9:999989999999999999999:::::::::::::::::::::::::::::::::;;;;<;:;;;:;;;;;;;;;;;;:;;;;;;;;;<<<<<<<<<<=<<<<<:<<=<<<<<<<<<<<<<<<;<<<<<<==========================<==<====>>>>>=>>>?>>?>><=>>=>=>>>>?????@???>????>>???>?@A@@>@@?A@@@A?@@@@?@@@@ABAAAAA@AAAA@AAABCBBDBBCBBBAACCCCCCCCBDBDDDDDEEFEFEFGH58::;=@CFH5777888898898999::;;;;;<<<<<=====>>>???@?@@@@AAACD589;;==59:;;<<<>5567799<555555677778788888888899999999999999:::::::::::::;;;;;;;;;<<<<<<;<<<<======>>>??@@@AABCCDDF58:<<>>577777888888888899999999999999:::::;::::9:::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<==================<========>>>>>>>>===>>=>>>>>?????>???>?>?>?>??@@@@@@@@@@@@@@@@?@@@@AA@AAAAAA?AAAABBBBBBBBBABBBBBBCCCCCBDDEEEEEFFEGGHHJLN58999<<566777789999;:::9;;;;<<<<<===?????@@@A?AABBBCDDEF58::;<<=>>>>?@ABD5778999999:::::::::;;;;;;;<<<<===>>>>?@@@AAABBD57888888999999999999999999999999:::::::::::::::::::::::;;:9::::;;;;;;;;;;;;;;;;;;:<;<<<<<<<<<<<<<<<<============================>>=>>>>>>=>=>>>>>>>>>>=>>>?????>??????@@@@@?@@@?@@@@@@A@AAAAAAAAAA@?AAAAAAABBBBBBBBBBCCCBBCCCCCDCDEEDEFHHHIHJ59:<<=I5788999:;;<<=AABD577788888888888999999999999998999999999999:::::::::;::::::9::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<;<<<<<<<<<<<<<;<<<<<<<<<<========;============================>>>>>=>=>>>>>>>>>>>=>>>>>>>>>??????>>????>?>??>???????>??@???@@@?@@@@@@?@@@@@@@@@@AAA@AAAAAAA@AAAAAAAAAAABAABBBBABBBBBBBBBCCCBCBCBCBBCCCDCDDDCDDEEEEEEEEFFFHH5566877677888898888989999999:9:9999:::9;9::;;:;::::;::;;;;;;;;;<<<<<<===<<=<<<=====<=>==========>>?>>>>>>>??A@@?@@A@BABBBEEFGG499;;=57777788888889999999999999::::::::::::::::::::99:::;;;;;;;;;;;;;;<<<<<<<;<<<<<<<<=======================>>>>>>>>>>>>>>?>???????????>??@@@@@A>@@@@@@@@@@AAAAAAAAAAABBBBCBCCCCCBCDDDFFHH5677888899999999::9::::::::;;;;;;;<<<<;<<<==========>=>>>>???????@@@@@@@@@A@AAAABBBDEEF5778899999999:::::::;;;<<<<<<===;>>>>>@AAABDDF68899999999::::9::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=======<======<======<=>===========>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????>???????=????????@??????????@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@A@@AA@A@AAABAAAAAAAAAAA@AAAAAAA@AAAAAAABBBBBBBBBBBBBBABBBCCBBBBBBCCCBCCCCACCCCCCCDDCCDCDDDDDDDEEEEEDEFFFFFFFGFFFGGGGGFGHHIHIIJJNP6888999999999999:::::::::::::::;;:;;;;;;;;;<<<<<;<<<<<<<<<<========>>>>>>>>>>=>?????????????@@@@@?@@@@@@AAAAAAA@BBBBBBCCCCCDDDFDJFFIJ667788889999999999::::::::::::::::9:::::::::::::;;<<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=====<<==<============<=======<=====>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>????????????>???????????????????????>@????????????@@@??@?@@@?@@@@@@?@@@@@@@@@@@@@@@A@@A@AAAAAAAAAA@A@AAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBCBBABBBBCCCCCCCCBCCCCCCBCCDDDCDDDDDCEEEEEDEEEEEEFFGGGGHIIIIKKM35666666666667777777777777777777888888888888888888999999999999999:::::::::;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<;<<<<<<<<<<<============>>>>>>>????@@@@@C689::::;<<<>>@AAABBBCCDEFFG6548788989::::::::;<<<========>>>>>>????@@@?AAABABBCCCFHH687999:9:::;:9::;;;;:;<<<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<<<<<==>>>>>>>?????????@@@@AA@AABBBBBACCDD646:9:9;9:<699999689:::::;;;;;:<==>>>??@@@AABBCEFF67899:::::::::::;;;;;;;;;;;<<<<<<<====>>>>>>><>>>????????@?@AA@AAABBBCDDDDFF64::8=<=>>656666877777777777777777888888888888888888888888888888888999999999999989999<99999999999999999999999;:::::::::::::::::<::::::::::9::::::::::<;;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<><<<<<<<<<<======<===============<==<===========>>>>=>>=>>>>>>>>@>????>??@??>????????A@@@@@@@@@@@@@@@?@?A@AA?AAAAAAAAAA@@AACABBBBBABCCDBCDDDDEFEIIG688<>AA67::<<<?@69<<<<<>@6899::;<<=>>@@A=6888:;<>>>??@BC6<=>689999:::::::::::::;;;;;;;;;;<<<<=======<==>>>>???????@?@?@AAAABBBCCCCBDCCDEFGH678A6:;<CH6455556665666666777766666676966678777677877878776778888778787787778:78787777777777787778888998898888989987878998888888888988888889888888889998889888898888<898:999899:9:999:99999999999999:999::9:9<9979:9999:999:99999999:9:9:99999999:999:9:::99999999:::;::::::::;::9::::::::::;:::;::;9:::::;:99::::::::;::;:::;:=:::::::::::;;=:;<;<;;:;;<;;;<;;;;;<;;;;;;;;;;;<;;;;;;;;;:;;<;;;;;<;<<;<;;;;;;;;;;;;;;<;;;;;;;;<;<;;<;;;;;;;;;;;;;;;;;;;=<<;<<<=<=<<=<<<;<<;<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<=<<<=<<<<<===<<<<<<<<=<<<<<<<<<<<<<=<<<<<<;=<<<<<<<?<<<<<<===>>===>==>=>===<===>====<======>=========>=<>===<===<;==>=>==>=========<==>@=============?>=>><>>>>>>>??>>=>>=>>?>>><>>>>>>>>>?>>>>>>>>>>=>>>>?>>>?>>>>>>?=>=>=>>?>>>>>?>>>?????@?????@@????>??????>@??????????@??????????@?>??????@@?@?@@@@@@?@@A@@@@@@@>@@@@@@@@@>@?@@A@@@@@?@@@@A@@@@@@@@BBAA@AAAAAABAA@AAAAAAAAA@AAABABBBAAAAEBBABBBBBBBBBABBBCBBBBBBABCBBABBBBCBBCCCCCCCCCCCCCDCCCCCDCCCCCCCCCEDDDDDDDDCDDCCDDDCDDDDEDDDDFEDEEDEFFEFFFFFFHHGJGHGHHJMK6889::::;;;;;;<=<==>=?@@@@AABJ6788888899999999999999999:::::::::::::::::::::::::::::::::::::::;:;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================<<<====>>>>>>>>>>>=>>>>>>>>>>>>>>>>>?>>>=>>>>>>>>>>>>=>>>>>?=???????>?????????????????>???>????????????>?????????>@@@?@@@@?@@@@@@@@@@?@@@@@@?@@@@@@@@@@@@AAA@A@AAAA@A@AAAAAAAAAAAAAAAA@AAAAAAAAAA@ABCBBBBBBBAABBBBBBABBBBBBBBBBCBBBBBCCCCCCBBCCCABCBCBBCCCCCCACDDDCDDCDDDDDEECEEEEDEFFFFEFEFFGGGGGGFHHHGHHIJKKK699::;<<<<DH699::;;;;<<<==????@@@@H66888888889:9:899999:99:999:99:9:9:99;::;;:::::::::::::::::;:;:::;::::::;;;::;;<;;;;;;;;;;;;;;<<;;<;<;;=<<<<=<<<<=<<<=<====<==<<<<<>====>=======>>>===>=>=>===<===>>?>>>>>>>>>>?>>>>>>>=>?>>??>?????@>@>??@@?@@????@@@@AAAA@@@A@@A?AAAAAAAAAA@A@A@AABBBABBBCBBBBCCCCCDDCDDDDEEEFFFGFFHHGHGI6669:<<=BCCGI79::;;;;;;<;<<<<==>>>>>????@@@@@AAAAABBBBCCCBCDDDEEFFI467888999:;<<=>??799;;;;:<<=<<=========>>>>?????@AABBCDDCEFEFGI779999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;<<<<<<<<<<==<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<==========================================>>>>>>>>>==>>>>>>>>>>=>>>>>>>>>>>>>>??????????????????????????????=??????????????@@@@@@@?@@@@@?@@@@@@@@@@@@@@@@@@@@?@@@@@AAAAA@@AAA@@AAAA@AAAAAAAAAAAAAABBBBABABBBBBBABBBBBBAABBBBCBCBACBCECBCCCCCDCCCCCCCCCCCCCCCDDDDDCDDDCDDDCDDDDDDDDEDEEEEEEEEDFFFEEFFFFGGFGGGGGGGHHHGHHIIHJIKJKM244444555555555555666666666666666777777777777777777888888888888888888888889999999999999::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;<<<<<<<<<=====>>>>>>???C7:;;;=>?AAABBFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>?@@@AA@AABBCC7:::;;<<<<<<=======>>>??@@@?AAABABCHK7999::::;;;;;;;;;;<<<=<<<;<<<<<<<<<<<=============>>>>>>>>>>?????????????????????@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDCDEEEEEFFFFGGHH4666778888888888888999999999999:::::::::::;;;;<<<<<<<<<<<==>>>>?@@@@AAE7;;;===>@?@A769999:::;;;;;;;;<<<<<<<<<<<=========>>>>>>??????????@@@ABBCCCDEEGJ79::::;;;;;;:;;;;;<<<<<<<<<<<=<<<<<<<<<<<<<<======================<======>>>>>>>>>>>>>>>>>>>??????????????????????????????=??@@@@@@@?@@??@@@@@@@?@@@AA@AAAAAAAAAABABBBBBBBBBBBBBBBABBCBCCCCCCCCCCCCCCCCCCCCCCBDCDDDDBDCEEEEEEFEFFFFFFGGFGGHHHGIIIHIJJLKJ7:;;;<===>>???????@@BBBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@AAAAAAAAABBBBBABCCCCCCCCCDDDDDEEDEEFFFGGJ4567778888899999999999::::::::;;;<<<<<<<<======>>>?@@7<<===>>>?@@@@@@ABCDE7:=?C74456555576676667677677778878777777887777878888898888988988988899::99999:99:::::::9::9:::::;::::::::;;::::;;:;;::::;;;;;;<;;;<;;<;;<<;;=;=<===<=<<=<<<=<<=<<<<===<<==<=>==>===>==>>=?>?>>>>>>?=????????@@@@@?@A@@?AAABBBCEFF7455:555555556666776676667;67777777777677778888898888888888=89889=88899899999:99999:999:::::;:::8::::?::;@;;<;;:;;;;;;;;=;;<<<<<<<<<=<<==<===========>?B>>>>?>>>>>??????@@AAAAABCBCCDDEE799:::::::;;;;;;;;;;;;<<<<<<<<===========>>>>>>>>>>>>>>?????????????@@?@@@@@@@@A@@@@@AAAAAAABBBABBBBCCCCCDDDDDDDEEEGHHHHJHJJJ78;<<D79;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<>=================================================================<=====>>>>>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????>?????????>>??????????????????????>?????>????>????????@@@@@@@@@@@@@@@@@@@@@@@@@@@??@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@?@@@@?@@@@@@@@@@@@A@AA@AAAAAAAAAAAAAAAAAAAAAAA@AAAAA@AAAAAAAAAAA@AAAA@AAAAAA@AAAAAAABBBBBBBBBBBBBBBBBABBABBBABBBBBBBBABBBB@BBBBBBBBBAABBBABCCCCCBCCBCBCBCBCCCCCCCCCCCCCCCCCBCCCCCCCCCCCCCCCCCCDEBDDDDDDDEDDDDDDCCCDDDCDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEDEDECEEEEEEEDECEEDDEEEEFFFFFFFEEFFFFFFFFEFGFGGGGFGEGGGGGGGGGFHHHHHIHIIIIIJIIJJJJKKKKLLLLML5667777788888888888999999999999999999999999:::::::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================>=>>>>>>>>>>>>>>>>>>????????????????@@@@@@@@@@@AAAAAAAAAAABBBBBBCDDFF87:;<?CE4899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??>>?>????@@@@@@@@@@@A@@AAAAAAAAAA@AABBBBBBBBBCCCCCCDDDEEEDEF345666667777777788999999999::::;;;;;;;;;;<<<<<====>@83555555566666666666667676677777778877778777878989889888889999:9999:9999:99999::::::;:::::;::::;:<;;;;<;;;<;;;<<;;;;;<<<<<<;<<=>==<===>>?>?>>>@>@@@@@@@ABC8@A8:::::;;<<<<<<<<===>===>>>?@@ABABBBBBBBBCBCEHHL8;;;<;<<<<<<===========>>>????>????@@@@@@@@@@@@@A@AAAAAAAABBBBCBCBCCCCDDDDECDDEEEEEEFFFEEGHHHHGHHIJKKKKMW88<<==>>>?@@B8<?C98>?@EG9;<<<<<<<======<=>>>>>>>>>>>>>????????????@@@@?@@AAAAAAAABBBBBBBBBBABBBBCCBCCCCCCDDEECEFFFEFGHHGIM9<>>???@AAABBBBBCCCBCCCEFGH479<==>9<?@AC9==>>@BACCDDDF9;;;<<<<===========>>>>>>>?????????@@???????@@@@@?@@@@@@@@@@@BBAAAAAAAAAAABBBBBBBBBBBCCCCCCCBCDDDDDEEEEEFFFGFGGHIIKJ6889999:::::::::;;;;<<<<<<<=======>??????@@@@BBCDEG9<<==>>>>>??@@AABBBCBCBCCDDDDEEEEEEFJK47999<==>>?@@9EK399;:::;;<<<<<=<==<=<=====>=?======>>>>>>>?>??>?>>@?????????@@@?@@@@@@@A@@@@AAAABAAAAA@AAAABBBBABABBABCCBCBCDDDDDDDDDDFFEDEDEEGHIIKKN35566777777788888899999999::::::;;;;<<<<<=====>>??I9;A9=>>>@@@AAABBCBDEGK:<<=======>>>>=>>>>>>>>>>>>>???????>?????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCBCCCCCCCCCBCCCDDCDDDDCDDDDCDEEEEEEEDDEEEEDEFEDFGFFFFFFFFFGGGGGGGHHHJJJJKJKKLKMN356667777888888888888999999999::::::;;;;;;;<<<<<====>>>?ACDD:;<<<<<===>>?>>>?????@@?AABBBBCCCCBCCDDDEFEEFGGI:;>?BFG:<==>>>>>>>>??@???????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDDDDEEEFFFFFGGGHHIK:>?@BDEIHK:KM:@ABBCDEEF:<====>>?>>?@@AAAAABCCDCDEDGGG;====>>>>??>????????????????????@@@@@@@@@@@@A@@@@@@@@@@@@@?@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBABBBBBBBBABBBBBCCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDDBDDDDDDDDDDDDDDDDCDDDDDDDDDDCDDEEEEDEEEEEDEEEEEEEEEDEEFFFFEFFFFFFFFDEFEFFFFFFGFFGGGHFGGGGGGGGGGFGHHHHHHHHHHIHGHIIHHHIJJIJIKKLNQ8:;<<<<<=============>>>>>>>>>>>>>>>?????????????@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCCCCCCCCCDDDDEEEEF;<=====9====>>>>>>???????????????????@????@@@@@?@@@@@@@A@@@@@@@@@@@@@@@@AAAA@AAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBB@BBBBBBBBBBCBBBBCACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDCDDDDDDDDDDCDDDDEEEEEEEEEEEEEEEDEEEDDEEEEEEEEEEEEEEEFFFFEFFFFFFFFEFFFGGGGGGGEFGHFGGGGGGGGFGGGHHGGHHHHHHHHHHHHHHIHIIHIIHJJKKKLLLLMNN57788899999:::::::::::::;;;;;;;;;<<<<<<<<<============>>>>>>>>????????@@@@AAAABBBBBBFF;?@CDDEHH@;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILNQ;7>????@@@AABBCCDEM;?@;>>?ACDG<;??@@@AAH<?AF<;?@@@@@?AAAAABBBCCDDDDDDDEEEEEFFGGGIJKL<@AC=8ABBBCCEGGHIJ<=D=>>>?==BBCFEEEFIHI=8AAABBBBBBBBCCDDEFFFFGGGGL>@@AABCFGGHHIKT>ABCEG6??@ABCCCDDDEDDDDDADEEEEEEFFFGGGGGHHHHHHIHIILLS8:;<====>>??AA@BCCDEFFFPQ`5;;@FL7AEFIJJ?@:A9<@EK=45B@2444568CA?=;E=B<:A8877;A<9;<E79<?<79<=@HFKD<EQ>?BFGIKMA@::=@?8>F=??ACC<BB=<>".charCodeAt(e - 13312) - 48;
  return a > 0 ? a : null;
}
function di(t) {
  let e = t.replace(/\[[^\]|]*\|[^\]]*\]/g, a => a.slice(1, a.indexOf("|")));
  for (let a of e) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) return {
    char: a,
    strokes: g8(a)
  };
  return {
    char: "",
    strokes: null
  };
}
var Sy = [{
    id: "guzheng",
    label: "古箏清音",
    desc: "《江樓晚照》· 程式合成古箏，五聲音階"
  }, {
    id: "bowl",
    label: "頌缽靜心",
    desc: "程式合成頌缽泛音，慢敲靜心"
  }],
  wy = 1.12,
  Ey = "shiciku-music-volume",
  By = "shiciku-music-track",
  Lo = 45,
  hf = 47,
  fi = 50,
  Ty = 54,
  Gr = 57,
  gf = 59,
  Ye = 62,
  Ka = 64,
  Nn = 66,
  ha = 69,
  Tn = 71,
  kn = 74,
  qo = 76,
  yf = 78,
  v8 = [[[ha, 2], [Tn, 1], [kn, 2], [Tn, 1], [ha, 1.5], [Nn, 0.5], [Ka, 2], [Ye, 3], [0, 1]], [[Ka, 1], [Nn, 1], [ha, 2], [Tn, 1], [ha, 1], [Nn, 2], [Ka, 1], [Ye, 1], [gf, 3], [0, 1]], [[kn, 2], [qo, 1], [yf, 2], [qo, 1], [kn, 1], [Tn, 2], [ha, 1], [Tn, 1], [kn, 3], [0, 1]], [[Tn, 1], [ha, 1], [Nn, 2], [Ka, 1], [Nn, 1], [Ka, 1], [Ye, 1], [gf, 2], [Gr, 3], [0, 1]], [[ha, 1], [kn, 2], [qo, 1], [kn, 1], [Tn, 1], [ha, 2], [Nn, 1], [Ka, 1], [Ye, 2], [0, 2]], [[Ka, 1], [Nn, 1], [Ka, 1], [Ye, 1], [gf, 2], [Ye, 4], [0, 4]]],
  y8 = [[[0, fi, 0.3], [7, Lo, 0.24]], [[0, hf, 0.28], [6, Ty, 0.22]], [[0, fi, 0.3], [8, Lo, 0.24]], [[0, hf, 0.28], [7, Lo, 0.22]], [[0, fi, 0.28], [6, hf, 0.22]], [[0, Lo, 0.24], [6, fi, 0.32]]],
  b8 = new Set([2, 4]),
  vf = [Ye, Ka, Nn, ha, Tn, kn, qo, yf],
  A8 = new Set([`0-${ha}`, `0-${kn}`, `2-${yf}`, `5-${Ye}`]);
function x8() {
  let t = [],
    e = 0;
  return v8.forEach((a, n) => {
    if (b8.has(n)) vf.forEach((l, r) => {
      t.push({
        beat: e - 1 + r / vf.length * 0.92,
        midi: l,
        velocity: 0.1 + r / vf.length * 0.16,
        beats: 0.2,
        kind: "gliss"
      });
    });
    let i = e;
    a.forEach(([l, r], s) => {
      if (l > 0) {
        let c = s === a.length - 2;
        t.push({
          beat: i,
          midi: l,
          beats: r,
          kind: "melody",
          velocity: 0.46 + (r >= 2 ? 0.1 : 0) - (c ? 0.08 : 0) + Math.sin((n * 7 + s) * 1.7) * 0.03,
          slide: A8.has(`${n}-${l}`) && r >= 2
        });
      }
      i += r;
    });
    for (let [l, r, s] of y8[n] ?? []) t.push({
      beat: e + l,
      midi: r,
      velocity: s,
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
    events: C8,
    loopBeats: S8
  } = x8(),
  w8 = 72,
  E8 = [{
    timeSec: 0,
    midi: fi,
    velocity: 0.9,
    kind: "strike"
  }, {
    timeSec: 4,
    midi: Ye,
    velocity: 0.5,
    kind: "rub",
    durationSec: 13
  }, {
    timeSec: 11,
    midi: Gr,
    velocity: 0.55,
    kind: "strike"
  }, {
    timeSec: 20,
    midi: Ye,
    velocity: 0.4,
    kind: "strike"
  }, {
    timeSec: 28,
    midi: Gr,
    velocity: 0.48,
    kind: "strike"
  }, {
    timeSec: 37,
    midi: fi,
    velocity: 0.85,
    kind: "strike"
  }, {
    timeSec: 41,
    midi: Gr,
    velocity: 0.45,
    kind: "rub",
    durationSec: 12
  }, {
    timeSec: 48,
    midi: Ty,
    velocity: 0.42,
    kind: "strike"
  }, {
    timeSec: 56,
    midi: Gr,
    velocity: 0.52,
    kind: "strike"
  }, {
    timeSec: 64,
    midi: Ye,
    velocity: 0.36,
    kind: "strike"
  }];
function bf(t) {
  return 440 * Math.pow(2, (t - 69) / 12);
}
function B8(t, e, a) {
  let n = e.get(a);
  if (n) return n;
  let i = bf(a),
    l = t.sampleRate,
    r = a < 55 ? 5 : 3.4,
    s = r + 0.6,
    c = Math.floor(l * s),
    d = t.createBuffer(1, c, l),
    f = d.getChannelData(0),
    h = Math.max(2, Math.round(l / i)),
    m = a * 2654435761 >>> 0,
    g = () => (m = m * 1664525 + 1013904223 >>> 0, m / 4294967296),
    A = 0;
  for (let u = 0; u < h; u++) A = A * 0.55 + (g() * 2 - 1) * 0.45, f[u] = A;
  let b = Math.min(0.999, Math.exp(-6.91 / (i * r)));
  for (let u = h; u < c; u++) {
    let p = f[u - h] ?? 0,
      y = f[u - h - 1] ?? p;
    f[u] = b * 0.5 * (p + y);
  }
  let C = 0;
  for (let u = 0; u < c; u++) C = Math.max(C, Math.abs(f[u] ?? 0));
  if (C > 0) {
    let u = 0.9 / C;
    for (let p = 0; p < c; p++) f[p] = (f[p] ?? 0) * u;
  }
  return e.set(a, d), d;
}
function D8(t) {
  let e = t.sampleRate,
    a = Math.floor(e * 2.8),
    n = t.createBuffer(2, a, e);
  for (let i = 0; i < 2; i++) {
    let l = n.getChannelData(i),
      r = 0;
    for (let s = 0; s < a; s++) {
      let c = s / e;
      r = r * 0.72 + (Math.random() * 2 - 1) * 0.28, l[s] = r * Math.exp(-2.6 * c);
    }
  }
  return n;
}
function N8(t, e, a, n) {
  let {
      ctx: i
    } = t,
    l = i.createBufferSource();
  if (l.buffer = B8(i, t.cache, a.midi), a.slide) l.playbackRate.setValueAtTime(0.94, n), l.playbackRate.exponentialRampToValueAtTime(1, n + 0.22);else if (a.kind === "melody" && a.beats >= 2) {
    let d = l.playbackRate;
    d.setValueAtTime(1, n), d.linearRampToValueAtTime(1.0025, n + 0.7), d.linearRampToValueAtTime(0.9985, n + 1.3), d.linearRampToValueAtTime(1, n + 1.9);
  }
  let r = i.createGain();
  r.gain.value = a.velocity;
  let s = i.createBiquadFilter();
  s.type = "lowpass", s.frequency.value = a.kind === "bass" ? 2200 : 4200;
  let c = i.createStereoPanner();
  c.pan.value = a.kind === "melody" ? Math.sin(a.beat * 2.3) * 0.14 : 0, l.connect(r).connect(s).connect(c).connect(e), l.onended = () => {
    l.disconnect(), r.disconnect(), s.disconnect(), c.disconnect();
  }, l.start(n);
}
var T8 = [{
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
  k8 = [{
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
function M8(t) {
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
    r = bf(a),
    s = a <= fi ? 1.25 : a >= Ye ? 0.75 : 1,
    c = l.createGain();
  c.gain.value = n * 0.55, c.connect(e);
  let d = 0;
  for (let g of T8) {
    let A = g.decaySec * s;
    d = Math.max(d, A);
    let b = g.ratio === 1 ? 0.025 : 0.006;
    for (let C of [-1, 1]) {
      let u = l.createOscillator();
      u.type = "sine", u.frequency.value = r * g.ratio + C * g.splitHz / 2;
      let p = l.createGain(),
        y = g.gain / 2;
      p.gain.setValueAtTime(0, i), p.gain.linearRampToValueAtTime(y, i + b), p.gain.exponentialRampToValueAtTime(0.0001, i + A), u.connect(p).connect(c), u.onended = () => {
        u.disconnect(), p.disconnect();
      }, u.start(i), u.stop(i + A + 0.1);
    }
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (i - l.currentTime + d + 0.5) * 1000));
  let f = l.createBufferSource();
  f.buffer = M8(t);
  let h = l.createBiquadFilter();
  h.type = "bandpass", h.frequency.value = Math.min(r * 3, 1800), h.Q.value = 0.8;
  let m = l.createGain();
  m.gain.setValueAtTime(0, i), m.gain.linearRampToValueAtTime(n * 0.08, i + 0.004), m.gain.exponentialRampToValueAtTime(0.0001, i + 0.09), f.connect(h).connect(m).connect(e), f.onended = () => {
    f.disconnect(), h.disconnect(), m.disconnect();
  }, f.start(i), f.stop(i + 0.15);
}
function _8(t, e, a, n, i, l) {
  let {
      ctx: r
    } = t,
    s = bf(a),
    c = r.createGain();
  c.gain.value = n * 0.16, c.connect(e);
  for (let d of k8) for (let f of [-1, 1]) {
    let h = r.createOscillator();
    h.type = "sine", h.frequency.value = s * d.ratio + f * d.splitHz / 2;
    let m = r.createGain(),
      g = d.gain / 2;
    m.gain.setValueAtTime(0, l), m.gain.setTargetAtTime(g, l, i * 0.16), m.gain.setTargetAtTime(0, l + i * 0.55, i * 0.14), h.connect(m).connect(c), h.onended = () => {
      h.disconnect(), m.disconnect();
    }, h.start(l), h.stop(l + i + 2);
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (l - r.currentTime + i + 2.5) * 1000));
}
var ky = {
  guzheng: {
    loopSec: S8 * wy,
    wet: 0.42,
    events: C8.map(t => ({
      timeSec: t.beat * wy,
      play: (e, a, n) => N8(e, a, t, n)
    }))
  },
  bowl: {
    loopSec: w8,
    wet: 0.22,
    events: [...E8].sort((t, e) => t.timeSec - e.timeSec).map(t => ({
      timeSec: t.timeSec,
      play: (e, a, n) => t.kind === "strike" ? O8(e, a, t.midi, t.velocity, n) : _8(e, a, t.midi, t.velocity, t.durationSec ?? 12, n)
    }))
  }
};
function Dy(t) {
  let e = t.session;
  if (!e) return;
  let a = ky[t.track],
    n = t.ctx.currentTime + 1.6;
  for (;;) {
    let i = a.events[t.nextIndex];
    if (!i) break;
    let l = t.loopStart + i.timeSec;
    if (l > n) break;
    if (i.play(t, e.gain, Math.max(l, t.ctx.currentTime)), t.nextIndex += 1, t.nextIndex >= a.events.length) t.nextIndex = 0, t.loopStart += a.loopSec;
  }
}
function Ny(t, e, a) {
  let n = t.ctx.currentTime;
  e.gain.gain.cancelScheduledValues(n), e.gain.gain.setValueAtTime(e.gain.gain.value, n), e.gain.gain.linearRampToValueAtTime(0, n + a), window.setTimeout(() => {
    e.gain.disconnect(), e.wet.disconnect();
  }, a * 1000 + 300);
}
function My() {
  let [t, e] = O(!1),
    [a, n] = O(() => localStorage.getItem(By) === "bowl" ? "bowl" : "guzheng"),
    [i, l] = O(() => {
      let u = Number(localStorage.getItem(Ey));
      return u > 0 && u <= 1 ? u : 0.65;
    }),
    r = _t(null),
    s = _t(i);
  s.current = i;
  let c = _t(a);
  c.current = a;
  let d = _t(t);
  d.current = t;
  let f = u => Math.pow(u, 1.6) * 0.85,
    h = Sy.find(u => u.id === a) ?? {
      id: "guzheng",
      label: "古箏清音",
      desc: "《江樓晚照》· 程式合成古箏，五聲音階"
    },
    m = () => {
      let u = r.current;
      if (u) return u;
      let p = new AudioContext(),
        y = p.createDynamicsCompressor();
      y.threshold.value = -18, y.ratio.value = 4, y.connect(p.destination);
      let x = p.createGain();
      x.gain.value = 0, x.connect(y);
      let E = p.createConvolver();
      E.buffer = D8(p);
      let w = p.createGain();
      w.gain.value = 0.55, E.connect(w).connect(x);
      let S = p.createGain();
      S.gain.value = 1, S.connect(E);
      let M = {
        ctx: p,
        master: x,
        reverbSend: S,
        cache: new Map(),
        noiseBuffer: null,
        timer: null,
        nextIndex: 0,
        loopStart: 0,
        suspendTimer: null,
        session: null,
        track: c.current
      };
      return r.current = M, M;
    },
    g = (u, p, y) => {
      let x = u.ctx.currentTime;
      if (u.session) Ny(u, u.session, 1.1);
      let E = u.ctx.createGain();
      E.gain.setValueAtTime(0, x), E.gain.linearRampToValueAtTime(1, x + y);
      let w = u.ctx.createGain();
      if (w.gain.value = ky[p].wet, E.connect(u.master), E.connect(w).connect(u.reverbSend), u.session = {
        gain: E,
        wet: w
      }, u.track = p, u.nextIndex = 0, u.loopStart = x + 0.12, Dy(u), u.timer !== null) window.clearInterval(u.timer);
      u.timer = window.setInterval(() => Dy(u), 300);
    },
    A = async () => {
      let u = m();
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer), u.suspendTimer = null;
      await u.ctx.resume();
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(f(s.current), p + 0.6), g(u, c.current, 0.8), e(!0);
    },
    b = () => {
      let u = r.current;
      if (e(!1), !u) return;
      if (u.timer !== null) window.clearInterval(u.timer), u.timer = null;
      if (u.session) Ny(u, u.session, 0.45), u.session = null;
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(0, p + 0.45), u.suspendTimer = window.setTimeout(() => {
        u.ctx.suspend(), u.suspendTimer = null;
      }, 600);
    },
    C = u => {
      if (u === c.current) return;
      n(u), localStorage.setItem(By, u);
      let p = r.current;
      if (p && d.current) g(p, u, 1.2);
    };
  return J(() => {
    localStorage.setItem(Ey, String(i));
    let u = r.current;
    if (u && t) u.master.gain.setTargetAtTime(f(i), u.ctx.currentTime, 0.08);
  }, [i]), J(() => () => {
    let u = r.current;
    if (u) {
      if (u.timer !== null) window.clearInterval(u.timer);
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer);
      u.ctx.close(), r.current = null;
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
      children: t ? v(Ht, {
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
      }) : v(Ht, {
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
      children: Sy.map(u => {
        let p = u.id === a;
        return o("button", {
          type: "button",
          onClick: () => C(u.id),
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
  return `${dt(t).trim()}-${e.trim()}`;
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
var Qo = "./assets/ink-landscape-sby3zh40.webp";
var jo = typeof window < "u" ? window.__POETRY_STATIC__ ?? null : null,
  ft = jo !== null,
  Cf = jo ? jo.heroVersion ? `hero.webp?v=${jo.heroVersion}` : null : Qo,
  Sf = "https://docs.google.com/forms/d/e/1FAIpQLSd7xFCr7hC7LLSln9PnaQ5JlpZe7y6Owh1NqUmS0_ijXbB9Kg/viewform?usp=publish-editor",
  xf = null;
function wf(t) {
  if (!ft) return;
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
var R8 = "詩詞酷收錄先秦至現代的詩詞，含唐詩三百首與宋詞三百首全集：依詩詞名、作者、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩詞原文與白話譯文並排對照，生僻字附注音，並附作者背景說明。";
function Ef(t) {
  if (!ft) return;
  document.title = t.title;
  let e = t.description ?? R8,
    a = window.location.origin + window.location.pathname + (t.canonicalPath ?? ""),
    n = (i, l, r) => {
      let s = document.head.querySelector(i);
      if (!s) s = l(), document.head.appendChild(s);
      r(s);
    };
  n('meta[name="description"]', () => {
    let i = document.createElement("meta");
    return __tunnel.setAttr(i, "name", "description"), i;
  }, i => __tunnel.setAttr(i, "content", e)), n('link[rel="canonical"]', () => {
    let i = document.createElement("link");
    return __tunnel.setAttr(i, "rel", "canonical"), i;
  }, i => __tunnel.setAttr(i, "href", a));
  for (let [i, l] of [["og:title", t.title], ["og:description", e], ["og:url", a]]) n(`meta[property="${i}"]`, () => {
    let r = document.createElement("meta");
    return __tunnel.setAttr(r, "property", i), r;
  }, r => __tunnel.setAttr(r, "content", l));
}
var zr = null;
function _y(t) {
  return new Promise((e, a) => {
    let n = document.createElement("script");
    __tunnel.setUrlProp(n, "src", t), n.onload = () => e(), n.onerror = () => a(Error(t)), document.head.appendChild(n);
  });
}
function Ya() {
  if (!zr) zr = (async () => {
    if (!window.__POETRY_MANIFEST__) try {
      await _y("data-manifest.js");
    } catch {}
    let t = window.__POETRY_MANIFEST__;
    if (!t || !Array.isArray(t.files)) throw Error("找不到資料清單（data-manifest.js），請確認所有檔案都已上傳到網站根目錄，再重新整理。");
    let e = [];
    if (await Promise.all(t.files.map(async l => {
      try {
        await _y(`${l.name}?v=${l.v}`);
      } catch {
        e.push(l.name);
      }
    })), e.length > 0) throw Error(`有資料檔載入失敗：${e.join("、")}，請確認這些檔案已上傳到網站根目錄，再重新整理。`);
    let a = [],
      n = new Map();
    for (let l of window.__POETRY_CHUNKS__ ?? []) {
      if (typeof l !== "object" || l === null) continue;
      let r = l;
      if (Array.isArray(r.poems)) a.push(...r.poems);
      if (Array.isArray(r.poets)) for (let s of r.poets) n.set(s.name, s);
    }
    for (let l of a) l.genre = vy(l.genre, l.original);
    a.sort((l, r) => l.updatedAt < r.updatedAt ? 1 : l.updatedAt > r.updatedAt ? -1 : r.id - l.id);
    let i = new Map();
    for (let l of a) i.set(l.poet, (i.get(l.poet) ?? 0) + 1);
    return {
      poems: a,
      poemById: new Map(a.map(l => [l.id, l])),
      poets: n,
      counts: i
    };
  })(), zr.catch(() => {
    zr = null;
  });
  return zr;
}
function ml(t) {
  let e = dt(t.original).split(`
`).map(a => a.trim()).find(a => a.length > 0);
  return {
    id: t.id,
    title: dt(t.title),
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
var he = {
  async siteCounts() {
    if (!ft) return L.getSiteCounts({});
    let t = await Ya();
    return {
      poems: t.poems.length,
      poets: t.counts.size
    };
  },
  async listPoems(t) {
    if (!ft) return L.listPoems(t);
    let e = await Ya(),
      a = t.keyword ?? "",
      n = t.genre ?? "",
      l = e.poems.filter(r => {
        if (t.status === "draft") return !1;
        if (t.translationSource && t.translationSource !== "all" && r.translationSource !== t.translationSource) return !1;
        if (n && r.genre.trim() !== n.trim()) return !1;
        if (t.dynasty && r.dynasty !== t.dynasty) return !1;
        if (t.gender && r.gender !== t.gender) return !1;
        if (a) {
          let s = [r.title, r.poet, yy(r.genre), r.dynasty, r.original, r.translation, r.note, e.poets.get(r.poet)?.note ?? ""].join(`
`);
          if (!a.split(/\s+/).filter(Boolean).every(d => Cy(s, d))) return !1;
        }
        return !0;
      }).map(r => ml(r));
    if (t.sort === "stroke") l.sort((r, s) => Dn(r.titleStrokes, r.title, s.titleStrokes, s.title));else if (t.sort === "poetStroke") l.sort((r, s) => {
      let c = Dn(r.poetStrokes, r.poet, s.poetStrokes, s.poet);
      return c !== 0 ? c : Dn(r.titleStrokes, r.title, s.titleStrokes, s.title);
    });
    return {
      poems: l.slice(0, t.limit ?? 100),
      total: l.length,
      isAdmin: !1
    };
  },
  async listPoets(t) {
    if (!ft) return L.listPoets(t);
    let e = await Ya(),
      n = [...new Set([...e.counts.keys(), ...e.poets.keys()])].map(i => Bf(e, i));
    return n.sort((i, l) => {
      let r = ff(i.dynasty) - ff(l.dynasty);
      return r !== 0 ? r : Dn(i.strokes, i.name, l.strokes, l.name);
    }), {
      poets: n,
      isAdmin: !1
    };
  },
  async getPoet(t) {
    if (!ft) return L.getPoet(t);
    let e = await Ya(),
      a = e.poems.filter(i => i.poet === t.name);
    if (!e.poets.has(t.name) && a.length === 0) throw Error("找不到這位詩人");
    let n = a.map(i => ml(i));
    return n.sort((i, l) => Dn(i.titleStrokes, i.title, l.titleStrokes, l.title)), {
      poet: Bf(e, t.name),
      poems: n,
      isAdmin: !1
    };
  },
  async browseStrokes(t) {
    if (!ft) return L.browseStrokes(t);
    let e = await Ya(),
      a = new Map();
    for (let i of e.poems) {
      let l = ml(i),
        r = a.get(l.titleStrokes) ?? [];
      r.push(l), a.set(l.titleStrokes, r);
    }
    return {
      groups: [...a.entries()].map(([i, l]) => ({
        strokes: i,
        poems: l.sort((r, s) => Dn(r.titleStrokes, r.title, s.titleStrokes, s.title))
      })).sort((i, l) => (i.strokes ?? 999) - (l.strokes ?? 999)),
      isAdmin: !1
    };
  },
  async listGenres(t) {
    if (!ft) return L.listGenres(t);
    let e = await Ya(),
      a = new Map();
    for (let i of e.poems) {
      let l = i.genre.trim() || "未分類",
        r = a.get(l) ?? [];
      r.push(ml(i)), a.set(l, r);
    }
    return {
      genres: [...a.entries()].map(([i, l]) => ({
        genre: i,
        poems: l.sort((r, s) => Dn(r.titleStrokes, r.title, s.titleStrokes, s.title))
      })).sort((i, l) => {
        let r = mf(i.genre) - mf(l.genre);
        return r !== 0 ? r : i.genre.localeCompare(l.genre, "zh-Hant");
      }),
      isAdmin: !1
    };
  },
  async getFavorites(t) {
    if (!ft) return L.getFavorites(t);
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
      let r = Number(t.trim());
      return Number.isInteger(r) && r > 0 ? {
        id: r,
        title: "",
        poet: ""
      } : null;
    }
    if (ft) {
      let r = await Ya(),
        s = r.poems.find(f => dt(f.title).trim() === e.title && f.poet.trim() === e.poet);
      if (s) return {
        id: s.id,
        title: dt(s.title),
        poet: s.poet
      };
      let c = r.poems.filter(f => dt(f.title).trim() === e.title),
        d = c.length === 1 ? c[0] : void 0;
      return d ? {
        id: d.id,
        title: dt(d.title),
        poet: d.poet
      } : null;
    }
    let a = await L.listPoems({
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
      n = a.poems.find(r => r.title.trim() === e.title && r.poet.trim() === e.poet);
    if (n) return {
      id: n.id,
      title: n.title,
      poet: n.poet
    };
    let i = a.poems.filter(r => r.title.trim() === e.title),
      l = i.length === 1 ? i[0] : void 0;
    return l ? {
      id: l.id,
      title: l.title,
      poet: l.poet
    } : null;
  },
  async getPoem(t) {
    if (!ft) return L.getPoem(t);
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
var Ry = {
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
  Gy = Object.keys(Ry);
function G8() {
  return `<script>window.__tunnel=window.__tunnel||{${Object.entries(Ry).map(([e, a]) => `${e}:${a}`).join(",")}};
window.__POETRY_LOAD_ERROR__="";
window.addEventListener("error",function(e){if(e&&e.message)window.__POETRY_LOAD_ERROR__=String(e.message);});
setTimeout(function(){var el=document.getElementById("poetry-loading");if(el){el.textContent="網站程式載入失敗，請重新整理頁面；若仍失敗，請把這個訊息告訴站長"+(window.__POETRY_LOAD_ERROR__?"（"+window.__POETRY_LOAD_ERROR__+"）":"")+"。";}},12000);
<\/script>`;
}
function Fr(t) {
  let e = typeof t === "string" ? new TextEncoder().encode(t) : t,
    a = 2166136261;
  for (let n of e) a ^= n, a = Math.imul(a, 16777619);
  return (a >>> 0).toString(16).padStart(8, "0");
}
var Df = 200,
  z8 = {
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
  let e = ta.indexOf(t);
  return e === -1 ? ta.length : e;
}
var pl = "https://allenyaogithub.github.io";
function Mn(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function F8(t) {
  return Mn(t).replace(/'/g, "&apos;");
}
function U8(t) {
  return dt(t).split(`
`).map(e => e.trim()).find(e => e.length > 0) ?? "";
}
var L8 = [["關雎", "佚名"], ["蒹葭", "佚名"], ["木蘭詩", "佚名（北朝民歌）"], ["敕勒歌", "佚名（北朝民歌）"], ["春曉", "孟浩然"], ["登鸛雀樓", "王之渙"], ["靜夜思", "李白"], ["望廬山瀑布", "李白"], ["早發白帝城", "李白"], ["送元二使安西", "王維"], ["九月九日憶山東兄弟", "王維"], ["楓橋夜泊", "張繼"], ["江雪", "柳宗元"], ["春望", "杜甫"], ["登高", "杜甫"], ["題西林壁", "蘇軾"], ["飲湖上初晴後雨", "蘇軾"], ["示兒", "陸游"], ["石灰吟", "于謙"], ["竹石", "鄭燮"], ["己亥雜詩", "龔自珍"], ["你是人間的四月天", "林徽因"], ["再別康橋", "徐志摩"]];
function q8(t, e = 30) {
  let a = [],
    n = new Set();
  for (let [s, c] of L8) {
    let d = t.poems.find(f => dt(f.title).trim() === s && f.poet === c) ?? t.poems.find(f => dt(f.title).trim() === s);
    if (d && !n.has(d.id)) a.push(d), n.add(d.id);
  }
  let i = new Map();
  for (let s of [...t.poems].sort((c, d) => c.id - d.id)) {
    let c = s.dynasty || "未分類",
      d = i.get(c) ?? [];
    d.push(s), i.set(c, d);
  }
  let l = [...i.keys()].sort((s, c) => hl(s) - hl(c)),
    r = !0;
  while (a.length < e && r) {
    r = !1;
    for (let s of l) {
      if (a.length >= e) break;
      let c = (i.get(s) ?? []).find(d => !n.has(d.id));
      if (c) a.push(c), n.add(c.id), r = !0;
    }
  }
  return a.slice(0, e);
}
function Q8(t) {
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
function Hy(t, e) {
  let a = JSON.stringify(e).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `/* 詩詞酷資料檔：${t} */
window.__POETRY_CHUNKS__=window.__POETRY_CHUNKS__||[];window.__POETRY_CHUNKS__.push(${a});
`;
}
function zy(t, e) {
  let a = [],
    n = (d, f, h, m) => a.push({
      name: d,
      content: f,
      label: h,
      hash: Fr(f),
      group: m
    });
  n("index.html", Y8(t, e), "網站入口（預寫介紹與代表詩詞，載入程式與資料）", "program"), n("sitemap.xml", j8(t), `網站地圖（首頁＋${t.poems.length} 首詩的專屬連結，供 Google 收錄）`, "seo"), n("robots.txt", `User-agent: *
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
  n("data-poets.js", Hy(`詩人資料（${l.length} 位）`, {
    poets: l
  }), `詩人資料（${l.length} 位）`, "poets");
  let r = new Map();
  for (let d of t.poems) {
    let f = d.dynasty || "未分類",
      h = r.get(f) ?? [];
    h.push(d), r.set(f, h);
  }
  let s = [...r.keys()].sort((d, f) => hl(d) - hl(f));
  for (let d of s) {
    let f = [...(r.get(d) ?? [])].sort((g, A) => g.id - A.id),
      h = z8[d] ?? "other",
      m = Math.ceil(f.length / Df);
    for (let g = 0; g < m; g++) {
      let A = f.slice(g * Df, (g + 1) * Df),
        b = m > 1 ? `${d}詩詞 第 ${g + 1}/${m} 檔（${A.length} 首）` : `${d}詩詞（${A.length} 首）`;
      n(`data-${h}-${g + 1}.js`, Hy(b, {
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
      let r = new Date(l);
      return Number.isNaN(r.getTime()) ? "" : r.toISOString().slice(0, 10);
    },
    a = t.poems.reduce((l, r) => r.updatedAt > l ? r.updatedAt : l, ""),
    n = new Set(),
    i = [];
  for (let l of [...t.poems].sort((r, s) => r.id - s.id)) {
    let r = Af(l.title, l.poet);
    if (n.has(r)) continue;
    n.add(r);
    let s = e(l.updatedAt);
    i.push(`  <url><loc>${F8(`${pl}/${fl(l.title, l.poet)}`)}</loc>${s ? `<lastmod>${s}</lastmod>` : ""}</url>`);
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
    a = t.poets.filter(s => s.poemCount > 0).length,
    i = Q8(t).map(s => `${s.dynasty} ${s.count} 首`).join("、"),
    r = q8(t).map(s => {
      let c = dt(s.title).trim(),
        d = [s.dynasty, s.poet, s.genre].filter(Boolean).join(" · "),
        f = U8(s.original);
      return `      <li style="margin:0 0 0.9rem"><a href="${Mn(fl(s.title, s.poet))}" style="color:#22302a;text-decoration:none"><strong style="font-size:1.05rem">${Mn(c)}</strong></a> <span style="color:#6d7a6e;font-size:0.9rem">${Mn(d)}</span>${f ? `<br><span style="color:#4c5a4e">${Mn(f)}</span>` : ""}</li>`;
    }).join(`
`);
  return `<main style="max-width:56rem;margin:0 auto;padding:2rem 1rem 3rem;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;color:#22302a;line-height:1.9">
    <h1 style="font-size:2rem;margin:0 0 0.25rem">詩詞酷 <span style="color:#b23a26">Poetry Cool</span></h1>
    <p style="margin:0 0 1rem;color:#6d7a6e">唐詩宋詞，一查便知</p>
    <p>詩詞酷是一個詩詞搜尋網站，收錄先秦至現代共 ${e} 首詩詞、${a} 位詩人的作品（${Mn(i)}）。可以依詩名、詩人、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。每首詩詞都把原文與白話譯文並排對照，逐行對齊方便對照理解；生僻字附上注音，並附詩人背景說明，讀詩詞的同時也認識作者。看到喜歡的詩詞或作者，點愛心就能加入「我的最愛」，不用註冊帳號。</p>
    <p>本站收錄以年代久遠的古典詩作為主，原文屬於公共領域；詩人背景與詩詞備註為本站整理撰寫。白話譯文標示來源：「自行維護」是站長自行撰寫或修訂，「AI 產生」由人工智慧產生、僅供理解詩意參考，正式引用請以原文為準。每首詩都有自己的專屬連結，可以直接分享給朋友。</p>
    <h2 style="font-size:1.35rem;margin:1.75rem 0 0.75rem">代表詩詞</h2>
    <ul style="list-style:none;margin:0;padding:0">
${r}
    </ul>
    <p style="margin-top:1.5rem;color:#6d7a6e;font-size:0.95rem">完整收錄共 ${e} 首，載入完成後可用搜尋、詩人列表、筆畫檢索與種類瀏覽找其他作品。</p>
  </main>`;
}
function Y8(t, e) {
  let a = gl(e.analyticsId),
    n = a.startsWith("GTM-"),
    i = !a ? "" : n ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${a}');<\/script>` : `<script async src="https://www.googletagmanager.com/gtag/js?id=${a}"><\/script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${a}');<\/script>`,
    l = a && n ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${a}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : "",
    r = mi(e.adsenseId ?? ""),
    s = r ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${r}" crossorigin="anonymous"><\/script>` : "",
    c = `<!-- 詩詞酷 Poetry Cool 靜態站：程式在 app.js／app.css（與 Muse 版同一套），詩詞資料在 data-*.js（依 data-manifest.js 載入），訪客統計：${a || "未嵌入"}，AdSense：${r || "未嵌入"} -->`,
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
<meta name="description" content="${Mn(h)}">
<link rel="canonical" href="${pl}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="詩詞酷 Poetry Cool">
<meta property="og:title" content="詩詞酷 Poetry Cool｜唐詩宋詞搜尋，原文與白話譯文對照">
<meta property="og:description" content="${Mn(h)}">
<meta property="og:url" content="${pl}/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${m}<\/script>
<link rel="icon" href="data:,">
${i}
${s}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700;900&display=swap">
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
var V8 = (() => {
  let t = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let a = e;
    for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ a >>> 1 : a >>> 1;
    t[e] = a >>> 0;
  }
  return t;
})();
function X8(t) {
  let e = 4294967295;
  for (let a of t) e = (V8[(e ^ a) & 255] ?? 0) ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}
function Nf(t) {
  let e = new TextEncoder(),
    a = new Date(),
    n = a.getHours() << 11 | a.getMinutes() << 5 | a.getSeconds() >> 1,
    i = Math.max(0, a.getFullYear() - 1980) << 9 | a.getMonth() + 1 << 5 | a.getDate(),
    l = [],
    r = [],
    s = 0;
  for (let f of t) {
    let h = e.encode(f.name),
      m = X8(f.bytes),
      g = new DataView(new ArrayBuffer(30));
    g.setUint32(0, 67324752, !0), g.setUint16(4, 20, !0), g.setUint16(8, 0, !0), g.setUint16(10, n, !0), g.setUint16(12, i, !0), g.setUint32(14, m, !0), g.setUint32(18, f.bytes.length, !0), g.setUint32(22, f.bytes.length, !0), g.setUint16(26, h.length, !0), l.push(new Uint8Array(g.buffer), h, f.bytes);
    let A = new DataView(new ArrayBuffer(46));
    A.setUint32(0, 33639248, !0), A.setUint16(4, 20, !0), A.setUint16(6, 20, !0), A.setUint16(12, n, !0), A.setUint16(14, i, !0), A.setUint32(16, m, !0), A.setUint32(20, f.bytes.length, !0), A.setUint32(24, f.bytes.length, !0), A.setUint16(28, h.length, !0), A.setUint32(42, s, !0), r.push(new Uint8Array(A.buffer), h), s += 30 + h.length + f.bytes.length;
  }
  let c = r.reduce((f, h) => f + h.length, 0),
    d = new DataView(new ArrayBuffer(22));
  return d.setUint32(0, 101010256, !0), d.setUint16(8, t.length, !0), d.setUint16(10, t.length, !0), d.setUint32(12, c, !0), d.setUint32(16, s, !0), new Blob([...l, ...r, new Uint8Array(d.buffer)], {
    type: "application/zip"
  });
}
function Fy(t, e, a = [], n = "") {
  let i = new Date(t.exportedAt).toLocaleString("zh-TW", {
      timeZone: "Asia/Taipei",
      hour12: !1
    }),
    l = a.length ? `
## 這次打包的檔案（依打包範圍勾選）

${a.map(r => `- \`${r.name}\`：${r.label}`).join(`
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
var $8 = "rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] disabled:opacity-50",
  Tf = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] disabled:opacity-50",
  Uy = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]",
  Ur = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
  Ko = "shiciku-ga-id",
  Yo = "shiciku-adsense-id",
  Ly = "ca-pub-2156614958178464";
function qy(t, e, a) {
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
async function Z8() {
  let t = new AbortController(),
    e = setTimeout(() => t.abort(), 8000);
  try {
    let a = await __tunnel.fetch(Qo, {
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
async function J8() {
  async function t(s, c = 20000) {
    let d = new AbortController(),
      f = setTimeout(() => d.abort(), c);
    try {
      let h = await __tunnel.fetch(s, {
        signal: d.signal
      });
      if (!h.ok) throw Error(`HTTP ${h.status}`);
      return await h.text();
    } finally {
      clearTimeout(f);
    }
  }
  function e(s, c) {
    let d = [["bundle:port", "attached"].join("-"), ["Tunnel", "WebSocket"].join("")],
      f = new Set();
    for (let m of s.matchAll(/__tunnel\.([A-Za-z_$][\w$]*)/g)) if (m[1]) f.add(m[1]);
    let h = [...f].every(m => Gy.includes(m));
    return s.length > 1e4 && c.length > 1000 && s.includes("__POETRY_STATIC__") && d.every(m => !s.includes(m)) && h && (c.includes(".font-poem") || c.includes("--bg"));
  }
  async function a(s, c) {
    try {
      let [d, f] = await Promise.all([t(s), t(c)]);
      return e(d, f) ? {
        appJs: d,
        appCss: f
      } : null;
    } catch {
      return null;
    }
  }
  function n(s) {
    let c = (d, f, h) => Array.from(s.querySelectorAll(d)).map(m => m.getAttribute(f) ?? "").find(m => m.includes("assets/") && m.split("?")[0]?.endsWith(h));
    return {
      scriptUrl: c('script[type="module"][src]', "src", ".js"),
      styleUrl: c('link[rel="stylesheet"][href]', "href", ".css")
    };
  }
  let i = n(document);
  if (i.scriptUrl && i.styleUrl) {
    let s = await a(i.scriptUrl, i.styleUrl);
    if (s) return s;
  }
  for (let s of ["./index.html", "index.html"]) try {
    let c = await t(s, 8000),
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
    r = document.querySelector("style[data-hatch-cvm-bundle]")?.textContent;
  if (l && r) {
    let s = /\n;\(function \(\) \{/.exec(l),
      c = s ? l.slice(s.index + 1) : l;
    if (e(c, r)) return {
      appJs: c,
      appCss: r
    };
  }
  throw Error("讀不到目前網站的程式檔（app.js／app.css），請重新整理頁面後再打包一次；若仍失敗，請把這個訊息告訴 Lumi。");
}
var Ky = 300000;
async function P8(t, e) {
  async function n(g) {
    let A = null;
    for (let b = 1; b <= 3; b++) try {
      return await I8(L.exportStaticData({
        adminToken: t,
        offset: g,
        limit: 50
      }), 25000, "讀取詩詞資料逾時");
    } catch (C) {
      if (A = C instanceof Error ? C : Error(String(C)), A.message.includes("登入")) throw A;
      if (b < 3) await new Promise(u => setTimeout(u, 800 * b));
    }
    throw Error(`讀取詩詞資料失敗（已自動重試 3 次${A ? `：${A.message}` : ""}），請檢查網路後再按一次。`);
  }
  let i = await n(0),
    l = i.totalPoems,
    r = [i],
    s = i.poems.length;
  e(Math.min(s, l), l);
  let c = [];
  for (let g = 50; g < l; g += 50) c.push(g);
  let d = 0;
  async function f() {
    while (d < c.length) {
      let g = c[d++];
      if (g === void 0) return;
      let A = await n(g);
      r.push(A), s += A.poems.length, e(Math.min(s, l), l);
    }
  }
  await Promise.all(Array.from({
    length: Math.min(4, c.length)
  }, () => f())), r.sort((g, A) => g.offset - A.offset);
  let h = [],
    m = new Set();
  for (let g of r) for (let A of g.poems) if (!m.has(A.id)) m.add(A.id), h.push(A);
  return {
    exportedAt: i.exportedAt,
    totalPoems: h.length,
    offset: 0,
    poems: h,
    poets: i.poets
  };
}
function Vo({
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
function Qy({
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
function W8({
  data: t,
  onOpenPoem: e
}) {
  let {
      totals: a,
      byDynasty: n,
      byGenre: i,
      byGender: l,
      translation: r,
      recent: s
    } = t,
    c = Math.max(0, ...n.map(m => m.poems)),
    d = Math.max(0, ...i.map(m => m.poems)),
    f = Math.max(1, r.manual + r.ai + r.none),
    h = m => m === "male" ? "男詩人" : m === "female" ? "女詩人" : "性別不詳";
  return v("div", {
    className: "space-y-4",
    children: [v("div", {
      className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
      children: [o(Vo, {
        label: "詩詞總數",
        value: a.poems,
        sub: `已發布 ${a.published} 首`
      }), o(Vo, {
        label: "詩人總數",
        value: a.poets,
        sub: `有作品 ${a.poetsWithPoems} 位`
      }), o(Vo, {
        label: "已發布",
        value: a.published,
        sub: "讀者看得到"
      }), o(Vo, {
        label: "草稿",
        value: a.draft,
        sub: "尚未發布"
      })]
    }), v("section", {
      className: Ur,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "白話譯文覆蓋"
      }), v("div", {
        className: "mt-3 flex h-4 overflow-hidden rounded-full bg-[var(--surface-2)]",
        children: [o("span", {
          className: "bg-[var(--gold)]",
          style: {
            width: `${r.manual / f * 100}%`
          }
        }), o("span", {
          className: "bg-[var(--accent)]/80",
          style: {
            width: `${r.ai / f * 100}%`
          }
        })]
      }), v("p", {
        className: "mt-2 text-sm text-[var(--dim)]",
        children: ["自行維護 ", r.manual, " 首・AI 譯文 ", r.ai, " 首・尚無譯文", " ", r.none, " 首", r.none === 0 && "（全站都有譯文）"]
      }), v("p", {
        className: "mt-1 text-sm text-[var(--dim)]",
        children: ["性別分布：", l.map(m => `${h(m.gender)} ${m.poets} 位（${m.poems} 首）`).join("・")]
      })]
    }), v("div", {
      className: "grid gap-4 lg:grid-cols-2",
      children: [v("section", {
        className: Ur,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各朝代"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依朝代先後排列；還沒收錄的朝代顯示 0，方便規劃補齊。"
        }), o("div", {
          className: "mt-2",
          children: n.map(m => o(Qy, {
            label: m.dynasty || "未分類",
            value: m.poems,
            max: c,
            detail: `${m.poets} 位詩人・${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.dynasty || "unclassified"))
        })]
      }), v("section", {
        className: Ur,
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
          }) : i.map(m => o(Qy, {
            label: m.genre,
            value: m.poems,
            max: d,
            detail: `${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.genre))
        })]
      })]
    }), v("section", {
      className: Ur,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "最近更新"
      }), v("div", {
        className: "mt-1 divide-y divide-[var(--border)]",
        children: [s.map(m => v("button", {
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
        }, m.id)), s.length === 0 && o("p", {
          className: "py-2 text-sm text-[var(--dim)]",
          children: "目前還沒有詩詞。"
        })]
      })]
    })]
  });
}
var jy = "shiciku-export-hashes-v1";
function Yy({
  adminToken: t
}) {
  let [e, a] = O(() => localStorage.getItem(Ko) ?? ""),
    [n, i] = O(""),
    l = _t(!1),
    r = _t(null),
    [s, c] = O(() => localStorage.getItem(Yo) ?? Ly),
    [d, f] = O(""),
    h = _t(!1),
    m = _t(null),
    [g, A] = O(""),
    [b, C] = O(""),
    [u, p] = O(""),
    [y, x] = O(0),
    [E, w] = O(null),
    S = _t([]),
    [M, H] = O(!0),
    [_, z] = O(new Set()),
    Q = mt({
      queryKey: ["dashboard", t],
      staleTime: Ky,
      queryFn: () => L.getDashboard({
        adminToken: t
      }),
      refetchOnMount: "always"
    }),
    F = (Q.data?.byDynasty ?? []).filter(k => k.published > 0).map(k => ({
      key: k.dynasty || "未分類",
      published: k.published
    })),
    Z = F.filter(k => _.has(k.key)).map(k => k.key),
    Et = Z.length,
    ee = F.filter(k => _.has(k.key)).reduce((k, ct) => k + ct.published, 0),
    At = F.length > 0 && Z.length === F.length,
    ae = Z.length === 0,
    D = !M && ae;
  function R(k, ct) {
    z($a => {
      let ge = new Set($a);
      if (ct) ge.add(k);else ge.delete(k);
      return ge;
    });
  }
  function ot() {
    if (At) z(new Set());else z(new Set(F.map(k => k.key)));
  }
  J(() => () => {
    for (let k of S.current) URL.revokeObjectURL(k);
    if (r.current) clearTimeout(r.current);
    if (m.current) clearTimeout(m.current);
  }, []);
  let Bt = mt({
    queryKey: ["site-settings", t],
    queryFn: () => L.getSiteSettings({
      adminToken: t
    })
  });
  J(() => {
    if (!Bt.data) return;
    if (!l.current) {
      let k = Bt.data.analyticsId;
      if (k) a(k), localStorage.setItem(Ko, k), i("saved");else {
        let ct = gl(localStorage.getItem(Ko) ?? "");
        if (ct) Mt(ct);
      }
    }
    if (!h.current) {
      let k = Bt.data.adsenseId;
      if (k) c(k), localStorage.setItem(Yo, k), f("saved");else {
        let ct = mi(localStorage.getItem(Yo) ?? Ly);
        if (ct) Ne(ct);
      }
    }
  }, [Bt.data]);
  async function Mt(k) {
    i("saving");
    try {
      await L.saveAnalyticsId({
        adminToken: t,
        analyticsId: k
      }), i("saved");
    } catch {
      i("error");
    }
  }
  function vt(k) {
    if (l.current = !0, a(k), localStorage.setItem(Ko, k), r.current) clearTimeout(r.current);
    let ct = gl(k);
    if (k.trim() !== "" && !ct) {
      i("");
      return;
    }
    r.current = setTimeout(() => void Mt(ct), 800);
  }
  async function Ne(k) {
    f("saving");
    try {
      await L.saveAdsenseId({
        adminToken: t,
        adsenseId: k
      }), f("saved");
    } catch {
      f("error");
    }
  }
  function N(k) {
    if (h.current = !0, c(k), localStorage.setItem(Yo, k), m.current) clearTimeout(m.current);
    let ct = mi(k);
    if (k.trim() !== "" && !ct) {
      f("");
      return;
    }
    m.current = setTimeout(() => void Ne(ct), 800);
  }
  let j = Vt({
      mutationFn: async k => {
        A(""), C(""), x(0);
        let ct = Date.now(),
          $a = setInterval(() => x(Math.floor((Date.now() - ct) / 1000)), 500);
        try {
          let ge = gl(e);
          if (e.trim() !== "" && !ge) throw Error("訪客統計 ID 格式不正確（應為 G- 開頭的評估 ID，或 GTM- 開頭的容器 ID），請確認後再下載；留空則不嵌入統計。");
          let la = mi(s);
          if (s.trim() !== "" && !la) throw Error("AdSense 發布商 ID 格式不正確（應為 ca-pub- 開頭，或直接貼上 AdSense 的程式碼片段），請確認後再下載；留空則不嵌入廣告程式碼。");
          let Ot = M,
            va = Z,
            Ve = va.length > 0;
          if (k !== "json" && !Ot && !Ve) throw Error("尚未勾選任何打包範圍，請至少勾選一項再打包。");
          let _n = k === "json" || !Ot ? null : Z8(),
            pi = k === "json" || !Ot ? null : J8();
          p("讀取已發布詩詞資料…");
          let Xe = await P8(t, (G, Za) => p(`讀取已發布詩詞資料…（已讀 ${G} / 共 ${Za} 首）`));
          if (k === "json") {
            p("產生資料備份 JSON…");
            let G = JSON.stringify(Xe, null, 2);
            return qy("poetry-cool-data.json", G, "application/json;charset=utf-8"), {
              kind: k,
              data: Xe,
              validGa: ge,
              summary: ""
            };
          }
          p(Ve ? "依朝代切分資料檔並打包…" : "產生程式檔案並打包…");
          let Hn = _n ? await _n : null,
            hi = Hn ? Fr(Hn) : null,
            ya = pi ? await pi : null,
            Kr = ya ? Fr(ya.appJs) : "",
            Rn = ya ? Fr(ya.appCss) : "",
            Yr = zy(Xe, {
              analyticsId: ge,
              adsenseId: la,
              heroVersion: hi,
              appJsVersion: Kr,
              appCssVersion: Rn
            }),
            T = G => G === "program" ? Ot : G === "seo" ? Ot || Ve : G === "poets" || G === "manifest" ? Ve : va.includes(G),
            at = new TextEncoder(),
            et = [...Yr.filter(G => T(G.group)).map(G => ({
              name: G.name,
              label: G.label,
              hash: G.hash,
              bytes: at.encode(G.content)
            })), ...(Ot && ya ? [{
              name: "app.js",
              label: "網站程式（與 Muse 版同一套，含背景音樂）",
              hash: Kr,
              bytes: at.encode(ya.appJs)
            }, {
              name: "app.css",
              label: "網站樣式（與 Muse 版同一套）",
              hash: Rn,
              bytes: at.encode(ya.appCss)
            }] : []), ...(Ot && Hn && hi ? [{
              name: "hero.webp",
              label: "首頁水墨山水圖",
              hash: hi,
              bytes: Hn
            }] : [])],
            ve = G => G === "index.html" ? 0 : G === "app.js" ? 1 : G === "app.css" ? 2 : G === "hero.webp" ? 3 : G === "ads.txt" ? 4 : G === "sitemap.xml" ? 5 : G === "robots.txt" ? 6 : 7;
          if (et.sort((G, Za) => ve(G.name) - ve(Za.name)), k === "readme") return p("產生發布說明…"), qy("README-發布說明.md", Fy(Xe, ge, et, la), "text/markdown;charset=utf-8"), {
            kind: k,
            data: Xe,
            validGa: ge,
            summary: ""
          };
          let re = {};
          try {
            re = JSON.parse(localStorage.getItem(jy) ?? "{}");
          } catch {
            re = {};
          }
          let Lt = {};
          try {
            Lt = (await L.getSiteSettings({
              adminToken: t
            })).exportHashes;
          } catch {
            Lt = {};
          }
          let Dt = {
              ...re,
              ...Lt
            },
            ke = G => !(G.name in Dt) ? "new" : Dt[G.name] !== G.hash ? "changed" : "same";
          for (let G of S.current) URL.revokeObjectURL(G);
          S.current = [];
          let Ia = G => {
              let Za = URL.createObjectURL(G);
              return S.current.push(Za), Za;
            },
            $e = et.map(G => ({
              name: G.name,
              label: G.label,
              sizeKb: Math.max(1, Math.round(G.bytes.length / 1024)),
              status: ke(G),
              url: Ia(new Blob([G.bytes], {
                type: G.name.endsWith(".html") ? "text/html;charset=utf-8" : G.name.endsWith(".css") ? "text/css;charset=utf-8" : G.name.endsWith(".webp") ? "image/webp" : G.name.endsWith(".xml") ? "application/xml;charset=utf-8" : G.name.endsWith(".txt") ? "text/plain;charset=utf-8" : "text/javascript;charset=utf-8"
              }))
            })),
            Wt = et.filter(G => ke(G) !== "same"),
            Gn = Ia(Nf(et)),
            Zo = Wt.length > 0 && Wt.length < et.length ? Ia(Nf(Wt)) : null,
            ob = {
              ...Dt,
              ...Object.fromEntries(et.map(G => [G.name, G.hash]))
            };
          localStorage.setItem(jy, JSON.stringify(ob));
          try {
            await L.saveExportHashes({
              adminToken: t,
              hashes: Object.fromEntries(et.map(G => [G.name, G.hash]))
            });
          } catch {}
          w({
            files: $e,
            zipAllUrl: Gn,
            zipChangedUrl: Zo,
            changedCount: Wt.length,
            at: new Date().toLocaleTimeString("zh-TW", {
              hour12: !1
            })
          }), p("開始下載…");
          let yl = document.createElement("a");
          __tunnel.setUrlProp(yl, "href", Gn), yl.download = "poetry-cool-site.zip", document.body.appendChild(yl), yl.click(), yl.remove();
          let cb = Math.max(1, Math.round(et.reduce((G, Za) => G + Za.bytes.length, 0) / 1024)),
            Ff = F.length > 0 && va.length === F.length,
            Jo = [];
          if (Ot) Jo.push("程式");
          if (Ve) Jo.push(Ff ? `全部朝代資料（${Xe.poems.length} 首）` : `${va.join("、")}資料（${Xe.poems.filter(G => va.includes(G.dynasty || "未分類")).length} 首，詩人資料與資料清單自動附上）`);
          let ub = `已打包 ${et.length} 個檔案（共約 ${cb} KB，範圍：${Jo.join("＋")}）並開始下載 ZIP` + (Ot ? (ge ? `，已嵌入訪客統計（${ge}）` : "，未嵌入訪客統計（填評估 ID 後勾選程式重新打包即可加入）") + (la ? `，已嵌入 AdSense 程式碼片段（${la}）並附 ads.txt` : "，未嵌入 AdSense（填發布商 ID 後勾選程式重新打包即可加入）") : "") + "。解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄，記得按 Commit changes" + (Ve && !Ff ? "；未勾選的朝代維持線上現有檔案、不受影響" : "") + (Ot && la ? "；等一兩分鐘部署完成後，回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。" : "。");
          return {
            kind: k,
            data: Xe,
            validGa: ge,
            summary: ub
          };
        } finally {
          clearInterval($a), p("");
        }
      },
      onSuccess: ({
        kind: k,
        summary: ct
      }) => {
        C(""), A(k === "site" ? ct : k === "json" ? "已產生資料備份 JSON 並開始下載（留著備查即可，不必上傳）。" : "已產生發布說明並開始下載。");
      },
      onError: k => {
        A(""), C(`打包失敗：${k.message}`);
      }
    }),
    Te = e.trim() !== "" && !gl(e),
    ia = s.trim() !== "" && !mi(s);
  return v("section", {
    className: `${Ur} space-y-3`,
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
        className: `${Uy} mt-1 max-w-xs`,
        placeholder: "例如 G-XXXXXXXXXX 或 GTM-XXXXXXX",
        value: e,
        onChange: k => vt(k.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的網站嵌入訪客統計（總累積、日／月／年訪客、即時在線、停留時間、熱門詩詞都可在 Google Analytics 後台看）；G- 開頭與 GTM- 開頭都可以。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", n === "saving" && "儲存中…", n === "saved" && !Te && "已記住 ✓", n === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), Te && o("span", {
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
        className: `${Uy} mt-1 max-w-xs`,
        placeholder: "例如 ca-pub-XXXXXXXXXXXXXXXX",
        value: s,
        onChange: k => N(k.target.value)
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
          checked: M,
          onChange: k => H(k.target.checked)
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
              disabled: F.length === 0,
              ref: k => {
                if (k) k.indeterminate = !At && !ae;
              },
              onChange: ot,
              "aria-label": "全選或全不選朝代"
            }), "朝代全選／全不選"]
          })]
        }), Q.isPending && !Q.data ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "讀取朝代清單中…（預設朝代都不勾選）"
        }) : Q.isError && !Q.data ? v("p", {
          className: "mt-2 text-sm text-[var(--accent)]",
          children: ["朝代清單讀取失敗，目前無法勾選朝代，這次打包只會納入已勾選的項目；", o("button", {
            type: "button",
            className: "underline underline-offset-4",
            onClick: () => void Q.refetch(),
            children: "重新讀取清單"
          })]
        }) : F.length === 0 ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "目前還沒有已發布的詩詞。"
        }) : o("div", {
          className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
          children: F.map(k => {
            let ct = _.has(k.key);
            return v("label", {
              className: `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${ct ? "border-[var(--accent)]/60 bg-[var(--surface-2)]/60" : "border-[var(--border)]"}`,
              children: [o("input", {
                type: "checkbox",
                className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
                checked: ct,
                onChange: $a => R(k.key, $a.target.checked)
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
        children: D ? o("span", {
          className: "text-[var(--accent)]",
          children: "尚未勾選任何項目，請至少勾選一項再打包。"
        }) : v(Ht, {
          children: ["目前勾選：", [M ? "程式" : null, At ? `全部朝代資料（共 ${ee} 首）` : Et > 0 ? `${Et} 個朝代（共 ${ee} 首）` : null].filter(Boolean).join("＋")]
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
        className: $8,
        disabled: j.isPending || D,
        onClick: () => j.mutate("site"),
        children: j.isPending ? "打包中…" : "下載打包 ZIP（上傳 GitHub 用）"
      }), o("button", {
        type: "button",
        className: Tf,
        disabled: j.isPending || D,
        onClick: () => j.mutate("readme"),
        children: "下載發布說明"
      }), o("button", {
        type: "button",
        className: Tf,
        disabled: j.isPending,
        onClick: () => j.mutate("json"),
        children: "下載資料備份 JSON"
      })]
    }), j.isPending && v("p", {
      role: "status",
      className: "text-sm text-[var(--dim)]",
      children: [u || "打包中…", y >= 3 && `（已等待 ${y} 秒；資料分批讀取，單批卡住會自動重試，請稍候）`]
    }), E && !j.isPending && v("div", {
      className: "space-y-2",
      children: [v("p", {
        className: "text-sm",
        children: [E.at, " 打包的檔案（下載沒有自動開始？", o("a", {
          href: E.zipAllUrl,
          download: "poetry-cool-site.zip",
          className: "font-medium text-[var(--accent)] underline underline-offset-4",
          children: "點這裡下載 ZIP"
        }), "）", E.zipChangedUrl && v(Ht, {
          children: ["；只想傳異動的 ", E.changedCount, " 個檔案：", o("a", {
            href: E.zipChangedUrl,
            download: "poetry-cool-changed.zip",
            className: "font-medium text-[var(--accent)] underline underline-offset-4",
            children: "下載異動檔 ZIP"
          })]
        })]
      }), o("ul", {
        className: "divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]",
        children: E.files.map(k => v("li", {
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
function Vy({
  adminToken: t,
  onOpenPoem: e
}) {
  let a = mt({
    queryKey: ["dashboard", t],
    staleTime: Ky,
    queryFn: () => L.getDashboard({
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
        className: `${Tf} ml-auto`,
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
    }) : a.data ? o(W8, {
      data: a.data,
      onOpenPoem: e
    }) : null]
  });
}
var Mf = ft ? "poetry-cool-favorites-v1" : "shiciku-favorites-v1",
  $y = 500,
  Iy = 200,
  kf = {
    poemIds: [],
    poetNames: []
  };
function Xy() {
  try {
    let t = localStorage.getItem(Mf);
    if (!t) return kf;
    let e = JSON.parse(t);
    if (typeof e !== "object" || e === null) return kf;
    let a = e,
      n = Array.isArray(a.poems) ? [...new Set(a.poems.filter(l => typeof l === "number" && Number.isInteger(l) && l > 0))].slice(0, $y) : [],
      i = Array.isArray(a.poets) ? [...new Set(a.poets.filter(l => typeof l === "string" && l.trim() !== ""))].slice(0, Iy) : [];
    return {
      poemIds: n,
      poetNames: i
    };
  } catch {
    return kf;
  }
}
var Zy = ba(null);
function Jy({
  children: t
}) {
  let [e, a] = O(Xy);
  J(() => {
    try {
      localStorage.setItem(Mf, JSON.stringify({
        poems: e.poemIds,
        poets: e.poetNames
      }));
    } catch {}
  }, [e]), J(() => {
    let d = f => {
      if (f.key === Mf) a(Xy());
    };
    return window.addEventListener("storage", d), () => window.removeEventListener("storage", d);
  }, []);
  let n = Oe(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.includes(d) ? f.poemIds.filter(h => h !== d) : [d, ...f.poemIds].slice(0, $y)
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
    r = Oe(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.filter(h => h !== d)
      }));
    }, []),
    s = Oe((d, f) => {
      a(h => ({
        poemIds: h.poemIds.filter(m => d.has(m)),
        poetNames: h.poetNames.filter(m => f.has(m))
      }));
    }, []),
    c = Fn(() => ({
      ...e,
      isPoemFavorite: d => e.poemIds.includes(d),
      isPoetFavorite: d => e.poetNames.includes(d),
      togglePoem: n,
      togglePoet: i,
      removePoem: l,
      removePoet: r,
      pruneMissing: s
    }), [e, n, i, l, r, s]);
  return o(Zy.Provider, {
    value: c,
    children: t
  });
}
function Lr() {
  let t = Aa(Zy);
  if (!t) throw Error("useFavorites 必須在 FavoritesProvider 內使用");
  return t;
}
function Of({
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
function Py({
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
    children: o(Of, {
      active: t,
      className: n
    })
  });
}
function _f({
  poemId: t,
  title: e,
  iconClassName: a
}) {
  let {
    isPoemFavorite: n,
    togglePoem: i
  } = Lr();
  return o(Py, {
    active: n(t),
    itemLabel: `《${e}》`,
    onToggle: () => i(t),
    iconClassName: a
  });
}
function Xo({
  name: t,
  iconClassName: e
}) {
  let {
    isPoetFavorite: a,
    togglePoet: n
  } = Lr();
  return o(Py, {
    active: a(t),
    itemLabel: t,
    onToggle: () => n(t),
    iconClassName: e
  });
}
hc((t, e) => `操作失敗：${e}`);
var wt = 300000,
  tx = {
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
  Hf = "shiciku-admin-token";
function Wy(t) {
  return new Date(t).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  });
}
function Gf({
  text: t,
  showRuby: e = !0
}) {
  let a = [],
    n = /\[([^\]|]+)\|([^\]]+)\]/g,
    i = 0,
    l,
    r = 0;
  while ((l = n.exec(t)) !== null) {
    if (l.index > i) a.push(t.slice(i, l.index));
    let s = l[1] ?? "",
      c = l[2] ?? "";
    a.push(e ? v("ruby", {
      children: [s, o("rp", {
        children: "("
      }), o("rt", {
        children: c
      }), o("rp", {
        children: ")"
      })]
    }, r++) : o("span", {
      children: s
    }, r++)), i = l.index + l[0].length;
  }
  if (i < t.length) a.push(t.slice(i));
  return o(Ht, {
    children: a
  });
}
function Pt({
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
  let r = v(Ht, {
      children: [v("div", {
        className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
        children: [o("span", {
          className: "font-poem min-w-0 text-lg font-bold text-[var(--text)] [overflow-wrap:anywhere]",
          children: t.title
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: [t.dynasty ? `${t.dynasty} · ` : "", t.poet]
        }), t.status === "draft" && o(Pt, {
          tone: "accent",
          children: "草稿"
        })]
      }), t.excerpt && o("p", {
        className: "font-poem mt-1 truncate text-sm text-[var(--dim)]",
        children: t.excerpt
      }), v("div", {
        className: "mt-1.5 flex flex-wrap gap-1.5",
        children: [t.genre && o(Pt, {
          children: t.genre
        }), t.hasTranslation ? o(Pt, {
          tone: "gold",
          children: "自行維護譯文"
        }) : t.hasAiTranslation ? o(Pt, {
          tone: "gold",
          children: "AI 譯文"
        }) : o(Pt, {
          children: "尚無譯文"
        })]
      })]
    }),
    s = ft ? o("a", {
      href: fl(t.title, t.poet),
      onClick: c => {
        if (c.metaKey || c.ctrlKey || c.shiftKey || c.altKey) return;
        c.preventDefault(), e(t.id);
      },
      className: "min-w-0 flex-1 text-left",
      "aria-label": `開啟《${t.title}》`,
      children: r
    }) : o("button", {
      type: "button",
      onClick: () => e(t.id),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `開啟《${t.title}》`,
      children: r
    });
  if (!l) return v("div", {
    id: n,
    className: `flex flex-col gap-2 border-b border-[var(--border)] py-3 transition-colors duration-700 min-[520px]:flex-row min-[520px]:items-stretch ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [s, a]
  });
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [s, v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [o(_f, {
        poemId: t.id,
        title: t.title
      }), a]
    })]
  });
}
function tb({
  poet: t
}) {
  return v(Ht, {
    children: [v("div", {
      className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
      children: [o("span", {
        className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
        children: t.name
      }), v("span", {
        className: "text-sm text-[var(--dim)]",
        children: [t.dynasty || "朝代未分類", " · ", ja(t.gender)]
      })]
    }), t.note && o("p", {
      className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
      children: t.note
    })]
  });
}
function lb({
  poet: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i
}) {
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [ft ? o("a", {
      href: `#/poet/${encodeURIComponent(t.name)}`,
      onClick: l => {
        if (l.metaKey || l.ctrlKey || l.shiftKey || l.altKey) return;
        l.preventDefault(), e(t.name);
      },
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(tb, {
        poet: t
      })
    }) : o("button", {
      type: "button",
      onClick: () => e(t.name),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(tb, {
        poet: t
      })
    }), v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [v("div", {
        className: "flex items-center gap-1",
        children: [v("span", {
          className: "rounded-full border border-[var(--gold)] px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-[var(--gold)]",
          children: ["收錄 ", t.poemCount, " 首"]
        }), o(Xo, {
          name: t.name
        })]
      }), a]
    })]
  });
}
function On(t, e) {
  let [a, n] = O(!1),
    i = _t(null);
  return J(() => {
    if (t === null) return;
    let l = document.getElementById(t);
    if (!l) return;
    if (i.current !== t) i.current = t, l.scrollIntoView({
      block: "center"
    });
    n(!0);
    let r = setTimeout(() => n(!1), 2600);
    return () => clearTimeout(r);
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
function kt({
  message: t
}) {
  return o("div", {
    role: "alert",
    className: "rounded-[var(--radius)] border border-[var(--accent)] px-4 py-3 text-sm text-[var(--accent)]",
    children: t
  });
}
var bt = "w-full min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--dim)]",
  Yt = "mb-1 block text-sm leading-snug font-medium text-[var(--text)] [overflow-wrap:anywhere]",
  eb = "mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2",
  Ut = "rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 font-medium text-[var(--on-accent)] disabled:opacity-50",
  I = "rounded-[var(--radius)] border border-[var(--border)] px-3 py-2 text-sm leading-snug text-[var(--text)] [overflow-wrap:anywhere] disabled:opacity-50",
  ex = "rounded-[var(--radius)] border border-[var(--ink-panel-text)]/40 bg-[var(--ink-panel-text)]/10 px-3 py-2 text-sm leading-snug text-[var(--ink-panel-text)] [overflow-wrap:anywhere] disabled:opacity-50",
  $o = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 p-4",
  qr = "font-poem text-sm font-bold tracking-[0.3em] text-[var(--gold)]",
  aa = "overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]",
  ga = "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-3",
  na = "px-4 [&>button:last-child]:border-b-0 [&>div:last-child]:border-b-0",
  Rf = 60;
function Va(t, e, a = -1) {
  let [n, i] = O(Rf),
    [l, r] = O(e);
  if (l !== e) r(e), i(Rf);
  return J(() => {
    if (a >= n) i(a + 1);
  }, [a, n]), {
    visibleCount: Math.min(n, t),
    hasMore: n < t,
    showMore: () => i(s => s + Rf)
  };
}
function Xa({
  shown: t,
  total: e,
  unit: a,
  onClick: n
}) {
  return o("div", {
    className: "border-t border-[var(--border)] px-4 py-3 text-center",
    children: v("button", {
      type: "button",
      className: I,
      onClick: n,
      children: ["顯示更多（已顯示 ", t, " / ", e, " ", a, "）"]
    })
  });
}
var Io = t => `rounded-full border px-[0.9rem] py-[0.4rem] text-[0.92rem] leading-snug ${t ? "border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`,
  zf = "ml-1.5 text-xs opacity-75";
function jr({
  label: t,
  confirmLabel: e,
  ariaLabel: a,
  className: n,
  disabled: i,
  onConfirm: l
}) {
  let [r, s] = O(!1);
  return J(() => {
    if (!r) return;
    let c = setTimeout(() => s(!1), 4000);
    return () => clearTimeout(c);
  }, [r]), o("button", {
    type: "button",
    className: n ?? I,
    "aria-label": a ?? t,
    disabled: i,
    onClick: () => {
      if (r) s(!1), l();else s(!0);
    },
    children: r ? e : t
  });
}
function Qr({
  id: t,
  label: e,
  value: a,
  onChange: n,
  autoComplete: i,
  fieldProps: l
}) {
  let [r, s] = O(!1);
  return v("div", {
    children: [o("label", {
      htmlFor: t,
      className: Yt,
      children: e
    }), v("div", {
      className: "relative",
      children: [o("input", {
        ...l,
        id: t,
        type: r ? "text" : "password",
        className: `${bt} pr-12`,
        autoComplete: i,
        value: a,
        onChange: c => n(Rr(c.target.value))
      }), o("button", {
        type: "button",
        "aria-label": r ? `隱藏${e}` : `顯示${e}`,
        "aria-pressed": r,
        title: r ? `隱藏${e}` : `顯示${e}`,
        onClick: () => s(!r),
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
          children: r ? v(Ht, {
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
          }) : v(Ht, {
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
function ax(t) {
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
function ab(t) {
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
function nx(t) {
  switch (t?.kind) {
    case "favorites":
      return "← 回我的最愛";
    case "detail":
      return `← 回《${t.title}》`;
    default:
      return "← 回詩人列表";
  }
}
function ix(t) {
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
function lx(t) {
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
function nb() {
  let t = new URLSearchParams(window.location.search).get("poem");
  if (t) return {
    kind: "poemLink",
    slug: t
  };
  return lx(window.location.hash);
}
function rx(t) {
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
function rb() {
  return o(Jy, {
    children: o(sx, {})
  });
}
function sx() {
  let {
      poemIds: t,
      poetNames: e
    } = Lr(),
    a = t.length + e.length,
    [n, i] = O(() => ft ? nb() : {
      kind: "home"
    }),
    [l, r] = O({
      draft: "",
      filters: ""
    }),
    [s, c] = O({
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
    [b, C] = O(null),
    [u, p] = O("poems"),
    [y, x] = O(tx),
    [E, w] = O(null),
    [S, M] = O(() => ft ? "" : localStorage.getItem(Hf) ?? ""),
    H = D => {
      if (M(D), D) localStorage.setItem(Hf, D);else localStorage.removeItem(Hf);
    },
    _ = mt({
      queryKey: ["site-counts"],
      queryFn: () => he.siteCounts(),
      staleTime: wt
    }),
    z = se();
  J(() => {
    if (ft) return;
    let D = [() => z.prefetchQuery({
        queryKey: ["poets", S],
        staleTime: wt,
        queryFn: () => he.listPoets({
          adminToken: S
        })
      }), () => z.prefetchQuery({
        queryKey: ["strokes", S],
        staleTime: wt,
        queryFn: () => he.browseStrokes({
          adminToken: S
        })
      }), () => z.prefetchQuery({
        queryKey: ["genres", S],
        staleTime: wt,
        queryFn: () => he.listGenres({
          adminToken: S
        })
      })],
      R = !1,
      ot = 0,
      Bt = Mt => {
        if (R || Mt >= D.length) return;
        let vt = D[Mt];
        if (!vt) return;
        vt().finally(() => {
          if (R) return;
          ot = window.setTimeout(() => Bt(Mt + 1), 400);
        });
      };
    return ot = window.setTimeout(() => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(() => Bt(0), {
        timeout: 3000
      });else Bt(0);
    }, 2500), () => {
      R = !0, window.clearTimeout(ot);
    };
  }, [S, z]), J(() => {
    if (!ft) return;
    let D = () => {
      A(null), C(null), i(nb());
    };
    return window.addEventListener("hashchange", D), window.addEventListener("popstate", D), () => {
      window.removeEventListener("hashchange", D), window.removeEventListener("popstate", D);
    };
  }, []), J(() => {
    if (!ft) return;
    let D = ix(n),
      R = n.kind === "poemLink" || n.kind === "detail" && n.viaLink;
    if (D && !R) {
      let Bt = window.location.pathname + (D === "#/" ? "" : D);
      if (window.location.pathname + window.location.search + window.location.hash !== Bt) window.history.pushState(null, "", Bt);
    }
    let ot = rx(n);
    if (ot) Ef({
      title: ot
    }), wf(ot);
    if (g === null && b === null) window.scrollTo(0, 0);
  }, [n]);
  let Q = [{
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
    }, ...(ft ? [] : [{
      kind: "admin",
      label: "後台維護",
      shortLabel: "後台"
    }])],
    F = n.kind === "poet" ? n.back?.kind === "favorites" ? "favorites" : n.back?.kind === "detail" ? n.back.fromAdmin ? "admin" : ab(n.back.returnTo) : "poets" : n.kind === "detail" ? n.fromAdmin ? "admin" : ab(n.returnTo) : n.kind === "edit" ? "admin" : n.kind,
    Z = () => {
      A(null), C(null);
    },
    Et = (D, R) => {
      Z(), i({
        kind: "detail",
        id: D,
        returnTo: R
      });
    },
    ee = (D, R) => {
      switch (A(D), C(null), R?.kind) {
        case "poet":
          i({
            kind: "poet",
            name: R.name,
            back: R.poetBack
          });
          break;
        case "strokes":
          f(ot => ({
            ...ot,
            selected: R.strokes
          })), i({
            kind: "strokes"
          });
          break;
        case "genres":
          m({
            selected: R.genre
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
    At = (D, R) => {
      if (R?.kind === "detail") Z(), i({
        kind: "detail",
        id: R.id,
        returnTo: R.returnTo,
        fromAdmin: R.fromAdmin
      });else if (R?.kind === "favorites") A(null), C(D), i({
        kind: "favorites"
      });else A(null), C(D), i({
        kind: "poets"
      });
    },
    ae = (D, R, ot) => {
      if (p("poems"), w(ot ?? null), D && y.mode === "poets") x({
        ...y,
        selectedPoet: D,
        selectedDynasty: R ?? ""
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
        }), Q.map(D => v("button", {
          type: "button",
          onClick: () => {
            w(null), Z(), i({
              kind: D.kind
            });
          },
          "aria-label": D.label,
          "aria-current": F === D.kind ? "page" : void 0,
          className: `inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap sm:px-3 ${F === D.kind ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
          children: [D.kind === "favorites" && o(Of, {
            active: a > 0,
            tone: "current",
            className: "h-4 w-4"
          }), o("span", {
            className: "sm:hidden",
            children: D.shortLabel
          }), o("span", {
            className: "hidden sm:inline",
            children: D.label
          }), D.kind === "favorites" && a > 0 && o("span", {
            className: `rounded-full px-1.5 text-xs font-medium ${F === D.kind ? "bg-[var(--on-accent)]/25 text-[var(--on-accent)]" : "bg-[var(--accent)]/12 text-[var(--accent)]"}`,
            children: a
          })]
        }, D.kind)), o("span", {
          className: "ml-auto hidden shrink-0 pl-3 text-sm tracking-[0.35em] whitespace-nowrap text-[var(--gold)] xl:block",
          children: "POETRY COOL"
        })]
      })
    }), v("main", {
      className: "mx-auto max-w-5xl px-4 pb-16",
      children: [n.kind === "home" && o(ox, {
        adminToken: S,
        state: l,
        setState: r,
        highlightPoemId: g,
        onOpenPoem: (D, R) => Et(D, {
          kind: "home",
          searching: R
        })
      }), n.kind === "poets" && o(cx, {
        adminToken: S,
        state: s,
        setState: c,
        highlightPoetName: b,
        onOpenPoet: D => {
          Z(), i({
            kind: "poet",
            name: D,
            back: {
              kind: "poets"
            }
          });
        }
      }), n.kind === "poet" && o(ux, {
        name: n.name,
        adminToken: S,
        highlightPoemId: g,
        onOpenPoem: D => Et(D, {
          kind: "poet",
          name: n.name,
          poetBack: n.back
        }),
        onBack: () => At(n.name, n.back),
        backLabel: nx(n.back)
      }), n.kind === "strokes" && o(dx, {
        adminToken: S,
        state: d,
        setState: f,
        highlightPoemId: g,
        onOpenPoem: (D, R) => Et(D, {
          kind: "strokes",
          strokes: R
        })
      }), n.kind === "genres" && o(fx, {
        adminToken: S,
        state: h,
        setState: m,
        highlightPoemId: g,
        onOpenPoem: (D, R) => Et(D, {
          kind: "genres",
          genre: R
        })
      }), n.kind === "favorites" && o(mx, {
        adminToken: S,
        highlightPoemId: g,
        highlightPoetName: b,
        onOpenPoem: D => Et(D, {
          kind: "favorites"
        }),
        onOpenPoet: D => {
          Z(), i({
            kind: "poet",
            name: D,
            back: {
              kind: "favorites"
            }
          });
        },
        onBrowsePoems: () => {
          Z(), i({
            kind: "home"
          });
        },
        onBrowsePoets: () => {
          Z(), i({
            kind: "poets"
          });
        }
      }), n.kind === "poemLink" && o(px, {
        slug: n.slug,
        onResolved: D => i({
          kind: "detail",
          id: D,
          viaLink: !0
        }),
        onBackHome: () => {
          Z(), i({
            kind: "home"
          });
        }
      }), n.kind === "detail" && o(gx, {
        id: n.id,
        adminToken: S,
        onOpenPoet: (D, R) => {
          Z(), i({
            kind: "poet",
            name: D,
            back: {
              kind: "detail",
              id: n.id,
              title: R,
              returnTo: n.returnTo,
              fromAdmin: n.fromAdmin
            }
          });
        },
        onEdit: D => i({
          kind: "edit",
          id: D,
          fromAdmin: n.fromAdmin,
          returnTo: n.returnTo
        }),
        onOpenPoem: D => {
          Z(), i({
            kind: "detail",
            id: D,
            fromAdmin: n.fromAdmin,
            returnTo: n.returnTo
          }), window.scrollTo(0, 0);
        },
        onBack: () => ee(n.id, n.returnTo),
        backLabel: ax(n.returnTo),
        showHomeButton: n.returnTo !== void 0 && n.returnTo.kind !== "home",
        onBackHome: () => {
          Z(), i({
            kind: "home"
          });
        },
        onBackToAdmin: n.fromAdmin ? (D, R, ot) => ae(D, R, ot) : void 0,
        backToAdminMode: y.mode
      }), n.kind === "about" && o(hx, {
        onBackHome: () => {
          Z(), i({
            kind: "home"
          });
        }
      }), n.kind === "admin" && o(vx, {
        adminToken: S,
        setAdminToken: H,
        tab: u,
        setTab: p,
        poemsState: y,
        setPoemsState: x,
        highlightPoemId: E,
        onOpenPoem: D => i({
          kind: "detail",
          id: D,
          fromAdmin: !0
        }),
        onEdit: D => i({
          kind: "edit",
          id: D,
          fromAdmin: !0
        })
      }), n.kind === "edit" && o(Ex, {
        id: n.id,
        adminToken: S,
        onDone: D => i(D ? {
          kind: "detail",
          id: D,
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
          href: Sf,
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
            Z(), i({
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
      }), _.data && v("p", {
        className: "mt-4 text-center text-sm text-[var(--dim)]",
        children: ["詩詞酷 Poetry Cool · 共收錄 ", _.data.poems, " 首詩・", _.data.poets, " 位詩人"]
      })]
    }), o(My, {})]
  });
}
function ox({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      draft: l,
      filters: r
    } = e,
    s = C => a(u => ({
      ...u,
      ...C
    })),
    c = C => s({
      draft: C
    }),
    d = C => s({
      filters: C
    }),
    f = r.trim() !== "",
    h = mt({
      queryKey: ["poems", "home", r, t],
      staleTime: wt,
      placeholderData: Ir,
      queryFn: () => he.listPoems({
        keyword: r,
        genre: "",
        dynasty: "",
        gender: "",
        status: "all",
        sort: f ? "stroke" : "updated",
        limit: f ? 1000 : 10,
        adminToken: t
      })
    }),
    m = C => {
      C.preventDefault(), d(l);
    },
    g = () => {
      c(""), d("");
    },
    A = On(n === null ? null : `poem-row-${n}`, h.data),
    b = Va(h.data?.poems.length ?? 0, r, (h.data?.poems ?? []).findIndex(C => C.id === n));
  return v("div", {
    children: [v("section", {
      className: "relative mt-6 overflow-hidden rounded-[calc(var(--radius)*1.5)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] px-5 py-6 text-[var(--ink-panel-text)] shadow-[0_10px_30px_rgba(28,43,36,0.25)] sm:px-7 lg:flex lg:min-h-[13.5rem] lg:flex-col lg:justify-center",
      children: [Cf && o("img", {
        src: Cf,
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
              onChange: C => c(Rr(C.target.value))
            }), o("button", {
              type: "submit",
              className: `${Ut} shrink-0 whitespace-nowrap`,
              children: "搜尋"
            }), f && o("button", {
              type: "button",
              className: `${ex} shrink-0 whitespace-nowrap`,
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
        children: ["詩詞酷收錄先秦至現代的詩詞，含《唐詩三百首》與《宋詞三百首》全集，", h.data && !h.isPlaceholderData ? `共 ${h.data.total} 首` : "", "，可以依詩詞名、作者、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。 每首詩詞都把原文與白話譯文並排對照、逐行對齊，生僻字附上注音，並附作者背景說明，讀詩詞的同時也認識作者。 白話譯文標示來源：自行維護或 AI 產生，AI 譯文僅供理解詩意參考。每首詩詞都有自己的專屬連結，可以直接分享給朋友；看到喜歡的詩詞或作者，點愛心就能加入「我的最愛」，不用註冊帳號。"]
      }), o("div", {
        className: "mt-4 grid gap-3 sm:grid-cols-3",
        children: [["原文・白話對照", "左右逐行對齊，一邊讀原文、一邊對照理解。"], ["生僻字注音", "難字附注音，可一鍵顯示或隱藏。"], ["詩人背景", "朝代、性別與生平風格說明，依朝代或性別瀏覽。"]].map(([C, u]) => v("div", {
          className: "rounded-[var(--radius)] bg-[var(--surface-2)]/60 px-4 py-3",
          children: [o("h3", {
            className: "font-poem font-bold",
            children: C
          }), o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: u
          })]
        }, C))
      })]
    }), v("section", {
      className: `${aa} mt-6`,
      "aria-label": f ? "查詢結果" : "最新更新",
      children: [v("div", {
        className: ga,
        children: [o("h2", {
          className: "font-poem text-xl font-bold",
          children: f ? "查詢結果" : "最新更新"
        }), h.isFetching && h.data ? o("span", {
          className: "text-sm text-[var(--dim)]",
          role: "status",
          children: "查詢中…"
        }) : h.data && o("span", {
          className: "text-sm text-[var(--dim)]",
          children: f ? `共 ${h.data.total} 首` : `共 ${h.data.total} 首，顯示最新更新的 ${h.data.poems.length} 首`
        })]
      }), h.isPending && o(le, {}), h.error && o("div", {
        className: "px-4 py-4",
        children: o(kt, {
          message: `載入失敗：${h.error.message}`
        })
      }), h.data && h.data.poems.length === 0 && o("div", {
        className: "px-4 py-4",
        children: o(ea, {
          children: f ? "查不到符合的詩，換個關鍵字或放寬條件試試。" : ft ? "目前還沒有詩。" : "目前還沒有詩，到「後台維護」新增第一首吧。"
        })
      }), o("div", {
        className: na,
        children: h.data?.poems.slice(0, b.visibleCount).map(C => o(vl, {
          poem: C,
          onOpen: u => i(u, f),
          rowId: `poem-row-${C.id}`,
          highlighted: A && C.id === n
        }, C.id))
      }), b.hasMore && h.data && o(Xa, {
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
function cx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoetName: n,
  onOpenPoet: i
}) {
  let {
      mode: l,
      selected: r
    } = e,
    s = u => a(p => ({
      ...p,
      ...u
    })),
    c = u => s({
      mode: u
    }),
    d = u => s({
      selected: u
    }),
    f = mt({
      queryKey: ["poets", t],
      staleTime: wt,
      queryFn: () => he.listPoets({
        adminToken: t
      })
    }),
    h = Fn(() => f.data?.poets ?? [], [f.data]),
    m = Fn(() => {
      if (l === "dynasty") {
        let u = ta.filter(y => h.some(x => x.dynasty === y)),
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
        label: ja(u),
        count: h.filter(p => p.gender === u).length,
        poems: h.filter(p => p.gender === u).reduce((p, y) => p + y.poemCount, 0)
      })).filter(u => u.count > 0);
    }, [l, h]),
    g = m.some(u => u.key === r) ? r : m[0]?.key ?? "",
    A = h.filter(u => l === "dynasty" ? u.dynasty === g : u.gender === g).sort((u, p) => {
      let y = u.strokes ?? 999,
        x = p.strokes ?? 999;
      return y !== x ? y - x : u.name.localeCompare(p.name, "zh-Hant");
    }),
    b = On(n === null ? null : `poet-row-${n}`, f.data),
    C = Va(A.length, `${l}:${g}`, A.findIndex(u => u.name === n));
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
      children: o(kt, {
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
          className: zf,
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
        children: A.slice(0, C.visibleCount).map(u => o(lb, {
          poet: u,
          onOpen: i,
          rowId: `poet-row-${u.name}`,
          highlighted: b && u.name === n
        }, u.name))
      }), C.hasMore && o(Xa, {
        shown: C.visibleCount,
        total: A.length,
        unit: "位",
        onClick: C.showMore
      })]
    })]
  });
}
function ux({
  name: t,
  adminToken: e,
  highlightPoemId: a,
  onOpenPoem: n,
  onBack: i,
  backLabel: l = "← 回詩人列表"
}) {
  let r = mt({
      queryKey: ["poet", t, e],
      staleTime: wt,
      queryFn: () => he.getPoet({
        name: t,
        adminToken: e
      })
    }),
    s = On(a === null ? null : `poem-row-${a}`, r.data),
    c = Va(r.data?.poems.length ?? 0, t, (r.data?.poems ?? []).findIndex(d => d.id === a));
  return v("section", {
    className: "py-6",
    children: [o("button", {
      type: "button",
      className: I,
      onClick: i,
      children: l
    }), r.isPending && o(le, {}), r.error && o("div", {
      className: "mt-4",
      children: o(kt, {
        message: r.error.message
      })
    }), r.data && v(Ht, {
      children: [v("div", {
        className: "mt-5 flex items-start gap-4",
        children: [o("div", {
          "aria-hidden": "true",
          className: "font-poem flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] text-3xl font-black text-[var(--on-accent)]",
          children: r.data.poet.firstChar || t.slice(0, 1)
        }), v("div", {
          className: "min-w-0",
          children: [v("div", {
            className: "flex items-center gap-1",
            children: [o("h1", {
              className: "font-poem min-w-0 text-3xl font-black [overflow-wrap:anywhere]",
              children: r.data.poet.name
            }), o(Xo, {
              name: r.data.poet.name,
              iconClassName: "h-6 w-6"
            })]
          }), v("div", {
            className: "mt-2 flex flex-wrap gap-1.5",
            children: [o(Pt, {
              children: r.data.poet.dynasty || "朝代未分類"
            }), o(Pt, {
              children: ja(r.data.poet.gender)
            }), v(Pt, {
              tone: "gold",
              children: ["收錄 ", r.data.poet.poemCount, " 首"]
            })]
          })]
        })]
      }), r.data.poet.note && v("div", {
        className: "mt-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: "詩人背景"
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: r.data.poet.note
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
            children: ["共 ", r.data.poems.length, " 首"]
          })]
        }), r.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "這位詩人目前還沒有作品。"
          })
        }) : o("div", {
          className: na,
          children: r.data.poems.slice(0, c.visibleCount).map(d => o(vl, {
            poem: d,
            onOpen: n,
            rowId: `poem-row-${d.id}`,
            highlighted: s && d.id === a
          }, d.id))
        }), c.hasMore && o(Xa, {
          shown: c.visibleCount,
          total: r.data.poems.length,
          unit: "首",
          onClick: c.showMore
        })]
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
    r = m => a({
      selected: m
    }),
    s = mt({
      queryKey: ["strokes", t],
      staleTime: wt,
      queryFn: () => he.browseStrokes({
        adminToken: t
      })
    }),
    c = s.data?.groups ?? [],
    d = c.find(m => m.strokes === l) ?? c[0] ?? null,
    f = Va(d?.poems.length ?? 0, String(d?.strokes ?? ""), (d?.poems ?? []).findIndex(m => m.id === n)),
    h = On(n === null ? null : `poem-row-${n}`, s.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "首字筆畫檢索"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "依詩名第一個字的筆畫數找詩，例如《靜夜思》首字「靜」16 畫。"
    }), s.isPending && o(le, {}), s.error && o(kt, {
      message: `載入失敗：${s.error.message}`
    }), s.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ea, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && o("div", {
      className: "mt-4 flex flex-wrap gap-2",
      children: c.map(m => v("button", {
        type: "button",
        onClick: () => r(m.strokes),
        "aria-pressed": d?.strokes === m.strokes,
        className: Io(d?.strokes === m.strokes),
        children: [m.strokes === null ? "未知筆畫" : `${m.strokes} 畫`, v("span", {
          className: zf,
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
      }), f.hasMore && o(Xa, {
        shown: f.visibleCount,
        total: d.poems.length,
        unit: "首",
        onClick: f.showMore
      })]
    })]
  });
}
function fx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    r = b => a({
      selected: b
    }),
    s = mt({
      queryKey: ["genres", t],
      staleTime: wt,
      queryFn: () => he.listGenres({
        adminToken: t
      })
    }),
    c = s.data?.genres ?? [],
    d = c.find(b => b.genre === l) ?? c[0] ?? null,
    f = Va(d?.poems.length ?? 0, d?.genre ?? "", (d?.poems ?? []).findIndex(b => b.id === n)),
    h = On(n === null ? null : `poem-row-${n}`, s.data),
    m = pf,
    g = Hr.filter(b => !m.includes(b)),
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
    }), s.isPending && o(le, {}), s.error && o(kt, {
      message: `載入失敗：${s.error.message}`
    }), s.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ea, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && v(Ht, {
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
              children: [b.groups.length, " 種 · 共", " ", b.groups.reduce((C, u) => C + u.poems.length, 0), " ", "首"]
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
            children: b.groups.map(C => v("button", {
              type: "button",
              onClick: () => r(C.genre),
              "aria-pressed": d?.genre === C.genre,
              className: Io(d?.genre === C.genre),
              children: [C.genre, v("span", {
                className: zf,
                children: [C.poems.length, " 首"]
              })]
            }, C.genre))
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
            onOpen: C => i(C, d.genre),
            rowId: `poem-row-${b.id}`,
            highlighted: h && b.id === n
          }, b.id))
        }), f.hasMore && o(Xa, {
          shown: f.visibleCount,
          total: d.poems.length,
          unit: "首",
          onClick: f.showMore
        })]
      })]
    })]
  });
}
function mx({
  adminToken: t,
  highlightPoemId: e,
  highlightPoetName: a,
  onOpenPoem: n,
  onOpenPoet: i,
  onBrowsePoems: l,
  onBrowsePoets: r
}) {
  let {
      poemIds: s,
      poetNames: c,
      removePoem: d,
      removePoet: f,
      pruneMissing: h
    } = Lr(),
    m = s.length > 0 || c.length > 0,
    g = mt({
      queryKey: ["favorites", s, c, t],
      staleTime: wt,
      queryFn: () => he.getFavorites({
        poemIds: s,
        poetNames: c,
        adminToken: t
      }),
      enabled: m,
      placeholderData: Ir
    }),
    A = new Map((g.data?.poems ?? []).map(S => [S.id, S])),
    b = s.map(S => A.get(S)).filter(S => S !== void 0),
    C = new Map((g.data?.poets ?? []).map(S => [S.name, S])),
    u = c.map(S => C.get(S)).filter(S => S !== void 0),
    p = g.data && !g.isFetching ? s.length - b.length + (c.length - u.length) : 0,
    y = On(e === null ? null : `poem-row-${e}`, g.data),
    x = On(a === null ? null : `poet-row-${a}`, g.data),
    E = Va(b.length, "favorite-poems", b.findIndex(S => S.id === e)),
    w = Va(u.length, "favorite-poets", u.findIndex(S => S.name === a));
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
          className: I,
          onClick: l,
          children: "去找詩"
        }), o("button", {
          type: "button",
          className: I,
          onClick: r,
          children: "看詩人列表"
        })]
      })]
    }), m && g.isPending && o(le, {}), m && g.error && v("div", {
      className: "mt-4",
      children: [o(kt, {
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
        onClick: () => h(new Set(b.map(S => S.id)), new Set(u.map(S => S.name))),
        children: "清除這些項目"
      })]
    }), m && g.data && v(Ht, {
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
          children: b.slice(0, E.visibleCount).map(S => o(vl, {
            poem: S,
            onOpen: n,
            rowId: `poem-row-${S.id}`,
            highlighted: y && S.id === e,
            trailing: o("button", {
              type: "button",
              className: `${I} text-[var(--accent)]`,
              "aria-label": `移除最愛《${S.title}》`,
              onClick: () => d(S.id),
              children: "移除"
            })
          }, S.id))
        }), E.hasMore && o(Xa, {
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
          children: u.slice(0, w.visibleCount).map(S => o(lb, {
            poet: S,
            onOpen: i,
            rowId: `poet-row-${S.name}`,
            highlighted: x && S.name === a,
            trailing: o("button", {
              type: "button",
              className: `${I} text-[var(--accent)]`,
              "aria-label": `移除最愛詩人 ${S.name}`,
              onClick: () => f(S.name),
              children: "移除"
            })
          }, S.name))
        }), w.hasMore && o(Xa, {
          shown: w.visibleCount,
          total: u.length,
          unit: "位",
          onClick: w.showMore
        })]
      })]
    })]
  });
}
function px({
  slug: t,
  onResolved: e,
  onBackHome: a
}) {
  let n = mt({
      queryKey: ["poem-link", t],
      staleTime: wt,
      queryFn: () => he.findPoemBySlug(t)
    }),
    i = n.data?.id;
  return J(() => {
    if (i !== void 0) e(i);
  }, [i]), v("section", {
    className: "py-10 text-center",
    children: [n.isPending && o(le, {}), n.error && o("div", {
      className: "mx-auto max-w-xl",
      children: o(kt, {
        message: `載入失敗：${n.error.message}`
      })
    }), n.data === null && v(Ht, {
      children: [o("h1", {
        className: "font-poem text-2xl font-black",
        children: "找不到這首詩"
      }), o("p", {
        className: "mt-2 text-sm leading-relaxed text-[var(--dim)]",
        children: "連結裡的詩名或詩人可能打錯了，或這首詩已下架。 可以回首頁用搜尋、詩人列表或筆畫檢索找找看。"
      }), o("button", {
        type: "button",
        className: `${Ut} mt-5`,
        onClick: a,
        children: "← 回首頁"
      })]
    })]
  });
}
function hx({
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
        href: Sf,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
        className: "mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--on-accent)]",
        children: "鴻雁傳書 · 寫信給站長"
      })]
    })]
  });
}
function gx({
  id: t,
  adminToken: e,
  onOpenPoet: a,
  onEdit: n,
  onOpenPoem: i,
  onBack: l,
  backLabel: r = "← 回首頁",
  showHomeButton: s = !1,
  onBackHome: c,
  onBackToAdmin: d,
  backToAdminMode: f
}) {
  let h = se(),
    [m, g] = O(20),
    [A, b] = O(!0),
    [C, u] = O(null),
    [p, y] = O(""),
    x = _t(null);
  J(() => {
    u(null), y("");
  }, [t]);
  let E = mt({
      queryKey: ["poem", t, e],
      staleTime: wt,
      queryFn: () => he.getPoem({
        id: t,
        adminToken: e
      })
    }),
    w = E.data?.poem,
    S = Vt({
      mutationFn: D => L.generateTranslation({
        id: t,
        force: D,
        adminToken: e
      }),
      onSuccess: () => {
        y(""), h.invalidateQueries({
          queryKey: ["poem", t]
        }), h.invalidateQueries({
          queryKey: ["poems"]
        });
      },
      onError: D => y(`AI 譯文產生失敗：${D.message}`)
    }),
    M = !ft && w !== void 0 && w.translation.trim() === "" && w.aiTranslation.trim() === "" && w.original.trim() !== "";
  J(() => {
    if (M && x.current !== t) x.current = t, S.mutate(!1);
  }, [M, t]);
  let _ = mt({
      queryKey: ["poet", w?.poet ?? "", e],
      staleTime: wt,
      queryFn: () => he.getPoet({
        name: w?.poet ?? "",
        adminToken: e
      }),
      enabled: w !== void 0
    }).data?.poems ?? [],
    z = _.findIndex(D => D.id === t),
    Q = z > 0 ? _[z - 1] : void 0,
    F = z >= 0 && z < _.length - 1 ? _[z + 1] : void 0;
  J(() => {
    if (!ft || !w) return;
    let D = dt(w.title).trim(),
      R = fl(w.title, w.poet),
      ot = window.location.pathname + R;
    if (window.location.pathname + window.location.search + window.location.hash !== ot) window.history.replaceState(null, "", ot);
    let Mt = `${D}・${w.poet}｜詩詞酷`,
      vt = dt(w.original).split(`
`).map(N => N.trim()).filter(Boolean).slice(0, 2).join("").slice(0, 80),
      Ne = [w.dynasty, w.genre].filter(Boolean).join("・");
    Ef({
      title: Mt,
      description: `${D}（${w.poet}${Ne ? `，${Ne}` : ""}）：${vt} 原文與白話譯文並排對照，生僻字附注音，附詩人背景說明。`,
      canonicalPath: R
    }), wf(Mt);
  }, [w]);
  let Z = (w?.original ?? "").split(`
`),
    Et = w ? w.translation.trim() ? w.translation : w.aiTranslation : "",
    ee = w?.translation.trim() ? "manual" : w?.aiTranslation.trim() ? "ai" : null,
    At = Et.split(`
`),
    ae = `${Math.round(m * (A ? 2.15 : 1.9))}px`;
  return v("section", {
    className: "py-6",
    children: [v("div", {
      className: "flex flex-wrap items-center gap-2",
      children: [d ? o("button", {
        type: "button",
        className: Ut,
        onClick: () => d(w?.poet, w?.dynasty, t),
        children: f === "poets" && w ? `← 回詩詞維護 · ${w.poet}的作品` : "← 回詩詞維護"
      }) : o("button", {
        type: "button",
        className: Ut,
        onClick: l,
        children: r
      }), s && c && o("button", {
        type: "button",
        className: I,
        onClick: c,
        children: "← 回首頁"
      }), E.data?.isAdmin && o("button", {
        type: "button",
        className: I,
        onClick: () => n(t),
        children: "編輯這首"
      })]
    }), E.isPending && o(le, {}), E.error && o("div", {
      className: "mt-4",
      children: o(kt, {
        message: E.error.message
      })
    }), w && v(Ht, {
      children: [v("div", {
        className: "mt-6 text-center",
        children: [v("div", {
          className: "flex items-center justify-center gap-1",
          children: [o("h1", {
            className: "font-poem min-w-0 text-4xl leading-snug font-black [overflow-wrap:anywhere]",
            children: o(Gf, {
              text: w.title,
              showRuby: A
            })
          }), o(_f, {
            poemId: w.id,
            title: dt(w.title),
            iconClassName: "h-7 w-7"
          })]
        }), v("div", {
          className: "mt-1 flex items-center justify-center gap-0.5",
          children: [v("button", {
            type: "button",
            onClick: () => a(w.poet, dt(w.title)),
            className: "font-poem text-lg text-[var(--dim)] underline decoration-[var(--gold)] underline-offset-4",
            "aria-label": `查看詩人 ${w.poet}`,
            children: [w.dynasty ? `${w.dynasty} · ` : "", w.poet]
          }), o(Xo, {
            name: w.poet
          })]
        }), v("div", {
          className: "mt-3 flex flex-wrap justify-center gap-1.5",
          children: [w.genre && o(Pt, {
            children: w.genre
          }), o(Pt, {
            children: ja(w.gender)
          }), w.status === "draft" && o(Pt, {
            tone: "accent",
            children: "草稿"
          }), v(Pt, {
            children: ["更新於 ", Wy(w.updatedAt)]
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
          onClick: () => b(!A),
          children: A ? "隱藏注音" : "顯示注音"
        }), E.data?.isAdmin && ee === "ai" && o("button", {
          type: "button",
          className: I,
          disabled: S.isPending,
          onClick: () => S.mutate(!0),
          children: S.isPending ? "重新產生中…" : "重新產生 AI 譯文"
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
              lineHeight: ae
            },
            children: [Z.map((D, R) => D.trim() === "" ? o("div", {
              className: "h-4"
            }, R) : o("button", {
              type: "button",
              onClick: () => u(C === R ? null : R),
              "aria-label": `原文第 ${R + 1} 行：${dt(D)}`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${C === R ? "bg-[var(--accent)]/25 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: o(Gf, {
                text: D,
                showRuby: A
              })
            }, R)), w.original.trim() === "" && o("p", {
              className: "text-base opacity-70",
              children: "（尚無原文）"
            })]
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5",
          children: [v("h2", {
            className: "font-poem flex min-h-7 flex-wrap items-center gap-2 text-sm font-bold tracking-[0.4em] text-[var(--gold)]",
            children: ["白話譯文", ee === "manual" && o(Pt, {
              tone: "gold",
              children: "自行維護"
            }), ee === "ai" && o(Pt, {
              tone: "accent",
              children: "AI 產生"
            })]
          }), S.isPending && !Et && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "這首尚無自備譯文，正在請 AI 即時產生白話譯文…"
          }), p && v("div", {
            className: "mt-4",
            children: [o(kt, {
              message: p
            }), o("button", {
              type: "button",
              className: `${I} mt-2`,
              onClick: () => S.mutate(!1),
              children: "再試一次"
            })]
          }), Et && o("div", {
            className: "mt-3",
            style: {
              fontSize: Math.max(16, m - 2),
              lineHeight: ae
            },
            children: At.map((D, R) => D.trim() === "" ? o("div", {
              className: "h-4"
            }, R) : o("button", {
              type: "button",
              onClick: () => u(C === R ? null : R),
              "aria-label": `譯文第 ${R + 1} 行`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${C === R ? "bg-[var(--accent)]/15 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: D
            }, R))
          }), ee === "ai" && w.aiGeneratedAt && v("p", {
            className: "mt-3 text-xs text-[var(--dim)]",
            children: ["AI 譯文產生於 ", Wy(w.aiGeneratedAt), "，僅供參考；後台可改為自行維護的譯文。"]
          }), !Et && !S.isPending && !p && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "尚無譯文。"
          })]
        })]
      }), w.note && v("div", {
        className: "mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [o("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: "備註"
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: w.note
        })]
      }), w.poetNote && v("div", {
        className: "mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
        children: [v("h2", {
          className: "font-poem font-bold text-[var(--gold)]",
          children: ["詩人背景 · ", w.poet]
        }), o("p", {
          className: "mt-1 leading-relaxed break-words whitespace-pre-wrap",
          children: w.poetNote
        })]
      }), v("div", {
        className: "mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--border)] pt-6",
        children: [Q && v("button", {
          type: "button",
          className: I,
          onClick: () => i(Q.id),
          "aria-label": `上一首《${Q.title}》`,
          children: ["← 上一首《", Q.title, "》"]
        }), d ? o("button", {
          type: "button",
          className: Ut,
          onClick: () => d(w.poet, w.dynasty, t),
          children: f === "poets" ? `← 回詩詞維護 · ${w.poet}的作品` : "← 回詩詞維護"
        }) : o("button", {
          type: "button",
          className: Ut,
          onClick: l,
          children: r
        }), s && c && o("button", {
          type: "button",
          className: I,
          onClick: c,
          children: "← 回首頁"
        }), F && v("button", {
          type: "button",
          className: I,
          onClick: () => i(F.id),
          "aria-label": `下一首《${F.title}》`,
          children: ["下一首《", F.title, "》→"]
        })]
      })]
    })]
  });
}
function vx({
  adminToken: t,
  setAdminToken: e,
  tab: a,
  setTab: n,
  poemsState: i,
  setPoemsState: l,
  highlightPoemId: r,
  onOpenPoem: s,
  onEdit: c
}) {
  let d = se(),
    f = mt({
      queryKey: ["adminStatus", t],
      staleTime: wt,
      queryFn: () => L.adminStatus({
        adminToken: t
      })
    });
  if (f.isPending) return o(le, {});
  if (f.error) return o("div", {
    className: "py-6",
    children: o(kt, {
      message: `後台狀態載入失敗：${f.error.message}`
    })
  });
  let {
    configured: h,
    loggedInAs: m,
    isOwner: g
  } = f.data;
  if (!m) return o(yx, {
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
        className: `${Ut} ml-auto`,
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
    }), a === "dashboard" && o(Vy, {
      adminToken: t,
      onOpenPoem: s
    }), a === "poems" && o(bx, {
      adminToken: t,
      state: i,
      setState: l,
      highlightPoemId: r,
      onOpenPoem: s,
      onEdit: c
    }), a === "poets" && o(Ax, {
      adminToken: t
    }), a === "site" && v("div", {
      className: "mt-4 space-y-4",
      children: [o(Cx, {
        adminToken: t
      }), o(Yy, {
        adminToken: t
      })]
    }), a === "account" && o(Sx, {
      adminToken: t,
      setAdminToken: e,
      isOwner: g
    })]
  });
}
function yx({
  configured: t,
  isOwner: e,
  onLoggedIn: a
}) {
  let [n, i] = O(""),
    [l, r] = O(""),
    [s, c] = O(""),
    [d, f] = O(""),
    [h, m] = O(""),
    g = Vt({
      mutationFn: () => L.setupAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    A = Vt({
      mutationFn: () => L.loginAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    b = Vt({
      mutationFn: () => L.resetAdmin({}),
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
          if (l !== s) return f("兩次輸入的密碼不一致");
          g.mutate();
        } else A.mutate();
      },
      className: "mt-5 space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      children: [v("div", {
        children: [o("label", {
          htmlFor: "admin-username",
          className: Yt,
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
          onChange: u => i(hy(u.target.value))
        })]
      }), o(Qr, {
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
        onChange: r
      }), !t && o(Qr, {
        id: "admin-confirm",
        label: "再次輸入密碼",
        fieldProps: {
          name: "password",
          minLength: 8,
          required: !0,
          maxLength: 128
        },
        autoComplete: "new-password",
        value: s,
        onChange: c
      }), o("p", {
        className: "text-xs leading-relaxed text-[var(--dim)]",
        children: "帳號最多 50 字、密碼最多 128 字；不可使用空白（帳號）、單雙引號、分號、反斜線或角括號等特殊字元，輸入時會自動移除。按密碼欄右邊的眼睛可顯示明碼確認。連續登入失敗 5 次會暫時鎖定 15 分鐘，時間到自動解除，不會永久鎖定帳號。"
      }), d && o(kt, {
        message: d
      }), o("button", {
        type: "submit",
        className: `${Ut} w-full`,
        disabled: g.isPending || A.isPending,
        children: t ? "登入後台" : "設定並登入"
      })]
    }), t && e && o("div", {
      className: "mt-6 text-center",
      children: o(jr, {
        label: "忘記密碼？由擁有者重置後台帳密",
        confirmLabel: "確定重置？舊帳密與所有登入都會失效，再按一次確認",
        className: "text-sm text-[var(--dim)] underline underline-offset-4",
        disabled: b.isPending,
        onConfirm: () => b.mutate()
      })
    })]
  });
}
function bx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i,
  onEdit: l
}) {
  let r = se(),
    {
      mode: s,
      keywordDraft: c,
      keyword: d,
      statusFilter: f,
      translationSourceFilter: h,
      searched: m,
      selectedDynasty: g,
      selectedPoet: A,
      selectedStrokes: b
    } = e,
    C = N => a(j => ({
      ...j,
      ...N
    })),
    u = N => C({
      mode: N
    }),
    p = N => C({
      keywordDraft: N
    }),
    y = N => C({
      keyword: N
    }),
    x = N => C({
      statusFilter: N
    }),
    E = N => C({
      translationSourceFilter: N
    }),
    w = N => C({
      searched: N
    }),
    S = N => C({
      selectedDynasty: N
    }),
    M = N => C({
      selectedPoet: N
    }),
    H = N => C({
      selectedStrokes: N
    }),
    [_, z] = O(""),
    Q = mt({
      queryKey: ["adminPoems", d, f, h, t],
      staleTime: wt,
      queryFn: () => L.listPoems({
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
      enabled: s === "search" && m
    }),
    F = mt({
      queryKey: ["poets", t],
      staleTime: wt,
      queryFn: () => L.listPoets({
        adminToken: t
      }),
      enabled: s === "poets"
    }),
    Z = mt({
      queryKey: ["poet", A, t],
      staleTime: wt,
      queryFn: () => L.getPoet({
        name: A,
        adminToken: t
      }),
      enabled: s === "poets" && A !== ""
    }),
    Et = mt({
      queryKey: ["strokes", t],
      staleTime: wt,
      queryFn: () => L.browseStrokes({
        adminToken: t
      }),
      enabled: s === "strokes"
    }),
    ee = Vt({
      mutationFn: N => L.deletePoem({
        id: N,
        adminToken: t
      }),
      onSuccess: () => {
        z("已刪除。"), r.invalidateQueries();
      },
      onError: N => z(`刪除失敗：${N.message}`)
    }),
    At = On(n === null ? null : `admin-poem-${n}`, [Q.data, Z.data, Et.data]),
    ae = N => h === "all" || (h === "manual" ? N.hasTranslation : h === "ai" ? !N.hasTranslation && N.hasAiTranslation : !N.hasTranslation && !N.hasAiTranslation),
    D = h === "manual" ? "自行維護" : h === "ai" ? "AI 譯文" : h === "none" ? "尚無譯文" : "",
    R = s === "search" ? Q.data?.poems ?? [] : s === "poets" ? (Z.data?.poems ?? []).filter(ae) : ((Et.data?.groups ?? []).find(N => N.strokes === b) ?? Et.data?.groups[0])?.poems.filter(ae) ?? [],
    ot = Va(R.length, `${s}:${d}:${f}:${h}:${A}:${b}`, R.findIndex(N => N.id === n)),
    Bt = N => v(Ht, {
      children: [N.slice(0, ot.visibleCount).map(j => o(vl, {
        poem: j,
        onOpen: i,
        showFavorite: !1,
        rowId: `admin-poem-${j.id}`,
        highlighted: At && j.id === n,
        trailing: v("div", {
          className: "flex shrink-0 flex-wrap gap-1 min-[520px]:flex-col min-[520px]:justify-center",
          children: [o("button", {
            type: "button",
            className: I,
            "aria-label": `編輯《${j.title}》`,
            onClick: () => l(j.id),
            children: "編輯"
          }), o(jr, {
            label: "刪除",
            confirmLabel: "確定刪除？",
            ariaLabel: `刪除《${j.title}》`,
            className: `${I} text-[var(--accent)]`,
            disabled: ee.isPending,
            onConfirm: () => ee.mutate(j.id)
          })]
        })
      }, j.id)), ot.hasMore && o(Xa, {
        shown: ot.visibleCount,
        total: N.length,
        unit: "首",
        onClick: ot.showMore
      })]
    }),
    Mt = (Et.data?.groups ?? []).map(N => ({
      ...N,
      poems: N.poems.filter(ae)
    })),
    vt = Mt.find(N => N.strokes === b) ?? Mt[0] ?? null,
    Ne = (Z.data?.poems ?? []).filter(ae);
  return v("div", {
    className: "mt-4",
    children: [o("div", {
      className: "flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "後台找詩詞方式",
      children: [["search", "關鍵字搜尋"], ["poets", "詩人列表"], ["strokes", "筆畫檢索"]].map(([N, j]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": s === N,
        onClick: () => u(N),
        className: `rounded-full px-3 py-1.5 text-sm ${s === N ? "bg-[var(--surface-2)] font-medium text-[var(--text)]" : "text-[var(--dim)]"}`,
        children: j
      }, N))
    }), v("div", {
      className: "mt-3 flex flex-wrap items-center gap-2",
      children: [o("span", {
        className: "text-sm font-medium text-[var(--text)]",
        children: "白話譯文"
      }), v("select", {
        "aria-label": "白話譯文來源篩選",
        className: `${bt} min-w-0 flex-1 basis-40 sm:w-auto sm:flex-none`,
        value: h,
        onChange: N => E(N.target.value),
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
        children: ["只顯示", h === "manual" ? "自行維護譯文" : D, "的詩詞，三種找法都適用"]
      })]
    }), _ && o("p", {
      role: "status",
      className: "mt-2 text-sm text-[var(--gold)]",
      children: _
    }), s === "search" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: $o,
        children: [o("p", {
          className: qr,
          children: "搜尋條件"
        }), v("form", {
          className: "mt-3 flex flex-wrap gap-2",
          onSubmit: N => {
            N.preventDefault(), y(c), w(!0);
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
            onChange: N => p(Rr(N.target.value))
          }), v("select", {
            "aria-label": "狀態篩選",
            className: `${bt} min-w-0 flex-1 basis-32 sm:w-auto sm:flex-none`,
            value: f,
            onChange: N => x(N.target.value),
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
            className: Ut,
            children: "搜尋"
          }), o("button", {
            type: "button",
            className: I,
            onClick: () => {
              p(""), y(""), w(!0);
            },
            children: "顯示全部"
          })]
        })]
      }), !m && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "後台一開始不載入全部詩詞，請先搜尋，或用詩人列表／筆畫檢索找詩詞再編輯。"
      }), m && Q.isPending && o(le, {}), Q.error && o(kt, {
        message: Q.error.message
      }), Q.data && v("div", {
        className: `${aa} mt-5`,
        children: [v("p", {
          className: `${ga} text-sm text-[var(--dim)]`,
          children: ["共 ", Q.data.total, " 首", h !== "all" && `（${D}）`, Q.data.total > Q.data.poems.length && `，顯示前 ${Q.data.poems.length} 首，請縮小搜尋範圍`]
        }), Q.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: Bt(Q.data.poems)
        })]
      })]
    }), s === "poets" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: $o,
        children: [o("p", {
          className: qr,
          children: "選擇朝代"
        }), F.isPending && o(le, {}), F.error && o("div", {
          className: "mt-3",
          children: o(kt, {
            message: `載入失敗：${F.error.message}`
          })
        }), F.data && (F.data.poets.length === 0 ? o("p", {
          className: "mt-3 text-sm text-[var(--dim)]",
          children: "目前還沒有詩人資料。"
        }) : o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: [...ta.filter(N => F.data.poets.some(j => j.dynasty === N)).map(N => ({
            key: N,
            label: N
          })), ...(F.data.poets.some(N => !N.dynasty) ? [{
            key: "",
            label: "未分類"
          }] : [])].map(({
            key: N,
            label: j
          }) => {
            let Te = F.data.poets.filter(ia => ia.dynasty === N);
            return v("button", {
              type: "button",
              onClick: () => {
                S(N), M("");
              },
              "aria-pressed": g === N,
              className: `rounded-[var(--radius)] border px-3 py-2 text-left ${g === N ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)]"}`,
              children: [o("span", {
                className: "font-poem font-bold",
                children: j
              }), v("span", {
                className: "ml-2 text-xs text-[var(--dim)]",
                children: [Te.length, " 位詩人 ·", " ", Te.reduce((ia, k) => ia + k.poemCount, 0), " 首"]
              })]
            }, N || "unknown");
          })
        })), g !== null && F.data && v(Ht, {
          children: [v("p", {
            className: `${qr} mt-5`,
            children: ["選擇", g || "未分類", "詩人"]
          }), o("div", {
            className: "mt-3 flex flex-wrap gap-2",
            children: F.data.poets.filter(N => N.dynasty === g).map(N => v("button", {
              type: "button",
              onClick: () => M(N.name),
              "aria-pressed": A === N.name,
              className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${A === N.name ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
              children: [N.name, v("span", {
                className: "ml-1 text-xs text-[var(--dim)]",
                children: ["收錄 ", N.poemCount, " 首"]
              })]
            }, N.name))
          })]
        })]
      }), g === null && F.data && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "先選朝代，再選該朝代的詩人，就會顯示他的詩詞。"
      }), g !== null && !A && v("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: ["已選", g || "未分類", "，請再選一位詩人查看他的詩詞。"]
      }), A && Z.isPending && o(le, {}), Z.error && o("div", {
        className: "mt-4",
        children: o(kt, {
          message: Z.error.message
        })
      }), A && Z.data && v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [v("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: [g ? `${g} · ` : "", A]
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", Ne.length, " 首", h !== "all" && `（${D}）`]
          })]
        }), Z.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "這位詩人目前還沒有詩詞。"
          })
        }) : Ne.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: Bt(Ne)
        })]
      })]
    }), s === "strokes" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: $o,
        children: [o("p", {
          className: qr,
          children: "選擇筆畫"
        }), Et.isPending && o(le, {}), o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: Mt.map(N => v("button", {
            type: "button",
            onClick: () => H(N.strokes),
            "aria-pressed": vt?.strokes === N.strokes,
            className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${vt?.strokes === N.strokes ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
            children: [N.strokes === null ? "未知筆畫" : `${N.strokes} 畫`, v("span", {
              className: "ml-1 text-xs text-[var(--dim)]",
              children: [N.poems.length, " 首"]
            })]
          }, N.strokes ?? "unknown"))
        })]
      }), vt && v("div", {
        className: `${aa} mt-5`,
        children: [v("div", {
          className: ga,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: vt.strokes === null ? "未知筆畫" : `首字 ${vt.strokes} 畫`
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", vt.poems.length, " 首", h !== "all" && `（${D}）`]
          })]
        }), vt.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ea, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: na,
          children: Bt(vt.poems)
        })]
      })]
    })]
  });
}
function Ax({
  adminToken: t
}) {
  let e = se(),
    [a, n] = O(null),
    [i, l] = O(""),
    [r, s] = O(""),
    [c, d] = O(""),
    f = mt({
      queryKey: ["poets", t],
      staleTime: wt,
      queryFn: () => L.listPoets({
        adminToken: t
      })
    }),
    h = f.data?.poets ?? [],
    m = h.filter(u => {
      if (r === "__unknown__" && u.dynasty) return !1;
      if (r && r !== "__unknown__" && u.dynasty !== r) return !1;
      if (c && u.gender !== c) return !1;
      return !0;
    }),
    g = r !== "" || c !== "",
    A = Va(m.length, `${r}:${c}`),
    b = ta.filter(u => h.some(p => p.dynasty === u)),
    C = h.filter(u => !u.dynasty).length;
  return v("div", {
    className: "mt-4",
    children: [o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "先選朝代、性別縮小範圍，再點「編輯」修改朝代、性別、背景備註或筆畫修正。"
    }), v("div", {
      className: `${$o} mt-3`,
      children: [o("p", {
        className: qr,
        children: "篩選條件"
      }), v("div", {
        className: "mt-3 grid gap-3 min-[480px]:grid-cols-2 sm:max-w-md [&>*]:min-w-0",
        children: [v("div", {
          children: [o("label", {
            htmlFor: "admin-poets-dynasty",
            className: Yt,
            children: "朝代"
          }), v("select", {
            id: "admin-poets-dynasty",
            className: bt,
            value: r,
            onChange: u => {
              s(u.target.value), n(null);
            },
            children: [v("option", {
              value: "",
              children: ["全部朝代（", h.length, " 位）"]
            }), b.map(u => v("option", {
              value: u,
              children: [u, "（", h.filter(p => p.dynasty === u).length, " 位）"]
            }, u)), C > 0 && v("option", {
              value: "__unknown__",
              children: ["未分類（", C, " 位）"]
            })]
          })]
        }), v("div", {
          children: [o("label", {
            htmlFor: "admin-poets-gender",
            className: Yt,
            children: "性別"
          }), v("select", {
            id: "admin-poets-gender",
            className: bt,
            value: c,
            onChange: u => {
              d(u.target.value), n(null);
            },
            children: [o("option", {
              value: "",
              children: "全部性別"
            }), ["male", "female", "unknown"].map(u => v("option", {
              value: u,
              children: [ja(u), "（", h.filter(p => p.gender === u).length, " 位）"]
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
            s(""), d(""), n(null);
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
      children: o(kt, {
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
            }), o(Pt, {
              children: u.dynasty || "未分類"
            }), o(Pt, {
              children: ja(u.gender)
            }), v(Pt, {
              tone: "gold",
              children: ["收錄 ", u.poemCount, " 首"]
            }), o("button", {
              type: "button",
              className: `${I} ml-auto`,
              "aria-label": `編輯詩人 ${u.name}`,
              onClick: () => n(a === u.name ? null : u.name),
              children: a === u.name ? "收起" : "編輯"
            })]
          }), u.note && a !== u.name && o("p", {
            className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
            children: u.note
          }), a === u.name && o(xx, {
            poet: u,
            adminToken: t,
            onDone: p => {
              l(p), n(null), e.invalidateQueries();
            }
          })]
        }, u.name))
      }), A.hasMore && o(Xa, {
        shown: A.visibleCount,
        total: m.length,
        unit: "位",
        onClick: A.showMore
      })]
    })]
  });
}
function xx({
  poet: t,
  adminToken: e,
  onDone: a
}) {
  let [n, i] = O(t.name),
    [l, r] = O(t.dynasty),
    [s, c] = O(t.gender),
    [d, f] = O(t.note),
    [h, m] = O(""),
    [g, A] = O(""),
    b = di(n || t.name),
    C = Vt({
      mutationFn: () => L.savePoet({
        name: t.name,
        newName: n.trim() !== t.name ? n.trim() : null,
        dynasty: l,
        gender: s,
        note: d,
        strokeOverride: h ? Number(h) : null,
        adminToken: e
      }),
      onSuccess: p => a(`已儲存詩人「${p.name}」的資料。`),
      onError: p => A(p.message)
    }),
    u = Vt({
      mutationFn: () => L.deletePoetRecord({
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
      C.mutate();
    },
    children: [v("div", {
      children: [o("label", {
        htmlFor: `poet-name-${t.name}`,
        className: Yt,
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
        className: Yt,
        children: "朝代"
      }), v("select", {
        id: `poet-dynasty-${t.name}`,
        className: bt,
        value: l,
        onChange: p => r(p.target.value),
        children: [o("option", {
          value: "",
          children: "未分類"
        }), ta.map(p => o("option", {
          value: p,
          children: p
        }, p))]
      })]
    }), v("div", {
      children: [o("label", {
        htmlFor: `poet-gender-${t.name}`,
        className: Yt,
        children: "性別"
      }), v("select", {
        id: `poet-gender-${t.name}`,
        className: bt,
        value: s,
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
        className: Yt,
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
        className: bt,
        placeholder: "留空 = 自動判斷",
        value: h,
        onChange: p => m(p.target.value)
      })]
    }), v("div", {
      className: "sm:col-span-2",
      children: [o("label", {
        htmlFor: `poet-note-${t.name}`,
        className: Yt,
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
      children: o(kt, {
        message: g
      })
    }), v("div", {
      className: "flex flex-wrap gap-2 sm:col-span-2",
      children: [o("button", {
        type: "submit",
        className: Ut,
        disabled: C.isPending,
        children: C.isPending ? "儲存中…" : "儲存詩人資料"
      }), o(jr, {
        label: "清除詩人資料",
        confirmLabel: "確定清除？作品保留，詩人回到未分類",
        className: `${I} text-[var(--accent)]`,
        disabled: u.isPending,
        onConfirm: () => u.mutate()
      })]
    })]
  });
}
function Cx({
  adminToken: t
}) {
  let e = se(),
    [a, n] = O(""),
    [i, l] = O(""),
    r = mt({
      queryKey: ["translation-coverage", t],
      staleTime: wt,
      queryFn: () => L.listPoems({
        adminToken: t,
        limit: 1000
      })
    }),
    s = r.data?.poems ?? [],
    c = s.filter(m => m.hasTranslation).length,
    d = s.filter(m => !m.hasTranslation && m.hasAiTranslation).length,
    f = s.length - c - d,
    h = Vt({
      mutationFn: async () => {
        let m = 0,
          g = 0;
        for (;;) {
          let A = await L.backfillAiTranslations({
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
    }), r.isPending ? o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "統計中…"
    }) : r.isError && !r.data ? o(kt, {
      message: `統計失敗：${r.error.message}`
    }) : r.data ? v("p", {
      className: "text-sm",
      children: ["目前共 ", r.data.total, " 首：自行維護譯文 ", c, " 首、AI 譯文", " ", d, " 首、尚無譯文 ", f, " 首。", r.dataUpdatedAt > 0 && v("span", {
        className: "text-[var(--dim)]",
        children: ["（最後更新", " ", new Date(r.dataUpdatedAt).toLocaleTimeString("zh-TW", {
          hour12: !1
        }), "）"]
      })]
    }) : null, i && o(kt, {
      message: i
    }), a && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: a
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: Ut,
        disabled: h.isPending || r.isPending || f === 0,
        onClick: () => {
          l(""), n("產生中，詩詞較多時需要幾分鐘，請勿關閉頁面…"), h.mutate();
        },
        children: h.isPending ? "產生中…" : f === 0 ? "已全部補齊" : `批次產生 ${f} 首 AI 譯文`
      }), o("button", {
        type: "button",
        className: I,
        disabled: r.isFetching,
        onClick: async () => {
          l("");
          let m = await r.refetch();
          if (m.isError) l(`更新狀態失敗：${m.error.message}`);else n(h.isPending ? "產生中…上方首數為最新狀態。" : "");
        },
        children: r.isFetching && !r.isPending ? "更新中…" : "更新譯文狀態"
      })]
    }), o("p", {
      className: "text-xs leading-relaxed text-[var(--dim)]",
      children: "批次產生進行中時，按「更新譯文狀態」即可查看最新首數，不必重新整理頁面，也不會跳回首頁或需要重新登入後台。"
    })]
  });
}
function Sx({
  adminToken: t,
  setAdminToken: e,
  isOwner: a
}) {
  let n = se(),
    [i, l] = O(""),
    [r, s] = O(""),
    [c, d] = O(""),
    [f, h] = O(""),
    [m, g] = O(""),
    A = Vt({
      mutationFn: () => L.changeAdminPassword({
        adminToken: t,
        currentPassword: i,
        newPassword: r
      }),
      onSuccess: C => {
        e(C.token), l(""), s(""), d(""), g("密碼已變更，其他裝置的登入已失效。"), h("");
      },
      onError: C => h(C.message)
    }),
    b = Vt({
      mutationFn: () => L.logoutAdmin({
        adminToken: t
      }),
      onSuccess: () => {
        e(""), n.invalidateQueries();
      },
      onError: C => h(C.message)
    });
  return v("div", {
    className: "mt-4 max-w-md space-y-6",
    children: [v("form", {
      className: "space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      onSubmit: C => {
        if (C.preventDefault(), !i) return h("請輸入目前密碼");
        if (r.length < 8) return h("新密碼至少需要 8 個字元");
        if (r !== c) return h("兩次輸入的新密碼不一致");
        A.mutate();
      },
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "變更密碼"
      }), o(Qr, {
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
      }), o(Qr, {
        id: "new-password",
        label: "新密碼",
        fieldProps: {
          name: "newPassword",
          minLength: 8,
          required: !0,
          maxLength: 128
        },
        autoComplete: "new-password",
        value: r,
        onChange: s
      }), o(Qr, {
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
      }), f && o(kt, {
        message: f
      }), m && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: m
      }), o("button", {
        type: "submit",
        className: Ut,
        disabled: A.isPending,
        children: "變更密碼"
      })]
    }), v("div", {
      className: "border-t border-[var(--border)] pt-4",
      children: [o("button", {
        type: "button",
        className: I,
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
function ib(t) {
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
function wx(t, e) {
  let a = window.getComputedStyle(t),
    n = document.createElement("div"),
    i = ["direction", "boxSizing", "width", "height", "overflowX", "overflowY", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "borderStyle", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "fontStyle", "fontVariant", "fontWeight", "fontStretch", "fontSize", "fontSizeAdjust", "lineHeight", "fontFamily", "textAlign", "textTransform", "textIndent", "textDecoration", "letterSpacing", "wordSpacing", "tabSize"];
  for (let s of i) __tunnel.setStyle(n, s, a[s]);
  __tunnel.setStyle(n, "position", "absolute"), __tunnel.setStyle(n, "visibility", "hidden"), __tunnel.setStyle(n, "whiteSpace", "pre-wrap"), __tunnel.setStyle(n, "wordWrap", "break-word"), __tunnel.setStyle(n, "top", "0"), __tunnel.setStyle(n, "left", "-9999px"), n.textContent = t.value.substring(0, e);
  let l = document.createElement("span");
  l.textContent = t.value.substring(e) || ".", n.appendChild(l), document.body.appendChild(n);
  let r = {
    top: l.offsetTop + Number.parseInt(a.borderTopWidth || "0", 10),
    left: l.offsetLeft + Number.parseInt(a.borderLeftWidth || "0", 10),
    lineHeight: Number.parseFloat(a.lineHeight) || 24
  };
  return document.body.removeChild(n), r;
}
function Ex({
  id: t,
  adminToken: e,
  onDone: a,
  onCancel: n
}) {
  let i = mt({
    queryKey: ["poem", t, e],
    staleTime: wt,
    queryFn: () => L.getPoem({
      id: t ?? 0,
      adminToken: e
    }),
    enabled: t !== null
  });
  if (t !== null && i.isPending) return o(le, {});
  if (t !== null && i.error) return v("div", {
    className: "py-6",
    children: [o(kt, {
      message: i.error.message
    }), o("button", {
      type: "button",
      className: `${I} mt-3`,
      onClick: n,
      children: "回後台"
    })]
  });
  return o(Bx, {
    id: t,
    initial: i.data?.poem ?? null,
    adminToken: e,
    onDone: a,
    onCancel: n
  });
}
function Bx({
  id: t,
  initial: e,
  adminToken: a,
  onDone: n,
  onCancel: i
}) {
  let l = se(),
    [r, s] = O(e?.title ?? ""),
    [c, d] = O(e?.poet ?? ""),
    [f, h] = O(e?.dynasty ?? ""),
    [m, g] = O(e?.gender ?? "unknown"),
    [A, b] = O(e?.poetNote ?? ""),
    [C, u] = O(e?.genre ?? ""),
    [p, y] = O(e !== null),
    [x, E] = O(e?.status ?? "published"),
    [w, S] = O(e?.original ?? ""),
    [M, H] = O(e?.translation ?? ""),
    [_, z] = O("manual"),
    [Q, F] = O(e?.note ?? ""),
    [Z, Et] = O(e?.titleStrokeOverride ? String(e.titleStrokeOverride) : ""),
    [ee, At] = O(""),
    [ae, D] = O(""),
    [R, ot] = O(!1),
    [Bt, Mt] = O(null),
    vt = _t(null),
    Ne = _t(null),
    [N, j] = O(null),
    Te = () => {
      let T = vt.current;
      if (!T) return;
      let {
        selectionStart: at,
        selectionEnd: et
      } = T;
      if (at === et) {
        j(null);
        return;
      }
      let ve = T.value.slice(at, et),
        re = ve.trim();
      if (!(/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(re) || !("error" in ib(re)))) {
        j(null);
        return;
      }
      let Dt = T.getBoundingClientRect(),
        ke = wx(T, at),
        Ia = Dt.left + ke.left - T.scrollLeft,
        $e = Dt.top + ke.top - T.scrollTop;
      if ($e < Dt.top - ke.lineHeight || $e > Dt.bottom || $e < 0 || $e > window.innerHeight) {
        j(null);
        return;
      }
      let Wt = 110,
        Gn = Math.min(Math.max(Ia, Wt + 8), window.innerWidth - Wt - 8),
        Zo = $e > 72 ? $e - 52 : $e + ke.lineHeight + 8;
      ct(), j({
        start: at,
        end: et,
        text: ve,
        left: Gn,
        top: Zo
      });
    },
    ia = _t(Te);
  ia.current = Te;
  let k = _t(null),
    ct = () => {
      if (k.current !== null) window.clearTimeout(k.current), k.current = null;
    };
  J(() => {
    let T = () => {
      if (document.activeElement === vt.current) ia.current();
    };
    return document.addEventListener("selectionchange", T), window.addEventListener("scroll", T, !0), window.addEventListener("resize", T), () => {
      document.removeEventListener("selectionchange", T), window.removeEventListener("scroll", T, !0), window.removeEventListener("resize", T);
    };
  }, []);
  let $a = _t(e?.poet ?? ""),
    la = mt({
      queryKey: ["poets", a],
      staleTime: wt,
      queryFn: () => L.listPoets({
        adminToken: a
      })
    }).data?.poets ?? [];
  J(() => {
    let T = c.trim();
    if (!T || $a.current === T) return;
    let at = la.find(et => et.name === T);
    if (at) $a.current = T, h(at.dynasty), g(at.gender), b(at.note), D(`已帶入詩人「${T}」的資料：${at.dynasty || "朝代未分類"} · ${ja(at.gender)}，可再修改。`);
  }, [c, la]);
  let Ot = Fn(() => Ay(r, w), [r, w]);
  J(() => {
    if (!p && Ot) u(Ot);
  }, [Ot, p]);
  let va = di(r),
    Ve = w.split(`
`).filter(T => T.trim()).length,
    _n = M.split(`
`).filter(T => T.trim()).length,
    pi = Vt({
      mutationFn: () => L.savePoem({
        id: t,
        adminToken: a,
        title: r.trim(),
        poet: c.trim(),
        genre: C.trim(),
        status: x,
        original: w,
        translation: M,
        translationSource: _,
        note: Q,
        titleStrokeOverride: Z ? Number(Z) : null,
        poetDynasty: f,
        poetGender: m,
        poetNote: A
      }),
      onSuccess: T => {
        l.invalidateQueries(), n(T.id);
      },
      onError: T => At(`儲存失敗：${T.message}`)
    }),
    Xe = Vt({
      mutationFn: () => L.deletePoem({
        id: t ?? 0,
        adminToken: a
      }),
      onSuccess: () => {
        l.invalidateQueries(), n(null);
      },
      onError: T => At(`刪除失敗：${T.message}`)
    }),
    Hn = (T, at, et, ve, re) => {
      let Lt = `[${et}|${ve}]`;
      S(Dt => Dt.slice(T, at) === re ? Dt.slice(0, T) + Lt + Dt.slice(at) : Dt), At(""), j(null), D(`已標註「${et}」的注音「${ve}」，生成 ${Lt}。`), requestAnimationFrame(() => {
        let Dt = vt.current;
        if (!Dt) return;
        Dt.focus();
        let ke = T + Lt.length;
        Dt.setSelectionRange(ke, ke);
      });
    },
    hi = async T => {
      let at = vt.current;
      if (!at || R) return;
      let et = T?.start ?? at.selectionStart,
        ve = T?.end ?? at.selectionEnd;
      if (et === ve) {
        At("請先在原文中選取反白一個詞（例如：漢中），再按「標註選取文字」。");
        return;
      }
      let re = w.slice(et, ve);
      if (T && re !== T.text) {
        j(null), At("原文已變更，請重新選取要標註的詞。");
        return;
      }
      let Lt = re.trim(),
        Dt = ib(Lt);
      if (!("error" in Dt)) {
        let Wt = re.indexOf(Lt);
        Hn(et + Wt, et + Wt + Lt.length, Dt.base, Dt.reading, Lt);
        return;
      }
      if (!/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(Lt)) {
        At("請選取純漢字的詞（例如：漢中），或選取已手打的「漢字＋注音」（例如：鸛ㄍㄨㄢˋ）。");
        return;
      }
      let ke = w.lastIndexOf(`
`, et - 1) + 1,
        Ia = w.indexOf(`
`, ve),
        $e = w.slice(ke, Ia === -1 ? w.length : Ia);
      ot(!0), At(""), D(`正在為「${Lt}」產生注音…`);
      try {
        let Wt = await L.generateZhuyin({
          text: Lt,
          context: $e,
          adminToken: a
        });
        if (vt.current && w.slice(et, ve) !== re) {
          j(null), At("原文已變更，請重新選取要標註的詞。"), D("");
          return;
        }
        let Gn = re.indexOf(Lt);
        Hn(et + Gn, et + Gn + Lt.length, Wt.text, Wt.zhuyin, Lt);
      } catch (Wt) {
        j(null), D(""), At(Wt instanceof Error ? Wt.message : "注音產生失敗，請再試一次。");
      } finally {
        ot(!1);
      }
    },
    ya = () => {
      j(null), S(dt(w)), D("已清除原文中的全部注音標記。");
    },
    Kr = () => {
      if (e?.aiTranslation) H(e.aiTranslation), z("ai"), D("已把 AI 譯文填入欄位，來源標示為 AI 產生，儲存後仍是 AI 譯文；若大幅改寫，可在譯文欄位下方改選「自行維護」再儲存。");
    },
    Rn = Vt({
      mutationFn: T => L.generateFormTranslation({
        title: T.title.trim(),
        poet: T.poet.trim(),
        genre: T.genre.trim(),
        original: T.original,
        adminToken: a
      }),
      onSuccess: (T, at) => {
        H(T.translation), z("ai");
        let et = (vt.current?.value ?? at.original) !== at.original || (Ne.current?.value ?? at.translation) !== at.translation;
        Mt({
          kind: "info",
          text: et ? `已取得 AI 白話譯文（${T.lineCount} 行）並填入上方欄位；產生期間原文或譯文有更動，請對照檢查後再儲存。來源已標示為 AI 產生，儲存後仍是 AI 譯文。` : `已取得 AI 白話譯文（${T.lineCount} 行）並填入上方欄位，請檢查後再儲存；來源已標示為 AI 產生，儲存後仍是 AI 譯文，不會變成自備譯文。`
        });
      },
      onError: T => Mt({
        kind: "error",
        text: `取得 AI 白話譯文失敗：${T.message}`
      })
    }),
    Yr = () => {
      if (Rn.isPending) return;
      if (!w.replace(/<br\s*\/?>/gi, "").trim()) {
        Mt({
          kind: "error",
          text: "請先貼上原文，再取得 AI 白話譯文。"
        }), vt.current?.focus();
        return;
      }
      Mt({
        kind: "info",
        text: "正在依目前原文產生 AI 白話譯文，長詩可能需要一點時間…"
      }), Rn.mutate({
        title: r,
        poet: c,
        genre: C,
        original: w,
        translation: M
      });
    };
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black [overflow-wrap:anywhere]",
      children: t === null ? "新增詩詞" : `編輯《${dt(e?.title ?? "")}》`
    }), v("form", {
      className: "mt-5 space-y-4",
      onSubmit: T => {
        if (T.preventDefault(), !r.trim()) return At("請輸入詩名");
        if (!c.trim()) return At("請輸入詩人");
        At(""), pi.mutate();
      },
      children: [v("div", {
        className: "grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          children: [o("label", {
            htmlFor: "poem-title",
            className: Yt,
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
            value: r,
            onChange: T => s(T.target.value)
          }), o("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: "同一位詩人已有同名詩作時視為重複，不會新增；同題組詩請加「·其一」「·其二」區別。"
          })]
        }), v("div", {
          children: [o("label", {
            htmlFor: "poem-genre",
            className: Yt,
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
              value: C,
              onChange: T => {
                u(T.target.value), y(!0);
              }
            }), o("datalist", {
              id: "genre-options",
              children: Hr.map(T => o("option", {
                value: T
              }, T))
            }), o("button", {
              type: "button",
              className: `${I} shrink-0`,
              onClick: () => {
                if (Ot) u(Ot), y(!1), D(`已依原文判斷種類為「${Ot}」。`);else D("目前原文不足以判斷種類，請先貼上原文。");
              },
              children: "自動判斷"
            })]
          }), v("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: ["貼上原文後自動判斷，可修改；詞依字數分小令（58 字以內）、中調（59–90 字）、長調（91 字以上）。", Ot && C !== Ot && `依原文判斷為「${Ot}」，目前填的是「${C || "（空白）"}」。`]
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
              className: Yt,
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
              onChange: T => d(T.target.value)
            }), o("datalist", {
              id: "poet-options",
              children: la.map(T => v("option", {
                value: T.name,
                children: [T.dynasty, " · ", ja(T.gender)]
              }, T.name))
            }), o("p", {
              className: "mt-1 text-xs text-[var(--dim)]",
              children: "輸入既有詩人會自動帶入朝代、性別。"
            })]
          }), v("div", {
            children: [o("label", {
              htmlFor: "poem-dynasty",
              className: Yt,
              children: "朝代"
            }), v("select", {
              id: "poem-dynasty",
              className: bt,
              value: f,
              onChange: T => h(T.target.value),
              children: [o("option", {
                value: "",
                children: "未分類"
              }), ta.map(T => o("option", {
                value: T,
                children: T
              }, T))]
            })]
          }), v("div", {
            children: [o("label", {
              htmlFor: "poem-gender",
              className: Yt,
              children: "性別"
            }), v("select", {
              id: "poem-gender",
              className: bt,
              value: m,
              onChange: T => g(T.target.value),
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
            className: Yt,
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
            onChange: T => b(T.target.value)
          })]
        })]
      }), v("div", {
        className: "grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [o("div", {
            className: eb,
            children: v("label", {
              htmlFor: "poem-original",
              className: "min-w-0 text-sm font-medium",
              children: ["原文（", Ve, " 行）"]
            })
          }), o("textarea", {
            id: "poem-original",
            ref: vt,
            ...{
              name: "original",
              maxLength: 30000
            },
            className: `${bt} font-poem h-72 leading-loose`,
            placeholder: `一行一句貼上原文，例如：
床前明月光，
疑是地上霜。`,
            value: w,
            onChange: T => {
              if (S(T.target.value), j(null), !Rn.isPending) Mt(null);
            },
            onSelect: Te,
            onMouseUp: Te,
            onKeyUp: Te,
            onScroll: Te,
            onTouchEnd: () => {
              window.setTimeout(() => ia.current(), 50);
            },
            onBlur: T => {
              if (R) return;
              if (T.relatedTarget instanceof HTMLElement && T.relatedTarget.dataset.selectionToolbar) return;
              ct(), k.current = window.setTimeout(() => {
                k.current = null, j(null);
              }, 350);
            }
          }), o("p", {
            className: "mt-2 text-xs text-[var(--dim)]",
            children: "反白選取原文中的一個詞，選取處旁會浮出標註按鈕，按下就自動產生注音，不必捲到下方。"
          }), N && o("div", {
            className: "fixed z-50 -translate-x-1/2",
            style: {
              left: N.left,
              top: N.top
            },
            children: o("button", {
              type: "button",
              "data-selection-toolbar": "true",
              "aria-label": `標註選取文字「${N.text.trim()}」`,
              className: `${Ut} text-sm whitespace-nowrap shadow-lg`,
              disabled: R,
              onPointerDown: ct,
              onMouseDown: T => T.preventDefault(),
              onClick: () => void hi({
                start: N.start,
                end: N.end,
                text: N.text
              }),
              children: R ? "產生注音中…" : `標註「${N.text.trim().length > 6 ? `${N.text.trim().slice(0, 6)}…` : N.text.trim()}」`
            })
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [v("div", {
            className: eb,
            children: [v("label", {
              htmlFor: "poem-translation",
              className: "min-w-0 text-sm font-medium",
              children: ["白話譯文（", _ === "ai" && M.trim() ? "AI 產生" : "自行維護", "，", _n, " 行）"]
            }), o("div", {
              className: "flex flex-wrap justify-end gap-2",
              children: Rn.isPending ? o("button", {
                type: "button",
                className: `${Ut} text-sm whitespace-nowrap`,
                disabled: !0,
                children: "產生譯文中…"
              }) : M.trim() ? o(jr, {
                label: "取得 AI 白話譯文",
                confirmLabel: "再按一次取代目前譯文",
                className: `${Ut} text-sm whitespace-nowrap`,
                onConfirm: Yr
              }) : o("button", {
                type: "button",
                className: `${Ut} text-sm whitespace-nowrap`,
                onClick: Yr,
                children: "取得 AI 白話譯文"
              })
            })]
          }), o("textarea", {
            id: "poem-translation",
            ref: Ne,
            ...{
              name: "translation",
              maxLength: 30000
            },
            className: `${bt} h-72 leading-loose`,
            placeholder: "自己撰寫的譯文直接填這裡；或按上方「取得 AI 白話譯文」依目前原文產生譯文填入，儲存後仍標示 AI 譯文。留空時，讀者在檢索後會看到 AI 即時產生的白話譯文。",
            value: M,
            onChange: T => {
              if (H(T.target.value), !T.target.value.trim()) z("manual");
            }
          }), M.trim() && v("div", {
            className: "mt-2 flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "text-sm text-[var(--dim)]",
              children: "譯文來源："
            }), o("button", {
              type: "button",
              "aria-pressed": _ === "manual",
              className: _ === "manual" ? `${Ut} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => z("manual"),
              children: "自行維護"
            }), o("button", {
              type: "button",
              "aria-pressed": _ === "ai",
              className: _ === "ai" ? `${Ut} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => z("ai"),
              children: "AI 產生"
            }), o("span", {
              className: "text-xs text-[var(--dim)]",
              children: _ === "ai" ? "儲存後標示 AI 譯文；若已大幅改寫成自己的譯文，請改選自行維護。" : "儲存後標示自備譯文；若內容是從 AI 取得的，請改選 AI 產生。"
            })]
          }), Bt && o("p", {
            role: Bt.kind === "error" ? "alert" : "status",
            className: `mt-2 text-sm ${Bt.kind === "error" ? "text-[var(--accent)]" : "text-[var(--gold)]"}`,
            children: Bt.text
          })]
        })]
      }), Ve > 0 && _n > 0 && Ve !== _n && v("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: ["原文 ", Ve, " 行、譯文 ", _n, " ", "行，行數不同，逐行對照時可能錯位。"]
      }), e?.aiTranslation && !M.trim() && v("div", {
        className: "flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: "這首目前顯示的是 AI 產生的譯文。"
        }), o("button", {
          type: "button",
          className: I,
          onClick: Kr,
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
            className: Ut,
            disabled: R,
            onClick: () => void hi(),
            children: R ? "產生注音中…" : "標註選取文字"
          }), o("button", {
            type: "button",
            className: I,
            onClick: ya,
            children: "清除全部注音"
          })]
        }), w.includes("[") && v("div", {
          className: "on-ink-panel font-poem mt-3 rounded-[var(--radius)] bg-[var(--ink-panel)] p-4 leading-[2.15] text-[var(--ink-panel-text)] [overflow-wrap:anywhere]",
          children: [o("p", {
            className: "mb-1 text-xs tracking-[0.3em] text-[var(--gold)]",
            children: "預覽"
          }), w.split(`
`).map((T, at) => o("div", {
            children: o(Gf, {
              text: T || " "
            })
          }, at))]
        })]
      }), v("div", {
        className: "grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "flex flex-col",
          children: [o("label", {
            htmlFor: "poem-note",
            className: Yt,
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
            value: Q,
            onChange: T => F(T.target.value)
          })]
        }), v("div", {
          className: "space-y-4",
          children: [v("div", {
            children: [o("label", {
              htmlFor: "poem-status",
              className: Yt,
              children: "狀態"
            }), v("select", {
              id: "poem-status",
              className: bt,
              value: x,
              onChange: T => E(T.target.value),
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
              className: Yt,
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
              className: bt,
              placeholder: "留空 = 自動判斷",
              value: Z,
              onChange: T => Et(T.target.value)
            })]
          })]
        })]
      }), ae && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: ae
      }), ee && o(kt, {
        message: ee
      }), v("div", {
        className: "flex flex-wrap gap-2 pb-safe",
        children: [o("button", {
          type: "submit",
          className: Ut,
          disabled: pi.isPending,
          children: pi.isPending ? "儲存中…" : t === null ? "新增詩詞" : "儲存修改"
        }), o("button", {
          type: "button",
          className: I,
          onClick: i,
          children: "取消"
        }), t !== null && o(jr, {
          label: "刪除這首",
          confirmLabel: "確定刪除？無法復原，再按一次",
          className: `${I} ml-auto text-[var(--accent)]`,
          disabled: Xe.isPending,
          onConfirm: () => Xe.mutate()
        })]
      })]
    })]
  });
}
var sb = document.querySelector("[data-generated-space-root]");
if (!sb) throw Error("missing generated space root element");
df(sb).render(o(uc, {
  children: o(mc, {
    client: ye,
    children: o("div", {
      className: "hatch-space-root",
      "data-hatch-space-root": !0,
      children: o(rb, {})
    })
  })
}));

})();
