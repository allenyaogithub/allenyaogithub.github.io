;(function () {

var tb = Object.defineProperty;
var eb = (t, e, a) => {
  for (var n in e) tb(t, n, {
    get: e[n],
    set: a[n],
    enumerable: !0,
    configurable: !0
  });
};
var Gn = {};
eb(Gn, {
  unstable_now: () => We,
  unstable_IdlePriority: () => lr,
  unstable_ImmediatePriority: () => sr,
  unstable_LowPriority: () => rr,
  unstable_NormalPriority: () => Rn,
  unstable_Profiling: () => Pm,
  unstable_UserBlockingPriority: () => or,
  unstable_cancelCallback: () => cr,
  unstable_forceFrameRate: () => tp,
  unstable_getCurrentPriorityLevel: () => ur,
  unstable_next: () => ep,
  unstable_requestPaint: () => dr,
  unstable_runWithPriority: () => ap,
  unstable_scheduleCallback: () => Un,
  unstable_shouldYield: () => fr,
  unstable_wrapCallback: () => np
}, {
  unstable_now: DC => We = DC,
  unstable_IdlePriority: DC => lr = DC,
  unstable_ImmediatePriority: DC => sr = DC,
  unstable_LowPriority: DC => rr = DC,
  unstable_NormalPriority: DC => Rn = DC,
  unstable_Profiling: DC => Pm = DC,
  unstable_UserBlockingPriority: DC => or = DC,
  unstable_cancelCallback: DC => cr = DC,
  unstable_forceFrameRate: DC => tp = DC,
  unstable_getCurrentPriorityLevel: DC => ur = DC,
  unstable_next: DC => ep = DC,
  unstable_requestPaint: DC => dr = DC,
  unstable_runWithPriority: DC => ap = DC,
  unstable_scheduleCallback: DC => Un = DC,
  unstable_shouldYield: DC => fr = DC,
  unstable_wrapCallback: DC => np = DC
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
var ab = class extends De {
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
  mi = new ab();
var nb = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
  },
  ib = class {
    #t = nb;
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
  ia = new ib();
function zf(t) {
  setTimeout(t, 0);
}
var Wo = typeof window > "u" || "Deno" in globalThis;
function xt() {}
function Uf(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function gl(t) {
  return typeof t === "number" && t >= 0 && t !== 1 / 0;
}
function js(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function Ie(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function ae(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function Ks(t, e) {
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
function Qs(t, e) {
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
var lb = Object.prototype.hasOwnProperty;
function Xo(t, e, a = 0) {
  if (t === e) return t;
  if (a > 500) return e;
  let n = Gf(t) && Gf(e);
  if (!n && !(Io(t) && Io(e))) return e;
  let l = (n ? t : Object.keys(t)).length,
    s = n ? e : Object.keys(e),
    r = s.length,
    c = n ? Array(r) : {},
    d = 0;
  for (let f = 0; f < r; f++) {
    let p = n ? f : s[f],
      m = t[p],
      g = e[p];
    if (m === g) {
      if (c[p] = m, n ? f < l : lb.call(t, p)) d++;
      continue;
    }
    if (m === null || g === null || typeof m !== "object" || typeof g !== "object") {
      c[p] = g;
      continue;
    }
    let x = Xo(m, g, a + 1);
    if (c[p] = x, x === m) d++;
  }
  return l === r && d === l ? t : c;
}
function pi(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let a in t) if (t[a] !== e[a]) return !1;
  return !0;
}
function Gf(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function Io(t) {
  if (!Rf(t)) return !1;
  let e = t.constructor;
  if (e === void 0) return !0;
  let a = e.prototype;
  if (!Rf(a)) return !1;
  if (!a.hasOwnProperty("isPrototypeOf")) return !1;
  if (Object.getPrototypeOf(t) !== Object.prototype) return !1;
  return !0;
}
function Rf(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Ff(t) {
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
function Lf(t, e, a = 0) {
  let n = [e, ...t];
  return a && n.length > a ? n.slice(0, -1) : n;
}
var Va = Symbol();
function Ys(t, e) {
  if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
  if (!t.queryFn || t.queryFn === Va) return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
  return t.queryFn;
}
function hi(t, e) {
  if (typeof t === "function") return t(...e);
  return !!t;
}
function qf(t, e, a) {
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
var jf = zf;
function sb() {
  let t = [],
    e = 0,
    a = r => {
      r();
    },
    n = r => {
      r();
    },
    i = jf,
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
var W = sb();
var rb = class extends De {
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
  gi = new rb();
function ob(t) {
  return Math.min(1000 * 2 ** t, 30000);
}
function $o(t) {
  return (t ?? "online") === "online" ? gi.isOnline() : !0;
}
var Vs = class extends Error {
  constructor(t) {
    super("CancelledError");
    this.revert = t?.revert, this.silent = t?.silent;
  }
};
function Zs(t) {
  let e = !1,
    a = 0,
    n,
    i = bl(),
    l = () => i.status !== "pending",
    s = A => {
      if (!l()) {
        let b = new Vs(A);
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
    p = A => {
      if (!l()) n?.(), i.resolve(A);
    },
    m = A => {
      if (!l()) n?.(), i.reject(A);
    },
    g = () => new Promise(A => {
      n = b => {
        if (l() || d()) A(b);
      }, t.onPause?.();
    }).then(() => {
      if (n = void 0, !l()) t.onContinue?.();
    }),
    x = () => {
      if (l()) return;
      let A,
        b = a === 0 ? t.initialPromise : void 0;
      try {
        A = b ?? t.fn();
      } catch (u) {
        A = Promise.reject(u);
      }
      Promise.resolve(A).then(p).catch(u => {
        if (l()) return;
        let h = t.retry ?? (sa.isServer() ? 0 : 3),
          y = t.retryDelay ?? ob,
          w = typeof y === "function" ? y(a, u) : y,
          C = h === !0 || typeof h === "number" && a < h || typeof h === "function" && h(a, u);
        if (e || !C) {
          m(u);
          return;
        }
        a++, t.onFail?.(a, u), Ff(w).then(() => d() ? void 0 : g()).then(() => {
          if (e) m(u);else x();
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
      if (f()) x();else g().then(x);
      return i;
    }
  };
}
var Is = class {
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
function Qf(t) {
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
            p = x => {
              qf(x, () => e.signal, () => f = !0);
            },
            m = Ys(e.options, e.fetchOptions),
            g = async (x, A, b) => {
              if (f) return Promise.reject(e.signal.reason);
              if (A == null && x.pages.length) return Promise.resolve(x);
              let h = (() => {
                  let S = {
                    client: e.client,
                    queryKey: e.queryKey,
                    pageParam: A,
                    direction: b ? "backward" : "forward",
                    meta: e.options.meta
                  };
                  return p(S), S;
                })(),
                y = await m(h),
                {
                  maxPages: w
                } = e.options,
                C = b ? Lf : Hf;
              return {
                pages: C(x.pages, y, w),
                pageParams: C(x.pageParams, A, w)
              };
            };
          if (i && l.length) {
            let x = i === "backward",
              A = x ? cb : Kf,
              b = {
                pages: l,
                pageParams: s
              },
              u = A(n, b);
            r = await g(b, u, x);
          } else {
            let x = t ?? l.length;
            do {
              let A = c === 0 ? s[0] ?? n.initialPageParam : Kf(n, r);
              if (c > 0 && A == null) break;
              r = await g(r, A), c++;
            } while (c < x);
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
function Kf(t, {
  pages: e,
  pageParams: a
}) {
  let n = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
}
function cb(t, {
  pages: e,
  pageParams: a
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
}
var Zf = class extends Is {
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
    this.#s = !1, this.#r = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#l = t.client, this.#n = this.#l.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = Vf(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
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
      let e = Vf(this.options);
      if (e.data !== void 0) this.setState(Yf(e.data, e.dataUpdatedAt)), this.#e = e;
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
    return !js(this.state.dataUpdatedAt, t);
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
        let c = Ys(this.options, e),
          f = (() => {
            let p = {
              client: this.#l,
              queryKey: this.queryKey,
              meta: this.meta
            };
            return n(p), p;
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
    if ((this.#t === "infinite" ? Qf(this.options.pages) : this.options.behavior)?.onFetch(s, this), this.#a = this.state, this.state.fetchStatus === "idle" || this.state.fetchMeta !== s.fetchOptions?.meta) this.#o({
      type: "fetch",
      meta: s.fetchOptions?.meta
    });
    this.#i = Zs({
      initialPromise: e?.initialPromise,
      fn: s.fetchFn,
      onCancel: c => {
        if (c instanceof Vs && c.revert) this.setState({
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
      if (c instanceof Vs) {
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
            ...Yf(t.data, t.dataUpdatedAt),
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
function Yf(t, e) {
  return {
    data: t,
    dataUpdatedAt: e ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function Vf(t) {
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
      if (this.#e.addObserver(this), If(this.#e, this.options)) this.#m();else this.updateResult();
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
    if (n && Wf(this.#e, a, this.options, e)) this.#m();
    if (this.updateResult(), n && (this.#e !== a || ae(this.options.enabled, this.#e) !== ae(e.enabled, this.#e) || Ie(this.options.staleTime, this.#e) !== Ie(e.staleTime, this.#e))) this.#g();
    let i = this.#v();
    if (n && (this.#e !== a || ae(this.options.enabled, this.#e) !== ae(e.enabled, this.#e) || i !== this.#c)) this.#y(i);
  }
  getOptimisticResult(t) {
    let e = this.#t.getQueryCache().build(this.#t, t),
      a = this.createResult(e, t);
    if (db(this, a)) this.#n = a, this.#i = this.options, this.#l = this.#e.state;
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
    let a = js(this.#n.dataUpdatedAt, t) + 1;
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
      p = !1,
      m;
    if (e._optimisticResults) {
      let N = this.hasListeners(),
        G = !N && If(t, e),
        M = N && Wf(t, a, e, n);
      if (G || M) f = {
        ...f,
        ...Po(d.data, t.options)
      };
      if (e._optimisticResults === "isRestoring") f.fetchStatus = "idle";
    }
    let {
      error: g,
      errorUpdatedAt: x,
      status: A
    } = f;
    m = f.data;
    let b = !1;
    if (e.placeholderData !== void 0 && m === void 0 && A === "pending") {
      let N;
      if (i?.isPlaceholderData && e.placeholderData === s?.placeholderData) N = i.data, b = !0;else N = typeof e.placeholderData === "function" ? e.placeholderData(this.#p?.state.data, this.#p) : e.placeholderData;
      if (N !== void 0) A = "success", m = yl(i?.data, N, e), p = !0;
    }
    if (e.select && m !== void 0 && !b) if (i && m === l?.data && e.select === this.#u) m = this.#o;else try {
      this.#u = e.select, m = e.select(m), m = yl(i?.data, m, e), this.#o = m, this.#s = null;
    } catch (N) {
      this.#s = N;
    }
    if (this.#s) g = this.#s, m = this.#o, x = Date.now(), A = "error";
    let u = f.fetchStatus === "fetching",
      h = A === "pending",
      y = A === "error",
      w = h && u,
      C = m !== void 0,
      E = {
        status: A,
        fetchStatus: f.fetchStatus,
        isPending: h,
        isSuccess: A === "success",
        isError: y,
        isInitialLoading: w,
        isLoading: w,
        data: m,
        dataUpdatedAt: f.dataUpdatedAt,
        error: g,
        errorUpdatedAt: x,
        failureCount: f.fetchFailureCount,
        failureReason: f.fetchFailureReason,
        errorUpdateCount: f.errorUpdateCount,
        isFetched: t.isFetched(),
        isFetchedAfterMount: f.dataUpdateCount > c.dataUpdateCount || f.errorUpdateCount > c.errorUpdateCount,
        isFetching: u,
        isRefetching: u && !h,
        isLoadingError: y && !C,
        isPaused: f.fetchStatus === "paused",
        isPlaceholderData: p,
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
function ub(t, e) {
  return ae(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && ae(e.retryOnMount, t) === !1);
}
function If(t, e) {
  return ub(t, e) || t.state.data !== void 0 && tc(t, e, e.refetchOnMount);
}
function tc(t, e, a) {
  if (ae(e.enabled, t) !== !1 && Ie(e.staleTime, t) !== "static") {
    let n = typeof a === "function" ? a(t) : a;
    return n === "always" || n !== !1 && ac(t, e);
  }
  return !1;
}
function Wf(t, e, a, n) {
  return (t !== e || ae(n.enabled, t) === !1) && (!a.suspense || t.state.status !== "error") && ac(t, a);
}
function ac(t, e) {
  return ae(e.enabled, t) !== !1 && t.isStaleByTime(Ie(e.staleTime, t));
}
function db(t, e) {
  if (!pi(t.getCurrentResult(), e)) return !0;
  return !1;
}
var Xf = class extends Is {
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
    this.#n = Zs({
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
    let n = new Xf({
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
    let e = Ws(t);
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
      let e = Ws(t);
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
    let e = Ws(t);
    if (typeof e === "string") {
      let n = this.#e.get(e)?.find(i => i.state.status === "pending");
      return !n || n === t;
    } else return !0;
  }
  runNext(t) {
    let e = Ws(t);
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
    return this.getAll().find(a => Qs(e, a));
  }
  findAll(t = {}) {
    return this.getAll().filter(e => Qs(t, e));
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
function Ws(t) {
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
    if (!l) l = new Zf({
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
    return this.getAll().find(a => Ks(e, a));
  }
  findAll(t = {}) {
    let e = this.getAll();
    return Object.keys(t).length > 0 ? e.filter(a => Ks(t, a)) : e;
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
      s = Uf(e, l);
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
var fb = Symbol.for("react.strict_mode");
var mb = Symbol.for("react.consumer"),
  pb = Symbol.for("react.context");
var Jf = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  hb = Object.assign,
  $f = {};
function wl(t, e, a) {
  this.props = t, this.context = e, this.refs = $f, this.updater = a || Jf;
}
wl.prototype.isReactComponent = {};
wl.prototype.setState = function (t, e) {
  if (typeof t !== "object" && typeof t !== "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, t, e, "setState");
};
wl.prototype.forceUpdate = function (t) {
  this.updater.enqueueForceUpdate(this, t, "forceUpdate");
};
function Pf() {}
Pf.prototype = wl.prototype;
function tm(t, e, a) {
  this.props = t, this.context = e, this.refs = $f, this.updater = a || Jf;
}
var sc = tm.prototype = new Pf();
sc.constructor = tm;
hb(sc, wl.prototype);
sc.isPureReactComponent = !0;
var Za = {
  H: null,
  A: null,
  T: null,
  S: null
};
var rc = fb;
var Xs = Za;
var va = function (t) {
  return t = {
    $$typeof: pb,
    _currentValue: t,
    _currentValue2: t,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  }, t.Provider = t, t.Consumer = {
    $$typeof: mb,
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
var gb = Symbol.for("react.transitional.element"),
  vb = Symbol.for("react.fragment");
function em(t, e, a) {
  var n = null;
  if (a !== void 0 && (n = "" + a), e.key !== void 0 && (n = "" + e.key), "key" in e) {
    a = {};
    for (var i in e) i !== "key" && (a[i] = e[i]);
  } else a = e;
  return e = a.ref, {
    $$typeof: gb,
    type: t,
    key: n,
    ref: e !== void 0 ? e : null,
    props: a
  };
}
var Ut = vb,
  o = em,
  v = em;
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
function yb() {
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
var bb = va(yb()),
  am = () => ya(bb);
var nm = (t, e, a) => {
    let n = a?.state.error && typeof t.throwOnError === "function" ? hi(t.throwOnError, [a.state.error, a]) : t.throwOnError;
    if (t.suspense || t.experimental_prefetchInRender || n) {
      if (!e.isReset()) t.retryOnMount = !1;
    }
  },
  im = t => {
    tt(() => {
      t.clearReset();
    }, [t]);
  },
  lm = ({
    result: t,
    errorResetBoundary: e,
    throwOnError: a,
    query: n,
    suspense: i
  }) => t.isError && !e.isReset() && !t.isFetching && n && (i && t.data === void 0 || hi(a, [t.error, n]));
var sm = va(!1),
  rm = () => ya(sm),
  r1 = sm.Provider;
var om = t => {
    if (t.suspense) {
      let a = i => i === "static" ? i : Math.max(i ?? 1000, 1000),
        n = t.staleTime;
      if (t.staleTime = typeof n === "function" ? (...i) => a(n(...i)) : a(n), typeof t.gcTime === "number") t.gcTime = Math.max(t.gcTime, 1000);
    }
  },
  cm = (t, e) => t.isLoading && t.isFetching && !e,
  um = (t, e) => t?.suspense && e.isPending,
  dc = (t, e, a) => e.fetchOptimistic(t).catch(() => {
    a.clearReset();
  });
function dm(t, e, a) {
  let n = rm(),
    i = am(),
    l = ge(a),
    s = l.defaultQueryOptions(t);
  l.getDefaultOptions().queries?._experimental_beforeQuery?.(s);
  let r = l.getQueryCache().get(s.queryHash);
  s._optimisticResults = n ? "isRestoring" : "optimistic", om(s), nm(s, i, r), im(i);
  let c = !l.getQueryCache().get(s.queryHash),
    [d] = O(() => new e(l, s)),
    f = d.getOptimisticResult(s),
    p = !n && t.subscribed !== !1;
  if (vi(Ne(m => {
    let g = p ? d.subscribe(W.batchCalls(m)) : xt;
    return d.updateResult(), g;
  }, [d, p]), () => d.getCurrentResult(), () => d.getCurrentResult()), tt(() => {
    d.setOptions(s);
  }, [s, d]), um(s, f)) throw dc(s, d, i);
  if (lm({
    result: f,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: r,
    suspense: s.suspense
  })) throw f.error;
  if (l.getDefaultOptions().queries?._experimental_afterQuery?.(s, f), s.experimental_prefetchInRender && !sa.isServer() && cm(f, n)) (c ? dc(s, d, i) : r?.promise)?.catch(xt).finally(() => {
    d.updateResult();
  });
  return !s.notifyOnChangeProps ? d.trackResult(f) : f;
}
function dt(t, e) {
  return dm(t, ec, e);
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
var fm, mm;
function fc(t) {
  mm = t;
}
function Ab(t) {
  if (t !== null && typeof t === "object" && t.name === "SpaceActionError") {
    let e = t.message;
    if (typeof e === "string" && e.length > 0) return e;
  }
  return "Something went wrong. Please try again.";
}
function pm(t) {
  if (typeof document > "u" || document.body === null) return;
  let e = Ab(t),
    a;
  try {
    a = mm?.(t, e);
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
  n.textContent = a ?? e, n.hidden = !1, clearTimeout(fm), fm = setTimeout(() => {
    if (n !== null) n.hidden = !0;
  }, 6000);
}
var gm = ["light", "dark"],
  xb = ["blue", "green", "red", "purple", "pink", "orange", "monochrome"];
function mc(t, e) {
  return typeof e === "string" && t.includes(e);
}
function wb(t) {
  if (t == null || typeof t !== "object") return null;
  let e = t;
  if (e.type !== "hatch:space:theme" || e.version !== 1) return null;
  if (!mc(gm, e.colorScheme) || !mc(xb, e.accentColor)) return null;
  return {
    colorScheme: e.colorScheme,
    accentColor: e.accentColor
  };
}
function pc(t) {
  let e = t.dataset.hatchColorScheme,
    a = mc(gm, e) ? e === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  t.classList.toggle("dark", a);
}
function Cb(t, e) {
  e.dataset.hatchColorScheme = t.colorScheme, e.dataset.hatchAccent = t.accentColor, pc(e);
}
var hm = !1;
function vm() {
  if (hm || typeof window > "u") return;
  let t = document.documentElement;
  if (!t.hasAttribute("data-hatch-host-theme")) return;
  if (hm = !0, window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => pc(t)), window.parent !== window) window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    let a = wb(e.data);
    if (a == null) return;
    Cb(a, t);
  });
  pc(t);
}
var ym = !1;
function Sb(t) {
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
  if (e.display === "none" || e.visibility === "hidden" || Sb(t)) return !1;
  let a = t.getBoundingClientRect();
  return a.width >= 1 && a.height >= 1;
}
function Js(t) {
  return t === "hidden" || t === "clip" || t === "auto" || t === "scroll";
}
function Eb(t) {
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
function Bb(t) {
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
        if (!Eb(c)) {
          r = r.parentElement;
          continue;
        }
        s = !1;
      }
      if (Js(c.overflowX) || Js(c.overflowY)) {
        let f = r.getBoundingClientRect();
        if (Js(c.overflowX)) a = Math.max(a, f.left), i = Math.min(i, f.right);
        if (Js(c.overflowY)) n = Math.max(n, f.top), l = Math.min(l, f.bottom);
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
  return Cl(t) && Bb(t);
}
function bm(t) {
  if (!yi(t)) return !1;
  return window.getComputedStyle(t).pointerEvents !== "none";
}
function xm(t) {
  if (!Cl(t)) return !1;
  if (window.getComputedStyle(t).pointerEvents === "none") return !1;
  if (t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true") return !1;
  return !0;
}
function _b(t) {
  return t.hasAttribute("data-base-ui-focusable") || t.hasAttribute("data-floating-ui-focusable") || t.hasAttribute("data-popup") || t.closest("[data-base-ui-portal], [data-floating-ui-portal]") !== null || t.querySelector("[data-base-ui-focusable], [data-floating-ui-focusable]") !== null;
}
function gc(t) {
  if (!bm(t) || _b(t)) return !1;
  if (t instanceof HTMLDialogElement) {
    if (!hc(t)) return !1;
  } else if (t.getAttribute("aria-modal") !== "true") return !1;
  let e = t.getBoundingClientRect();
  if (e.width < 140 || e.height < 64) return !1;
  let a = Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (a.length > 0 && !a.some(bm)) return !1;
  return !0;
}
function Db() {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]')).filter(gc);
}
function wm(t) {
  return Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(Cl);
}
function Am(t) {
  let e = document.activeElement;
  if (t.contains(e)) return;
  let a = t.querySelector("[autofocus]");
  if (a && Cl(a)) {
    a.focus();
    return;
  }
  let n = wm(t).filter(xm),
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
function Nb(t) {
  if (!gc(t) || t instanceof HTMLDialogElement) return;
  let e = t.querySelector('[data-dismiss="modal"]');
  if (e && Cl(e)) e.click();
}
function Cm() {
  if (ym || typeof window > "u" || typeof document > "u") return;
  ym = !0;
  let t = window.scrollTo.bind(window);
  window.scrollTo = (...A) => {
    let b = document.querySelector("[data-generated-space-root]");
    if (b instanceof HTMLElement && b.scrollHeight > b.clientHeight && document.documentElement.scrollHeight <= window.innerHeight + 2) {
      if (A.length === 1 && typeof A[0] === "object" && A[0] !== null) {
        b.scrollTo(A[0]);
        return;
      }
      if (A.length >= 2 && typeof A[0] === "number" && typeof A[1] === "number") {
        b.scrollTo(A[0], A[1]);
        return;
      }
    }
    if (A.length === 1 && typeof A[0] === "object" && A[0] !== null) t(A[0]);else if (A.length >= 2 && typeof A[0] === "number" && typeof A[1] === "number") t(A[0], A[1]);
  };
  let e = [],
    a = null,
    n = [],
    i = !1,
    l = () => {
      for (let A of n) delete A.dataset.hatchFocusVisible;
      n = [];
    },
    s = A => {
      if (l(), !(A instanceof HTMLInputElement) || A.type !== "file") return;
      let b = !1;
      try {
        b = A.matches(":focus-visible");
      } catch {
        b = !1;
      }
      if (!b || !A.labels) return;
      for (let u of Array.from(A.labels)) if (yi(u) && !u.contains(A)) u.dataset.hatchFocusVisible = "1", n.push(u);
    },
    r = A => {
      s(A.target);
      let b = document.activeElement;
      if (b instanceof HTMLElement && b !== document.body && b !== document.documentElement && b.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = b;
    },
    c = A => {
      let b = A.target;
      if (b instanceof Element) {
        let h = b.closest('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (h instanceof HTMLElement && h.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) {
          a = h;
          return;
        }
      }
      let u = document.activeElement;
      if (u instanceof HTMLElement && u !== document.body && u !== document.documentElement && u.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = u;
    };
  document.addEventListener("focusin", r, !0), document.addEventListener("focusout", l, !0), document.addEventListener("pointerdown", c, !0);
  let d = () => {
      let A = Db(),
        b = new Set(A);
      for (let y = e.length - 1; y >= 0; y--) {
        let w = e[y];
        if (!w) continue;
        if (!b.has(w.element)) {
          e.splice(y, 1);
          let C = document.activeElement;
          if ((!C || C === document.body || C === document.documentElement || !C.isConnected) && w.opener && xm(w.opener)) w.opener.focus({
            preventScroll: !0
          });
        }
      }
      let u = new Set(e.map(y => y.element));
      for (let y of A) if (!u.has(y)) {
        let w = document.activeElement,
          C = w instanceof HTMLElement && w !== document.body && w !== document.documentElement && !y.contains(w) ? w : a && !y.contains(a) ? a : null;
        e.push({
          element: y,
          opener: C
        }), window.requestAnimationFrame(() => {
          if (gc(y)) Am(y);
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
      })(A);
    },
    f = () => {
      let A = window.innerHeight;
      if (A < 320) return;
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
        if (!((y.overflowY === "auto" || y.overflowY === "scroll") && u.scrollHeight > u.clientHeight + 2) && S > A - C + 2) u.dataset.hatchUnstick = "1";
      }
    },
    p = () => {
      let A = new Set();
      for (let b of Array.from(document.querySelectorAll("table"))) {
        if (!(b instanceof HTMLTableElement) || !b.isConnected || !yi(b)) continue;
        let u = b.parentElement;
        if (!(u instanceof HTMLElement) || u === document.body || u === document.documentElement || A.has(u)) continue;
        if (u.dataset.hatchTableScroll === "1") delete u.dataset.hatchTableScroll;
        let y = window.getComputedStyle(u);
        if (!(y.overflowX === "auto" || y.overflowX === "scroll") && b.scrollWidth > u.clientWidth + 2) u.dataset.hatchTableScroll = "1", A.add(u);
      }
      for (let b of Array.from(document.querySelectorAll('[data-hatch-table-scroll="1"]'))) if (b instanceof HTMLElement && !A.has(b)) delete b.dataset.hatchTableScroll;
    },
    m = () => {
      if (i) return;
      i = !0, window.requestAnimationFrame(() => {
        i = !1, d(), f(), p();
      });
    };
  window.addEventListener("resize", m, {
    passive: !0
  }), document.addEventListener("keydown", A => {
    if (A.key !== "Tab") return;
    d();
    let b = e[e.length - 1];
    if (!b || !yi(b.element)) return;
    let u = b.element,
      h = wm(u),
      y = h[0],
      w = h[h.length - 1];
    if (!y || !w) {
      A.preventDefault(), Am(u);
      return;
    }
    let C = document.activeElement;
    if (!C || !u.contains(C) || C === u) A.preventDefault(), (A.shiftKey ? w : y).focus();else if (A.shiftKey && C === y) A.preventDefault(), w.focus();else if (!A.shiftKey && C === w) A.preventDefault(), y.focus();
  }, !0), document.addEventListener("keydown", A => {
    if (A.key !== "Escape" || A.defaultPrevented) return;
    d();
    let b = e[e.length - 1];
    if (!b || !yi(b.element)) return;
    let u = b.element;
    window.setTimeout(() => {
      Nb(u), d();
    }, 0);
  }, !1);
  let g = new MutationObserver(() => {
      m();
    }),
    x = () => {
      if (!document.body) return;
      g.observe(document.body, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["open", "hidden", "aria-hidden", "style", "class", "data-state"]
      }), d(), f(), p();
    };
  if (document.body) x();else document.addEventListener("DOMContentLoaded", x, {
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
function Sm(t) {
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
    message: kb(n)
  }));
}
function Em(t) {
  return [...new Set(t.map(e => e.message))].join(`
`);
}
function kb(t) {
  let e = typeof t.message === "string" ? t.message.trim() : "";
  return e.length === 0 ? "This value is invalid." : e;
}
var yc = 15000,
  Bm = 300000,
  Ob = 2000,
  Tb = new Set([401, 403, 404]);
function _m(t) {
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
    p = w => {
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
    x = w => {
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
      if (G.length === 0 && !N) p();
      for (let F of G) p(F);
    },
    A = () => (a = !0, e = null, p(), null),
    b = () => {
      if (n = Math.min((n ?? yc) * 2, Bm), c = Date.now() + n, i = null, s = l, e != null) e = null, p();
      return null;
    },
    u = w => (n = Math.min(Math.max((n ?? yc) * 2, w ?? 0), Bm), c = Date.now() + n, e),
    h = async () => {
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
      if (S.ok && E?.ok !== !0) return A();
      if (!S.ok) {
        let N = E?.error?.code;
        if (N === "peer_operation_unavailable") return b();
        if (S.status === 429 || S.status >= 500) return u(bc(S));
        if (typeof N !== "string") return e;
        if (Tb.has(S.status)) return l ? b() : A();
        return e;
      }
      return x(E?.result), e;
    },
    y = () => {
      if (a) return Promise.resolve(null);
      if (r == null && Date.now() < c) return Promise.resolve(e);
      return r ??= h().catch(() => e).finally(() => {
        r = null, c = Math.max(c, Date.now() + Ob);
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
var Mb = new Set([400, 401, 403, 404, 409, 413, 415, 422]),
  zb = 3,
  Gb = 1000,
  Dm = 30000,
  Cc = !0;
function Rb(t, e) {
  if (e instanceof ba && Mb.has(e.status)) return !1;
  return e instanceof ba && e.retrySafe && t < zb;
}
function Ub(t, e) {
  let a = Math.min(Dm, Gb * 2 ** t);
  return (e instanceof ba && e.retryAfterMs != null ? Math.min(Dm, Math.max(0, e.retryAfterMs)) : 0) + Math.random() * a;
}
var Sl = new vc(),
  ve = new lc({
    queryCache: Sl,
    mutationCache: new Al({
      onSuccess: (t, e, a, n) => {
        if (n.meta?.skipAutoInvalidate === !0) return;
        if (n.options.onSuccess === void 0 && n.options.onSettled === void 0) Km("all"), Bl();else Bl({
          refetchType: "none"
        });
      },
      onError: (t, e, a, n) => {
        if (Cc && n.options.onError === void 0 && n.options.onSettled === void 0) pm(t);
      }
    }),
    defaultOptions: {
      queries: {
        retry: Rb,
        retryDelay: Ub,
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
var Nm = "__hatchAuditSettle";
function Fb(t = ve) {
  if (typeof window > "u") return;
  let e = window;
  if (typeof e[Nm] === "function") return;
  e[Nm] = () => t.isFetching() + t.isMutating();
}
Fb();
vm();
Cm();
var Hb = "hatch:space:query-invalidated",
  Lb = "hatch:space-action-auth-refresh-required",
  qb = "hatch:space-action-auth-refresh-result",
  jb = "hatch:space-unavailable",
  Lm = "space_unavailable",
  Kb = ["notary_missing", "notary_expired", "notary_invalid", "credential_stale"],
  Qb = 1e4,
  qm = 1000,
  jm = 30000,
  Yb = 30000;
function Vb(t) {
  return typeof t === "object" && t != null && t.type === Hb;
}
function Zb(t) {
  return Kb.includes(t);
}
function Ib(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return Zb(e.code);
}
function km(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return e.code === Lm;
}
function Om(t, e) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Lb,
    reason: t,
    requestId: e
  }, "*"), !0;
}
function Wb(t) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: jb,
    reason: Lm,
    actionCallId: t
  }, "*"), !0;
}
function Xb(t, e) {
  return typeof t === "object" && t != null && t.type === qb && t.requestId === e;
}
function Jb() {
  return `refresh-${Vm()}`;
}
function $b(t) {
  let e = Jb(),
    a = typeof window > "u" ? null : window;
  if (a == null || a.parent === a || typeof a.addEventListener !== "function" || typeof a.removeEventListener !== "function") return Om(t, e), Promise.reject(Error("space action auth refresh is unavailable"));
  return new Promise((n, i) => {
    let l = a.setTimeout(() => {
        s(), i(Error("space action auth refresh timed out"));
      }, Qb),
      s = () => {
        a.clearTimeout(l), a.removeEventListener("message", r);
      },
      r = c => {
        if (c.source !== a.parent) return;
        if (!Xb(c.data, e)) return;
        if (s(), c.data.ok === !0) {
          n(c.data);
          return;
        }
        let d = typeof c.data.error === "string" && c.data.error.length > 0 ? c.data.error : "space action auth refresh failed";
        i(Error(d));
      };
    if (a.addEventListener("message", r), !Om(t, e)) s(), i(Error("space action auth refresh is unavailable"));
  });
}
function Pb(t, e) {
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
function t0(t) {
  let e = t.payload?.queryKeys;
  if (!Array.isArray(e)) return null;
  return e.filter(a => Array.isArray(a));
}
var bi = new Map(),
  Ps = new Map(),
  Ac = !1,
  El = [];
function _l() {
  return Date.now();
}
function Sc(t) {
  let e = t - Yb;
  while (!0) {
    let a = El[0];
    if (a == null || a.tsMs >= e) break;
    El.shift();
  }
}
function e0(t, e) {
  if (Object.is(t, e)) return !0;
  try {
    return JSON.stringify(t) === JSON.stringify(e);
  } catch {
    return !1;
  }
}
function Tm(t, e) {
  if (e.length > t.length) return !1;
  return e.every((a, n) => e0(a, t[n]));
}
function a0(t, e) {
  return Tm(t, e) || Tm(e, t);
}
function n0(t) {
  let [e] = t;
  if (e == null) return "all";
  if (Array.isArray(e)) return e;
  if (typeof e === "object" && e != null && "queryKey" in e && Array.isArray(e.queryKey)) return e.queryKey;
  return "all";
}
function Km(t) {
  let e = _l();
  Sc(e), El.push({
    target: t,
    tsMs: e
  });
}
function Mm(t, e) {
  let a = _l();
  return Sc(a), El.some(n => n.tsMs >= e && (n.target === "all" || a0(t, n.target)));
}
function zm(t) {
  let e = _l();
  return Sc(e), El.some(a => a.tsMs >= t);
}
function i0(t) {
  let e = _l();
  if (bi.set(t, e), typeof window > "u") return;
  window.setTimeout(() => {
    if (bi.get(t) === e) bi.delete(t);
  }, jm);
}
function l0(t) {
  let e = _l();
  for (let [a, n] of Ps) if (e - n > jm * 2) Ps.delete(a);
  Ps.set(t, e);
}
function Gm(t) {
  if (Ac) return;
  Ac = !0, ve.cancelQueries(), Wb(t);
}
function $s() {
  if (!Ac) return;
  throw new ba("Space is no longer available", 404);
}
function s0(t) {
  let e = t.payload?.originActionCallId;
  return typeof e === "string" && e.length > 0 ? e : null;
}
function r0(t, e, a) {
  let n = a == null ? void 0 : bi.get(a);
  if (n == null) {
    Rm(t, e);
    return;
  }
  if (Mm(e, n)) return;
  window.setTimeout(() => {
    if (Mm(e, n)) return;
    Rm(t, e);
  }, qm);
}
function o0(t, e) {
  let a = e == null ? void 0 : bi.get(e);
  if (a == null) {
    xc(t);
    return;
  }
  if (zm(a)) return;
  window.setTimeout(() => {
    if (zm(a)) return;
    xc(t);
  }, qm);
}
var Bl = ve.invalidateQueries.bind(ve);
ve.invalidateQueries = (...t) => {
  let e = n0(t);
  if (e != null) Km(e);
  return Bl(...t);
};
function Rm(t, e) {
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
var Um = !1;
function c0(t = ve) {
  if (Um || typeof window > "u") return;
  Um = !0, window.addEventListener("message", e => {
    if (window.parent !== window) {
      if (e.source !== window.parent) return;
    } else if (e.origin !== window.location.origin) return;
    if (!Vb(e.data)) return;
    let a = s0(e.data);
    if (a != null) l0(a);
    let n = t0(e.data);
    if (n == null) return;
    if (n.length === 0) {
      o0(t, a);
      return;
    }
    for (let i of n) r0(t, i, a);
  });
}
c0();
var u0 = "./actions";
function d0(t) {
  let e = globalThis.location?.href;
  if (typeof e !== "string" || e.length === 0) return t;
  let a = new URL(e);
  return a.hash = "", a.search = "", new URL(t, a).toString();
}
function Qm(t = {}) {
  let e = t.endpoint ?? d0(u0),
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
        $s();
        let f = Vm();
        i0(f);
        let p = await n(s, c, e, f);
        if (!p.ok) {
          let m = await Hm(p);
          if (p.status === 404 && km(m)) Gm(f), $s();
          if (Ib(m)) {
            let g = await $b(m.error.code);
            if (!("retrySafe" in m) || m.retrySafe !== !0) throw new ba("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.", 409);
            let x = Pb(e, g.iframeSrc);
            if (x == null) throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);
            $s();
            let A = await n(s, c, x, f);
            if (!A.ok) {
              let b = await Hm(A);
              if (A.status === 404 && km(b)) Gm(f), $s();
              throw Fm(s, "failed after auth refresh", A, b);
            }
            return i(A, s, d);
          }
          throw Fm(s, "failed", p, m);
        }
        return i(p, s, d);
      };
      return c => r(c).catch(d => {
        if (!Cc || d instanceof ba) throw d;
        throw new ba(wc, 0, void 0, !1, void 0, [], String(d));
      });
    }
  });
}
function Fm(t, e, a, n) {
  let i = Sm(n),
    l = v0(t, e, a.status, n);
  return new ba(!Cc ? h0(n, l) : i.length > 0 ? Em(i) : g0(a.status, n), a.status, bc(a), f0(n), Bc(n), i, l);
}
function f0(t) {
  return t !== null && typeof t === "object" && "retrySafe" in t && t.retrySafe === !0;
}
var m0 = "Something went wrong. Please try again.",
  p0 = "The app is busy right now. Please try again in a moment.",
  wc = "The app could not confirm the result. Reload to check your changes before trying again.",
  Ec = new Set(["view_only", "peer_artifact_view_only", "storage_quota_exceeded"]);
function h0(t, e) {
  let a = Ym(t),
    n = Bc(t);
  return n !== void 0 && Ec.has(n) && a !== void 0 && a.length > 0 ? a : e;
}
function g0(t, e) {
  let a = Ym(e),
    n = Bc(e);
  if (n !== void 0 && Ec.has(n) && a !== void 0 && a.length > 0) return a;
  if (n === "shared_artifact_vm_capability_unavailable") return "This isn't available while the app is shared.";
  if (n === "action_outcome_unknown") return wc;
  if (a !== void 0 && /^response validation failed\b/.test(a)) return wc;
  if (t < 502 && a !== void 0 && b0(a)) return a;
  return t === 429 || t >= 502 ? p0 : m0;
}
function v0(t, e, a, n) {
  let i = typeof n === "string" ? n : JSON.stringify(n ?? null);
  return `action ${t} ${e}: ${a} ${i}`;
}
function Ym(t) {
  let e = t !== null && typeof t === "object" && "error" in t ? t.error : void 0,
    a = typeof e === "string" ? e : e?.message;
  return typeof a === "string" ? a.replace(/^Error: /, "").trim() : void 0;
}
var y0 = /^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;
function b0(t) {
  return t.length > 0 && t.length <= 500 && !t.includes(`
`) && !y0.test(t);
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
function Vm() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
var EC = _m({
  isKnownCall: t => bi.has(t) || Ps.has(t),
  refresh: () => {
    xc(ve);
  }
});
function oy() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(oy);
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
    if (0 < tr(i, e)) t[n] = e, t[a] = i, a = n;else break t;
  }
}
function ra(t) {
  return t.length === 0 ? null : t[0];
}
function ir(t) {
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
      if (0 > tr(r, a)) c < i && 0 > tr(d, r) ? (t[n] = d, t[c] = a, n = c) : (t[n] = r, t[s] = a, n = s);else if (c < i && 0 > tr(d, a)) t[n] = d, t[c] = a, n = c;else break t;
    }
  }
  return e;
}
function tr(t, e) {
  var a = t.sortIndex - e.sortIndex;
  return a !== 0 ? a : t.id - e.id;
}
var We = void 0;
if (typeof performance === "object" && typeof performance.now === "function") Nc = performance, We = function () {
  return Nc.now();
};else er = Date, kc = er.now(), We = function () {
  return er.now() - kc;
};
var Nc,
  er,
  kc,
  Aa = [],
  Wa = [],
  A0 = 1,
  ke = null,
  $t = 3,
  Oc = !1,
  Dl = !1,
  Nl = !1,
  Mc = !1,
  Im = typeof setTimeout === "function" ? setTimeout : null,
  Wm = typeof clearTimeout === "function" ? clearTimeout : null,
  Zm = typeof setImmediate < "u" ? setImmediate : null;
function ar(t) {
  for (var e = ra(Wa); e !== null;) {
    if (e.callback === null) ir(Wa);else if (e.startTime <= t) ir(Wa), e.sortIndex = e.expirationTime, Dc(Aa, e);else break;
    e = ra(Wa);
  }
}
function zc(t) {
  if (Nl = !1, ar(t), !Dl) if (ra(Aa) !== null) Dl = !0, xi || (xi = !0, Ai());else {
    var e = ra(Wa);
    e !== null && Gc(zc, e.startTime - t);
  }
}
var xi = !1,
  kl = -1,
  Xm = 5,
  Jm = -1;
function $m() {
  return Mc ? !0 : Gn.unstable_now() - Jm < Xm ? !1 : !0;
}
function _c() {
  if (Mc = !1, xi) {
    var t = Gn.unstable_now();
    Jm = t;
    var e = !0;
    try {
      t: {
        Dl = !1, Nl && (Nl = !1, Wm(kl), kl = -1), Oc = !0;
        var a = $t;
        try {
          e: {
            ar(t);
            for (ke = ra(Aa); ke !== null && !(ke.expirationTime > t && $m());) {
              var n = ke.callback;
              if (typeof n === "function") {
                ke.callback = null, $t = ke.priorityLevel;
                var i = n(ke.expirationTime <= t);
                if (t = Gn.unstable_now(), typeof i === "function") {
                  ke.callback = i, ar(t), e = !0;
                  break e;
                }
                ke === ra(Aa) && ir(Aa), ar(t);
              } else ir(Aa);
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
if (typeof Zm === "function") Ai = function () {
  Zm(_c);
};else if (typeof MessageChannel < "u") nr = new MessageChannel(), Tc = nr.port2, nr.port1.onmessage = _c, Ai = function () {
  Tc.postMessage(null);
};else Ai = function () {
  Im(_c, 0);
};
var nr, Tc;
function Gc(t, e) {
  kl = Im(function () {
    t(Gn.unstable_now());
  }, e);
}
var lr = 5,
  sr = 1,
  rr = 4,
  Rn = 3,
  Pm = null,
  or = 2,
  cr = function (t) {
    t.callback = null;
  },
  tp = function (t) {
    0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Xm = 0 < t ? Math.floor(1000 / t) : 5;
  },
  ur = function () {
    return $t;
  },
  ep = function (t) {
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
  dr = function () {
    Mc = !0;
  },
  ap = function (t, e) {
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
      id: A0++,
      callback: e,
      priorityLevel: t,
      startTime: a,
      expirationTime: i,
      sortIndex: -1
    }, a > n ? (t.sortIndex = a, Dc(Wa, t), ra(Aa) === null && t === ra(Wa) && (Nl ? (Wm(kl), kl = -1) : Nl = !0, Gc(zc, a - n))) : (t.sortIndex = i, Dc(Aa, t), Dl || Oc || (Dl = !0, xi || (xi = !0, Ai()))), t;
  },
  fr = $m,
  np = function (t) {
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
function ip() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ip);
  } catch (t) {
    console.error(t);
  }
}
function x0(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function Xa() {}
var w0 = {
  d: {
    f: Xa,
    r: function () {
      throw Error(x0(522));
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
var Rc = w0;
ip();
function B(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function S0(t) {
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
function Dh(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function Nh(t) {
  if (t.tag === 31) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function lp(t) {
  if (bs(t) !== t) throw Error(B(188));
}
function E0(t) {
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
        if (l === a) return lp(i), t;
        if (l === n) return lp(i), e;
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
function kh(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t;
  for (t = t.child; t !== null;) {
    if (e = kh(t), e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var pt = Object.assign,
  B0 = Symbol.for("react.element"),
  mr = Symbol.for("react.transitional.element"),
  Ul = Symbol.for("react.portal"),
  _i = Symbol.for("react.fragment"),
  Oh = Symbol.for("react.strict_mode"),
  hu = Symbol.for("react.profiler"),
  Th = Symbol.for("react.consumer"),
  Da = Symbol.for("react.context"),
  fd = Symbol.for("react.forward_ref"),
  gu = Symbol.for("react.suspense"),
  vu = Symbol.for("react.suspense_list"),
  md = Symbol.for("react.memo"),
  Ja = Symbol.for("react.lazy"),
  yu = Symbol.for("react.activity"),
  _0 = Symbol.for("react.memo_cache_sentinel"),
  sp = Symbol.iterator;
function Ol(t) {
  if (t === null || typeof t !== "object") return null;
  return t = sp && t[sp] || t["@@iterator"], typeof t === "function" ? t : null;
}
var D0 = Symbol.for("react.client.reference");
function bu(t) {
  if (t == null) return null;
  if (typeof t === "function") return t.$$typeof === D0 ? null : t.displayName || t.name || null;
  if (typeof t === "string") return t;
  switch (t) {
    case _i:
      return "Fragment";
    case hu:
      return "Profiler";
    case Oh:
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
    case Th:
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
  H = Xs,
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
  Kr = fa(null);
function Qr(t, e) {
  switch (ot(cn, e), ot(ls, t), ot(da, null), e.nodeType) {
    case 9:
    case 11:
      t = (t = e.documentElement) ? (t = t.namespaceURI) ? dh(t) : 0 : 0;
      break;
    default:
      if (t = e.tagName, e = e.namespaceURI) e = dh(e), t = Jv(e, t);else switch (t) {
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
  t.memoizedState !== null && ot(Kr, t);
  var e = da.current,
    a = Jv(e, t.type);
  e !== a && (ot(ls, t), ot(da, a));
}
function Yr(t) {
  ls.current === t && (qt(da), qt(ls)), Kr.current === t && (qt(Kr), gs._currentValue = Qn);
}
var Uc, rp;
function Hn(t) {
  if (Uc === void 0) try {
    throw Error();
  } catch (a) {
    var e = a.stack.trim().match(/\n( *(at )?)/);
    Uc = e && e[1] || "", rp = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
  }
  return `
` + Uc + t + rp;
}
var Fc = !1;
function Hc(t, e) {
  if (!t || Fc) return "";
  Fc = !0;
  var a = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    var n = {
      DetermineComponentFrameRoot: function () {
        try {
          if (e) {
            var p = function () {
              throw Error();
            };
            if (Object.defineProperty(p.prototype, "props", {
              set: function () {
                throw Error();
              }
            }), typeof Reflect === "object" && Reflect.construct) {
              try {
                Reflect.construct(p, []);
              } catch (g) {
                var m = g;
              }
              Reflect.construct(t, [], p);
            } else {
              try {
                p.call();
              } catch (g) {
                m = g;
              }
              t.call(p.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (g) {
              m = g;
            }
            (p = t()) && typeof p.catch === "function" && p.catch(function () {});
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
  return (a = t ? t.displayName || t.name : "") ? Hn(a) : "";
}
function N0(t, e) {
  switch (t.tag) {
    case 26:
    case 27:
    case 5:
      return Hn(t.type);
    case 16:
      return Hn("Lazy");
    case 13:
      return t.child !== e && e !== null ? Hn("Suspense Fallback") : Hn("Suspense");
    case 19:
      return Hn("SuspenseList");
    case 0:
    case 15:
      return Hc(t.type, !1);
    case 11:
      return Hc(t.type.render, !1);
    case 1:
      return Hc(t.type, !0);
    case 31:
      return Hn("Activity");
    default:
      return "";
  }
}
function op(t) {
  try {
    var e = "",
      a = null;
    do e += N0(t, a), a = t, t = t.return; while (t);
    return e;
  } catch (n) {
    return `
Error generating stack: ` + n.message + `
` + n.stack;
  }
}
var wu = Object.prototype.hasOwnProperty,
  pd = Un,
  Lc = cr,
  k0 = fr,
  O0 = dr,
  we = We,
  T0 = ur,
  Mh = sr,
  zh = or,
  Vr = Rn,
  M0 = rr,
  Gh = lr,
  z0 = void 0,
  G0 = void 0,
  As = null,
  Ce = null;
function nn(t) {
  if (typeof z0 === "function" && G0(t), Ce && typeof Ce.setStrictMode === "function") try {
    Ce.setStrictMode(As, t);
  } catch (e) {}
}
var Se = Math.clz32 ? Math.clz32 : F0,
  {
    log: R0,
    LN2: U0
  } = Math;
function F0(t) {
  return t >>>= 0, t === 0 ? 32 : 31 - (R0(t) / U0 | 0) | 0;
}
var pr = 256,
  hr = 262144,
  gr = 4194304;
function Ln(t) {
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
function bo(t, e, a) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = t.suspendedLanes,
    s = t.pingedLanes;
  t = t.warmLanes;
  var r = n & 134217727;
  return r !== 0 ? (n = r & ~l, n !== 0 ? i = Ln(n) : (s &= r, s !== 0 ? i = Ln(s) : a || (a = r & ~t, a !== 0 && (i = Ln(a))))) : (r = n & ~l, r !== 0 ? i = Ln(r) : s !== 0 ? i = Ln(s) : a || (a = n & ~t, a !== 0 && (i = Ln(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & l) === 0 && (l = i & -i, a = e & -e, l >= a || l === 32 && (a & 4194048) !== 0) ? e : i;
}
function xs(t, e) {
  return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
}
function H0(t, e) {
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
function Rh() {
  var t = gr;
  return gr <<= 1, (gr & 62914560) === 0 && (gr = 4194304), t;
}
function qc(t) {
  for (var e = [], a = 0; 31 > a; a++) e.push(t);
  return e;
}
function Ao(t, e) {
  t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
}
function L0(t, e, a, n, i, l) {
  var s = t.pendingLanes;
  t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
  var {
    entanglements: r,
    expirationTimes: c,
    hiddenUpdates: d
  } = t;
  for (a = s & ~a; 0 < a;) {
    var f = 31 - Se(a),
      p = 1 << f;
    r[f] = 0, c[f] = -1;
    var m = d[f];
    if (m !== null) for (d[f] = null, f = 0; f < m.length; f++) {
      var g = m[f];
      g !== null && (g.lane &= -536870913);
    }
    a &= ~p;
  }
  n !== 0 && Uh(t, n, 0), l !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(s & ~e));
}
function Uh(t, e, a) {
  t.pendingLanes |= e, t.suspendedLanes &= ~e;
  var n = 31 - Se(e);
  t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | a & 261930;
}
function Fh(t, e) {
  var a = t.entangledLanes |= e;
  for (t = t.entanglements; a;) {
    var n = 31 - Se(a),
      i = 1 << n;
    i & e | t[n] & e && (t[n] |= e), a &= ~i;
  }
}
function Hh(t, e) {
  var a = e & -e;
  return a = (a & 42) !== 0 ? 1 : Lh(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
}
function Lh(t) {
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
function qh() {
  var t = J.p;
  if (t !== 0) return t;
  return t = window.event, t === void 0 ? 32 : sy(t.type);
}
function cp(t, e) {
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
  q0 = "__reactListeners$" + An,
  j0 = "__reactHandles$" + An,
  up = "__reactResources$" + An,
  Cs = "__reactMarker$" + An;
function gd(t) {
  delete t[Vt], delete t[fe], delete t[Cu], delete t[q0], delete t[j0];
}
function Ni(t) {
  var e = t[Vt];
  if (e) return e;
  for (var a = t.parentNode; a;) {
    if (e = a[ws] || a[Vt]) {
      if (a = e.alternate, e.child !== null || a !== null && a.child !== null) for (t = gh(t); t !== null;) {
        if (a = t[Vt]) return a;
        t = gh(t);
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
function Hl(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
  throw Error(B(33));
}
function Hi(t) {
  var e = t[up];
  return e || (e = t[up] = {
    hoistableStyles: new Map(),
    hoistableScripts: new Map()
  }), e;
}
function Lt(t) {
  t[Cs] = !0;
}
var jh = new Set(),
  Kh = {};
function ai(t, e) {
  Zi(t, e), Zi(t + "Capture", e);
}
function Zi(t, e) {
  Kh[t] = e;
  for (t = 0; t < e.length; t++) jh.add(e[t]);
}
var K0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
  dp = {},
  fp = {};
function Q0(t) {
  if (wu.call(fp, t)) return !0;
  if (wu.call(dp, t)) return !1;
  if (K0.test(t)) return fp[t] = !0;
  return dp[t] = !0, !1;
}
function _r(t, e, a) {
  if (Q0(e)) if (a === null) t.removeAttribute(e);else {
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
function vr(t, e, a) {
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
function Qh(t) {
  var e = t.type;
  return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function Y0(t, e, a) {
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
    var e = Qh(t) ? "checked" : "value";
    t._valueTracker = Y0(t, e, "" + t[e]);
  }
}
function Yh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var a = e.getValue(),
    n = "";
  return t && (n = Qh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== a ? (e.setValue(t), !0) : !1;
}
function Zr(t) {
  if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
  try {
    return t.activeElement || t.body;
  } catch (e) {
    return t.body;
  }
}
var V0 = /[\n"\\]/g;
function Ge(t) {
  return t.replace(V0, function (e) {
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
function Vh(t, e, a, n, i, l, s, r) {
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
  e === "number" && Zr(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
}
function Li(t, e, a, n) {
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
function Zh(t, e, a) {
  if (e != null && (e = "" + Te(e), e !== t.value && (t.value = e), a == null)) {
    t.defaultValue !== e && (t.defaultValue = e);
    return;
  }
  t.defaultValue = a != null ? "" + Te(a) : "";
}
function Ih(t, e, a, n) {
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
var Z0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
function mp(t, e, a) {
  var n = e.indexOf("--") === 0;
  a == null || typeof a === "boolean" || a === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, a) : typeof a !== "number" || a === 0 || Z0.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
}
function Wh(t, e, a) {
  if (e != null && typeof e !== "object") throw Error(B(62));
  if (t = __tunnel.getStyle(t), a != null) {
    for (var n in a) !a.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "");
    for (var i in e) n = e[i], e.hasOwnProperty(i) && a[i] !== n && mp(t, i, n);
  } else for (var l in e) e.hasOwnProperty(l) && mp(t, l, e[l]);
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
var I0 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
  W0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function Dr(t) {
  return W0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
}
function Na() {}
var _u = null;
function yd(t) {
  return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
}
var ki = null,
  qi = null;
function pp(t) {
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
          for (e = 0; e < a.length; e++) n = a[e], n.form === t.form && Yh(n);
        }
        break t;
      case "textarea":
        Zh(t, a.value, a.defaultValue);
        break t;
      case "select":
        e = a.value, e != null && Li(t, !!a.multiple, e, !1);
    }
  }
}
var jc = !1;
function Xh(t, e, a) {
  if (jc) return t(e, a);
  jc = !0;
  try {
    var n = t(e);
    return n;
  } finally {
    if (jc = !1, ki !== null || qi !== null) {
      if (To(), ki && (e = ki, t = qi, qi = ki = null, pp(e), t)) for (e = 0; e < t.length; e++) pp(t[e]);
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
  Nr = null;
function Jh() {
  if (Nr) return Nr;
  var t,
    e = bd,
    a = e.length,
    n,
    i = "value" in ln ? ln.value : ln.textContent,
    l = i.length;
  for (t = 0; t < a && e[t] === i[t]; t++);
  var s = a - t;
  for (n = 1; n <= s && e[a - n] === i[l - n]; n++);
  return Nr = i.slice(t, 1 < n ? 1 - n : void 0);
}
function kr(t) {
  var e = t.keyCode;
  return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
}
function yr() {
  return !0;
}
function hp() {
  return !1;
}
function me(t) {
  function e(a, n, i, l, s) {
    this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = l, this.target = s, this.currentTarget = null;
    for (var r in t) t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(l) : l[r]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? yr : hp, this.isPropagationStopped = hp, this;
  }
  return pt(e.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue !== "unknown" && (a.returnValue = !1), this.isDefaultPrevented = yr);
    },
    stopPropagation: function () {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = yr);
    },
    persist: function () {},
    isPersistent: yr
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
  xo = me(ni),
  Ss = pt({}, ni, {
    view: 0,
    detail: 0
  }),
  X0 = me(Ss),
  Kc,
  Qc,
  Tl,
  wo = pt({}, Ss, {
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
  gp = me(wo),
  J0 = pt({}, wo, {
    dataTransfer: 0
  }),
  $0 = me(J0),
  P0 = pt({}, Ss, {
    relatedTarget: 0
  }),
  Yc = me(P0),
  t9 = pt({}, ni, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  e9 = me(t9),
  a9 = pt({}, ni, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }),
  n9 = me(a9),
  i9 = pt({}, ni, {
    data: 0
  }),
  vp = me(i9),
  l9 = {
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
  s9 = {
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
  r9 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function o9(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = r9[t]) ? !!e[t] : !1;
}
function Ad() {
  return o9;
}
var c9 = pt({}, Ss, {
    key: function (t) {
      if (t.key) {
        var e = l9[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = kr(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? s9[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? kr(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress" ? kr(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }),
  u9 = me(c9),
  d9 = pt({}, wo, {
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
  yp = me(d9),
  f9 = pt({}, Ss, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ad
  }),
  m9 = me(f9),
  p9 = pt({}, ni, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  h9 = me(p9),
  g9 = pt({}, wo, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  v9 = me(g9),
  y9 = pt({}, ni, {
    newState: 0,
    oldState: 0
  }),
  b9 = me(y9),
  A9 = [9, 13, 27, 32],
  xd = za && "CompositionEvent" in window,
  Vl = null;
za && "documentMode" in document && (Vl = document.documentMode);
var x9 = za && "TextEvent" in window && !Vl,
  $h = za && (!xd || Vl && 8 < Vl && 11 >= Vl),
  bp = String.fromCharCode(32),
  Ap = !1;
function Ph(t, e) {
  switch (t) {
    case "keyup":
      return A9.indexOf(e.keyCode) !== -1;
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
function tg(t) {
  return t = t.detail, typeof t === "object" && "data" in t ? t.data : null;
}
var Oi = !1;
function w9(t, e) {
  switch (t) {
    case "compositionend":
      return tg(e);
    case "keypress":
      if (e.which !== 32) return null;
      return Ap = !0, bp;
    case "textInput":
      return t = e.data, t === bp && Ap ? null : t;
    default:
      return null;
  }
}
function C9(t, e) {
  if (Oi) return t === "compositionend" || !xd && Ph(t, e) ? (t = Jh(), Nr = bd = ln = null, Oi = !1, t) : null;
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
      return $h && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var S9 = {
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
function xp(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e === "input" ? !!S9[t.type] : e === "textarea" ? !0 : !1;
}
function eg(t, e, a, n) {
  ki ? qi ? qi.push(n) : qi = [n] : ki = n, e = fo(e, "onChange"), 0 < e.length && (a = new xo("onChange", "change", null, a, n), t.push({
    event: a,
    listeners: e
  }));
}
var Zl = null,
  rs = null;
function E9(t) {
  Zv(t, 0);
}
function Co(t) {
  var e = Hl(t);
  if (Yh(e)) return t;
}
function wp(t, e) {
  if (t === "change") return e;
}
var ag = !1;
if (za) {
  if (za) {
    if (ql = "oninput" in document, !ql) Or = document.createElement("div"), __tunnel.setAttr(Or, "oninput", "return;"), ql = typeof Or.oninput === "function";
    Ll = ql;
  } else Ll = !1;
  ag = Ll && (!document.documentMode || 9 < document.documentMode);
}
var Ll, ql, Or;
function Cp() {
  Zl && (Zl.detachEvent("onpropertychange", ng), rs = Zl = null);
}
function ng(t) {
  if (t.propertyName === "value" && Co(rs)) {
    var e = [];
    eg(e, rs, t, yd(t)), Xh(E9, e);
  }
}
function B9(t, e, a) {
  t === "focusin" ? (Cp(), Zl = e, rs = a, Zl.attachEvent("onpropertychange", ng)) : t === "focusout" && Cp();
}
function _9(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown") return Co(rs);
}
function D9(t, e) {
  if (t === "click") return Co(e);
}
function N9(t, e) {
  if (t === "input" || t === "change") return Co(e);
}
function k9(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
var Ee = typeof Object.is === "function" ? Object.is : k9;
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
function Sp(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function Ep(t, e) {
  var a = Sp(t);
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
    a = Sp(a);
  }
}
function ig(t, e) {
  return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ig(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
}
function lg(t) {
  t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
  for (var e = Zr(t.document); e instanceof t.HTMLIFrameElement;) {
    try {
      var a = typeof e.contentWindow.location.href === "string";
    } catch (n) {
      a = !1;
    }
    if (a) t = e.contentWindow;else break;
    e = Zr(t.document);
  }
  return e;
}
function wd(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
}
var O9 = za && "documentMode" in document && 11 >= document.documentMode,
  Ti = null,
  Nu = null,
  Il = null,
  ku = !1;
function Bp(t, e, a) {
  var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
  ku || Ti == null || Ti !== Zr(n) || (n = Ti, "selectionStart" in n && wd(n) ? n = {
    start: n.selectionStart,
    end: n.selectionEnd
  } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
    anchorNode: n.anchorNode,
    anchorOffset: n.anchorOffset,
    focusNode: n.focusNode,
    focusOffset: n.focusOffset
  }), Il && os(Il, n) || (Il = n, n = fo(Nu, "onSelect"), 0 < n.length && (e = new xo("onSelect", "select", null, e, a), t.push({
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
  sg = {};
za && (sg = __tunnel.getStyle(document.createElement("div")), "AnimationEvent" in window || (delete Mi.animationend.animation, delete Mi.animationiteration.animation, delete Mi.animationstart.animation), "TransitionEvent" in window || delete Mi.transitionend.transition);
function ii(t) {
  if (Vc[t]) return Vc[t];
  if (!Mi[t]) return t;
  var e = Mi[t],
    a;
  for (a in e) if (e.hasOwnProperty(a) && a in sg) return Vc[t] = e[a];
  return t;
}
var rg = ii("animationend"),
  og = ii("animationiteration"),
  cg = ii("animationstart"),
  T9 = ii("transitionrun"),
  M9 = ii("transitionstart"),
  z9 = ii("transitioncancel"),
  ug = ii("transitionend"),
  dg = new Map(),
  Ou = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
Ou.push("scrollEnd");
function $e(t, e) {
  dg.set(t, e), ai(e, [t]);
}
var Ir = typeof reportError === "function" ? reportError : function (t) {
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
function So() {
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
    l !== 0 && fg(a, i, l);
  }
}
function Eo(t, e, a, n) {
  Oe[zi++] = t, Oe[zi++] = e, Oe[zi++] = a, Oe[zi++] = n, Cd |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
}
function Sd(t, e, a, n) {
  return Eo(t, e, a, n), Wr(t);
}
function li(t, e) {
  return Eo(t, null, null, e), Wr(t);
}
function fg(t, e, a) {
  t.lanes |= a;
  var n = t.alternate;
  n !== null && (n.lanes |= a);
  for (var i = !1, l = t.return; l !== null;) l.childLanes |= a, n = l.alternate, n !== null && (n.childLanes |= a), l.tag === 22 && (t = l.stateNode, t === null || t._visibility & 1 || (i = !0)), t = l, l = l.return;
  return t.tag === 3 ? (l = t.stateNode, i && e !== null && (i = 31 - Se(a), t = l.hiddenUpdates, n = t[i], n === null ? t[i] = [e] : n.push(e), e.lane = a | 536870912), l) : null;
}
function Wr(t) {
  if (50 < ns) throw ns = 0, $u = null, Error(B(185));
  for (var e = t.return; e !== null;) t = e, e = t.return;
  return t.tag === 3 ? t.stateNode : null;
}
var Gi = {};
function G9(t, e, a, n) {
  this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ae(t, e, a, n) {
  return new G9(t, e, a, n);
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
function mg(t, e) {
  t.flags &= 65011714;
  var a = t.alternate;
  return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }), t;
}
function Tr(t, e, a, n, i, l) {
  var s = 0;
  if (n = t, typeof t === "function") Ed(t) && (s = 1);else if (typeof t === "string") s = qA(t, a, da.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;else t: switch (t) {
    case yu:
      return t = Ae(31, a, e, i), t.elementType = yu, t.lanes = l, t;
    case _i:
      return Yn(a.children, i, l, e);
    case Oh:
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
        case Th:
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
function pg(t) {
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
var _p = new WeakMap();
function Re(t, e) {
  if (typeof t === "object" && t !== null) {
    var a = _p.get(t);
    if (a !== void 0) return a;
    return e = {
      value: t,
      source: e,
      stack: op(e)
    }, _p.set(t, e), e;
  }
  return {
    value: t,
    source: e,
    stack: op(e)
  };
}
var Ri = [],
  Ui = 0,
  Xr = null,
  cs = 0,
  Me = [],
  ze = 0,
  gn = null,
  oa = 1,
  ca = "";
function Ba(t, e) {
  Ri[Ui++] = cs, Ri[Ui++] = Xr, Xr = t, cs = e;
}
function hg(t, e, a) {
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
  t.return !== null && (Ba(t, 1), hg(t, 1, 0));
}
function _d(t) {
  for (; t === Xr;) Xr = Ri[--Ui], Ri[Ui] = null, cs = Ri[--Ui], Ri[Ui] = null;
  for (; t === gn;) gn = Me[--ze], Me[ze] = null, ca = Me[--ze], Me[ze] = null, oa = Me[--ze], Me[ze] = null;
}
function gg(t, e) {
  Me[ze++] = oa, Me[ze++] = ca, Me[ze++] = gn, oa = e.id, ca = e.overflow, gn = t;
}
var Zt = null,
  mt = null,
  Z = !1,
  un = null,
  Ue = !1,
  Tu = Error(B(519));
function vn(t) {
  var e = Error(B(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
  throw us(Re(e, t)), Tu;
}
function Dp(t) {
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
      Q("invalid", e), Vh(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
      break;
    case "select":
      Q("invalid", e);
      break;
    case "textarea":
      Q("invalid", e), Ih(e, n.value, n.defaultValue, n.children);
  }
  a = n.children, typeof a !== "string" && typeof a !== "number" && typeof a !== "bigint" || e.textContent === "" + a || n.suppressHydrationWarning === !0 || Xv(e.textContent, a) ? (n.popover != null && (Q("beforetoggle", e), Q("toggle", e)), n.onScroll != null && Q("scroll", e), n.onScrollEnd != null && Q("scrollend", e), n.onClick != null && (e.onclick = Na), e = !0) : e = !1, e || vn(t, !0);
}
function Np(t) {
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
  if (!Z) return Np(t), Z = !0, !1;
  var e = t.tag,
    a;
  if (a = e !== 3 && e !== 27) {
    if (a = e === 5) a = t.type, a = !(a !== "form" && a !== "button") || ld(t.type, t.memoizedProps);
    a = !a;
  }
  if (a && mt && vn(t), Np(t), e === 13) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    mt = hh(t);
  } else if (e === 31) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    mt = hh(t);
  } else e === 27 ? (e = mt, xn(t.type) ? (t = cd, cd = null, mt = t) : mt = e) : mt = Zt ? Le(t.stateNode.nextSibling) : null;
  return !0;
}
function Jn() {
  mt = Zt = null, Z = !1;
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
    } else if (i === Kr.current) {
      if (s = i.alternate, s === null) throw Error(B(387));
      s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(gs) : t = [gs]);
    }
    i = i.return;
  }
  t !== null && Gu(e, t, a, n), e.flags |= 262144;
}
function Jr(t) {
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
  return vg(si, t);
}
function br(t, e) {
  return si === null && $n(t), vg(t, e);
}
function vg(t, e) {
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
var R9 = typeof AbortController < "u" ? AbortController : function () {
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
  U9 = Un,
  F9 = Rn,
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
    controller: new R9(),
    data: new Map(),
    refCount: 0
  };
}
function Es(t) {
  t.refCount--, t.refCount === 0 && U9(F9, function () {
    t.controller.abort();
  });
}
var Wl = null,
  Ru = 0,
  Wi = 0,
  ji = null;
function H9(t, e) {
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
  return Ru++, e.then(kp, kp), e;
}
function kp() {
  if (--Ru === 0 && Wl !== null) {
    ji !== null && (ji.status = "fulfilled");
    var t = Wl;
    Wl = null, Wi = 0, ji = null;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
}
function L9(t, e) {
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
var Op = H.S;
H.S = function (t, e) {
  Dv = we(), typeof e === "object" && e !== null && typeof e.then === "function" && H9(t, e), Op !== null && Op(t, e);
};
var Vn = fa(null);
function Nd() {
  var t = Vn.current;
  return t !== null ? t : st.pooledCache;
}
function Mr(t, e) {
  e === null ? ot(Vn, Vn.current) : ot(Vn, e.pool);
}
function yg() {
  var t = Nd();
  return t === null ? null : {
    parent: Mt._currentValue,
    pool: t
  };
}
var ll = Error(B(460)),
  kd = Error(B(474)),
  Bo = Error(B(542)),
  $r = {
    then: function () {}
  };
function Tp(t) {
  return t = t.status, t === "fulfilled" || t === "rejected";
}
function bg(t, e, a) {
  switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Na, Na), e = a), e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw t = e.reason, zp(t), t;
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
          throw t = e.reason, zp(t), t;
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
function Mp() {
  if (Zn === null) throw Error(B(459));
  var t = Zn;
  return Zn = null, t;
}
function zp(t) {
  if (t === ll || t === Bo) throw Error(B(483));
}
var Ki = null,
  ds = 0;
function Ar(t) {
  var e = ds;
  return ds += 1, Ki === null && (Ki = []), bg(Ki, t, e);
}
function Ml(t, e) {
  e = e.props.ref, t.ref = e !== void 0 ? e : null;
}
function xr(t, e) {
  if (e.$$typeof === B0) throw Error(B(525));
  throw t = Object.prototype.toString.call(e), Error(B(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t));
}
function Ag(t) {
  function e(u, h) {
    if (t) {
      var y = u.deletions;
      y === null ? (u.deletions = [h], u.flags |= 16) : y.push(h);
    }
  }
  function a(u, h) {
    if (!t) return null;
    for (; h !== null;) e(u, h), h = h.sibling;
    return null;
  }
  function n(u) {
    for (var h = new Map(); u !== null;) u.key !== null ? h.set(u.key, u) : h.set(u.index, u), u = u.sibling;
    return h;
  }
  function i(u, h) {
    return u = Oa(u, h), u.index = 0, u.sibling = null, u;
  }
  function l(u, h, y) {
    if (u.index = y, !t) return u.flags |= 1048576, h;
    if (y = u.alternate, y !== null) return y = y.index, y < h ? (u.flags |= 67108866, h) : y;
    return u.flags |= 67108866, h;
  }
  function s(u) {
    return t && u.alternate === null && (u.flags |= 67108866), u;
  }
  function r(u, h, y, w) {
    if (h === null || h.tag !== 6) return h = Zc(y, u.mode, w), h.return = u, h;
    return h = i(h, y), h.return = u, h;
  }
  function c(u, h, y, w) {
    var C = y.type;
    if (C === _i) return f(u, h, y.props.children, w, y.key);
    if (h !== null && (h.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Ja && jn(C) === h.type)) return h = i(h, y.props), Ml(h, y), h.return = u, h;
    return h = Tr(y.type, y.key, y.props, null, u.mode, w), Ml(h, y), h.return = u, h;
  }
  function d(u, h, y, w) {
    if (h === null || h.tag !== 4 || h.stateNode.containerInfo !== y.containerInfo || h.stateNode.implementation !== y.implementation) return h = Ic(y, u.mode, w), h.return = u, h;
    return h = i(h, y.children || []), h.return = u, h;
  }
  function f(u, h, y, w, C) {
    if (h === null || h.tag !== 7) return h = Yn(y, u.mode, w, C), h.return = u, h;
    return h = i(h, y), h.return = u, h;
  }
  function p(u, h, y) {
    if (typeof h === "string" && h !== "" || typeof h === "number" || typeof h === "bigint") return h = Zc("" + h, u.mode, y), h.return = u, h;
    if (typeof h === "object" && h !== null) {
      switch (h.$$typeof) {
        case mr:
          return y = Tr(h.type, h.key, h.props, null, u.mode, y), Ml(y, h), y.return = u, y;
        case Ul:
          return h = Ic(h, u.mode, y), h.return = u, h;
        case Ja:
          return h = jn(h), p(u, h, y);
      }
      if (Fl(h) || Ol(h)) return h = Yn(h, u.mode, y, null), h.return = u, h;
      if (typeof h.then === "function") return p(u, Ar(h), y);
      if (h.$$typeof === Da) return p(u, br(u, h), y);
      xr(u, h);
    }
    return null;
  }
  function m(u, h, y, w) {
    var C = h !== null ? h.key : null;
    if (typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint") return C !== null ? null : r(u, h, "" + y, w);
    if (typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case mr:
          return y.key === C ? c(u, h, y, w) : null;
        case Ul:
          return y.key === C ? d(u, h, y, w) : null;
        case Ja:
          return y = jn(y), m(u, h, y, w);
      }
      if (Fl(y) || Ol(y)) return C !== null ? null : f(u, h, y, w, null);
      if (typeof y.then === "function") return m(u, h, Ar(y), w);
      if (y.$$typeof === Da) return m(u, h, br(u, y), w);
      xr(u, y);
    }
    return null;
  }
  function g(u, h, y, w, C) {
    if (typeof w === "string" && w !== "" || typeof w === "number" || typeof w === "bigint") return u = u.get(y) || null, r(h, u, "" + w, C);
    if (typeof w === "object" && w !== null) {
      switch (w.$$typeof) {
        case mr:
          return u = u.get(w.key === null ? y : w.key) || null, c(h, u, w, C);
        case Ul:
          return u = u.get(w.key === null ? y : w.key) || null, d(h, u, w, C);
        case Ja:
          return w = jn(w), g(u, h, y, w, C);
      }
      if (Fl(w) || Ol(w)) return u = u.get(y) || null, f(h, u, w, C, null);
      if (typeof w.then === "function") return g(u, h, y, Ar(w), C);
      if (w.$$typeof === Da) return g(u, h, y, br(h, w), C);
      xr(h, w);
    }
    return null;
  }
  function x(u, h, y, w) {
    for (var C = null, S = null, E = h, N = h = 0, G = null; E !== null && N < y.length; N++) {
      E.index > N ? (G = E, E = null) : G = E.sibling;
      var M = m(u, E, y[N], w);
      if (M === null) {
        E === null && (E = G);
        break;
      }
      t && E && M.alternate === null && e(u, E), h = l(M, h, N), S === null ? C = M : S.sibling = M, S = M, E = G;
    }
    if (N === y.length) return a(u, E), Z && Ba(u, N), C;
    if (E === null) {
      for (; N < y.length; N++) E = p(u, y[N], w), E !== null && (h = l(E, h, N), S === null ? C = E : S.sibling = E, S = E);
      return Z && Ba(u, N), C;
    }
    for (E = n(E); N < y.length; N++) G = g(E, u, N, y[N], w), G !== null && (t && G.alternate !== null && E.delete(G.key === null ? N : G.key), h = l(G, h, N), S === null ? C = G : S.sibling = G, S = G);
    return t && E.forEach(function (F) {
      return e(u, F);
    }), Z && Ba(u, N), C;
  }
  function A(u, h, y, w) {
    if (y == null) throw Error(B(151));
    for (var C = null, S = null, E = h, N = h = 0, G = null, M = y.next(); E !== null && !M.done; N++, M = y.next()) {
      E.index > N ? (G = E, E = null) : G = E.sibling;
      var F = m(u, E, M.value, w);
      if (F === null) {
        E === null && (E = G);
        break;
      }
      t && E && F.alternate === null && e(u, E), h = l(F, h, N), S === null ? C = F : S.sibling = F, S = F, E = G;
    }
    if (M.done) return a(u, E), Z && Ba(u, N), C;
    if (E === null) {
      for (; !M.done; N++, M = y.next()) M = p(u, M.value, w), M !== null && (h = l(M, h, N), S === null ? C = M : S.sibling = M, S = M);
      return Z && Ba(u, N), C;
    }
    for (E = n(E); !M.done; N++, M = y.next()) M = g(E, u, N, M.value, w), M !== null && (t && M.alternate !== null && E.delete(M.key === null ? N : M.key), h = l(M, h, N), S === null ? C = M : S.sibling = M, S = M);
    return t && E.forEach(function (j) {
      return e(u, j);
    }), Z && Ba(u, N), C;
  }
  function b(u, h, y, w) {
    if (typeof y === "object" && y !== null && y.type === _i && y.key === null && (y = y.props.children), typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case mr:
          t: {
            for (var C = y.key; h !== null;) {
              if (h.key === C) {
                if (C = y.type, C === _i) {
                  if (h.tag === 7) {
                    a(u, h.sibling), w = i(h, y.props.children), w.return = u, u = w;
                    break t;
                  }
                } else if (h.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Ja && jn(C) === h.type) {
                  a(u, h.sibling), w = i(h, y.props), Ml(w, y), w.return = u, u = w;
                  break t;
                }
                a(u, h);
                break;
              } else e(u, h);
              h = h.sibling;
            }
            y.type === _i ? (w = Yn(y.props.children, u.mode, w, y.key), w.return = u, u = w) : (w = Tr(y.type, y.key, y.props, null, u.mode, w), Ml(w, y), w.return = u, u = w);
          }
          return s(u);
        case Ul:
          t: {
            for (C = y.key; h !== null;) {
              if (h.key === C) {
                if (h.tag === 4 && h.stateNode.containerInfo === y.containerInfo && h.stateNode.implementation === y.implementation) {
                  a(u, h.sibling), w = i(h, y.children || []), w.return = u, u = w;
                  break t;
                } else {
                  a(u, h);
                  break;
                }
              } else e(u, h);
              h = h.sibling;
            }
            w = Ic(y, u.mode, w), w.return = u, u = w;
          }
          return s(u);
        case Ja:
          return y = jn(y), b(u, h, y, w);
      }
      if (Fl(y)) return x(u, h, y, w);
      if (Ol(y)) {
        if (C = Ol(y), typeof C !== "function") throw Error(B(150));
        return y = C.call(y), A(u, h, y, w);
      }
      if (typeof y.then === "function") return b(u, h, Ar(y), w);
      if (y.$$typeof === Da) return b(u, h, br(u, y), w);
      xr(u, y);
    }
    return typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint" ? (y = "" + y, h !== null && h.tag === 6 ? (a(u, h.sibling), w = i(h, y), w.return = u, u = w) : (a(u, h), w = Zc(y, u.mode, w), w.return = u, u = w), s(u)) : a(u, h);
  }
  return function (u, h, y, w) {
    try {
      ds = 0;
      var C = b(u, h, y, w);
      return Ki = null, C;
    } catch (E) {
      if (E === ll || E === Bo) throw E;
      var S = Ae(29, E, null, u.mode);
      return S.lanes = w, S.return = u, S;
    } finally {}
  };
}
var Pn = Ag(!0),
  xg = Ag(!1),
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
    return i === null ? e.next = e : (e.next = i.next, i.next = e), n.pending = e, e = Wr(t), fg(t, null, a), e;
  }
  return Eo(t, n, e, a), Wr(t);
}
function Xl(t, e, a) {
  if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Fh(t, a);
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
    var p = i.baseState;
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
          var x = t,
            A = r;
          m = e;
          var b = a;
          switch (A.tag) {
            case 1:
              if (x = A.payload, typeof x === "function") {
                p = x.call(b, p, m);
                break t;
              }
              p = x;
              break t;
            case 3:
              x.flags = x.flags & -65537 | 128;
            case 0:
              if (x = A.payload, m = typeof x === "function" ? x.call(b, p, m) : x, m === null || m === void 0) break t;
              p = pt({}, p, m);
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
      }, f === null ? (d = f = g, c = p) : f = f.next = g, s |= m;
      if (r = r.next, r === null) if (r = i.shared.pending, r === null) break;else g = r, r = g.next, g.next = null, i.lastBaseUpdate = g, i.shared.pending = null;
    } while (1);
    f === null && (c = p), i.baseState = c, i.firstBaseUpdate = d, i.lastBaseUpdate = f, l === null && (i.shared.lanes = 0), bn |= s, t.lanes = s, t.memoizedState = p;
  }
}
function wg(t, e) {
  if (typeof t !== "function") throw Error(B(191, t));
  t.call(e);
}
function Cg(t, e) {
  var a = t.callbacks;
  if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) wg(a[t], e);
}
var Xi = fa(null),
  Pr = fa(0);
function Gp(t, e) {
  t = Fa, ot(Pr, t), ot(Xi, e), Fa = t | e.baseLanes;
}
function Hu() {
  ot(Pr, Fa), ot(Xi, Xi.current);
}
function Td() {
  Fa = Pr.current, qt(Xi), qt(Pr);
}
var Be = fa(null),
  Fe = null;
function tn(t) {
  var e = t.alternate;
  ot(Et, Et.current & 1), ot(Be, t), Fe === null && (e === null || Xi.current !== null ? Fe = t : e.memoizedState !== null && (Fe = t));
}
function Lu(t) {
  ot(Et, Et.current), ot(Be, t), Fe === null && (Fe = t);
}
function Sg(t) {
  t.tag === 22 ? (ot(Et, Et.current), ot(Be, t), Fe === null && (Fe = t)) : en(t);
}
function en() {
  ot(Et, Et.current), ot(Be, Be.current);
}
function be(t) {
  qt(Be), Fe === t && (Fe = null), qt(Et);
}
var Et = fa(0);
function to(t) {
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
  L = null,
  lt = null,
  Ot = null,
  eo = !1,
  Qi = !1,
  ti = !1,
  ao = 0,
  fs = 0,
  Yi = null,
  q9 = 0;
function wt() {
  throw Error(B(321));
}
function Md(t, e) {
  if (e === null) return !1;
  for (var a = 0; a < e.length && a < t.length; a++) if (!Ee(t[a], e[a])) return !1;
  return !0;
}
function zd(t, e, a, n, i, l) {
  return Ga = l, L = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, H.H = t === null || t.memoizedState === null ? ev : Yd, ti = !1, l = a(n, i), ti = !1, Qi && (l = Bg(e, a, n, i)), Eg(t), l;
}
function Eg(t) {
  H.H = ms;
  var e = lt !== null && lt.next !== null;
  if (Ga = 0, Ot = lt = L = null, eo = !1, fs = 0, Yi = null, e) throw Error(B(300));
  t === null || zt || (t = t.dependencies, t !== null && Jr(t) && (zt = !0));
}
function Bg(t, e, a, n) {
  L = t;
  var i = 0;
  do {
    if (Qi && (Yi = null), fs = 0, Qi = !1, 25 <= i) throw Error(B(301));
    if (i += 1, Ot = lt = null, t.updateQueue != null) {
      var l = t.updateQueue;
      l.lastEffect = null, l.events = null, l.stores = null, l.memoCache != null && (l.memoCache.index = 0);
    }
    H.H = av, l = e(a, n);
  } while (Qi);
  return l;
}
function j9() {
  var t = H.H,
    e = t.useState()[0];
  return e = typeof e.then === "function" ? Bs(e) : e, t = t.useState()[0], (lt !== null ? lt.memoizedState : null) !== t && (L.flags |= 1024), e;
}
function Gd() {
  var t = ao !== 0;
  return ao = 0, t;
}
function Rd(t, e, a) {
  e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
}
function Ud(t) {
  if (eo) {
    for (t = t.memoizedState; t !== null;) {
      var e = t.queue;
      e !== null && (e.pending = null), t = t.next;
    }
    eo = !1;
  }
  Ga = 0, Ot = lt = L = null, Qi = !1, fs = ao = 0, Yi = null;
}
function ne() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return Ot === null ? L.memoizedState = Ot = t : Ot = Ot.next = t, Ot;
}
function Bt() {
  if (lt === null) {
    var t = L.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = lt.next;
  var e = Ot === null ? L.memoizedState : Ot.next;
  if (e !== null) Ot = e, lt = t;else {
    if (t === null) {
      if (L.alternate === null) throw Error(B(467));
      throw Error(B(310));
    }
    lt = t, t = {
      memoizedState: lt.memoizedState,
      baseState: lt.baseState,
      baseQueue: lt.baseQueue,
      queue: lt.queue,
      next: null
    }, Ot === null ? L.memoizedState = Ot = t : Ot = Ot.next = t;
  }
  return Ot;
}
function _o() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function Bs(t) {
  var e = fs;
  return fs += 1, Yi === null && (Yi = []), t = bg(Yi, t, e), e = L, (Ot === null ? e.memoizedState : Ot.next) === null && (e = e.alternate, H.H = e === null || e.memoizedState === null ? ev : Yd), t;
}
function Do(t) {
  if (t !== null && typeof t === "object") {
    if (typeof t.then === "function") return Bs(t);
    if (t.$$typeof === Da) return It(t);
  }
  throw Error(B(438, String(t)));
}
function Fd(t) {
  var e = null,
    a = L.updateQueue;
  if (a !== null && (e = a.memoCache), e == null) {
    var n = L.alternate;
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
  }), a === null && (a = _o(), L.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0) for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = _0;
  return e.index++, a;
}
function Ra(t, e) {
  return typeof e === "function" ? e(t) : e;
}
function zr(t) {
  var e = Bt();
  return Hd(e, lt, t);
}
function Hd(t, e, a) {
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
      var p = d.lane & -536870913;
      if (p !== d.lane ? (V & p) === p : (Ga & p) === p) {
        var m = d.revertLane;
        if (m === 0) c !== null && (c = c.next = {
          lane: 0,
          revertLane: 0,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }), p === Wi && (f = !0);else if ((Ga & m) === m) {
          d = d.next, m === Wi && (f = !0);
          continue;
        } else p = {
          lane: 0,
          revertLane: d.revertLane,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }, c === null ? (r = c = p, s = l) : c = c.next = p, L.lanes |= m, bn |= m;
        p = d.action, ti && a(l, p), l = d.hasEagerState ? d.eagerState : a(l, p);
      } else m = {
        lane: p,
        revertLane: d.revertLane,
        gesture: d.gesture,
        action: d.action,
        hasEagerState: d.hasEagerState,
        eagerState: d.eagerState,
        next: null
      }, c === null ? (r = c = m, s = l) : c = c.next = m, L.lanes |= p, bn |= p;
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
function _g(t, e, a) {
  var n = L,
    i = Bt(),
    l = Z;
  if (l) {
    if (a === void 0) throw Error(B(407));
    a = a();
  } else a = e();
  var s = !Ee((lt || i).memoizedState, a);
  if (s && (i.memoizedState = a, zt = !0), i = i.queue, Ld(kg.bind(null, n, i, t), [t]), i.getSnapshot !== e || s || Ot !== null && Ot.memoizedState.tag & 1) {
    if (n.flags |= 2048, Ji(9, {
      destroy: void 0
    }, Ng.bind(null, n, i, a, e), null), st === null) throw Error(B(349));
    l || (Ga & 127) !== 0 || Dg(n, e, a);
  }
  return a;
}
function Dg(t, e, a) {
  t.flags |= 16384, t = {
    getSnapshot: e,
    value: a
  }, e = L.updateQueue, e === null ? (e = _o(), L.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
}
function Ng(t, e, a, n) {
  e.value = a, e.getSnapshot = n, Og(e) && Tg(t);
}
function kg(t, e, a) {
  return a(function () {
    Og(e) && Tg(t);
  });
}
function Og(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var a = e();
    return !Ee(t, a);
  } catch (n) {
    return !0;
  }
}
function Tg(t) {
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
function Mg(t, e, a, n) {
  return t.baseState = a, Hd(t, lt, typeof n === "function" ? n : Ra);
}
function K9(t, e, a, n, i) {
  if (ko(t)) throw Error(B(485));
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
    H.T !== null ? a(!0) : l.isTransition = !1, n(l), a = e.pending, a === null ? (l.next = e.pending = l, zg(e, l)) : (l.next = a.next, e.pending = a.next = l);
  }
}
function zg(t, e) {
  var {
      action: a,
      payload: n
    } = e,
    i = t.state;
  if (e.isTransition) {
    var l = H.T,
      s = {};
    H.T = s;
    try {
      var r = a(i, n),
        c = H.S;
      c !== null && c(s, r), Rp(t, e, r);
    } catch (d) {
      ju(t, e, d);
    } finally {
      l !== null && s.types !== null && (l.types = s.types), H.T = l;
    }
  } else try {
    l = a(i, n), Rp(t, e, l);
  } catch (d) {
    ju(t, e, d);
  }
}
function Rp(t, e, a) {
  a !== null && typeof a === "object" && typeof a.then === "function" ? a.then(function (n) {
    Up(t, e, n);
  }, function (n) {
    return ju(t, e, n);
  }) : Up(t, e, a);
}
function Up(t, e, a) {
  e.status = "fulfilled", e.value = a, Gg(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, zg(t, a)));
}
function ju(t, e, a) {
  var n = t.pending;
  if (t.pending = null, n !== null) {
    n = n.next;
    do e.status = "rejected", e.reason = a, Gg(e), e = e.next; while (e !== n);
  }
  __tunnel.setUrlProp(t, "action", null);
}
function Gg(t) {
  t = t.listeners;
  for (var e = 0; e < t.length; e++) (0, t[e])();
}
function Rg(t, e) {
  return e;
}
function Fp(t, e) {
  if (Z) {
    var a = st.formState;
    if (a !== null) {
      t: {
        var n = L;
        if (Z) {
          if (mt) {
            e: {
              var i = mt;
              for (var l = Ue; i.nodeType !== 8;) {
                if (!l) {
                  i = null;
                  break e;
                }
                if (i = Le(i.nextSibling), i === null) {
                  i = null;
                  break e;
                }
              }
              l = i.data, i = l === "F!" || l === "F" ? i : null;
            }
            if (i) {
              mt = Le(i.nextSibling), n = i.data === "F!";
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
    lastRenderedReducer: Rg,
    lastRenderedState: e
  }, a.queue = n, a = $g.bind(null, L, n), n.dispatch = a, n = qu(!1), l = Qd.bind(null, L, !1, n.queue), n = ne(), i = {
    state: e,
    dispatch: null,
    action: t,
    pending: null
  }, n.queue = i, a = K9.bind(null, L, i, l, a), i.dispatch = a, n.memoizedState = t, [e, a, !1];
}
function Hp(t) {
  var e = Bt();
  return Ug(e, lt, t);
}
function Ug(t, e, a) {
  if (e = Hd(t, e, Rg)[0], t = zr(Ra)[0], typeof e === "object" && e !== null && typeof e.then === "function") try {
    var n = Bs(e);
  } catch (s) {
    if (s === ll) throw Bo;
    throw s;
  } else n = e;
  e = Bt();
  var i = e.queue,
    l = i.dispatch;
  return a !== e.memoizedState && (L.flags |= 2048, Ji(9, {
    destroy: void 0
  }, Q9.bind(null, i, a), null)), [n, l, t];
}
function Q9(t, e) {
  __tunnel.setUrlProp(t, "action", e);
}
function Lp(t) {
  var e = Bt(),
    a = lt;
  if (a !== null) return Ug(e, a, t);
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
  }, e = L.updateQueue, e === null && (e = _o(), L.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (n = a.next, a.next = t, t.next = n, e.lastEffect = t), t;
}
function Fg() {
  return Bt().memoizedState;
}
function Gr(t, e, a, n) {
  var i = ne();
  L.flags |= t, i.memoizedState = Ji(1 | e, {
    destroy: void 0
  }, a, n === void 0 ? null : n);
}
function No(t, e, a, n) {
  var i = Bt();
  n = n === void 0 ? null : n;
  var l = i.memoizedState.inst;
  lt !== null && n !== null && Md(n, lt.memoizedState.deps) ? i.memoizedState = Ji(e, l, a, n) : (L.flags |= t, i.memoizedState = Ji(1 | e, l, a, n));
}
function qp(t, e) {
  Gr(8390656, 8, t, e);
}
function Ld(t, e) {
  No(2048, 8, t, e);
}
function Y9(t) {
  L.flags |= 4;
  var e = L.updateQueue;
  if (e === null) e = _o(), L.updateQueue = e, e.events = [t];else {
    var a = e.events;
    a === null ? e.events = [t] : a.push(t);
  }
}
function Hg(t) {
  var e = Bt().memoizedState;
  return Y9({
    ref: e,
    nextImpl: t
  }), function () {
    if ((X & 2) !== 0) throw Error(B(440));
    return e.impl.apply(void 0, arguments);
  };
}
function Lg(t, e) {
  return No(4, 2, t, e);
}
function qg(t, e) {
  return No(4, 4, t, e);
}
function jg(t, e) {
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
function Kg(t, e, a) {
  a = a !== null && a !== void 0 ? a.concat([t]) : null, No(4, 4, jg.bind(null, e, t), a);
}
function qd() {}
function Qg(t, e) {
  var a = Bt();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Md(e, n[1])) return n[0];
  return a.memoizedState = [t, e], t;
}
function Yg(t, e) {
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
  return t.memoizedState = a, t = kv(), L.lanes |= t, bn |= t, a;
}
function Vg(t, e, a, n) {
  if (Ee(a, e)) return a;
  if (Xi.current !== null) return t = jd(t, a, n), Ee(t, e) || (zt = !0), t;
  if ((Ga & 42) === 0 || (Ga & 1073741824) !== 0 && (V & 261930) === 0) return zt = !0, t.memoizedState = a;
  return t = kv(), L.lanes |= t, bn |= t, e;
}
function Zg(t, e, a, n, i) {
  var l = J.p;
  J.p = l !== 0 && 8 > l ? l : 8;
  var s = H.T,
    r = {};
  H.T = r, Qd(t, !1, e, a);
  try {
    var c = i(),
      d = H.S;
    if (d !== null && d(r, c), c !== null && typeof c === "object" && typeof c.then === "function") {
      var f = L9(c, n);
      Pl(t, e, f, He(t));
    } else Pl(t, e, n, He(t));
  } catch (p) {
    Pl(t, e, {
      then: function () {},
      status: "rejected",
      reason: p
    }, He());
  } finally {
    J.p = l, s !== null && r.types !== null && (s.types = r.types), H.T = s;
  }
}
function V9() {}
function Ku(t, e, a, n) {
  if (t.tag !== 5) throw Error(B(476));
  var i = Ig(t).queue;
  Zg(t, i, e, Qn, a === null ? V9 : function () {
    return Wg(t), a(n);
  });
}
function Ig(t) {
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
function Wg(t) {
  var e = Ig(t);
  e.next === null && (e = t.alternate.memoizedState), Pl(t, e.next.queue, {}, He());
}
function Kd() {
  return It(gs);
}
function Xg() {
  return Bt().memoizedState;
}
function Jg() {
  return Bt().memoizedState;
}
function Z9(t) {
  for (var e = t.return; e !== null;) {
    switch (e.tag) {
      case 24:
      case 3:
        var a = He();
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
function I9(t, e, a) {
  var n = He();
  a = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, ko(t) ? Pg(e, a) : (a = Sd(t, e, a, n), a !== null && (de(a, t, n), tv(a, e, n)));
}
function $g(t, e, a) {
  var n = He();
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
  if (ko(t)) Pg(e, i);else {
    var l = t.alternate;
    if (t.lanes === 0 && (l === null || l.lanes === 0) && (l = e.lastRenderedReducer, l !== null)) try {
      var s = e.lastRenderedState,
        r = l(s, a);
      if (i.hasEagerState = !0, i.eagerState = r, Ee(r, s)) return Eo(t, e, i, 0), st === null && So(), !1;
    } catch (c) {} finally {}
    if (a = Sd(t, e, i, n), a !== null) return de(a, t, n), tv(a, e, n), !0;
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
  }, ko(t)) {
    if (e) throw Error(B(479));
  } else e = Sd(t, a, n, 2), e !== null && de(e, t, 2);
}
function ko(t) {
  var e = t.alternate;
  return t === L || e !== null && e === L;
}
function Pg(t, e) {
  Qi = eo = !0;
  var a = t.pending;
  a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
}
function tv(t, e, a) {
  if ((a & 4194048) !== 0) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Fh(t, a);
  }
}
var ms = {
  readContext: It,
  use: Do,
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
var ev = {
    readContext: It,
    use: Do,
    useCallback: function (t, e) {
      return ne().memoizedState = [t, e === void 0 ? null : e], t;
    },
    useContext: It,
    useEffect: qp,
    useImperativeHandle: function (t, e, a) {
      a = a !== null && a !== void 0 ? a.concat([t]) : null, Gr(4194308, 4, jg.bind(null, e, t), a);
    },
    useLayoutEffect: function (t, e) {
      return Gr(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      Gr(4, 2, t, e);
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
      }, n.queue = t, t = t.dispatch = I9.bind(null, L, t), [n.memoizedState, t];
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
        a = $g.bind(null, L, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: qd,
    useDeferredValue: function (t, e) {
      var a = ne();
      return jd(a, t, e);
    },
    useTransition: function () {
      var t = qu(!1);
      return t = Zg.bind(null, L, t.queue, !0, !1), ne().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function (t, e, a) {
      var n = L,
        i = ne();
      if (Z) {
        if (a === void 0) throw Error(B(407));
        a = a();
      } else {
        if (a = e(), st === null) throw Error(B(349));
        (V & 127) !== 0 || Dg(n, e, a);
      }
      i.memoizedState = a;
      var l = {
        value: a,
        getSnapshot: e
      };
      return i.queue = l, qp(kg.bind(null, n, l, t), [t]), n.flags |= 2048, Ji(9, {
        destroy: void 0
      }, Ng.bind(null, n, l, a, e), null), a;
    },
    useId: function () {
      var t = ne(),
        e = st.identifierPrefix;
      if (Z) {
        var a = ca,
          n = oa;
        a = (n & ~(1 << 32 - Se(n) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = ao++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else a = q9++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Kd,
    useFormState: Fp,
    useActionState: Fp,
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
      return e.queue = a, e = Qd.bind(null, L, !0, a), a.dispatch = e, [t, e];
    },
    useMemoCache: Fd,
    useCacheRefresh: function () {
      return ne().memoizedState = Z9.bind(null, L);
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
    use: Do,
    useCallback: Qg,
    useContext: It,
    useEffect: Ld,
    useImperativeHandle: Kg,
    useInsertionEffect: Lg,
    useLayoutEffect: qg,
    useMemo: Yg,
    useReducer: zr,
    useRef: Fg,
    useState: function () {
      return zr(Ra);
    },
    useDebugValue: qd,
    useDeferredValue: function (t, e) {
      var a = Bt();
      return Vg(a, lt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = zr(Ra)[0],
        e = Bt().memoizedState;
      return [typeof t === "boolean" ? t : Bs(t), e];
    },
    useSyncExternalStore: _g,
    useId: Xg,
    useHostTransitionStatus: Kd,
    useFormState: Hp,
    useActionState: Hp,
    useOptimistic: function (t, e) {
      var a = Bt();
      return Mg(a, lt, t, e);
    },
    useMemoCache: Fd,
    useCacheRefresh: Jg
  };
Yd.useEffectEvent = Hg;
var av = {
  readContext: It,
  use: Do,
  useCallback: Qg,
  useContext: It,
  useEffect: Ld,
  useImperativeHandle: Kg,
  useInsertionEffect: Lg,
  useLayoutEffect: qg,
  useMemo: Yg,
  useReducer: Jc,
  useRef: Fg,
  useState: function () {
    return Jc(Ra);
  },
  useDebugValue: qd,
  useDeferredValue: function (t, e) {
    var a = Bt();
    return lt === null ? jd(a, t, e) : Vg(a, lt.memoizedState, t, e);
  },
  useTransition: function () {
    var t = Jc(Ra)[0],
      e = Bt().memoizedState;
    return [typeof t === "boolean" ? t : Bs(t), e];
  },
  useSyncExternalStore: _g,
  useId: Xg,
  useHostTransitionStatus: Kd,
  useFormState: Lp,
  useActionState: Lp,
  useOptimistic: function (t, e) {
    var a = Bt();
    if (lt !== null) return Mg(a, lt, t, e);
    return a.baseState = t, [t, a.queue.dispatch];
  },
  useMemoCache: Fd,
  useCacheRefresh: Jg
};
av.useEffectEvent = Hg;
function $c(t, e, a, n) {
  e = t.memoizedState, a = a(n, e), a = a === null || a === void 0 ? e : pt({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
}
var Qu = {
  enqueueSetState: function (t, e, a) {
    t = t._reactInternals;
    var n = He(),
      i = In(n);
    i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (de(e, t, n), Xl(e, t, n));
  },
  enqueueReplaceState: function (t, e, a) {
    t = t._reactInternals;
    var n = He(),
      i = In(n);
    i.tag = 1, i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Wn(t, i, n), e !== null && (de(e, t, n), Xl(e, t, n));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var a = He(),
      n = In(a);
    n.tag = 2, e !== void 0 && e !== null && (n.callback = e), e = Wn(t, n, a), e !== null && (de(e, t, a), Xl(e, t, a));
  }
};
function jp(t, e, a, n, i, l, s) {
  return t = t.stateNode, typeof t.shouldComponentUpdate === "function" ? t.shouldComponentUpdate(n, l, s) : e.prototype && e.prototype.isPureReactComponent ? !os(a, n) || !os(i, l) : !0;
}
function Kp(t, e, a, n) {
  t = e.state, typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(a, n), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(a, n), e.state !== t && Qu.enqueueReplaceState(e, e.state, null);
}
function ei(t, e) {
  var a = e;
  if ("ref" in e) {
    a = {};
    for (var n in e) n !== "ref" && (a[n] = e[n]);
  }
  if (t = t.defaultProps) {
    a === e && (a = pt({}, a));
    for (var i in t) a[i] === void 0 && (a[i] = t[i]);
  }
  return a;
}
function W9(t) {
  Ir(t);
}
function X9(t) {
  console.error(t);
}
function J9(t) {
  Ir(t);
}
function no(t, e) {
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
function Qp(t, e, a) {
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
    no(t, e);
  }, a;
}
function nv(t) {
  return t = In(t), t.tag = 3, t;
}
function iv(t, e, a, n) {
  var i = a.type.getDerivedStateFromError;
  if (typeof i === "function") {
    var l = n.value;
    t.payload = function () {
      return i(l);
    }, t.callback = function () {
      Qp(e, a, n);
    };
  }
  var s = a.stateNode;
  s !== null && typeof s.componentDidCatch === "function" && (t.callback = function () {
    Qp(e, a, n), typeof i !== "function" && (dn === null ? dn = new Set([this]) : dn.add(this));
    var r = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: r !== null ? r : ""
    });
  });
}
function $9(t, e, a, n, i) {
  if (a.flags |= 32768, n !== null && typeof n === "object" && typeof n.then === "function") {
    if (e = a.alternate, e !== null && il(e, a, i, !0), a = Be.current, a !== null) {
      switch (a.tag) {
        case 31:
        case 13:
          return Fe === null ? oo() : a.alternate === null && Ct === 0 && (Ct = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === $r ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([n]) : e.add(n), cu(t, n, i)), !1;
        case 22:
          return a.flags |= 65536, n === $r ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([n])
          }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([n]) : a.add(n)), cu(t, n, i)), !1;
      }
      throw Error(B(435, a.tag));
    }
    return cu(t, n, i), oo(), !1;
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
        if (e = a.type, l = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError === "function" || l !== null && typeof l.componentDidCatch === "function" && (dn === null || !dn.has(l)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = nv(i), iv(i, t, a, n), Xc(a, i), !1;
    }
    a = a.return;
  } while (a !== null);
  return !1;
}
var Vd = Error(B(461)),
  zt = !1;
function Yt(t, e, a, n) {
  e.child = t === null ? xg(e, null, a, n) : Pn(e, t.child, a, n);
}
function Yp(t, e, a, n, i) {
  a = a.render;
  var l = e.ref;
  if ("ref" in n) {
    var s = {};
    for (var r in n) r !== "ref" && (s[r] = n[r]);
  } else s = n;
  if ($n(e), n = zd(t, e, a, s, l, i), r = Gd(), t !== null && !zt) return Rd(t, e, i), Ua(t, e, i);
  return Z && r && Bd(e), e.flags |= 1, Yt(t, e, n, i), e.child;
}
function Vp(t, e, a, n, i) {
  if (t === null) {
    var l = a.type;
    if (typeof l === "function" && !Ed(l) && l.defaultProps === void 0 && a.compare === null) return e.tag = 15, e.type = l, lv(t, e, l, n, i);
    return t = Tr(a.type, null, n, e, e.mode, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  if (l = t.child, !Zd(t, i)) {
    var s = l.memoizedProps;
    if (a = a.compare, a = a !== null ? a : os, a(s, n) && t.ref === e.ref) return Ua(t, e, i);
  }
  return e.flags |= 1, t = Oa(l, n), t.ref = e.ref, t.return = e, e.child = t;
}
function lv(t, e, a, n, i) {
  if (t !== null) {
    var l = t.memoizedProps;
    if (os(l, n) && t.ref === e.ref) if (zt = !1, e.pendingProps = n = l, Zd(t, i)) (t.flags & 131072) !== 0 && (zt = !0);else return e.lanes = t.lanes, Ua(t, e, i);
  }
  return Vu(t, e, a, n, i);
}
function sv(t, e, a, n) {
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
      return Zp(t, e, l, a, n);
    }
    if ((a & 536870912) !== 0) e.memoizedState = {
      baseLanes: 0,
      cachePool: null
    }, t !== null && Mr(e, l !== null ? l.cachePool : null), l !== null ? Gp(e, l) : Hu(), Sg(e);else return n = e.lanes = 536870912, Zp(t, e, l !== null ? l.baseLanes | a : a, a, n);
  } else l !== null ? (Mr(e, l.cachePool), Gp(e, l), en(e), e.memoizedState = null) : (t !== null && Mr(e, null), Hu(), en(e));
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
function Zp(t, e, a, n, i) {
  var l = Nd();
  return l = l === null ? null : {
    parent: Mt._currentValue,
    pool: l
  }, e.memoizedState = {
    baseLanes: a,
    cachePool: l
  }, t !== null && Mr(e, null), Hu(), Sg(e), t !== null && il(t, e, n, !0), e.childLanes = i, null;
}
function Rr(t, e) {
  return e = io({
    mode: e.mode,
    children: e.children
  }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e;
}
function Ip(t, e, a) {
  return Pn(e, t.child, null, a), t = Rr(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
}
function P9(t, e, a) {
  var n = e.pendingProps,
    i = (e.flags & 128) !== 0;
  if (e.flags &= -129, t === null) {
    if (Z) {
      if (n.mode === "hidden") return t = Rr(e, n), e.lanes = 536870912, jl(null, t);
      if (Lu(e), (t = mt) ? (t = Pv(t, Ue), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: gn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = pg(t), a.return = e, e.child = a, Zt = e, mt = null)) : t = null, t === null) throw vn(e);
      return e.lanes = 536870912, null;
    }
    return Rr(e, n);
  }
  var l = t.memoizedState;
  if (l !== null) {
    var s = l.dehydrated;
    if (Lu(e), i) {
      if (e.flags & 256) e.flags &= -257, e = Ip(t, e, a);else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;else throw Error(B(558));
    } else if (zt || il(t, e, a, !1), i = (a & t.childLanes) !== 0, zt || i) {
      if (n = st, n !== null && (s = Hh(n, a), s !== 0 && s !== l.retryLane)) throw l.retryLane = s, li(t, s), de(n, t, s), Vd;
      oo(), e = Ip(t, e, a);
    } else t = l.treeContext, mt = Le(s.nextSibling), Zt = e, Z = !0, un = null, Ue = !1, t !== null && gg(e, t), e = Rr(e, n), e.flags |= 4096;
    return e;
  }
  return t = Oa(t.child, {
    mode: n.mode,
    children: n.children
  }), t.ref = e.ref, e.child = t, t.return = e, t;
}
function Ur(t, e) {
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
function Wp(t, e, a, n, i, l) {
  if ($n(e), e.updateQueue = null, a = Bg(e, n, a, i), Eg(t), n = Gd(), t !== null && !zt) return Rd(t, e, l), Ua(t, e, l);
  return Z && n && Bd(e), e.flags |= 1, Yt(t, e, a, l), e.child;
}
function Xp(t, e, a, n, i) {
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
    var p = a.getDerivedStateFromProps;
    f = typeof p === "function" || typeof l.getSnapshotBeforeUpdate === "function", r = e.pendingProps !== r, f || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (r || d !== s) && Kp(e, l, n, s), $a = !1;
    var m = e.memoizedState;
    l.state = m, $l(e, n, l, i), Jl(), d = e.memoizedState, r || m !== d || $a ? (typeof p === "function" && ($c(e, a, p, n), d = e.memoizedState), (c = $a || jp(e, a, c, n, m, d, s)) ? (f || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount === "function" && (e.flags |= 4194308)) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = d), l.props = n, l.state = d, l.context = s, n = c) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !1);
  } else {
    l = e.stateNode, Uu(t, e), s = e.memoizedProps, f = ei(a, s), l.props = f, p = e.pendingProps, m = l.context, d = a.contextType, c = Gi, typeof d === "object" && d !== null && (c = It(d)), r = a.getDerivedStateFromProps, (d = typeof r === "function" || typeof l.getSnapshotBeforeUpdate === "function") || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (s !== p || m !== c) && Kp(e, l, n, c), $a = !1, m = e.memoizedState, l.state = m, $l(e, n, l, i), Jl();
    var g = e.memoizedState;
    s !== p || m !== g || $a || t !== null && t.dependencies !== null && Jr(t.dependencies) ? (typeof r === "function" && ($c(e, a, r, n), g = e.memoizedState), (f = $a || jp(e, a, f, n, m, g, c) || t !== null && t.dependencies !== null && Jr(t.dependencies)) ? (d || typeof l.UNSAFE_componentWillUpdate !== "function" && typeof l.componentWillUpdate !== "function" || (typeof l.componentWillUpdate === "function" && l.componentWillUpdate(n, g, c), typeof l.UNSAFE_componentWillUpdate === "function" && l.UNSAFE_componentWillUpdate(n, g, c)), typeof l.componentDidUpdate === "function" && (e.flags |= 4), typeof l.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024)) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = g), l.props = n, l.state = g, l.context = c, n = f) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && m === t.memoizedState || (e.flags |= 1024), n = !1);
  }
  return l = n, Ur(t, e), n = (e.flags & 128) !== 0, l || n ? (l = e.stateNode, a = n && typeof a.getDerivedStateFromError !== "function" ? null : l.render(), e.flags |= 1, t !== null && n ? (e.child = Pn(e, t.child, null, i), e.child = Pn(e, null, a, i)) : Yt(t, e, a, i), e.memoizedState = l.state, t = e.child) : t = Ua(t, e, i), t;
}
function Jp(t, e, a, n) {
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
    cachePool: yg()
  };
}
function eu(t, e, a) {
  return t = t !== null ? t.childLanes & ~a : 0, e && (t |= xe), t;
}
function rv(t, e, a) {
  var n = e.pendingProps,
    i = !1,
    l = (e.flags & 128) !== 0,
    s;
  if ((s = l) || (s = t !== null && t.memoizedState === null ? !1 : (Et.current & 2) !== 0), s && (i = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
    if (Z) {
      if (i ? tn(e) : en(e), (t = mt) ? (t = Pv(t, Ue), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: gn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = pg(t), a.return = e, e.child = a, Zt = e, mt = null)) : t = null, t === null) throw vn(e);
      return od(t) ? e.lanes = 32 : e.lanes = 536870912, null;
    }
    var r = n.children;
    if (n = n.fallback, i) return en(e), i = e.mode, r = io({
      mode: "hidden",
      children: r
    }, i), n = Yn(n, i, a, null), r.return = e, n.return = e, r.sibling = n, e.child = r, n = e.child, n.memoizedState = tu(a), n.childLanes = eu(t, s, a), e.memoizedState = Pc, jl(null, n);
    return tn(e), Zu(e, r);
  }
  var c = t.memoizedState;
  if (c !== null && (r = c.dehydrated, r !== null)) {
    if (l) e.flags & 256 ? (tn(e), e.flags &= -257, e = au(t, e, a)) : e.memoizedState !== null ? (en(e), e.child = t.child, e.flags |= 128, e = null) : (en(e), r = n.fallback, i = e.mode, n = io({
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
      rd(r) || oo(), e = au(t, e, a);
    } else rd(r) ? (e.flags |= 192, e.child = t.child, e = null) : (t = c.treeContext, mt = Le(r.nextSibling), Zt = e, Z = !0, un = null, Ue = !1, t !== null && gg(e, t), e = Zu(e, n.children), e.flags |= 4096);
    return e;
  }
  if (i) return en(e), r = n.fallback, i = e.mode, c = t.child, d = c.sibling, n = Oa(c, {
    mode: "hidden",
    children: n.children
  }), n.subtreeFlags = c.subtreeFlags & 65011712, d !== null ? r = Oa(d, r) : (r = Yn(r, i, a, null), r.flags |= 2), r.return = e, n.return = e, n.sibling = r, e.child = n, jl(null, n), n = e.child, r = t.child.memoizedState, r === null ? r = tu(a) : (i = r.cachePool, i !== null ? (c = Mt._currentValue, i = i.parent !== c ? {
    parent: c,
    pool: c
  } : i) : i = yg(), r = {
    baseLanes: r.baseLanes | a,
    cachePool: i
  }), n.memoizedState = r, n.childLanes = eu(t, s, a), e.memoizedState = Pc, jl(t.child, n);
  return tn(e), a = t.child, t = a.sibling, a = Oa(a, {
    mode: "visible",
    children: n.children
  }), a.return = e, a.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = a, e.memoizedState = null, a;
}
function Zu(t, e) {
  return e = io({
    mode: "visible",
    children: e
  }, t.mode), e.return = t, t.child = e;
}
function io(t, e) {
  return t = Ae(22, t, null, e), t.lanes = 0, t;
}
function au(t, e, a) {
  return Pn(e, t.child, null, a), t = Zu(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t;
}
function $p(t, e, a) {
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
function ov(t, e, a) {
  var n = e.pendingProps,
    i = n.revealOrder,
    l = n.tail;
  n = n.children;
  var s = Et.current,
    r = (s & 2) !== 0;
  if (r ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, ot(Et, s), Yt(t, e, n, a), n = Z ? cs : 0, !r && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
    if (t.tag === 13) t.memoizedState !== null && $p(t, a, e);else if (t.tag === 19) $p(t, a, e);else if (t.child !== null) {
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
      for (i = null; a !== null;) t = a.alternate, t !== null && to(t) === null && (i = a), a = a.sibling;
      a = i, a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), nu(e, !1, i, a, l, n);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      a = null, i = e.child;
      for (e.child = null; i !== null;) {
        if (t = i.alternate, t !== null && to(t) === null) {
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
  return t = t.dependencies, t !== null && Jr(t) ? !0 : !1;
}
function tA(t, e, a) {
  switch (e.tag) {
    case 3:
      Qr(e, e.stateNode.containerInfo), Pa(e, Mt, t.memoizedState.cache), Jn();
      break;
    case 27:
    case 5:
      xu(e);
      break;
    case 4:
      Qr(e, e.stateNode.containerInfo);
      break;
    case 10:
      Pa(e, e.type, e.memoizedProps.value);
      break;
    case 31:
      if (e.memoizedState !== null) return e.flags |= 128, Lu(e), null;
      break;
    case 13:
      var n = e.memoizedState;
      if (n !== null) {
        if (n.dehydrated !== null) return tn(e), e.flags |= 128, null;
        if ((a & e.child.childLanes) !== 0) return rv(t, e, a);
        return tn(e), t = Ua(t, e, a), t !== null ? t.sibling : null;
      }
      tn(e);
      break;
    case 19:
      var i = (t.flags & 128) !== 0;
      if (n = (a & e.childLanes) !== 0, n || (il(t, e, a, !1), n = (a & e.childLanes) !== 0), i) {
        if (n) return ov(t, e, a);
        e.flags |= 128;
      }
      if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ot(Et, Et.current), n) break;else return null;
    case 22:
      return e.lanes = 0, sv(t, e, a, e.pendingProps);
    case 24:
      Pa(e, Mt, t.memoizedState.cache);
  }
  return Ua(t, e, a);
}
function cv(t, e, a) {
  if (t !== null) {
    if (t.memoizedProps !== e.pendingProps) zt = !0;else {
      if (!Zd(t, a) && (e.flags & 128) === 0) return zt = !1, tA(t, e, a);
      zt = (t.flags & 131072) !== 0 ? !0 : !1;
    }
  } else zt = !1, Z && (e.flags & 1048576) !== 0 && hg(e, cs, e.index);
  switch (e.lanes = 0, e.tag) {
    case 16:
      t: {
        var n = e.pendingProps;
        if (t = jn(e.elementType), e.type = t, typeof t === "function") Ed(t) ? (n = ei(t, n), e.tag = 1, e = Xp(null, e, t, n, a)) : (e.tag = 0, e = Vu(null, e, t, n, a));else {
          if (t !== void 0 && t !== null) {
            var i = t.$$typeof;
            if (i === fd) {
              e.tag = 11, e = Yp(null, e, t, n, a);
              break t;
            } else if (i === md) {
              e.tag = 14, e = Vp(null, e, t, n, a);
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
      return n = e.type, i = ei(n, e.pendingProps), Xp(t, e, n, i, a);
    case 3:
      t: {
        if (Qr(e, e.stateNode.containerInfo), t === null) throw Error(B(387));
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
            e = Jp(t, e, n, a);
            break t;
          } else if (n !== i) {
            i = Re(Error(B(424)), e), us(i), e = Jp(t, e, n, a);
            break t;
          } else {
            switch (t = e.stateNode.containerInfo, t.nodeType) {
              case 9:
                t = t.body;
                break;
              default:
                t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
            }
            mt = Le(t.firstChild), Zt = e, Z = !0, un = null, Ue = !0, a = xg(e, null, n, a);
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
      return Ur(t, e), t === null ? (a = yh(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : Z || (a = e.type, t = e.pendingProps, n = mo(cn.current).createElement(a), n[Vt] = e, n[fe] = t, Wt(n, a, t), Lt(n), e.stateNode = n) : e.memoizedState = yh(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
    case 27:
      return xu(e), t === null && Z && (n = e.stateNode = ty(e.type, e.pendingProps, cn.current), Zt = e, Ue = !0, i = mt, xn(e.type) ? (cd = i, mt = Le(n.firstChild)) : mt = i), Yt(t, e, e.pendingProps.children, a), Ur(t, e), t === null && (e.flags |= 4194304), e.child;
    case 5:
      if (t === null && Z) {
        if (i = n = mt) n = DA(n, e.type, e.pendingProps, Ue), n !== null ? (e.stateNode = n, Zt = e, mt = Le(n.firstChild), Ue = !1, i = !0) : i = !1;
        i || vn(e);
      }
      return xu(e), i = e.type, l = e.pendingProps, s = t !== null ? t.memoizedProps : null, n = l.children, ld(i, l) ? n = null : s !== null && ld(i, s) && (e.flags |= 32), e.memoizedState !== null && (i = zd(t, e, j9, null, null, a), gs._currentValue = i), Ur(t, e), Yt(t, e, n, a), e.child;
    case 6:
      if (t === null && Z) {
        if (t = a = mt) a = NA(a, e.pendingProps, Ue), a !== null ? (e.stateNode = a, Zt = e, mt = null, t = !0) : t = !1;
        t || vn(e);
      }
      return null;
    case 13:
      return rv(t, e, a);
    case 4:
      return Qr(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = Pn(e, null, n, a) : Yt(t, e, n, a), e.child;
    case 11:
      return Yp(t, e, e.type, e.pendingProps, a);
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
      return Vp(t, e, e.type, e.pendingProps, a);
    case 15:
      return lv(t, e, e.type, e.pendingProps, a);
    case 19:
      return ov(t, e, a);
    case 31:
      return P9(t, e, a);
    case 22:
      return sv(t, e, a, e.pendingProps);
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
    if (t.flags |= 16777216, (i & 335544128) === i) if (t.stateNode.complete) t.flags |= 8192;else if (Mv()) t.flags |= 8192;else throw Zn = $r, kd;
  } else t.flags &= -16777217;
}
function Pp(t, e) {
  if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;else if (t.flags |= 16777216, !ny(e)) if (Mv()) t.flags |= 8192;else throw Zn = $r, kd;
}
function wr(t, e) {
  e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Rh() : 536870912, t.lanes |= e, $i |= e);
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
function ft(t) {
  var e = t.alternate !== null && t.alternate.child === t.child,
    a = 0,
    n = 0;
  if (e) for (var i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = t, i = i.sibling;else for (i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = t, i = i.sibling;
  return t.subtreeFlags |= n, t.childLanes = a, e;
}
function eA(t, e, a) {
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
      return ft(e), null;
    case 1:
      return ft(e), null;
    case 3:
      if (a = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Ta(Mt), Vi(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), t === null || t.child === null) wi(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Wc());
      return ft(e), null;
    case 26:
      var {
        type: i,
        memoizedState: l
      } = e;
      return t === null ? (wa(e), l !== null ? (ft(e), Pp(e, l)) : (ft(e), iu(e, i, null, n, a))) : l ? l !== t.memoizedState ? (wa(e), ft(e), Pp(e, l)) : (ft(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && wa(e), ft(e), iu(e, i, t, n, a)), null;
    case 27:
      if (Yr(e), a = cn.current, i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return ft(e), null;
        }
        t = da.current, wi(e) ? Dp(e, t) : (t = ty(i, n, a), e.stateNode = t, wa(e));
      }
      return ft(e), null;
    case 5:
      if (Yr(e), i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return ft(e), null;
        }
        if (l = da.current, wi(e)) Dp(e, l);else {
          var s = mo(cn.current);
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
      return ft(e), iu(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
    case 6:
      if (t && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (typeof n !== "string" && e.stateNode === null) throw Error(B(166));
        if (t = cn.current, wi(e)) {
          if (t = e.stateNode, a = e.memoizedProps, n = null, i = Zt, i !== null) switch (i.tag) {
            case 27:
            case 5:
              n = i.memoizedProps;
          }
          t[Vt] = e, t = t.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || Xv(t.nodeValue, a) ? !0 : !1, t || vn(e, !0);
        } else t = mo(t).createTextNode(n), t[Vt] = e, e.stateNode = t;
      }
      return ft(e), null;
    case 31:
      if (a = e.memoizedState, t === null || t.memoizedState !== null) {
        if (n = wi(e), a !== null) {
          if (t === null) {
            if (!n) throw Error(B(318));
            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(557));
            t[Vt] = e;
          } else Jn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          ft(e), t = !1;
        } else a = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
        if (!t) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
        if ((e.flags & 128) !== 0) throw Error(B(558));
      }
      return ft(e), null;
    case 13:
      if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
        if (i = wi(e), n !== null && n.dehydrated !== null) {
          if (t === null) {
            if (!i) throw Error(B(318));
            if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(B(317));
            i[Vt] = e;
          } else Jn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          ft(e), i = !1;
        } else i = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
        if (!i) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
      }
      if (be(e), (e.flags & 128) !== 0) return e.lanes = a, e;
      return a = n !== null, t = t !== null && t.memoizedState !== null, a && (n = e.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== i && (n.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), wr(e, e.updateQueue), ft(e), null;
    case 4:
      return Vi(), t === null && Iv(e.stateNode.containerInfo), ft(e), null;
    case 10:
      return Ta(e.type), ft(e), null;
    case 19:
      if (qt(Et), n = e.memoizedState, n === null) return ft(e), null;
      if (i = (e.flags & 128) !== 0, l = n.rendering, l === null) {
        if (i) zl(n, !1);else {
          if (Ct !== 0 || t !== null && (t.flags & 128) !== 0) for (t = e.child; t !== null;) {
            if (l = to(t), l !== null) {
              e.flags |= 128, zl(n, !1), t = l.updateQueue, e.updateQueue = t, wr(e, t), e.subtreeFlags = 0, t = a;
              for (a = e.child; a !== null;) mg(a, t), a = a.sibling;
              return ot(Et, Et.current & 1 | 2), Z && Ba(e, n.treeForkCount), e.child;
            }
            t = t.sibling;
          }
          n.tail !== null && we() > so && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        }
      } else {
        if (!i) if (t = to(l), t !== null) {
          if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, wr(e, t), zl(n, !0), n.tail === null && n.tailMode === "hidden" && !l.alternate && !Z) return ft(e), null;
        } else 2 * we() - n.renderingStartTime > so && a !== 536870912 && (e.flags |= 128, i = !0, zl(n, !1), e.lanes = 4194304);
        n.isBackwards ? (l.sibling = e.child, e.child = l) : (t = n.last, t !== null ? t.sibling = l : e.child = l, n.last = l);
      }
      if (n.tail !== null) return t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = we(), t.sibling = null, a = Et.current, ot(Et, i ? a & 1 | 2 : a & 1), Z && Ba(e, n.treeForkCount), t;
      return ft(e), null;
    case 22:
    case 23:
      return be(e), Td(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (ft(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ft(e), a = e.updateQueue, a !== null && wr(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048), t !== null && qt(Vn), null;
    case 24:
      return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ta(Mt), ft(e), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(B(156, e.tag));
}
function aA(t, e) {
  switch (_d(e), e.tag) {
    case 1:
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 3:
      return Ta(Mt), Vi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
    case 26:
    case 27:
    case 5:
      return Yr(e), null;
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
function uv(t, e) {
  switch (_d(e), e.tag) {
    case 3:
      Ta(Mt), Vi();
      break;
    case 26:
    case 27:
    case 5:
      Yr(e);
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
function dv(t) {
  var e = t.updateQueue;
  if (e !== null) {
    var a = t.stateNode;
    try {
      Cg(e, a);
    } catch (n) {
      nt(t, t.return, n);
    }
  }
}
function fv(t, e, a) {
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
function mv(t) {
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
    wA(n, t.type, a, e), n[fe] = e;
  } catch (i) {
    nt(t, t.return, i);
  }
}
function pv(t) {
  return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && xn(t.type) || t.tag === 4;
}
function su(t) {
  t: for (;;) {
    for (; t.sibling === null;) {
      if (t.return === null || pv(t.return)) return null;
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
function lo(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);else if (n !== 4 && (n === 27 && xn(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (lo(t, e, a), t = t.sibling; t !== null;) lo(t, e, a), t = t.sibling;
}
function hv(t) {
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
  th = typeof WeakSet === "function" ? WeakSet : Set,
  Ht = null;
function nA(t, e) {
  if (t = t.containerInfo, nd = vo, t = lg(t), wd(t)) {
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
        } catch (A) {
          a = null;
          break t;
        }
        var s = 0,
          r = -1,
          c = -1,
          d = 0,
          f = 0,
          p = t,
          m = null;
        e: for (;;) {
          for (var g;;) {
            if (p !== a || i !== 0 && p.nodeType !== 3 || (r = s + i), p !== l || n !== 0 && p.nodeType !== 3 || (c = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (g = p.firstChild) === null) break;
            m = p, p = g;
          }
          for (;;) {
            if (p === t) break e;
            if (m === a && ++d === i && (r = s), m === l && ++f === n && (c = s), (g = p.nextSibling) !== null) break;
            p = m, m = p.parentNode;
          }
          p = g;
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
  }, vo = !1;
  for (Ht = e; Ht !== null;) if (e = Ht, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Ht = t;else for (; Ht !== null;) {
    switch (e = Ht, l = e.alternate, t = e.flags, e.tag) {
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
            var x = ei(a.type, i);
            t = n.getSnapshotBeforeUpdate(x, l), n.__reactInternalSnapshotBeforeUpdate = t;
          } catch (A) {
            nt(a, a.return, A);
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
      t.return = e.return, Ht = t;
      break;
    }
    Ht = e.return;
  }
}
function gv(t, e, a) {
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
      n & 64 && dv(a), n & 512 && ts(a, a.return);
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
          Cg(t, e);
        } catch (s) {
          nt(a, a.return, s);
        }
      }
      break;
    case 27:
      e === null && n & 4 && hv(a);
    case 26:
    case 5:
      Sa(t, a), e === null && n & 4 && mv(a), n & 512 && ts(a, a.return);
      break;
    case 12:
      Sa(t, a);
      break;
    case 31:
      Sa(t, a), n & 4 && bv(t, a);
      break;
    case 13:
      Sa(t, a), n & 4 && Av(t, a), n & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = fA.bind(null, a), kA(t, a))));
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
function vv(t) {
  var e = t.alternate;
  e !== null && (t.alternate = null, vv(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && gd(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
}
var gt = null,
  ce = !1;
function Ca(t, e, a) {
  for (a = a.child; a !== null;) yv(t, e, a), a = a.sibling;
}
function yv(t, e, a) {
  if (Ce && typeof Ce.onCommitFiberUnmount === "function") try {
    Ce.onCommitFiberUnmount(As, a);
  } catch (l) {}
  switch (a.tag) {
    case 26:
      Tt || ua(a, e), Ca(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
      break;
    case 27:
      Tt || ua(a, e);
      var n = gt,
        i = ce;
      xn(a.type) && (gt = a.stateNode, ce = !1), Ca(t, e, a), is(a.stateNode), gt = n, ce = i;
      break;
    case 5:
      Tt || ua(a, e);
    case 6:
      if (n = gt, i = ce, gt = null, Ca(t, e, a), gt = n, ce = i, gt !== null) if (ce) try {
        (gt.nodeType === 9 ? gt.body : gt.nodeName === "HTML" ? gt.ownerDocument.body : gt).removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      } else try {
        gt.removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      }
      break;
    case 18:
      gt !== null && (ce ? (t = gt, mh(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), al(t)) : mh(gt, a.stateNode));
      break;
    case 4:
      n = gt, i = ce, gt = a.stateNode.containerInfo, ce = !0, Ca(t, e, a), gt = n, ce = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      yn(2, a, e), Tt || yn(4, a, e), Ca(t, e, a);
      break;
    case 1:
      Tt || (ua(a, e), n = a.stateNode, typeof n.componentWillUnmount === "function" && fv(a, e, n)), Ca(t, e, a);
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
function bv(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
    t = t.dehydrated;
    try {
      al(t);
    } catch (a) {
      nt(e, e.return, a);
    }
  }
}
function Av(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
    al(t);
  } catch (a) {
    nt(e, e.return, a);
  }
}
function iA(t) {
  switch (t.tag) {
    case 31:
    case 13:
    case 19:
      var e = t.stateNode;
      return e === null && (e = t.stateNode = new th()), e;
    case 22:
      return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new th()), e;
    default:
      throw Error(B(435, t.tag));
  }
}
function Cr(t, e) {
  var a = iA(t);
  e.forEach(function (n) {
    if (!a.has(n)) {
      a.add(n);
      var i = mA.bind(null, t, n);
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
            gt = r.stateNode, ce = !1;
            break t;
          }
          break;
        case 5:
          gt = r.stateNode, ce = !1;
          break t;
        case 3:
        case 4:
          gt = r.stateNode.containerInfo, ce = !0;
          break t;
      }
      r = r.return;
    }
    if (gt === null) throw Error(B(160));
    yv(l, s, i), gt = null, ce = !1, l = i.alternate, l !== null && (l.return = null), i.return = null;
  }
  if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) xv(e, t), e = e.sibling;
}
var Je = null;
function xv(t, e) {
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
                    Wt(l, n, a), l[Vt] = t, Lt(l), n = l;
                    break t;
                  case "link":
                    var s = Ah("link", "href", i).get(n + (a.href || ""));
                    if (s) {
                      for (var r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), Wt(l, n, a), i.head.appendChild(l);
                    break;
                  case "meta":
                    if (s = Ah("meta", "content", i).get(n + (a.content || ""))) {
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
                l[Vt] = t, Lt(l), n = l;
              }
              t.stateNode = n;
            } else xh(i, t.type, t.stateNode);
          } else t.stateNode = bh(i, n, t.memoizedProps);
        } else l !== n ? (l === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : l.count--, n === null ? xh(i, t.type, t.stateNode) : bh(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && lu(t, t.memoizedProps, a.memoizedProps);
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
        } catch (x) {
          nt(t, t.return, x);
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
        } catch (x) {
          nt(t, t.return, x);
        }
      }
      break;
    case 3:
      if (Lr = null, i = Je, Je = po(e.containerInfo), re(e, t), Je = i, oe(t), n & 4 && a !== null && a.memoizedState.isDehydrated) try {
        al(e.containerInfo);
      } catch (x) {
        nt(t, t.return, x);
      }
      ru && (ru = !1, wv(t));
      break;
    case 4:
      n = Je, Je = po(t.stateNode.containerInfo), re(e, t), oe(t), Je = n;
      break;
    case 12:
      re(e, t), oe(t);
      break;
    case 31:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Cr(t, n)));
      break;
    case 13:
      re(e, t), oe(t), t.child.flags & 8192 && t.memoizedState !== null !== (a !== null && a.memoizedState !== null) && (Oo = we()), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Cr(t, n)));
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
                var p = __tunnel.getStyle(c.memoizedProps),
                  m = p !== void 0 && p !== null && p.hasOwnProperty("display") ? p.display : null;
                __tunnel.setStyle(r, "display", m == null || typeof m === "boolean" ? "" : ("" + m).trim());
              }
            } catch (x) {
              nt(c, c.return, x);
            }
          }
        } else if (e.tag === 6) {
          if (a === null) {
            c = e;
            try {
              c.stateNode.nodeValue = i ? "" : c.memoizedProps;
            } catch (x) {
              nt(c, c.return, x);
            }
          }
        } else if (e.tag === 18) {
          if (a === null) {
            c = e;
            try {
              var g = c.stateNode;
              i ? ph(g, !0) : ph(c.stateNode, !1);
            } catch (x) {
              nt(c, c.return, x);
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
      n & 4 && (n = t.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, Cr(t, a))));
      break;
    case 19:
      re(e, t), oe(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Cr(t, n)));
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
        if (pv(n)) {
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
          lo(t, l, i);
          break;
        case 5:
          var s = a.stateNode;
          a.flags & 32 && (Ii(s, ""), a.flags &= -33);
          var r = su(t);
          lo(t, r, s);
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
function wv(t) {
  if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
    var e = t;
    wv(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
  }
}
function Sa(t, e) {
  if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) gv(t, e.alternate, e), e = e.sibling;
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
        typeof a.componentWillUnmount === "function" && fv(e, e.return, a), Kn(e);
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
            if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) wg(c[i], r);
          } catch (d) {
            nt(n, n.return, d);
          }
        }
        a && s & 64 && dv(l), ts(l, l.return);
        break;
      case 27:
        hv(l);
      case 26:
      case 5:
        Ea(i, l, a), a && n === null && s & 4 && mv(l), ts(l, l.return);
        break;
      case 12:
        Ea(i, l, a);
        break;
      case 31:
        Ea(i, l, a), a && s & 4 && bv(i, l);
        break;
      case 13:
        Ea(i, l, a), a && s & 4 && Av(i, l);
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
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Cv(t, e, a, n), e = e.sibling;
}
function Cv(t, e, a, n) {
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
  if (t.subtreeFlags & Kl) for (t = t.child; t !== null;) Sv(t, e, a), t = t.sibling;
}
function Sv(t, e, a) {
  switch (t.tag) {
    case 26:
      Ci(t, e, a), t.flags & Kl && t.memoizedState !== null && jA(a, Je, t.memoizedState, t.memoizedProps);
      break;
    case 5:
      Ci(t, e, a);
      break;
    case 3:
    case 4:
      var n = Je;
      Je = po(t.stateNode.containerInfo), Ci(t, e, a), Je = n;
      break;
    case 22:
      t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Kl, Kl = 16777216, Ci(t, e, a), Kl = n) : Ci(t, e, a));
      break;
    default:
      Ci(t, e, a);
  }
}
function Ev(t) {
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
      Ht = n, _v(n, t);
    }
    Ev(t);
  }
  if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Bv(t), t = t.sibling;
}
function Bv(t) {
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
      t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Fr(t)) : Gl(t);
      break;
    default:
      Gl(t);
  }
}
function Fr(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Ht = n, _v(n, t);
    }
    Ev(t);
  }
  for (t = t.child; t !== null;) {
    switch (e = t, e.tag) {
      case 0:
      case 11:
      case 15:
        yn(8, e, e.return), Fr(e);
        break;
      case 22:
        a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, Fr(e));
        break;
      default:
        Fr(e);
    }
    t = t.sibling;
  }
}
function _v(t, e) {
  for (; Ht !== null;) {
    var a = Ht;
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
    if (n = a.child, n !== null) n.return = a, Ht = n;else t: for (a = t; Ht !== null;) {
      n = Ht;
      var i = n.sibling,
        l = n.return;
      if (vv(n), n === a) {
        Ht = null;
        break t;
      }
      if (i !== null) {
        i.return = l, Ht = i;
        break t;
      }
      Ht = l;
    }
  }
}
var lA = {
    getCacheForType: function (t) {
      var e = It(Mt),
        a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function () {
      return It(Mt).controller.signal;
    }
  },
  sA = typeof WeakMap === "function" ? WeakMap : Map,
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
  Oo = 0,
  Dv = 0,
  so = 1 / 0,
  ro = null,
  dn = null,
  Ft = 0,
  fn = null,
  Pi = null,
  Ma = 0,
  Xu = 0,
  Ju = null,
  Nv = null,
  ns = 0,
  $u = null;
function He() {
  return (X & 2) !== 0 && V !== 0 ? V & -V : H.T !== null ? Pd() : qh();
}
function kv() {
  if (xe === 0) if ((V & 536870912) === 0 || Z) {
    var t = hr;
    hr <<= 1, (hr & 3932160) === 0 && (hr = 262144), xe = t;
  } else xe = 536870912;
  return t = Be.current, t !== null && (t.flags |= 32), xe;
}
function de(t, e, a) {
  if (t === st && (at === 2 || at === 9) || t.cancelPendingCommit !== null) tl(t, 0), rn(t, V, xe, !1);
  if (Ao(t, a), (X & 2) === 0 || t !== st) t === st && ((X & 2) === 0 && (Xn |= a), Ct === 4 && rn(t, V, xe, !1)), Ha(t);
}
function Ov(t, e, a) {
  if ((X & 6) !== 0) throw Error(B(327));
  var n = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || xs(t, e),
    i = n ? cA(t, e) : ou(t, e, !0),
    l = n;
  do {
    if (i === 0) {
      sl && !n && rn(t, e, 0, !1);
      break;
    } else {
      if (a = t.current.alternate, l && !rA(a)) {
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
        if ((e & 62914560) === e && (i = Oo + 300 - we(), 10 < i)) {
          if (rn(n, e, xe, !sn), bo(n, 0, !0) !== 0) break t;
          Ma = e, n.timeoutHandle = $v(eh.bind(null, n, a, ue, ro, Wu, e, xe, Xn, $i, sn, l, "Throttled", -0, 0), i);
          break t;
        }
        eh(n, a, ue, ro, Wu, e, xe, Xn, $i, sn, l, null, -0, 0);
      }
    }
    break;
  } while (1);
  Ha(t);
}
function eh(t, e, a, n, i, l, s, r, c, d, f, p, m, g) {
  if (t.timeoutHandle = -1, p = e.subtreeFlags, p & 8192 || (p & 16785408) === 16785408) {
    p = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Na
    }, Sv(e, l, p);
    var x = (l & 62914560) === l ? Oo - we() : (l & 4194048) === l ? Dv - we() : 0;
    if (x = KA(p, x), x !== null) {
      Ma = l, t.cancelPendingCommit = x(nh.bind(null, t, e, l, a, n, i, s, r, c, f, p, null, m, g)), rn(t, l, s, !d);
      return;
    }
  }
  nh(t, e, l, a, n, i, s, r, c);
}
function rA(t) {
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
  a !== 0 && Uh(t, a, e);
}
function To() {
  return (X & 6) === 0 ? (Ds(0, !1), !1) : !0;
}
function $d() {
  if (Y !== null) {
    if (at === 0) var t = Y.return;else t = Y, ka = si = null, Ud(t), Ki = null, ds = 0, t = Y;
    for (; t !== null;) uv(t.alternate, t), t = t.return;
    Y = null;
  }
}
function tl(t, e) {
  var a = t.timeoutHandle;
  a !== -1 && (t.timeoutHandle = -1, EA(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ma = 0, $d(), st = t, Y = a = Oa(t.current, null), V = e, at = 0, ye = null, sn = !1, sl = xs(t, e), Xd = !1, $i = xe = Jd = Xn = bn = Ct = 0, ue = as = null, Wu = !1, (e & 8) !== 0 && (e |= e & 32);
  var n = t.entangledLanes;
  if (n !== 0) for (t = t.entanglements, n &= e; 0 < n;) {
    var i = 31 - Se(n),
      l = 1 << i;
    e |= t[i], n &= ~l;
  }
  return Fa = e, So(), a;
}
function Tv(t, e) {
  L = null, H.H = ms, e === ll || e === Bo ? (e = Mp(), at = 3) : e === kd ? (e = Mp(), at = 4) : at = e === Vd ? 8 : e !== null && typeof e === "object" && typeof e.then === "function" ? 6 : 1, ye = e, Y === null && (Ct = 1, no(t, Re(e, t.current)));
}
function Mv() {
  var t = Be.current;
  return t === null ? !0 : (V & 4194048) === V ? Fe === null ? !0 : !1 : (V & 62914560) === V || (V & 536870912) !== 0 ? t === Fe : !1;
}
function zv() {
  var t = H.H;
  return H.H = ms, t === null ? ms : t;
}
function Gv() {
  var t = H.A;
  return H.A = lA, t;
}
function oo() {
  Ct = 4, sn || (V & 4194048) !== V && Be.current !== null || (sl = !0), (bn & 134217727) === 0 && (Xn & 134217727) === 0 || st === null || rn(st, V, xe, !1);
}
function ou(t, e, a) {
  var n = X;
  X |= 2;
  var i = zv(),
    l = Gv();
  if (st !== t || V !== e) ro = null, tl(t, e);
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
    oA(), s = Ct;
    break;
  } catch (f) {
    Tv(t, f);
  } while (1);
  return e && t.shellSuspendCounter++, ka = si = null, X = n, H.H = i, H.A = l, Y === null && (st = null, V = 0, So()), s;
}
function oA() {
  for (; Y !== null;) Rv(Y);
}
function cA(t, e) {
  var a = X;
  X |= 2;
  var n = zv(),
    i = Gv();
  st !== t || V !== e ? (ro = null, so = we() + 500, tl(t, e)) : sl = xs(t, e);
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
          if (Tp(l)) {
            at = 0, ye = null, ah(e);
            break;
          }
          e = function () {
            at !== 2 && at !== 9 || st !== t || (at = 7), Ha(t);
          }, l.then(e, e);
          break t;
        case 3:
          at = 7;
          break t;
        case 4:
          at = 5;
          break t;
        case 7:
          Tp(l) ? (at = 0, ye = null, ah(e)) : (at = 0, ye = null, Fi(t, e, l, 7));
          break;
        case 5:
          var s = null;
          switch (Y.tag) {
            case 26:
              s = Y.memoizedState;
            case 5:
            case 27:
              var r = Y;
              if (s ? ny(s) : r.stateNode.complete) {
                at = 0, ye = null;
                var c = r.sibling;
                if (c !== null) Y = c;else {
                  var d = r.return;
                  d !== null ? (Y = d, Mo(d)) : Y = null;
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
    uA();
    break;
  } catch (f) {
    Tv(t, f);
  } while (1);
  if (ka = si = null, H.H = n, H.A = i, X = a, Y !== null) return 0;
  return st = null, V = 0, So(), Ct;
}
function uA() {
  for (; Y !== null && !k0();) Rv(Y);
}
function Rv(t) {
  var e = cv(t.alternate, t, Fa);
  t.memoizedProps = t.pendingProps, e === null ? Mo(t) : Y = e;
}
function ah(t) {
  var e = t,
    a = e.alternate;
  switch (e.tag) {
    case 15:
    case 0:
      e = Wp(a, e, e.pendingProps, e.type, void 0, V);
      break;
    case 11:
      e = Wp(a, e, e.pendingProps, e.type.render, e.ref, V);
      break;
    case 5:
      Ud(e);
    default:
      uv(a, e), e = Y = mg(e, Fa), e = cv(a, e, Fa);
  }
  t.memoizedProps = t.pendingProps, e === null ? Mo(t) : Y = e;
}
function Fi(t, e, a, n) {
  ka = si = null, Ud(e), Ki = null, ds = 0;
  var i = e.return;
  try {
    if ($9(t, i, e, a, V)) {
      Ct = 1, no(t, Re(a, t.current)), Y = null;
      return;
    }
  } catch (l) {
    if (i !== null) throw Y = i, l;
    Ct = 1, no(t, Re(a, t.current)), Y = null;
    return;
  }
  if (e.flags & 32768) {
    if (Z || n === 1) t = !0;else if (sl || (V & 536870912) !== 0) t = !1;else if (sn = t = !0, n === 2 || n === 9 || n === 3 || n === 6) n = Be.current, n !== null && n.tag === 13 && (n.flags |= 16384);
    Uv(e, t);
  } else Mo(e);
}
function Mo(t) {
  var e = t;
  do {
    if ((e.flags & 32768) !== 0) {
      Uv(e, sn);
      return;
    }
    t = e.return;
    var a = eA(e.alternate, e, Fa);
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
function Uv(t, e) {
  do {
    var a = aA(t.alternate, t);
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
function nh(t, e, a, n, i, l, s, r, c) {
  t.cancelPendingCommit = null;
  do zo(); while (Ft !== 0);
  if ((X & 6) !== 0) throw Error(B(327));
  if (e !== null) {
    if (e === t.current) throw Error(B(177));
    if (l = e.lanes | e.childLanes, l |= Cd, L0(t, a, l, s, r, c), t === st && (Y = st = null, V = 0), Pi = e, fn = t, Ma = a, Xu = l, Ju = i, Nv = n, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, pA(Vr, function () {
      return jv(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = H.T, H.T = null, i = J.p, J.p = 2, s = X, X |= 4;
      try {
        nA(t, e, a);
      } finally {
        X = s, J.p = i, H.T = n;
      }
    }
    Ft = 1, Fv(), Hv(), Lv();
  }
}
function Fv() {
  if (Ft === 1) {
    Ft = 0;
    var t = fn,
      e = Pi,
      a = (e.flags & 13878) !== 0;
    if ((e.subtreeFlags & 13878) !== 0 || a) {
      a = H.T, H.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        xv(e, t);
        var l = id,
          s = lg(t.containerInfo),
          {
            focusedElem: r,
            selectionRange: c
          } = l;
        if (s !== r && r && r.ownerDocument && ig(r.ownerDocument.documentElement, r)) {
          if (c !== null && wd(r)) {
            var {
              start: d,
              end: f
            } = c;
            if (f === void 0 && (f = d), "selectionStart" in r) r.selectionStart = d, r.selectionEnd = Math.min(f, r.value.length);else {
              var p = r.ownerDocument || document,
                m = p && p.defaultView || window;
              if (m.getSelection) {
                var g = m.getSelection(),
                  x = r.textContent.length,
                  A = Math.min(c.start, x),
                  b = c.end === void 0 ? A : Math.min(c.end, x);
                !g.extend && A > b && (s = b, b = A, A = s);
                var u = Ep(r, A),
                  h = Ep(r, b);
                if (u && h && (g.rangeCount !== 1 || g.anchorNode !== u.node || g.anchorOffset !== u.offset || g.focusNode !== h.node || g.focusOffset !== h.offset)) {
                  var y = p.createRange();
                  y.setStart(u.node, u.offset), g.removeAllRanges(), A > b ? (g.addRange(y), g.extend(h.node, h.offset)) : (y.setEnd(h.node, h.offset), g.addRange(y));
                }
              }
            }
          }
          p = [];
          for (g = r; g = g.parentNode;) g.nodeType === 1 && p.push({
            element: g,
            left: g.scrollLeft,
            top: g.scrollTop
          });
          typeof r.focus === "function" && r.focus();
          for (r = 0; r < p.length; r++) {
            var w = p[r];
            w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
          }
        }
        vo = !!nd, id = nd = null;
      } finally {
        X = i, J.p = n, H.T = a;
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
      a = H.T, H.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        gv(t, e.alternate, e);
      } finally {
        X = i, J.p = n, H.T = a;
      }
    }
    Ft = 3;
  }
}
function Lv() {
  if (Ft === 4 || Ft === 3) {
    Ft = 0, O0();
    var t = fn,
      e = Pi,
      a = Ma,
      n = Nv;
    (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Ft = 5 : (Ft = 0, Pi = fn = null, qv(t, t.pendingLanes));
    var i = t.pendingLanes;
    if (i === 0 && (dn = null), hd(a), e = e.stateNode, Ce && typeof Ce.onCommitFiberRoot === "function") try {
      Ce.onCommitFiberRoot(As, e, void 0, (e.current.flags & 128) === 128);
    } catch (c) {}
    if (n !== null) {
      e = H.T, i = J.p, J.p = 2, H.T = null;
      try {
        for (var l = t.onRecoverableError, s = 0; s < n.length; s++) {
          var r = n[s];
          l(r.value, {
            componentStack: r.stack
          });
        }
      } finally {
        H.T = e, J.p = i;
      }
    }
    (Ma & 3) !== 0 && zo(), Ha(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === $u ? ns++ : (ns = 0, $u = t) : ns = 0, Ds(0, !1);
  }
}
function qv(t, e) {
  (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Es(e)));
}
function zo() {
  return Fv(), Hv(), Lv(), jv();
}
function jv() {
  if (Ft !== 5) return !1;
  var t = fn,
    e = Xu;
  Xu = 0;
  var a = hd(Ma),
    n = H.T,
    i = J.p;
  try {
    J.p = 32 > a ? 32 : a, H.T = null, a = Ju, Ju = null;
    var l = fn,
      s = Ma;
    if (Ft = 0, Pi = fn = null, Ma = 0, (X & 6) !== 0) throw Error(B(331));
    var r = X;
    if (X |= 4, Bv(l.current), Cv(l, l.current, s, a), X = r, Ds(0, !1), Ce && typeof Ce.onPostCommitFiberRoot === "function") try {
      Ce.onPostCommitFiberRoot(As, l);
    } catch (c) {}
    return !0;
  } finally {
    J.p = i, H.T = n, qv(t, e);
  }
}
function ih(t, e, a) {
  e = Re(a, e), e = Yu(t.stateNode, e, 2), t = Wn(t, e, 2), t !== null && (Ao(t, 2), Ha(t));
}
function nt(t, e, a) {
  if (t.tag === 3) ih(t, t, a);else for (; e !== null;) {
    if (e.tag === 3) {
      ih(e, t, a);
      break;
    } else if (e.tag === 1) {
      var n = e.stateNode;
      if (typeof e.type.getDerivedStateFromError === "function" || typeof n.componentDidCatch === "function" && (dn === null || !dn.has(n))) {
        t = Re(a, t), a = nv(2), n = Wn(e, a, 2), n !== null && (iv(a, n, e, t), Ao(n, 2), Ha(n));
        break;
      }
    }
    e = e.return;
  }
}
function cu(t, e, a) {
  var n = t.pingCache;
  if (n === null) {
    n = t.pingCache = new sA();
    var i = new Set();
    n.set(e, i);
  } else i = n.get(e), i === void 0 && (i = new Set(), n.set(e, i));
  i.has(a) || (Xd = !0, i.add(a), t = dA.bind(null, t, e, a), e.then(t, t));
}
function dA(t, e, a) {
  var n = t.pingCache;
  n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, st === t && (V & a) === a && (Ct === 4 || Ct === 3 && (V & 62914560) === V && 300 > we() - Oo ? (X & 2) === 0 && tl(t, 0) : Jd |= a, $i === V && ($i = 0)), Ha(t);
}
function Kv(t, e) {
  e === 0 && (e = Rh()), t = li(t, e), t !== null && (Ao(t, e), Ha(t));
}
function fA(t) {
  var e = t.memoizedState,
    a = 0;
  e !== null && (a = e.retryLane), Kv(t, a);
}
function mA(t, e) {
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
  n !== null && n.delete(e), Kv(t, a);
}
function pA(t, e) {
  return pd(t, e);
}
var co = null,
  Ei = null,
  Pu = !1,
  uo = !1,
  uu = !1,
  on = 0;
function Ha(t) {
  t !== Ei && t.next === null && (Ei === null ? co = Ei = t : Ei = Ei.next = t), uo = !0, Pu || (Pu = !0, gA());
}
function Ds(t, e) {
  if (!uu && uo) {
    uu = !0;
    do {
      var a = !1;
      for (var n = co; n !== null;) {
        if (!e) if (t !== 0) {
          var i = n.pendingLanes;
          if (i === 0) var l = 0;else {
            var s = n.suspendedLanes,
              r = n.pingedLanes;
            l = (1 << 31 - Se(42 | t) + 1) - 1, l &= i & ~(s & ~r), l = l & 201326741 ? l & 201326741 | 1 : l ? l | 2 : 0;
          }
          l !== 0 && (a = !0, lh(n, l));
        } else l = V, l = bo(n, n === st ? l : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (l & 3) === 0 || xs(n, l) || (a = !0, lh(n, l));
        n = n.next;
      }
    } while (a);
    uu = !1;
  }
}
function hA() {
  Qv();
}
function Qv() {
  uo = Pu = !1;
  var t = 0;
  on !== 0 && SA() && (t = on);
  for (var e = we(), a = null, n = co; n !== null;) {
    var i = n.next,
      l = Yv(n, e);
    if (l === 0) n.next = null, a === null ? co = i : a.next = i, i === null && (Ei = a);else if (a = n, t !== 0 || (l & 3) !== 0) uo = !0;
    n = i;
  }
  Ft !== 0 && Ft !== 5 || Ds(t, !1), on !== 0 && (on = 0);
}
function Yv(t, e) {
  for (var {
      suspendedLanes: a,
      pingedLanes: n,
      expirationTimes: i
    } = t, l = t.pendingLanes & -62914561; 0 < l;) {
    var s = 31 - Se(l),
      r = 1 << s,
      c = i[s];
    if (c === -1) {
      if ((r & a) === 0 || (r & n) !== 0) i[s] = H0(r, e);
    } else c <= e && (t.expiredLanes |= r);
    l &= ~r;
  }
  if (e = st, a = V, a = bo(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, a === 0 || t === e && (at === 2 || at === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && Lc(n), t.callbackNode = null, t.callbackPriority = 0;
  if ((a & 3) === 0 || xs(t, a)) {
    if (e = a & -a, e === t.callbackPriority) return e;
    switch (n !== null && Lc(n), hd(a)) {
      case 2:
      case 8:
        a = zh;
        break;
      case 32:
        a = Vr;
        break;
      case 268435456:
        a = Gh;
        break;
      default:
        a = Vr;
    }
    return n = Vv.bind(null, t), a = pd(a, n), t.callbackPriority = e, t.callbackNode = a, e;
  }
  return n !== null && n !== null && Lc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
}
function Vv(t, e) {
  if (Ft !== 0 && Ft !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
  var a = t.callbackNode;
  if (zo() && t.callbackNode !== a) return null;
  var n = V;
  if (n = bo(t, t === st ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0) return null;
  return Ov(t, n, e), Yv(t, we()), t.callbackNode != null && t.callbackNode === a ? Vv.bind(null, t) : null;
}
function lh(t, e) {
  if (zo()) return null;
  Ov(t, e, !0);
}
function gA() {
  BA(function () {
    (X & 6) !== 0 ? pd(Mh, hA) : Qv();
  });
}
function Pd() {
  if (on === 0) {
    var t = Wi;
    t === 0 && (t = pr, pr <<= 1, (pr & 261888) === 0 && (pr = 256)), on = t;
  }
  return on;
}
function sh(t) {
  return t == null || typeof t === "symbol" || typeof t === "boolean" ? null : typeof t === "function" ? t : Dr("" + t);
}
function rh(t, e) {
  var a = e.ownerDocument.createElement("input");
  return a.name = e.name, a.value = e.value, t.id && __tunnel.setAttr(a, "form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
}
function vA(t, e, a, n, i) {
  if (e === "submit" && a && a.stateNode === i) {
    var l = sh((i[fe] || null).action),
      s = n.submitter;
    s && (e = (e = s[fe] || null) ? sh(e.formAction) : s.getAttribute("formAction"), e !== null && (l = e, s = null));
    var r = new xo("action", "action", null, n, i);
    t.push({
      event: r,
      listeners: [{
        instance: null,
        listener: function () {
          if (n.defaultPrevented) {
            if (on !== 0) {
              var c = s ? rh(i, s) : new FormData(i);
              Ku(a, {
                pending: !0,
                data: c,
                method: i.method,
                action: l
              }, null, c);
            }
          } else typeof l === "function" && (r.preventDefault(), c = s ? rh(i, s) : new FormData(i), Ku(a, {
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
$e(rg, "onAnimationEnd");
$e(og, "onAnimationIteration");
$e(cg, "onAnimationStart");
$e("dblclick", "onDoubleClick");
$e("focusin", "onFocus");
$e("focusout", "onBlur");
$e(T9, "onTransitionRun");
$e(M9, "onTransitionStart");
$e(z9, "onTransitionCancel");
$e(ug, "onTransitionEnd");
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
  yA = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ps));
function Zv(t, e) {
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
          Ir(f);
        }
        i.currentTarget = null, l = c;
      } else for (s = 0; s < n.length; s++) {
        if (r = n[s], c = r.instance, d = r.currentTarget, r = r.listener, c !== l && i.isPropagationStopped()) break t;
        l = r, i.currentTarget = d;
        try {
          l(i);
        } catch (f) {
          Ir(f);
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
  a.has(n) || (Wv(e, t, 2, !1), a.add(n));
}
function du(t, e, a) {
  var n = 0;
  e && (n |= 4), Wv(a, t, n, e);
}
var Sr = "_reactListening" + Math.random().toString(36).slice(2);
function Iv(t) {
  if (!t[Sr]) {
    t[Sr] = !0, jh.forEach(function (a) {
      a !== "selectionchange" && (yA.has(a) || du(a, !1, t), du(a, !0, t));
    });
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[Sr] || (e[Sr] = !0, du("selectionchange", !1, e));
  }
}
function Wv(t, e, a, n) {
  switch (sy(e)) {
    case 2:
      var i = IA;
      break;
    case 8:
      i = WA;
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
  Xh(function () {
    var d = l,
      f = yd(a),
      p = [];
    t: {
      var m = dg.get(t);
      if (m !== void 0) {
        var g = xo,
          x = t;
        switch (t) {
          case "keypress":
            if (kr(a) === 0) break t;
          case "keydown":
          case "keyup":
            g = u9;
            break;
          case "focusin":
            x = "focus", g = Yc;
            break;
          case "focusout":
            x = "blur", g = Yc;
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
            g = gp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = $0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = m9;
            break;
          case rg:
          case og:
          case cg:
            g = e9;
            break;
          case ug:
            g = h9;
            break;
          case "scroll":
          case "scrollend":
            g = X0;
            break;
          case "wheel":
            g = v9;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = n9;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = yp;
            break;
          case "toggle":
          case "beforetoggle":
            g = b9;
        }
        var A = (e & 4) !== 0,
          b = !A && (t === "scroll" || t === "scrollend"),
          u = A ? m !== null ? m + "Capture" : null : m;
        A = [];
        for (var h = d, y; h !== null;) {
          var w = h;
          if (y = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || y === null || u === null || (w = ss(h, u), w != null && A.push(hs(h, w, y))), b) break;
          h = h.return;
        }
        0 < A.length && (m = new g(m, x, null, a, f), p.push({
          event: m,
          listeners: A
        }));
      }
    }
    if ((e & 7) === 0) {
      t: {
        if (m = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", m && a !== _u && (x = a.relatedTarget || a.fromElement) && (Ni(x) || x[ws])) break t;
        if (g || m) {
          if (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, g) {
            if (x = a.relatedTarget || a.toElement, g = d, x = x ? Ni(x) : null, x !== null && (b = bs(x), A = x.tag, x !== b || A !== 5 && A !== 27 && A !== 6)) x = null;
          } else g = null, x = d;
          if (g !== x) {
            if (A = gp, w = "onMouseLeave", u = "onMouseEnter", h = "mouse", t === "pointerout" || t === "pointerover") A = yp, w = "onPointerLeave", u = "onPointerEnter", h = "pointer";
            if (b = g == null ? m : Hl(g), y = x == null ? m : Hl(x), m = new A(w, h + "leave", g, a, f), m.target = b, m.relatedTarget = y, w = null, Ni(f) === d && (A = new A(u, h + "enter", x, a, f), A.target = y, A.relatedTarget = b, w = A), b = w, g && x) e: {
              A = bA, u = g, h = x, y = 0;
              for (w = u; w; w = A(w)) y++;
              w = 0;
              for (var C = h; C; C = A(C)) w++;
              for (; 0 < y - w;) u = A(u), y--;
              for (; 0 < w - y;) h = A(h), w--;
              for (; y--;) {
                if (u === h || h !== null && u === h.alternate) {
                  A = u;
                  break e;
                }
                u = A(u), h = A(h);
              }
              A = null;
            } else A = null;
            g !== null && oh(p, m, g, A, !1), x !== null && b !== null && oh(p, b, x, A, !0);
          }
        }
      }
      t: {
        if (m = d ? Hl(d) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var S = wp;else if (xp(m)) {
          if (ag) S = N9;else {
            S = _9;
            var E = B9;
          }
        } else g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? d && vd(d.elementType) && (S = wp) : S = D9;
        if (S && (S = S(t, d))) {
          eg(p, S, a, f);
          break t;
        }
        E && E(t, m, d), t === "focusout" && d && m.type === "number" && d.memoizedProps.value != null && Bu(m, "number", m.value);
      }
      switch (E = d ? Hl(d) : window, t) {
        case "focusin":
          if (xp(E) || E.contentEditable === "true") Ti = E, Nu = d, Il = null;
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
          ku = !1, Bp(p, a, f);
          break;
        case "selectionchange":
          if (O9) break;
        case "keydown":
        case "keyup":
          Bp(p, a, f);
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
      } else Oi ? Ph(t, a) && (G = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (G = "onCompositionStart");
      if (G && ($h && a.locale !== "ko" && (Oi || G !== "onCompositionStart" ? G === "onCompositionEnd" && Oi && (N = Jh()) : (ln = f, bd = "value" in ln ? ln.value : ln.textContent, Oi = !0)), E = fo(d, G), 0 < E.length && (G = new vp(G, t, null, a, f), p.push({
        event: G,
        listeners: E
      }), N ? __tunnel.setUrlProp(G, "data", N) : (N = tg(a), N !== null && __tunnel.setUrlProp(G, "data", N)))), N = x9 ? w9(t, a) : C9(t, a)) G = fo(d, "onBeforeInput"), 0 < G.length && (E = new vp("onBeforeInput", "beforeinput", null, a, f), p.push({
        event: E,
        listeners: G
      }), __tunnel.setUrlProp(E, "data", N));
      vA(p, t, d, a, f);
    }
    Zv(p, e);
  });
}
function hs(t, e, a) {
  return {
    instance: t,
    listener: e,
    currentTarget: a
  };
}
function fo(t, e) {
  for (var a = e + "Capture", n = []; t !== null;) {
    var i = t,
      l = i.stateNode;
    if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || l === null || (i = ss(t, a), i != null && n.unshift(hs(t, i, l)), i = ss(t, e), i != null && n.push(hs(t, i, l))), t.tag === 3) return n;
    t = t.return;
  }
  return [];
}
function bA(t) {
  if (t === null) return null;
  do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
  return t ? t : null;
}
function oh(t, e, a, n, i) {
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
var AA = /\r\n?/g,
  xA = /\u0000|\uFFFD/g;
function ch(t) {
  return (typeof t === "string" ? t : "" + t).replace(AA, `
`).replace(xA, "");
}
function Xv(t, e) {
  return e = ch(e), ch(t) === e ? !0 : !1;
}
function it(t, e, a, n, i, l) {
  switch (a) {
    case "children":
      typeof n === "string" ? e === "body" || e === "textarea" && n === "" || Ii(t, n) : (typeof n === "number" || typeof n === "bigint") && e !== "body" && Ii(t, "" + n);
      break;
    case "className":
      vr(t, "class", n);
      break;
    case "tabIndex":
      vr(t, "tabindex", n);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      vr(t, a, n);
      break;
    case "style":
      Wh(t, n, l);
      break;
    case "data":
      if (e !== "object") {
        vr(t, "data", n);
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
      n = Dr("" + n), __tunnel.setAttr(t, a, n);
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
      n = Dr("" + n), __tunnel.setAttr(t, a, n);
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
      a = Dr("" + n), __tunnel.setAttrNS(t, "http://www.w3.org/1999/xlink", "xlink:href", a);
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
      Q("beforetoggle", t), Q("toggle", t), _r(t, "popover", n);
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
      _r(t, "is", n);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = I0.get(a) || a, _r(t, a, n);
  }
}
function ad(t, e, a, n, i, l) {
  switch (a) {
    case "style":
      Wh(t, n, l);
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
      if (!Kh.hasOwnProperty(a)) t: {
        if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), e = a.slice(2, i ? a.length - 7 : void 0), l = t[fe] || null, l = l != null ? l[a] : null, typeof l === "function" && t.removeEventListener(e, l, i), typeof n === "function")) {
          typeof l !== "function" && l !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, n, i);
          break t;
        }
        a in t ? t[a] = n : n === !0 ? __tunnel.setAttr(t, a, "") : _r(t, a, n);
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
      Vh(t, l, r, c, d, s, i, !1);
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
      e = l, a = s, t.multiple = !!n, e != null ? Li(t, !!n, e, !1) : a != null && Li(t, !!n, a, !0);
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
      Ih(t, n, i, l);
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
function wA(t, e, a, n) {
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
        var p = a[g];
        if (a.hasOwnProperty(g) && p != null) switch (g) {
          case "checked":
            break;
          case "value":
            break;
          case "defaultValue":
            c = p;
          default:
            n.hasOwnProperty(g) || it(t, e, g, null, n, p);
        }
      }
      for (var m in n) {
        var g = n[m];
        if (p = a[m], n.hasOwnProperty(m) && (g != null || p != null)) switch (m) {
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
            g !== p && it(t, e, m, g, n, p);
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
      e = r, a = s, n = g, m != null ? Li(t, !!a, m, !1) : !!n !== !!a && (e != null ? Li(t, !!a, e, !0) : Li(t, !!a, a ? [] : "", !1));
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
      Zh(t, m, g);
      return;
    case "option":
      for (var x in a) if (m = a[x], a.hasOwnProperty(x) && m != null && !n.hasOwnProperty(x)) switch (x) {
        case "selected":
          t.selected = !1;
          break;
        default:
          it(t, e, x, null, n, m);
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
      for (var A in a) m = a[A], a.hasOwnProperty(A) && m != null && !n.hasOwnProperty(A) && it(t, e, A, null, n, m);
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
  for (p in n) m = n[p], g = a[p], !n.hasOwnProperty(p) || m === g || m == null && g == null || it(t, e, p, m, n, g);
}
function uh(t) {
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
function CA() {
  if (typeof performance.getEntriesByType === "function") {
    for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
      var i = a[n],
        {
          transferSize: l,
          initiatorType: s,
          duration: r
        } = i;
      if (l && r && uh(s)) {
        s = 0, r = i.responseEnd;
        for (n += 1; n < a.length; n++) {
          var c = a[n],
            d = c.startTime;
          if (d > r) break;
          var f = c.transferSize,
            p = c.initiatorType;
          f && uh(p) && (c = c.responseEnd, s += f * (c < r ? 1 : (r - d) / (c - d)));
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
function mo(t) {
  return t.nodeType === 9 ? t : t.ownerDocument;
}
function dh(t) {
  switch (t) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function Jv(t, e) {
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
function SA() {
  var t = window.event;
  if (t && t.type === "popstate") {
    if (t === mu) return !1;
    return mu = t, !0;
  }
  return mu = null, !1;
}
var $v = typeof setTimeout === "function" ? setTimeout : void 0,
  EA = typeof clearTimeout === "function" ? clearTimeout : void 0,
  fh = typeof Promise === "function" ? Promise : void 0,
  BA = typeof queueMicrotask === "function" ? queueMicrotask : typeof fh < "u" ? function (t) {
    return fh.resolve(null).then(t).catch(_A);
  } : $v;
function _A(t) {
  setTimeout(function () {
    throw t;
  });
}
function xn(t) {
  return t === "head";
}
function mh(t, e) {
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
function ph(t, e) {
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
function DA(t, e, a, n) {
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
    if (t = Le(t.nextSibling), t === null) break;
  }
  return null;
}
function NA(t, e, a) {
  if (e === "") return null;
  for (; t.nodeType !== 3;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a) return null;
    if (t = Le(t.nextSibling), t === null) return null;
  }
  return t;
}
function Pv(t, e) {
  for (; t.nodeType !== 8;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e) return null;
    if (t = Le(t.nextSibling), t === null) return null;
  }
  return t;
}
function rd(t) {
  return t.data === "$?" || t.data === "$~";
}
function od(t) {
  return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
}
function kA(t, e) {
  var a = t.ownerDocument;
  if (t.data === "$~") t._reactRetry = e;else if (t.data !== "$?" || a.readyState !== "loading") e();else {
    var n = function () {
      e(), a.removeEventListener("DOMContentLoaded", n);
    };
    a.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
  }
}
function Le(t) {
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
function hh(t) {
  t = t.nextSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var a = t.data;
      if (a === "/$" || a === "/&") {
        if (e === 0) return Le(t.nextSibling);
        e--;
      } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
    }
    t = t.nextSibling;
  }
  return null;
}
function gh(t) {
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
function ty(t, e, a) {
  switch (e = mo(a), t) {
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
  vh = new Set();
function po(t) {
  return typeof t.getRootNode === "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
}
var La = J.d;
J.d = {
  f: OA,
  r: TA,
  D: MA,
  C: zA,
  L: GA,
  m: RA,
  X: FA,
  S: UA,
  M: HA
};
function OA() {
  var t = La.f(),
    e = To();
  return t || e;
}
function TA(t) {
  var e = nl(t);
  e !== null && e.tag === 5 && e.type === "form" ? Wg(e) : La.r(t);
}
var rl = typeof document > "u" ? null : document;
function ey(t, e, a) {
  var n = rl;
  if (n && typeof e === "string" && e) {
    var i = Ge(e);
    i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a === "string" && (i += '[crossorigin="' + a + '"]'), vh.has(i) || (vh.add(i), t = {
      rel: t,
      crossOrigin: a,
      href: e
    }, n.querySelector(i) === null && (e = n.createElement("link"), Wt(e, "link", t), Lt(e), n.head.appendChild(e)));
  }
}
function MA(t) {
  La.D(t), ey("dns-prefetch", t, null);
}
function zA(t, e) {
  La.C(t, e), ey("preconnect", t, e);
}
function GA(t, e, a) {
  La.L(t, e, a);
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
    qe.has(l) || (t = pt({
      rel: "preload",
      href: e === "image" && a && a.imageSrcSet ? void 0 : t,
      as: e
    }, a), qe.set(l, t), n.querySelector(i) !== null || e === "style" && n.querySelector(Ns(l)) || e === "script" && n.querySelector(ks(l)) || (e = n.createElement("link"), Wt(e, "link", t), Lt(e), n.head.appendChild(e)));
  }
}
function RA(t, e) {
  La.m(t, e);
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
    if (!qe.has(l) && (t = pt({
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
      n = a.createElement("link"), Wt(n, "link", t), Lt(n), a.head.appendChild(n);
    }
  }
}
function UA(t, e, a) {
  La.S(t, e, a);
  var n = rl;
  if (n && t) {
    var i = Hi(n).hoistableStyles,
      l = el(t);
    e = e || "default";
    var s = i.get(l);
    if (!s) {
      var r = {
        loading: 0,
        preload: null
      };
      if (s = n.querySelector(Ns(l))) r.loading = 5;else {
        t = pt({
          rel: "stylesheet",
          href: t,
          "data-precedence": e
        }, a), (a = qe.get(l)) && tf(t, a);
        var c = s = n.createElement("link");
        Lt(c), Wt(c, "link", t), c._p = new Promise(function (d, f) {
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
function FA(t, e) {
  La.X(t, e);
  var a = rl;
  if (a && t) {
    var n = Hi(a).hoistableScripts,
      i = ol(t),
      l = n.get(i);
    l || (l = a.querySelector(ks(i)), l || (t = pt({
      src: t,
      async: !0
    }, e), (e = qe.get(i)) && ef(t, e), l = a.createElement("script"), Lt(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function HA(t, e) {
  La.M(t, e);
  var a = rl;
  if (a && t) {
    var n = Hi(a).hoistableScripts,
      i = ol(t),
      l = n.get(i);
    l || (l = a.querySelector(ks(i)), l || (t = pt({
      src: t,
      async: !0,
      type: "module"
    }, e), (e = qe.get(i)) && ef(t, e), l = a.createElement("script"), Lt(l), Wt(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function yh(t, e, a, n) {
  var i = (i = cn.current) ? po(i) : null;
  if (!i) throw Error(B(446));
  switch (t) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof a.precedence === "string" && typeof a.href === "string" ? (e = el(a.href), a = Hi(i).hoistableStyles, n = a.get(e), n || (n = {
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
        var l = Hi(i).hoistableStyles,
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
        }, qe.set(t, a), l || LA(i, t, a, s.state))), e && n === null) throw Error(B(528, ""));
        return s;
      }
      if (e && n !== null) throw Error(B(529, ""));
      return null;
    case "script":
      return e = a.async, a = a.src, typeof a === "string" && e && typeof e !== "function" && typeof e !== "symbol" ? (e = ol(a), a = Hi(i).hoistableScripts, n = a.get(e), n || (n = {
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
function ay(t) {
  return pt({}, t, {
    "data-precedence": t.precedence,
    precedence: null
  });
}
function LA(t, e, a, n) {
  t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"), n.preload = e, e.addEventListener("load", function () {
    return n.loading |= 1;
  }), e.addEventListener("error", function () {
    return n.loading |= 2;
  }), Wt(e, "link", a), Lt(e), t.head.appendChild(e));
}
function ol(t) {
  return '[src="' + Ge(t) + '"]';
}
function ks(t) {
  return "script[async]" + t;
}
function bh(t, e, a) {
  if (e.count++, e.instance === null) switch (e.type) {
    case "style":
      var n = t.querySelector('style[data-href~="' + Ge(a.href) + '"]');
      if (n) return e.instance = n, Lt(n), n;
      var i = pt({}, a, {
        "data-href": a.href,
        "data-precedence": a.precedence,
        href: null,
        precedence: null
      });
      return n = (t.ownerDocument || t).createElement("style"), Lt(n), Wt(n, "style", i), Hr(n, a.precedence, t), e.instance = n;
    case "stylesheet":
      i = el(a.href);
      var l = t.querySelector(Ns(i));
      if (l) return e.state.loading |= 4, e.instance = l, Lt(l), l;
      n = ay(a), (i = qe.get(i)) && tf(n, i), l = (t.ownerDocument || t).createElement("link"), Lt(l);
      var s = l;
      return s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), e.state.loading |= 4, Hr(l, a.precedence, t), e.instance = l;
    case "script":
      if (l = ol(a.src), i = t.querySelector(ks(l))) return e.instance = i, Lt(i), i;
      if (n = a, i = qe.get(l)) n = pt({}, a), ef(n, i);
      return t = t.ownerDocument || t, i = t.createElement("script"), Lt(i), Wt(i, "link", n), t.head.appendChild(i), e.instance = i;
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
var Lr = null;
function Ah(t, e, a) {
  if (Lr === null) {
    var n = new Map(),
      i = Lr = new Map();
    i.set(a, n);
  } else i = Lr, n = i.get(a), n || (n = new Map(), i.set(a, n));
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
function xh(t, e, a) {
  t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null);
}
function qA(t, e, a) {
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
function ny(t) {
  return t.type === "stylesheet" && (t.state.loading & 3) === 0 ? !1 : !0;
}
function jA(t, e, a, n) {
  if (a.type === "stylesheet" && (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
    if (a.instance === null) {
      var i = el(n.href),
        l = e.querySelector(Ns(i));
      if (l) {
        e = l._p, e !== null && typeof e === "object" && typeof e.then === "function" && (t.count++, t = ho.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = l, Lt(l);
        return;
      }
      l = e.ownerDocument || e, n = ay(n), (i = qe.get(i)) && tf(n, i), l = l.createElement("link"), Lt(l);
      var s = l;
      s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), Wt(l, "link", n), a.instance = l;
    }
    t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = ho.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
  }
}
var pu = 0;
function KA(t, e) {
  return t.stylesheets && t.count === 0 && qr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (a) {
    var n = setTimeout(function () {
      if (t.stylesheets && qr(t, t.stylesheets), t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, 60000 + e);
    0 < t.imgBytes && pu === 0 && (pu = 62500 * CA());
    var i = setTimeout(function () {
      if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qr(t, t.stylesheets), t.unsuspend)) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, (t.imgBytes > pu ? 50 : 800) + e);
    return t.unsuspend = a, function () {
      t.unsuspend = null, clearTimeout(n), clearTimeout(i);
    };
  } : null;
}
function ho() {
  if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets) qr(this, this.stylesheets);else if (this.unsuspend) {
      var t = this.unsuspend;
      this.unsuspend = null, t();
    }
  }
}
var go = null;
function qr(t, e) {
  t.stylesheets = null, t.unsuspend !== null && (t.count++, go = new Map(), e.forEach(QA, t), go = null, ho.call(t));
}
function QA(t, e) {
  if (!(e.state.loading & 4)) {
    var a = go.get(t);
    if (a) var n = a.get(null);else {
      a = new Map(), go.set(t, a);
      for (var i = t.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < i.length; l++) {
        var s = i[l];
        if (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") a.set(s.dataset.precedence, s), n = s;
      }
      n && a.set(null, n);
    }
    i = e.instance, s = i.getAttribute("data-precedence"), l = a.get(s) || n, l === n && a.set(null, i), a.set(s, i), this.count++, n = ho.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), l ? l.parentNode.insertBefore(i, l.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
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
function YA(t, e, a, n, i, l, s, r, c) {
  this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qc(0), this.hiddenUpdates = qc(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = l, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
}
function VA(t, e, a, n, i, l, s, r, c, d, f, p) {
  return t = new YA(t, e, a, s, c, d, f, p, r), e = 1, l === !0 && (e |= 24), l = Ae(3, null, null, e), t.current = l, l.stateNode = t, e = Dd(), e.refCount++, t.pooledCache = e, e.refCount++, l.memoizedState = {
    element: n,
    isDehydrated: a,
    cache: e
  }, Od(l), t;
}
function ZA(t) {
  if (!t) return Gi;
  return t = Gi, t;
}
function iy(t, e, a, n, i, l) {
  i = ZA(i), n.context === null ? n.context = i : n.pendingContext = i, n = In(e), n.payload = {
    element: a
  }, l = l === void 0 ? null : l, l !== null && (n.callback = l), a = Wn(t, n, e), a !== null && (de(a, t, e), Xl(a, t, e));
}
function wh(t, e) {
  if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
    var a = t.retryLane;
    t.retryLane = a !== 0 && a < e ? a : e;
  }
}
function af(t, e) {
  wh(t, e), (t = t.alternate) && wh(t, e);
}
function ly(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = li(t, 67108864);
    e !== null && de(e, t, 67108864), af(t, 67108864);
  }
}
function Ch(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = He();
    e = Lh(e);
    var a = li(t, e);
    a !== null && de(a, t, e), af(t, e);
  }
}
var vo = !0;
function IA(t, e, a, n) {
  var i = H.T;
  H.T = null;
  var l = J.p;
  try {
    J.p = 2, nf(t, e, a, n);
  } finally {
    J.p = l, H.T = i;
  }
}
function WA(t, e, a, n) {
  var i = H.T;
  H.T = null;
  var l = J.p;
  try {
    J.p = 8, nf(t, e, a, n);
  } finally {
    J.p = l, H.T = i;
  }
}
function nf(t, e, a, n) {
  if (vo) {
    var i = ud(n);
    if (i === null) fu(t, e, n, yo, a), Sh(t, n);else if (JA(i, t, e, a, n)) n.stopPropagation();else if (Sh(t, n), e & 4 && -1 < XA.indexOf(t)) {
      for (; i !== null;) {
        var l = nl(i);
        if (l !== null) switch (l.tag) {
          case 3:
            if (l = l.stateNode, l.current.memoizedState.isDehydrated) {
              var s = Ln(l.pendingLanes);
              if (s !== 0) {
                var r = l;
                r.pendingLanes |= 2;
                for (r.entangledLanes |= 2; s;) {
                  var c = 1 << 31 - Se(s);
                  r.entanglements[1] |= c, s &= ~c;
                }
                Ha(l), (X & 6) === 0 && (so = we() + 500, Ds(0, !1));
              }
            }
            break;
          case 31:
          case 13:
            r = li(l, 2), r !== null && de(r, l, 2), To(), af(l, 2);
        }
        if (l = ud(n), l === null && fu(t, e, n, yo, a), l === i) break;
        i = l;
      }
      i !== null && n.stopPropagation();
    } else fu(t, e, n, null, a);
  }
}
function ud(t) {
  return t = yd(t), lf(t);
}
var yo = null;
function lf(t) {
  if (yo = null, t = Ni(t), t !== null) {
    var e = bs(t);
    if (e === null) t = null;else {
      var a = e.tag;
      if (a === 13) {
        if (t = Dh(e), t !== null) return t;
        t = null;
      } else if (a === 31) {
        if (t = Nh(e), t !== null) return t;
        t = null;
      } else if (a === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    }
  }
  return yo = t, null;
}
function sy(t) {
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
      switch (T0()) {
        case Mh:
          return 2;
        case zh:
          return 8;
        case Vr:
        case M0:
          return 32;
        case Gh:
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
  XA = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
function Sh(t, e) {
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
  }, e !== null && (e = nl(e), e !== null && ly(e)), t;
  return t.eventSystemFlags |= n, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t;
}
function JA(t, e, a, n, i) {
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
function ry(t) {
  var e = Ni(t.target);
  if (e !== null) {
    var a = bs(e);
    if (a !== null) {
      if (e = a.tag, e === 13) {
        if (e = Dh(a), e !== null) {
          t.blockedOn = e, cp(t.priority, function () {
            Ch(a);
          });
          return;
        }
      } else if (e === 31) {
        if (e = Nh(a), e !== null) {
          t.blockedOn = e, cp(t.priority, function () {
            Ch(a);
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
function jr(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var a = ud(t.nativeEvent);
    if (a === null) {
      a = t.nativeEvent;
      var n = new a.constructor(a.type, a);
      _u = n, a.target.dispatchEvent(n), _u = null;
    } else return e = nl(a), e !== null && ly(e), t.blockedOn = a, !1;
    e.shift();
  }
  return !0;
}
function Eh(t, e, a) {
  jr(t) && a.delete(e);
}
function $A() {
  dd = !1, mn !== null && jr(mn) && (mn = null), pn !== null && jr(pn) && (pn = null), hn !== null && jr(hn) && (hn = null), vs.forEach(Eh), ys.forEach(Eh);
}
function Er(t, e) {
  t.blockedOn === e && (t.blockedOn = null, dd || (dd = !0, Un(Rn, $A)));
}
var Br = null;
function Bh(t) {
  Br !== t && (Br = t, Un(Rn, function () {
    Br === t && (Br = null);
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
    return Er(c, t);
  }
  mn !== null && Er(mn, t), pn !== null && Er(pn, t), hn !== null && Er(hn, t), vs.forEach(e), ys.forEach(e);
  for (var a = 0; a < an.length; a++) {
    var n = an[a];
    n.blockedOn === t && (n.blockedOn = null);
  }
  for (; 0 < an.length && (a = an[0], a.blockedOn === null);) ry(a), a.blockedOn === null && an.shift();
  if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (n = 0; n < a.length; n += 3) {
    var i = a[n],
      l = a[n + 1],
      s = i[fe] || null;
    if (typeof l === "function") s || Bh(a);else if (s) {
      var r = null;
      if (l && l.hasAttribute("formAction")) {
        if (i = l, s = l[fe] || null) r = s.formAction;else if (lf(i) !== null) continue;
      } else r = s.action;
      typeof r === "function" ? a[n + 1] = r : (a.splice(n, 3), n -= 3), Bh(a);
    }
  }
}
function PA() {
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
    n = He();
  iy(a, n, t, e, null, null);
};
rf.prototype.unmount = sf.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    iy(t.current, 2, null, t, null, null), To(), e[ws] = null;
  }
};
function rf(t) {
  this._internalRoot = t;
}
rf.prototype.unstable_scheduleHydration = function (t) {
  if (t) {
    var e = qh();
    t = {
      blockedOn: null,
      target: t,
      priority: e
    };
    for (var a = 0; a < an.length && e !== 0 && e < an[a].priority; a++);
    an.splice(a, 0, t), a === 0 && ry(t);
  }
};
var _h = oc;
if (_h !== "19.2.5") throw Error(B(527, _h, "19.2.5"));
J.findDOMNode = function (t) {
  var e = t._reactInternals;
  if (e === void 0) {
    if (typeof t.render === "function") throw Error(B(188));
    throw t = Object.keys(t).join(","), Error(B(268, t));
  }
  return t = E0(e), t = t !== null ? kh(t) : null, t = t === null ? null : t.stateNode, t;
};
var t8 = {
  bundleType: 0,
  version: "19.2.5",
  rendererPackageName: "react-dom",
  currentDispatcherRef: H,
  reconcilerVersion: "19.2.5"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  if (Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Bi.isDisabled && Bi.supportsFiber) try {
    As = Bi.inject(t8), Ce = Bi;
  } catch (t) {}
}
var Bi;
var of = function (t, e) {
  if (!S0(t)) throw Error(B(299));
  var a = !1,
    n = "",
    i = W9,
    l = X9,
    s = J9;
  return e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (l = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = VA(t, 1, !1, null, null, a, n, null, i, l, s, PA), t[ws] = e.current, Iv(t), new sf(e);
};
oy();
var q = Qm();
var Pe = ["先秦", "兩漢", "魏晉", "南北朝", "隋代", "唐代", "五代", "宋代", "金朝", "元代", "明代", "清代", "近代", "現代"];
function cf(t) {
  let e = Pe.indexOf(t);
  return e === -1 ? Pe.length : e;
}
function Os(t) {
  return t.replace(/[\u0000-\u001f\u007f'"`\\;<>]/g, "").replace(/--|\/\*|\*\//g, "");
}
function uy(t) {
  return Os(t).replace(/\s/g, "");
}
function qa(t) {
  return t === "male" ? "男詩人" : t === "female" ? "女詩人" : "性別不詳";
}
var Go = ["五言絕句", "七言絕句", "六言絕句", "五言律詩", "七言律詩", "五言排律", "七言排律", "四言古詩", "五言古詩", "六言古詩", "七言古詩", "雜言古詩", "樂府", "歌行", "楚辭", "現代詩"];
function uf(t) {
  let e = t.replace(/（.*）$/, ""),
    a = Go.indexOf(e);
  return a === -1 ? Go.length : a;
}
function vt(t) {
  return t.replace(/\[([^\]|]+)\|[^\]]*\]/g, "$1");
}
function n8(t) {
  let e = 0;
  for (let a of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) e += 1;
  return e;
}
function dy(t, e) {
  let n = vt(e).split(/[\n，。；！？、,.!?;：:]/).map(c => n8(c)).filter(c => c > 0);
  if (n.length === 0) return "";
  let i = n[0] ?? 0;
  if (!n.every(c => c === i)) return "雜言古詩";
  let s = n.length,
    r = i === 4 ? "四言" : i === 5 ? "五言" : i === 6 ? "六言" : i === 7 ? "七言" : "";
  if (!r) return "雜言古詩";
  if (s === 4 && (i === 5 || i === 7 || i === 6)) return `${r}絕句`;
  if (s === 8 && (i === 5 || i === 7)) return `${r}律詩`;
  return `${r}古詩`;
}
function wn(t, e, a, n) {
  let i = t ?? Number.MAX_SAFE_INTEGER,
    l = a ?? Number.MAX_SAFE_INTEGER;
  if (i !== l) return i - l;
  return e.localeCompare(n, "zh-Hant");
}
var i8 = {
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
function cy(t) {
  let e = "";
  for (let a of vt(t).normalize("NFKC").toLowerCase()) e += i8[a] ?? a;
  return e.replace(/[\s・、。．.,!！?？:：;；「」『』（）()[\]〈〉《》\-_=~〜'"“”‘’/\\|]/g, "");
}
function fy(t, e) {
  let a = cy(t),
    n = cy(e);
  if (!n) return !0;
  if (a.includes(n)) return !0;
  let i = 0;
  for (let l of a) {
    if (l === n[i]) i += 1;
    if (i >= n.length) return !0;
  }
  return !1;
}
function l8(t) {
  let e = t.codePointAt(0);
  if (e === void 0 || e < 13312 || e > 40959) return null;
  let a = "566332633344555566666677788899999;;;<@C4886678=A555555556666666667777777788888888888888999999999999:;:::::::::;;;;;<<<<<<<<=======>>>>>>>>>>>>>>>????????@@@@AABBCCCDDDEEGJ68:;B556777779D8;;<=F449<?46678888899:::;<<=>;6555667788888899999:::::;;;;;;<<<<<==>>>>>>>>>>>>?@@@AABCD5666778889:::;<>AAAAB;<=48;E77;===>J7<466=82378666777889:::<=>>?AH4:;;?446789<>>55566677777777777777888888888999999999999999::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>>??????????@@@@@@@@@@AAAABBBBBBBCCCDDEEEFGGIJ556889:>D5777777777788888999999999::::::::;;;;;;;<<<<<<<<<<<=======>>>>>>>?????????@@@@@@@AAAABBBCCDHI<?99958<>>B56667788888899;;;<=@5666666777777788888888888888888899999999999:::::::::::::::::::7::::;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>??????@@@@@AABBCCCCDDDEFJJ67789::<=?@I45566777789999::::;;;;;;;<<=====>>>>???BEJ578:<:<>?678899:;;;;<<==566788899999:;;<<>>>??C4755556666666677777777788888888888999::::::::::::::::;;;;;;;;;;;;;;;<<<<<<<<<<=========>>>>>>>>>>>>????????????@@@@@@@AAAAABBBCCCCDEEFL64::<?58;556667777778887999999::;;;;;;<<<<<<<<=====>>>>??@@@AADDFF<<>@66677888888889999999:::::;;;;;<<<<=>>>>???@@@@CD68>?@79=46666778888999999::;;;<<<===>??E8@67888;<<>?@56778899999999::;;;;;;<<<<<=>>>??@@ACD4667667887787777778998888888898999999::99:99999:::99;:;:;::;::::9;::;;;<;;;;;;<;;<;;<;<<;;;<<;;;<<<<<<<<<==<=<=<<<===>==>===>>>>=>>>>?>??>?>>>>???@???????@??@A@BBABBBABBDDCCCDDDFFK578889:::;<=>??A7889955566677777777788888898888888899999999999::999::;:::::;;;;;;;;;;;;;;<;<<<==<<<<<<<<<<<====================>>>>>>>>>>>>>>??>>>>>>???????????????@A@@@@@@AAAAAABBBBBBBBBBBBCCDDDEEEEGGGII8::;<77889999:::;;;;;<<<<<<<<<<<<=====>>>>???@@@@BBDE7:=6589:;<?AG99::<>?68:9:9:;;;<??667777778889999999999::::::::::;;;;;;<<<<<<<<<<<<============>>>>??????@@@@@@@@@AAABBBBBBCCDFFGI6@A8::;;<<=>???@A67777788888888889999999::::::::::::::::;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<=========================>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????@??@@@@@@@@@@@@@?@@@@@@@@@AAAAAAAAAAAAABBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEDFFGGGG778888999999:::::;;;;<<<<<:<======>>>??@@AAAACDFGI677999<<>B68888999:;;<<<<<<=====>>>>??@@@ADDG78::;<<<=>@@@AB96888889:;;;;;;;<<<<=====>>>>>>@@@@@BBCJ:8;?@455656767777777777788888888888999999999;9999::::::::::::::::;;;;;;;;<;;;;;;;;<;<;;;;;;;<<<<<<<<<<<<<<<<<<<<<<=======================>>>>>>>>>>>>>>??????????????@????@@@@@@@@@@@A@@@@@@AAAAAAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFEFFGGGHHJ667778888899999999::::::;;;;;;;;;<<<<<<<<<<<<=================>>>>>>>>>>>>????????@@@@@@@@@@@AAAAAABBCCDCDDDEFGGJ88;>9:;=89<88:::>ABE4:6778888899999::::;;;;;;;;<<<>====>>>?????@@@AAABBCEF877778888888888999999::::::::;;;;;;;;<<<<<<=======>>>>>>??????@@@AAABCCDDDDH6666777789888889:999999::::::::::;;;;;;;;<<<<<<=<<<<<==========>>>>??????????@@@@AA@@ABAAABCCCCDG99::;;<>>>??BJ78899:::::;;;;;;<<<<=======>>>>>>???@@@@AAAAAAABBCCFHI:=>?A<?@777999::;;<<====>???@ABBCDG=778888999999:::::::::::::;;;;;;;;;<<<<<<<<<<<<<<<========>>>>>>>>>>>>????????????@@@@@@@AABBBBBBCCCDEEEFGHHL79:;;=>>?@CEI899::;;<==>>??@BD899:::;;<==>@@ACEFM77888889999999999::::::::;;;;;;;;<<<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>>???????????@@@@@@@@@AAAAAAAAABBBBBBBDDDDEEFGGIN89;>AAADH:::;<=>678899999::::::::::;;;;;;;<<<<<<<=================>>>>>>>>>???????@@@@@@@A@AAAAAAAABBBBBBBCDDDEEEEFFHJ79999:::;;;<<<<========>>>>>??@@@@@ABBCDEM7788888899999999::::;;;;;;;;;;;;;;;;;<<<<<<<<<============>>>>>>>>>>>>???????????@@@@@@@AAABBBBBBBDDEEEEFFN789999:::;;;;;;;<<<<<====>>???@@@@@@AAAAAAABBCCDF68899::::;<<====@ABC9:::::::;;;;;;;;;<<<<<<<<<<<<<<============>>>>>>>>>>>>>????????????????????????????@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCBBBBBBBBBBBCCCCCCCCBCDEEEEEEEEFFFFGGGGHJKN9::;;;;<<<<<<======>>>>>>???????@@AAAAAAABBBBBBBCCCDDEFGGII89999::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<========>>>>>>>>>>>>??????????????????@@@@@@@AAAAAAAAAABBBBBBCCCCCCCDDDDDEEFFFFGHHHHIIK9;:;<<=>??@C9:;;;;;;<>>@G589999:::;<<===>>@@ABCEH:::;;;;<<<=>>>>>?@@ABBF::;;;;;;;<<<<====>>>>>@@BBBDE9<<<99:9;==>>>>>??AAABE7::;;<==>>>>>??@@@AAAABDF=66778:88888888888899999999:::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<===============>>>>>@>>>>>>>>>??????????@@@@@@@@@AAAABBBBCCCDDEEEEF;B9=:;>?@::;?>@E8999::;;;;<<<<<==>>>>>>>>???@@@AAAAAAABBBD9;@@BBF3666777778888888888889999999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<<<<<===>==========>>>>>>>>>>>>>>>>>>???????????????@???????????????@@@@@@@@@@@@@@@B@@@@@A@?@AAAAAAAAAAAABBBBBBBBBBBBCCDCCCCCDDDDDDDDDDDDDEEEEEFFFGGHHJIJKKKLLQ89::::;;<<=====?@ABBC7999:::;;;;;;;;;<<<<<<<<<=========>>>>>>>>>>>>??????????>?@@@@@@@@AAAAAAAAAAAAAAAABBBBBCCCCCCCCDDDDDDEEEFFFFFGGGIL9:;=>?:<@@D88999:::;;;;;;<<<<<<<====>>>>>>>>>>>>>>>>???????????@@@@@@AAAAAAAAAABBBBBBCCDDDDEFGGHHIK9:;<<::;;;<<<<==>>??@@@@AAABBCCCCCEJO;===>?????@@@@AABCCDDCI999::;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>????????????????@@@@@AAAAABBBBBBBBCCCCCCCDDDDDDDEEEEEEFFFG;8?AABG9:<<>?ABF8;<=>>>?@@@@@AAAEI:;;;=???@@BCCEFII;;;;<<>??@ABBCCCC;;<<<<<<<===>>>?????????@@@@@@AABCDFG=??@@:=>>E:::;;;;<<<<<<<<======>>>>>>>>??????@@@@AAAABBBBBBCDDDDEFFFGHI99::;;;;;;;;<<<<<<<<<<<<<<<======>>>>>>>>?>???????????????@@@@@@@@@@AAAAAAABBBBBCCCCCDDEEFGGHIL<<<<<====?@AACDG999:;;;;;;;;;<<<<=====>>>>????@@@@@AAAAAABBBBBBBCCCCDEEEFFHJKO:;9?D=>?DD77888899:::::::;;;<<<<<=>>>>????@@@@ABBCH5677788899=99999:::::>>;;;;;;<<<===A=>>>>>????@AGG99::;;;;;<<<=<<======>>????@@@@@@@@@AAAABCCCCCEEFFHHL;:;<<<<===>>>>>>>????????@@@@AAAAAABBBBBBBBBBBCCCCCCCCCCCCDDDDDDDDDEEEEEEEEEEFFFFFFFFGGGGGGHHHIM<<<===>?BDDDL;==>C;;<<<<===>>>>>>>????@@@@@@@@@AAAAAAACDEEEF>?A55677:7788899999:::::::;;;;;;;<<<======>>>>???@@?@AAACDE:;;<<<====>??@@@AABCDDDFIP;<<=>>>>>>>>???@@@@AAAAAAABBBBBBCCCCCDDFFFGGHIKTdF;;<?D===>>>@@ADEEFH<<<======>>>>>>?@@@@@@@@AAAAAAABBBBBBBCCCCCCDDDEEEEEEFFGGHIIJJK=>>>>@ABBBCCEFG=?ACCDEG<<<=>@@BCCF<<===>>>>>>>>>????@@@@@@@@AAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDEEEEEEFFFHHI;<====>>>>>>??@@@@@AAAAAABBBBBBBCCCDDEGHAB;<<<=====>>>>>>>>>>???????@@@@@@@AAAAABBBBBBBBCCCCCDDDEEEEEFFFFGGGGHJJKLE??BC>AAAK<==>>>>>>>>???????@@@@@@@@AAAAABBBBBBBBBCCCCCCCDDDDDDDEEEEEEEEFFFFFGGGHHHIJKLMR@AD;<>>?????@@@@@@AAAAAABBCCCCDEFGHI<=>CFI<<>>>>>>??@@AAAABBBBBBBCCCCDDDDEEFHHHHIIJMDE>>?@FI>??@@BBBBCCDFFFGHHR<=>>>????????@@@@@@@@@@@AAAAABBBBBBBBBBCCCCCCCCCCCCCCCCCCDDDDDDDDDDEEEEEEEEEFFFFFFFFFFFGGGGGGGHHHHHHIIIJKK\\?@@DDEEB=>>>>>>?????????????@@@@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBBCCCCCCCCCDDDDDDDDDDDEEEEEEFFFFFFFGGGGGGGGGHHHHHIIJKORS?AACDEH?BEGI>???@@@BCEFHH>>>??@@@@ABBBCCCCCEEEFFGHFI?DD@BCDEGH?@@DDDEEEFGI=>?A@AABBBBCCDDDEEEGHIIIJBCFH@HHBBBCE@ABCEFGGBBCDDEKNAABCCDDDEEFFGGHHHIIJJKLMMSF99CDEEEIK?56388<=<:000000000000000000000000000000000000000000000000000000000000000012222223333334344444555555555566666777881233344445789:1234455891112223333334455556666789:111223333444445666666666778888889999:;;;<===1234678233334444445666878892344666677788999999:<<==@E22333344444444444444444444555555555555555555555555556666666666665666666666666666666666666666666666666666666666666667777777777777776777777777777777877777777777777777777767677778888888888888888888888888888888888888888888888888888888888888888888889999999999989999999999999999999999999999999999999999899999999999::::::::::::::::::::::::::::::::::;::::::::::::::::::::::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;:;;;;;;;;;;;;;;:;;<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<;<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<;<<<========<================<==<===>===>=>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>??>?????????>????>?????????@@@@@@@@@??@@@@AAAA@AAAAAAA@ABBBABACCBDEEEEFEGH234445666666777777788878999::;;;<<=>@D234689244445666678889:9:;==@B24444445555657899::;24455667899:::::::;>?2555566666777777788888999:::::::::::;;;<<<<<=>????@@A2333455566667888;<<>>2455555689<2223344445555566666666666666787777777777777777888888888888888888888999899999999999::::::::::::::::::::::;<;;;;:;;;<;<<;=========>>>>>????????????@@@@ACEEGG2344556566666677777777778788888888888999999899999::::::;;;;;;;;;<<<<<=====>===>>>>>???>?@AAACD234444444455555678889:;;<;;?245;;2555566667778999::;;;=>>>?@ACD244789;;;233344445565466488888899;<E244555577888;233455566777788988999;:==24444555666677778888999999::::;;;;<<<<<;=<>>>=>??@CN2444555667888;;<>?2344444555678888899999::=@B3555555555555555555555555555666666666666666666666666677777777777777777777777777777777677777777777777777777777777777777777788888888888888888889898888888888888888888888888888888878888888888799999999999999999999999999999999999999999999999899999999999999999::::::::::9:::::::::::::::::::::::::::::::::9::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<;;<<<<<<<<================<==<===<<======<<====================<=====>>=>>>>>>>><>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>=?????@????@????????????????????>???????>????????????@@?@?@@@@?@@@@@@@@@@@@???@@@@@@AAAAAA@@A@AAAAAAAAAAAAABBBBBBBBBABBBBBBBCCCCCCCCCACCDDDDDDDDDDEDDDDEEEEEFEFEFFFFHFGGHGHIIL355555666666677777777777777777788888888899::::::;;;;;<<<<<=====>>>>?@@FJ3445555556666666666666666666777677777777777777777777777777777777778888888888888888888888888888888888888888889999999999999999999999999999999999999999999:::9:::::::::::9::::::::99::::::::::::;;;;;;;;;;;;;9;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<;<<<<<<<=<<<<<<<<<<<===========<==========<<=====<======<====>=>>>>>>>=>>>>?>>>>>>>>>>>>>=>>>>>>>>>>>>>>??>????????????>>??????>??=>??@@@@@@@@@@@@@@@@@@AAAAA@AAAAABACCCBCCCCCDDDDFGHI34567777899:;;<<<=>=?>@345678993789::>BCCE355566688:;;<>>>>?334444455555556666666677777788878889888999999899::::;;;;;<<<<<<===>>?>?@@BFG3555666666666666666666777777777777777777777777777777777778888888888888888888888788888877888888878897899999999999999999999:9999999999999999999999999999::::9:::::::::9::::9::::::::::::::9;:::9::::;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;;9;;;;;;;;;<;;;;;;;;;;;;;;:;;;;<<<<<;<<<<<<<<<<<<<<<;<;<=<<<<<;<<<<<<<<<<<<<<<<;<<<<<<<<======<========<==<==<=========;=====>>>>>>>>>>=>>>>>>>>>>>=>>>=>>>>???>?>???????????=??????????@@@@@@@@?@@@@@?@@@@AAAAA@@AAAAAAAAA@@AAABCABBCCCDDDDDDDEEDFFFFHG333345666677777888888888999:::;;;<;<=>=>@@AACDDF355556666677777777788888888888888899999:99999::::::::::::::::;:;;;;;;;;;;;<<<<<<<<<<<<=========>>>>>>>>>>???????@AACCCDE35666777899::::;;;<<<>?344555566688999<==>34467678777899<<=<=?AA344556777777888888899999::::::::::;;;;<<<<>>????ABBCEH34634555556666666666667777777667777777777777777888788888888888888888888888888888888888889999999999999999999999999999999999:::9::::::::::::9:::::::::::::;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<=============<===<===<===>>?>>>>>>>>>>>=>>>>>>>>>?>>????????????>???????@@@@@@@@@?@?@@@@@AAAAA@AAABABCCCCDDDDECDFDEFFFFFGFGHG3236676;;?355566799:<>3334789:998:<344455556667777777788888888888899999999999::::::::::;;;;;;;;;;;<;<<<<<<<<<<<=======>>>>=>>>=>>???????>??@@@?@AAAB@CD3566688=3459<3555566677777777777777888888988889999999:::::::::9;;;;;;;;;;;;<<;<<<<<=<===<===>><>=>>=>>>>??>????????@@@@@@BCCDDDEFI368777998:34456777899:>345666<=3444556666777778888888889:999::::;;;;;;<<<<<=====>>>@?>@@AAFG3356889;<==@@BBCI377799::;;;;<=>>?F366677777888888888999999999::::::9:;;;;<;;;;;;<;;;<<<<<<<=====>?>>?>????@@AACDDE435456556777677766667766678878786787778777777777778777777787878877777888888988898888898888988988999889888888889888889998998889:999999999:999::9999::99::99:99999:9:9:9:999:9:999:::::9999999;::::::;::;;:::::;:::::::;:::::::;;:;;;::;:;;;:::;;<<;;<;;<;;;;;;;<;;<;;;;<;;<;<;;<<;;;<;;;;;;;;;<<<<;<;;;<<<;;;;<<<=<<<=<=<<<<<<<==<<<=<=<<<<=<=<<<<<<<=<===<<<=<<<<<;<<>===>=====<>====>=<>===>=>>==<=>===><===>=>>=>>?>?>>??>>=>>>?=??<=>?>??>?>>>>>?>??>>?>??>>????>?>?@?@??>?@????@@?@??>@??@????@???@????????@?@A@@@@@@@?@@@@?A@@@A@A?A@@@?@A@@@BBAB@AA@A@BAAABAAAAAABBBABCBACBBBCCDDDCEDEFGGFGGIIL45556666777788889:;;;;<<=======>>>>>>???@@ABAF44457778888999::::;<<43345555555566666666666666666666667777677777777777778777777777777777777777777777777777777778888888888888888887888888888888888888888898878888888889887888888888899999999::99999999999:99999999:9999999:99999999:::999999999999::9:::::::;::::9::99:::::::::::::::::::::::9:::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;<;;;;;;;;;;;;;;<;;;;;;;;;;;;<<;;;;;;;;;;;;<;<<<<<=<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<=<<<=<<<<<=<<<;;<<<<<<<<<<<<<<<===========<=<<=======<========<=====>=<==<===>======>=<=>============>>>>>><=>>>>>=>=>>>>><>>>>>>??>>>>>??>>>>>>>>>>>>>?>?>>?>??>?@????????????>>??????????????>????????>?>????=?????@@>@@@@@@@>@@@A@@@@?@??@@??@A@@?@@@AAAAAABABAABAA@AAAAA@ABBBBBBBBBBACABABBBCCCCCCCCCCCCDDDDDDDCEEEFFFEFGFGFFGGGGHHI469<@446677777889999999:::::::;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<======>>>@?>?????@@@@AAAACDD478::<;;;<<=@BEH47::;;<<=>>?A45888899;;<<=<>?@AABI48889999::::::;;;:;;;;;<<==<=>>@@ABCCBC449;<4556666666677777777788888888888878888888888888888888858999999999999999999999999999999999999:::::::::::::::::::::::;;;;;;;;;:;;;;;;;;<<<<<<<<<<<<<<<=<<<<<<<<<<<==========<<==========>=>>>>>>>>>>>>>????????>??????@@@@?@@@@@??>>@@@@@@@@A?AAAA@AAABBABBCBCBCCDDDDDDEGGGHGI45667789:;::;;<<<<<=>>@E4688889999::::;:;;;;<<<<<=>@@@AD44555555566666666666666666667777777777777777777777777777777777777788888888888888888888888788888888888888888888888888888888888888888888999999999999999:99999999999899999999999999999989999:999999999999999999:99998999999999999999999999999:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::9::9:::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;:;;;;:;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<:<<=<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<;<<<<<<<<<<<<<<<<<<<=<======================<=<============;<===<===========<======<=<====<=======================>>>>>>><>>>==>>>>>>>>>>>>>>>>>>>>>>>>>=>=>>>>>>>>=>>>>>>>=>>>>>=>=>=>>>>>>>>>>>>>>>>>??>???>???????>??????????????????>>?>>???>????????????????????????>>??@?????????@@@@@@@@>@@@@@@@@@?@@@@@@@@@@@@@@@@@@?@@A@@@@@@??@@?@@@@@@@@@@@@@@@@@@@@@@@@AAAAA@AAA@AAAAAA@AAAAAAA@AA@A?A@AA@AAA@AA@@AABABBBBBBBABBBBBBBBBBBBBBBBBABBBBCCCBCCCBCBCCBCBBACCCCCBCACCCCDDDCDBDDDDCDDCDFDDEEEDEDEEDEEEFFFFEFEEFGGGGHHGIHIIIIJILL46687888999;::::::;;:;;;;<<<<<<<====<====>>>>>???????@@A@@@AAABACF4567888898::<<>===>??@B456788888999999:::9;;;;;;;;<<<<<<<<=>>=>>?????@@@@@AAABCCE4899:;;:;<<<====>>??@@BG44567789>46999:A4778899:::::::::;;;;<<<<<<<<======<>??>?@@@@@AAAACFJ45568456667788899999:::::::;;<<<<<==>43555555665555755565556666666666667666666676666667777777877777677776777777778777777777877777777877797777787777777777777888898888888888888888888888888988888878888888889788888888788888888888:8789998888888899999999999999:99999999:99999:999999999999999999:79999999999999999:9998:999999999999999::::::::::::::::::::::::::::::::::::::::::::::::::::::::99::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;<:<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<;<<=<<<<;<<<<<<;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<=============<===<=<===========<=====<===========<==<=========<==>======?========<==>==========>=>>>>>>>>=>>>>>>>>>?>>>>>>>>>>>>>>>?>?=>>>>>>>>>>>>=>>=>>?>=>>>>=>>>>>>>>>=>>>>>?>?>?>=>>>>>>>>>>>???>???????@???@???>??????>?????????>>???????????A??@?????>???????????=????>???@@@@@@@@@@@A@?@@@@@@@?@@@@@@@?@@?@@@@@>@?@?@@@A??@?@@@AA@@AAA@AAAAAAAAAAAA@AAAA@AAAAACAAAB@ABABBBABABB@BBABBBBBBABBBBBBCCCCCCCCCACCABCCCBCCCDCCCCCDDDCDDDDDDDDDDDDDDDEEEDEEEEEEEJEEFFGFEFFFGGGGHHHHGIIJKJKKOP44566666677777777777778888888888888888888888888888889999999999999899999999999999999999999::::::::::8::::::::::::::::::::::::::::::::;;;;;;::;;;;:;;;;;;;;;;;;;;;;;;;;;;:;;;;;;<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<===============<<===>====<>=====<===============<=======>=>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>???????>??>??????>?????????@@@@@@?A@?@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAA@AA@AA@AAAAAAAAAA@AABBBBBBBBBBCBBCCBCCCDBCCDDCDDDCDBDEEEFEFEFFGHHIILNQ4488999:<>?A468:=49;>489:=>?A4899<<<=====>>???C4<446667777788888888999999999:::::;;;;;<;<<<<<<<<<<=<====>>>>>>????@@@@ABCCCCCDDEIK43555666667667777777877777777898888888888888888888899999999999999999999::::::::::::9::::;;<;;;;<<;;;:;<;;;;;;;;;;;;;;;<<<<<;<<<<<<=<<<<<<<<=<<====<=<==>>==<===?>>?=>>?=>>???>>??????>?@?@?@@@@@@@AAAAAA@BBACCCDDDDFFFFG59:;;5545566667777777777888888888888888888888899999999:9:999989999999999999999:::::::::::::::::::::::::::::::::;;;;<;:;;;:;;;;;;;;;;;;:;;;;;;;;;<<<<<<<<<<=<<<<<:<<=<<<<<<<<<<<<<<<;<<<<<<==========================<==<====>>>>>=>>>?>>?>><=>>=>=>>>>?????@???>????>>???>?@A@@>@@?A@@@A?@@@@?@@@@ABAAAAA@AAAA@AAABCBBDBBCBBBAACCCCCCCCBDBDDDDDEEFEFEFGH58::;=@CFH5777888898898999::;;;;;<<<<<=====>>>???@?@@@@AAACD589;;==59:;;<<<>5567799<555555677778788888888899999999999999:::::::::::::;;;;;;;;;<<<<<<;<<<<======>>>??@@@AABCCDDF58:<<>>577777888888888899999999999999:::::;::::9:::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<==================<========>>>>>>>>===>>=>>>>>?????>???>?>?>?>??@@@@@@@@@@@@@@@@?@@@@AA@AAAAAA?AAAABBBBBBBBBABBBBBBCCCCCBDDEEEEEFFEGGHHJLN58999<<566777789999;:::9;;;;<<<<<===?????@@@A?AABBBCDDEF58::;<<=>>>>?@ABD5778999999:::::::::;;;;;;;<<<<===>>>>?@@@AAABBD57888888999999999999999999999999:::::::::::::::::::::::;;:9::::;;;;;;;;;;;;;;;;;;:<;<<<<<<<<<<<<<<<<============================>>=>>>>>>=>=>>>>>>>>>>=>>>?????>??????@@@@@?@@@?@@@@@@A@AAAAAAAAAA@?AAAAAAABBBBBBBBBBCCCBBCCCCCDCDEEDEFHHHIHJ59:<<=I5788999:;;<<=AABD577788888888888999999999999998999999999999:::::::::;::::::9::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<;<<<<<<<<<<<<<;<<<<<<<<<<========;============================>>>>>=>=>>>>>>>>>>>=>>>>>>>>>??????>>????>?>??>???????>??@???@@@?@@@@@@?@@@@@@@@@@AAA@AAAAAAA@AAAAAAAAAAABAABBBBABBBBBBBBBCCCBCBCBCBBCCCDCDDDCDDEEEEEEEEFFFHH5566877677888898888989999999:9:9999:::9;9::;;:;::::;::;;;;;;;;;<<<<<<===<<=<<<=====<=>==========>>?>>>>>>>??A@@?@@A@BABBBEEFGG499;;=57777788888889999999999999::::::::::::::::::::99:::;;;;;;;;;;;;;;<<<<<<<;<<<<<<<<=======================>>>>>>>>>>>>>>?>???????????>??@@@@@A>@@@@@@@@@@AAAAAAAAAAABBBBCBCCCCCBCDDDFFHH5677888899999999::9::::::::;;;;;;;<<<<;<<<==========>=>>>>???????@@@@@@@@@A@AAAABBBDEEF5778899999999:::::::;;;<<<<<<===;>>>>>@AAABDDF68899999999::::9::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=======<======<======<=>===========>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????>???????=????????@??????????@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@A@@AA@A@AAABAAAAAAAAAAA@AAAAAAA@AAAAAAABBBBBBBBBBBBBBABBBCCBBBBBBCCCBCCCCACCCCCCCDDCCDCDDDDDDDEEEEEDEFFFFFFFGFFFGGGGGFGHHIHIIJJNP6888999999999999:::::::::::::::;;:;;;;;;;;;<<<<<;<<<<<<<<<<========>>>>>>>>>>=>?????????????@@@@@?@@@@@@AAAAAAA@BBBBBBCCCCCDDDFDJFFIJ667788889999999999::::::::::::::::9:::::::::::::;;<<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=====<<==<============<=======<=====>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>????????????>???????????????????????>@????????????@@@??@?@@@?@@@@@@?@@@@@@@@@@@@@@@A@@A@AAAAAAAAAA@A@AAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBCBBABBBBCCCCCCCCBCCCCCCBCCDDDCDDDDDCEEEEEDEEEEEEFFGGGGHIIIIKKM35666666666667777777777777777777888888888888888888999999999999999:::::::::;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<;<<<<<<<<<<<============>>>>>>>????@@@@@C689::::;<<<>>@AAABBBCCDEFFG6548788989::::::::;<<<========>>>>>>????@@@?AAABABBCCCFHH687999:9:::;:9::;;;;:;<<<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<<<<<==>>>>>>>?????????@@@@AA@AABBBBBACCDD646:9:9;9:<699999689:::::;;;;;:<==>>>??@@@AABBCEFF67899:::::::::::;;;;;;;;;;;<<<<<<<====>>>>>>><>>>????????@?@AA@AAABBBCDDDDFF64::8=<=>>656666877777777777777777888888888888888888888888888888888999999999999989999<99999999999999999999999;:::::::::::::::::<::::::::::9::::::::::<;;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<><<<<<<<<<<======<===============<==<===========>>>>=>>=>>>>>>>>@>????>??@??>????????A@@@@@@@@@@@@@@@?@?A@AA?AAAAAAAAAA@@AACABBBBBABCCDBCDDDDEFEIIG688<>AA67::<<<?@69<<<<<>@6899::;<<=>>@@A=6888:;<>>>??@BC6<=>689999:::::::::::::;;;;;;;;;;<<<<=======<==>>>>???????@?@?@AAAABBBCCCCBDCCDEFGH678A6:;<CH6455556665666666777766666676966678777677877878776778888778787787778:78787777777777787778888998898888989987878998888888888988888889888888889998889888898888<898:999899:9:999:99999999999999:999::9:9<9979:9999:999:99999999:9:9:99999999:999:9:::99999999:::;::::::::;::9::::::::::;:::;::;9:::::;:99::::::::;::;:::;:=:::::::::::;;=:;<;<;;:;;<;;;<;;;;;<;;;;;;;;;;;<;;;;;;;;;:;;<;;;;;<;<<;<;;;;;;;;;;;;;;<;;;;;;;;<;<;;<;;;;;;;;;;;;;;;;;;;=<<;<<<=<=<<=<<<;<<;<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<=<<<=<<<<<===<<<<<<<<=<<<<<<<<<<<<<=<<<<<<;=<<<<<<<?<<<<<<===>>===>==>=>===<===>====<======>=========>=<>===<===<;==>=>==>=========<==>@=============?>=>><>>>>>>>??>>=>>=>>?>>><>>>>>>>>>?>>>>>>>>>>=>>>>?>>>?>>>>>>?=>=>=>>?>>>>>?>>>?????@?????@@????>??????>@??????????@??????????@?>??????@@?@?@@@@@@?@@A@@@@@@@>@@@@@@@@@>@?@@A@@@@@?@@@@A@@@@@@@@BBAA@AAAAAABAA@AAAAAAAAA@AAABABBBAAAAEBBABBBBBBBBBABBBCBBBBBBABCBBABBBBCBBCCCCCCCCCCCCCDCCCCCDCCCCCCCCCEDDDDDDDDCDDCCDDDCDDDDEDDDDFEDEEDEFFEFFFFFFHHGJGHGHHJMK6889::::;;;;;;<=<==>=?@@@@AABJ6788888899999999999999999:::::::::::::::::::::::::::::::::::::::;:;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================<<<====>>>>>>>>>>>=>>>>>>>>>>>>>>>>>?>>>=>>>>>>>>>>>>=>>>>>?=???????>?????????????????>???>????????????>?????????>@@@?@@@@?@@@@@@@@@@?@@@@@@?@@@@@@@@@@@@AAA@A@AAAA@A@AAAAAAAAAAAAAAAA@AAAAAAAAAA@ABCBBBBBBBAABBBBBBABBBBBBBBBBCBBBBBCCCCCCBBCCCABCBCBBCCCCCCACDDDCDDCDDDDDEECEEEEDEFFFFEFEFFGGGGGGFHHHGHHIJKKK699::;<<<<DH699::;;;;<<<==????@@@@H66888888889:9:899999:99:999:99:9:9:99;::;;:::::::::::::::::;:;:::;::::::;;;::;;<;;;;;;;;;;;;;;<<;;<;<;;=<<<<=<<<<=<<<=<====<==<<<<<>====>=======>>>===>=>=>===<===>>?>>>>>>>>>>?>>>>>>>=>?>>??>?????@>@>??@@?@@????@@@@AAAA@@@A@@A?AAAAAAAAAA@A@A@AABBBABBBCBBBBCCCCCDDCDDDDEEEFFFGFFHHGHGI6669:<<=BCCGI79::;;;;;;<;<<<<==>>>>>????@@@@@AAAAABBBBCCCBCDDDEEFFI467888999:;<<=>??799;;;;:<<=<<=========>>>>?????@AABBCDDCEFEFGI779999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;<<<<<<<<<<==<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<==========================================>>>>>>>>>==>>>>>>>>>>=>>>>>>>>>>>>>>??????????????????????????????=??????????????@@@@@@@?@@@@@?@@@@@@@@@@@@@@@@@@@@?@@@@@AAAAA@@AAA@@AAAA@AAAAAAAAAAAAAABBBBABABBBBBBABBBBBBAABBBBCBCBACBCECBCCCCCDCCCCCCCCCCCCCCCDDDDDCDDDCDDDCDDDDDDDDEDEEEEEEEEDFFFEEFFFFGGFGGGGGGGHHHGHHIIHJIKJKM244444555555555555666666666666666777777777777777777888888888888888888888889999999999999::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;<<<<<<<<<=====>>>>>>???C7:;;;=>?AAABBFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>?@@@AA@AABBCC7:::;;<<<<<<=======>>>??@@@?AAABABCHK7999::::;;;;;;;;;;<<<=<<<;<<<<<<<<<<<=============>>>>>>>>>>?????????????????????@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDCDEEEEEFFFFGGHH4666778888888888888999999999999:::::::::::;;;;<<<<<<<<<<<==>>>>?@@@@AAE7;;;===>@?@A769999:::;;;;;;;;<<<<<<<<<<<=========>>>>>>??????????@@@ABBCCCDEEGJ79::::;;;;;;:;;;;;<<<<<<<<<<<=<<<<<<<<<<<<<<======================<======>>>>>>>>>>>>>>>>>>>??????????????????????????????=??@@@@@@@?@@??@@@@@@@?@@@AA@AAAAAAAAAABABBBBBBBBBBBBBBBABBCBCCCCCCCCCCCCCCCCCCCCCCBDCDDDDBDCEEEEEEFEFFFFFFGGFGGHHHGIIIHIJJLKJ7:;;;<===>>???????@@BBBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@AAAAAAAAABBBBBABCCCCCCCCCDDDDDEEDEEFFFGGJ4567778888899999999999::::::::;;;<<<<<<<<======>>>?@@7<<===>>>?@@@@@@ABCDE7:=?C74456555576676667677677778878777777887777878888898888988988988899::99999:99:::::::9::9:::::;::::::::;;::::;;:;;::::;;;;;;<;;;<;;<;;<<;;=;=<===<=<<=<<<=<<=<<<<===<<==<=>==>===>==>>=?>?>>>>>>?=????????@@@@@?@A@@?AAABBBCEFF7455:555555556666776676667;67777777777677778888898888888888=89889=88899899999:99999:999:::::;:::8::::?::;@;;<;;:;;;;;;;;=;;<<<<<<<<<=<<==<===========>?B>>>>?>>>>>??????@@AAAAABCBCCDDEE799:::::::;;;;;;;;;;;;<<<<<<<<===========>>>>>>>>>>>>>>?????????????@@?@@@@@@@@A@@@@@AAAAAAABBBABBBBCCCCCDDDDDDDEEEGHHHHJHJJJ78;<<D79;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<>=================================================================<=====>>>>>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????>?????????>>??????????????????????>?????>????>????????@@@@@@@@@@@@@@@@@@@@@@@@@@@??@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@?@@@@?@@@@@@@@@@@@A@AA@AAAAAAAAAAAAAAAAAAAAAAA@AAAAA@AAAAAAAAAAA@AAAA@AAAAAA@AAAAAAABBBBBBBBBBBBBBBBBABBABBBABBBBBBBBABBBB@BBBBBBBBBAABBBABCCCCCBCCBCBCBCBCCCCCCCCCCCCCCCCCBCCCCCCCCCCCCCCCCCCDEBDDDDDDDEDDDDDDCCCDDDCDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEDEDECEEEEEEEDECEEDDEEEEFFFFFFFEEFFFFFFFFEFGFGGGGFGEGGGGGGGGGFHHHHHIHIIIIIJIIJJJJKKKKLLLLML5667777788888888888999999999999999999999999:::::::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================>=>>>>>>>>>>>>>>>>>>????????????????@@@@@@@@@@@AAAAAAAAAAABBBBBBCDDFF87:;<?CE4899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??>>?>????@@@@@@@@@@@A@@AAAAAAAAAA@AABBBBBBBBBCCCCCCDDDEEEDEF345666667777777788999999999::::;;;;;;;;;;<<<<<====>@83555555566666666666667676677777778877778777878989889888889999:9999:9999:99999::::::;:::::;::::;:<;;;;<;;;<;;;<<;;;;;<<<<<<;<<=>==<===>>?>?>>>@>@@@@@@@ABC8@A8:::::;;<<<<<<<<===>===>>>?@@ABABBBBBBBBCBCEHHL8;;;<;<<<<<<===========>>>????>????@@@@@@@@@@@@@A@AAAAAAAABBBBCBCBCCCCDDDDECDDEEEEEEFFFEEGHHHHGHHIJKKKKMW88<<==>>>?@@B8<?C98>?@EG9;<<<<<<<======<=>>>>>>>>>>>>>????????????@@@@?@@AAAAAAAABBBBBBBBBBABBBBCCBCCCCCCDDEECEFFFEFGHHGIM9<>>???@AAABBBBBCCCBCCCEFGH479<==>9<?@AC9==>>@BACCDDDF9;;;<<<<===========>>>>>>>?????????@@???????@@@@@?@@@@@@@@@@@BBAAAAAAAAAAABBBBBBBBBBBCCCCCCCBCDDDDDEEEEEFFFGFGGHIIKJ6889999:::::::::;;;;<<<<<<<=======>??????@@@@BBCDEG9<<==>>>>>??@@AABBBCBCBCCDDDDEEEEEEFJK47999<==>>?@@9EK399;:::;;<<<<<=<==<=<=====>=?======>>>>>>>?>??>?>>@?????????@@@?@@@@@@@A@@@@AAAABAAAAA@AAAABBBBABABBABCCBCBCDDDDDDDDDDFFEDEDEEGHIIKKN35566777777788888899999999::::::;;;;<<<<<=====>>??I9;A9=>>>@@@AAABBCBDEGK:<<=======>>>>=>>>>>>>>>>>>>???????>?????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCBCCCCCCCCCBCCCDDCDDDDCDDDDCDEEEEEEEDDEEEEDEFEDFGFFFFFFFFFGGGGGGGHHHJJJJKJKKLKMN356667777888888888888999999999::::::;;;;;;;<<<<<====>>>?ACDD:;<<<<<===>>?>>>?????@@?AABBBBCCCCBCCDDDEFEEFGGI:;>?BFG:<==>>>>>>>>??@???????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDDDDEEEFFFFFGGGHHIK:>?@BDEIHK:KM:@ABBCDEEF:<====>>?>>?@@AAAAABCCDCDEDGGG;====>>>>??>????????????????????@@@@@@@@@@@@A@@@@@@@@@@@@@?@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBABBBBBBBBABBBBBCCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDDBDDDDDDDDDDDDDDDDCDDDDDDDDDDCDDEEEEDEEEEEDEEEEEEEEEDEEFFFFEFFFFFFFFDEFEFFFFFFGFFGGGHFGGGGGGGGGGFGHHHHHHHHHHIHGHIIHHHIJJIJIKKLNQ8:;<<<<<=============>>>>>>>>>>>>>>>?????????????@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCCCCCCCCCDDDDEEEEF;<=====9====>>>>>>???????????????????@????@@@@@?@@@@@@@A@@@@@@@@@@@@@@@@AAAA@AAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBB@BBBBBBBBBBCBBBBCACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDCDDDDDDDDDDCDDDDEEEEEEEEEEEEEEEDEEEDDEEEEEEEEEEEEEEEFFFFEFFFFFFFFEFFFGGGGGGGEFGHFGGGGGGGGFGGGHHGGHHHHHHHHHHHHHHIHIIHIIHJJKKKLLLLMNN57788899999:::::::::::::;;;;;;;;;<<<<<<<<<============>>>>>>>>????????@@@@AAAABBBBBBFF;?@CDDEHH@;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILNQ;7>????@@@AABBCCDEM;?@;>>?ACDG<;??@@@AAH<?AF<;?@@@@@?AAAAABBBCCDDDDDDDEEEEEFFGGGIJKL<@AC=8ABBBCCEGGHIJ<=D=>>>?==BBCFEEEFIHI=8AAABBBBBBBBCCDDEFFFFGGGGL>@@AABCFGGHHIKT>ABCEG6??@ABCCCDDDEDDDDDADEEEEEEFFFGGGGGHHHHHHIHIILLS8:;<====>>??AA@BCCDEFFFPQ`5;;@FL7AEFIJJ?@:A9<@EK=45B@2444568CA?=;E=B<:A8877;A<9;<E79<?<79<=@HFKD<EQ>?BFGIKMA@::=@?8>F=??ACC<BB=<>".charCodeAt(e - 13312) - 48;
  return a > 0 ? a : null;
}
function ri(t) {
  let e = t.replace(/\[[^\]|]*\|[^\]]*\]/g, a => a.slice(1, a.indexOf("|")));
  for (let a of e) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) return {
    char: a,
    strokes: l8(a)
  };
  return {
    char: "",
    strokes: null
  };
}
var my = [{
    id: "guzheng",
    label: "古箏清音",
    desc: "《江樓晚照》· 程式合成古箏，五聲音階"
  }, {
    id: "bowl",
    label: "頌缽靜心",
    desc: "程式合成頌缽泛音，慢敲靜心"
  }],
  py = 1.12,
  hy = "shiciku-music-volume",
  gy = "shiciku-music-track",
  Ro = 45,
  df = 47,
  oi = 50,
  by = 54,
  Ts = 57,
  ff = 59,
  je = 62,
  ja = 64,
  Cn = 66,
  ma = 69,
  Sn = 71,
  En = 74,
  Uo = 76,
  pf = 78,
  s8 = [[[ma, 2], [Sn, 1], [En, 2], [Sn, 1], [ma, 1.5], [Cn, 0.5], [ja, 2], [je, 3], [0, 1]], [[ja, 1], [Cn, 1], [ma, 2], [Sn, 1], [ma, 1], [Cn, 2], [ja, 1], [je, 1], [ff, 3], [0, 1]], [[En, 2], [Uo, 1], [pf, 2], [Uo, 1], [En, 1], [Sn, 2], [ma, 1], [Sn, 1], [En, 3], [0, 1]], [[Sn, 1], [ma, 1], [Cn, 2], [ja, 1], [Cn, 1], [ja, 1], [je, 1], [ff, 2], [Ts, 3], [0, 1]], [[ma, 1], [En, 2], [Uo, 1], [En, 1], [Sn, 1], [ma, 2], [Cn, 1], [ja, 1], [je, 2], [0, 2]], [[ja, 1], [Cn, 1], [ja, 1], [je, 1], [ff, 2], [je, 4], [0, 4]]],
  r8 = [[[0, oi, 0.3], [7, Ro, 0.24]], [[0, df, 0.28], [6, by, 0.22]], [[0, oi, 0.3], [8, Ro, 0.24]], [[0, df, 0.28], [7, Ro, 0.22]], [[0, oi, 0.28], [6, df, 0.22]], [[0, Ro, 0.24], [6, oi, 0.32]]],
  o8 = new Set([2, 4]),
  mf = [je, ja, Cn, ma, Sn, En, Uo, pf],
  c8 = new Set([`0-${ma}`, `0-${En}`, `2-${pf}`, `5-${je}`]);
function u8() {
  let t = [],
    e = 0;
  return s8.forEach((a, n) => {
    if (o8.has(n)) mf.forEach((l, s) => {
      t.push({
        beat: e - 1 + s / mf.length * 0.92,
        midi: l,
        velocity: 0.1 + s / mf.length * 0.16,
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
          slide: c8.has(`${n}-${l}`) && s >= 2
        });
      }
      i += s;
    });
    for (let [l, s, r] of r8[n] ?? []) t.push({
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
    events: d8,
    loopBeats: f8
  } = u8(),
  m8 = 72,
  p8 = [{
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
    midi: Ts,
    velocity: 0.55,
    kind: "strike"
  }, {
    timeSec: 20,
    midi: je,
    velocity: 0.4,
    kind: "strike"
  }, {
    timeSec: 28,
    midi: Ts,
    velocity: 0.48,
    kind: "strike"
  }, {
    timeSec: 37,
    midi: oi,
    velocity: 0.85,
    kind: "strike"
  }, {
    timeSec: 41,
    midi: Ts,
    velocity: 0.45,
    kind: "rub",
    durationSec: 12
  }, {
    timeSec: 48,
    midi: by,
    velocity: 0.42,
    kind: "strike"
  }, {
    timeSec: 56,
    midi: Ts,
    velocity: 0.52,
    kind: "strike"
  }, {
    timeSec: 64,
    midi: je,
    velocity: 0.36,
    kind: "strike"
  }];
function hf(t) {
  return 440 * Math.pow(2, (t - 69) / 12);
}
function h8(t, e, a) {
  let n = e.get(a);
  if (n) return n;
  let i = hf(a),
    l = t.sampleRate,
    s = a < 55 ? 5 : 3.4,
    r = s + 0.6,
    c = Math.floor(l * r),
    d = t.createBuffer(1, c, l),
    f = d.getChannelData(0),
    p = Math.max(2, Math.round(l / i)),
    m = a * 2654435761 >>> 0,
    g = () => (m = m * 1664525 + 1013904223 >>> 0, m / 4294967296),
    x = 0;
  for (let u = 0; u < p; u++) x = x * 0.55 + (g() * 2 - 1) * 0.45, f[u] = x;
  let A = Math.min(0.999, Math.exp(-6.91 / (i * s)));
  for (let u = p; u < c; u++) {
    let h = f[u - p] ?? 0,
      y = f[u - p - 1] ?? h;
    f[u] = A * 0.5 * (h + y);
  }
  let b = 0;
  for (let u = 0; u < c; u++) b = Math.max(b, Math.abs(f[u] ?? 0));
  if (b > 0) {
    let u = 0.9 / b;
    for (let h = 0; h < c; h++) f[h] = (f[h] ?? 0) * u;
  }
  return e.set(a, d), d;
}
function g8(t) {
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
function v8(t, e, a, n) {
  let {
      ctx: i
    } = t,
    l = i.createBufferSource();
  if (l.buffer = h8(i, t.cache, a.midi), a.slide) l.playbackRate.setValueAtTime(0.94, n), l.playbackRate.exponentialRampToValueAtTime(1, n + 0.22);else if (a.kind === "melody" && a.beats >= 2) {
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
var y8 = [{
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
  b8 = [{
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
function A8(t) {
  if (t.noiseBuffer) return t.noiseBuffer;
  let {
      ctx: e
    } = t,
    a = e.createBuffer(1, Math.floor(e.sampleRate * 0.25), e.sampleRate),
    n = a.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  return t.noiseBuffer = a, a;
}
function x8(t, e, a, n, i) {
  let {
      ctx: l
    } = t,
    s = hf(a),
    r = a <= oi ? 1.25 : a >= je ? 0.75 : 1,
    c = l.createGain();
  c.gain.value = n * 0.55, c.connect(e);
  let d = 0;
  for (let g of y8) {
    let x = g.decaySec * r;
    d = Math.max(d, x);
    let A = g.ratio === 1 ? 0.025 : 0.006;
    for (let b of [-1, 1]) {
      let u = l.createOscillator();
      u.type = "sine", u.frequency.value = s * g.ratio + b * g.splitHz / 2;
      let h = l.createGain(),
        y = g.gain / 2;
      h.gain.setValueAtTime(0, i), h.gain.linearRampToValueAtTime(y, i + A), h.gain.exponentialRampToValueAtTime(0.0001, i + x), u.connect(h).connect(c), u.onended = () => {
        u.disconnect(), h.disconnect();
      }, u.start(i), u.stop(i + x + 0.1);
    }
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (i - l.currentTime + d + 0.5) * 1000));
  let f = l.createBufferSource();
  f.buffer = A8(t);
  let p = l.createBiquadFilter();
  p.type = "bandpass", p.frequency.value = Math.min(s * 3, 1800), p.Q.value = 0.8;
  let m = l.createGain();
  m.gain.setValueAtTime(0, i), m.gain.linearRampToValueAtTime(n * 0.08, i + 0.004), m.gain.exponentialRampToValueAtTime(0.0001, i + 0.09), f.connect(p).connect(m).connect(e), f.onended = () => {
    f.disconnect(), p.disconnect(), m.disconnect();
  }, f.start(i), f.stop(i + 0.15);
}
function w8(t, e, a, n, i, l) {
  let {
      ctx: s
    } = t,
    r = hf(a),
    c = s.createGain();
  c.gain.value = n * 0.16, c.connect(e);
  for (let d of b8) for (let f of [-1, 1]) {
    let p = s.createOscillator();
    p.type = "sine", p.frequency.value = r * d.ratio + f * d.splitHz / 2;
    let m = s.createGain(),
      g = d.gain / 2;
    m.gain.setValueAtTime(0, l), m.gain.setTargetAtTime(g, l, i * 0.16), m.gain.setTargetAtTime(0, l + i * 0.55, i * 0.14), p.connect(m).connect(c), p.onended = () => {
      p.disconnect(), m.disconnect();
    }, p.start(l), p.stop(l + i + 2);
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (l - s.currentTime + i + 2.5) * 1000));
}
var Ay = {
  guzheng: {
    loopSec: f8 * py,
    wet: 0.42,
    events: d8.map(t => ({
      timeSec: t.beat * py,
      play: (e, a, n) => v8(e, a, t, n)
    }))
  },
  bowl: {
    loopSec: m8,
    wet: 0.22,
    events: [...p8].sort((t, e) => t.timeSec - e.timeSec).map(t => ({
      timeSec: t.timeSec,
      play: (e, a, n) => t.kind === "strike" ? x8(e, a, t.midi, t.velocity, n) : w8(e, a, t.midi, t.velocity, t.durationSec ?? 12, n)
    }))
  }
};
function vy(t) {
  let e = t.session;
  if (!e) return;
  let a = Ay[t.track],
    n = t.ctx.currentTime + 1.6;
  for (;;) {
    let i = a.events[t.nextIndex];
    if (!i) break;
    let l = t.loopStart + i.timeSec;
    if (l > n) break;
    if (i.play(t, e.gain, Math.max(l, t.ctx.currentTime)), t.nextIndex += 1, t.nextIndex >= a.events.length) t.nextIndex = 0, t.loopStart += a.loopSec;
  }
}
function yy(t, e, a) {
  let n = t.ctx.currentTime;
  e.gain.gain.cancelScheduledValues(n), e.gain.gain.setValueAtTime(e.gain.gain.value, n), e.gain.gain.linearRampToValueAtTime(0, n + a), window.setTimeout(() => {
    e.gain.disconnect(), e.wet.disconnect();
  }, a * 1000 + 300);
}
function xy() {
  let [t, e] = O(!1),
    [a, n] = O(() => localStorage.getItem(gy) === "bowl" ? "bowl" : "guzheng"),
    [i, l] = O(() => {
      let u = Number(localStorage.getItem(hy));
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
    p = my.find(u => u.id === a) ?? {
      id: "guzheng",
      label: "古箏清音",
      desc: "《江樓晚照》· 程式合成古箏，五聲音階"
    },
    m = () => {
      let u = s.current;
      if (u) return u;
      let h = new AudioContext(),
        y = h.createDynamicsCompressor();
      y.threshold.value = -18, y.ratio.value = 4, y.connect(h.destination);
      let w = h.createGain();
      w.gain.value = 0, w.connect(y);
      let C = h.createConvolver();
      C.buffer = g8(h);
      let S = h.createGain();
      S.gain.value = 0.55, C.connect(S).connect(w);
      let E = h.createGain();
      E.gain.value = 1, E.connect(C);
      let N = {
        ctx: h,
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
    g = (u, h, y) => {
      let w = u.ctx.currentTime;
      if (u.session) yy(u, u.session, 1.1);
      let C = u.ctx.createGain();
      C.gain.setValueAtTime(0, w), C.gain.linearRampToValueAtTime(1, w + y);
      let S = u.ctx.createGain();
      if (S.gain.value = Ay[h].wet, C.connect(u.master), C.connect(S).connect(u.reverbSend), u.session = {
        gain: C,
        wet: S
      }, u.track = h, u.nextIndex = 0, u.loopStart = w + 0.12, vy(u), u.timer !== null) window.clearInterval(u.timer);
      u.timer = window.setInterval(() => vy(u), 300);
    },
    x = async () => {
      let u = m();
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer), u.suspendTimer = null;
      await u.ctx.resume();
      let h = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(h), u.master.gain.setValueAtTime(u.master.gain.value, h), u.master.gain.linearRampToValueAtTime(f(r.current), h + 0.6), g(u, c.current, 0.8), e(!0);
    },
    A = () => {
      let u = s.current;
      if (e(!1), !u) return;
      if (u.timer !== null) window.clearInterval(u.timer), u.timer = null;
      if (u.session) yy(u, u.session, 0.45), u.session = null;
      let h = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(h), u.master.gain.setValueAtTime(u.master.gain.value, h), u.master.gain.linearRampToValueAtTime(0, h + 0.45), u.suspendTimer = window.setTimeout(() => {
        u.ctx.suspend(), u.suspendTimer = null;
      }, 600);
    },
    b = u => {
      if (u === c.current) return;
      n(u), localStorage.setItem(gy, u);
      let h = s.current;
      if (h && d.current) g(h, u, 1.2);
    };
  return tt(() => {
    localStorage.setItem(hy, String(i));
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
      onClick: () => t ? A() : void x(),
      "aria-pressed": t,
      "aria-label": t ? `停止背景音樂（${p.label}）` : `播放背景音樂（${p.label}）`,
      title: p.desc,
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
      children: my.map(u => {
        let h = u.id === a;
        return o("button", {
          type: "button",
          onClick: () => b(u.id),
          "aria-pressed": h,
          "aria-label": `切換到${u.label}`,
          title: u.desc,
          className: `rounded-full px-2.5 py-1 font-poem text-sm whitespace-nowrap transition-colors ${h ? "bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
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
function gf(t, e) {
  return `${vt(t).trim()}-${e.trim()}`;
}
function cl(t, e) {
  return `?poem=${encodeURIComponent(gf(t, e))}`;
}
function wy(t) {
  let e = t.trim(),
    a = e.lastIndexOf("-");
  if (a <= 0 || a === e.length - 1) return null;
  return {
    title: e.slice(0, a).trim(),
    poet: e.slice(a + 1).trim()
  };
}
var Fo = "./assets/ink-landscape-47mdgwhd.webp";
var Ho = typeof window < "u" ? window.__POETRY_STATIC__ ?? null : null,
  yt = Ho !== null,
  yf = Ho ? Ho.heroVersion ? `hero.webp?v=${Ho.heroVersion}` : null : Fo,
  bf = "https://docs.google.com/forms/d/e/1FAIpQLSd7xFCr7hC7LLSln9PnaQ5JlpZe7y6Owh1NqUmS0_ijXbB9Kg/viewform?usp=publish-editor",
  vf = null;
function Af(t) {
  if (!yt) return;
  let e = window.location.pathname + window.location.search + window.location.hash;
  if (vf === e) return;
  let a = vf === null;
  if (vf = e, a) return;
  if (typeof window.gtag === "function") window.gtag("event", "page_view", {
    page_path: e,
    page_title: t
  });else if (window.dataLayer) window.dataLayer.push({
    event: "virtualPageview",
    pagePath: e,
    pageTitle: t
  });
}
var S8 = "詩詞酷收錄先秦至現代的古詩今詩：依詩名、詩人、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩原文與白話譯文並排對照，生僻字附注音，並附詩人背景說明。";
function xf(t) {
  if (!yt) return;
  document.title = t.title;
  let e = t.description ?? S8,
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
var Ms = null;
function Cy(t) {
  return new Promise((e, a) => {
    let n = document.createElement("script");
    __tunnel.setUrlProp(n, "src", t), n.onload = () => e(), n.onerror = () => a(Error(t)), document.head.appendChild(n);
  });
}
function Bn() {
  if (!Ms) Ms = (async () => {
    if (!window.__POETRY_MANIFEST__) try {
      await Cy("data-manifest.js");
    } catch {}
    let t = window.__POETRY_MANIFEST__;
    if (!t || !Array.isArray(t.files)) throw Error("找不到資料清單（data-manifest.js），請確認所有檔案都已上傳到網站根目錄，再重新整理。");
    let e = [];
    if (await Promise.all(t.files.map(async l => {
      try {
        await Cy(`${l.name}?v=${l.v}`);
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
    a.sort((l, s) => l.updatedAt < s.updatedAt ? 1 : l.updatedAt > s.updatedAt ? -1 : s.id - l.id);
    let i = new Map();
    for (let l of a) i.set(l.poet, (i.get(l.poet) ?? 0) + 1);
    return {
      poems: a,
      poemById: new Map(a.map(l => [l.id, l])),
      poets: n,
      counts: i
    };
  })(), Ms.catch(() => {
    Ms = null;
  });
  return Ms;
}
function ul(t) {
  let e = vt(t.original).split(`
`).map(a => a.trim()).find(a => a.length > 0);
  return {
    id: t.id,
    title: vt(t.title),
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
function wf(t, e) {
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
          let r = [s.title, s.poet, s.genre, s.dynasty, s.original, s.translation, s.note, e.poets.get(s.poet)?.note ?? ""].join(`
`);
          if (!a.split(/\s+/).filter(Boolean).every(d => fy(r, d))) return !1;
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
      n = [...new Set([...e.counts.keys(), ...e.poets.keys()])].map(i => wf(e, i));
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
      poet: wf(e, t.name),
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
      n = [...new Set(t.poetNames ?? [])].filter(i => e.poets.has(i) || (e.counts.get(i) ?? 0) > 0).map(i => wf(e, i));
    return {
      poems: a,
      poets: n,
      isAdmin: !1
    };
  },
  async findPoemBySlug(t) {
    let e = wy(t);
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
        r = s.poems.find(f => vt(f.title).trim() === e.title && f.poet.trim() === e.poet);
      if (r) return {
        id: r.id,
        title: vt(r.title),
        poet: r.poet
      };
      let c = s.poems.filter(f => vt(f.title).trim() === e.title),
        d = c.length === 1 ? c[0] : void 0;
      return d ? {
        id: d.id,
        title: vt(d.title),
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
        limit: 500,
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
var Ey = {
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
  By = Object.keys(Ey);
function E8() {
  return `<script>window.__tunnel=window.__tunnel||{${Object.entries(Ey).map(([e, a]) => `${e}:${a}`).join(",")}};
window.__POETRY_LOAD_ERROR__="";
window.addEventListener("error",function(e){if(e&&e.message)window.__POETRY_LOAD_ERROR__=String(e.message);});
setTimeout(function(){var el=document.getElementById("poetry-loading");if(el){el.textContent="網站程式載入失敗，請重新整理頁面；若仍失敗，請把這個訊息告訴站長"+(window.__POETRY_LOAD_ERROR__?"（"+window.__POETRY_LOAD_ERROR__+"）":"")+"。";}},12000);
<\/script>`;
}
function zs(t) {
  let e = typeof t === "string" ? new TextEncoder().encode(t) : t,
    a = 2166136261;
  for (let n of e) a ^= n, a = Math.imul(a, 16777619);
  return (a >>> 0).toString(16).padStart(8, "0");
}
var Cf = 200,
  B8 = {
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
function _8(t) {
  return _n(t).replace(/'/g, "&apos;");
}
function D8(t) {
  return vt(t).split(`
`).map(e => e.trim()).find(e => e.length > 0) ?? "";
}
var N8 = [["關雎", "佚名"], ["蒹葭", "佚名"], ["木蘭詩", "佚名（北朝民歌）"], ["敕勒歌", "佚名（北朝民歌）"], ["春曉", "孟浩然"], ["登鸛雀樓", "王之渙"], ["靜夜思", "李白"], ["望廬山瀑布", "李白"], ["早發白帝城", "李白"], ["送元二使安西", "王維"], ["九月九日憶山東兄弟", "王維"], ["楓橋夜泊", "張繼"], ["江雪", "柳宗元"], ["春望", "杜甫"], ["登高", "杜甫"], ["題西林壁", "蘇軾"], ["飲湖上初晴後雨", "蘇軾"], ["示兒", "陸游"], ["石灰吟", "于謙"], ["竹石", "鄭燮"], ["己亥雜詩", "龔自珍"], ["你是人間的四月天", "林徽因"], ["再別康橋", "徐志摩"]];
function k8(t, e = 30) {
  let a = [],
    n = new Set();
  for (let [r, c] of N8) {
    let d = t.poems.find(f => vt(f.title).trim() === r && f.poet === c) ?? t.poems.find(f => vt(f.title).trim() === r);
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
function O8(t) {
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
function Sy(t, e) {
  let a = JSON.stringify(e).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `/* 詩詞酷資料檔：${t} */
window.__POETRY_CHUNKS__=window.__POETRY_CHUNKS__||[];window.__POETRY_CHUNKS__.push(${a});
`;
}
function _y(t, e) {
  let a = [],
    n = (d, f, p, m) => a.push({
      name: d,
      content: f,
      label: p,
      hash: zs(f),
      group: m
    });
  n("index.html", z8(t, e), "網站入口（預寫介紹與代表詩詞，載入程式與資料）", "program"), n("sitemap.xml", T8(t), `網站地圖（首頁＋${t.poems.length} 首詩的專屬連結，供 Google 收錄）`, "seo"), n("robots.txt", `User-agent: *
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
  n("data-poets.js", Sy(`詩人資料（${l.length} 位）`, {
    poets: l
  }), `詩人資料（${l.length} 位）`, "poets");
  let s = new Map();
  for (let d of t.poems) {
    let f = d.dynasty || "未分類",
      p = s.get(f) ?? [];
    p.push(d), s.set(f, p);
  }
  let r = [...s.keys()].sort((d, f) => fl(d) - fl(f));
  for (let d of r) {
    let f = [...(s.get(d) ?? [])].sort((g, x) => g.id - x.id),
      p = B8[d] ?? "other",
      m = Math.ceil(f.length / Cf);
    for (let g = 0; g < m; g++) {
      let x = f.slice(g * Cf, (g + 1) * Cf),
        A = m > 1 ? `${d}詩詞 第 ${g + 1}/${m} 檔（${x.length} 首）` : `${d}詩詞（${x.length} 首）`;
      n(`data-${p}-${g + 1}.js`, Sy(A, {
        dynasty: d,
        part: g + 1,
        poems: x
      }), A, d);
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
function T8(t) {
  let e = l => {
      let s = new Date(l);
      return Number.isNaN(s.getTime()) ? "" : s.toISOString().slice(0, 10);
    },
    a = t.poems.reduce((l, s) => s.updatedAt > l ? s.updatedAt : l, ""),
    n = new Set(),
    i = [];
  for (let l of [...t.poems].sort((s, r) => s.id - r.id)) {
    let s = gf(l.title, l.poet);
    if (n.has(s)) continue;
    n.add(s);
    let r = e(l.updatedAt);
    i.push(`  <url><loc>${_8(`${dl}/${cl(l.title, l.poet)}`)}</loc>${r ? `<lastmod>${r}</lastmod>` : ""}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${dl}/</loc>${a ? `<lastmod>${e(a)}</lastmod>` : ""}</url>
${i.join(`
`)}
</urlset>
`;
}
function M8(t) {
  let e = t.poems.length,
    a = t.poets.filter(r => r.poemCount > 0).length,
    i = O8(t).map(r => `${r.dynasty} ${r.count} 首`).join("、"),
    s = k8(t).map(r => {
      let c = vt(r.title).trim(),
        d = [r.dynasty, r.poet, r.genre].filter(Boolean).join(" · "),
        f = D8(r.original);
      return `      <li style="margin:0 0 0.9rem"><a href="${_n(cl(r.title, r.poet))}" style="color:#22302a;text-decoration:none"><strong style="font-size:1.05rem">${_n(c)}</strong></a> <span style="color:#6d7a6e;font-size:0.9rem">${_n(d)}</span>${f ? `<br><span style="color:#4c5a4e">${_n(f)}</span>` : ""}</li>`;
    }).join(`
`);
  return `<main style="max-width:56rem;margin:0 auto;padding:2rem 1rem 3rem;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;color:#22302a;line-height:1.9">
    <h1 style="font-size:2rem;margin:0 0 0.25rem">詩詞酷 <span style="color:#b23a26">Poetry Cool</span></h1>
    <p style="margin:0 0 1rem;color:#6d7a6e">古詩今詩，一查便知</p>
    <p>詩詞酷是一個古詩今詩搜尋網站，收錄先秦至現代共 ${e} 首詩、${a} 位詩人的作品（${_n(i)}）。可以依詩名、詩人、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。每首詩都把原文與白話譯文並排對照，逐行對齊方便對照理解；生僻字附上注音，並附詩人背景說明，讀詩的同時也認識詩人。看到喜歡的詩或詩人，點愛心就能加入「我的最愛」，不用註冊帳號。</p>
    <p>本站收錄以年代久遠的古典詩作為主，原文屬於公共領域；詩人背景與詩詞備註為本站整理撰寫。白話譯文標示來源：「自行維護」是站長自行撰寫或修訂，「AI 產生」由人工智慧產生、僅供理解詩意參考，正式引用請以原文為準。每首詩都有自己的專屬連結，可以直接分享給朋友。</p>
    <h2 style="font-size:1.35rem;margin:1.75rem 0 0.75rem">代表詩詞</h2>
    <ul style="list-style:none;margin:0;padding:0">
${s}
    </ul>
    <p style="margin-top:1.5rem;color:#6d7a6e;font-size:0.95rem">完整收錄共 ${e} 首，載入完成後可用搜尋、詩人列表、筆畫檢索與種類瀏覽找其他作品。</p>
  </main>`;
}
function z8(t, e) {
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
    p = `詩詞酷收錄先秦至現代共 ${t.poems.length} 首詩、${f} 位詩人：依詩名、詩人、種類搜尋，依朝代、筆畫檢索、種類瀏覽；每首詩原文與白話譯文並排對照，生僻字附注音，並附詩人背景說明。`,
    m = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "詩詞酷 Poetry Cool",
      url: `${dl}/`,
      description: p,
      inLanguage: "zh-Hant"
    }).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
${c}
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>詩詞酷 Poetry Cool｜古詩今詩搜尋，原文與白話譯文對照</title>
<meta name="description" content="${_n(p)}">
<link rel="canonical" href="${dl}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="詩詞酷 Poetry Cool">
<meta property="og:title" content="詩詞酷 Poetry Cool｜古詩今詩搜尋，原文與白話譯文對照">
<meta property="og:description" content="${_n(p)}">
<meta property="og:url" content="${dl}/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${m}<\/script>
<link rel="icon" href="data:,">
${i}
${r}
<link rel="stylesheet" href="app.css?v=${e.appCssVersion}">
<script>window.__POETRY_STATIC__=${d};<\/script>
${E8()}
<script src="data-manifest.js"><\/script>
<script type="module" src="app.js?v=${e.appJsVersion}"><\/script>
</head>
<body>
${l}
<div data-generated-space-root=""><p id="poetry-loading" style="padding:1rem;text-align:center;font-family:system-ui,-apple-system,'PingFang TC','Microsoft JhengHei',sans-serif;color:#6d7a6e">載入詩詞資料中…</p>${M8(t)}</div>
<noscript><p style="padding:1rem;text-align:center">搜尋與完整閱讀功能需要啟用 JavaScript；上方代表詩詞連結仍可開啟閱讀。</p></noscript>
</body>
</html>
`;
}
var G8 = (() => {
  let t = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let a = e;
    for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ a >>> 1 : a >>> 1;
    t[e] = a >>> 0;
  }
  return t;
})();
function R8(t) {
  let e = 4294967295;
  for (let a of t) e = (G8[(e ^ a) & 255] ?? 0) ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}
function Sf(t) {
  let e = new TextEncoder(),
    a = new Date(),
    n = a.getHours() << 11 | a.getMinutes() << 5 | a.getSeconds() >> 1,
    i = Math.max(0, a.getFullYear() - 1980) << 9 | a.getMonth() + 1 << 5 | a.getDate(),
    l = [],
    s = [],
    r = 0;
  for (let f of t) {
    let p = e.encode(f.name),
      m = R8(f.bytes),
      g = new DataView(new ArrayBuffer(30));
    g.setUint32(0, 67324752, !0), g.setUint16(4, 20, !0), g.setUint16(8, 0, !0), g.setUint16(10, n, !0), g.setUint16(12, i, !0), g.setUint32(14, m, !0), g.setUint32(18, f.bytes.length, !0), g.setUint32(22, f.bytes.length, !0), g.setUint16(26, p.length, !0), l.push(new Uint8Array(g.buffer), p, f.bytes);
    let x = new DataView(new ArrayBuffer(46));
    x.setUint32(0, 33639248, !0), x.setUint16(4, 20, !0), x.setUint16(6, 20, !0), x.setUint16(12, n, !0), x.setUint16(14, i, !0), x.setUint32(16, m, !0), x.setUint32(20, f.bytes.length, !0), x.setUint32(24, f.bytes.length, !0), x.setUint16(28, p.length, !0), x.setUint32(42, r, !0), s.push(new Uint8Array(x.buffer), p), r += 30 + p.length + f.bytes.length;
  }
  let c = s.reduce((f, p) => f + p.length, 0),
    d = new DataView(new ArrayBuffer(22));
  return d.setUint32(0, 101010256, !0), d.setUint16(8, t.length, !0), d.setUint16(10, t.length, !0), d.setUint32(12, c, !0), d.setUint32(16, r, !0), new Blob([...l, ...s, new Uint8Array(d.buffer)], {
    type: "application/zip"
  });
}
function Dy(t, e, a = [], n = "") {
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
var U8 = "rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] disabled:opacity-50",
  Ef = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] disabled:opacity-50",
  Ny = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]",
  Gs = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
  Lo = "shiciku-ga-id",
  qo = "shiciku-adsense-id",
  ky = "ca-pub-2156614958178464";
function Oy(t, e, a) {
  let n = new Blob([e], {
      type: a
    }),
    i = URL.createObjectURL(n),
    l = document.createElement("a");
  return __tunnel.setUrlProp(l, "href", i), l.download = t, document.body.appendChild(l), l.click(), l.remove(), i;
}
async function F8(t, e, a) {
  let n;
  try {
    return await Promise.race([t, new Promise((i, l) => {
      n = setTimeout(() => l(Error(a)), e);
    })]);
  } finally {
    if (n) clearTimeout(n);
  }
}
async function H8() {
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
async function L8() {
  async function t(r, c = 20000) {
    let d = new AbortController(),
      f = setTimeout(() => d.abort(), c);
    try {
      let p = await __tunnel.fetch(r, {
        signal: d.signal
      });
      if (!p.ok) throw Error(`HTTP ${p.status}`);
      return await p.text();
    } finally {
      clearTimeout(f);
    }
  }
  function e(r, c) {
    let d = [["bundle:port", "attached"].join("-"), ["Tunnel", "WebSocket"].join("")],
      f = new Set();
    for (let m of r.matchAll(/__tunnel\.([A-Za-z_$][\w$]*)/g)) if (m[1]) f.add(m[1]);
    let p = [...f].every(m => By.includes(m));
    return r.length > 1e4 && c.length > 1000 && r.includes("__POETRY_STATIC__") && d.every(m => !r.includes(m)) && p && (c.includes(".font-poem") || c.includes("--bg"));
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
    let c = (d, f, p) => Array.from(r.querySelectorAll(d)).map(m => m.getAttribute(f) ?? "").find(m => m.includes("assets/") && m.split("?")[0]?.endsWith(p));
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
        styleUrl: p
      } = n(d);
    if (f && p) {
      let m = await a(f, p);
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
async function q8(t, e) {
  async function n(g) {
    let x = null;
    for (let A = 1; A <= 3; A++) try {
      return await F8(q.exportStaticData({
        adminToken: t,
        offset: g,
        limit: 50
      }), 25000, "讀取詩詞資料逾時");
    } catch (b) {
      if (x = b instanceof Error ? b : Error(String(b)), x.message.includes("登入")) throw x;
      if (A < 3) await new Promise(u => setTimeout(u, 800 * A));
    }
    throw Error(`讀取詩詞資料失敗（已自動重試 3 次${x ? `：${x.message}` : ""}），請檢查網路後再按一次。`);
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
      let x = await n(g);
      s.push(x), r += x.poems.length, e(Math.min(r, l), l);
    }
  }
  await Promise.all(Array.from({
    length: Math.min(4, c.length)
  }, () => f())), s.sort((g, x) => g.offset - x.offset);
  let p = [],
    m = new Set();
  for (let g of s) for (let x of g.poems) if (!m.has(x.id)) m.add(x.id), p.push(x);
  return {
    exportedAt: i.exportedAt,
    totalPoems: p.length,
    offset: 0,
    poems: p,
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
function Ty({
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
function j8({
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
    p = m => m === "male" ? "男詩人" : m === "female" ? "女詩人" : "性別不詳";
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
      className: Gs,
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
        children: ["性別分布：", l.map(m => `${p(m.gender)} ${m.poets} 位（${m.poems} 首）`).join("・")]
      })]
    }), v("div", {
      className: "grid gap-4 lg:grid-cols-2",
      children: [v("section", {
        className: Gs,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各朝代"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依朝代先後排列；還沒收錄的朝代顯示 0，方便規劃補齊。"
        }), o("div", {
          className: "mt-2",
          children: n.map(m => o(Ty, {
            label: m.dynasty || "未分類",
            value: m.poems,
            max: c,
            detail: `${m.poets} 位詩人・${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.dynasty || "unclassified"))
        })]
      }), v("section", {
        className: Gs,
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
          }) : i.map(m => o(Ty, {
            label: m.genre,
            value: m.poems,
            max: d,
            detail: `${m.poems} 首${m.draft ? `（草稿 ${m.draft}）` : ""}`
          }, m.genre))
        })]
      })]
    }), v("section", {
      className: Gs,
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
var My = "shiciku-export-hashes-v1";
function zy({
  adminToken: t
}) {
  let [e, a] = O(() => localStorage.getItem(Lo) ?? ""),
    [n, i] = O(""),
    l = kt(!1),
    s = kt(null),
    [r, c] = O(() => localStorage.getItem(qo) ?? ky),
    [d, f] = O(""),
    p = kt(!1),
    m = kt(null),
    [g, x] = O(""),
    [A, b] = O(""),
    [u, h] = O(""),
    [y, w] = O(0),
    [C, S] = O(null),
    E = kt([]),
    [N, G] = O(!0),
    [M, F] = O(new Set()),
    j = dt({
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
    ht = R.filter(k => M.has(k.key)).map(k => k.key),
    Pt = ht.length,
    te = R.filter(k => M.has(k.key)).reduce((k, rt) => k + rt.published, 0),
    At = R.length > 0 && ht.length === R.length,
    T = ht.length === 0,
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
  let Dt = dt({
    queryKey: ["site-settings", t],
    queryFn: () => q.getSiteSettings({
      adminToken: t
    })
  });
  tt(() => {
    if (!Dt.data) return;
    if (!l.current) {
      let k = Dt.data.analyticsId;
      if (k) a(k), localStorage.setItem(Lo, k), i("saved");else {
        let rt = ml(localStorage.getItem(Lo) ?? "");
        if (rt) ee(rt);
      }
    }
    if (!p.current) {
      let k = Dt.data.adsenseId;
      if (k) c(k), localStorage.setItem(qo, k), f("saved");else {
        let rt = ci(localStorage.getItem(qo) ?? ky);
        if (rt) ct(rt);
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
    if (l.current = !0, a(k), localStorage.setItem(Lo, k), s.current) clearTimeout(s.current);
    let rt = ml(k);
    if (k.trim() !== "" && !rt) {
      i("");
      return;
    }
    s.current = setTimeout(() => void ee(rt), 800);
  }
  async function ct(k) {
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
    if (p.current = !0, c(k), localStorage.setItem(qo, k), m.current) clearTimeout(m.current);
    let rt = ci(k);
    if (k.trim() !== "" && !rt) {
      f("");
      return;
    }
    m.current = setTimeout(() => void ct(rt), 800);
  }
  let ut = Qt({
      mutationFn: async k => {
        x(""), b(""), w(0);
        let rt = Date.now(),
          Ka = setInterval(() => w(Math.floor((Date.now() - rt) / 1000)), 500);
        try {
          let pe = ml(e);
          if (e.trim() !== "" && !pe) throw Error("訪客統計 ID 格式不正確（應為 G- 開頭的評估 ID，或 GTM- 開頭的容器 ID），請確認後再下載；留空則不嵌入統計。");
          let na = ci(r);
          if (r.trim() !== "" && !na) throw Error("AdSense 發布商 ID 格式不正確（應為 ca-pub- 開頭，或直接貼上 AdSense 的程式碼片段），請確認後再下載；留空則不嵌入廣告程式碼。");
          let Nt = N,
            ha = ht,
            Ye = ha.length > 0;
          if (k !== "json" && !Nt && !Ye) throw Error("尚未勾選任何打包範圍，請至少勾選一項再打包。");
          let Nn = k === "json" || !Nt ? null : H8(),
            di = k === "json" || !Nt ? null : L8();
          h("讀取已發布詩詞資料…");
          let Ve = await q8(t, (U, Ya) => h(`讀取已發布詩詞資料…（已讀 ${U} / 共 ${Ya} 首）`));
          if (k === "json") {
            h("產生資料備份 JSON…");
            let U = JSON.stringify(Ve, null, 2);
            return Oy("poetry-cool-data.json", U, "application/json;charset=utf-8"), {
              kind: k,
              data: Ve,
              validGa: pe,
              summary: ""
            };
          }
          h(Ye ? "依朝代切分資料檔並打包…" : "產生程式檔案並打包…");
          let kn = Nn ? await Nn : null,
            fi = kn ? zs(kn) : null,
            ga = di ? await di : null,
            Ls = ga ? zs(ga.appJs) : "",
            On = ga ? zs(ga.appCss) : "",
            qs = _y(Ve, {
              analyticsId: pe,
              adsenseId: na,
              heroVersion: fi,
              appJsVersion: Ls,
              appCssVersion: On
            }),
            _ = U => U === "program" ? Nt : U === "seo" ? Nt || Ye : U === "poets" || U === "manifest" ? Ye : ha.includes(U),
            et = new TextEncoder(),
            P = [...qs.filter(U => _(U.group)).map(U => ({
              name: U.name,
              label: U.label,
              hash: U.hash,
              bytes: et.encode(U.content)
            })), ...(Nt && ga ? [{
              name: "app.js",
              label: "網站程式（與 Muse 版同一套，含背景音樂）",
              hash: Ls,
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
          if (P.sort((U, Ya) => he(U.name) - he(Ya.name)), k === "readme") return h("產生發布說明…"), Oy("README-發布說明.md", Dy(Ve, pe, P, na), "text/markdown;charset=utf-8"), {
            kind: k,
            data: Ve,
            validGa: pe,
            summary: ""
          };
          let se = {};
          try {
            se = JSON.parse(localStorage.getItem(My) ?? "{}");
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
            Tn = Qa(Sf(P)),
            Vo = Jt.length > 0 && Jt.length < P.length ? Qa(Sf(Jt)) : null,
            Jy = {
              ...St,
              ...Object.fromEntries(P.map(U => [U.name, U.hash]))
            };
          localStorage.setItem(My, JSON.stringify(Jy));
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
          }), h("開始下載…");
          let hl = document.createElement("a");
          __tunnel.setUrlProp(hl, "href", Tn), hl.download = "poetry-cool-site.zip", document.body.appendChild(hl), hl.click(), hl.remove();
          let $y = Math.max(1, Math.round(P.reduce((U, Ya) => U + Ya.bytes.length, 0) / 1024)),
            Mf = R.length > 0 && ha.length === R.length,
            Zo = [];
          if (Nt) Zo.push("程式");
          if (Ye) Zo.push(Mf ? `全部朝代資料（${Ve.poems.length} 首）` : `${ha.join("、")}資料（${Ve.poems.filter(U => ha.includes(U.dynasty || "未分類")).length} 首，詩人資料與資料清單自動附上）`);
          let Py = `已打包 ${P.length} 個檔案（共約 ${$y} KB，範圍：${Zo.join("＋")}）並開始下載 ZIP` + (Nt ? (pe ? `，已嵌入訪客統計（${pe}）` : "，未嵌入訪客統計（填評估 ID 後勾選程式重新打包即可加入）") + (na ? `，已嵌入 AdSense 程式碼片段（${na}）並附 ads.txt` : "，未嵌入 AdSense（填發布商 ID 後勾選程式重新打包即可加入）") : "") + "。解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄，記得按 Commit changes" + (Ye && !Mf ? "；未勾選的朝代維持線上現有檔案、不受影響" : "") + (Nt && na ? "；等一兩分鐘部署完成後，回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。" : "。");
          return {
            kind: k,
            data: Ve,
            validGa: pe,
            summary: Py
          };
        } finally {
          clearInterval(Ka), h("");
        }
      },
      onSuccess: ({
        kind: k,
        summary: rt
      }) => {
        b(""), x(k === "site" ? rt : k === "json" ? "已產生資料備份 JSON 並開始下載（留著備查即可，不必上傳）。" : "已產生發布說明並開始下載。");
      },
      onError: k => {
        x(""), b(`打包失敗：${k.message}`);
      }
    }),
    Qe = e.trim() !== "" && !ml(e),
    ui = r.trim() !== "" && !ci(r);
  return v("section", {
    className: `${Gs} space-y-3`,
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
        className: `${Ny} mt-1 max-w-xs`,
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
        className: `${Ny} mt-1 max-w-xs`,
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
    }), A && o("p", {
      role: "alert",
      className: "text-sm text-[var(--accent)]",
      children: A
    }), g && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: g
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: U8,
        disabled: ut.isPending || z,
        onClick: () => ut.mutate("site"),
        children: ut.isPending ? "打包中…" : "下載打包 ZIP（上傳 GitHub 用）"
      }), o("button", {
        type: "button",
        className: Ef,
        disabled: ut.isPending || z,
        onClick: () => ut.mutate("readme"),
        children: "下載發布說明"
      }), o("button", {
        type: "button",
        className: Ef,
        disabled: ut.isPending,
        onClick: () => ut.mutate("json"),
        children: "下載資料備份 JSON"
      })]
    }), ut.isPending && v("p", {
      role: "status",
      className: "text-sm text-[var(--dim)]",
      children: [u || "打包中…", y >= 3 && `（已等待 ${y} 秒；資料分批讀取，單批卡住會自動重試，請稍候）`]
    }), C && !ut.isPending && v("div", {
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
function Gy({
  adminToken: t,
  onOpenPoem: e
}) {
  let a = dt({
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
        className: `${Ef} ml-auto`,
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
    }) : a.data ? o(j8, {
      data: a.data,
      onOpenPoem: e
    }) : null]
  });
}
var _f = yt ? "poetry-cool-favorites-v1" : "shiciku-favorites-v1",
  Uy = 500,
  Fy = 200,
  Bf = {
    poemIds: [],
    poetNames: []
  };
function Ry() {
  try {
    let t = localStorage.getItem(_f);
    if (!t) return Bf;
    let e = JSON.parse(t);
    if (typeof e !== "object" || e === null) return Bf;
    let a = e,
      n = Array.isArray(a.poems) ? [...new Set(a.poems.filter(l => typeof l === "number" && Number.isInteger(l) && l > 0))].slice(0, Uy) : [],
      i = Array.isArray(a.poets) ? [...new Set(a.poets.filter(l => typeof l === "string" && l.trim() !== ""))].slice(0, Fy) : [];
    return {
      poemIds: n,
      poetNames: i
    };
  } catch {
    return Bf;
  }
}
var Hy = va(null);
function Ly({
  children: t
}) {
  let [e, a] = O(Ry);
  tt(() => {
    try {
      localStorage.setItem(_f, JSON.stringify({
        poems: e.poemIds,
        poets: e.poetNames
      }));
    } catch {}
  }, [e]), tt(() => {
    let d = f => {
      if (f.key === _f) a(Ry());
    };
    return window.addEventListener("storage", d), () => window.removeEventListener("storage", d);
  }, []);
  let n = Ne(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.includes(d) ? f.poemIds.filter(p => p !== d) : [d, ...f.poemIds].slice(0, Uy)
      }));
    }, []),
    i = Ne(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.includes(d) ? f.poetNames.filter(p => p !== d) : [d, ...f.poetNames].slice(0, Fy)
      }));
    }, []),
    l = Ne(d => {
      a(f => ({
        ...f,
        poemIds: f.poemIds.filter(p => p !== d)
      }));
    }, []),
    s = Ne(d => {
      a(f => ({
        ...f,
        poetNames: f.poetNames.filter(p => p !== d)
      }));
    }, []),
    r = Ne((d, f) => {
      a(p => ({
        poemIds: p.poemIds.filter(m => d.has(m)),
        poetNames: p.poetNames.filter(m => f.has(m))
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
  return o(Hy.Provider, {
    value: c,
    children: t
  });
}
function Rs() {
  let t = ya(Hy);
  if (!t) throw Error("useFavorites 必須在 FavoritesProvider 內使用");
  return t;
}
function Df({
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
function qy({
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
    children: o(Df, {
      active: t,
      className: n
    })
  });
}
function Nf({
  poemId: t,
  title: e,
  iconClassName: a
}) {
  let {
    isPoemFavorite: n,
    togglePoem: i
  } = Rs();
  return o(qy, {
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
  } = Rs();
  return o(qy, {
    active: a(t),
    itemLabel: t,
    onToggle: () => n(t),
    iconClassName: e
  });
}
fc((t, e) => `操作失敗：${e}`);
var K8 = {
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
  kf = "shiciku-admin-token";
function jy(t) {
  return new Date(t).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  });
}
function Of({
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
      children: [o(Nf, {
        poemId: t.id,
        title: t.title
      }), a]
    })]
  });
}
function Ky({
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
function Iy({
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
      children: o(Ky, {
        poet: t
      })
    }) : o("button", {
      type: "button",
      onClick: () => e(t.name),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: o(Ky, {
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
  Qy = "mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2",
  Gt = "rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 font-medium text-[var(--on-accent)] disabled:opacity-50",
  I = "rounded-[var(--radius)] border border-[var(--border)] px-3 py-2 text-sm leading-snug text-[var(--text)] [overflow-wrap:anywhere] disabled:opacity-50",
  Q8 = "rounded-[var(--radius)] border border-[var(--ink-panel-text)]/40 bg-[var(--ink-panel-text)]/10 px-3 py-2 text-sm leading-snug text-[var(--ink-panel-text)] [overflow-wrap:anywhere] disabled:opacity-50",
  Qo = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 p-4",
  Us = "font-poem text-sm font-bold tracking-[0.3em] text-[var(--gold)]",
  ea = "overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]",
  pa = "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-3",
  aa = "px-4 [&>button:last-child]:border-b-0 [&>div:last-child]:border-b-0",
  Yo = t => `rounded-full border px-[0.9rem] py-[0.4rem] text-[0.92rem] leading-snug ${t ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`,
  Tf = "ml-1.5 text-xs opacity-75";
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
function Fs({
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
        onChange: c => n(Os(c.target.value))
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
function Y8(t) {
  switch (t?.kind) {
    case "poet":
      return `← 回${t.name}的作品`;
    case "strokes":
      return t.strokes === null ? "← 回筆畫檢索 · 未知筆畫" : `← 回筆畫檢索 · ${t.strokes} 畫`;
    case "genres":
      return `← 回種類 · ${t.genre}`;
    case "favorites":
      return "← 回我的最愛";
    case "home":
      return t.searching ? "← 回查詢結果" : "← 回首頁";
    default:
      return "← 回首頁";
  }
}
function Yy(t) {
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
function V8(t) {
  switch (t?.kind) {
    case "favorites":
      return "← 回我的最愛";
    case "detail":
      return `← 回《${t.title}》`;
    default:
      return "← 回詩人列表";
  }
}
function Z8(t) {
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
function I8(t) {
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
function Vy() {
  let t = new URLSearchParams(window.location.search).get("poem");
  if (t) return {
    kind: "poemLink",
    slug: t
  };
  return I8(window.location.hash);
}
function W8(t) {
  switch (t.kind) {
    case "home":
      return "詩詞酷 Poetry Cool｜古詩今詩搜尋，原文與白話譯文對照";
    case "poets":
      return "詩人列表・詩詞酷";
    case "poet":
      return `${t.name}・詩詞酷`;
    case "strokes":
      return "筆畫檢索・詩詞酷";
    case "genres":
      return "種類・詩詞酷";
    case "favorites":
      return "我的最愛・詩詞酷";
    case "about":
      return "關於本站・詩詞酷";
    default:
      return null;
  }
}
function Wy() {
  return o(Ly, {
    children: o(X8, {})
  });
}
function X8() {
  let {
      poemIds: t,
      poetNames: e
    } = Rs(),
    a = t.length + e.length,
    [n, i] = O(() => yt ? Vy() : {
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
    [p, m] = O({
      selected: ""
    }),
    [g, x] = O(null),
    [A, b] = O(null),
    [u, h] = O("poems"),
    [y, w] = O(K8),
    [C, S] = O(null),
    [E, N] = O(() => yt ? "" : localStorage.getItem(kf) ?? ""),
    G = T => {
      if (N(T), T) localStorage.setItem(kf, T);else localStorage.removeItem(kf);
    },
    M = dt({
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
      x(null), b(null), i(Vy());
    };
    return window.addEventListener("hashchange", T), window.addEventListener("popstate", T), () => {
      window.removeEventListener("hashchange", T), window.removeEventListener("popstate", T);
    };
  }, []), tt(() => {
    if (!yt) return;
    let T = Z8(n),
      z = n.kind === "poemLink" || n.kind === "detail" && n.viaLink;
    if (T && !z) {
      let le = window.location.pathname + (T === "#/" ? "" : T);
      if (window.location.pathname + window.location.search + window.location.hash !== le) window.history.pushState(null, "", le);
    }
    let K = W8(n);
    if (K) xf({
      title: K
    }), Af(K);
    if (g === null && A === null) window.scrollTo(0, 0);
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
      label: "種類",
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
    j = n.kind === "poet" ? n.back?.kind === "favorites" ? "favorites" : n.back?.kind === "detail" ? n.back.fromAdmin ? "admin" : Yy(n.back.returnTo) : "poets" : n.kind === "detail" ? n.fromAdmin ? "admin" : Yy(n.returnTo) : n.kind === "edit" ? "admin" : n.kind,
    R = () => {
      x(null), b(null);
    },
    ht = (T, z) => {
      R(), i({
        kind: "detail",
        id: T,
        returnTo: z
      });
    },
    Pt = (T, z) => {
      switch (x(T), b(null), z?.kind) {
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
      });else if (z?.kind === "favorites") x(null), b(T), i({
        kind: "favorites"
      });else x(null), b(T), i({
        kind: "poets"
      });
    },
    At = (T, z, K) => {
      if (h("poems"), S(K ?? null), T && y.mode === "poets") w({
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
          children: [T.kind === "favorites" && o(Df, {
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
      children: [n.kind === "home" && o(J8, {
        adminToken: E,
        state: l,
        setState: s,
        highlightPoemId: g,
        onOpenPoem: (T, z) => ht(T, {
          kind: "home",
          searching: z
        })
      }), n.kind === "poets" && o($8, {
        adminToken: E,
        state: r,
        setState: c,
        highlightPoetName: A,
        onOpenPoet: T => {
          R(), i({
            kind: "poet",
            name: T,
            back: {
              kind: "poets"
            }
          });
        }
      }), n.kind === "poet" && o(P8, {
        name: n.name,
        adminToken: E,
        highlightPoemId: g,
        onOpenPoem: T => ht(T, {
          kind: "poet",
          name: n.name,
          poetBack: n.back
        }),
        onBack: () => te(n.name, n.back),
        backLabel: V8(n.back)
      }), n.kind === "strokes" && o(tx, {
        adminToken: E,
        state: d,
        setState: f,
        highlightPoemId: g,
        onOpenPoem: (T, z) => ht(T, {
          kind: "strokes",
          strokes: z
        })
      }), n.kind === "genres" && o(ex, {
        adminToken: E,
        state: p,
        setState: m,
        highlightPoemId: g,
        onOpenPoem: (T, z) => ht(T, {
          kind: "genres",
          genre: z
        })
      }), n.kind === "favorites" && o(ax, {
        adminToken: E,
        highlightPoemId: g,
        highlightPoetName: A,
        onOpenPoem: T => ht(T, {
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
      }), n.kind === "poemLink" && o(nx, {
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
      }), n.kind === "detail" && o(lx, {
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
        backLabel: Y8(n.returnTo),
        showHomeButton: n.returnTo !== void 0 && n.returnTo.kind !== "home",
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        },
        onBackToAdmin: n.fromAdmin ? (T, z, K) => At(T, z, K) : void 0,
        backToAdminMode: y.mode
      }), n.kind === "about" && o(ix, {
        onBackHome: () => {
          R(), i({
            kind: "home"
          });
        }
      }), n.kind === "admin" && o(sx, {
        adminToken: E,
        setAdminToken: G,
        tab: u,
        setTab: h,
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
      }), n.kind === "edit" && o(px, {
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
          href: bf,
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
    }), o(xy, {})]
  });
}
function J8({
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
    r = A => a(b => ({
      ...b,
      ...A
    })),
    c = A => r({
      draft: A
    }),
    d = A => r({
      filters: A
    }),
    f = s.trim() !== "",
    p = dt({
      queryKey: ["poems", "home", s, t],
      queryFn: () => Ke.listPoems({
        keyword: s,
        genre: "",
        dynasty: "",
        gender: "",
        status: "all",
        sort: f ? "stroke" : "updated",
        limit: f ? 500 : 10,
        adminToken: t
      })
    }),
    m = A => {
      A.preventDefault(), d(l);
    },
    g = () => {
      c(""), d("");
    },
    x = Dn(n === null ? null : `poem-row-${n}`, p.data);
  return v("div", {
    children: [v("section", {
      className: "relative mt-6 overflow-hidden rounded-[calc(var(--radius)*1.5)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] px-5 py-6 text-[var(--ink-panel-text)] shadow-[0_10px_30px_rgba(28,43,36,0.25)] sm:px-7 lg:flex lg:min-h-[13.5rem] lg:flex-col lg:justify-center",
      children: [yf && o("img", {
        src: yf,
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
          children: ["古詩今詩，", o("span", {
            className: "text-[var(--ink-panel-accent)]",
            children: "一查便知"
          })]
        }), o("p", {
          className: "mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-panel-text)]/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]",
          children: "依詩名、詩人、種類、朝代查詢，原文與白話譯文並排對照，生僻字附注音。"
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
              placeholder: "詩名、詩人或詩句關鍵字，如：明月、李白",
              value: l,
              onChange: A => c(Os(A.target.value))
            }), o("button", {
              type: "submit",
              className: `${Gt} shrink-0 whitespace-nowrap`,
              children: "搜尋"
            }), f && o("button", {
              type: "button",
              className: `${Q8} shrink-0 whitespace-nowrap`,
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
        children: ["詩詞酷收錄先秦至現代的古詩今詩", p.data ? `共 ${p.data.total} 首` : "", "，可以依詩名、詩人、種類或原文片段搜尋，也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。 每首詩都把原文與白話譯文並排對照、逐行對齊，生僻字附上注音，並附詩人背景說明，讀詩的同時也認識詩人。 白話譯文標示來源：自行維護或 AI 產生，AI 譯文僅供理解詩意參考。每首詩都有自己的專屬連結，可以直接分享給朋友；看到喜歡的詩或詩人，點愛心就能加入「我的最愛」，不用註冊帳號。"]
      }), o("div", {
        className: "mt-4 grid gap-3 sm:grid-cols-3",
        children: [["原文・白話對照", "左右逐行對齊，一邊讀原文、一邊對照理解。"], ["生僻字注音", "難字附注音，可一鍵顯示或隱藏。"], ["詩人背景", "朝代、性別與生平風格說明，依朝代或性別瀏覽。"]].map(([A, b]) => v("div", {
          className: "rounded-[var(--radius)] bg-[var(--surface-2)]/60 px-4 py-3",
          children: [o("h3", {
            className: "font-poem font-bold",
            children: A
          }), o("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: b
          })]
        }, A))
      })]
    }), v("section", {
      className: `${ea} mt-6`,
      "aria-label": f ? "查詢結果" : "最新更新",
      children: [v("div", {
        className: pa,
        children: [o("h2", {
          className: "font-poem text-xl font-bold",
          children: f ? "查詢結果" : "最新更新"
        }), p.data && o("span", {
          className: "text-sm text-[var(--dim)]",
          children: f ? `共 ${p.data.total} 首` : `共 ${p.data.total} 首，顯示最新更新的 ${p.data.poems.length} 首`
        })]
      }), p.isPending && o(ie, {}), p.error && o("div", {
        className: "px-4 py-4",
        children: o(_t, {
          message: `載入失敗：${p.error.message}`
        })
      }), p.data && p.data.poems.length === 0 && o("div", {
        className: "px-4 py-4",
        children: o(ta, {
          children: f ? "查不到符合的詩，換個關鍵字或放寬條件試試。" : yt ? "目前還沒有詩。" : "目前還沒有詩，到「後台維護」新增第一首吧。"
        })
      }), o("div", {
        className: aa,
        children: p.data?.poems.map(A => o(pl, {
          poem: A,
          onOpen: b => i(b, f),
          rowId: `poem-row-${A.id}`,
          highlighted: x && A.id === n
        }, A.id))
      }), !f && p.data && p.data.total > 10 && o("p", {
        className: "border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--dim)]",
        children: "可用上方搜尋，或詩人列表、筆畫檢索、種類瀏覽找其他作品。"
      })]
    })]
  });
}
function $8({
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
    f = dt({
      queryKey: ["poets", t],
      queryFn: () => Ke.listPoets({
        adminToken: t
      })
    }),
    p = zn(() => f.data?.poets ?? [], [f.data]),
    m = zn(() => {
      if (l === "dynasty") {
        let b = Pe.filter(h => p.some(y => y.dynasty === h)),
          u = p.some(h => !h.dynasty);
        return [...b.map(h => ({
          key: h,
          label: h,
          count: p.filter(y => y.dynasty === h).length,
          poems: p.filter(y => y.dynasty === h).reduce((y, w) => y + w.poemCount, 0)
        })), ...(u ? [{
          key: "",
          label: "未分類",
          count: p.filter(h => !h.dynasty).length,
          poems: p.filter(h => !h.dynasty).reduce((h, y) => h + y.poemCount, 0)
        }] : [])];
      }
      return ["male", "female", "unknown"].map(b => ({
        key: b,
        label: qa(b),
        count: p.filter(u => u.gender === b).length,
        poems: p.filter(u => u.gender === b).reduce((u, h) => u + h.poemCount, 0)
      })).filter(b => b.count > 0);
    }, [l, p]),
    g = m.some(b => b.key === s) ? s : m[0]?.key ?? "",
    x = p.filter(b => l === "dynasty" ? b.dynasty === g : b.gender === g).sort((b, u) => {
      let h = b.strokes ?? 999,
        y = u.strokes ?? 999;
      return h !== y ? h - y : b.name.localeCompare(u.name, "zh-Hant");
    }),
    A = Dn(n === null ? null : `poet-row-${n}`, f.data);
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
    }), f.data && p.length === 0 && o("div", {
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
          className: Tf,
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
          children: ["共 ", x.length, " 位 · 收錄", " ", x.reduce((b, u) => b + u.poemCount, 0), " 首"]
        })]
      }), o("div", {
        className: aa,
        children: x.map(b => o(Iy, {
          poet: b,
          onOpen: i,
          rowId: `poet-row-${b.name}`,
          highlighted: A && b.name === n
        }, b.name))
      })]
    })]
  });
}
function P8({
  name: t,
  adminToken: e,
  highlightPoemId: a,
  onOpenPoem: n,
  onBack: i,
  backLabel: l = "← 回詩人列表"
}) {
  let s = dt({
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
function tx({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = p => a({
      selected: p
    }),
    r = dt({
      queryKey: ["strokes", t],
      queryFn: () => Ke.browseStrokes({
        adminToken: t
      })
    }),
    c = r.data?.groups ?? [],
    d = c.find(p => p.strokes === l) ?? c[0] ?? null,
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
      children: c.map(p => v("button", {
        type: "button",
        onClick: () => s(p.strokes),
        "aria-pressed": d?.strokes === p.strokes,
        className: Yo(d?.strokes === p.strokes),
        children: [p.strokes === null ? "未知筆畫" : `${p.strokes} 畫`, v("span", {
          className: Tf,
          children: [p.poems.length, " 首"]
        })]
      }, p.strokes ?? "unknown"))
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
        children: d.poems.map(p => o(pl, {
          poem: p,
          onOpen: m => i(m, d.strokes),
          rowId: `poem-row-${p.id}`,
          highlighted: f && p.id === n
        }, p.id))
      })]
    })]
  });
}
function ex({
  adminToken: t,
  state: e,
  setState: a,
  highlightPoemId: n,
  onOpenPoem: i
}) {
  let {
      selected: l
    } = e,
    s = p => a({
      selected: p
    }),
    r = dt({
      queryKey: ["genres", t],
      queryFn: () => Ke.listGenres({
        adminToken: t
      })
    }),
    c = r.data?.genres ?? [],
    d = c.find(p => p.genre === l) ?? c[0] ?? null,
    f = Dn(n === null ? null : `poem-row-${n}`, r.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "依種類瀏覽"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "五言絕句、七言律詩、現代詩……先選種類，再看該種類的作品。"
    }), r.isPending && o(ie, {}), r.error && o(_t, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && v(Ut, {
      children: [o("div", {
        className: "mt-4 flex flex-wrap gap-2",
        children: c.map(p => v("button", {
          type: "button",
          onClick: () => s(p.genre),
          "aria-pressed": d?.genre === p.genre,
          className: Yo(d?.genre === p.genre),
          children: [p.genre, v("span", {
            className: Tf,
            children: [p.poems.length, " 首"]
          })]
        }, p.genre))
      }), d && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [o("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: d.genre
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", d.poems.length, " 首"]
          })]
        }), o("div", {
          className: aa,
          children: d.poems.map(p => o(pl, {
            poem: p,
            onOpen: m => i(m, d.genre),
            rowId: `poem-row-${p.id}`,
            highlighted: f && p.id === n
          }, p.id))
        })]
      })]
    })]
  });
}
function ax({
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
      pruneMissing: p
    } = Rs(),
    m = r.length > 0 || c.length > 0,
    g = dt({
      queryKey: ["favorites", r, c, t],
      queryFn: () => Ke.getFavorites({
        poemIds: r,
        poetNames: c,
        adminToken: t
      }),
      enabled: m,
      placeholderData: Jo
    }),
    x = new Map((g.data?.poems ?? []).map(C => [C.id, C])),
    A = r.map(C => x.get(C)).filter(C => C !== void 0),
    b = new Map((g.data?.poets ?? []).map(C => [C.name, C])),
    u = c.map(C => b.get(C)).filter(C => C !== void 0),
    h = g.data && !g.isFetching ? r.length - A.length + (c.length - u.length) : 0,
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
    }), h > 0 && v("div", {
      className: "mt-4 flex flex-wrap items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-3",
      children: [v("p", {
        className: "min-w-0 flex-1 text-sm text-[var(--dim)]",
        children: ["有 ", h, " 項最愛目前無法顯示（可能已被刪除，或是尚未發布的草稿）。"]
      }), o("button", {
        type: "button",
        className: I,
        onClick: () => p(new Set(A.map(C => C.id)), new Set(u.map(C => C.name))),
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
            children: ["共 ", A.length, " 首，依收藏時間排序，最新收藏在前"]
          })]
        }), A.length === 0 ? o("p", {
          className: "px-4 py-4 text-sm text-[var(--dim)]",
          children: "還沒有最愛詩詞，瀏覽時點詩詞旁的愛心就能收藏。"
        }) : o("div", {
          className: aa,
          children: A.map(C => o(pl, {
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
          children: u.map(C => o(Iy, {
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
function nx({
  slug: t,
  onResolved: e,
  onBackHome: a
}) {
  let n = dt({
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
function ix({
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
        children: "詩詞酷是一個古詩今詩搜尋網站：可以依詩名、詩人、種類或原文片段搜尋， 也可以依朝代瀏覽詩人、依詩名首字筆畫檢索、依種類瀏覽作品。 每首詩都把原文與白話譯文並排對照、逐行對齊， 生僻字附上注音，並附詩人背景說明，方便讀者一邊讀原文、一邊對照理解。 每首詩都有自己的專屬連結，可以直接分享給朋友；看到喜歡的詩或詩人， 點愛心就能加入「我的最愛」，不用註冊帳號。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "原文與版權"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "本站收錄以年代久遠的古典詩作為主，這些原文早已屬於公共領域，任何人都可以自由閱讀與引用。 詩人背景、詩詞備註等說明文字為本站整理撰寫，僅供閱讀參考；歡迎分享本站連結， 若引用本站整理的內容，請註明出處。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "若本站收錄的近現代作品或任何內容有版權疑慮，或原文有錯字、版本差異， 請透過下方「鴻雁傳書」告知站長，查證後會儘速更正或移除。"
      }), o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "白話譯文來源與免責"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "每首詩的白話譯文都標示來源：「自行維護」是站長自行撰寫或修訂的譯文； 「AI 產生」是由人工智慧產生的譯文，僅供理解詩意參考，可能有誤譯、漏譯或不夠精確之處。 正式引用或研究時，請以原文為準，並查閱權威注本。"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "發現譯文怪怪的、注音標錯，或想推薦一首好詩，都歡迎透過「鴻雁傳書」寫信告訴站長。"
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
        href: bf,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
        className: "mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--on-accent)]",
        children: "鴻雁傳書 · 寫信給站長"
      })]
    })]
  });
}
function lx({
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
  let p = ge(),
    [m, g] = O(20),
    [x, A] = O(!0),
    [b, u] = O(null),
    [h, y] = O(""),
    w = kt(null);
  tt(() => {
    u(null), y("");
  }, [t]);
  let C = dt({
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
        y(""), p.invalidateQueries({
          queryKey: ["poem", t]
        }), p.invalidateQueries({
          queryKey: ["poems"]
        });
      },
      onError: z => y(`AI 譯文產生失敗：${z.message}`)
    }),
    N = !yt && S !== void 0 && S.translation.trim() === "" && S.aiTranslation.trim() === "" && S.original.trim() !== "";
  tt(() => {
    if (N && w.current !== t) w.current = t, E.mutate(!1);
  }, [N, t]);
  let M = dt({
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
    let z = vt(S.title).trim(),
      K = cl(S.title, S.poet),
      le = window.location.pathname + K;
    if (window.location.pathname + window.location.search + window.location.hash !== le) window.history.replaceState(null, "", le);
    let ee = `${z}・${S.poet}｜詩詞酷`,
      D = vt(S.original).split(`
`).map(Kt => Kt.trim()).filter(Boolean).slice(0, 2).join("").slice(0, 80),
      ct = [S.dynasty, S.genre].filter(Boolean).join("・");
    xf({
      title: ee,
      description: `${z}（${S.poet}${ct ? `，${ct}` : ""}）：${D} 原文與白話譯文並排對照，生僻字附注音，附詩人背景說明。`,
      canonicalPath: K
    }), Af(ee);
  }, [S]);
  let ht = (S?.original ?? "").split(`
`),
    Pt = S ? S.translation.trim() ? S.translation : S.aiTranslation : "",
    te = S?.translation.trim() ? "manual" : S?.aiTranslation.trim() ? "ai" : null,
    At = Pt.split(`
`),
    T = `${Math.round(m * (x ? 2.15 : 1.9))}px`;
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
            children: o(Of, {
              text: S.title,
              showRuby: x
            })
          }), o(Nf, {
            poemId: S.id,
            title: vt(S.title),
            iconClassName: "h-7 w-7"
          })]
        }), v("div", {
          className: "mt-1 flex items-center justify-center gap-0.5",
          children: [v("button", {
            type: "button",
            onClick: () => a(S.poet, vt(S.title)),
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
            children: ["更新於 ", jy(S.updatedAt)]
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
          "aria-pressed": x,
          onClick: () => A(!x),
          children: x ? "隱藏注音" : "顯示注音"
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
            children: [ht.map((z, K) => z.trim() === "" ? o("div", {
              className: "h-4"
            }, K) : o("button", {
              type: "button",
              onClick: () => u(b === K ? null : K),
              "aria-label": `原文第 ${K + 1} 行：${vt(z)}`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${b === K ? "bg-[var(--accent)]/25 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: o(Of, {
                text: z,
                showRuby: x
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
          }), h && v("div", {
            className: "mt-4",
            children: [o(_t, {
              message: h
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
            children: ["AI 譯文產生於 ", jy(S.aiGeneratedAt), "，僅供參考；後台可改為自行維護的譯文。"]
          }), !Pt && !E.isPending && !h && o("p", {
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
function sx({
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
    f = dt({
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
    configured: p,
    loggedInAs: m,
    isOwner: g
  } = f.data;
  if (!m) return o(rx, {
    configured: p,
    isOwner: g,
    onLoggedIn: x => {
      e(x), d.invalidateQueries();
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
      children: [["dashboard", "儀表板"], ["poems", "詩詞維護"], ["poets", "詩人維護"], ["site", "網站維護"], ["account", "帳號設定"]].map(([x, A]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": a === x,
        onClick: () => n(x),
        className: `rounded-full px-0.5 py-1.5 text-xs whitespace-nowrap sm:px-4 sm:text-sm ${a === x ? "border border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--dim)]"}`,
        children: A
      }, x))
    }), a === "dashboard" && o(Gy, {
      adminToken: t,
      onOpenPoem: r
    }), a === "poems" && o(ox, {
      adminToken: t,
      state: i,
      setState: l,
      highlightPoemId: s,
      onOpenPoem: r,
      onEdit: c
    }), a === "poets" && o(cx, {
      adminToken: t
    }), a === "site" && v("div", {
      className: "mt-4 space-y-4",
      children: [o(dx, {
        adminToken: t
      }), o(zy, {
        adminToken: t
      })]
    }), a === "account" && o(fx, {
      adminToken: t,
      setAdminToken: e,
      isOwner: g
    })]
  });
}
function rx({
  configured: t,
  isOwner: e,
  onLoggedIn: a
}) {
  let [n, i] = O(""),
    [l, s] = O(""),
    [r, c] = O(""),
    [d, f] = O(""),
    [p, m] = O(""),
    g = Qt({
      mutationFn: () => q.setupAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    x = Qt({
      mutationFn: () => q.loginAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => f(u.message)
    }),
    A = Qt({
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
    }), p && o("p", {
      role: "status",
      className: "mt-3 text-center text-sm text-[var(--gold)]",
      children: p
    }), (t || e) && v("form", {
      onSubmit: u => {
        if (u.preventDefault(), f(""), !n.trim()) return f("請輸入帳號");
        if (!l) return f("請輸入密碼");
        if (!t) {
          if (l.length < 8) return f("密碼至少需要 8 個字元");
          if (l !== r) return f("兩次輸入的密碼不一致");
          g.mutate();
        } else x.mutate();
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
          onChange: u => i(uy(u.target.value))
        })]
      }), o(Fs, {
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
      }), !t && o(Fs, {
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
        disabled: g.isPending || x.isPending,
        children: t ? "登入後台" : "設定並登入"
      })]
    }), t && e && o("div", {
      className: "mt-6 text-center",
      children: o(Hs, {
        label: "忘記密碼？由擁有者重置後台帳密",
        confirmLabel: "確定重置？舊帳密與所有登入都會失效，再按一次確認",
        className: "text-sm text-[var(--dim)] underline underline-offset-4",
        disabled: A.isPending,
        onConfirm: () => A.mutate()
      })
    })]
  });
}
function ox({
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
      translationSourceFilter: p,
      searched: m,
      selectedDynasty: g,
      selectedPoet: x,
      selectedStrokes: A
    } = e,
    b = D => a(ct => ({
      ...ct,
      ...D
    })),
    u = D => b({
      mode: D
    }),
    h = D => b({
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
    j = dt({
      queryKey: ["adminPoems", d, f, p, t],
      queryFn: () => q.listPoems({
        keyword: d,
        genre: "",
        dynasty: "",
        gender: "",
        status: f,
        translationSource: p,
        sort: "stroke",
        limit: 500,
        adminToken: t
      }),
      enabled: r === "search" && m
    }),
    R = dt({
      queryKey: ["poets", t],
      queryFn: () => q.listPoets({
        adminToken: t
      }),
      enabled: r === "poets"
    }),
    ht = dt({
      queryKey: ["poet", x, t],
      queryFn: () => q.getPoet({
        name: x,
        adminToken: t
      }),
      enabled: r === "poets" && x !== ""
    }),
    Pt = dt({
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
    At = Dn(n === null ? null : `admin-poem-${n}`, [j.data, ht.data, Pt.data]),
    T = D => p === "all" || (p === "manual" ? D.hasTranslation : p === "ai" ? !D.hasTranslation && D.hasAiTranslation : !D.hasTranslation && !D.hasAiTranslation),
    z = p === "manual" ? "自行維護" : p === "ai" ? "AI 譯文" : p === "none" ? "尚無譯文" : "",
    K = D => D.map(ct => o(pl, {
      poem: ct,
      onOpen: i,
      showFavorite: !1,
      rowId: `admin-poem-${ct.id}`,
      highlighted: At && ct.id === n,
      trailing: v("div", {
        className: "flex shrink-0 flex-wrap gap-1 min-[520px]:flex-col min-[520px]:justify-center",
        children: [o("button", {
          type: "button",
          className: I,
          "aria-label": `編輯《${ct.title}》`,
          onClick: () => l(ct.id),
          children: "編輯"
        }), o(Hs, {
          label: "刪除",
          confirmLabel: "確定刪除？",
          ariaLabel: `刪除《${ct.title}》`,
          className: `${I} text-[var(--accent)]`,
          disabled: te.isPending,
          onConfirm: () => te.mutate(ct.id)
        })]
      })
    }, ct.id)),
    le = (Pt.data?.groups ?? []).map(D => ({
      ...D,
      poems: D.poems.filter(T)
    })),
    Dt = le.find(D => D.strokes === A) ?? le[0] ?? null,
    ee = (ht.data?.poems ?? []).filter(T);
  return v("div", {
    className: "mt-4",
    children: [o("div", {
      className: "flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "後台找詩詞方式",
      children: [["search", "關鍵字搜尋"], ["poets", "詩人列表"], ["strokes", "筆畫檢索"]].map(([D, ct]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": r === D,
        onClick: () => u(D),
        className: `rounded-full px-3 py-1.5 text-sm ${r === D ? "bg-[var(--surface-2)] font-medium text-[var(--text)]" : "text-[var(--dim)]"}`,
        children: ct
      }, D))
    }), v("div", {
      className: "mt-3 flex flex-wrap items-center gap-2",
      children: [o("span", {
        className: "text-sm font-medium text-[var(--text)]",
        children: "白話譯文"
      }), v("select", {
        "aria-label": "白話譯文來源篩選",
        className: `${bt} min-w-0 flex-1 basis-40 sm:w-auto sm:flex-none`,
        value: p,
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
      }), p !== "all" && v("span", {
        className: "text-sm text-[var(--dim)]",
        children: ["只顯示", p === "manual" ? "自行維護譯文" : z, "的詩詞，三種找法都適用"]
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
          className: Us,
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
            onChange: D => h(Os(D.target.value))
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
              h(""), y(""), S(!0);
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
          children: ["共 ", j.data.total, " 首", p !== "all" && `（${z}）`, j.data.total > j.data.poems.length && `，顯示前 ${j.data.poems.length} 首，請縮小搜尋範圍`]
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
          className: Us,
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
          children: [...Pe.filter(D => R.data.poets.some(ct => ct.dynasty === D)).map(D => ({
            key: D,
            label: D
          })), ...(R.data.poets.some(D => !D.dynasty) ? [{
            key: "",
            label: "未分類"
          }] : [])].map(({
            key: D,
            label: ct
          }) => {
            let Kt = R.data.poets.filter(ut => ut.dynasty === D);
            return v("button", {
              type: "button",
              onClick: () => {
                E(D), N("");
              },
              "aria-pressed": g === D,
              className: `rounded-[var(--radius)] border px-3 py-2 text-left ${g === D ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)]"}`,
              children: [o("span", {
                className: "font-poem font-bold",
                children: ct
              }), v("span", {
                className: "ml-2 text-xs text-[var(--dim)]",
                children: [Kt.length, " 位詩人 ·", " ", Kt.reduce((ut, Qe) => ut + Qe.poemCount, 0), " 首"]
              })]
            }, D || "unknown");
          })
        })), g !== null && R.data && v(Ut, {
          children: [v("p", {
            className: `${Us} mt-5`,
            children: ["選擇", g || "未分類", "詩人"]
          }), o("div", {
            className: "mt-3 flex flex-wrap gap-2",
            children: R.data.poets.filter(D => D.dynasty === g).map(D => v("button", {
              type: "button",
              onClick: () => N(D.name),
              "aria-pressed": x === D.name,
              className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${x === D.name ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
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
      }), g !== null && !x && v("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: ["已選", g || "未分類", "，請再選一位詩人查看他的詩詞。"]
      }), x && ht.isPending && o(ie, {}), ht.error && o("div", {
        className: "mt-4",
        children: o(_t, {
          message: ht.error.message
        })
      }), x && ht.data && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [v("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: [g ? `${g} · ` : "", x]
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", ee.length, " 首", p !== "all" && `（${z}）`]
          })]
        }), ht.data.poems.length === 0 ? o("div", {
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
          className: Us,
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
            children: ["共 ", Dt.poems.length, " 首", p !== "all" && `（${z}）`]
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
function cx({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(null),
    [i, l] = O(""),
    [s, r] = O(""),
    [c, d] = O(""),
    f = dt({
      queryKey: ["poets", t],
      queryFn: () => q.listPoets({
        adminToken: t
      })
    }),
    p = f.data?.poets ?? [],
    m = p.filter(b => {
      if (s === "__unknown__" && b.dynasty) return !1;
      if (s && s !== "__unknown__" && b.dynasty !== s) return !1;
      if (c && b.gender !== c) return !1;
      return !0;
    }),
    g = s !== "" || c !== "",
    x = Pe.filter(b => p.some(u => u.dynasty === b)),
    A = p.filter(b => !b.dynasty).length;
  return v("div", {
    className: "mt-4",
    children: [o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "先選朝代、性別縮小範圍，再點「編輯」修改朝代、性別、背景備註或筆畫修正。"
    }), v("div", {
      className: `${Qo} mt-3`,
      children: [o("p", {
        className: Us,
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
              children: ["全部朝代（", p.length, " 位）"]
            }), x.map(b => v("option", {
              value: b,
              children: [b, "（", p.filter(u => u.dynasty === b).length, " 位）"]
            }, b)), A > 0 && v("option", {
              value: "__unknown__",
              children: ["未分類（", A, " 位）"]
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
              children: [qa(b), "（", p.filter(u => u.gender === b).length, " 位）"]
            }, b))]
          })]
        })]
      }), f.data && v("p", {
        className: "mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: g ? `符合條件的詩人共 ${m.length} 位（全部 ${p.length} 位）` : `共 ${p.length} 位詩人`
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
          }), a === b.name && o(ux, {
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
function ux({
  poet: t,
  adminToken: e,
  onDone: a
}) {
  let [n, i] = O(t.name),
    [l, s] = O(t.dynasty),
    [r, c] = O(t.gender),
    [d, f] = O(t.note),
    [p, m] = O(""),
    [g, x] = O(""),
    A = ri(n || t.name),
    b = Qt({
      mutationFn: () => q.savePoet({
        name: t.name,
        newName: n.trim() !== t.name ? n.trim() : null,
        dynasty: l,
        gender: r,
        note: d,
        strokeOverride: p ? Number(p) : null,
        adminToken: e
      }),
      onSuccess: h => a(`已儲存詩人「${h.name}」的資料。`),
      onError: h => x(h.message)
    }),
    u = Qt({
      mutationFn: () => q.deletePoetRecord({
        name: t.name,
        adminToken: e
      }),
      onSuccess: () => a(`已清除「${t.name}」的詩人資料，作品保留。`),
      onError: h => x(h.message)
    });
  return v("form", {
    className: "mt-3 grid gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/60 p-4 sm:grid-cols-2 [&>*]:min-w-0",
    onSubmit: h => {
      if (h.preventDefault(), !n.trim()) return x("請輸入詩人姓名");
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
        onChange: h => i(h.target.value)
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
        onChange: h => s(h.target.value),
        children: [o("option", {
          value: "",
          children: "未分類"
        }), Pe.map(h => o("option", {
          value: h,
          children: h
        }, h))]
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
        onChange: h => c(h.target.value),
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
        children: ["首字筆畫修正（自動判斷：", A.strokes !== null ? `「${A.char}」${A.strokes} 畫` : "查無資料", "）"]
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
        value: p,
        onChange: h => m(h.target.value)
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
        onChange: h => f(h.target.value)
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
function dx({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = O(""),
    [i, l] = O(""),
    s = dt({
      queryKey: ["translation-coverage", t],
      queryFn: () => q.listPoems({
        adminToken: t,
        limit: 500
      })
    }),
    r = s.data?.poems ?? [],
    c = r.filter(m => m.hasTranslation).length,
    d = r.filter(m => !m.hasTranslation && m.hasAiTranslation).length,
    f = r.length - c - d,
    p = Qt({
      mutationFn: async () => {
        let m = 0,
          g = 0;
        for (;;) {
          let x = await q.backfillAiTranslations({
            adminToken: t,
            limit: 40
          });
          if (m += x.generated, g += x.failed, n(`已產生 ${m} 首${g ? `，失敗 ${g} 首` : ""}，尚餘 ${x.remaining} 首…`), e.invalidateQueries({
            queryKey: ["translation-coverage", t]
          }), x.remaining === 0 || x.generated === 0) return {
            generatedTotal: m,
            failedTotal: g,
            remaining: x.remaining
          };
        }
      },
      onSuccess: ({
        generatedTotal: m,
        failedTotal: g,
        remaining: x
      }) => {
        l(""), n(x === 0 ? `補齊完成：本次產生 ${m} 首 AI 白話譯文，全站詩詞都有白話譯文了。` : `本次產生 ${m} 首，失敗 ${g} 首，尚餘 ${x} 首；可再按一次續跑。`), e.invalidateQueries();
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
        disabled: p.isPending || s.isPending || f === 0,
        onClick: () => {
          l(""), n("產生中，詩詞較多時需要幾分鐘，請勿關閉頁面…"), p.mutate();
        },
        children: p.isPending ? "產生中…" : f === 0 ? "已全部補齊" : `批次產生 ${f} 首 AI 譯文`
      }), o("button", {
        type: "button",
        className: I,
        disabled: s.isFetching,
        onClick: async () => {
          l("");
          let m = await s.refetch();
          if (m.isError) l(`更新狀態失敗：${m.error.message}`);else n(p.isPending ? "產生中…上方首數為最新狀態。" : "");
        },
        children: s.isFetching && !s.isPending ? "更新中…" : "更新譯文狀態"
      })]
    }), o("p", {
      className: "text-xs leading-relaxed text-[var(--dim)]",
      children: "批次產生進行中時，按「更新譯文狀態」即可查看最新首數，不必重新整理頁面，也不會跳回首頁或需要重新登入後台。"
    })]
  });
}
function fx({
  adminToken: t,
  setAdminToken: e,
  isOwner: a
}) {
  let n = ge(),
    [i, l] = O(""),
    [s, r] = O(""),
    [c, d] = O(""),
    [f, p] = O(""),
    [m, g] = O(""),
    x = Qt({
      mutationFn: () => q.changeAdminPassword({
        adminToken: t,
        currentPassword: i,
        newPassword: s
      }),
      onSuccess: b => {
        e(b.token), l(""), r(""), d(""), g("密碼已變更，其他裝置的登入已失效。"), p("");
      },
      onError: b => p(b.message)
    }),
    A = Qt({
      mutationFn: () => q.logoutAdmin({
        adminToken: t
      }),
      onSuccess: () => {
        e(""), n.invalidateQueries();
      },
      onError: b => p(b.message)
    });
  return v("div", {
    className: "mt-4 max-w-md space-y-6",
    children: [v("form", {
      className: "space-y-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
      onSubmit: b => {
        if (b.preventDefault(), !i) return p("請輸入目前密碼");
        if (s.length < 8) return p("新密碼至少需要 8 個字元");
        if (s !== c) return p("兩次輸入的新密碼不一致");
        x.mutate();
      },
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "變更密碼"
      }), o(Fs, {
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
      }), o(Fs, {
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
      }), o(Fs, {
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
        disabled: x.isPending,
        children: "變更密碼"
      })]
    }), v("div", {
      className: "border-t border-[var(--border)] pt-4",
      children: [o("button", {
        type: "button",
        className: I,
        disabled: A.isPending,
        onClick: () => A.mutate(),
        children: "登出後台"
      }), a && o("p", {
        className: "mt-3 text-sm text-[var(--dim)]",
        children: "你是網站擁有者：若忘記密碼，登出後可在登入畫面使用「重置後台帳密」。"
      })]
    })]
  });
}
function Zy(t) {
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
function mx(t, e) {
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
function px({
  id: t,
  adminToken: e,
  onDone: a,
  onCancel: n
}) {
  let i = dt({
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
  return o(hx, {
    id: t,
    initial: i.data?.poem ?? null,
    adminToken: e,
    onDone: a,
    onCancel: n
  });
}
function hx({
  id: t,
  initial: e,
  adminToken: a,
  onDone: n,
  onCancel: i
}) {
  let l = ge(),
    [s, r] = O(e?.title ?? ""),
    [c, d] = O(e?.poet ?? ""),
    [f, p] = O(e?.dynasty ?? ""),
    [m, g] = O(e?.gender ?? "unknown"),
    [x, A] = O(e?.poetNote ?? ""),
    [b, u] = O(e?.genre ?? ""),
    [h, y] = O(e !== null),
    [w, C] = O(e?.status ?? "published"),
    [S, E] = O(e?.original ?? ""),
    [N, G] = O(e?.translation ?? ""),
    [M, F] = O("manual"),
    [j, R] = O(e?.note ?? ""),
    [ht, Pt] = O(e?.titleStrokeOverride ? String(e.titleStrokeOverride) : ""),
    [te, At] = O(""),
    [T, z] = O(""),
    [K, le] = O(!1),
    [Dt, ee] = O(null),
    D = kt(null),
    ct = kt(null),
    [Kt, ut] = O(null),
    Qe = () => {
      let _ = D.current;
      if (!_) return;
      let {
        selectionStart: et,
        selectionEnd: P
      } = _;
      if (et === P) {
        ut(null);
        return;
      }
      let he = _.value.slice(et, P),
        se = he.trim();
      if (!(/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(se) || !("error" in Zy(se)))) {
        ut(null);
        return;
      }
      let St = _.getBoundingClientRect(),
        _e = mx(_, et),
        Qa = St.left + _e.left - _.scrollLeft,
        Ze = St.top + _e.top - _.scrollTop;
      if (Ze < St.top - _e.lineHeight || Ze > St.bottom || Ze < 0 || Ze > window.innerHeight) {
        ut(null);
        return;
      }
      let Jt = 110,
        Tn = Math.min(Math.max(Qa, Jt + 8), window.innerWidth - Jt - 8),
        Vo = Ze > 72 ? Ze - 52 : Ze + _e.lineHeight + 8;
      rt(), ut({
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
    na = dt({
      queryKey: ["poets", a],
      queryFn: () => q.listPoets({
        adminToken: a
      })
    }).data?.poets ?? [];
  tt(() => {
    let _ = c.trim();
    if (!_ || Ka.current === _) return;
    let et = na.find(P => P.name === _);
    if (et) Ka.current = _, p(et.dynasty), g(et.gender), A(et.note), z(`已帶入詩人「${_}」的資料：${et.dynasty || "朝代未分類"} · ${qa(et.gender)}，可再修改。`);
  }, [c, na]);
  let Nt = zn(() => dy(s, S), [s, S]);
  tt(() => {
    if (!h && Nt) u(Nt);
  }, [Nt, h]);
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
        titleStrokeOverride: ht ? Number(ht) : null,
        poetDynasty: f,
        poetGender: m,
        poetNote: x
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
      E(St => St.slice(_, et) === se ? St.slice(0, _) + Rt + St.slice(et) : St), At(""), ut(null), z(`已標註「${P}」的注音「${he}」，生成 ${Rt}。`), requestAnimationFrame(() => {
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
        ut(null), At("原文已變更，請重新選取要標註的詞。");
        return;
      }
      let Rt = se.trim(),
        St = Zy(Rt);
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
          ut(null), At("原文已變更，請重新選取要標註的詞。"), z("");
          return;
        }
        let Tn = se.indexOf(Rt);
        kn(P + Tn, P + Tn + Rt.length, Jt.text, Jt.zhuyin, Rt);
      } catch (Jt) {
        ut(null), z(""), At(Jt instanceof Error ? Jt.message : "注音產生失敗，請再試一次。");
      } finally {
        le(!1);
      }
    },
    ga = () => {
      ut(null), E(vt(S)), z("已清除原文中的全部注音標記。");
    },
    Ls = () => {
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
        let P = (D.current?.value ?? et.original) !== et.original || (ct.current?.value ?? et.translation) !== et.translation;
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
    qs = () => {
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
      children: t === null ? "新增詩詞" : `編輯《${vt(e?.title ?? "")}》`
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
              placeholder: "例如：五言絕句、七言律詩、現代詩",
              list: "genre-options",
              value: b,
              onChange: _ => {
                u(_.target.value), y(!0);
              }
            }), o("datalist", {
              id: "genre-options",
              children: Go.map(_ => o("option", {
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
            children: ["貼上原文後自動判斷，可修改。", Nt && b !== Nt && `依原文判斷為「${Nt}」，目前填的是「${b || "（空白）"}」。`]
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
              onChange: _ => p(_.target.value),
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
            value: x,
            onChange: _ => A(_.target.value)
          })]
        })]
      }), v("div", {
        className: "grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [o("div", {
            className: Qy,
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
              if (E(_.target.value), ut(null), !On.isPending) ee(null);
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
                k.current = null, ut(null);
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
            className: Qy,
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
                onConfirm: qs
              }) : o("button", {
                type: "button",
                className: `${Gt} text-sm whitespace-nowrap`,
                onClick: qs,
                children: "取得 AI 白話譯文"
              })
            })]
          }), o("textarea", {
            id: "poem-translation",
            ref: ct,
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
          onClick: Ls,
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
            children: o(Of, {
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
              value: ht,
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
var Xy = document.querySelector("[data-generated-space-root]");
if (!Xy) throw Error("missing generated space root element");
of(Xy).render(o(rc, {
  children: o(uc, {
    client: ve,
    children: o("div", {
      className: "hatch-space-root",
      "data-hatch-space-root": !0,
      children: o(Wy, {})
    })
  })
}));

})();
