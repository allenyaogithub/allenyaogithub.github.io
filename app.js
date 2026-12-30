;(function () {

var Zy = Object.defineProperty;
var Iy = (t, e, a) => {
  for (var n in e) Zy(t, n, {
    get: e[n],
    set: a[n],
    enumerable: !0,
    configurable: !0
  });
};
var Mn = {};
Iy(Mn, {
  unstable_now: () => Ie,
  unstable_IdlePriority: () => er,
  unstable_ImmediatePriority: () => ar,
  unstable_LowPriority: () => nr,
  unstable_NormalPriority: () => zn,
  unstable_Profiling: () => Zm,
  unstable_UserBlockingPriority: () => ir,
  unstable_cancelCallback: () => lr,
  unstable_forceFrameRate: () => Im,
  unstable_getCurrentPriorityLevel: () => sr,
  unstable_next: () => Wm,
  unstable_requestPaint: () => rr,
  unstable_runWithPriority: () => Xm,
  unstable_scheduleCallback: () => Gn,
  unstable_shouldYield: () => or,
  unstable_wrapCallback: () => Jm
}, {
  unstable_now: dC => Ie = dC,
  unstable_IdlePriority: dC => er = dC,
  unstable_ImmediatePriority: dC => ar = dC,
  unstable_LowPriority: dC => nr = dC,
  unstable_NormalPriority: dC => zn = dC,
  unstable_Profiling: dC => Zm = dC,
  unstable_UserBlockingPriority: dC => ir = dC,
  unstable_cancelCallback: dC => lr = dC,
  unstable_forceFrameRate: dC => Im = dC,
  unstable_getCurrentPriorityLevel: dC => sr = dC,
  unstable_next: dC => Wm = dC,
  unstable_requestPaint: dC => rr = dC,
  unstable_runWithPriority: dC => Xm = dC,
  unstable_scheduleCallback: dC => Gn = dC,
  unstable_shouldYield: dC => or = dC,
  unstable_wrapCallback: dC => Jm = dC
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
var Wy = class extends De {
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
  fi = new Wy();
var Xy = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
  },
  Jy = class {
    #t = Xy;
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
  ia = new Jy();
function Df(t) {
  setTimeout(t, 0);
}
var Yo = typeof window > "u" || "Deno" in globalThis;
function yt() {}
function Of(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function fl(t) {
  return typeof t === "number" && t >= 0 && t !== 1 / 0;
}
function Fs(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function Ze(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function ee(t, e) {
  return typeof t === "function" ? t(e) : t;
}
function Hs(t, e) {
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
      if (e.queryHash !== ml(s, e.options)) return !1;
    } else if (!On(e.queryKey, s)) return !1;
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
function qs(t, e) {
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
    } else if (!On(e.options.mutationKey, l)) return !1;
  }
  if (n && e.state.status !== n) return !1;
  if (i && !i(e)) return !1;
  return !0;
}
function ml(t, e) {
  return (e?.queryKeyHashFn || la)(t);
}
function la(t) {
  return JSON.stringify(t, (e, a) => Qo(a) ? Object.keys(a).sort().reduce((n, i) => (n[i] = a[i], n), {}) : a);
}
function On(t, e) {
  if (t === e) return !0;
  if (typeof t !== typeof e) return !1;
  if (t && e && typeof t === "object" && typeof e === "object") return Object.keys(e).every(a => On(t[a], e[a]));
  return !1;
}
var $y = Object.prototype.hasOwnProperty;
function Vo(t, e, a = 0) {
  if (t === e) return t;
  if (a > 500) return e;
  let n = Nf(t) && Nf(e);
  if (!n && !(Qo(t) && Qo(e))) return e;
  let l = (n ? t : Object.keys(t)).length,
    s = n ? e : Object.keys(e),
    r = s.length,
    c = n ? Array(r) : {},
    d = 0;
  for (let m = 0; m < r; m++) {
    let h = n ? m : s[m],
      f = t[h],
      g = e[h];
    if (f === g) {
      if (c[h] = f, n ? m < l : $y.call(t, h)) d++;
      continue;
    }
    if (f === null || g === null || typeof f !== "object" || typeof g !== "object") {
      c[h] = g;
      continue;
    }
    let x = Vo(f, g, a + 1);
    if (c[h] = x, x === f) d++;
  }
  return l === r && d === l ? t : c;
}
function mi(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let a in t) if (t[a] !== e[a]) return !1;
  return !0;
}
function Nf(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function Qo(t) {
  if (!kf(t)) return !1;
  let e = t.constructor;
  if (e === void 0) return !0;
  let a = e.prototype;
  if (!kf(a)) return !1;
  if (!a.hasOwnProperty("isPrototypeOf")) return !1;
  if (Object.getPrototypeOf(t) !== Object.prototype) return !1;
  return !0;
}
function kf(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Tf(t) {
  return new Promise(e => {
    ia.setTimeout(e, t);
  });
}
function pl(t, e, a) {
  if (typeof a.structuralSharing === "function") return a.structuralSharing(t, e);else if (a.structuralSharing !== !1) return Vo(t, e);
  return e;
}
function Zo(t) {
  return t;
}
function Mf(t, e, a = 0) {
  let n = [...t, e];
  return a && n.length > a ? n.slice(1) : n;
}
function zf(t, e, a = 0) {
  let n = [e, ...t];
  return a && n.length > a ? n.slice(0, -1) : n;
}
var Ya = Symbol();
function Ls(t, e) {
  if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
  if (!t.queryFn || t.queryFn === Ya) return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
  return t.queryFn;
}
function pi(t, e) {
  if (typeof t === "function") return t(...e);
  return !!t;
}
function Gf(t, e, a) {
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
  let t = () => Yo;
  return {
    isServer() {
      return t();
    },
    setIsServer(e) {
      t = e;
    }
  };
})();
function hl() {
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
var Rf = Df;
function Py() {
  let t = [],
    e = 0,
    a = r => {
      r();
    },
    n = r => {
      r();
    },
    i = Rf,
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
var W = Py();
var tb = class extends De {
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
  hi = new tb();
function eb(t) {
  return Math.min(1000 * 2 ** t, 30000);
}
function Io(t) {
  return (t ?? "online") === "online" ? hi.isOnline() : !0;
}
var js = class extends Error {
  constructor(t) {
    super("CancelledError");
    this.revert = t?.revert, this.silent = t?.silent;
  }
};
function Ks(t) {
  let e = !1,
    a = 0,
    n,
    i = hl(),
    l = () => i.status !== "pending",
    s = A => {
      if (!l()) {
        let b = new js(A);
        f(b), t.onCancel?.(b);
      }
    },
    r = () => {
      e = !0;
    },
    c = () => {
      e = !1;
    },
    d = () => fi.isFocused() && (t.networkMode === "always" || hi.isOnline()) && t.canRun(),
    m = () => Io(t.networkMode) && t.canRun(),
    h = A => {
      if (!l()) n?.(), i.resolve(A);
    },
    f = A => {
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
      Promise.resolve(A).then(h).catch(u => {
        if (l()) return;
        let p = t.retry ?? (sa.isServer() ? 0 : 3),
          y = t.retryDelay ?? eb,
          w = typeof y === "function" ? y(a, u) : y,
          C = p === !0 || typeof p === "number" && a < p || typeof p === "function" && p(a, u);
        if (e || !C) {
          f(u);
          return;
        }
        a++, t.onFail?.(a, u), Tf(w).then(() => d() ? void 0 : g()).then(() => {
          if (e) f(u);else x();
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
    canStart: m,
    start: () => {
      if (m()) x();else g().then(x);
      return i;
    }
  };
}
var Qs = class {
  #t;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    if (this.clearGcTimeout(), fl(this.gcTime)) this.#t = ia.setTimeout(() => {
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
function Ff(t) {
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
          let m = !1,
            h = x => {
              Gf(x, () => e.signal, () => m = !0);
            },
            f = Ls(e.options, e.fetchOptions),
            g = async (x, A, b) => {
              if (m) return Promise.reject(e.signal.reason);
              if (A == null && x.pages.length) return Promise.resolve(x);
              let p = (() => {
                  let S = {
                    client: e.client,
                    queryKey: e.queryKey,
                    pageParam: A,
                    direction: b ? "backward" : "forward",
                    meta: e.options.meta
                  };
                  return h(S), S;
                })(),
                y = await f(p),
                {
                  maxPages: w
                } = e.options,
                C = b ? zf : Mf;
              return {
                pages: C(x.pages, y, w),
                pageParams: C(x.pageParams, A, w)
              };
            };
          if (i && l.length) {
            let x = i === "backward",
              A = x ? ab : Uf,
              b = {
                pages: l,
                pageParams: s
              },
              u = A(n, b);
            r = await g(b, u, x);
          } else {
            let x = t ?? l.length;
            do {
              let A = c === 0 ? s[0] ?? n.initialPageParam : Uf(n, r);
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
function Uf(t, {
  pages: e,
  pageParams: a
}) {
  let n = e.length - 1;
  return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
}
function ab(t, {
  pages: e,
  pageParams: a
}) {
  return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
}
var Lf = class extends Qs {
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
    this.#s = !1, this.#r = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#l = t.client, this.#n = this.#l.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#e = qf(this.options), this.state = t.state ?? this.#e, this.scheduleGc();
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
      let e = qf(this.options);
      if (e.data !== void 0) this.setState(Hf(e.data, e.dataUpdatedAt)), this.#e = e;
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") this.#n.remove(this);
  }
  setData(t, e) {
    let a = pl(this.state.data, t, this.options);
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
    return this.#i?.cancel(t), e ? e.then(yt).catch(yt) : Promise.resolve();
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
    return this.observers.some(t => ee(t.options.enabled, this) !== !1);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) return !this.isActive();
    return this.options.queryFn === Ya || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    if (this.getObserversCount() > 0) return this.observers.some(t => Ze(t.options.staleTime, this) === "static");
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
    return !Fs(this.state.dataUpdatedAt, t);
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
        let c = Ls(this.options, e),
          m = (() => {
            let h = {
              client: this.#l,
              queryKey: this.queryKey,
              meta: this.meta
            };
            return n(h), h;
          })();
        if (this.#s = !1, this.options.persister) return this.options.persister(c, m, this);
        return c(m);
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
    if ((this.#t === "infinite" ? Ff(this.options.pages) : this.options.behavior)?.onFetch(s, this), this.#a = this.state, this.state.fetchStatus === "idle" || this.state.fetchMeta !== s.fetchOptions?.meta) this.#o({
      type: "fetch",
      meta: s.fetchOptions?.meta
    });
    this.#i = Ks({
      initialPromise: e?.initialPromise,
      fn: s.fetchFn,
      onCancel: c => {
        if (c instanceof js && c.revert) this.setState({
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
      if (c instanceof js) {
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
            ...Wo(a.data, this.options),
            fetchMeta: t.meta ?? null
          };
        case "success":
          let n = {
            ...a,
            ...Hf(t.data, t.dataUpdatedAt),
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
function Wo(t, e) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Io(e.networkMode) ? "fetching" : "paused",
    ...(t === void 0 && {
      error: null,
      status: "pending"
    })
  };
}
function Hf(t, e) {
  return {
    data: t,
    dataUpdatedAt: e ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function qf(t) {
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
var Jo = class extends De {
  constructor(t, e) {
    super();
    this.options = e, this.#t = t, this.#s = null, this.#r = hl(), this.bindMethods(), this.setOptions(e);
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
      if (this.#e.addObserver(this), jf(this.#e, this.options)) this.#m();else this.updateResult();
      this.#b();
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) this.destroy();
  }
  shouldFetchOnReconnect() {
    return Xo(this.#e, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return Xo(this.#e, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set(), this.#A(), this.#x(), this.#e.removeObserver(this);
  }
  setOptions(t) {
    let e = this.options,
      a = this.#e;
    if (this.options = this.#t.defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof ee(this.options.enabled, this.#e) !== "boolean") throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
    if (this.#w(), this.#e.setOptions(this.options), e._defaulted && !mi(this.options, e)) this.#t.getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: this.#e,
      observer: this
    });
    let n = this.hasListeners();
    if (n && Kf(this.#e, a, this.options, e)) this.#m();
    if (this.updateResult(), n && (this.#e !== a || ee(this.options.enabled, this.#e) !== ee(e.enabled, this.#e) || Ze(this.options.staleTime, this.#e) !== Ze(e.staleTime, this.#e))) this.#g();
    let i = this.#v();
    if (n && (this.#e !== a || ee(this.options.enabled, this.#e) !== ee(e.enabled, this.#e) || i !== this.#c)) this.#y(i);
  }
  getOptimisticResult(t) {
    let e = this.#t.getQueryCache().build(this.#t, t),
      a = this.createResult(e, t);
    if (ib(this, a)) this.#n = a, this.#i = this.options, this.#l = this.#e.state;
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
    if (!t?.throwOnError) e = e.catch(yt);
    return e;
  }
  #g() {
    this.#A();
    let t = Ze(this.options.staleTime, this.#e);
    if (sa.isServer() || this.#n.isStale || !fl(t)) return;
    let a = Fs(this.#n.dataUpdatedAt, t) + 1;
    this.#d = ia.setTimeout(() => {
      if (!this.#n.isStale) this.updateResult();
    }, a);
  }
  #v() {
    return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(this.#e) : this.options.refetchInterval) ?? !1;
  }
  #y(t) {
    if (this.#x(), this.#c = t, sa.isServer() || ee(this.options.enabled, this.#e) === !1 || !fl(this.#c) || this.#c === 0) return;
    this.#f = ia.setInterval(() => {
      if (this.options.refetchIntervalInBackground || fi.isFocused()) this.#m();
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
      m = {
        ...d
      },
      h = !1,
      f;
    if (e._optimisticResults) {
      let k = this.hasListeners(),
        z = !k && jf(t, e),
        M = k && Kf(t, a, e, n);
      if (z || M) m = {
        ...m,
        ...Wo(d.data, t.options)
      };
      if (e._optimisticResults === "isRestoring") m.fetchStatus = "idle";
    }
    let {
      error: g,
      errorUpdatedAt: x,
      status: A
    } = m;
    f = m.data;
    let b = !1;
    if (e.placeholderData !== void 0 && f === void 0 && A === "pending") {
      let k;
      if (i?.isPlaceholderData && e.placeholderData === s?.placeholderData) k = i.data, b = !0;else k = typeof e.placeholderData === "function" ? e.placeholderData(this.#p?.state.data, this.#p) : e.placeholderData;
      if (k !== void 0) A = "success", f = pl(i?.data, k, e), h = !0;
    }
    if (e.select && f !== void 0 && !b) if (i && f === l?.data && e.select === this.#u) f = this.#o;else try {
      this.#u = e.select, f = e.select(f), f = pl(i?.data, f, e), this.#o = f, this.#s = null;
    } catch (k) {
      this.#s = k;
    }
    if (this.#s) g = this.#s, f = this.#o, x = Date.now(), A = "error";
    let u = m.fetchStatus === "fetching",
      p = A === "pending",
      y = A === "error",
      w = p && u,
      C = f !== void 0,
      E = {
        status: A,
        fetchStatus: m.fetchStatus,
        isPending: p,
        isSuccess: A === "success",
        isError: y,
        isInitialLoading: w,
        isLoading: w,
        data: f,
        dataUpdatedAt: m.dataUpdatedAt,
        error: g,
        errorUpdatedAt: x,
        failureCount: m.fetchFailureCount,
        failureReason: m.fetchFailureReason,
        errorUpdateCount: m.errorUpdateCount,
        isFetched: t.isFetched(),
        isFetchedAfterMount: m.dataUpdateCount > c.dataUpdateCount || m.errorUpdateCount > c.errorUpdateCount,
        isFetching: u,
        isRefetching: u && !p,
        isLoadingError: y && !C,
        isPaused: m.fetchStatus === "paused",
        isPlaceholderData: h,
        isRefetchError: y && C,
        isStale: $o(t, e),
        refetch: this.refetch,
        promise: this.#r,
        isEnabled: ee(e.enabled, t) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      let k = E.data !== void 0,
        z = E.status === "error" && !k,
        M = U => {
          if (z) U.reject(E.error);else if (k) U.resolve(E.data);
        },
        R = () => {
          let U = this.#r = E.promise = hl();
          M(U);
        },
        j = this.#r;
      switch (j.status) {
        case "pending":
          if (t.queryHash === a.queryHash) M(j);
          break;
        case "fulfilled":
          if (z || E.data !== j.value) R();
          break;
        case "rejected":
          if (!z || E.error !== j.reason) R();
          break;
      }
    }
    return E;
  }
  updateResult() {
    let t = this.#n,
      e = this.createResult(this.#e, this.options);
    if (this.#l = this.#e.state, this.#i = this.options, this.#l.data !== void 0) this.#p = this.#e;
    if (mi(e, t)) return;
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
function nb(t, e) {
  return ee(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && ee(e.retryOnMount, t) === !1);
}
function jf(t, e) {
  return nb(t, e) || t.state.data !== void 0 && Xo(t, e, e.refetchOnMount);
}
function Xo(t, e, a) {
  if (ee(e.enabled, t) !== !1 && Ze(e.staleTime, t) !== "static") {
    let n = typeof a === "function" ? a(t) : a;
    return n === "always" || n !== !1 && $o(t, e);
  }
  return !1;
}
function Kf(t, e, a, n) {
  return (t !== e || ee(n.enabled, t) === !1) && (!a.suspense || t.state.status !== "error") && $o(t, a);
}
function $o(t, e) {
  return ee(e.enabled, t) !== !1 && t.isStaleByTime(Ze(e.staleTime, t));
}
function ib(t, e) {
  if (!mi(t.getCurrentResult(), e)) return !0;
  return !1;
}
var Qf = class extends Qs {
  #t;
  #e;
  #a;
  #n;
  constructor(t) {
    super();
    this.#t = t.client, this.mutationId = t.mutationId, this.#a = t.mutationCache, this.#e = [], this.state = t.state || Po(), this.setOptions(t.options), this.scheduleGc();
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
    this.#n = Ks({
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
function Po() {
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
var gl = class extends De {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Set(), this.#e = new Map(), this.#a = 0;
  }
  #t;
  #e;
  #a;
  build(t, e, a) {
    let n = new Qf({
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
    let e = Ys(t);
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
      let e = Ys(t);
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
    let e = Ys(t);
    if (typeof e === "string") {
      let n = this.#e.get(e)?.find(i => i.state.status === "pending");
      return !n || n === t;
    } else return !0;
  }
  runNext(t) {
    let e = Ys(t);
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
    return this.getAll().find(a => qs(e, a));
  }
  findAll(t = {}) {
    return this.getAll().filter(e => qs(t, e));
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
    return W.batch(() => Promise.all(t.map(e => e.continue().catch(yt))));
  }
};
function Ys(t) {
  return t.options.scope?.id;
}
var tc = class extends De {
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
    if (this.options = this.#t.defaultMutationOptions(t), !mi(this.options, e)) this.#t.getMutationCache().notify({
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
    let t = this.#a?.state ?? Po();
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
var vl = class extends De {
  constructor(t = {}) {
    super();
    this.config = t, this.#t = new Map();
  }
  #t;
  build(t, e, a) {
    let n = e.queryKey,
      i = e.queryHash ?? ml(n, e),
      l = this.get(i);
    if (!l) l = new Lf({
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
    return this.getAll().find(a => Hs(e, a));
  }
  findAll(t = {}) {
    let e = this.getAll();
    return Object.keys(t).length > 0 ? e.filter(a => Hs(t, a)) : e;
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
var ec = class {
  #t;
  #e;
  #a;
  #n;
  #l;
  #i;
  #r;
  #s;
  constructor(t = {}) {
    this.#t = t.queryCache || new vl(), this.#e = t.mutationCache || new gl(), this.#a = t.defaultOptions || {}, this.#n = new Map(), this.#l = new Map(), this.#i = 0;
  }
  mount() {
    if (this.#i++, this.#i !== 1) return;
    this.#r = fi.subscribe(async t => {
      if (t) await this.resumePausedMutations(), this.#t.onFocus();
    }), this.#s = hi.subscribe(async t => {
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
    if (t.revalidateIfStale && a.isStaleByTime(Ze(e.staleTime, a))) this.prefetchQuery(e);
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
      s = Of(e, l);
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
    return Promise.all(n).then(yt).catch(yt);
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
        if (!a.throwOnError) l = l.catch(yt);
        return i.state.fetchStatus === "paused" ? Promise.resolve() : l;
      }));
    return Promise.all(n).then(yt);
  }
  fetchQuery(t) {
    let e = this.defaultQueryOptions(t);
    if (e.retry === void 0) e.retry = !1;
    let a = this.#t.build(this, e);
    return a.isStaleByTime(Ze(e.staleTime, a)) ? a.fetch(e) : Promise.resolve(a.state.data);
  }
  prefetchQuery(t) {
    return this.fetchQuery(t).then(yt).catch(yt);
  }
  fetchInfiniteQuery(t) {
    return t._type = "infinite", this.fetchQuery(t);
  }
  prefetchInfiniteQuery(t) {
    return this.fetchInfiniteQuery(t).then(yt).catch(yt);
  }
  ensureInfiniteQueryData(t) {
    return t._type = "infinite", this.ensureQueryData(t);
  }
  resumePausedMutations() {
    if (hi.isOnline()) return this.#e.resumePausedMutations();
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
      if (On(t, n.queryKey)) Object.assign(a, n.defaultOptions);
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
      if (On(t, n.mutationKey)) Object.assign(a, n.defaultOptions);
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
    if (!e.queryHash) e.queryHash = ml(e.queryKey, e);
    if (e.refetchOnReconnect === void 0) e.refetchOnReconnect = e.networkMode !== "always";
    if (e.throwOnError === void 0) e.throwOnError = !!e.suspense;
    if (!e.networkMode && e.persister) e.networkMode = "offlineFirst";
    if (e.queryFn === Ya) e.enabled = !1;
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
var lb = Symbol.for("react.strict_mode");
var sb = Symbol.for("react.consumer"),
  rb = Symbol.for("react.context");
var Yf = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  ob = Object.assign,
  Vf = {};
function yl(t, e, a) {
  this.props = t, this.context = e, this.refs = Vf, this.updater = a || Yf;
}
yl.prototype.isReactComponent = {};
yl.prototype.setState = function (t, e) {
  if (typeof t !== "object" && typeof t !== "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, t, e, "setState");
};
yl.prototype.forceUpdate = function (t) {
  this.updater.enqueueForceUpdate(this, t, "forceUpdate");
};
function Zf() {}
Zf.prototype = yl.prototype;
function If(t, e, a) {
  this.props = t, this.context = e, this.refs = Vf, this.updater = a || Yf;
}
var ac = If.prototype = new Zf();
ac.constructor = If;
ob(ac, yl.prototype);
ac.isPureReactComponent = !0;
var Va = {
  H: null,
  A: null,
  T: null,
  S: null
};
var nc = lb;
var Vs = Va;
var va = function (t) {
  return t = {
    $$typeof: rb,
    _currentValue: t,
    _currentValue2: t,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  }, t.Provider = t, t.Consumer = {
    $$typeof: sb,
    _context: t
  }, t;
};
var Ne = function (t, e) {
    return Va.H.useCallback(t, e);
  },
  ya = function (t) {
    return Va.H.useContext(t);
  };
var et = function (t, e) {
  return Va.H.useEffect(t, e);
};
var Tn = function (t, e) {
  return Va.H.useMemo(t, e);
};
var Ct = function (t) {
    return Va.H.useRef(t);
  },
  T = function (t) {
    return Va.H.useState(t);
  },
  gi = function (t, e, a) {
    return Va.H.useSyncExternalStore(t, e, a);
  };
var ic = "19.2.5";
var cb = Symbol.for("react.transitional.element"),
  ub = Symbol.for("react.fragment");
function Wf(t, e, a) {
  var n = null;
  if (a !== void 0 && (n = "" + a), e.key !== void 0 && (n = "" + e.key), "key" in e) {
    a = {};
    for (var i in e) i !== "key" && (a[i] = e[i]);
  } else a = e;
  return e = a.ref, {
    $$typeof: cb,
    type: t,
    key: n,
    ref: e !== void 0 ? e : null,
    props: a
  };
}
var $t = ub,
  o = Wf,
  v = Wf;
var lc = va(void 0),
  ge = t => {
    let e = ya(lc);
    if (t) return t;
    if (!e) throw Error("No QueryClient set, use QueryClientProvider to set one");
    return e;
  },
  sc = ({
    client: t,
    children: e
  }) => (et(() => (t.mount(), () => {
    t.unmount();
  }), [t]), o(lc.Provider, {
    value: t,
    children: e
  }));
function db() {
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
var fb = va(db()),
  Xf = () => ya(fb);
var Jf = (t, e, a) => {
    let n = a?.state.error && typeof t.throwOnError === "function" ? pi(t.throwOnError, [a.state.error, a]) : t.throwOnError;
    if (t.suspense || t.experimental_prefetchInRender || n) {
      if (!e.isReset()) t.retryOnMount = !1;
    }
  },
  $f = t => {
    et(() => {
      t.clearReset();
    }, [t]);
  },
  Pf = ({
    result: t,
    errorResetBoundary: e,
    throwOnError: a,
    query: n,
    suspense: i
  }) => t.isError && !e.isReset() && !t.isFetching && n && (i && t.data === void 0 || pi(a, [t.error, n]));
var tm = va(!1),
  em = () => ya(tm),
  Qw = tm.Provider;
var am = t => {
    if (t.suspense) {
      let a = i => i === "static" ? i : Math.max(i ?? 1000, 1000),
        n = t.staleTime;
      if (t.staleTime = typeof n === "function" ? (...i) => a(n(...i)) : a(n), typeof t.gcTime === "number") t.gcTime = Math.max(t.gcTime, 1000);
    }
  },
  nm = (t, e) => t.isLoading && t.isFetching && !e,
  im = (t, e) => t?.suspense && e.isPending,
  rc = (t, e, a) => e.fetchOptimistic(t).catch(() => {
    a.clearReset();
  });
function lm(t, e, a) {
  let n = em(),
    i = Xf(),
    l = ge(a),
    s = l.defaultQueryOptions(t);
  l.getDefaultOptions().queries?._experimental_beforeQuery?.(s);
  let r = l.getQueryCache().get(s.queryHash);
  s._optimisticResults = n ? "isRestoring" : "optimistic", am(s), Jf(s, i, r), $f(i);
  let c = !l.getQueryCache().get(s.queryHash),
    [d] = T(() => new e(l, s)),
    m = d.getOptimisticResult(s),
    h = !n && t.subscribed !== !1;
  if (gi(Ne(f => {
    let g = h ? d.subscribe(W.batchCalls(f)) : yt;
    return d.updateResult(), g;
  }, [d, h]), () => d.getCurrentResult(), () => d.getCurrentResult()), et(() => {
    d.setOptions(s);
  }, [s, d]), im(s, m)) throw rc(s, d, i);
  if (Pf({
    result: m,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: r,
    suspense: s.suspense
  })) throw m.error;
  if (l.getDefaultOptions().queries?._experimental_afterQuery?.(s, m), s.experimental_prefetchInRender && !sa.isServer() && nm(m, n)) (c ? rc(s, d, i) : r?.promise)?.catch(yt).finally(() => {
    d.updateResult();
  });
  return !s.notifyOnChangeProps ? d.trackResult(m) : m;
}
function mt(t, e) {
  return lm(t, Jo, e);
}
function Kt(t, e) {
  let a = ge(e),
    [n] = T(() => new tc(a, t));
  et(() => {
    n.setOptions(t);
  }, [n, t]);
  let i = gi(Ne(s => n.subscribe(W.batchCalls(s)), [n]), () => n.getCurrentResult(), () => n.getCurrentResult()),
    l = Ne((s, r) => {
      n.mutate(s, r).catch(yt);
    }, [n]);
  if (i.error && pi(n.options.throwOnError, [i.error])) throw i.error;
  return {
    ...i,
    mutate: l,
    mutateAsync: i.mutate
  };
}
var sm, rm;
function oc(t) {
  rm = t;
}
function mb(t) {
  if (t !== null && typeof t === "object" && t.name === "SpaceActionError") {
    let e = t.message;
    if (typeof e === "string" && e.length > 0) return e;
  }
  return "Something went wrong. Please try again.";
}
function om(t) {
  if (typeof document > "u" || document.body === null) return;
  let e = mb(t),
    a;
  try {
    a = rm?.(t, e);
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
  n.textContent = a ?? e, n.hidden = !1, clearTimeout(sm), sm = setTimeout(() => {
    if (n !== null) n.hidden = !0;
  }, 6000);
}
var um = ["light", "dark"],
  pb = ["blue", "green", "red", "purple", "pink", "orange", "monochrome"];
function cc(t, e) {
  return typeof e === "string" && t.includes(e);
}
function hb(t) {
  if (t == null || typeof t !== "object") return null;
  let e = t;
  if (e.type !== "hatch:space:theme" || e.version !== 1) return null;
  if (!cc(um, e.colorScheme) || !cc(pb, e.accentColor)) return null;
  return {
    colorScheme: e.colorScheme,
    accentColor: e.accentColor
  };
}
function uc(t) {
  let e = t.dataset.hatchColorScheme,
    a = cc(um, e) ? e === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  t.classList.toggle("dark", a);
}
function gb(t, e) {
  e.dataset.hatchColorScheme = t.colorScheme, e.dataset.hatchAccent = t.accentColor, uc(e);
}
var cm = !1;
function dm() {
  if (cm || typeof window > "u") return;
  let t = document.documentElement;
  if (!t.hasAttribute("data-hatch-host-theme")) return;
  if (cm = !0, window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => uc(t)), window.parent !== window) window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    let a = hb(e.data);
    if (a == null) return;
    gb(a, t);
  });
  uc(t);
}
var fm = !1;
function vb(t) {
  let e = t;
  while (e) {
    if (parseFloat(window.getComputedStyle(e).opacity) === 0) return !0;
    e = e.parentElement;
  }
  return !1;
}
function bl(t) {
  if (!(t instanceof HTMLElement) || !t.isConnected) return !1;
  if (t.closest('[aria-hidden="true"], [inert]') !== null) return !1;
  let e = window.getComputedStyle(t);
  if (e.display === "none" || e.visibility === "hidden" || vb(t)) return !1;
  let a = t.getBoundingClientRect();
  return a.width >= 1 && a.height >= 1;
}
function Zs(t) {
  return t === "hidden" || t === "clip" || t === "auto" || t === "scroll";
}
function yb(t) {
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
function dc(t) {
  if (!(t instanceof HTMLDialogElement) || !t.open) return !1;
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
function bb(t) {
  let e = t.getBoundingClientRect(),
    a = 0,
    n = 0,
    {
      innerWidth: i,
      innerHeight: l
    } = window;
  if (!dc(t)) {
    let s = window.getComputedStyle(t).position === "fixed",
      r = t.parentElement;
    while (r && r !== document.body && r !== document.documentElement) {
      let c = window.getComputedStyle(r),
        d = dc(r);
      if (s) {
        if (d) break;
        if (!yb(c)) {
          r = r.parentElement;
          continue;
        }
        s = !1;
      }
      if (Zs(c.overflowX) || Zs(c.overflowY)) {
        let m = r.getBoundingClientRect();
        if (Zs(c.overflowX)) a = Math.max(a, m.left), i = Math.min(i, m.right);
        if (Zs(c.overflowY)) n = Math.max(n, m.top), l = Math.min(l, m.bottom);
      }
      if (d) break;
      if (c.position === "fixed") s = !0;
      r = r.parentElement;
    }
  }
  if (i <= a || l <= n) return !1;
  return e.right > a && e.left < i && e.bottom > n && e.top < l;
}
function vi(t) {
  return bl(t) && bb(t);
}
function mm(t) {
  if (!vi(t)) return !1;
  return window.getComputedStyle(t).pointerEvents !== "none";
}
function hm(t) {
  if (!bl(t)) return !1;
  if (window.getComputedStyle(t).pointerEvents === "none") return !1;
  if (t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true") return !1;
  return !0;
}
function Ab(t) {
  return t.hasAttribute("data-base-ui-focusable") || t.hasAttribute("data-floating-ui-focusable") || t.hasAttribute("data-popup") || t.closest("[data-base-ui-portal], [data-floating-ui-portal]") !== null || t.querySelector("[data-base-ui-focusable], [data-floating-ui-focusable]") !== null;
}
function fc(t) {
  if (!mm(t) || Ab(t)) return !1;
  if (t instanceof HTMLDialogElement) {
    if (!dc(t)) return !1;
  } else if (t.getAttribute("aria-modal") !== "true") return !1;
  let e = t.getBoundingClientRect();
  if (e.width < 140 || e.height < 64) return !1;
  let a = Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (a.length > 0 && !a.some(mm)) return !1;
  return !0;
}
function xb() {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]')).filter(fc);
}
function gm(t) {
  return Array.from(t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(bl);
}
function pm(t) {
  let e = document.activeElement;
  if (t.contains(e)) return;
  let a = t.querySelector("[autofocus]");
  if (a && bl(a)) {
    a.focus();
    return;
  }
  let n = gm(t).filter(hm),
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
function wb(t) {
  if (!fc(t) || t instanceof HTMLDialogElement) return;
  let e = t.querySelector('[data-dismiss="modal"]');
  if (e && bl(e)) e.click();
}
function vm() {
  if (fm || typeof window > "u" || typeof document > "u") return;
  fm = !0;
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
      for (let u of Array.from(A.labels)) if (vi(u) && !u.contains(A)) u.dataset.hatchFocusVisible = "1", n.push(u);
    },
    r = A => {
      s(A.target);
      let b = document.activeElement;
      if (b instanceof HTMLElement && b !== document.body && b !== document.documentElement && b.closest('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"], dialog[open], [aria-modal="true"]') === null) a = b;
    },
    c = A => {
      let b = A.target;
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
      let A = xb(),
        b = new Set(A);
      for (let y = e.length - 1; y >= 0; y--) {
        let w = e[y];
        if (!w) continue;
        if (!b.has(w.element)) {
          e.splice(y, 1);
          let C = document.activeElement;
          if ((!C || C === document.body || C === document.documentElement || !C.isConnected) && w.opener && hm(w.opener)) w.opener.focus({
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
          if (fc(y)) pm(y);
        });
      }
      (y => {
        let w = window.innerHeight;
        if (w < 200) return;
        let C = new Set();
        for (let S of y) {
          let E = S.classList.contains("fixed") ? Array.from(S.children).find(R => R instanceof HTMLElement && R.matches("div, form, section, article") && !R.classList.contains("absolute") && R.getAttribute("aria-hidden") !== "true" && vi(R)) : S;
          if (!E) continue;
          if (C.add(E), E.dataset.hatchDialogScroll === "1") delete E.dataset.hatchDialogScroll;
          let z = window.getComputedStyle(E);
          if (!(z.overflowY === "auto" || z.overflowY === "scroll") && E.getBoundingClientRect().height > w + 2) E.dataset.hatchDialogScroll = "1";
        }
        for (let S of Array.from(document.querySelectorAll('[data-hatch-dialog-scroll="1"]'))) if (S instanceof HTMLElement && !C.has(S)) delete S.dataset.hatchDialogScroll;
      })(A);
    },
    m = () => {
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
    h = () => {
      let A = new Set();
      for (let b of Array.from(document.querySelectorAll("table"))) {
        if (!(b instanceof HTMLTableElement) || !b.isConnected || !vi(b)) continue;
        let u = b.parentElement;
        if (!(u instanceof HTMLElement) || u === document.body || u === document.documentElement || A.has(u)) continue;
        if (u.dataset.hatchTableScroll === "1") delete u.dataset.hatchTableScroll;
        let y = window.getComputedStyle(u);
        if (!(y.overflowX === "auto" || y.overflowX === "scroll") && b.scrollWidth > u.clientWidth + 2) u.dataset.hatchTableScroll = "1", A.add(u);
      }
      for (let b of Array.from(document.querySelectorAll('[data-hatch-table-scroll="1"]'))) if (b instanceof HTMLElement && !A.has(b)) delete b.dataset.hatchTableScroll;
    },
    f = () => {
      if (i) return;
      i = !0, window.requestAnimationFrame(() => {
        i = !1, d(), m(), h();
      });
    };
  window.addEventListener("resize", f, {
    passive: !0
  }), document.addEventListener("keydown", A => {
    if (A.key !== "Tab") return;
    d();
    let b = e[e.length - 1];
    if (!b || !vi(b.element)) return;
    let u = b.element,
      p = gm(u),
      y = p[0],
      w = p[p.length - 1];
    if (!y || !w) {
      A.preventDefault(), pm(u);
      return;
    }
    let C = document.activeElement;
    if (!C || !u.contains(C) || C === u) A.preventDefault(), (A.shiftKey ? w : y).focus();else if (A.shiftKey && C === y) A.preventDefault(), w.focus();else if (!A.shiftKey && C === w) A.preventDefault(), y.focus();
  }, !0), document.addEventListener("keydown", A => {
    if (A.key !== "Escape" || A.defaultPrevented) return;
    d();
    let b = e[e.length - 1];
    if (!b || !vi(b.element)) return;
    let u = b.element;
    window.setTimeout(() => {
      wb(u), d();
    }, 0);
  }, !1);
  let g = new MutationObserver(() => {
      f();
    }),
    x = () => {
      if (!document.body) return;
      g.observe(document.body, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["open", "hidden", "aria-hidden", "style", "class", "data-state"]
      }), d(), m(), h();
    };
  if (document.body) x();else document.addEventListener("DOMContentLoaded", x, {
    once: !0
  });
}
class mc extends vl {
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
    if (e.queryFn === void 0 || e.queryFn === Ya || l === !1) return n;
    if ((typeof e.initialData === "function" ? e.initialData() : e.initialData) !== void 0) return i.coversInitialData = !0, n.invalidate(), n;
    return this.remove(n), super.build(t, e, a);
  }
}
function ym(t) {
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
    message: Cb(n)
  }));
}
function bm(t) {
  return [...new Set(t.map(e => e.message))].join(`
`);
}
function Cb(t) {
  let e = typeof t.message === "string" ? t.message.trim() : "";
  return e.length === 0 ? "This value is invalid." : e;
}
var pc = 15000,
  Am = 300000,
  Sb = 2000,
  Eb = new Set([401, 403, 404]);
function xm(t) {
  let e = null,
    a = !1,
    n = null,
    i = null,
    l = !1,
    s = !1,
    r = null,
    c = 0,
    d = null,
    m = new Set(),
    h = w => {
      for (let C of [...m]) C(w);
    },
    f = () => typeof document > "u" || document.visibilityState !== "hidden",
    g = () => {
      if (d != null) clearTimeout(d), d = null;
      if (a || m.size === 0 || !f()) return;
      d = setTimeout(() => {
        d = null, y().finally(g);
      }, n ?? pc);
    },
    x = w => {
      n = null, l = !0;
      let C = w.present.map(({
          since_ms: R,
          ...j
        }) => ({
          ...j,
          sinceMs: R
        })),
        S = {
          you: w.you,
          host: w.host,
          present: C
        },
        E = e,
        k = E != null && JSON.stringify(E) === JSON.stringify(S);
      if (!k) e = S;
      i = w.cursor;
      let z = [];
      if (E != null) {
        let R = new Map(E.present.map(U => [U.id, U])),
          j = new Map(C.map(U => [U.id, U]));
        for (let U of C) if (!R.has(U.id)) z.push({
          type: "join",
          person: U
        });
        for (let U of E.present) if (!j.has(U.id)) z.push({
          type: "leave",
          person: U
        });
      }
      let M = w.resync === !0 || s;
      s = !1;
      for (let R of w.changes) {
        if (R.call_id != null && t.isKnownCall(R.call_id)) continue;
        M = !0, z.push({
          type: "change",
          by: R.by,
          atMs: R.at_ms
        });
      }
      if (M) t.refresh();
      if (z.length === 0 && !k) h();
      for (let R of z) h(R);
    },
    A = () => (a = !0, e = null, h(), null),
    b = () => {
      if (n = Math.min((n ?? pc) * 2, Am), c = Date.now() + n, i = null, s = l, e != null) e = null, h();
      return null;
    },
    u = w => (n = Math.min(Math.max((n ?? pc) * 2, w ?? 0), Am), c = Date.now() + n, e),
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
      if (S.ok && E?.ok !== !0) return A();
      if (!S.ok) {
        let k = E?.error?.code;
        if (k === "peer_operation_unavailable") return b();
        if (S.status === 429 || S.status >= 500) return u(hc(S));
        if (typeof k !== "string") return e;
        if (Eb.has(S.status)) return l ? b() : A();
        return e;
      }
      return x(E?.result), e;
    },
    y = () => {
      if (a) return Promise.resolve(null);
      if (r == null && Date.now() < c) return Promise.resolve(e);
      return r ??= p().catch(() => e).finally(() => {
        r = null, c = Math.max(c, Date.now() + Sb);
      }), r;
    };
  if (typeof document < "u") document.addEventListener("visibilitychange", () => {
    if (m.size > 0 && f()) y().finally(g);else g();
  });
  return {
    get: y,
    current: () => e,
    subscribe(w) {
      if (m.add(w), m.size === 1) y().finally(g);
      return () => {
        m.delete(w), g();
      };
    }
  };
}
function hc(t) {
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
var Bb = new Set([400, 401, 403, 404, 409, 413, 415, 422]),
  _b = 3,
  Db = 1000,
  wm = 30000,
  bc = !0;
function Nb(t, e) {
  if (e instanceof ba && Bb.has(e.status)) return !1;
  return e instanceof ba && e.retrySafe && t < _b;
}
function kb(t, e) {
  let a = Math.min(wm, Db * 2 ** t);
  return (e instanceof ba && e.retryAfterMs != null ? Math.min(wm, Math.max(0, e.retryAfterMs)) : 0) + Math.random() * a;
}
var Al = new mc(),
  ve = new ec({
    queryCache: Al,
    mutationCache: new gl({
      onSuccess: (t, e, a, n) => {
        if (n.meta?.skipAutoInvalidate === !0) return;
        if (n.options.onSuccess === void 0 && n.options.onSettled === void 0) Um("all"), wl();else wl({
          refetchType: "none"
        });
      },
      onError: (t, e, a, n) => {
        if (bc && n.options.onError === void 0 && n.options.onSettled === void 0) om(t);
      }
    }),
    defaultOptions: {
      queries: {
        retry: Nb,
        retryDelay: kb,
        staleTime: 30000,
        refetchOnWindowFocus: !1,
        persister: Al.startRead,
        networkMode: "online"
      }
    }
  });
ve.getMutationCache().subscribe(t => {
  if (t.type === "updated" && t.action.type === "success" && t.mutation.meta?.skipAutoInvalidate !== !0) Al.dropUnused();
});
var Cm = "__hatchAuditSettle";
function Ob(t = ve) {
  if (typeof window > "u") return;
  let e = window;
  if (typeof e[Cm] === "function") return;
  e[Cm] = () => t.isFetching() + t.isMutating();
}
Ob();
dm();
vm();
var Tb = "hatch:space:query-invalidated",
  Mb = "hatch:space-action-auth-refresh-required",
  zb = "hatch:space-action-auth-refresh-result",
  Gb = "hatch:space-unavailable",
  zm = "space_unavailable",
  Rb = ["notary_missing", "notary_expired", "notary_invalid", "credential_stale"],
  Ub = 1e4,
  Gm = 1000,
  Rm = 30000,
  Fb = 30000;
function Hb(t) {
  return typeof t === "object" && t != null && t.type === Tb;
}
function qb(t) {
  return Rb.includes(t);
}
function Lb(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return qb(e.code);
}
function Sm(t) {
  if (typeof t !== "object" || t == null) return !1;
  let e = t.error;
  if (typeof e !== "object" || e == null) return !1;
  return e.code === zm;
}
function Em(t, e) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Mb,
    reason: t,
    requestId: e
  }, "*"), !0;
}
function jb(t) {
  if (typeof window > "u" || window.parent === window) return !1;
  return window.parent.postMessage({
    type: Gb,
    reason: zm,
    actionCallId: t
  }, "*"), !0;
}
function Kb(t, e) {
  return typeof t === "object" && t != null && t.type === zb && t.requestId === e;
}
function Qb() {
  return `refresh-${qm()}`;
}
function Yb(t) {
  let e = Qb(),
    a = typeof window > "u" ? null : window;
  if (a == null || a.parent === a || typeof a.addEventListener !== "function" || typeof a.removeEventListener !== "function") return Em(t, e), Promise.reject(Error("space action auth refresh is unavailable"));
  return new Promise((n, i) => {
    let l = a.setTimeout(() => {
        s(), i(Error("space action auth refresh timed out"));
      }, Ub),
      s = () => {
        a.clearTimeout(l), a.removeEventListener("message", r);
      },
      r = c => {
        if (c.source !== a.parent) return;
        if (!Kb(c.data, e)) return;
        if (s(), c.data.ok === !0) {
          n(c.data);
          return;
        }
        let d = typeof c.data.error === "string" && c.data.error.length > 0 ? c.data.error : "space action auth refresh failed";
        i(Error(d));
      };
    if (a.addEventListener("message", r), !Em(t, e)) s(), i(Error("space action auth refresh is unavailable"));
  });
}
function Vb(t, e) {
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
function Zb(t) {
  let e = t.payload?.queryKeys;
  if (!Array.isArray(e)) return null;
  return e.filter(a => Array.isArray(a));
}
var yi = new Map(),
  Ws = new Map(),
  gc = !1,
  xl = [];
function Cl() {
  return Date.now();
}
function Ac(t) {
  let e = t - Fb;
  while (!0) {
    let a = xl[0];
    if (a == null || a.tsMs >= e) break;
    xl.shift();
  }
}
function Ib(t, e) {
  if (Object.is(t, e)) return !0;
  try {
    return JSON.stringify(t) === JSON.stringify(e);
  } catch {
    return !1;
  }
}
function Bm(t, e) {
  if (e.length > t.length) return !1;
  return e.every((a, n) => Ib(a, t[n]));
}
function Wb(t, e) {
  return Bm(t, e) || Bm(e, t);
}
function Xb(t) {
  let [e] = t;
  if (e == null) return "all";
  if (Array.isArray(e)) return e;
  if (typeof e === "object" && e != null && "queryKey" in e && Array.isArray(e.queryKey)) return e.queryKey;
  return "all";
}
function Um(t) {
  let e = Cl();
  Ac(e), xl.push({
    target: t,
    tsMs: e
  });
}
function _m(t, e) {
  let a = Cl();
  return Ac(a), xl.some(n => n.tsMs >= e && (n.target === "all" || Wb(t, n.target)));
}
function Dm(t) {
  let e = Cl();
  return Ac(e), xl.some(a => a.tsMs >= t);
}
function Jb(t) {
  let e = Cl();
  if (yi.set(t, e), typeof window > "u") return;
  window.setTimeout(() => {
    if (yi.get(t) === e) yi.delete(t);
  }, Rm);
}
function $b(t) {
  let e = Cl();
  for (let [a, n] of Ws) if (e - n > Rm * 2) Ws.delete(a);
  Ws.set(t, e);
}
function Nm(t) {
  if (gc) return;
  gc = !0, ve.cancelQueries(), jb(t);
}
function Is() {
  if (!gc) return;
  throw new ba("Space is no longer available", 404);
}
function Pb(t) {
  let e = t.payload?.originActionCallId;
  return typeof e === "string" && e.length > 0 ? e : null;
}
function t0(t, e, a) {
  let n = a == null ? void 0 : yi.get(a);
  if (n == null) {
    km(t, e);
    return;
  }
  if (_m(e, n)) return;
  window.setTimeout(() => {
    if (_m(e, n)) return;
    km(t, e);
  }, Gm);
}
function e0(t, e) {
  let a = e == null ? void 0 : yi.get(e);
  if (a == null) {
    vc(t);
    return;
  }
  if (Dm(a)) return;
  window.setTimeout(() => {
    if (Dm(a)) return;
    vc(t);
  }, Gm);
}
var wl = ve.invalidateQueries.bind(ve);
ve.invalidateQueries = (...t) => {
  let e = Xb(t);
  if (e != null) Um(e);
  return wl(...t);
};
function km(t, e) {
  if (t === ve) return wl({
    queryKey: e
  });
  return t.invalidateQueries({
    queryKey: e
  });
}
function vc(t) {
  if (t === ve) return wl();
  return t.invalidateQueries();
}
var Om = !1;
function a0(t = ve) {
  if (Om || typeof window > "u") return;
  Om = !0, window.addEventListener("message", e => {
    if (window.parent !== window) {
      if (e.source !== window.parent) return;
    } else if (e.origin !== window.location.origin) return;
    if (!Hb(e.data)) return;
    let a = Pb(e.data);
    if (a != null) $b(a);
    let n = Zb(e.data);
    if (n == null) return;
    if (n.length === 0) {
      e0(t, a);
      return;
    }
    for (let i of n) t0(t, i, a);
  });
}
a0();
var n0 = "./actions";
function i0(t) {
  let e = globalThis.location?.href;
  if (typeof e !== "string" || e.length === 0) return t;
  let a = new URL(e);
  return a.hash = "", a.search = "", new URL(t, a).toString();
}
function Fm(t = {}) {
  let e = t.endpoint ?? i0(n0),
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
          meta: m
        }) => m?.skipAutoInvalidate === !0
      }) > 0;
      if (c?.changedData === !0 && r !== void 0 && !d) Al.recordSave(r);
      return c.data;
    };
  return new Proxy({}, {
    get(l, s) {
      if (typeof s !== "string") return;
      if (s === "then" || s === "catch" || s === "finally") return;
      let r = async c => {
        let d = Al.startingRead ? void 0 : Date.now();
        Is();
        let m = qm();
        Jb(m);
        let h = await n(s, c, e, m);
        if (!h.ok) {
          let f = await Mm(h);
          if (h.status === 404 && Sm(f)) Nm(m), Is();
          if (Lb(f)) {
            let g = await Yb(f.error.code);
            if (!("retrySafe" in f) || f.retrySafe !== !0) throw new ba("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.", 409);
            let x = Vb(e, g.iframeSrc);
            if (x == null) throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);
            Is();
            let A = await n(s, c, x, m);
            if (!A.ok) {
              let b = await Mm(A);
              if (A.status === 404 && Sm(b)) Nm(m), Is();
              throw Tm(s, "failed after auth refresh", A, b);
            }
            return i(A, s, d);
          }
          throw Tm(s, "failed", h, f);
        }
        return i(h, s, d);
      };
      return c => r(c).catch(d => {
        if (!bc || d instanceof ba) throw d;
        throw new ba(yc, 0, void 0, !1, void 0, [], String(d));
      });
    }
  });
}
function Tm(t, e, a, n) {
  let i = ym(n),
    l = u0(t, e, a.status, n);
  return new ba(!bc ? o0(n, l) : i.length > 0 ? bm(i) : c0(a.status, n), a.status, hc(a), l0(n), wc(n), i, l);
}
function l0(t) {
  return t !== null && typeof t === "object" && "retrySafe" in t && t.retrySafe === !0;
}
var s0 = "Something went wrong. Please try again.",
  r0 = "The app is busy right now. Please try again in a moment.",
  yc = "The app could not confirm the result. Reload to check your changes before trying again.",
  xc = new Set(["view_only", "peer_artifact_view_only", "storage_quota_exceeded"]);
function o0(t, e) {
  let a = Hm(t),
    n = wc(t);
  return n !== void 0 && xc.has(n) && a !== void 0 && a.length > 0 ? a : e;
}
function c0(t, e) {
  let a = Hm(e),
    n = wc(e);
  if (n !== void 0 && xc.has(n) && a !== void 0 && a.length > 0) return a;
  if (n === "shared_artifact_vm_capability_unavailable") return "This isn't available while the app is shared.";
  if (n === "action_outcome_unknown") return yc;
  if (a !== void 0 && /^response validation failed\b/.test(a)) return yc;
  if (t < 502 && a !== void 0 && f0(a)) return a;
  return t === 429 || t >= 502 ? r0 : s0;
}
function u0(t, e, a, n) {
  let i = typeof n === "string" ? n : JSON.stringify(n ?? null);
  return `action ${t} ${e}: ${a} ${i}`;
}
function Hm(t) {
  let e = t !== null && typeof t === "object" && "error" in t ? t.error : void 0,
    a = typeof e === "string" ? e : e?.message;
  return typeof a === "string" ? a.replace(/^Error: /, "").trim() : void 0;
}
var d0 = /^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;
function f0(t) {
  return t.length > 0 && t.length <= 500 && !t.includes(`
`) && !d0.test(t);
}
function wc(t) {
  if (t === null || typeof t !== "object") return;
  if ("code" in t && typeof t.code === "string") return t.code;
  let e = "error" in t ? t.error : void 0,
    a = e !== null && typeof e === "object" && "code" in e ? e.code : void 0;
  return typeof a === "string" && xc.has(a) ? a : void 0;
}
async function Mm(t) {
  let e = await t.text();
  if (e.length === 0) return "";
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function qm() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
var oC = xm({
  isKnownCall: t => yi.has(t) || Ws.has(t),
  refresh: () => {
    vc(ve);
  }
});
function ay() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ay);
  } catch (t) {
    console.error(t);
  }
}
function Sc(t, e) {
  var a = t.length;
  t.push(e);
  t: for (; 0 < a;) {
    var n = a - 1 >>> 1,
      i = t[n];
    if (0 < Xs(i, e)) t[n] = e, t[a] = i, a = n;else break t;
  }
}
function ra(t) {
  return t.length === 0 ? null : t[0];
}
function tr(t) {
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
      if (0 > Xs(r, a)) c < i && 0 > Xs(d, r) ? (t[n] = d, t[c] = a, n = c) : (t[n] = r, t[s] = a, n = s);else if (c < i && 0 > Xs(d, a)) t[n] = d, t[c] = a, n = c;else break t;
    }
  }
  return e;
}
function Xs(t, e) {
  var a = t.sortIndex - e.sortIndex;
  return a !== 0 ? a : t.id - e.id;
}
var Ie = void 0;
if (typeof performance === "object" && typeof performance.now === "function") Ec = performance, Ie = function () {
  return Ec.now();
};else Js = Date, Bc = Js.now(), Ie = function () {
  return Js.now() - Bc;
};
var Ec,
  Js,
  Bc,
  Aa = [],
  Ia = [],
  m0 = 1,
  ke = null,
  Pt = 3,
  _c = !1,
  Sl = !1,
  El = !1,
  Nc = !1,
  jm = typeof setTimeout === "function" ? setTimeout : null,
  Km = typeof clearTimeout === "function" ? clearTimeout : null,
  Lm = typeof setImmediate < "u" ? setImmediate : null;
function $s(t) {
  for (var e = ra(Ia); e !== null;) {
    if (e.callback === null) tr(Ia);else if (e.startTime <= t) tr(Ia), e.sortIndex = e.expirationTime, Sc(Aa, e);else break;
    e = ra(Ia);
  }
}
function kc(t) {
  if (El = !1, $s(t), !Sl) if (ra(Aa) !== null) Sl = !0, Ai || (Ai = !0, bi());else {
    var e = ra(Ia);
    e !== null && Oc(kc, e.startTime - t);
  }
}
var Ai = !1,
  Bl = -1,
  Qm = 5,
  Ym = -1;
function Vm() {
  return Nc ? !0 : Mn.unstable_now() - Ym < Qm ? !1 : !0;
}
function Cc() {
  if (Nc = !1, Ai) {
    var t = Mn.unstable_now();
    Ym = t;
    var e = !0;
    try {
      t: {
        Sl = !1, El && (El = !1, Km(Bl), Bl = -1), _c = !0;
        var a = Pt;
        try {
          e: {
            $s(t);
            for (ke = ra(Aa); ke !== null && !(ke.expirationTime > t && Vm());) {
              var n = ke.callback;
              if (typeof n === "function") {
                ke.callback = null, Pt = ke.priorityLevel;
                var i = n(ke.expirationTime <= t);
                if (t = Mn.unstable_now(), typeof i === "function") {
                  ke.callback = i, $s(t), e = !0;
                  break e;
                }
                ke === ra(Aa) && tr(Aa), $s(t);
              } else tr(Aa);
              ke = ra(Aa);
            }
            if (ke !== null) e = !0;else {
              var l = ra(Ia);
              l !== null && Oc(kc, l.startTime - t), e = !1;
            }
          }
          break t;
        } finally {
          ke = null, Pt = a, _c = !1;
        }
        e = void 0;
      }
    } finally {
      e ? bi() : Ai = !1;
    }
  }
}
var bi;
if (typeof Lm === "function") bi = function () {
  Lm(Cc);
};else if (typeof MessageChannel < "u") Ps = new MessageChannel(), Dc = Ps.port2, Ps.port1.onmessage = Cc, bi = function () {
  Dc.postMessage(null);
};else bi = function () {
  jm(Cc, 0);
};
var Ps, Dc;
function Oc(t, e) {
  Bl = jm(function () {
    t(Mn.unstable_now());
  }, e);
}
var er = 5,
  ar = 1,
  nr = 4,
  zn = 3,
  Zm = null,
  ir = 2,
  lr = function (t) {
    t.callback = null;
  },
  Im = function (t) {
    0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Qm = 0 < t ? Math.floor(1000 / t) : 5;
  },
  sr = function () {
    return Pt;
  },
  Wm = function (t) {
    switch (Pt) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = Pt;
    }
    var a = Pt;
    Pt = e;
    try {
      return t();
    } finally {
      Pt = a;
    }
  },
  rr = function () {
    Nc = !0;
  },
  Xm = function (t, e) {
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
    var a = Pt;
    Pt = t;
    try {
      return e();
    } finally {
      Pt = a;
    }
  },
  Gn = function (t, e, a) {
    var n = Mn.unstable_now();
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
      id: m0++,
      callback: e,
      priorityLevel: t,
      startTime: a,
      expirationTime: i,
      sortIndex: -1
    }, a > n ? (t.sortIndex = a, Sc(Ia, t), ra(Aa) === null && t === ra(Ia) && (El ? (Km(Bl), Bl = -1) : El = !0, Oc(kc, a - n))) : (t.sortIndex = i, Sc(Aa, t), Sl || _c || (Sl = !0, Ai || (Ai = !0, bi()))), t;
  },
  or = Vm,
  Jm = function (t) {
    var e = Pt;
    return function () {
      var a = Pt;
      Pt = e;
      try {
        return t.apply(this, arguments);
      } finally {
        Pt = a;
      }
    };
  };
function $m() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($m);
  } catch (t) {
    console.error(t);
  }
}
function p0(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function Wa() {}
var h0 = {
  d: {
    f: Wa,
    r: function () {
      throw Error(p0(522));
    },
    D: Wa,
    C: Wa,
    L: Wa,
    m: Wa,
    X: Wa,
    S: Wa,
    M: Wa
  },
  p: 0,
  findDOMNode: null
};
var Tc = h0;
$m();
function B(t) {
  var e = "https://react.dev/errors/" + t;
  if (1 < arguments.length) {
    e += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a]);
  }
  return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function v0(t) {
  return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
}
function hs(t) {
  var e = t,
    a = t;
  if (t.alternate) for (; e.return;) e = e.return;else {
    t = e;
    do e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return; while (t);
  }
  return e.tag === 3 ? a : null;
}
function wh(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function Ch(t) {
  if (t.tag === 31) {
    var e = t.memoizedState;
    if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
  }
  return null;
}
function Pm(t) {
  if (hs(t) !== t) throw Error(B(188));
}
function y0(t) {
  var e = t.alternate;
  if (!e) {
    if (e = hs(t), e === null) throw Error(B(188));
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
        if (l === a) return Pm(i), t;
        if (l === n) return Pm(i), e;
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
function Sh(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t;
  for (t = t.child; t !== null;) {
    if (e = Sh(t), e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var ft = Object.assign,
  b0 = Symbol.for("react.element"),
  cr = Symbol.for("react.transitional.element"),
  Ml = Symbol.for("react.portal"),
  Bi = Symbol.for("react.fragment"),
  Eh = Symbol.for("react.strict_mode"),
  du = Symbol.for("react.profiler"),
  Bh = Symbol.for("react.consumer"),
  Da = Symbol.for("react.context"),
  od = Symbol.for("react.forward_ref"),
  fu = Symbol.for("react.suspense"),
  mu = Symbol.for("react.suspense_list"),
  cd = Symbol.for("react.memo"),
  Xa = Symbol.for("react.lazy"),
  pu = Symbol.for("react.activity"),
  A0 = Symbol.for("react.memo_cache_sentinel"),
  tp = Symbol.iterator;
function _l(t) {
  if (t === null || typeof t !== "object") return null;
  return t = tp && t[tp] || t["@@iterator"], typeof t === "function" ? t : null;
}
var x0 = Symbol.for("react.client.reference");
function hu(t) {
  if (t == null) return null;
  if (typeof t === "function") return t.$$typeof === x0 ? null : t.displayName || t.name || null;
  if (typeof t === "string") return t;
  switch (t) {
    case Bi:
      return "Fragment";
    case du:
      return "Profiler";
    case Eh:
      return "StrictMode";
    case fu:
      return "Suspense";
    case mu:
      return "SuspenseList";
    case pu:
      return "Activity";
  }
  if (typeof t === "object") switch (t.$$typeof) {
    case Ml:
      return "Portal";
    case Da:
      return t.displayName || "Context";
    case Bh:
      return (t._context.displayName || "Context") + ".Consumer";
    case od:
      var e = t.render;
      return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
    case cd:
      return e = t.displayName || null, e !== null ? e : hu(t.type) || "Memo";
    case Xa:
      e = t._payload, t = t._init;
      try {
        return hu(t(e));
      } catch (a) {}
  }
  return null;
}
var zl = Array.isArray,
  F = Vs,
  J = Tc,
  jn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  },
  gu = [],
  _i = -1;
function fa(t) {
  return {
    current: t
  };
}
function Lt(t) {
  0 > _i || (t.current = gu[_i], gu[_i] = null, _i--);
}
function ct(t, e) {
  _i++, gu[_i] = t.current, t.current = e;
}
var da = fa(null),
  es = fa(null),
  on = fa(null),
  Hr = fa(null);
function qr(t, e) {
  switch (ct(on, e), ct(es, t), ct(da, null), e.nodeType) {
    case 9:
    case 11:
      t = (t = e.documentElement) ? (t = t.namespaceURI) ? lh(t) : 0 : 0;
      break;
    default:
      if (t = e.tagName, e = e.namespaceURI) e = lh(e), t = Yv(e, t);else switch (t) {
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
  Lt(da), ct(da, t);
}
function Yi() {
  Lt(da), Lt(es), Lt(on);
}
function vu(t) {
  t.memoizedState !== null && ct(Hr, t);
  var e = da.current,
    a = Yv(e, t.type);
  e !== a && (ct(es, t), ct(da, a));
}
function Lr(t) {
  es.current === t && (Lt(da), Lt(es)), Hr.current === t && (Lt(Hr), fs._currentValue = jn);
}
var Mc, ep;
function Un(t) {
  if (Mc === void 0) try {
    throw Error();
  } catch (a) {
    var e = a.stack.trim().match(/\n( *(at )?)/);
    Mc = e && e[1] || "", ep = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
  }
  return `
` + Mc + t + ep;
}
var zc = !1;
function Gc(t, e) {
  if (!t || zc) return "";
  zc = !0;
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
                var f = g;
              }
              Reflect.construct(t, [], h);
            } else {
              try {
                h.call();
              } catch (g) {
                f = g;
              }
              t.call(h.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (g) {
              f = g;
            }
            (h = t()) && typeof h.catch === "function" && h.catch(function () {});
          }
        } catch (g) {
          if (g && f && typeof g.stack === "string") return [g.stack, f.stack];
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
          var m = `
` + c[n].replace(" at new ", " at ");
          return t.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", t.displayName)), m;
        } while (1 <= n && 0 <= i);
        break;
      }
    }
  } finally {
    zc = !1, Error.prepareStackTrace = a;
  }
  return (a = t ? t.displayName || t.name : "") ? Un(a) : "";
}
function w0(t, e) {
  switch (t.tag) {
    case 26:
    case 27:
    case 5:
      return Un(t.type);
    case 16:
      return Un("Lazy");
    case 13:
      return t.child !== e && e !== null ? Un("Suspense Fallback") : Un("Suspense");
    case 19:
      return Un("SuspenseList");
    case 0:
    case 15:
      return Gc(t.type, !1);
    case 11:
      return Gc(t.type.render, !1);
    case 1:
      return Gc(t.type, !0);
    case 31:
      return Un("Activity");
    default:
      return "";
  }
}
function ap(t) {
  try {
    var e = "",
      a = null;
    do e += w0(t, a), a = t, t = t.return; while (t);
    return e;
  } catch (n) {
    return `
Error generating stack: ` + n.message + `
` + n.stack;
  }
}
var yu = Object.prototype.hasOwnProperty,
  ud = Gn,
  Rc = lr,
  C0 = or,
  S0 = rr,
  we = Ie,
  E0 = sr,
  _h = ar,
  Dh = ir,
  jr = zn,
  B0 = nr,
  Nh = er,
  _0 = void 0,
  D0 = void 0,
  gs = null,
  Ce = null;
function an(t) {
  if (typeof _0 === "function" && D0(t), Ce && typeof Ce.setStrictMode === "function") try {
    Ce.setStrictMode(gs, t);
  } catch (e) {}
}
var Se = Math.clz32 ? Math.clz32 : O0,
  {
    log: N0,
    LN2: k0
  } = Math;
function O0(t) {
  return t >>>= 0, t === 0 ? 32 : 31 - (N0(t) / k0 | 0) | 0;
}
var ur = 256,
  dr = 262144,
  fr = 4194304;
function Fn(t) {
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
function ho(t, e, a) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = t.suspendedLanes,
    s = t.pingedLanes;
  t = t.warmLanes;
  var r = n & 134217727;
  return r !== 0 ? (n = r & ~l, n !== 0 ? i = Fn(n) : (s &= r, s !== 0 ? i = Fn(s) : a || (a = r & ~t, a !== 0 && (i = Fn(a))))) : (r = n & ~l, r !== 0 ? i = Fn(r) : s !== 0 ? i = Fn(s) : a || (a = n & ~t, a !== 0 && (i = Fn(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & l) === 0 && (l = i & -i, a = e & -e, l >= a || l === 32 && (a & 4194048) !== 0) ? e : i;
}
function vs(t, e) {
  return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
}
function T0(t, e) {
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
function kh() {
  var t = fr;
  return fr <<= 1, (fr & 62914560) === 0 && (fr = 4194304), t;
}
function Uc(t) {
  for (var e = [], a = 0; 31 > a; a++) e.push(t);
  return e;
}
function go(t, e) {
  t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
}
function M0(t, e, a, n, i, l) {
  var s = t.pendingLanes;
  t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
  var {
    entanglements: r,
    expirationTimes: c,
    hiddenUpdates: d
  } = t;
  for (a = s & ~a; 0 < a;) {
    var m = 31 - Se(a),
      h = 1 << m;
    r[m] = 0, c[m] = -1;
    var f = d[m];
    if (f !== null) for (d[m] = null, m = 0; m < f.length; m++) {
      var g = f[m];
      g !== null && (g.lane &= -536870913);
    }
    a &= ~h;
  }
  n !== 0 && Oh(t, n, 0), l !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(s & ~e));
}
function Oh(t, e, a) {
  t.pendingLanes |= e, t.suspendedLanes &= ~e;
  var n = 31 - Se(e);
  t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | a & 261930;
}
function Th(t, e) {
  var a = t.entangledLanes |= e;
  for (t = t.entanglements; a;) {
    var n = 31 - Se(a),
      i = 1 << n;
    i & e | t[n] & e && (t[n] |= e), a &= ~i;
  }
}
function Mh(t, e) {
  var a = e & -e;
  return a = (a & 42) !== 0 ? 1 : zh(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
}
function zh(t) {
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
function dd(t) {
  return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
}
function Gh() {
  var t = J.p;
  if (t !== 0) return t;
  return t = window.event, t === void 0 ? 32 : ty(t.type);
}
function np(t, e) {
  var a = J.p;
  try {
    return J.p = t, e();
  } finally {
    J.p = a;
  }
}
var bn = Math.random().toString(36).slice(2),
  Yt = "__reactFiber$" + bn,
  ue = "__reactProps$" + bn,
  ys = "__reactContainer$" + bn,
  bu = "__reactEvents$" + bn,
  z0 = "__reactListeners$" + bn,
  G0 = "__reactHandles$" + bn,
  ip = "__reactResources$" + bn,
  bs = "__reactMarker$" + bn;
function fd(t) {
  delete t[Yt], delete t[ue], delete t[bu], delete t[z0], delete t[G0];
}
function Di(t) {
  var e = t[Yt];
  if (e) return e;
  for (var a = t.parentNode; a;) {
    if (e = a[ys] || a[Yt]) {
      if (a = e.alternate, e.child !== null || a !== null && a.child !== null) for (t = uh(t); t !== null;) {
        if (a = t[Yt]) return a;
        t = uh(t);
      }
      return e;
    }
    t = a, a = t.parentNode;
  }
  return null;
}
function al(t) {
  if (t = t[Yt] || t[ys]) {
    var e = t.tag;
    if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t;
  }
  return null;
}
function Gl(t) {
  var e = t.tag;
  if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
  throw Error(B(33));
}
function Fi(t) {
  var e = t[ip];
  return e || (e = t[ip] = {
    hoistableStyles: new Map(),
    hoistableScripts: new Map()
  }), e;
}
function qt(t) {
  t[bs] = !0;
}
var Rh = new Set(),
  Uh = {};
function ti(t, e) {
  Vi(t, e), Vi(t + "Capture", e);
}
function Vi(t, e) {
  Uh[t] = e;
  for (t = 0; t < e.length; t++) Rh.add(e[t]);
}
var R0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
  lp = {},
  sp = {};
function U0(t) {
  if (yu.call(sp, t)) return !0;
  if (yu.call(lp, t)) return !1;
  if (R0.test(t)) return sp[t] = !0;
  return lp[t] = !0, !1;
}
function Cr(t, e, a) {
  if (U0(e)) if (a === null) t.removeAttribute(e);else {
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
function mr(t, e, a) {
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
function Fh(t) {
  var e = t.type;
  return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function F0(t, e, a) {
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
function Au(t) {
  if (!t._valueTracker) {
    var e = Fh(t) ? "checked" : "value";
    t._valueTracker = F0(t, e, "" + t[e]);
  }
}
function Hh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var a = e.getValue(),
    n = "";
  return t && (n = Fh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== a ? (e.setValue(t), !0) : !1;
}
function Kr(t) {
  if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
  try {
    return t.activeElement || t.body;
  } catch (e) {
    return t.body;
  }
}
var H0 = /[\n"\\]/g;
function Ge(t) {
  return t.replace(H0, function (e) {
    return "\\" + e.charCodeAt(0).toString(16) + " ";
  });
}
function xu(t, e, a, n, i, l, s, r) {
  if (t.name = "", s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" ? t.type = s : t.removeAttribute("type"), e != null) {
    if (s === "number") {
      if (e === 0 && t.value === "" || t.value != e) t.value = "" + Te(e);
    } else t.value !== "" + Te(e) && (t.value = "" + Te(e));
  } else s !== "submit" && s !== "reset" || t.removeAttribute("value");
  e != null ? wu(t, s, Te(e)) : a != null ? wu(t, s, Te(a)) : n != null && t.removeAttribute("value"), i == null && l != null && (t.defaultChecked = !!l), i != null && (t.checked = i && typeof i !== "function" && typeof i !== "symbol"), r != null && typeof r !== "function" && typeof r !== "symbol" && typeof r !== "boolean" ? t.name = "" + Te(r) : t.removeAttribute("name");
}
function qh(t, e, a, n, i, l, s, r) {
  if (l != null && typeof l !== "function" && typeof l !== "symbol" && typeof l !== "boolean" && (t.type = l), e != null || a != null) {
    if (!(l !== "submit" && l !== "reset" || e !== void 0 && e !== null)) {
      Au(t);
      return;
    }
    a = a != null ? "" + Te(a) : "", e = e != null ? "" + Te(e) : a, r || e === t.value || (t.value = e), t.defaultValue = e;
  }
  n = n != null ? n : i, n = typeof n !== "function" && typeof n !== "symbol" && !!n, t.checked = r ? t.checked : !!n, t.defaultChecked = !!n, s != null && typeof s !== "function" && typeof s !== "symbol" && typeof s !== "boolean" && (t.name = s), Au(t);
}
function wu(t, e, a) {
  e === "number" && Kr(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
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
function Lh(t, e, a) {
  if (e != null && (e = "" + Te(e), e !== t.value && (t.value = e), a == null)) {
    t.defaultValue !== e && (t.defaultValue = e);
    return;
  }
  t.defaultValue = a != null ? "" + Te(a) : "";
}
function jh(t, e, a, n) {
  if (e == null) {
    if (n != null) {
      if (a != null) throw Error(B(92));
      if (zl(n)) {
        if (1 < n.length) throw Error(B(93));
        n = n[0];
      }
      a = n;
    }
    a == null && (a = ""), e = a;
  }
  a = Te(e), t.defaultValue = a, n = t.textContent, n === a && n !== "" && n !== null && (t.value = n), Au(t);
}
function Zi(t, e) {
  if (e) {
    var a = t.firstChild;
    if (a && a === t.lastChild && a.nodeType === 3) {
      a.nodeValue = e;
      return;
    }
  }
  t.textContent = e;
}
var q0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
function rp(t, e, a) {
  var n = e.indexOf("--") === 0;
  a == null || typeof a === "boolean" || a === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, a) : typeof a !== "number" || a === 0 || q0.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
}
function Kh(t, e, a) {
  if (e != null && typeof e !== "object") throw Error(B(62));
  if (t = __tunnel.getStyle(t), a != null) {
    for (var n in a) !a.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "");
    for (var i in e) n = e[i], e.hasOwnProperty(i) && a[i] !== n && rp(t, i, n);
  } else for (var l in e) e.hasOwnProperty(l) && rp(t, l, e[l]);
}
function md(t) {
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
var L0 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
  j0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
function Sr(t) {
  return j0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
}
function Na() {}
var Cu = null;
function pd(t) {
  return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
}
var Ni = null,
  qi = null;
function op(t) {
  var e = al(t);
  if (e && (t = e.stateNode)) {
    var a = t[ue] || null;
    t: switch (t = e.stateNode, e.type) {
      case "input":
        if (xu(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), e = a.name, a.type === "radio" && e != null) {
          for (a = t; a.parentNode;) a = a.parentNode;
          a = a.querySelectorAll('input[name="' + Ge("" + e) + '"][type="radio"]');
          for (e = 0; e < a.length; e++) {
            var n = a[e];
            if (n !== t && n.form === t.form) {
              var i = n[ue] || null;
              if (!i) throw Error(B(90));
              xu(n, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
            }
          }
          for (e = 0; e < a.length; e++) n = a[e], n.form === t.form && Hh(n);
        }
        break t;
      case "textarea":
        Lh(t, a.value, a.defaultValue);
        break t;
      case "select":
        e = a.value, e != null && Hi(t, !!a.multiple, e, !1);
    }
  }
}
var Fc = !1;
function Qh(t, e, a) {
  if (Fc) return t(e, a);
  Fc = !0;
  try {
    var n = t(e);
    return n;
  } finally {
    if (Fc = !1, Ni !== null || qi !== null) {
      if (Do(), Ni && (e = Ni, t = qi, qi = Ni = null, op(e), t)) for (e = 0; e < t.length; e++) op(t[e]);
    }
  }
}
function as(t, e) {
  var a = t.stateNode;
  if (a === null) return null;
  var n = a[ue] || null;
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
  Su = !1;
if (za) try {
  Hn = {}, Object.defineProperty(Hn, "passive", {
    get: function () {
      Su = !0;
    }
  }), window.addEventListener("test", Hn, Hn), window.removeEventListener("test", Hn, Hn);
} catch (t) {
  Su = !1;
}
var Hn,
  nn = null,
  hd = null,
  Er = null;
function Yh() {
  if (Er) return Er;
  var t,
    e = hd,
    a = e.length,
    n,
    i = "value" in nn ? nn.value : nn.textContent,
    l = i.length;
  for (t = 0; t < a && e[t] === i[t]; t++);
  var s = a - t;
  for (n = 1; n <= s && e[a - n] === i[l - n]; n++);
  return Er = i.slice(t, 1 < n ? 1 - n : void 0);
}
function Br(t) {
  var e = t.keyCode;
  return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
}
function pr() {
  return !0;
}
function cp() {
  return !1;
}
function de(t) {
  function e(a, n, i, l, s) {
    this._reactName = a, this._targetInst = i, this.type = n, this.nativeEvent = l, this.target = s, this.currentTarget = null;
    for (var r in t) t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(l) : l[r]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? pr : cp, this.isPropagationStopped = cp, this;
  }
  return ft(e.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue !== "unknown" && (a.returnValue = !1), this.isDefaultPrevented = pr);
    },
    stopPropagation: function () {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = pr);
    },
    persist: function () {},
    isPersistent: pr
  }), e;
}
var ei = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  },
  vo = de(ei),
  As = ft({}, ei, {
    view: 0,
    detail: 0
  }),
  K0 = de(As),
  Hc,
  qc,
  Dl,
  yo = ft({}, As, {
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
    getModifierState: gd,
    button: 0,
    buttons: 0,
    relatedTarget: function (t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function (t) {
      if ("movementX" in t) return t.movementX;
      return t !== Dl && (Dl && t.type === "mousemove" ? (Hc = t.screenX - Dl.screenX, qc = t.screenY - Dl.screenY) : qc = Hc = 0, Dl = t), Hc;
    },
    movementY: function (t) {
      return "movementY" in t ? t.movementY : qc;
    }
  }),
  up = de(yo),
  Q0 = ft({}, yo, {
    dataTransfer: 0
  }),
  Y0 = de(Q0),
  V0 = ft({}, As, {
    relatedTarget: 0
  }),
  Lc = de(V0),
  Z0 = ft({}, ei, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  I0 = de(Z0),
  W0 = ft({}, ei, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }),
  X0 = de(W0),
  J0 = ft({}, ei, {
    data: 0
  }),
  dp = de(J0),
  $0 = {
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
  P0 = {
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
  t9 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function e9(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = t9[t]) ? !!e[t] : !1;
}
function gd() {
  return e9;
}
var a9 = ft({}, As, {
    key: function (t) {
      if (t.key) {
        var e = $0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Br(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? P0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gd,
    charCode: function (t) {
      return t.type === "keypress" ? Br(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress" ? Br(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }),
  n9 = de(a9),
  i9 = ft({}, yo, {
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
  fp = de(i9),
  l9 = ft({}, As, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gd
  }),
  s9 = de(l9),
  r9 = ft({}, ei, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }),
  o9 = de(r9),
  c9 = ft({}, yo, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  u9 = de(c9),
  d9 = ft({}, ei, {
    newState: 0,
    oldState: 0
  }),
  f9 = de(d9),
  m9 = [9, 13, 27, 32],
  vd = za && "CompositionEvent" in window,
  jl = null;
za && "documentMode" in document && (jl = document.documentMode);
var p9 = za && "TextEvent" in window && !jl,
  Vh = za && (!vd || jl && 8 < jl && 11 >= jl),
  mp = String.fromCharCode(32),
  pp = !1;
function Zh(t, e) {
  switch (t) {
    case "keyup":
      return m9.indexOf(e.keyCode) !== -1;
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
function Ih(t) {
  return t = t.detail, typeof t === "object" && "data" in t ? t.data : null;
}
var ki = !1;
function h9(t, e) {
  switch (t) {
    case "compositionend":
      return Ih(e);
    case "keypress":
      if (e.which !== 32) return null;
      return pp = !0, mp;
    case "textInput":
      return t = e.data, t === mp && pp ? null : t;
    default:
      return null;
  }
}
function g9(t, e) {
  if (ki) return t === "compositionend" || !vd && Zh(t, e) ? (t = Yh(), Er = hd = nn = null, ki = !1, t) : null;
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
      return Vh && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var v9 = {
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
function hp(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e === "input" ? !!v9[t.type] : e === "textarea" ? !0 : !1;
}
function Wh(t, e, a, n) {
  Ni ? qi ? qi.push(n) : qi = [n] : Ni = n, e = ro(e, "onChange"), 0 < e.length && (a = new vo("onChange", "change", null, a, n), t.push({
    event: a,
    listeners: e
  }));
}
var Kl = null,
  ns = null;
function y9(t) {
  Lv(t, 0);
}
function bo(t) {
  var e = Gl(t);
  if (Hh(e)) return t;
}
function gp(t, e) {
  if (t === "change") return e;
}
var Xh = !1;
if (za) {
  if (za) {
    if (Ul = "oninput" in document, !Ul) _r = document.createElement("div"), __tunnel.setAttr(_r, "oninput", "return;"), Ul = typeof _r.oninput === "function";
    Rl = Ul;
  } else Rl = !1;
  Xh = Rl && (!document.documentMode || 9 < document.documentMode);
}
var Rl, Ul, _r;
function vp() {
  Kl && (Kl.detachEvent("onpropertychange", Jh), ns = Kl = null);
}
function Jh(t) {
  if (t.propertyName === "value" && bo(ns)) {
    var e = [];
    Wh(e, ns, t, pd(t)), Qh(y9, e);
  }
}
function b9(t, e, a) {
  t === "focusin" ? (vp(), Kl = e, ns = a, Kl.attachEvent("onpropertychange", Jh)) : t === "focusout" && vp();
}
function A9(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown") return bo(ns);
}
function x9(t, e) {
  if (t === "click") return bo(e);
}
function w9(t, e) {
  if (t === "input" || t === "change") return bo(e);
}
function C9(t, e) {
  return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
}
var Ee = typeof Object.is === "function" ? Object.is : C9;
function is(t, e) {
  if (Ee(t, e)) return !0;
  if (typeof t !== "object" || t === null || typeof e !== "object" || e === null) return !1;
  var a = Object.keys(t),
    n = Object.keys(e);
  if (a.length !== n.length) return !1;
  for (n = 0; n < a.length; n++) {
    var i = a[n];
    if (!yu.call(e, i) || !Ee(t[i], e[i])) return !1;
  }
  return !0;
}
function yp(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function bp(t, e) {
  var a = yp(t);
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
    a = yp(a);
  }
}
function $h(t, e) {
  return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? $h(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
}
function Ph(t) {
  t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
  for (var e = Kr(t.document); e instanceof t.HTMLIFrameElement;) {
    try {
      var a = typeof e.contentWindow.location.href === "string";
    } catch (n) {
      a = !1;
    }
    if (a) t = e.contentWindow;else break;
    e = Kr(t.document);
  }
  return e;
}
function yd(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
}
var S9 = za && "documentMode" in document && 11 >= document.documentMode,
  Oi = null,
  Eu = null,
  Ql = null,
  Bu = !1;
function Ap(t, e, a) {
  var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
  Bu || Oi == null || Oi !== Kr(n) || (n = Oi, "selectionStart" in n && yd(n) ? n = {
    start: n.selectionStart,
    end: n.selectionEnd
  } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
    anchorNode: n.anchorNode,
    anchorOffset: n.anchorOffset,
    focusNode: n.focusNode,
    focusOffset: n.focusOffset
  }), Ql && is(Ql, n) || (Ql = n, n = ro(Eu, "onSelect"), 0 < n.length && (e = new vo("onSelect", "select", null, e, a), t.push({
    event: e,
    listeners: n
  }), e.target = Oi)));
}
function Rn(t, e) {
  var a = {};
  return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
}
var Ti = {
    animationend: Rn("Animation", "AnimationEnd"),
    animationiteration: Rn("Animation", "AnimationIteration"),
    animationstart: Rn("Animation", "AnimationStart"),
    transitionrun: Rn("Transition", "TransitionRun"),
    transitionstart: Rn("Transition", "TransitionStart"),
    transitioncancel: Rn("Transition", "TransitionCancel"),
    transitionend: Rn("Transition", "TransitionEnd")
  },
  jc = {},
  tg = {};
za && (tg = __tunnel.getStyle(document.createElement("div")), "AnimationEvent" in window || (delete Ti.animationend.animation, delete Ti.animationiteration.animation, delete Ti.animationstart.animation), "TransitionEvent" in window || delete Ti.transitionend.transition);
function ai(t) {
  if (jc[t]) return jc[t];
  if (!Ti[t]) return t;
  var e = Ti[t],
    a;
  for (a in e) if (e.hasOwnProperty(a) && a in tg) return jc[t] = e[a];
  return t;
}
var eg = ai("animationend"),
  ag = ai("animationiteration"),
  ng = ai("animationstart"),
  E9 = ai("transitionrun"),
  B9 = ai("transitionstart"),
  _9 = ai("transitioncancel"),
  ig = ai("transitionend"),
  lg = new Map(),
  _u = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
_u.push("scrollEnd");
function Je(t, e) {
  lg.set(t, e), ti(e, [t]);
}
var Qr = typeof reportError === "function" ? reportError : function (t) {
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
  Mi = 0,
  bd = 0;
function Ao() {
  for (var t = Mi, e = bd = Mi = 0; e < t;) {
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
    l !== 0 && sg(a, i, l);
  }
}
function xo(t, e, a, n) {
  Oe[Mi++] = t, Oe[Mi++] = e, Oe[Mi++] = a, Oe[Mi++] = n, bd |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
}
function Ad(t, e, a, n) {
  return xo(t, e, a, n), Yr(t);
}
function ni(t, e) {
  return xo(t, null, null, e), Yr(t);
}
function sg(t, e, a) {
  t.lanes |= a;
  var n = t.alternate;
  n !== null && (n.lanes |= a);
  for (var i = !1, l = t.return; l !== null;) l.childLanes |= a, n = l.alternate, n !== null && (n.childLanes |= a), l.tag === 22 && (t = l.stateNode, t === null || t._visibility & 1 || (i = !0)), t = l, l = l.return;
  return t.tag === 3 ? (l = t.stateNode, i && e !== null && (i = 31 - Se(a), t = l.hiddenUpdates, n = t[i], n === null ? t[i] = [e] : n.push(e), e.lane = a | 536870912), l) : null;
}
function Yr(t) {
  if (50 < Pl) throw Pl = 0, Iu = null, Error(B(185));
  for (var e = t.return; e !== null;) t = e, e = t.return;
  return t.tag === 3 ? t.stateNode : null;
}
var zi = {};
function D9(t, e, a, n) {
  this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ae(t, e, a, n) {
  return new D9(t, e, a, n);
}
function xd(t) {
  return t = t.prototype, !(!t || !t.isReactComponent);
}
function Oa(t, e) {
  var a = t.alternate;
  return a === null ? (a = Ae(t.tag, e, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
}
function rg(t, e) {
  t.flags &= 65011714;
  var a = t.alternate;
  return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
    lanes: e.lanes,
    firstContext: e.firstContext
  }), t;
}
function Dr(t, e, a, n, i, l) {
  var s = 0;
  if (n = t, typeof t === "function") xd(t) && (s = 1);else if (typeof t === "string") s = zA(t, a, da.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;else t: switch (t) {
    case pu:
      return t = Ae(31, a, e, i), t.elementType = pu, t.lanes = l, t;
    case Bi:
      return Kn(a.children, i, l, e);
    case Eh:
      s = 8, i |= 24;
      break;
    case du:
      return t = Ae(12, a, e, i | 2), t.elementType = du, t.lanes = l, t;
    case fu:
      return t = Ae(13, a, e, i), t.elementType = fu, t.lanes = l, t;
    case mu:
      return t = Ae(19, a, e, i), t.elementType = mu, t.lanes = l, t;
    default:
      if (typeof t === "object" && t !== null) switch (t.$$typeof) {
        case Da:
          s = 10;
          break t;
        case Bh:
          s = 9;
          break t;
        case od:
          s = 11;
          break t;
        case cd:
          s = 14;
          break t;
        case Xa:
          s = 16, n = null;
          break t;
      }
      s = 29, a = Error(B(130, t === null ? "null" : typeof t, "")), n = null;
  }
  return e = Ae(s, a, e, i), e.elementType = t, e.type = n, e.lanes = l, e;
}
function Kn(t, e, a, n) {
  return t = Ae(7, t, n, e), t.lanes = a, t;
}
function Kc(t, e, a) {
  return t = Ae(6, t, null, e), t.lanes = a, t;
}
function og(t) {
  var e = Ae(18, null, null, 0);
  return e.stateNode = t, e;
}
function Qc(t, e, a) {
  return e = Ae(4, t.children !== null ? t.children : [], t.key, e), e.lanes = a, e.stateNode = {
    containerInfo: t.containerInfo,
    pendingChildren: null,
    implementation: t.implementation
  }, e;
}
var xp = new WeakMap();
function Re(t, e) {
  if (typeof t === "object" && t !== null) {
    var a = xp.get(t);
    if (a !== void 0) return a;
    return e = {
      value: t,
      source: e,
      stack: ap(e)
    }, xp.set(t, e), e;
  }
  return {
    value: t,
    source: e,
    stack: ap(e)
  };
}
var Gi = [],
  Ri = 0,
  Vr = null,
  ls = 0,
  Me = [],
  ze = 0,
  hn = null,
  oa = 1,
  ca = "";
function Ba(t, e) {
  Gi[Ri++] = ls, Gi[Ri++] = Vr, Vr = t, ls = e;
}
function cg(t, e, a) {
  Me[ze++] = oa, Me[ze++] = ca, Me[ze++] = hn, hn = t;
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
function wd(t) {
  t.return !== null && (Ba(t, 1), cg(t, 1, 0));
}
function Cd(t) {
  for (; t === Vr;) Vr = Gi[--Ri], Gi[Ri] = null, ls = Gi[--Ri], Gi[Ri] = null;
  for (; t === hn;) hn = Me[--ze], Me[ze] = null, ca = Me[--ze], Me[ze] = null, oa = Me[--ze], Me[ze] = null;
}
function ug(t, e) {
  Me[ze++] = oa, Me[ze++] = ca, Me[ze++] = hn, oa = e.id, ca = e.overflow, hn = t;
}
var Vt = null,
  dt = null,
  V = !1,
  cn = null,
  Ue = !1,
  Du = Error(B(519));
function gn(t) {
  var e = Error(B(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
  throw ss(Re(e, t)), Du;
}
function wp(t) {
  var {
    stateNode: e,
    type: a,
    memoizedProps: n
  } = t;
  switch (e[Yt] = t, e[ue] = n, a) {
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
      for (a = 0; a < us.length; a++) K(us[a], e);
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
      K("invalid", e), qh(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
      break;
    case "select":
      K("invalid", e);
      break;
    case "textarea":
      K("invalid", e), jh(e, n.value, n.defaultValue, n.children);
  }
  a = n.children, typeof a !== "string" && typeof a !== "number" && typeof a !== "bigint" || e.textContent === "" + a || n.suppressHydrationWarning === !0 || Qv(e.textContent, a) ? (n.popover != null && (K("beforetoggle", e), K("toggle", e)), n.onScroll != null && K("scroll", e), n.onScrollEnd != null && K("scrollend", e), n.onClick != null && (e.onclick = Na), e = !0) : e = !1, e || gn(t, !0);
}
function Cp(t) {
  for (Vt = t.return; Vt;) switch (Vt.tag) {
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
      Vt = Vt.return;
  }
}
function xi(t) {
  if (t !== Vt) return !1;
  if (!V) return Cp(t), V = !0, !1;
  var e = t.tag,
    a;
  if (a = e !== 3 && e !== 27) {
    if (a = e === 5) a = t.type, a = !(a !== "form" && a !== "button") || ed(t.type, t.memoizedProps);
    a = !a;
  }
  if (a && dt && gn(t), Cp(t), e === 13) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    dt = ch(t);
  } else if (e === 31) {
    if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(317));
    dt = ch(t);
  } else e === 27 ? (e = dt, An(t.type) ? (t = ld, ld = null, dt = t) : dt = e) : dt = Vt ? qe(t.stateNode.nextSibling) : null;
  return !0;
}
function Wn() {
  dt = Vt = null, V = !1;
}
function Yc() {
  var t = cn;
  return t !== null && (oe === null ? oe = t : oe.push.apply(oe, t), cn = null), t;
}
function ss(t) {
  cn === null ? cn = [t] : cn.push(t);
}
var Nu = fa(null),
  ii = null,
  ka = null;
function $a(t, e, a) {
  ct(Nu, e._currentValue), e._currentValue = a;
}
function Ta(t) {
  t._currentValue = Nu.current, Lt(Nu);
}
function ku(t, e, a) {
  for (; t !== null;) {
    var n = t.alternate;
    if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === a) break;
    t = t.return;
  }
}
function Ou(t, e, a, n) {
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
          l.lanes |= a, r = l.alternate, r !== null && (r.lanes |= a), ku(l.return, a, t), n || (s = null);
          break t;
        }
        l = r.next;
      }
    } else if (i.tag === 18) {
      if (s = i.return, s === null) throw Error(B(341));
      s.lanes |= a, l = s.alternate, l !== null && (l.lanes |= a), ku(s, a, t), s = null;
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
function nl(t, e, a, n) {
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
    } else if (i === Hr.current) {
      if (s = i.alternate, s === null) throw Error(B(387));
      s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(fs) : t = [fs]);
    }
    i = i.return;
  }
  t !== null && Ou(e, t, a, n), e.flags |= 262144;
}
function Zr(t) {
  for (t = t.firstContext; t !== null;) {
    if (!Ee(t.context._currentValue, t.memoizedValue)) return !0;
    t = t.next;
  }
  return !1;
}
function Xn(t) {
  ii = t, ka = null, t = t.dependencies, t !== null && (t.firstContext = null);
}
function Zt(t) {
  return dg(ii, t);
}
function hr(t, e) {
  return ii === null && Xn(t), dg(t, e);
}
function dg(t, e) {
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
var N9 = typeof AbortController < "u" ? AbortController : function () {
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
  k9 = Gn,
  O9 = zn,
  Dt = {
    $$typeof: Da,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
function Sd() {
  return {
    controller: new N9(),
    data: new Map(),
    refCount: 0
  };
}
function xs(t) {
  t.refCount--, t.refCount === 0 && k9(O9, function () {
    t.controller.abort();
  });
}
var Yl = null,
  Tu = 0,
  Ii = 0,
  Li = null;
function T9(t, e) {
  if (Yl === null) {
    var a = Yl = [];
    Tu = 0, Ii = Wd(), Li = {
      status: "pending",
      value: void 0,
      then: function (n) {
        a.push(n);
      }
    };
  }
  return Tu++, e.then(Sp, Sp), e;
}
function Sp() {
  if (--Tu === 0 && Yl !== null) {
    Li !== null && (Li.status = "fulfilled");
    var t = Yl;
    Yl = null, Ii = 0, Li = null;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
}
function M9(t, e) {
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
var Ep = F.S;
F.S = function (t, e) {
  wv = we(), typeof e === "object" && e !== null && typeof e.then === "function" && T9(t, e), Ep !== null && Ep(t, e);
};
var Qn = fa(null);
function Ed() {
  var t = Qn.current;
  return t !== null ? t : ot.pooledCache;
}
function Nr(t, e) {
  e === null ? ct(Qn, Qn.current) : ct(Qn, e.pool);
}
function fg() {
  var t = Ed();
  return t === null ? null : {
    parent: Dt._currentValue,
    pool: t
  };
}
var il = Error(B(460)),
  Bd = Error(B(474)),
  wo = Error(B(542)),
  Ir = {
    then: function () {}
  };
function Bp(t) {
  return t = t.status, t === "fulfilled" || t === "rejected";
}
function mg(t, e, a) {
  switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Na, Na), e = a), e.status) {
    case "fulfilled":
      return e.value;
    case "rejected":
      throw t = e.reason, Dp(t), t;
    default:
      if (typeof e.status === "string") e.then(Na, Na);else {
        if (t = ot, t !== null && 100 < t.shellSuspendCounter) throw Error(B(482));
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
          throw t = e.reason, Dp(t), t;
      }
      throw Yn = e, il;
  }
}
function qn(t) {
  try {
    var e = t._init;
    return e(t._payload);
  } catch (a) {
    if (a !== null && typeof a === "object" && typeof a.then === "function") throw Yn = a, il;
    throw a;
  }
}
var Yn = null;
function _p() {
  if (Yn === null) throw Error(B(459));
  var t = Yn;
  return Yn = null, t;
}
function Dp(t) {
  if (t === il || t === wo) throw Error(B(483));
}
var ji = null,
  rs = 0;
function gr(t) {
  var e = rs;
  return rs += 1, ji === null && (ji = []), mg(ji, t, e);
}
function Nl(t, e) {
  e = e.props.ref, t.ref = e !== void 0 ? e : null;
}
function vr(t, e) {
  if (e.$$typeof === b0) throw Error(B(525));
  throw t = Object.prototype.toString.call(e), Error(B(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t));
}
function pg(t) {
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
    if (p === null || p.tag !== 6) return p = Kc(y, u.mode, w), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function c(u, p, y, w) {
    var C = y.type;
    if (C === Bi) return m(u, p, y.props.children, w, y.key);
    if (p !== null && (p.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Xa && qn(C) === p.type)) return p = i(p, y.props), Nl(p, y), p.return = u, p;
    return p = Dr(y.type, y.key, y.props, null, u.mode, w), Nl(p, y), p.return = u, p;
  }
  function d(u, p, y, w) {
    if (p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation) return p = Qc(y, u.mode, w), p.return = u, p;
    return p = i(p, y.children || []), p.return = u, p;
  }
  function m(u, p, y, w, C) {
    if (p === null || p.tag !== 7) return p = Kn(y, u.mode, w, C), p.return = u, p;
    return p = i(p, y), p.return = u, p;
  }
  function h(u, p, y) {
    if (typeof p === "string" && p !== "" || typeof p === "number" || typeof p === "bigint") return p = Kc("" + p, u.mode, y), p.return = u, p;
    if (typeof p === "object" && p !== null) {
      switch (p.$$typeof) {
        case cr:
          return y = Dr(p.type, p.key, p.props, null, u.mode, y), Nl(y, p), y.return = u, y;
        case Ml:
          return p = Qc(p, u.mode, y), p.return = u, p;
        case Xa:
          return p = qn(p), h(u, p, y);
      }
      if (zl(p) || _l(p)) return p = Kn(p, u.mode, y, null), p.return = u, p;
      if (typeof p.then === "function") return h(u, gr(p), y);
      if (p.$$typeof === Da) return h(u, hr(u, p), y);
      vr(u, p);
    }
    return null;
  }
  function f(u, p, y, w) {
    var C = p !== null ? p.key : null;
    if (typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint") return C !== null ? null : r(u, p, "" + y, w);
    if (typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case cr:
          return y.key === C ? c(u, p, y, w) : null;
        case Ml:
          return y.key === C ? d(u, p, y, w) : null;
        case Xa:
          return y = qn(y), f(u, p, y, w);
      }
      if (zl(y) || _l(y)) return C !== null ? null : m(u, p, y, w, null);
      if (typeof y.then === "function") return f(u, p, gr(y), w);
      if (y.$$typeof === Da) return f(u, p, hr(u, y), w);
      vr(u, y);
    }
    return null;
  }
  function g(u, p, y, w, C) {
    if (typeof w === "string" && w !== "" || typeof w === "number" || typeof w === "bigint") return u = u.get(y) || null, r(p, u, "" + w, C);
    if (typeof w === "object" && w !== null) {
      switch (w.$$typeof) {
        case cr:
          return u = u.get(w.key === null ? y : w.key) || null, c(p, u, w, C);
        case Ml:
          return u = u.get(w.key === null ? y : w.key) || null, d(p, u, w, C);
        case Xa:
          return w = qn(w), g(u, p, y, w, C);
      }
      if (zl(w) || _l(w)) return u = u.get(y) || null, m(p, u, w, C, null);
      if (typeof w.then === "function") return g(u, p, y, gr(w), C);
      if (w.$$typeof === Da) return g(u, p, y, hr(p, w), C);
      vr(p, w);
    }
    return null;
  }
  function x(u, p, y, w) {
    for (var C = null, S = null, E = p, k = p = 0, z = null; E !== null && k < y.length; k++) {
      E.index > k ? (z = E, E = null) : z = E.sibling;
      var M = f(u, E, y[k], w);
      if (M === null) {
        E === null && (E = z);
        break;
      }
      t && E && M.alternate === null && e(u, E), p = l(M, p, k), S === null ? C = M : S.sibling = M, S = M, E = z;
    }
    if (k === y.length) return a(u, E), V && Ba(u, k), C;
    if (E === null) {
      for (; k < y.length; k++) E = h(u, y[k], w), E !== null && (p = l(E, p, k), S === null ? C = E : S.sibling = E, S = E);
      return V && Ba(u, k), C;
    }
    for (E = n(E); k < y.length; k++) z = g(E, u, k, y[k], w), z !== null && (t && z.alternate !== null && E.delete(z.key === null ? k : z.key), p = l(z, p, k), S === null ? C = z : S.sibling = z, S = z);
    return t && E.forEach(function (R) {
      return e(u, R);
    }), V && Ba(u, k), C;
  }
  function A(u, p, y, w) {
    if (y == null) throw Error(B(151));
    for (var C = null, S = null, E = p, k = p = 0, z = null, M = y.next(); E !== null && !M.done; k++, M = y.next()) {
      E.index > k ? (z = E, E = null) : z = E.sibling;
      var R = f(u, E, M.value, w);
      if (R === null) {
        E === null && (E = z);
        break;
      }
      t && E && R.alternate === null && e(u, E), p = l(R, p, k), S === null ? C = R : S.sibling = R, S = R, E = z;
    }
    if (M.done) return a(u, E), V && Ba(u, k), C;
    if (E === null) {
      for (; !M.done; k++, M = y.next()) M = h(u, M.value, w), M !== null && (p = l(M, p, k), S === null ? C = M : S.sibling = M, S = M);
      return V && Ba(u, k), C;
    }
    for (E = n(E); !M.done; k++, M = y.next()) M = g(E, u, k, M.value, w), M !== null && (t && M.alternate !== null && E.delete(M.key === null ? k : M.key), p = l(M, p, k), S === null ? C = M : S.sibling = M, S = M);
    return t && E.forEach(function (j) {
      return e(u, j);
    }), V && Ba(u, k), C;
  }
  function b(u, p, y, w) {
    if (typeof y === "object" && y !== null && y.type === Bi && y.key === null && (y = y.props.children), typeof y === "object" && y !== null) {
      switch (y.$$typeof) {
        case cr:
          t: {
            for (var C = y.key; p !== null;) {
              if (p.key === C) {
                if (C = y.type, C === Bi) {
                  if (p.tag === 7) {
                    a(u, p.sibling), w = i(p, y.props.children), w.return = u, u = w;
                    break t;
                  }
                } else if (p.elementType === C || typeof C === "object" && C !== null && C.$$typeof === Xa && qn(C) === p.type) {
                  a(u, p.sibling), w = i(p, y.props), Nl(w, y), w.return = u, u = w;
                  break t;
                }
                a(u, p);
                break;
              } else e(u, p);
              p = p.sibling;
            }
            y.type === Bi ? (w = Kn(y.props.children, u.mode, w, y.key), w.return = u, u = w) : (w = Dr(y.type, y.key, y.props, null, u.mode, w), Nl(w, y), w.return = u, u = w);
          }
          return s(u);
        case Ml:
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
            w = Qc(y, u.mode, w), w.return = u, u = w;
          }
          return s(u);
        case Xa:
          return y = qn(y), b(u, p, y, w);
      }
      if (zl(y)) return x(u, p, y, w);
      if (_l(y)) {
        if (C = _l(y), typeof C !== "function") throw Error(B(150));
        return y = C.call(y), A(u, p, y, w);
      }
      if (typeof y.then === "function") return b(u, p, gr(y), w);
      if (y.$$typeof === Da) return b(u, p, hr(u, y), w);
      vr(u, y);
    }
    return typeof y === "string" && y !== "" || typeof y === "number" || typeof y === "bigint" ? (y = "" + y, p !== null && p.tag === 6 ? (a(u, p.sibling), w = i(p, y), w.return = u, u = w) : (a(u, p), w = Kc(y, u.mode, w), w.return = u, u = w), s(u)) : a(u, p);
  }
  return function (u, p, y, w) {
    try {
      rs = 0;
      var C = b(u, p, y, w);
      return ji = null, C;
    } catch (E) {
      if (E === il || E === wo) throw E;
      var S = Ae(29, E, null, u.mode);
      return S.lanes = w, S.return = u, S;
    } finally {}
  };
}
var Jn = pg(!0),
  hg = pg(!1),
  Ja = !1;
function _d(t) {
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
function Mu(t, e) {
  t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
    baseState: t.baseState,
    firstBaseUpdate: t.firstBaseUpdate,
    lastBaseUpdate: t.lastBaseUpdate,
    shared: t.shared,
    callbacks: null
  });
}
function Vn(t) {
  return {
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  };
}
function Zn(t, e, a) {
  var n = t.updateQueue;
  if (n === null) return null;
  if (n = n.shared, (X & 2) !== 0) {
    var i = n.pending;
    return i === null ? e.next = e : (e.next = i.next, i.next = e), n.pending = e, e = Yr(t), sg(t, null, a), e;
  }
  return xo(t, n, e, a), Yr(t);
}
function Vl(t, e, a) {
  if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Th(t, a);
  }
}
function Vc(t, e) {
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
var zu = !1;
function Zl() {
  if (zu) {
    var t = Li;
    if (t !== null) throw t;
  }
}
function Il(t, e, a, n) {
  zu = !1;
  var i = t.updateQueue;
  Ja = !1;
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
    var m = t.alternate;
    m !== null && (m = m.updateQueue, r = m.lastBaseUpdate, r !== s && (r === null ? m.firstBaseUpdate = d : r.next = d, m.lastBaseUpdate = c));
  }
  if (l !== null) {
    var h = i.baseState;
    s = 0, m = d = c = null, r = l;
    do {
      var f = r.lane & -536870913,
        g = f !== r.lane;
      if (g ? (Y & f) === f : (n & f) === f) {
        f !== 0 && f === Ii && (zu = !0), m !== null && (m = m.next = {
          lane: 0,
          tag: r.tag,
          payload: r.payload,
          callback: null,
          next: null
        });
        t: {
          var x = t,
            A = r;
          f = e;
          var b = a;
          switch (A.tag) {
            case 1:
              if (x = A.payload, typeof x === "function") {
                h = x.call(b, h, f);
                break t;
              }
              h = x;
              break t;
            case 3:
              x.flags = x.flags & -65537 | 128;
            case 0:
              if (x = A.payload, f = typeof x === "function" ? x.call(b, h, f) : x, f === null || f === void 0) break t;
              h = ft({}, h, f);
              break t;
            case 2:
              Ja = !0;
          }
        }
        f = r.callback, f !== null && (t.flags |= 64, g && (t.flags |= 8192), g = i.callbacks, g === null ? i.callbacks = [f] : g.push(f));
      } else g = {
        lane: f,
        tag: r.tag,
        payload: r.payload,
        callback: r.callback,
        next: null
      }, m === null ? (d = m = g, c = h) : m = m.next = g, s |= f;
      if (r = r.next, r === null) if (r = i.shared.pending, r === null) break;else g = r, r = g.next, g.next = null, i.lastBaseUpdate = g, i.shared.pending = null;
    } while (1);
    m === null && (c = h), i.baseState = c, i.firstBaseUpdate = d, i.lastBaseUpdate = m, l === null && (i.shared.lanes = 0), yn |= s, t.lanes = s, t.memoizedState = h;
  }
}
function gg(t, e) {
  if (typeof t !== "function") throw Error(B(191, t));
  t.call(e);
}
function vg(t, e) {
  var a = t.callbacks;
  if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) gg(a[t], e);
}
var Wi = fa(null),
  Wr = fa(0);
function Np(t, e) {
  t = Fa, ct(Wr, t), ct(Wi, e), Fa = t | e.baseLanes;
}
function Gu() {
  ct(Wr, Fa), ct(Wi, Wi.current);
}
function Dd() {
  Fa = Wr.current, Lt(Wi), Lt(Wr);
}
var Be = fa(null),
  Fe = null;
function Pa(t) {
  var e = t.alternate;
  ct(St, St.current & 1), ct(Be, t), Fe === null && (e === null || Wi.current !== null ? Fe = t : e.memoizedState !== null && (Fe = t));
}
function Ru(t) {
  ct(St, St.current), ct(Be, t), Fe === null && (Fe = t);
}
function yg(t) {
  t.tag === 22 ? (ct(St, St.current), ct(Be, t), Fe === null && (Fe = t)) : tn(t);
}
function tn() {
  ct(St, St.current), ct(Be, Be.current);
}
function be(t) {
  Lt(Be), Fe === t && (Fe = null), Lt(St);
}
var St = fa(0);
function Xr(t) {
  for (var e = t; e !== null;) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (a !== null && (a = a.dehydrated, a === null || nd(a) || id(a))) return e;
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
  q = null,
  rt = null,
  Bt = null,
  Jr = !1,
  Ki = !1,
  $n = !1,
  $r = 0,
  os = 0,
  Qi = null,
  z9 = 0;
function bt() {
  throw Error(B(321));
}
function Nd(t, e) {
  if (e === null) return !1;
  for (var a = 0; a < e.length && a < t.length; a++) if (!Ee(t[a], e[a])) return !1;
  return !0;
}
function kd(t, e, a, n, i, l) {
  return Ga = l, q = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, F.H = t === null || t.memoizedState === null ? Wg : Ld, $n = !1, l = a(n, i), $n = !1, Ki && (l = Ag(e, a, n, i)), bg(t), l;
}
function bg(t) {
  F.H = cs;
  var e = rt !== null && rt.next !== null;
  if (Ga = 0, Bt = rt = q = null, Jr = !1, os = 0, Qi = null, e) throw Error(B(300));
  t === null || Nt || (t = t.dependencies, t !== null && Zr(t) && (Nt = !0));
}
function Ag(t, e, a, n) {
  q = t;
  var i = 0;
  do {
    if (Ki && (Qi = null), os = 0, Ki = !1, 25 <= i) throw Error(B(301));
    if (i += 1, Bt = rt = null, t.updateQueue != null) {
      var l = t.updateQueue;
      l.lastEffect = null, l.events = null, l.stores = null, l.memoCache != null && (l.memoCache.index = 0);
    }
    F.H = Xg, l = e(a, n);
  } while (Ki);
  return l;
}
function G9() {
  var t = F.H,
    e = t.useState()[0];
  return e = typeof e.then === "function" ? ws(e) : e, t = t.useState()[0], (rt !== null ? rt.memoizedState : null) !== t && (q.flags |= 1024), e;
}
function Od() {
  var t = $r !== 0;
  return $r = 0, t;
}
function Td(t, e, a) {
  e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
}
function Md(t) {
  if (Jr) {
    for (t = t.memoizedState; t !== null;) {
      var e = t.queue;
      e !== null && (e.pending = null), t = t.next;
    }
    Jr = !1;
  }
  Ga = 0, Bt = rt = q = null, Ki = !1, os = $r = 0, Qi = null;
}
function ae() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return Bt === null ? q.memoizedState = Bt = t : Bt = Bt.next = t, Bt;
}
function Et() {
  if (rt === null) {
    var t = q.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = rt.next;
  var e = Bt === null ? q.memoizedState : Bt.next;
  if (e !== null) Bt = e, rt = t;else {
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
    }, Bt === null ? q.memoizedState = Bt = t : Bt = Bt.next = t;
  }
  return Bt;
}
function Co() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function ws(t) {
  var e = os;
  return os += 1, Qi === null && (Qi = []), t = mg(Qi, t, e), e = q, (Bt === null ? e.memoizedState : Bt.next) === null && (e = e.alternate, F.H = e === null || e.memoizedState === null ? Wg : Ld), t;
}
function So(t) {
  if (t !== null && typeof t === "object") {
    if (typeof t.then === "function") return ws(t);
    if (t.$$typeof === Da) return Zt(t);
  }
  throw Error(B(438, String(t)));
}
function zd(t) {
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
  }), a === null && (a = Co(), q.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0) for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = A0;
  return e.index++, a;
}
function Ra(t, e) {
  return typeof e === "function" ? e(t) : e;
}
function kr(t) {
  var e = Et();
  return Gd(e, rt, t);
}
function Gd(t, e, a) {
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
      m = !1;
    do {
      var h = d.lane & -536870913;
      if (h !== d.lane ? (Y & h) === h : (Ga & h) === h) {
        var f = d.revertLane;
        if (f === 0) c !== null && (c = c.next = {
          lane: 0,
          revertLane: 0,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }), h === Ii && (m = !0);else if ((Ga & f) === f) {
          d = d.next, f === Ii && (m = !0);
          continue;
        } else h = {
          lane: 0,
          revertLane: d.revertLane,
          gesture: null,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null
        }, c === null ? (r = c = h, s = l) : c = c.next = h, q.lanes |= f, yn |= f;
        h = d.action, $n && a(l, h), l = d.hasEagerState ? d.eagerState : a(l, h);
      } else f = {
        lane: h,
        revertLane: d.revertLane,
        gesture: d.gesture,
        action: d.action,
        hasEagerState: d.hasEagerState,
        eagerState: d.eagerState,
        next: null
      }, c === null ? (r = c = f, s = l) : c = c.next = f, q.lanes |= h, yn |= h;
      d = d.next;
    } while (d !== null && d !== e);
    if (c === null ? s = l : c.next = r, !Ee(l, t.memoizedState) && (Nt = !0, m && (a = Li, a !== null))) throw a;
    t.memoizedState = l, t.baseState = s, t.baseQueue = c, n.lastRenderedState = l;
  }
  return i === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
}
function Zc(t) {
  var e = Et(),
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
    Ee(l, e.memoizedState) || (Nt = !0), e.memoizedState = l, e.baseQueue === null && (e.baseState = l), a.lastRenderedState = l;
  }
  return [l, n];
}
function xg(t, e, a) {
  var n = q,
    i = Et(),
    l = V;
  if (l) {
    if (a === void 0) throw Error(B(407));
    a = a();
  } else a = e();
  var s = !Ee((rt || i).memoizedState, a);
  if (s && (i.memoizedState = a, Nt = !0), i = i.queue, Rd(Sg.bind(null, n, i, t), [t]), i.getSnapshot !== e || s || Bt !== null && Bt.memoizedState.tag & 1) {
    if (n.flags |= 2048, Xi(9, {
      destroy: void 0
    }, Cg.bind(null, n, i, a, e), null), ot === null) throw Error(B(349));
    l || (Ga & 127) !== 0 || wg(n, e, a);
  }
  return a;
}
function wg(t, e, a) {
  t.flags |= 16384, t = {
    getSnapshot: e,
    value: a
  }, e = q.updateQueue, e === null ? (e = Co(), q.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
}
function Cg(t, e, a, n) {
  e.value = a, e.getSnapshot = n, Eg(e) && Bg(t);
}
function Sg(t, e, a) {
  return a(function () {
    Eg(e) && Bg(t);
  });
}
function Eg(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var a = e();
    return !Ee(t, a);
  } catch (n) {
    return !0;
  }
}
function Bg(t) {
  var e = ni(t, 2);
  e !== null && ce(e, t, 2);
}
function Uu(t) {
  var e = ae();
  if (typeof t === "function") {
    var a = t;
    if (t = a(), $n) {
      an(!0);
      try {
        a();
      } finally {
        an(!1);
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
function _g(t, e, a, n) {
  return t.baseState = a, Gd(t, rt, typeof n === "function" ? n : Ra);
}
function R9(t, e, a, n, i) {
  if (Bo(t)) throw Error(B(485));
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
    F.T !== null ? a(!0) : l.isTransition = !1, n(l), a = e.pending, a === null ? (l.next = e.pending = l, Dg(e, l)) : (l.next = a.next, e.pending = a.next = l);
  }
}
function Dg(t, e) {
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
      c !== null && c(s, r), kp(t, e, r);
    } catch (d) {
      Fu(t, e, d);
    } finally {
      l !== null && s.types !== null && (l.types = s.types), F.T = l;
    }
  } else try {
    l = a(i, n), kp(t, e, l);
  } catch (d) {
    Fu(t, e, d);
  }
}
function kp(t, e, a) {
  a !== null && typeof a === "object" && typeof a.then === "function" ? a.then(function (n) {
    Op(t, e, n);
  }, function (n) {
    return Fu(t, e, n);
  }) : Op(t, e, a);
}
function Op(t, e, a) {
  e.status = "fulfilled", e.value = a, Ng(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Dg(t, a)));
}
function Fu(t, e, a) {
  var n = t.pending;
  if (t.pending = null, n !== null) {
    n = n.next;
    do e.status = "rejected", e.reason = a, Ng(e), e = e.next; while (e !== n);
  }
  __tunnel.setUrlProp(t, "action", null);
}
function Ng(t) {
  t = t.listeners;
  for (var e = 0; e < t.length; e++) (0, t[e])();
}
function kg(t, e) {
  return e;
}
function Tp(t, e) {
  if (V) {
    var a = ot.formState;
    if (a !== null) {
      t: {
        var n = q;
        if (V) {
          if (dt) {
            e: {
              var i = dt;
              for (var l = Ue; i.nodeType !== 8;) {
                if (!l) {
                  i = null;
                  break e;
                }
                if (i = qe(i.nextSibling), i === null) {
                  i = null;
                  break e;
                }
              }
              l = i.data, i = l === "F!" || l === "F" ? i : null;
            }
            if (i) {
              dt = qe(i.nextSibling), n = i.data === "F!";
              break t;
            }
          }
          gn(n);
        }
        n = !1;
      }
      n && (e = a[0]);
    }
  }
  return a = ae(), a.memoizedState = a.baseState = e, n = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: kg,
    lastRenderedState: e
  }, a.queue = n, a = Vg.bind(null, q, n), n.dispatch = a, n = Uu(!1), l = qd.bind(null, q, !1, n.queue), n = ae(), i = {
    state: e,
    dispatch: null,
    action: t,
    pending: null
  }, n.queue = i, a = R9.bind(null, q, i, l, a), i.dispatch = a, n.memoizedState = t, [e, a, !1];
}
function Mp(t) {
  var e = Et();
  return Og(e, rt, t);
}
function Og(t, e, a) {
  if (e = Gd(t, e, kg)[0], t = kr(Ra)[0], typeof e === "object" && e !== null && typeof e.then === "function") try {
    var n = ws(e);
  } catch (s) {
    if (s === il) throw wo;
    throw s;
  } else n = e;
  e = Et();
  var i = e.queue,
    l = i.dispatch;
  return a !== e.memoizedState && (q.flags |= 2048, Xi(9, {
    destroy: void 0
  }, U9.bind(null, i, a), null)), [n, l, t];
}
function U9(t, e) {
  __tunnel.setUrlProp(t, "action", e);
}
function zp(t) {
  var e = Et(),
    a = rt;
  if (a !== null) return Og(e, a, t);
  Et(), e = e.memoizedState, a = Et();
  var n = a.queue.dispatch;
  return a.memoizedState = t, [e, n, !1];
}
function Xi(t, e, a, n) {
  return t = {
    tag: t,
    create: a,
    deps: n,
    inst: e,
    next: null
  }, e = q.updateQueue, e === null && (e = Co(), q.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (n = a.next, a.next = t, t.next = n, e.lastEffect = t), t;
}
function Tg() {
  return Et().memoizedState;
}
function Or(t, e, a, n) {
  var i = ae();
  q.flags |= t, i.memoizedState = Xi(1 | e, {
    destroy: void 0
  }, a, n === void 0 ? null : n);
}
function Eo(t, e, a, n) {
  var i = Et();
  n = n === void 0 ? null : n;
  var l = i.memoizedState.inst;
  rt !== null && n !== null && Nd(n, rt.memoizedState.deps) ? i.memoizedState = Xi(e, l, a, n) : (q.flags |= t, i.memoizedState = Xi(1 | e, l, a, n));
}
function Gp(t, e) {
  Or(8390656, 8, t, e);
}
function Rd(t, e) {
  Eo(2048, 8, t, e);
}
function F9(t) {
  q.flags |= 4;
  var e = q.updateQueue;
  if (e === null) e = Co(), q.updateQueue = e, e.events = [t];else {
    var a = e.events;
    a === null ? e.events = [t] : a.push(t);
  }
}
function Mg(t) {
  var e = Et().memoizedState;
  return F9({
    ref: e,
    nextImpl: t
  }), function () {
    if ((X & 2) !== 0) throw Error(B(440));
    return e.impl.apply(void 0, arguments);
  };
}
function zg(t, e) {
  return Eo(4, 2, t, e);
}
function Gg(t, e) {
  return Eo(4, 4, t, e);
}
function Rg(t, e) {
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
function Ug(t, e, a) {
  a = a !== null && a !== void 0 ? a.concat([t]) : null, Eo(4, 4, Rg.bind(null, e, t), a);
}
function Ud() {}
function Fg(t, e) {
  var a = Et();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Nd(e, n[1])) return n[0];
  return a.memoizedState = [t, e], t;
}
function Hg(t, e) {
  var a = Et();
  e = e === void 0 ? null : e;
  var n = a.memoizedState;
  if (e !== null && Nd(e, n[1])) return n[0];
  if (n = t(), $n) {
    an(!0);
    try {
      t();
    } finally {
      an(!1);
    }
  }
  return a.memoizedState = [n, e], n;
}
function Fd(t, e, a) {
  if (a === void 0 || (Ga & 1073741824) !== 0 && (Y & 261930) === 0) return t.memoizedState = e;
  return t.memoizedState = a, t = Sv(), q.lanes |= t, yn |= t, a;
}
function qg(t, e, a, n) {
  if (Ee(a, e)) return a;
  if (Wi.current !== null) return t = Fd(t, a, n), Ee(t, e) || (Nt = !0), t;
  if ((Ga & 42) === 0 || (Ga & 1073741824) !== 0 && (Y & 261930) === 0) return Nt = !0, t.memoizedState = a;
  return t = Sv(), q.lanes |= t, yn |= t, e;
}
function Lg(t, e, a, n, i) {
  var l = J.p;
  J.p = l !== 0 && 8 > l ? l : 8;
  var s = F.T,
    r = {};
  F.T = r, qd(t, !1, e, a);
  try {
    var c = i(),
      d = F.S;
    if (d !== null && d(r, c), c !== null && typeof c === "object" && typeof c.then === "function") {
      var m = M9(c, n);
      Wl(t, e, m, He(t));
    } else Wl(t, e, n, He(t));
  } catch (h) {
    Wl(t, e, {
      then: function () {},
      status: "rejected",
      reason: h
    }, He());
  } finally {
    J.p = l, s !== null && r.types !== null && (s.types = r.types), F.T = s;
  }
}
function H9() {}
function Hu(t, e, a, n) {
  if (t.tag !== 5) throw Error(B(476));
  var i = jg(t).queue;
  Lg(t, i, e, jn, a === null ? H9 : function () {
    return Kg(t), a(n);
  });
}
function jg(t) {
  var e = t.memoizedState;
  if (e !== null) return e;
  e = {
    memoizedState: jn,
    baseState: jn,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ra,
      lastRenderedState: jn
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
function Kg(t) {
  var e = jg(t);
  e.next === null && (e = t.alternate.memoizedState), Wl(t, e.next.queue, {}, He());
}
function Hd() {
  return Zt(fs);
}
function Qg() {
  return Et().memoizedState;
}
function Yg() {
  return Et().memoizedState;
}
function q9(t) {
  for (var e = t.return; e !== null;) {
    switch (e.tag) {
      case 24:
      case 3:
        var a = He();
        t = Vn(a);
        var n = Zn(e, t, a);
        n !== null && (ce(n, e, a), Vl(n, e, a)), e = {
          cache: Sd()
        }, t.payload = e;
        return;
    }
    e = e.return;
  }
}
function L9(t, e, a) {
  var n = He();
  a = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Bo(t) ? Zg(e, a) : (a = Ad(t, e, a, n), a !== null && (ce(a, t, n), Ig(a, e, n)));
}
function Vg(t, e, a) {
  var n = He();
  Wl(t, e, a, n);
}
function Wl(t, e, a, n) {
  var i = {
    lane: n,
    revertLane: 0,
    gesture: null,
    action: a,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (Bo(t)) Zg(e, i);else {
    var l = t.alternate;
    if (t.lanes === 0 && (l === null || l.lanes === 0) && (l = e.lastRenderedReducer, l !== null)) try {
      var s = e.lastRenderedState,
        r = l(s, a);
      if (i.hasEagerState = !0, i.eagerState = r, Ee(r, s)) return xo(t, e, i, 0), ot === null && Ao(), !1;
    } catch (c) {} finally {}
    if (a = Ad(t, e, i, n), a !== null) return ce(a, t, n), Ig(a, e, n), !0;
  }
  return !1;
}
function qd(t, e, a, n) {
  if (n = {
    lane: 2,
    revertLane: Wd(),
    gesture: null,
    action: n,
    hasEagerState: !1,
    eagerState: null,
    next: null
  }, Bo(t)) {
    if (e) throw Error(B(479));
  } else e = Ad(t, a, n, 2), e !== null && ce(e, t, 2);
}
function Bo(t) {
  var e = t.alternate;
  return t === q || e !== null && e === q;
}
function Zg(t, e) {
  Ki = Jr = !0;
  var a = t.pending;
  a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
}
function Ig(t, e, a) {
  if ((a & 4194048) !== 0) {
    var n = e.lanes;
    n &= t.pendingLanes, a |= n, e.lanes = a, Th(t, a);
  }
}
var cs = {
  readContext: Zt,
  use: So,
  useCallback: bt,
  useContext: bt,
  useEffect: bt,
  useImperativeHandle: bt,
  useLayoutEffect: bt,
  useInsertionEffect: bt,
  useMemo: bt,
  useReducer: bt,
  useRef: bt,
  useState: bt,
  useDebugValue: bt,
  useDeferredValue: bt,
  useTransition: bt,
  useSyncExternalStore: bt,
  useId: bt,
  useHostTransitionStatus: bt,
  useFormState: bt,
  useActionState: bt,
  useOptimistic: bt,
  useMemoCache: bt,
  useCacheRefresh: bt
};
cs.useEffectEvent = bt;
var Wg = {
    readContext: Zt,
    use: So,
    useCallback: function (t, e) {
      return ae().memoizedState = [t, e === void 0 ? null : e], t;
    },
    useContext: Zt,
    useEffect: Gp,
    useImperativeHandle: function (t, e, a) {
      a = a !== null && a !== void 0 ? a.concat([t]) : null, Or(4194308, 4, Rg.bind(null, e, t), a);
    },
    useLayoutEffect: function (t, e) {
      return Or(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      Or(4, 2, t, e);
    },
    useMemo: function (t, e) {
      var a = ae();
      e = e === void 0 ? null : e;
      var n = t();
      if ($n) {
        an(!0);
        try {
          t();
        } finally {
          an(!1);
        }
      }
      return a.memoizedState = [n, e], n;
    },
    useReducer: function (t, e, a) {
      var n = ae();
      if (a !== void 0) {
        var i = a(e);
        if ($n) {
          an(!0);
          try {
            a(e);
          } finally {
            an(!1);
          }
        }
      } else i = e;
      return n.memoizedState = n.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, n.queue = t, t = t.dispatch = L9.bind(null, q, t), [n.memoizedState, t];
    },
    useRef: function (t) {
      var e = ae();
      return t = {
        current: t
      }, e.memoizedState = t;
    },
    useState: function (t) {
      t = Uu(t);
      var e = t.queue,
        a = Vg.bind(null, q, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Ud,
    useDeferredValue: function (t, e) {
      var a = ae();
      return Fd(a, t, e);
    },
    useTransition: function () {
      var t = Uu(!1);
      return t = Lg.bind(null, q, t.queue, !0, !1), ae().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function (t, e, a) {
      var n = q,
        i = ae();
      if (V) {
        if (a === void 0) throw Error(B(407));
        a = a();
      } else {
        if (a = e(), ot === null) throw Error(B(349));
        (Y & 127) !== 0 || wg(n, e, a);
      }
      i.memoizedState = a;
      var l = {
        value: a,
        getSnapshot: e
      };
      return i.queue = l, Gp(Sg.bind(null, n, l, t), [t]), n.flags |= 2048, Xi(9, {
        destroy: void 0
      }, Cg.bind(null, n, l, a, e), null), a;
    },
    useId: function () {
      var t = ae(),
        e = ot.identifierPrefix;
      if (V) {
        var a = ca,
          n = oa;
        a = (n & ~(1 << 32 - Se(n) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = $r++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else a = z9++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Hd,
    useFormState: Tp,
    useActionState: Tp,
    useOptimistic: function (t) {
      var e = ae();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = qd.bind(null, q, !0, a), a.dispatch = e, [t, e];
    },
    useMemoCache: zd,
    useCacheRefresh: function () {
      return ae().memoizedState = q9.bind(null, q);
    },
    useEffectEvent: function (t) {
      var e = ae(),
        a = {
          impl: t
        };
      return e.memoizedState = a, function () {
        if ((X & 2) !== 0) throw Error(B(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  },
  Ld = {
    readContext: Zt,
    use: So,
    useCallback: Fg,
    useContext: Zt,
    useEffect: Rd,
    useImperativeHandle: Ug,
    useInsertionEffect: zg,
    useLayoutEffect: Gg,
    useMemo: Hg,
    useReducer: kr,
    useRef: Tg,
    useState: function () {
      return kr(Ra);
    },
    useDebugValue: Ud,
    useDeferredValue: function (t, e) {
      var a = Et();
      return qg(a, rt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = kr(Ra)[0],
        e = Et().memoizedState;
      return [typeof t === "boolean" ? t : ws(t), e];
    },
    useSyncExternalStore: xg,
    useId: Qg,
    useHostTransitionStatus: Hd,
    useFormState: Mp,
    useActionState: Mp,
    useOptimistic: function (t, e) {
      var a = Et();
      return _g(a, rt, t, e);
    },
    useMemoCache: zd,
    useCacheRefresh: Yg
  };
Ld.useEffectEvent = Mg;
var Xg = {
  readContext: Zt,
  use: So,
  useCallback: Fg,
  useContext: Zt,
  useEffect: Rd,
  useImperativeHandle: Ug,
  useInsertionEffect: zg,
  useLayoutEffect: Gg,
  useMemo: Hg,
  useReducer: Zc,
  useRef: Tg,
  useState: function () {
    return Zc(Ra);
  },
  useDebugValue: Ud,
  useDeferredValue: function (t, e) {
    var a = Et();
    return rt === null ? Fd(a, t, e) : qg(a, rt.memoizedState, t, e);
  },
  useTransition: function () {
    var t = Zc(Ra)[0],
      e = Et().memoizedState;
    return [typeof t === "boolean" ? t : ws(t), e];
  },
  useSyncExternalStore: xg,
  useId: Qg,
  useHostTransitionStatus: Hd,
  useFormState: zp,
  useActionState: zp,
  useOptimistic: function (t, e) {
    var a = Et();
    if (rt !== null) return _g(a, rt, t, e);
    return a.baseState = t, [t, a.queue.dispatch];
  },
  useMemoCache: zd,
  useCacheRefresh: Yg
};
Xg.useEffectEvent = Mg;
function Ic(t, e, a, n) {
  e = t.memoizedState, a = a(n, e), a = a === null || a === void 0 ? e : ft({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
}
var qu = {
  enqueueSetState: function (t, e, a) {
    t = t._reactInternals;
    var n = He(),
      i = Vn(n);
    i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Zn(t, i, n), e !== null && (ce(e, t, n), Vl(e, t, n));
  },
  enqueueReplaceState: function (t, e, a) {
    t = t._reactInternals;
    var n = He(),
      i = Vn(n);
    i.tag = 1, i.payload = e, a !== void 0 && a !== null && (i.callback = a), e = Zn(t, i, n), e !== null && (ce(e, t, n), Vl(e, t, n));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var a = He(),
      n = Vn(a);
    n.tag = 2, e !== void 0 && e !== null && (n.callback = e), e = Zn(t, n, a), e !== null && (ce(e, t, a), Vl(e, t, a));
  }
};
function Rp(t, e, a, n, i, l, s) {
  return t = t.stateNode, typeof t.shouldComponentUpdate === "function" ? t.shouldComponentUpdate(n, l, s) : e.prototype && e.prototype.isPureReactComponent ? !is(a, n) || !is(i, l) : !0;
}
function Up(t, e, a, n) {
  t = e.state, typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(a, n), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(a, n), e.state !== t && qu.enqueueReplaceState(e, e.state, null);
}
function Pn(t, e) {
  var a = e;
  if ("ref" in e) {
    a = {};
    for (var n in e) n !== "ref" && (a[n] = e[n]);
  }
  if (t = t.defaultProps) {
    a === e && (a = ft({}, a));
    for (var i in t) a[i] === void 0 && (a[i] = t[i]);
  }
  return a;
}
function j9(t) {
  Qr(t);
}
function K9(t) {
  console.error(t);
}
function Q9(t) {
  Qr(t);
}
function Pr(t, e) {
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
function Fp(t, e, a) {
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
function Lu(t, e, a) {
  return a = Vn(a), a.tag = 3, a.payload = {
    element: null
  }, a.callback = function () {
    Pr(t, e);
  }, a;
}
function Jg(t) {
  return t = Vn(t), t.tag = 3, t;
}
function $g(t, e, a, n) {
  var i = a.type.getDerivedStateFromError;
  if (typeof i === "function") {
    var l = n.value;
    t.payload = function () {
      return i(l);
    }, t.callback = function () {
      Fp(e, a, n);
    };
  }
  var s = a.stateNode;
  s !== null && typeof s.componentDidCatch === "function" && (t.callback = function () {
    Fp(e, a, n), typeof i !== "function" && (un === null ? un = new Set([this]) : un.add(this));
    var r = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: r !== null ? r : ""
    });
  });
}
function Y9(t, e, a, n, i) {
  if (a.flags |= 32768, n !== null && typeof n === "object" && typeof n.then === "function") {
    if (e = a.alternate, e !== null && nl(e, a, i, !0), a = Be.current, a !== null) {
      switch (a.tag) {
        case 31:
        case 13:
          return Fe === null ? io() : a.alternate === null && At === 0 && (At = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, n === Ir ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([n]) : e.add(n), lu(t, n, i)), !1;
        case 22:
          return a.flags |= 65536, n === Ir ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([n])
          }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([n]) : a.add(n)), lu(t, n, i)), !1;
      }
      throw Error(B(435, a.tag));
    }
    return lu(t, n, i), io(), !1;
  }
  if (V) return e = Be.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, n !== Du && (t = Error(B(422), {
    cause: n
  }), ss(Re(t, a)))) : (n !== Du && (e = Error(B(423), {
    cause: n
  }), ss(Re(e, a))), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, n = Re(n, a), i = Lu(t.stateNode, n, i), Vc(t, i), At !== 4 && (At = 2)), !1;
  var l = Error(B(520), {
    cause: n
  });
  if (l = Re(l, a), $l === null ? $l = [l] : $l.push(l), At !== 4 && (At = 2), e === null) return !0;
  n = Re(n, a), a = e;
  do {
    switch (a.tag) {
      case 3:
        return a.flags |= 65536, t = i & -i, a.lanes |= t, t = Lu(a.stateNode, n, t), Vc(a, t), !1;
      case 1:
        if (e = a.type, l = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError === "function" || l !== null && typeof l.componentDidCatch === "function" && (un === null || !un.has(l)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = Jg(i), $g(i, t, a, n), Vc(a, i), !1;
    }
    a = a.return;
  } while (a !== null);
  return !1;
}
var jd = Error(B(461)),
  Nt = !1;
function Qt(t, e, a, n) {
  e.child = t === null ? hg(e, null, a, n) : Jn(e, t.child, a, n);
}
function Hp(t, e, a, n, i) {
  a = a.render;
  var l = e.ref;
  if ("ref" in n) {
    var s = {};
    for (var r in n) r !== "ref" && (s[r] = n[r]);
  } else s = n;
  if (Xn(e), n = kd(t, e, a, s, l, i), r = Od(), t !== null && !Nt) return Td(t, e, i), Ua(t, e, i);
  return V && r && wd(e), e.flags |= 1, Qt(t, e, n, i), e.child;
}
function qp(t, e, a, n, i) {
  if (t === null) {
    var l = a.type;
    if (typeof l === "function" && !xd(l) && l.defaultProps === void 0 && a.compare === null) return e.tag = 15, e.type = l, Pg(t, e, l, n, i);
    return t = Dr(a.type, null, n, e, e.mode, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  if (l = t.child, !Kd(t, i)) {
    var s = l.memoizedProps;
    if (a = a.compare, a = a !== null ? a : is, a(s, n) && t.ref === e.ref) return Ua(t, e, i);
  }
  return e.flags |= 1, t = Oa(l, n), t.ref = e.ref, t.return = e, e.child = t;
}
function Pg(t, e, a, n, i) {
  if (t !== null) {
    var l = t.memoizedProps;
    if (is(l, n) && t.ref === e.ref) if (Nt = !1, e.pendingProps = n = l, Kd(t, i)) (t.flags & 131072) !== 0 && (Nt = !0);else return e.lanes = t.lanes, Ua(t, e, i);
  }
  return ju(t, e, a, n, i);
}
function tv(t, e, a, n) {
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
      return Lp(t, e, l, a, n);
    }
    if ((a & 536870912) !== 0) e.memoizedState = {
      baseLanes: 0,
      cachePool: null
    }, t !== null && Nr(e, l !== null ? l.cachePool : null), l !== null ? Np(e, l) : Gu(), yg(e);else return n = e.lanes = 536870912, Lp(t, e, l !== null ? l.baseLanes | a : a, a, n);
  } else l !== null ? (Nr(e, l.cachePool), Np(e, l), tn(e), e.memoizedState = null) : (t !== null && Nr(e, null), Gu(), tn(e));
  return Qt(t, e, i, a), e.child;
}
function Fl(t, e) {
  return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  }), e.sibling;
}
function Lp(t, e, a, n, i) {
  var l = Ed();
  return l = l === null ? null : {
    parent: Dt._currentValue,
    pool: l
  }, e.memoizedState = {
    baseLanes: a,
    cachePool: l
  }, t !== null && Nr(e, null), Gu(), yg(e), t !== null && nl(t, e, n, !0), e.childLanes = i, null;
}
function Tr(t, e) {
  return e = to({
    mode: e.mode,
    children: e.children
  }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e;
}
function jp(t, e, a) {
  return Jn(e, t.child, null, a), t = Tr(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
}
function V9(t, e, a) {
  var n = e.pendingProps,
    i = (e.flags & 128) !== 0;
  if (e.flags &= -129, t === null) {
    if (V) {
      if (n.mode === "hidden") return t = Tr(e, n), e.lanes = 536870912, Fl(null, t);
      if (Ru(e), (t = dt) ? (t = Zv(t, Ue), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: hn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = og(t), a.return = e, e.child = a, Vt = e, dt = null)) : t = null, t === null) throw gn(e);
      return e.lanes = 536870912, null;
    }
    return Tr(e, n);
  }
  var l = t.memoizedState;
  if (l !== null) {
    var s = l.dehydrated;
    if (Ru(e), i) {
      if (e.flags & 256) e.flags &= -257, e = jp(t, e, a);else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;else throw Error(B(558));
    } else if (Nt || nl(t, e, a, !1), i = (a & t.childLanes) !== 0, Nt || i) {
      if (n = ot, n !== null && (s = Mh(n, a), s !== 0 && s !== l.retryLane)) throw l.retryLane = s, ni(t, s), ce(n, t, s), jd;
      io(), e = jp(t, e, a);
    } else t = l.treeContext, dt = qe(s.nextSibling), Vt = e, V = !0, cn = null, Ue = !1, t !== null && ug(e, t), e = Tr(e, n), e.flags |= 4096;
    return e;
  }
  return t = Oa(t.child, {
    mode: n.mode,
    children: n.children
  }), t.ref = e.ref, e.child = t, t.return = e, t;
}
function Mr(t, e) {
  var a = e.ref;
  if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);else {
    if (typeof a !== "function" && typeof a !== "object") throw Error(B(284));
    if (t === null || t.ref !== a) e.flags |= 4194816;
  }
}
function ju(t, e, a, n, i) {
  if (Xn(e), a = kd(t, e, a, n, void 0, i), n = Od(), t !== null && !Nt) return Td(t, e, i), Ua(t, e, i);
  return V && n && wd(e), e.flags |= 1, Qt(t, e, a, i), e.child;
}
function Kp(t, e, a, n, i, l) {
  if (Xn(e), e.updateQueue = null, a = Ag(e, n, a, i), bg(t), n = Od(), t !== null && !Nt) return Td(t, e, l), Ua(t, e, l);
  return V && n && wd(e), e.flags |= 1, Qt(t, e, a, l), e.child;
}
function Qp(t, e, a, n, i) {
  if (Xn(e), e.stateNode === null) {
    var l = zi,
      s = a.contextType;
    typeof s === "object" && s !== null && (l = Zt(s)), l = new a(n, l), e.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, l.updater = qu, e.stateNode = l, l._reactInternals = e, l = e.stateNode, l.props = n, l.state = e.memoizedState, l.refs = {}, _d(e), s = a.contextType, l.context = typeof s === "object" && s !== null ? Zt(s) : zi, l.state = e.memoizedState, s = a.getDerivedStateFromProps, typeof s === "function" && (Ic(e, a, s, n), l.state = e.memoizedState), typeof a.getDerivedStateFromProps === "function" || typeof l.getSnapshotBeforeUpdate === "function" || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (s = l.state, typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount(), s !== l.state && qu.enqueueReplaceState(l, l.state, null), Il(e, n, l, i), Zl(), l.state = e.memoizedState), typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !0;
  } else if (t === null) {
    l = e.stateNode;
    var r = e.memoizedProps,
      c = Pn(a, r);
    l.props = c;
    var d = l.context,
      m = a.contextType;
    s = zi, typeof m === "object" && m !== null && (s = Zt(m));
    var h = a.getDerivedStateFromProps;
    m = typeof h === "function" || typeof l.getSnapshotBeforeUpdate === "function", r = e.pendingProps !== r, m || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (r || d !== s) && Up(e, l, n, s), Ja = !1;
    var f = e.memoizedState;
    l.state = f, Il(e, n, l, i), Zl(), d = e.memoizedState, r || f !== d || Ja ? (typeof h === "function" && (Ic(e, a, h, n), d = e.memoizedState), (c = Ja || Rp(e, a, c, n, f, d, s)) ? (m || typeof l.UNSAFE_componentWillMount !== "function" && typeof l.componentWillMount !== "function" || (typeof l.componentWillMount === "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount === "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount === "function" && (e.flags |= 4194308)) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = d), l.props = n, l.state = d, l.context = s, n = c) : (typeof l.componentDidMount === "function" && (e.flags |= 4194308), n = !1);
  } else {
    l = e.stateNode, Mu(t, e), s = e.memoizedProps, m = Pn(a, s), l.props = m, h = e.pendingProps, f = l.context, d = a.contextType, c = zi, typeof d === "object" && d !== null && (c = Zt(d)), r = a.getDerivedStateFromProps, (d = typeof r === "function" || typeof l.getSnapshotBeforeUpdate === "function") || typeof l.UNSAFE_componentWillReceiveProps !== "function" && typeof l.componentWillReceiveProps !== "function" || (s !== h || f !== c) && Up(e, l, n, c), Ja = !1, f = e.memoizedState, l.state = f, Il(e, n, l, i), Zl();
    var g = e.memoizedState;
    s !== h || f !== g || Ja || t !== null && t.dependencies !== null && Zr(t.dependencies) ? (typeof r === "function" && (Ic(e, a, r, n), g = e.memoizedState), (m = Ja || Rp(e, a, m, n, f, g, c) || t !== null && t.dependencies !== null && Zr(t.dependencies)) ? (d || typeof l.UNSAFE_componentWillUpdate !== "function" && typeof l.componentWillUpdate !== "function" || (typeof l.componentWillUpdate === "function" && l.componentWillUpdate(n, g, c), typeof l.UNSAFE_componentWillUpdate === "function" && l.UNSAFE_componentWillUpdate(n, g, c)), typeof l.componentDidUpdate === "function" && (e.flags |= 4), typeof l.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024)) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && f === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && f === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = g), l.props = n, l.state = g, l.context = c, n = m) : (typeof l.componentDidUpdate !== "function" || s === t.memoizedProps && f === t.memoizedState || (e.flags |= 4), typeof l.getSnapshotBeforeUpdate !== "function" || s === t.memoizedProps && f === t.memoizedState || (e.flags |= 1024), n = !1);
  }
  return l = n, Mr(t, e), n = (e.flags & 128) !== 0, l || n ? (l = e.stateNode, a = n && typeof a.getDerivedStateFromError !== "function" ? null : l.render(), e.flags |= 1, t !== null && n ? (e.child = Jn(e, t.child, null, i), e.child = Jn(e, null, a, i)) : Qt(t, e, a, i), e.memoizedState = l.state, t = e.child) : t = Ua(t, e, i), t;
}
function Yp(t, e, a, n) {
  return Wn(), e.flags |= 256, Qt(t, e, a, n), e.child;
}
var Wc = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0,
  hydrationErrors: null
};
function Xc(t) {
  return {
    baseLanes: t,
    cachePool: fg()
  };
}
function Jc(t, e, a) {
  return t = t !== null ? t.childLanes & ~a : 0, e && (t |= xe), t;
}
function ev(t, e, a) {
  var n = e.pendingProps,
    i = !1,
    l = (e.flags & 128) !== 0,
    s;
  if ((s = l) || (s = t !== null && t.memoizedState === null ? !1 : (St.current & 2) !== 0), s && (i = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
    if (V) {
      if (i ? Pa(e) : tn(e), (t = dt) ? (t = Zv(t, Ue), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
        dehydrated: t,
        treeContext: hn !== null ? {
          id: oa,
          overflow: ca
        } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, a = og(t), a.return = e, e.child = a, Vt = e, dt = null)) : t = null, t === null) throw gn(e);
      return id(t) ? e.lanes = 32 : e.lanes = 536870912, null;
    }
    var r = n.children;
    if (n = n.fallback, i) return tn(e), i = e.mode, r = to({
      mode: "hidden",
      children: r
    }, i), n = Kn(n, i, a, null), r.return = e, n.return = e, r.sibling = n, e.child = r, n = e.child, n.memoizedState = Xc(a), n.childLanes = Jc(t, s, a), e.memoizedState = Wc, Fl(null, n);
    return Pa(e), Ku(e, r);
  }
  var c = t.memoizedState;
  if (c !== null && (r = c.dehydrated, r !== null)) {
    if (l) e.flags & 256 ? (Pa(e), e.flags &= -257, e = $c(t, e, a)) : e.memoizedState !== null ? (tn(e), e.child = t.child, e.flags |= 128, e = null) : (tn(e), r = n.fallback, i = e.mode, n = to({
      mode: "visible",
      children: n.children
    }, i), r = Kn(r, i, a, null), r.flags |= 2, n.return = e, r.return = e, n.sibling = r, e.child = n, Jn(e, t.child, null, a), n = e.child, n.memoizedState = Xc(a), n.childLanes = Jc(t, s, a), e.memoizedState = Wc, e = Fl(null, n));else if (Pa(e), id(r)) {
      if (s = r.nextSibling && r.nextSibling.dataset, s) var d = s.dgst;
      s = d, n = Error(B(419)), n.stack = "", n.digest = s, ss({
        value: n,
        source: null,
        stack: null
      }), e = $c(t, e, a);
    } else if (Nt || nl(t, e, a, !1), s = (a & t.childLanes) !== 0, Nt || s) {
      if (s = ot, s !== null && (n = Mh(s, a), n !== 0 && n !== c.retryLane)) throw c.retryLane = n, ni(t, n), ce(s, t, n), jd;
      nd(r) || io(), e = $c(t, e, a);
    } else nd(r) ? (e.flags |= 192, e.child = t.child, e = null) : (t = c.treeContext, dt = qe(r.nextSibling), Vt = e, V = !0, cn = null, Ue = !1, t !== null && ug(e, t), e = Ku(e, n.children), e.flags |= 4096);
    return e;
  }
  if (i) return tn(e), r = n.fallback, i = e.mode, c = t.child, d = c.sibling, n = Oa(c, {
    mode: "hidden",
    children: n.children
  }), n.subtreeFlags = c.subtreeFlags & 65011712, d !== null ? r = Oa(d, r) : (r = Kn(r, i, a, null), r.flags |= 2), r.return = e, n.return = e, n.sibling = r, e.child = n, Fl(null, n), n = e.child, r = t.child.memoizedState, r === null ? r = Xc(a) : (i = r.cachePool, i !== null ? (c = Dt._currentValue, i = i.parent !== c ? {
    parent: c,
    pool: c
  } : i) : i = fg(), r = {
    baseLanes: r.baseLanes | a,
    cachePool: i
  }), n.memoizedState = r, n.childLanes = Jc(t, s, a), e.memoizedState = Wc, Fl(t.child, n);
  return Pa(e), a = t.child, t = a.sibling, a = Oa(a, {
    mode: "visible",
    children: n.children
  }), a.return = e, a.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = a, e.memoizedState = null, a;
}
function Ku(t, e) {
  return e = to({
    mode: "visible",
    children: e
  }, t.mode), e.return = t, t.child = e;
}
function to(t, e) {
  return t = Ae(22, t, null, e), t.lanes = 0, t;
}
function $c(t, e, a) {
  return Jn(e, t.child, null, a), t = Ku(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t;
}
function Vp(t, e, a) {
  t.lanes |= e;
  var n = t.alternate;
  n !== null && (n.lanes |= e), ku(t.return, e, a);
}
function Pc(t, e, a, n, i, l) {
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
function av(t, e, a) {
  var n = e.pendingProps,
    i = n.revealOrder,
    l = n.tail;
  n = n.children;
  var s = St.current,
    r = (s & 2) !== 0;
  if (r ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, ct(St, s), Qt(t, e, n, a), n = V ? ls : 0, !r && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
    if (t.tag === 13) t.memoizedState !== null && Vp(t, a, e);else if (t.tag === 19) Vp(t, a, e);else if (t.child !== null) {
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
      for (i = null; a !== null;) t = a.alternate, t !== null && Xr(t) === null && (i = a), a = a.sibling;
      a = i, a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), Pc(e, !1, i, a, l, n);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      a = null, i = e.child;
      for (e.child = null; i !== null;) {
        if (t = i.alternate, t !== null && Xr(t) === null) {
          e.child = i;
          break;
        }
        t = i.sibling, i.sibling = a, a = i, i = t;
      }
      Pc(e, !0, a, null, l, n);
      break;
    case "together":
      Pc(e, !1, null, null, void 0, n);
      break;
    default:
      e.memoizedState = null;
  }
  return e.child;
}
function Ua(t, e, a) {
  if (t !== null && (e.dependencies = t.dependencies), yn |= e.lanes, (a & e.childLanes) === 0) if (t !== null) {
    if (nl(t, e, a, !1), (a & e.childLanes) === 0) return null;
  } else return null;
  if (t !== null && e.child !== t.child) throw Error(B(153));
  if (e.child !== null) {
    t = e.child, a = Oa(t, t.pendingProps), e.child = a;
    for (a.return = e; t.sibling !== null;) t = t.sibling, a = a.sibling = Oa(t, t.pendingProps), a.return = e;
    a.sibling = null;
  }
  return e.child;
}
function Kd(t, e) {
  if ((t.lanes & e) !== 0) return !0;
  return t = t.dependencies, t !== null && Zr(t) ? !0 : !1;
}
function Z9(t, e, a) {
  switch (e.tag) {
    case 3:
      qr(e, e.stateNode.containerInfo), $a(e, Dt, t.memoizedState.cache), Wn();
      break;
    case 27:
    case 5:
      vu(e);
      break;
    case 4:
      qr(e, e.stateNode.containerInfo);
      break;
    case 10:
      $a(e, e.type, e.memoizedProps.value);
      break;
    case 31:
      if (e.memoizedState !== null) return e.flags |= 128, Ru(e), null;
      break;
    case 13:
      var n = e.memoizedState;
      if (n !== null) {
        if (n.dehydrated !== null) return Pa(e), e.flags |= 128, null;
        if ((a & e.child.childLanes) !== 0) return ev(t, e, a);
        return Pa(e), t = Ua(t, e, a), t !== null ? t.sibling : null;
      }
      Pa(e);
      break;
    case 19:
      var i = (t.flags & 128) !== 0;
      if (n = (a & e.childLanes) !== 0, n || (nl(t, e, a, !1), n = (a & e.childLanes) !== 0), i) {
        if (n) return av(t, e, a);
        e.flags |= 128;
      }
      if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ct(St, St.current), n) break;else return null;
    case 22:
      return e.lanes = 0, tv(t, e, a, e.pendingProps);
    case 24:
      $a(e, Dt, t.memoizedState.cache);
  }
  return Ua(t, e, a);
}
function nv(t, e, a) {
  if (t !== null) {
    if (t.memoizedProps !== e.pendingProps) Nt = !0;else {
      if (!Kd(t, a) && (e.flags & 128) === 0) return Nt = !1, Z9(t, e, a);
      Nt = (t.flags & 131072) !== 0 ? !0 : !1;
    }
  } else Nt = !1, V && (e.flags & 1048576) !== 0 && cg(e, ls, e.index);
  switch (e.lanes = 0, e.tag) {
    case 16:
      t: {
        var n = e.pendingProps;
        if (t = qn(e.elementType), e.type = t, typeof t === "function") xd(t) ? (n = Pn(t, n), e.tag = 1, e = Qp(null, e, t, n, a)) : (e.tag = 0, e = ju(null, e, t, n, a));else {
          if (t !== void 0 && t !== null) {
            var i = t.$$typeof;
            if (i === od) {
              e.tag = 11, e = Hp(null, e, t, n, a);
              break t;
            } else if (i === cd) {
              e.tag = 14, e = qp(null, e, t, n, a);
              break t;
            }
          }
          throw e = hu(t) || t, Error(B(306, e, ""));
        }
      }
      return e;
    case 0:
      return ju(t, e, e.type, e.pendingProps, a);
    case 1:
      return n = e.type, i = Pn(n, e.pendingProps), Qp(t, e, n, i, a);
    case 3:
      t: {
        if (qr(e, e.stateNode.containerInfo), t === null) throw Error(B(387));
        n = e.pendingProps;
        var l = e.memoizedState;
        i = l.element, Mu(t, e), Il(e, n, null, a);
        var s = e.memoizedState;
        if (n = s.cache, $a(e, Dt, n), n !== l.cache && Ou(e, [Dt], a, !0), Zl(), n = s.element, l.isDehydrated) {
          if (l = {
            element: n,
            isDehydrated: !1,
            cache: s.cache
          }, e.updateQueue.baseState = l, e.memoizedState = l, e.flags & 256) {
            e = Yp(t, e, n, a);
            break t;
          } else if (n !== i) {
            i = Re(Error(B(424)), e), ss(i), e = Yp(t, e, n, a);
            break t;
          } else {
            switch (t = e.stateNode.containerInfo, t.nodeType) {
              case 9:
                t = t.body;
                break;
              default:
                t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
            }
            dt = qe(t.firstChild), Vt = e, V = !0, cn = null, Ue = !0, a = hg(e, null, n, a);
            for (e.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
          }
        } else {
          if (Wn(), n === i) {
            e = Ua(t, e, a);
            break t;
          }
          Qt(t, e, n, a);
        }
        e = e.child;
      }
      return e;
    case 26:
      return Mr(t, e), t === null ? (a = fh(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : V || (a = e.type, t = e.pendingProps, n = oo(on.current).createElement(a), n[Yt] = e, n[ue] = t, It(n, a, t), qt(n), e.stateNode = n) : e.memoizedState = fh(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
    case 27:
      return vu(e), t === null && V && (n = e.stateNode = Iv(e.type, e.pendingProps, on.current), Vt = e, Ue = !0, i = dt, An(e.type) ? (ld = i, dt = qe(n.firstChild)) : dt = i), Qt(t, e, e.pendingProps.children, a), Mr(t, e), t === null && (e.flags |= 4194304), e.child;
    case 5:
      if (t === null && V) {
        if (i = n = dt) n = xA(n, e.type, e.pendingProps, Ue), n !== null ? (e.stateNode = n, Vt = e, dt = qe(n.firstChild), Ue = !1, i = !0) : i = !1;
        i || gn(e);
      }
      return vu(e), i = e.type, l = e.pendingProps, s = t !== null ? t.memoizedProps : null, n = l.children, ed(i, l) ? n = null : s !== null && ed(i, s) && (e.flags |= 32), e.memoizedState !== null && (i = kd(t, e, G9, null, null, a), fs._currentValue = i), Mr(t, e), Qt(t, e, n, a), e.child;
    case 6:
      if (t === null && V) {
        if (t = a = dt) a = wA(a, e.pendingProps, Ue), a !== null ? (e.stateNode = a, Vt = e, dt = null, t = !0) : t = !1;
        t || gn(e);
      }
      return null;
    case 13:
      return ev(t, e, a);
    case 4:
      return qr(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = Jn(e, null, n, a) : Qt(t, e, n, a), e.child;
    case 11:
      return Hp(t, e, e.type, e.pendingProps, a);
    case 7:
      return Qt(t, e, e.pendingProps, a), e.child;
    case 8:
      return Qt(t, e, e.pendingProps.children, a), e.child;
    case 12:
      return Qt(t, e, e.pendingProps.children, a), e.child;
    case 10:
      return n = e.pendingProps, $a(e, e.type, n.value), Qt(t, e, n.children, a), e.child;
    case 9:
      return i = e.type._context, n = e.pendingProps.children, Xn(e), i = Zt(i), n = n(i), e.flags |= 1, Qt(t, e, n, a), e.child;
    case 14:
      return qp(t, e, e.type, e.pendingProps, a);
    case 15:
      return Pg(t, e, e.type, e.pendingProps, a);
    case 19:
      return av(t, e, a);
    case 31:
      return V9(t, e, a);
    case 22:
      return tv(t, e, a, e.pendingProps);
    case 24:
      return Xn(e), n = Zt(Dt), t === null ? (i = Ed(), i === null && (i = ot, l = Sd(), i.pooledCache = l, l.refCount++, l !== null && (i.pooledCacheLanes |= a), i = l), e.memoizedState = {
        parent: n,
        cache: i
      }, _d(e), $a(e, Dt, i)) : ((t.lanes & a) !== 0 && (Mu(t, e), Il(e, null, null, a), Zl()), i = t.memoizedState, l = e.memoizedState, i.parent !== n ? (i = {
        parent: n,
        cache: n
      }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), $a(e, Dt, n)) : (n = l.cache, $a(e, Dt, n), n !== i.cache && Ou(e, [Dt], a, !0))), Qt(t, e, e.pendingProps.children, a), e.child;
    case 29:
      throw e.pendingProps;
  }
  throw Error(B(156, e.tag));
}
function wa(t) {
  t.flags |= 4;
}
function tu(t, e, a, n, i) {
  if (e = (t.mode & 32) !== 0) e = !1;
  if (e) {
    if (t.flags |= 16777216, (i & 335544128) === i) if (t.stateNode.complete) t.flags |= 8192;else if (_v()) t.flags |= 8192;else throw Yn = Ir, Bd;
  } else t.flags &= -16777217;
}
function Zp(t, e) {
  if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;else if (t.flags |= 16777216, !Jv(e)) if (_v()) t.flags |= 8192;else throw Yn = Ir, Bd;
}
function yr(t, e) {
  e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? kh() : 536870912, t.lanes |= e, Ji |= e);
}
function kl(t, e) {
  if (!V) switch (t.tailMode) {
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
function ut(t) {
  var e = t.alternate !== null && t.alternate.child === t.child,
    a = 0,
    n = 0;
  if (e) for (var i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = t, i = i.sibling;else for (i = t.child; i !== null;) a |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = t, i = i.sibling;
  return t.subtreeFlags |= n, t.childLanes = a, e;
}
function I9(t, e, a) {
  var n = e.pendingProps;
  switch (Cd(e), e.tag) {
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ut(e), null;
    case 1:
      return ut(e), null;
    case 3:
      if (a = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Ta(Dt), Yi(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), t === null || t.child === null) xi(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Yc());
      return ut(e), null;
    case 26:
      var {
        type: i,
        memoizedState: l
      } = e;
      return t === null ? (wa(e), l !== null ? (ut(e), Zp(e, l)) : (ut(e), tu(e, i, null, n, a))) : l ? l !== t.memoizedState ? (wa(e), ut(e), Zp(e, l)) : (ut(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && wa(e), ut(e), tu(e, i, t, n, a)), null;
    case 27:
      if (Lr(e), a = on.current, i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return ut(e), null;
        }
        t = da.current, xi(e) ? wp(e, t) : (t = Iv(i, n, a), e.stateNode = t, wa(e));
      }
      return ut(e), null;
    case 5:
      if (Lr(e), i = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (!n) {
          if (e.stateNode === null) throw Error(B(166));
          return ut(e), null;
        }
        if (l = da.current, xi(e)) wp(e, l);else {
          var s = oo(on.current);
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
          l[Yt] = e, l[ue] = n;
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
          t: switch (It(l, i, n), i) {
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
      return ut(e), tu(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
    case 6:
      if (t && e.stateNode != null) t.memoizedProps !== n && wa(e);else {
        if (typeof n !== "string" && e.stateNode === null) throw Error(B(166));
        if (t = on.current, xi(e)) {
          if (t = e.stateNode, a = e.memoizedProps, n = null, i = Vt, i !== null) switch (i.tag) {
            case 27:
            case 5:
              n = i.memoizedProps;
          }
          t[Yt] = e, t = t.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || Qv(t.nodeValue, a) ? !0 : !1, t || gn(e, !0);
        } else t = oo(t).createTextNode(n), t[Yt] = e, e.stateNode = t;
      }
      return ut(e), null;
    case 31:
      if (a = e.memoizedState, t === null || t.memoizedState !== null) {
        if (n = xi(e), a !== null) {
          if (t === null) {
            if (!n) throw Error(B(318));
            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(B(557));
            t[Yt] = e;
          } else Wn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          ut(e), t = !1;
        } else a = Yc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
        if (!t) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
        if ((e.flags & 128) !== 0) throw Error(B(558));
      }
      return ut(e), null;
    case 13:
      if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
        if (i = xi(e), n !== null && n.dehydrated !== null) {
          if (t === null) {
            if (!i) throw Error(B(318));
            if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(B(317));
            i[Yt] = e;
          } else Wn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
          ut(e), i = !1;
        } else i = Yc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
        if (!i) {
          if (e.flags & 256) return be(e), e;
          return be(e), null;
        }
      }
      if (be(e), (e.flags & 128) !== 0) return e.lanes = a, e;
      return a = n !== null, t = t !== null && t.memoizedState !== null, a && (n = e.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== i && (n.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), yr(e, e.updateQueue), ut(e), null;
    case 4:
      return Yi(), t === null && jv(e.stateNode.containerInfo), ut(e), null;
    case 10:
      return Ta(e.type), ut(e), null;
    case 19:
      if (Lt(St), n = e.memoizedState, n === null) return ut(e), null;
      if (i = (e.flags & 128) !== 0, l = n.rendering, l === null) {
        if (i) kl(n, !1);else {
          if (At !== 0 || t !== null && (t.flags & 128) !== 0) for (t = e.child; t !== null;) {
            if (l = Xr(t), l !== null) {
              e.flags |= 128, kl(n, !1), t = l.updateQueue, e.updateQueue = t, yr(e, t), e.subtreeFlags = 0, t = a;
              for (a = e.child; a !== null;) rg(a, t), a = a.sibling;
              return ct(St, St.current & 1 | 2), V && Ba(e, n.treeForkCount), e.child;
            }
            t = t.sibling;
          }
          n.tail !== null && we() > ao && (e.flags |= 128, i = !0, kl(n, !1), e.lanes = 4194304);
        }
      } else {
        if (!i) if (t = Xr(l), t !== null) {
          if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, yr(e, t), kl(n, !0), n.tail === null && n.tailMode === "hidden" && !l.alternate && !V) return ut(e), null;
        } else 2 * we() - n.renderingStartTime > ao && a !== 536870912 && (e.flags |= 128, i = !0, kl(n, !1), e.lanes = 4194304);
        n.isBackwards ? (l.sibling = e.child, e.child = l) : (t = n.last, t !== null ? t.sibling = l : e.child = l, n.last = l);
      }
      if (n.tail !== null) return t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = we(), t.sibling = null, a = St.current, ct(St, i ? a & 1 | 2 : a & 1), V && Ba(e, n.treeForkCount), t;
      return ut(e), null;
    case 22:
    case 23:
      return be(e), Dd(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (ut(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ut(e), a = e.updateQueue, a !== null && yr(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048), t !== null && Lt(Qn), null;
    case 24:
      return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ta(Dt), ut(e), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(B(156, e.tag));
}
function W9(t, e) {
  switch (Cd(e), e.tag) {
    case 1:
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 3:
      return Ta(Dt), Yi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
    case 26:
    case 27:
    case 5:
      return Lr(e), null;
    case 31:
      if (e.memoizedState !== null) {
        if (be(e), e.alternate === null) throw Error(B(340));
        Wn();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 13:
      if (be(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
        if (e.alternate === null) throw Error(B(340));
        Wn();
      }
      return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 19:
      return Lt(St), null;
    case 4:
      return Yi(), null;
    case 10:
      return Ta(e.type), null;
    case 22:
    case 23:
      return be(e), Dd(), t !== null && Lt(Qn), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
    case 24:
      return Ta(Dt), null;
    case 25:
      return null;
    default:
      return null;
  }
}
function iv(t, e) {
  switch (Cd(e), e.tag) {
    case 3:
      Ta(Dt), Yi();
      break;
    case 26:
    case 27:
    case 5:
      Lr(e);
      break;
    case 4:
      Yi();
      break;
    case 31:
      e.memoizedState !== null && be(e);
      break;
    case 13:
      be(e);
      break;
    case 19:
      Lt(St);
      break;
    case 10:
      Ta(e.type);
      break;
    case 22:
    case 23:
      be(e), Dd(), t !== null && Lt(Qn);
      break;
    case 24:
      Ta(Dt);
  }
}
function Cs(t, e) {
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
function vn(t, e, a) {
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
            } catch (m) {
              nt(i, c, m);
            }
          }
        }
        n = n.next;
      } while (n !== l);
    }
  } catch (m) {
    nt(e, e.return, m);
  }
}
function lv(t) {
  var e = t.updateQueue;
  if (e !== null) {
    var a = t.stateNode;
    try {
      vg(e, a);
    } catch (n) {
      nt(t, t.return, n);
    }
  }
}
function sv(t, e, a) {
  a.props = Pn(t.type, t.memoizedProps), a.state = t.memoizedState;
  try {
    a.componentWillUnmount();
  } catch (n) {
    nt(t, e, n);
  }
}
function Xl(t, e) {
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
function rv(t) {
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
function eu(t, e, a) {
  try {
    var n = t.stateNode;
    hA(n, t.type, a, e), n[ue] = e;
  } catch (i) {
    nt(t, t.return, i);
  }
}
function ov(t) {
  return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && An(t.type) || t.tag === 4;
}
function au(t) {
  t: for (;;) {
    for (; t.sibling === null;) {
      if (t.return === null || ov(t.return)) return null;
      t = t.return;
    }
    t.sibling.return = t.return;
    for (t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
      if (t.tag === 27 && An(t.type)) continue t;
      if (t.flags & 2) continue t;
      if (t.child === null || t.tag === 4) continue t;else t.child.return = t, t = t.child;
    }
    if (!(t.flags & 2)) return t.stateNode;
  }
}
function Qu(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a !== null && a !== void 0 || e.onclick !== null || (e.onclick = Na));else if (n !== 4 && (n === 27 && An(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null)) for (Qu(t, e, a), t = t.sibling; t !== null;) Qu(t, e, a), t = t.sibling;
}
function eo(t, e, a) {
  var n = t.tag;
  if (n === 5 || n === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);else if (n !== 4 && (n === 27 && An(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (eo(t, e, a), t = t.sibling; t !== null;) eo(t, e, a), t = t.sibling;
}
function cv(t) {
  var {
    stateNode: e,
    memoizedProps: a
  } = t;
  try {
    for (var n = t.type, i = e.attributes; i.length;) e.removeAttributeNode(i[0]);
    It(e, n, a), e[Yt] = t, e[ue] = a;
  } catch (l) {
    nt(t, t.return, l);
  }
}
var _a = !1,
  _t = !1,
  nu = !1,
  Ip = typeof WeakSet === "function" ? WeakSet : Set,
  Ht = null;
function X9(t, e) {
  if (t = t.containerInfo, Pu = mo, t = Ph(t), yd(t)) {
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
          m = 0,
          h = t,
          f = null;
        e: for (;;) {
          for (var g;;) {
            if (h !== a || i !== 0 && h.nodeType !== 3 || (r = s + i), h !== l || n !== 0 && h.nodeType !== 3 || (c = s + n), h.nodeType === 3 && (s += h.nodeValue.length), (g = h.firstChild) === null) break;
            f = h, h = g;
          }
          for (;;) {
            if (h === t) break e;
            if (f === a && ++d === i && (r = s), f === l && ++m === n && (c = s), (g = h.nextSibling) !== null) break;
            h = f, f = h.parentNode;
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
  td = {
    focusedElem: t,
    selectionRange: a
  }, mo = !1;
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
            var x = Pn(a.type, i);
            t = n.getSnapshotBeforeUpdate(x, l), n.__reactInternalSnapshotBeforeUpdate = t;
          } catch (A) {
            nt(a, a.return, A);
          }
        }
        break;
      case 3:
        if ((t & 1024) !== 0) {
          if (t = e.stateNode.containerInfo, a = t.nodeType, a === 9) ad(t);else if (a === 1) switch (t.nodeName) {
            case "HEAD":
            case "HTML":
            case "BODY":
              ad(t);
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
function uv(t, e, a) {
  var n = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 15:
      Sa(t, a), n & 4 && Cs(5, a);
      break;
    case 1:
      if (Sa(t, a), n & 4) if (t = a.stateNode, e === null) try {
        t.componentDidMount();
      } catch (s) {
        nt(a, a.return, s);
      } else {
        var i = Pn(a.type, e.memoizedProps);
        e = e.memoizedState;
        try {
          t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate);
        } catch (s) {
          nt(a, a.return, s);
        }
      }
      n & 64 && lv(a), n & 512 && Xl(a, a.return);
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
          vg(t, e);
        } catch (s) {
          nt(a, a.return, s);
        }
      }
      break;
    case 27:
      e === null && n & 4 && cv(a);
    case 26:
    case 5:
      Sa(t, a), e === null && n & 4 && rv(a), n & 512 && Xl(a, a.return);
      break;
    case 12:
      Sa(t, a);
      break;
    case 31:
      Sa(t, a), n & 4 && mv(t, a);
      break;
    case 13:
      Sa(t, a), n & 4 && pv(t, a), n & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = lA.bind(null, a), CA(t, a))));
      break;
    case 22:
      if (n = a.memoizedState !== null || _a, !n) {
        e = e !== null && e.memoizedState !== null || _t, i = _a;
        var l = _t;
        _a = n, (_t = e) && !l ? Ea(t, a, (a.subtreeFlags & 8772) !== 0) : Sa(t, a), _a = i, _t = l;
      }
      break;
    case 30:
      break;
    default:
      Sa(t, a);
  }
}
function dv(t) {
  var e = t.alternate;
  e !== null && (t.alternate = null, dv(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && fd(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
}
var pt = null,
  re = !1;
function Ca(t, e, a) {
  for (a = a.child; a !== null;) fv(t, e, a), a = a.sibling;
}
function fv(t, e, a) {
  if (Ce && typeof Ce.onCommitFiberUnmount === "function") try {
    Ce.onCommitFiberUnmount(gs, a);
  } catch (l) {}
  switch (a.tag) {
    case 26:
      _t || ua(a, e), Ca(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
      break;
    case 27:
      _t || ua(a, e);
      var n = pt,
        i = re;
      An(a.type) && (pt = a.stateNode, re = !1), Ca(t, e, a), ts(a.stateNode), pt = n, re = i;
      break;
    case 5:
      _t || ua(a, e);
    case 6:
      if (n = pt, i = re, pt = null, Ca(t, e, a), pt = n, re = i, pt !== null) if (re) try {
        (pt.nodeType === 9 ? pt.body : pt.nodeName === "HTML" ? pt.ownerDocument.body : pt).removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      } else try {
        pt.removeChild(a.stateNode);
      } catch (l) {
        nt(a, e, l);
      }
      break;
    case 18:
      pt !== null && (re ? (t = pt, rh(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), el(t)) : rh(pt, a.stateNode));
      break;
    case 4:
      n = pt, i = re, pt = a.stateNode.containerInfo, re = !0, Ca(t, e, a), pt = n, re = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      vn(2, a, e), _t || vn(4, a, e), Ca(t, e, a);
      break;
    case 1:
      _t || (ua(a, e), n = a.stateNode, typeof n.componentWillUnmount === "function" && sv(a, e, n)), Ca(t, e, a);
      break;
    case 21:
      Ca(t, e, a);
      break;
    case 22:
      _t = (n = _t) || a.memoizedState !== null, Ca(t, e, a), _t = n;
      break;
    default:
      Ca(t, e, a);
  }
}
function mv(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
    t = t.dehydrated;
    try {
      el(t);
    } catch (a) {
      nt(e, e.return, a);
    }
  }
}
function pv(t, e) {
  if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
    el(t);
  } catch (a) {
    nt(e, e.return, a);
  }
}
function J9(t) {
  switch (t.tag) {
    case 31:
    case 13:
    case 19:
      var e = t.stateNode;
      return e === null && (e = t.stateNode = new Ip()), e;
    case 22:
      return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Ip()), e;
    default:
      throw Error(B(435, t.tag));
  }
}
function br(t, e) {
  var a = J9(t);
  e.forEach(function (n) {
    if (!a.has(n)) {
      a.add(n);
      var i = sA.bind(null, t, n);
      n.then(i, i);
    }
  });
}
function le(t, e) {
  var a = e.deletions;
  if (a !== null) for (var n = 0; n < a.length; n++) {
    var i = a[n],
      l = t,
      s = e,
      r = s;
    t: for (; r !== null;) {
      switch (r.tag) {
        case 27:
          if (An(r.type)) {
            pt = r.stateNode, re = !1;
            break t;
          }
          break;
        case 5:
          pt = r.stateNode, re = !1;
          break t;
        case 3:
        case 4:
          pt = r.stateNode.containerInfo, re = !0;
          break t;
      }
      r = r.return;
    }
    if (pt === null) throw Error(B(160));
    fv(l, s, i), pt = null, re = !1, l = i.alternate, l !== null && (l.return = null), i.return = null;
  }
  if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) hv(e, t), e = e.sibling;
}
var Xe = null;
function hv(t, e) {
  var a = t.alternate,
    n = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      le(e, t), se(t), n & 4 && (vn(3, t, t.return), Cs(3, t), vn(5, t, t.return));
      break;
    case 1:
      le(e, t), se(t), n & 512 && (_t || a === null || ua(a, a.return)), n & 64 && _a && (t = t.updateQueue, t !== null && (n = t.callbacks, n !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
      break;
    case 26:
      var i = Xe;
      if (le(e, t), se(t), n & 512 && (_t || a === null || ua(a, a.return)), n & 4) {
        var l = a !== null ? a.memoizedState : null;
        if (n = t.memoizedState, a === null) {
          if (n === null) {
            if (t.stateNode === null) {
              t: {
                n = t.type, a = t.memoizedProps, i = i.ownerDocument || i;
                e: switch (n) {
                  case "title":
                    if (l = i.getElementsByTagName("title")[0], !l || l[bs] || l[Yt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) l = i.createElement(n), i.head.insertBefore(l, i.querySelector("head > title"));
                    It(l, n, a), l[Yt] = t, qt(l), n = l;
                    break t;
                  case "link":
                    var s = ph("link", "href", i).get(n + (a.href || ""));
                    if (s) {
                      for (var r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), It(l, n, a), i.head.appendChild(l);
                    break;
                  case "meta":
                    if (s = ph("meta", "content", i).get(n + (a.content || ""))) {
                      for (r = 0; r < s.length; r++) if (l = s[r], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                        s.splice(r, 1);
                        break e;
                      }
                    }
                    l = i.createElement(n), It(l, n, a), i.head.appendChild(l);
                    break;
                  default:
                    throw Error(B(468, n));
                }
                l[Yt] = t, qt(l), n = l;
              }
              t.stateNode = n;
            } else hh(i, t.type, t.stateNode);
          } else t.stateNode = mh(i, n, t.memoizedProps);
        } else l !== n ? (l === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : l.count--, n === null ? hh(i, t.type, t.stateNode) : mh(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && eu(t, t.memoizedProps, a.memoizedProps);
      }
      break;
    case 27:
      le(e, t), se(t), n & 512 && (_t || a === null || ua(a, a.return)), a !== null && n & 4 && eu(t, t.memoizedProps, a.memoizedProps);
      break;
    case 5:
      if (le(e, t), se(t), n & 512 && (_t || a === null || ua(a, a.return)), t.flags & 32) {
        i = t.stateNode;
        try {
          Zi(i, "");
        } catch (x) {
          nt(t, t.return, x);
        }
      }
      n & 4 && t.stateNode != null && (i = t.memoizedProps, eu(t, i, a !== null ? a.memoizedProps : i)), n & 1024 && (nu = !0);
      break;
    case 6:
      if (le(e, t), se(t), n & 4) {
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
      if (Rr = null, i = Xe, Xe = co(e.containerInfo), le(e, t), Xe = i, se(t), n & 4 && a !== null && a.memoizedState.isDehydrated) try {
        el(e.containerInfo);
      } catch (x) {
        nt(t, t.return, x);
      }
      nu && (nu = !1, gv(t));
      break;
    case 4:
      n = Xe, Xe = co(t.stateNode.containerInfo), le(e, t), se(t), Xe = n;
      break;
    case 12:
      le(e, t), se(t);
      break;
    case 31:
      le(e, t), se(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, br(t, n)));
      break;
    case 13:
      le(e, t), se(t), t.child.flags & 8192 && t.memoizedState !== null !== (a !== null && a.memoizedState !== null) && (_o = we()), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, br(t, n)));
      break;
    case 22:
      i = t.memoizedState !== null;
      var c = a !== null && a.memoizedState !== null,
        d = _a,
        m = _t;
      if (_a = d || i, _t = m || c, le(e, t), _t = m, _a = d, se(t), n & 8192) t: for (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, i && (a === null || c || _a || _t || Ln(t)), a = null, e = t;;) {
        if (e.tag === 5 || e.tag === 26) {
          if (a === null) {
            c = a = e;
            try {
              if (l = c.stateNode, i) s = __tunnel.getStyle(l), typeof s.setProperty === "function" ? s.setProperty("display", "none", "important") : s.display = "none";else {
                r = c.stateNode;
                var h = __tunnel.getStyle(c.memoizedProps),
                  f = h !== void 0 && h !== null && h.hasOwnProperty("display") ? h.display : null;
                __tunnel.setStyle(r, "display", f == null || typeof f === "boolean" ? "" : ("" + f).trim());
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
              i ? oh(g, !0) : oh(c.stateNode, !1);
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
      n & 4 && (n = t.updateQueue, n !== null && (a = n.retryQueue, a !== null && (n.retryQueue = null, br(t, a))));
      break;
    case 19:
      le(e, t), se(t), n & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, br(t, n)));
      break;
    case 30:
      break;
    case 21:
      break;
    default:
      le(e, t), se(t);
  }
}
function se(t) {
  var e = t.flags;
  if (e & 2) {
    try {
      for (var a, n = t.return; n !== null;) {
        if (ov(n)) {
          a = n;
          break;
        }
        n = n.return;
      }
      if (a == null) throw Error(B(160));
      switch (a.tag) {
        case 27:
          var i = a.stateNode,
            l = au(t);
          eo(t, l, i);
          break;
        case 5:
          var s = a.stateNode;
          a.flags & 32 && (Zi(s, ""), a.flags &= -33);
          var r = au(t);
          eo(t, r, s);
          break;
        case 3:
        case 4:
          var c = a.stateNode.containerInfo,
            d = au(t);
          Qu(t, d, c);
          break;
        default:
          throw Error(B(161));
      }
    } catch (m) {
      nt(t, t.return, m);
    }
    t.flags &= -3;
  }
  e & 4096 && (t.flags &= -4097);
}
function gv(t) {
  if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
    var e = t;
    gv(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
  }
}
function Sa(t, e) {
  if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) uv(t, e.alternate, e), e = e.sibling;
}
function Ln(t) {
  for (t = t.child; t !== null;) {
    var e = t;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        vn(4, e, e.return), Ln(e);
        break;
      case 1:
        ua(e, e.return);
        var a = e.stateNode;
        typeof a.componentWillUnmount === "function" && sv(e, e.return, a), Ln(e);
        break;
      case 27:
        ts(e.stateNode);
      case 26:
      case 5:
        ua(e, e.return), Ln(e);
        break;
      case 22:
        e.memoizedState === null && Ln(e);
        break;
      case 30:
        Ln(e);
        break;
      default:
        Ln(e);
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
        Ea(i, l, a), Cs(4, l);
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
            if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) gg(c[i], r);
          } catch (d) {
            nt(n, n.return, d);
          }
        }
        a && s & 64 && lv(l), Xl(l, l.return);
        break;
      case 27:
        cv(l);
      case 26:
      case 5:
        Ea(i, l, a), a && n === null && s & 4 && rv(l), Xl(l, l.return);
        break;
      case 12:
        Ea(i, l, a);
        break;
      case 31:
        Ea(i, l, a), a && s & 4 && mv(i, l);
        break;
      case 13:
        Ea(i, l, a), a && s & 4 && pv(i, l);
        break;
      case 22:
        l.memoizedState === null && Ea(i, l, a), Xl(l, l.return);
        break;
      case 30:
        break;
      default:
        Ea(i, l, a);
    }
    e = e.sibling;
  }
}
function Qd(t, e) {
  var a = null;
  t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && xs(a));
}
function Yd(t, e) {
  t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && xs(t));
}
function We(t, e, a, n) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) vv(t, e, a, n), e = e.sibling;
}
function vv(t, e, a, n) {
  var i = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 15:
      We(t, e, a, n), i & 2048 && Cs(9, e);
      break;
    case 1:
      We(t, e, a, n);
      break;
    case 3:
      We(t, e, a, n), i & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && xs(t)));
      break;
    case 12:
      if (i & 2048) {
        We(t, e, a, n), t = e.stateNode;
        try {
          var l = e.memoizedProps,
            s = l.id,
            r = l.onPostCommit;
          typeof r === "function" && r(s, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0);
        } catch (c) {
          nt(e, e.return, c);
        }
      } else We(t, e, a, n);
      break;
    case 31:
      We(t, e, a, n);
      break;
    case 13:
      We(t, e, a, n);
      break;
    case 23:
      break;
    case 22:
      l = e.stateNode, s = e.alternate, e.memoizedState !== null ? l._visibility & 2 ? We(t, e, a, n) : Jl(t, e) : l._visibility & 2 ? We(t, e, a, n) : (l._visibility |= 2, Ci(t, e, a, n, (e.subtreeFlags & 10256) !== 0 || !1)), i & 2048 && Qd(s, e);
      break;
    case 24:
      We(t, e, a, n), i & 2048 && Yd(e.alternate, e);
      break;
    default:
      We(t, e, a, n);
  }
}
function Ci(t, e, a, n, i) {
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
        Ci(l, s, r, c, i), Cs(8, s);
        break;
      case 23:
        break;
      case 22:
        var m = s.stateNode;
        s.memoizedState !== null ? m._visibility & 2 ? Ci(l, s, r, c, i) : Jl(l, s) : (m._visibility |= 2, Ci(l, s, r, c, i)), i && d & 2048 && Qd(s.alternate, s);
        break;
      case 24:
        Ci(l, s, r, c, i), i && d & 2048 && Yd(s.alternate, s);
        break;
      default:
        Ci(l, s, r, c, i);
    }
    e = e.sibling;
  }
}
function Jl(t, e) {
  if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) {
    var a = t,
      n = e,
      i = n.flags;
    switch (n.tag) {
      case 22:
        Jl(a, n), i & 2048 && Qd(n.alternate, n);
        break;
      case 24:
        Jl(a, n), i & 2048 && Yd(n.alternate, n);
        break;
      default:
        Jl(a, n);
    }
    e = e.sibling;
  }
}
var Hl = 8192;
function wi(t, e, a) {
  if (t.subtreeFlags & Hl) for (t = t.child; t !== null;) yv(t, e, a), t = t.sibling;
}
function yv(t, e, a) {
  switch (t.tag) {
    case 26:
      wi(t, e, a), t.flags & Hl && t.memoizedState !== null && GA(a, Xe, t.memoizedState, t.memoizedProps);
      break;
    case 5:
      wi(t, e, a);
      break;
    case 3:
    case 4:
      var n = Xe;
      Xe = co(t.stateNode.containerInfo), wi(t, e, a), Xe = n;
      break;
    case 22:
      t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Hl, Hl = 16777216, wi(t, e, a), Hl = n) : wi(t, e, a));
      break;
    default:
      wi(t, e, a);
  }
}
function bv(t) {
  var e = t.alternate;
  if (e !== null && (t = e.child, t !== null)) {
    e.child = null;
    do e = t.sibling, t.sibling = null, t = e; while (t !== null);
  }
}
function Ol(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Ht = n, xv(n, t);
    }
    bv(t);
  }
  if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Av(t), t = t.sibling;
}
function Av(t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
      Ol(t), t.flags & 2048 && vn(9, t, t.return);
      break;
    case 3:
      Ol(t);
      break;
    case 12:
      Ol(t);
      break;
    case 22:
      var e = t.stateNode;
      t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, zr(t)) : Ol(t);
      break;
    default:
      Ol(t);
  }
}
function zr(t) {
  var e = t.deletions;
  if ((t.flags & 16) !== 0) {
    if (e !== null) for (var a = 0; a < e.length; a++) {
      var n = e[a];
      Ht = n, xv(n, t);
    }
    bv(t);
  }
  for (t = t.child; t !== null;) {
    switch (e = t, e.tag) {
      case 0:
      case 11:
      case 15:
        vn(8, e, e.return), zr(e);
        break;
      case 22:
        a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, zr(e));
        break;
      default:
        zr(e);
    }
    t = t.sibling;
  }
}
function xv(t, e) {
  for (; Ht !== null;) {
    var a = Ht;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        vn(8, a, e);
        break;
      case 23:
      case 22:
        if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
          var n = a.memoizedState.cachePool.pool;
          n != null && n.refCount++;
        }
        break;
      case 24:
        xs(a.memoizedState.cache);
    }
    if (n = a.child, n !== null) n.return = a, Ht = n;else t: for (a = t; Ht !== null;) {
      n = Ht;
      var i = n.sibling,
        l = n.return;
      if (dv(n), n === a) {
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
var $9 = {
    getCacheForType: function (t) {
      var e = Zt(Dt),
        a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function () {
      return Zt(Dt).controller.signal;
    }
  },
  P9 = typeof WeakMap === "function" ? WeakMap : Map,
  X = 0,
  ot = null,
  Q = null,
  Y = 0,
  at = 0,
  ye = null,
  ln = !1,
  ll = !1,
  Vd = !1,
  Fa = 0,
  At = 0,
  yn = 0,
  In = 0,
  Zd = 0,
  xe = 0,
  Ji = 0,
  $l = null,
  oe = null,
  Yu = !1,
  _o = 0,
  wv = 0,
  ao = 1 / 0,
  no = null,
  un = null,
  Gt = 0,
  dn = null,
  $i = null,
  Ma = 0,
  Vu = 0,
  Zu = null,
  Cv = null,
  Pl = 0,
  Iu = null;
function He() {
  return (X & 2) !== 0 && Y !== 0 ? Y & -Y : F.T !== null ? Wd() : Gh();
}
function Sv() {
  if (xe === 0) if ((Y & 536870912) === 0 || V) {
    var t = dr;
    dr <<= 1, (dr & 3932160) === 0 && (dr = 262144), xe = t;
  } else xe = 536870912;
  return t = Be.current, t !== null && (t.flags |= 32), xe;
}
function ce(t, e, a) {
  if (t === ot && (at === 2 || at === 9) || t.cancelPendingCommit !== null) Pi(t, 0), sn(t, Y, xe, !1);
  if (go(t, a), (X & 2) === 0 || t !== ot) t === ot && ((X & 2) === 0 && (In |= a), At === 4 && sn(t, Y, xe, !1)), Ha(t);
}
function Ev(t, e, a) {
  if ((X & 6) !== 0) throw Error(B(327));
  var n = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || vs(t, e),
    i = n ? aA(t, e) : iu(t, e, !0),
    l = n;
  do {
    if (i === 0) {
      ll && !n && sn(t, e, 0, !1);
      break;
    } else {
      if (a = t.current.alternate, l && !tA(a)) {
        i = iu(t, e, !1), l = !1;
        continue;
      }
      if (i === 2) {
        if (l = e, t.errorRecoveryDisabledLanes & l) var s = 0;else s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
        if (s !== 0) {
          e = s;
          t: {
            var r = t;
            i = $l;
            var c = r.current.memoizedState.isDehydrated;
            if (c && (Pi(r, s).flags |= 256), s = iu(r, s, !1), s !== 2) {
              if (Vd && !c) {
                r.errorRecoveryDisabledLanes |= l, In |= l, i = 4;
                break t;
              }
              l = oe, oe = i, l !== null && (oe === null ? oe = l : oe.push.apply(oe, l));
            }
            i = s;
          }
          if (l = !1, i !== 2) continue;
        }
      }
      if (i === 1) {
        Pi(t, 0), sn(t, e, 0, !0);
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
            sn(n, e, xe, !ln);
            break t;
          case 2:
            oe = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(B(329));
        }
        if ((e & 62914560) === e && (i = _o + 300 - we(), 10 < i)) {
          if (sn(n, e, xe, !ln), ho(n, 0, !0) !== 0) break t;
          Ma = e, n.timeoutHandle = Vv(Wp.bind(null, n, a, oe, no, Yu, e, xe, In, Ji, ln, l, "Throttled", -0, 0), i);
          break t;
        }
        Wp(n, a, oe, no, Yu, e, xe, In, Ji, ln, l, null, -0, 0);
      }
    }
    break;
  } while (1);
  Ha(t);
}
function Wp(t, e, a, n, i, l, s, r, c, d, m, h, f, g) {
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
    }, yv(e, l, h);
    var x = (l & 62914560) === l ? _o - we() : (l & 4194048) === l ? wv - we() : 0;
    if (x = RA(h, x), x !== null) {
      Ma = l, t.cancelPendingCommit = x(Jp.bind(null, t, e, l, a, n, i, s, r, c, m, h, null, f, g)), sn(t, l, s, !d);
      return;
    }
  }
  Jp(t, e, l, a, n, i, s, r, c);
}
function tA(t) {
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
function sn(t, e, a, n) {
  e &= ~Zd, e &= ~In, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
  for (var i = e; 0 < i;) {
    var l = 31 - Se(i),
      s = 1 << l;
    n[l] = -1, i &= ~s;
  }
  a !== 0 && Oh(t, a, e);
}
function Do() {
  return (X & 6) === 0 ? (Ss(0, !1), !1) : !0;
}
function Id() {
  if (Q !== null) {
    if (at === 0) var t = Q.return;else t = Q, ka = ii = null, Md(t), ji = null, rs = 0, t = Q;
    for (; t !== null;) iv(t.alternate, t), t = t.return;
    Q = null;
  }
}
function Pi(t, e) {
  var a = t.timeoutHandle;
  a !== -1 && (t.timeoutHandle = -1, yA(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ma = 0, Id(), ot = t, Q = a = Oa(t.current, null), Y = e, at = 0, ye = null, ln = !1, ll = vs(t, e), Vd = !1, Ji = xe = Zd = In = yn = At = 0, oe = $l = null, Yu = !1, (e & 8) !== 0 && (e |= e & 32);
  var n = t.entangledLanes;
  if (n !== 0) for (t = t.entanglements, n &= e; 0 < n;) {
    var i = 31 - Se(n),
      l = 1 << i;
    e |= t[i], n &= ~l;
  }
  return Fa = e, Ao(), a;
}
function Bv(t, e) {
  q = null, F.H = cs, e === il || e === wo ? (e = _p(), at = 3) : e === Bd ? (e = _p(), at = 4) : at = e === jd ? 8 : e !== null && typeof e === "object" && typeof e.then === "function" ? 6 : 1, ye = e, Q === null && (At = 1, Pr(t, Re(e, t.current)));
}
function _v() {
  var t = Be.current;
  return t === null ? !0 : (Y & 4194048) === Y ? Fe === null ? !0 : !1 : (Y & 62914560) === Y || (Y & 536870912) !== 0 ? t === Fe : !1;
}
function Dv() {
  var t = F.H;
  return F.H = cs, t === null ? cs : t;
}
function Nv() {
  var t = F.A;
  return F.A = $9, t;
}
function io() {
  At = 4, ln || (Y & 4194048) !== Y && Be.current !== null || (ll = !0), (yn & 134217727) === 0 && (In & 134217727) === 0 || ot === null || sn(ot, Y, xe, !1);
}
function iu(t, e, a) {
  var n = X;
  X |= 2;
  var i = Dv(),
    l = Nv();
  if (ot !== t || Y !== e) no = null, Pi(t, e);
  e = !1;
  var s = At;
  t: do try {
    if (at !== 0 && Q !== null) {
      var r = Q,
        c = ye;
      switch (at) {
        case 8:
          Id(), s = 6;
          break t;
        case 3:
        case 2:
        case 9:
        case 6:
          Be.current === null && (e = !0);
          var d = at;
          if (at = 0, ye = null, Ui(t, r, c, d), a && ll) {
            s = 0;
            break t;
          }
          break;
        default:
          d = at, at = 0, ye = null, Ui(t, r, c, d);
      }
    }
    eA(), s = At;
    break;
  } catch (m) {
    Bv(t, m);
  } while (1);
  return e && t.shellSuspendCounter++, ka = ii = null, X = n, F.H = i, F.A = l, Q === null && (ot = null, Y = 0, Ao()), s;
}
function eA() {
  for (; Q !== null;) kv(Q);
}
function aA(t, e) {
  var a = X;
  X |= 2;
  var n = Dv(),
    i = Nv();
  ot !== t || Y !== e ? (no = null, ao = we() + 500, Pi(t, e)) : ll = vs(t, e);
  t: do try {
    if (at !== 0 && Q !== null) {
      e = Q;
      var l = ye;
      e: switch (at) {
        case 1:
          at = 0, ye = null, Ui(t, e, l, 1);
          break;
        case 2:
        case 9:
          if (Bp(l)) {
            at = 0, ye = null, Xp(e);
            break;
          }
          e = function () {
            at !== 2 && at !== 9 || ot !== t || (at = 7), Ha(t);
          }, l.then(e, e);
          break t;
        case 3:
          at = 7;
          break t;
        case 4:
          at = 5;
          break t;
        case 7:
          Bp(l) ? (at = 0, ye = null, Xp(e)) : (at = 0, ye = null, Ui(t, e, l, 7));
          break;
        case 5:
          var s = null;
          switch (Q.tag) {
            case 26:
              s = Q.memoizedState;
            case 5:
            case 27:
              var r = Q;
              if (s ? Jv(s) : r.stateNode.complete) {
                at = 0, ye = null;
                var c = r.sibling;
                if (c !== null) Q = c;else {
                  var d = r.return;
                  d !== null ? (Q = d, No(d)) : Q = null;
                }
                break e;
              }
          }
          at = 0, ye = null, Ui(t, e, l, 5);
          break;
        case 6:
          at = 0, ye = null, Ui(t, e, l, 6);
          break;
        case 8:
          Id(), At = 6;
          break t;
        default:
          throw Error(B(462));
      }
    }
    nA();
    break;
  } catch (m) {
    Bv(t, m);
  } while (1);
  if (ka = ii = null, F.H = n, F.A = i, X = a, Q !== null) return 0;
  return ot = null, Y = 0, Ao(), At;
}
function nA() {
  for (; Q !== null && !C0();) kv(Q);
}
function kv(t) {
  var e = nv(t.alternate, t, Fa);
  t.memoizedProps = t.pendingProps, e === null ? No(t) : Q = e;
}
function Xp(t) {
  var e = t,
    a = e.alternate;
  switch (e.tag) {
    case 15:
    case 0:
      e = Kp(a, e, e.pendingProps, e.type, void 0, Y);
      break;
    case 11:
      e = Kp(a, e, e.pendingProps, e.type.render, e.ref, Y);
      break;
    case 5:
      Md(e);
    default:
      iv(a, e), e = Q = rg(e, Fa), e = nv(a, e, Fa);
  }
  t.memoizedProps = t.pendingProps, e === null ? No(t) : Q = e;
}
function Ui(t, e, a, n) {
  ka = ii = null, Md(e), ji = null, rs = 0;
  var i = e.return;
  try {
    if (Y9(t, i, e, a, Y)) {
      At = 1, Pr(t, Re(a, t.current)), Q = null;
      return;
    }
  } catch (l) {
    if (i !== null) throw Q = i, l;
    At = 1, Pr(t, Re(a, t.current)), Q = null;
    return;
  }
  if (e.flags & 32768) {
    if (V || n === 1) t = !0;else if (ll || (Y & 536870912) !== 0) t = !1;else if (ln = t = !0, n === 2 || n === 9 || n === 3 || n === 6) n = Be.current, n !== null && n.tag === 13 && (n.flags |= 16384);
    Ov(e, t);
  } else No(e);
}
function No(t) {
  var e = t;
  do {
    if ((e.flags & 32768) !== 0) {
      Ov(e, ln);
      return;
    }
    t = e.return;
    var a = I9(e.alternate, e, Fa);
    if (a !== null) {
      Q = a;
      return;
    }
    if (e = e.sibling, e !== null) {
      Q = e;
      return;
    }
    Q = e = t;
  } while (e !== null);
  At === 0 && (At = 5);
}
function Ov(t, e) {
  do {
    var a = W9(t.alternate, t);
    if (a !== null) {
      a.flags &= 32767, Q = a;
      return;
    }
    if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
      Q = t;
      return;
    }
    Q = t = a;
  } while (t !== null);
  At = 6, Q = null;
}
function Jp(t, e, a, n, i, l, s, r, c) {
  t.cancelPendingCommit = null;
  do ko(); while (Gt !== 0);
  if ((X & 6) !== 0) throw Error(B(327));
  if (e !== null) {
    if (e === t.current) throw Error(B(177));
    if (l = e.lanes | e.childLanes, l |= bd, M0(t, a, l, s, r, c), t === ot && (Q = ot = null, Y = 0), $i = e, dn = t, Ma = a, Vu = l, Zu = i, Cv = n, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, rA(jr, function () {
      return Rv(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = F.T, F.T = null, i = J.p, J.p = 2, s = X, X |= 4;
      try {
        X9(t, e, a);
      } finally {
        X = s, J.p = i, F.T = n;
      }
    }
    Gt = 1, Tv(), Mv(), zv();
  }
}
function Tv() {
  if (Gt === 1) {
    Gt = 0;
    var t = dn,
      e = $i,
      a = (e.flags & 13878) !== 0;
    if ((e.subtreeFlags & 13878) !== 0 || a) {
      a = F.T, F.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        hv(e, t);
        var l = td,
          s = Ph(t.containerInfo),
          {
            focusedElem: r,
            selectionRange: c
          } = l;
        if (s !== r && r && r.ownerDocument && $h(r.ownerDocument.documentElement, r)) {
          if (c !== null && yd(r)) {
            var {
              start: d,
              end: m
            } = c;
            if (m === void 0 && (m = d), "selectionStart" in r) r.selectionStart = d, r.selectionEnd = Math.min(m, r.value.length);else {
              var h = r.ownerDocument || document,
                f = h && h.defaultView || window;
              if (f.getSelection) {
                var g = f.getSelection(),
                  x = r.textContent.length,
                  A = Math.min(c.start, x),
                  b = c.end === void 0 ? A : Math.min(c.end, x);
                !g.extend && A > b && (s = b, b = A, A = s);
                var u = bp(r, A),
                  p = bp(r, b);
                if (u && p && (g.rangeCount !== 1 || g.anchorNode !== u.node || g.anchorOffset !== u.offset || g.focusNode !== p.node || g.focusOffset !== p.offset)) {
                  var y = h.createRange();
                  y.setStart(u.node, u.offset), g.removeAllRanges(), A > b ? (g.addRange(y), g.extend(p.node, p.offset)) : (y.setEnd(p.node, p.offset), g.addRange(y));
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
        mo = !!Pu, td = Pu = null;
      } finally {
        X = i, J.p = n, F.T = a;
      }
    }
    t.current = e, Gt = 2;
  }
}
function Mv() {
  if (Gt === 2) {
    Gt = 0;
    var t = dn,
      e = $i,
      a = (e.flags & 8772) !== 0;
    if ((e.subtreeFlags & 8772) !== 0 || a) {
      a = F.T, F.T = null;
      var n = J.p;
      J.p = 2;
      var i = X;
      X |= 4;
      try {
        uv(t, e.alternate, e);
      } finally {
        X = i, J.p = n, F.T = a;
      }
    }
    Gt = 3;
  }
}
function zv() {
  if (Gt === 4 || Gt === 3) {
    Gt = 0, S0();
    var t = dn,
      e = $i,
      a = Ma,
      n = Cv;
    (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Gt = 5 : (Gt = 0, $i = dn = null, Gv(t, t.pendingLanes));
    var i = t.pendingLanes;
    if (i === 0 && (un = null), dd(a), e = e.stateNode, Ce && typeof Ce.onCommitFiberRoot === "function") try {
      Ce.onCommitFiberRoot(gs, e, void 0, (e.current.flags & 128) === 128);
    } catch (c) {}
    if (n !== null) {
      e = F.T, i = J.p, J.p = 2, F.T = null;
      try {
        for (var l = t.onRecoverableError, s = 0; s < n.length; s++) {
          var r = n[s];
          l(r.value, {
            componentStack: r.stack
          });
        }
      } finally {
        F.T = e, J.p = i;
      }
    }
    (Ma & 3) !== 0 && ko(), Ha(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Iu ? Pl++ : (Pl = 0, Iu = t) : Pl = 0, Ss(0, !1);
  }
}
function Gv(t, e) {
  (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, xs(e)));
}
function ko() {
  return Tv(), Mv(), zv(), Rv();
}
function Rv() {
  if (Gt !== 5) return !1;
  var t = dn,
    e = Vu;
  Vu = 0;
  var a = dd(Ma),
    n = F.T,
    i = J.p;
  try {
    J.p = 32 > a ? 32 : a, F.T = null, a = Zu, Zu = null;
    var l = dn,
      s = Ma;
    if (Gt = 0, $i = dn = null, Ma = 0, (X & 6) !== 0) throw Error(B(331));
    var r = X;
    if (X |= 4, Av(l.current), vv(l, l.current, s, a), X = r, Ss(0, !1), Ce && typeof Ce.onPostCommitFiberRoot === "function") try {
      Ce.onPostCommitFiberRoot(gs, l);
    } catch (c) {}
    return !0;
  } finally {
    J.p = i, F.T = n, Gv(t, e);
  }
}
function $p(t, e, a) {
  e = Re(a, e), e = Lu(t.stateNode, e, 2), t = Zn(t, e, 2), t !== null && (go(t, 2), Ha(t));
}
function nt(t, e, a) {
  if (t.tag === 3) $p(t, t, a);else for (; e !== null;) {
    if (e.tag === 3) {
      $p(e, t, a);
      break;
    } else if (e.tag === 1) {
      var n = e.stateNode;
      if (typeof e.type.getDerivedStateFromError === "function" || typeof n.componentDidCatch === "function" && (un === null || !un.has(n))) {
        t = Re(a, t), a = Jg(2), n = Zn(e, a, 2), n !== null && ($g(a, n, e, t), go(n, 2), Ha(n));
        break;
      }
    }
    e = e.return;
  }
}
function lu(t, e, a) {
  var n = t.pingCache;
  if (n === null) {
    n = t.pingCache = new P9();
    var i = new Set();
    n.set(e, i);
  } else i = n.get(e), i === void 0 && (i = new Set(), n.set(e, i));
  i.has(a) || (Vd = !0, i.add(a), t = iA.bind(null, t, e, a), e.then(t, t));
}
function iA(t, e, a) {
  var n = t.pingCache;
  n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, ot === t && (Y & a) === a && (At === 4 || At === 3 && (Y & 62914560) === Y && 300 > we() - _o ? (X & 2) === 0 && Pi(t, 0) : Zd |= a, Ji === Y && (Ji = 0)), Ha(t);
}
function Uv(t, e) {
  e === 0 && (e = kh()), t = ni(t, e), t !== null && (go(t, e), Ha(t));
}
function lA(t) {
  var e = t.memoizedState,
    a = 0;
  e !== null && (a = e.retryLane), Uv(t, a);
}
function sA(t, e) {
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
  n !== null && n.delete(e), Uv(t, a);
}
function rA(t, e) {
  return ud(t, e);
}
var lo = null,
  Si = null,
  Wu = !1,
  so = !1,
  su = !1,
  rn = 0;
function Ha(t) {
  t !== Si && t.next === null && (Si === null ? lo = Si = t : Si = Si.next = t), so = !0, Wu || (Wu = !0, cA());
}
function Ss(t, e) {
  if (!su && so) {
    su = !0;
    do {
      var a = !1;
      for (var n = lo; n !== null;) {
        if (!e) if (t !== 0) {
          var i = n.pendingLanes;
          if (i === 0) var l = 0;else {
            var s = n.suspendedLanes,
              r = n.pingedLanes;
            l = (1 << 31 - Se(42 | t) + 1) - 1, l &= i & ~(s & ~r), l = l & 201326741 ? l & 201326741 | 1 : l ? l | 2 : 0;
          }
          l !== 0 && (a = !0, Pp(n, l));
        } else l = Y, l = ho(n, n === ot ? l : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (l & 3) === 0 || vs(n, l) || (a = !0, Pp(n, l));
        n = n.next;
      }
    } while (a);
    su = !1;
  }
}
function oA() {
  Fv();
}
function Fv() {
  so = Wu = !1;
  var t = 0;
  rn !== 0 && vA() && (t = rn);
  for (var e = we(), a = null, n = lo; n !== null;) {
    var i = n.next,
      l = Hv(n, e);
    if (l === 0) n.next = null, a === null ? lo = i : a.next = i, i === null && (Si = a);else if (a = n, t !== 0 || (l & 3) !== 0) so = !0;
    n = i;
  }
  Gt !== 0 && Gt !== 5 || Ss(t, !1), rn !== 0 && (rn = 0);
}
function Hv(t, e) {
  for (var {
      suspendedLanes: a,
      pingedLanes: n,
      expirationTimes: i
    } = t, l = t.pendingLanes & -62914561; 0 < l;) {
    var s = 31 - Se(l),
      r = 1 << s,
      c = i[s];
    if (c === -1) {
      if ((r & a) === 0 || (r & n) !== 0) i[s] = T0(r, e);
    } else c <= e && (t.expiredLanes |= r);
    l &= ~r;
  }
  if (e = ot, a = Y, a = ho(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, a === 0 || t === e && (at === 2 || at === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && Rc(n), t.callbackNode = null, t.callbackPriority = 0;
  if ((a & 3) === 0 || vs(t, a)) {
    if (e = a & -a, e === t.callbackPriority) return e;
    switch (n !== null && Rc(n), dd(a)) {
      case 2:
      case 8:
        a = Dh;
        break;
      case 32:
        a = jr;
        break;
      case 268435456:
        a = Nh;
        break;
      default:
        a = jr;
    }
    return n = qv.bind(null, t), a = ud(a, n), t.callbackPriority = e, t.callbackNode = a, e;
  }
  return n !== null && n !== null && Rc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
}
function qv(t, e) {
  if (Gt !== 0 && Gt !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
  var a = t.callbackNode;
  if (ko() && t.callbackNode !== a) return null;
  var n = Y;
  if (n = ho(t, t === ot ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0) return null;
  return Ev(t, n, e), Hv(t, we()), t.callbackNode != null && t.callbackNode === a ? qv.bind(null, t) : null;
}
function Pp(t, e) {
  if (ko()) return null;
  Ev(t, e, !0);
}
function cA() {
  bA(function () {
    (X & 6) !== 0 ? ud(_h, oA) : Fv();
  });
}
function Wd() {
  if (rn === 0) {
    var t = Ii;
    t === 0 && (t = ur, ur <<= 1, (ur & 261888) === 0 && (ur = 256)), rn = t;
  }
  return rn;
}
function th(t) {
  return t == null || typeof t === "symbol" || typeof t === "boolean" ? null : typeof t === "function" ? t : Sr("" + t);
}
function eh(t, e) {
  var a = e.ownerDocument.createElement("input");
  return a.name = e.name, a.value = e.value, t.id && __tunnel.setAttr(a, "form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
}
function uA(t, e, a, n, i) {
  if (e === "submit" && a && a.stateNode === i) {
    var l = th((i[ue] || null).action),
      s = n.submitter;
    s && (e = (e = s[ue] || null) ? th(e.formAction) : s.getAttribute("formAction"), e !== null && (l = e, s = null));
    var r = new vo("action", "action", null, n, i);
    t.push({
      event: r,
      listeners: [{
        instance: null,
        listener: function () {
          if (n.defaultPrevented) {
            if (rn !== 0) {
              var c = s ? eh(i, s) : new FormData(i);
              Hu(a, {
                pending: !0,
                data: c,
                method: i.method,
                action: l
              }, null, c);
            }
          } else typeof l === "function" && (r.preventDefault(), c = s ? eh(i, s) : new FormData(i), Hu(a, {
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
for (ql = 0; ql < _u.length; ql++) Ll = _u[ql], Xu = Ll.toLowerCase(), Ju = Ll[0].toUpperCase() + Ll.slice(1), Je(Xu, "on" + Ju);
var Ll, Xu, Ju, ql;
Je(eg, "onAnimationEnd");
Je(ag, "onAnimationIteration");
Je(ng, "onAnimationStart");
Je("dblclick", "onDoubleClick");
Je("focusin", "onFocus");
Je("focusout", "onBlur");
Je(E9, "onTransitionRun");
Je(B9, "onTransitionStart");
Je(_9, "onTransitionCancel");
Je(ig, "onTransitionEnd");
Vi("onMouseEnter", ["mouseout", "mouseover"]);
Vi("onMouseLeave", ["mouseout", "mouseover"]);
Vi("onPointerEnter", ["pointerout", "pointerover"]);
Vi("onPointerLeave", ["pointerout", "pointerover"]);
ti("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
ti("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
ti("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ti("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
ti("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
ti("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var us = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
  dA = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(us));
function Lv(t, e) {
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
        } catch (m) {
          Qr(m);
        }
        i.currentTarget = null, l = c;
      } else for (s = 0; s < n.length; s++) {
        if (r = n[s], c = r.instance, d = r.currentTarget, r = r.listener, c !== l && i.isPropagationStopped()) break t;
        l = r, i.currentTarget = d;
        try {
          l(i);
        } catch (m) {
          Qr(m);
        }
        i.currentTarget = null, l = c;
      }
    }
  }
}
function K(t, e) {
  var a = e[bu];
  a === void 0 && (a = e[bu] = new Set());
  var n = t + "__bubble";
  a.has(n) || (Kv(e, t, 2, !1), a.add(n));
}
function ru(t, e, a) {
  var n = 0;
  e && (n |= 4), Kv(a, t, n, e);
}
var Ar = "_reactListening" + Math.random().toString(36).slice(2);
function jv(t) {
  if (!t[Ar]) {
    t[Ar] = !0, Rh.forEach(function (a) {
      a !== "selectionchange" && (dA.has(a) || ru(a, !1, t), ru(a, !0, t));
    });
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[Ar] || (e[Ar] = !0, ru("selectionchange", !1, e));
  }
}
function Kv(t, e, a, n) {
  switch (ty(e)) {
    case 2:
      var i = LA;
      break;
    case 8:
      i = jA;
      break;
    default:
      i = Pd;
  }
  a = i.bind(null, e, a, t), i = void 0, !Su || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), n ? i !== void 0 ? t.addEventListener(e, a, {
    capture: !0,
    passive: i
  }) : t.addEventListener(e, a, !0) : i !== void 0 ? t.addEventListener(e, a, {
    passive: i
  }) : t.addEventListener(e, a, !1);
}
function ou(t, e, a, n, i) {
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
        if (s = Di(r), s === null) return;
        if (c = s.tag, c === 5 || c === 6 || c === 26 || c === 27) {
          n = l = s;
          continue t;
        }
        r = r.parentNode;
      }
    }
    n = n.return;
  }
  Qh(function () {
    var d = l,
      m = pd(a),
      h = [];
    t: {
      var f = lg.get(t);
      if (f !== void 0) {
        var g = vo,
          x = t;
        switch (t) {
          case "keypress":
            if (Br(a) === 0) break t;
          case "keydown":
          case "keyup":
            g = n9;
            break;
          case "focusin":
            x = "focus", g = Lc;
            break;
          case "focusout":
            x = "blur", g = Lc;
            break;
          case "beforeblur":
          case "afterblur":
            g = Lc;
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
            g = up;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = Y0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = s9;
            break;
          case eg:
          case ag:
          case ng:
            g = I0;
            break;
          case ig:
            g = o9;
            break;
          case "scroll":
          case "scrollend":
            g = K0;
            break;
          case "wheel":
            g = u9;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = X0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = fp;
            break;
          case "toggle":
          case "beforetoggle":
            g = f9;
        }
        var A = (e & 4) !== 0,
          b = !A && (t === "scroll" || t === "scrollend"),
          u = A ? f !== null ? f + "Capture" : null : f;
        A = [];
        for (var p = d, y; p !== null;) {
          var w = p;
          if (y = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || y === null || u === null || (w = as(p, u), w != null && A.push(ds(p, w, y))), b) break;
          p = p.return;
        }
        0 < A.length && (f = new g(f, x, null, a, m), h.push({
          event: f,
          listeners: A
        }));
      }
    }
    if ((e & 7) === 0) {
      t: {
        if (f = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", f && a !== Cu && (x = a.relatedTarget || a.fromElement) && (Di(x) || x[ys])) break t;
        if (g || f) {
          if (f = m.window === m ? m : (f = m.ownerDocument) ? f.defaultView || f.parentWindow : window, g) {
            if (x = a.relatedTarget || a.toElement, g = d, x = x ? Di(x) : null, x !== null && (b = hs(x), A = x.tag, x !== b || A !== 5 && A !== 27 && A !== 6)) x = null;
          } else g = null, x = d;
          if (g !== x) {
            if (A = up, w = "onMouseLeave", u = "onMouseEnter", p = "mouse", t === "pointerout" || t === "pointerover") A = fp, w = "onPointerLeave", u = "onPointerEnter", p = "pointer";
            if (b = g == null ? f : Gl(g), y = x == null ? f : Gl(x), f = new A(w, p + "leave", g, a, m), f.target = b, f.relatedTarget = y, w = null, Di(m) === d && (A = new A(u, p + "enter", x, a, m), A.target = y, A.relatedTarget = b, w = A), b = w, g && x) e: {
              A = fA, u = g, p = x, y = 0;
              for (w = u; w; w = A(w)) y++;
              w = 0;
              for (var C = p; C; C = A(C)) w++;
              for (; 0 < y - w;) u = A(u), y--;
              for (; 0 < w - y;) p = A(p), w--;
              for (; y--;) {
                if (u === p || p !== null && u === p.alternate) {
                  A = u;
                  break e;
                }
                u = A(u), p = A(p);
              }
              A = null;
            } else A = null;
            g !== null && ah(h, f, g, A, !1), x !== null && b !== null && ah(h, b, x, A, !0);
          }
        }
      }
      t: {
        if (f = d ? Gl(d) : window, g = f.nodeName && f.nodeName.toLowerCase(), g === "select" || g === "input" && f.type === "file") var S = gp;else if (hp(f)) {
          if (Xh) S = w9;else {
            S = A9;
            var E = b9;
          }
        } else g = f.nodeName, !g || g.toLowerCase() !== "input" || f.type !== "checkbox" && f.type !== "radio" ? d && md(d.elementType) && (S = gp) : S = x9;
        if (S && (S = S(t, d))) {
          Wh(h, S, a, m);
          break t;
        }
        E && E(t, f, d), t === "focusout" && d && f.type === "number" && d.memoizedProps.value != null && wu(f, "number", f.value);
      }
      switch (E = d ? Gl(d) : window, t) {
        case "focusin":
          if (hp(E) || E.contentEditable === "true") Oi = E, Eu = d, Ql = null;
          break;
        case "focusout":
          Ql = Eu = Oi = null;
          break;
        case "mousedown":
          Bu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Bu = !1, Ap(h, a, m);
          break;
        case "selectionchange":
          if (S9) break;
        case "keydown":
        case "keyup":
          Ap(h, a, m);
      }
      var k;
      if (vd) t: {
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
      } else ki ? Zh(t, a) && (z = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (z = "onCompositionStart");
      if (z && (Vh && a.locale !== "ko" && (ki || z !== "onCompositionStart" ? z === "onCompositionEnd" && ki && (k = Yh()) : (nn = m, hd = "value" in nn ? nn.value : nn.textContent, ki = !0)), E = ro(d, z), 0 < E.length && (z = new dp(z, t, null, a, m), h.push({
        event: z,
        listeners: E
      }), k ? __tunnel.setUrlProp(z, "data", k) : (k = Ih(a), k !== null && __tunnel.setUrlProp(z, "data", k)))), k = p9 ? h9(t, a) : g9(t, a)) z = ro(d, "onBeforeInput"), 0 < z.length && (E = new dp("onBeforeInput", "beforeinput", null, a, m), h.push({
        event: E,
        listeners: z
      }), __tunnel.setUrlProp(E, "data", k));
      uA(h, t, d, a, m);
    }
    Lv(h, e);
  });
}
function ds(t, e, a) {
  return {
    instance: t,
    listener: e,
    currentTarget: a
  };
}
function ro(t, e) {
  for (var a = e + "Capture", n = []; t !== null;) {
    var i = t,
      l = i.stateNode;
    if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || l === null || (i = as(t, a), i != null && n.unshift(ds(t, i, l)), i = as(t, e), i != null && n.push(ds(t, i, l))), t.tag === 3) return n;
    t = t.return;
  }
  return [];
}
function fA(t) {
  if (t === null) return null;
  do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
  return t ? t : null;
}
function ah(t, e, a, n, i) {
  for (var l = e._reactName, s = []; a !== null && a !== n;) {
    var r = a,
      c = r.alternate,
      d = r.stateNode;
    if (r = r.tag, c !== null && c === n) break;
    r !== 5 && r !== 26 && r !== 27 || d === null || (c = d, i ? (d = as(a, l), d != null && s.unshift(ds(a, d, c))) : i || (d = as(a, l), d != null && s.push(ds(a, d, c)))), a = a.return;
  }
  s.length !== 0 && t.push({
    event: e,
    listeners: s
  });
}
var mA = /\r\n?/g,
  pA = /\u0000|\uFFFD/g;
function nh(t) {
  return (typeof t === "string" ? t : "" + t).replace(mA, `
`).replace(pA, "");
}
function Qv(t, e) {
  return e = nh(e), nh(t) === e ? !0 : !1;
}
function st(t, e, a, n, i, l) {
  switch (a) {
    case "children":
      typeof n === "string" ? e === "body" || e === "textarea" && n === "" || Zi(t, n) : (typeof n === "number" || typeof n === "bigint") && e !== "body" && Zi(t, "" + n);
      break;
    case "className":
      mr(t, "class", n);
      break;
    case "tabIndex":
      mr(t, "tabindex", n);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      mr(t, a, n);
      break;
    case "style":
      Kh(t, n, l);
      break;
    case "data":
      if (e !== "object") {
        mr(t, "data", n);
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
      n = Sr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "action":
    case "formAction":
      if (typeof n === "function") {
        __tunnel.setAttr(t, a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
        break;
      } else typeof l === "function" && (a === "formAction" ? (e !== "input" && st(t, e, "name", i.name, i, null), st(t, e, "formEncType", i.formEncType, i, null), st(t, e, "formMethod", i.formMethod, i, null), st(t, e, "formTarget", i.formTarget, i, null)) : (st(t, e, "encType", i.encType, i, null), st(t, e, "method", i.method, i, null), st(t, e, "target", i.target, i, null)));
      if (n == null || typeof n === "symbol" || typeof n === "boolean") {
        t.removeAttribute(a);
        break;
      }
      n = Sr("" + n), __tunnel.setAttr(t, a, n);
      break;
    case "onClick":
      n != null && (t.onclick = Na);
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
      a = Sr("" + n), __tunnel.setAttrNS(t, "http://www.w3.org/1999/xlink", "xlink:href", a);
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
      K("beforetoggle", t), K("toggle", t), Cr(t, "popover", n);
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
      Cr(t, "is", n);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = L0.get(a) || a, Cr(t, a, n);
  }
}
function $u(t, e, a, n, i, l) {
  switch (a) {
    case "style":
      Kh(t, n, l);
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
      typeof n === "string" ? Zi(t, n) : (typeof n === "number" || typeof n === "bigint") && Zi(t, "" + n);
      break;
    case "onScroll":
      n != null && K("scroll", t);
      break;
    case "onScrollEnd":
      n != null && K("scrollend", t);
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
      if (!Uh.hasOwnProperty(a)) t: {
        if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), e = a.slice(2, i ? a.length - 7 : void 0), l = t[ue] || null, l = l != null ? l[a] : null, typeof l === "function" && t.removeEventListener(e, l, i), typeof n === "function")) {
          typeof l !== "function" && l !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, n, i);
          break t;
        }
        a in t ? t[a] = n : n === !0 ? __tunnel.setAttr(t, a, "") : Cr(t, a, n);
      }
  }
}
function It(t, e, a) {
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
            st(t, e, l, s, a, null);
        }
      }
      i && st(t, e, "srcSet", a.srcSet, a, null), n && st(t, e, "src", a.src, a, null);
      return;
    case "input":
      K("invalid", t);
      var r = l = s = i = null,
        c = null,
        d = null;
      for (n in a) if (a.hasOwnProperty(n)) {
        var m = a[n];
        if (m != null) switch (n) {
          case "name":
            i = m;
            break;
          case "type":
            s = m;
            break;
          case "checked":
            c = m;
            break;
          case "defaultChecked":
            d = m;
            break;
          case "value":
            l = m;
            break;
          case "defaultValue":
            r = m;
            break;
          case "children":
          case "dangerouslySetInnerHTML":
            if (m != null) throw Error(B(137, e));
            break;
          default:
            st(t, e, n, m, a, null);
        }
      }
      qh(t, l, r, c, d, s, i, !1);
      return;
    case "select":
      K("invalid", t), n = s = l = null;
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
          st(t, e, i, r, a, null);
      }
      e = l, a = s, t.multiple = !!n, e != null ? Hi(t, !!n, e, !1) : a != null && Hi(t, !!n, a, !0);
      return;
    case "textarea":
      K("invalid", t), l = i = n = null;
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
          st(t, e, s, r, a, null);
      }
      jh(t, n, i, l);
      return;
    case "option":
      for (c in a) if (a.hasOwnProperty(c) && (n = a[c], n != null)) switch (c) {
        case "selected":
          t.selected = n && typeof n !== "function" && typeof n !== "symbol";
          break;
        default:
          st(t, e, c, n, a, null);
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
      for (n = 0; n < us.length; n++) K(us[n], t);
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
          st(t, e, d, n, a, null);
      }
      return;
    default:
      if (md(e)) {
        for (m in a) a.hasOwnProperty(m) && (n = a[m], n !== void 0 && $u(t, e, m, n, a, void 0));
        return;
      }
  }
  for (r in a) a.hasOwnProperty(r) && (n = a[r], n != null && st(t, e, r, n, a, null));
}
function hA(t, e, a, n) {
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
        m = null;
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
            n.hasOwnProperty(g) || st(t, e, g, null, n, h);
        }
      }
      for (var f in n) {
        var g = n[f];
        if (h = a[f], n.hasOwnProperty(f) && (g != null || h != null)) switch (f) {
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
            m = g;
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
            g !== h && st(t, e, f, g, n, h);
        }
      }
      xu(t, s, r, c, d, m, l, i);
      return;
    case "select":
      g = s = r = f = null;
      for (l in a) if (c = a[l], a.hasOwnProperty(l) && c != null) switch (l) {
        case "value":
          break;
        case "multiple":
          g = c;
        default:
          n.hasOwnProperty(l) || st(t, e, l, null, n, c);
      }
      for (i in n) if (l = n[i], c = a[i], n.hasOwnProperty(i) && (l != null || c != null)) switch (i) {
        case "value":
          f = l;
          break;
        case "defaultValue":
          r = l;
          break;
        case "multiple":
          s = l;
        default:
          l !== c && st(t, e, i, l, n, c);
      }
      e = r, a = s, n = g, f != null ? Hi(t, !!a, f, !1) : !!n !== !!a && (e != null ? Hi(t, !!a, e, !0) : Hi(t, !!a, a ? [] : "", !1));
      return;
    case "textarea":
      g = f = null;
      for (r in a) if (i = a[r], a.hasOwnProperty(r) && i != null && !n.hasOwnProperty(r)) switch (r) {
        case "value":
          break;
        case "children":
          break;
        default:
          st(t, e, r, null, n, i);
      }
      for (s in n) if (i = n[s], l = a[s], n.hasOwnProperty(s) && (i != null || l != null)) switch (s) {
        case "value":
          f = i;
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
          i !== l && st(t, e, s, i, n, l);
      }
      Lh(t, f, g);
      return;
    case "option":
      for (var x in a) if (f = a[x], a.hasOwnProperty(x) && f != null && !n.hasOwnProperty(x)) switch (x) {
        case "selected":
          t.selected = !1;
          break;
        default:
          st(t, e, x, null, n, f);
      }
      for (c in n) if (f = n[c], g = a[c], n.hasOwnProperty(c) && f !== g && (f != null || g != null)) switch (c) {
        case "selected":
          t.selected = f && typeof f !== "function" && typeof f !== "symbol";
          break;
        default:
          st(t, e, c, f, n, g);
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
      for (var A in a) f = a[A], a.hasOwnProperty(A) && f != null && !n.hasOwnProperty(A) && st(t, e, A, null, n, f);
      for (d in n) if (f = n[d], g = a[d], n.hasOwnProperty(d) && f !== g && (f != null || g != null)) switch (d) {
        case "children":
        case "dangerouslySetInnerHTML":
          if (f != null) throw Error(B(137, e));
          break;
        default:
          st(t, e, d, f, n, g);
      }
      return;
    default:
      if (md(e)) {
        for (var b in a) f = a[b], a.hasOwnProperty(b) && f !== void 0 && !n.hasOwnProperty(b) && $u(t, e, b, void 0, n, f);
        for (m in n) f = n[m], g = a[m], !n.hasOwnProperty(m) || f === g || f === void 0 && g === void 0 || $u(t, e, m, f, n, g);
        return;
      }
  }
  for (var u in a) f = a[u], a.hasOwnProperty(u) && f != null && !n.hasOwnProperty(u) && st(t, e, u, null, n, f);
  for (h in n) f = n[h], g = a[h], !n.hasOwnProperty(h) || f === g || f == null && g == null || st(t, e, h, f, n, g);
}
function ih(t) {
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
function gA() {
  if (typeof performance.getEntriesByType === "function") {
    for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
      var i = a[n],
        {
          transferSize: l,
          initiatorType: s,
          duration: r
        } = i;
      if (l && r && ih(s)) {
        s = 0, r = i.responseEnd;
        for (n += 1; n < a.length; n++) {
          var c = a[n],
            d = c.startTime;
          if (d > r) break;
          var m = c.transferSize,
            h = c.initiatorType;
          m && ih(h) && (c = c.responseEnd, s += m * (c < r ? 1 : (r - d) / (c - d)));
        }
        if (--n, e += 8 * (l + s) / (i.duration / 1000), t++, 10 < t) break;
      }
    }
    if (0 < t) return e / t / 1e6;
  }
  return navigator.connection && (t = navigator.connection.downlink, typeof t === "number") ? t : 5;
}
var Pu = null,
  td = null;
function oo(t) {
  return t.nodeType === 9 ? t : t.ownerDocument;
}
function lh(t) {
  switch (t) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function Yv(t, e) {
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
function ed(t, e) {
  return t === "textarea" || t === "noscript" || typeof e.children === "string" || typeof e.children === "number" || typeof e.children === "bigint" || typeof e.dangerouslySetInnerHTML === "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
}
var cu = null;
function vA() {
  var t = window.event;
  if (t && t.type === "popstate") {
    if (t === cu) return !1;
    return cu = t, !0;
  }
  return cu = null, !1;
}
var Vv = typeof setTimeout === "function" ? setTimeout : void 0,
  yA = typeof clearTimeout === "function" ? clearTimeout : void 0,
  sh = typeof Promise === "function" ? Promise : void 0,
  bA = typeof queueMicrotask === "function" ? queueMicrotask : typeof sh < "u" ? function (t) {
    return sh.resolve(null).then(t).catch(AA);
  } : Vv;
function AA(t) {
  setTimeout(function () {
    throw t;
  });
}
function An(t) {
  return t === "head";
}
function rh(t, e) {
  var a = e,
    n = 0;
  do {
    var i = a.nextSibling;
    if (t.removeChild(a), i && i.nodeType === 8) if (a = i.data, a === "/$" || a === "/&") {
      if (n === 0) {
        t.removeChild(i), el(e);
        return;
      }
      n--;
    } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") n++;else if (a === "html") ts(t.ownerDocument.documentElement);else if (a === "head") {
      a = t.ownerDocument.head, ts(a);
      for (var l = a.firstChild; l;) {
        var s = l.nextSibling,
          r = l.nodeName;
        l[bs] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && l.rel.toLowerCase() === "stylesheet" || a.removeChild(l), l = s;
      }
    } else a === "body" && ts(t.ownerDocument.body);
    a = i;
  } while (a);
  el(e);
}
function oh(t, e) {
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
function ad(t) {
  var e = t.firstChild;
  e && e.nodeType === 10 && (e = e.nextSibling);
  for (; e;) {
    var a = e;
    switch (e = e.nextSibling, a.nodeName) {
      case "HTML":
      case "HEAD":
      case "BODY":
        ad(a), fd(a);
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
function xA(t, e, a, n) {
  for (; t.nodeType === 1;) {
    var i = a;
    if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
      if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
    } else if (!n) {
      if (e === "input" && t.type === "hidden") {
        var l = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === l) return t;
      } else return t;
    } else if (!t[bs]) switch (e) {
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
    if (t = qe(t.nextSibling), t === null) break;
  }
  return null;
}
function wA(t, e, a) {
  if (e === "") return null;
  for (; t.nodeType !== 3;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a) return null;
    if (t = qe(t.nextSibling), t === null) return null;
  }
  return t;
}
function Zv(t, e) {
  for (; t.nodeType !== 8;) {
    if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e) return null;
    if (t = qe(t.nextSibling), t === null) return null;
  }
  return t;
}
function nd(t) {
  return t.data === "$?" || t.data === "$~";
}
function id(t) {
  return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
}
function CA(t, e) {
  var a = t.ownerDocument;
  if (t.data === "$~") t._reactRetry = e;else if (t.data !== "$?" || a.readyState !== "loading") e();else {
    var n = function () {
      e(), a.removeEventListener("DOMContentLoaded", n);
    };
    a.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
  }
}
function qe(t) {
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
var ld = null;
function ch(t) {
  t = t.nextSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var a = t.data;
      if (a === "/$" || a === "/&") {
        if (e === 0) return qe(t.nextSibling);
        e--;
      } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
    }
    t = t.nextSibling;
  }
  return null;
}
function uh(t) {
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
function Iv(t, e, a) {
  switch (e = oo(a), t) {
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
function ts(t) {
  for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
  fd(t);
}
var Le = new Map(),
  dh = new Set();
function co(t) {
  return typeof t.getRootNode === "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
}
var qa = J.d;
J.d = {
  f: SA,
  r: EA,
  D: BA,
  C: _A,
  L: DA,
  m: NA,
  X: OA,
  S: kA,
  M: TA
};
function SA() {
  var t = qa.f(),
    e = Do();
  return t || e;
}
function EA(t) {
  var e = al(t);
  e !== null && e.tag === 5 && e.type === "form" ? Kg(e) : qa.r(t);
}
var sl = typeof document > "u" ? null : document;
function Wv(t, e, a) {
  var n = sl;
  if (n && typeof e === "string" && e) {
    var i = Ge(e);
    i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a === "string" && (i += '[crossorigin="' + a + '"]'), dh.has(i) || (dh.add(i), t = {
      rel: t,
      crossOrigin: a,
      href: e
    }, n.querySelector(i) === null && (e = n.createElement("link"), It(e, "link", t), qt(e), n.head.appendChild(e)));
  }
}
function BA(t) {
  qa.D(t), Wv("dns-prefetch", t, null);
}
function _A(t, e) {
  qa.C(t, e), Wv("preconnect", t, e);
}
function DA(t, e, a) {
  qa.L(t, e, a);
  var n = sl;
  if (n && t && e) {
    var i = 'link[rel="preload"][as="' + Ge(e) + '"]';
    e === "image" ? a && a.imageSrcSet ? (i += '[imagesrcset="' + Ge(a.imageSrcSet) + '"]', typeof a.imageSizes === "string" && (i += '[imagesizes="' + Ge(a.imageSizes) + '"]')) : i += '[href="' + Ge(t) + '"]' : i += '[href="' + Ge(t) + '"]';
    var l = i;
    switch (e) {
      case "style":
        l = tl(t);
        break;
      case "script":
        l = rl(t);
    }
    Le.has(l) || (t = ft({
      rel: "preload",
      href: e === "image" && a && a.imageSrcSet ? void 0 : t,
      as: e
    }, a), Le.set(l, t), n.querySelector(i) !== null || e === "style" && n.querySelector(Es(l)) || e === "script" && n.querySelector(Bs(l)) || (e = n.createElement("link"), It(e, "link", t), qt(e), n.head.appendChild(e)));
  }
}
function NA(t, e) {
  qa.m(t, e);
  var a = sl;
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
        l = rl(t);
    }
    if (!Le.has(l) && (t = ft({
      rel: "modulepreload",
      href: t
    }, e), Le.set(l, t), a.querySelector(i) === null)) {
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          if (a.querySelector(Bs(l))) return;
      }
      n = a.createElement("link"), It(n, "link", t), qt(n), a.head.appendChild(n);
    }
  }
}
function kA(t, e, a) {
  qa.S(t, e, a);
  var n = sl;
  if (n && t) {
    var i = Fi(n).hoistableStyles,
      l = tl(t);
    e = e || "default";
    var s = i.get(l);
    if (!s) {
      var r = {
        loading: 0,
        preload: null
      };
      if (s = n.querySelector(Es(l))) r.loading = 5;else {
        t = ft({
          rel: "stylesheet",
          href: t,
          "data-precedence": e
        }, a), (a = Le.get(l)) && Xd(t, a);
        var c = s = n.createElement("link");
        qt(c), It(c, "link", t), c._p = new Promise(function (d, m) {
          c.onload = d, c.onerror = m;
        }), c.addEventListener("load", function () {
          r.loading |= 1;
        }), c.addEventListener("error", function () {
          r.loading |= 2;
        }), r.loading |= 4, Gr(s, e, n);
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
function OA(t, e) {
  qa.X(t, e);
  var a = sl;
  if (a && t) {
    var n = Fi(a).hoistableScripts,
      i = rl(t),
      l = n.get(i);
    l || (l = a.querySelector(Bs(i)), l || (t = ft({
      src: t,
      async: !0
    }, e), (e = Le.get(i)) && Jd(t, e), l = a.createElement("script"), qt(l), It(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function TA(t, e) {
  qa.M(t, e);
  var a = sl;
  if (a && t) {
    var n = Fi(a).hoistableScripts,
      i = rl(t),
      l = n.get(i);
    l || (l = a.querySelector(Bs(i)), l || (t = ft({
      src: t,
      async: !0,
      type: "module"
    }, e), (e = Le.get(i)) && Jd(t, e), l = a.createElement("script"), qt(l), It(l, "link", t), a.head.appendChild(l)), l = {
      type: "script",
      instance: l,
      count: 1,
      state: null
    }, n.set(i, l));
  }
}
function fh(t, e, a, n) {
  var i = (i = on.current) ? co(i) : null;
  if (!i) throw Error(B(446));
  switch (t) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof a.precedence === "string" && typeof a.href === "string" ? (e = tl(a.href), a = Fi(i).hoistableStyles, n = a.get(e), n || (n = {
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
        t = tl(a.href);
        var l = Fi(i).hoistableStyles,
          s = l.get(t);
        if (s || (i = i.ownerDocument || i, s = {
          type: "stylesheet",
          instance: null,
          count: 0,
          state: {
            loading: 0,
            preload: null
          }
        }, l.set(t, s), (l = i.querySelector(Es(t))) && !l._p && (s.instance = l, s.state.loading = 5), Le.has(t) || (a = {
          rel: "preload",
          as: "style",
          href: a.href,
          crossOrigin: a.crossOrigin,
          integrity: a.integrity,
          media: a.media,
          hrefLang: a.hrefLang,
          referrerPolicy: a.referrerPolicy
        }, Le.set(t, a), l || MA(i, t, a, s.state))), e && n === null) throw Error(B(528, ""));
        return s;
      }
      if (e && n !== null) throw Error(B(529, ""));
      return null;
    case "script":
      return e = a.async, a = a.src, typeof a === "string" && e && typeof e !== "function" && typeof e !== "symbol" ? (e = rl(a), a = Fi(i).hoistableScripts, n = a.get(e), n || (n = {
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
function tl(t) {
  return 'href="' + Ge(t) + '"';
}
function Es(t) {
  return 'link[rel="stylesheet"][' + t + "]";
}
function Xv(t) {
  return ft({}, t, {
    "data-precedence": t.precedence,
    precedence: null
  });
}
function MA(t, e, a, n) {
  t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"), n.preload = e, e.addEventListener("load", function () {
    return n.loading |= 1;
  }), e.addEventListener("error", function () {
    return n.loading |= 2;
  }), It(e, "link", a), qt(e), t.head.appendChild(e));
}
function rl(t) {
  return '[src="' + Ge(t) + '"]';
}
function Bs(t) {
  return "script[async]" + t;
}
function mh(t, e, a) {
  if (e.count++, e.instance === null) switch (e.type) {
    case "style":
      var n = t.querySelector('style[data-href~="' + Ge(a.href) + '"]');
      if (n) return e.instance = n, qt(n), n;
      var i = ft({}, a, {
        "data-href": a.href,
        "data-precedence": a.precedence,
        href: null,
        precedence: null
      });
      return n = (t.ownerDocument || t).createElement("style"), qt(n), It(n, "style", i), Gr(n, a.precedence, t), e.instance = n;
    case "stylesheet":
      i = tl(a.href);
      var l = t.querySelector(Es(i));
      if (l) return e.state.loading |= 4, e.instance = l, qt(l), l;
      n = Xv(a), (i = Le.get(i)) && Xd(n, i), l = (t.ownerDocument || t).createElement("link"), qt(l);
      var s = l;
      return s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), It(l, "link", n), e.state.loading |= 4, Gr(l, a.precedence, t), e.instance = l;
    case "script":
      if (l = rl(a.src), i = t.querySelector(Bs(l))) return e.instance = i, qt(i), i;
      if (n = a, i = Le.get(l)) n = ft({}, a), Jd(n, i);
      return t = t.ownerDocument || t, i = t.createElement("script"), qt(i), It(i, "link", n), t.head.appendChild(i), e.instance = i;
    case "void":
      return null;
    default:
      throw Error(B(443, e.type));
  } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Gr(n, a.precedence, t));
  return e.instance;
}
function Gr(t, e, a) {
  for (var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = n.length ? n[n.length - 1] : null, l = i, s = 0; s < n.length; s++) {
    var r = n[s];
    if (r.dataset.precedence === e) l = r;else if (l !== i) break;
  }
  l ? l.parentNode.insertBefore(t, l.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
}
function Xd(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
}
function Jd(t, e) {
  t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
}
var Rr = null;
function ph(t, e, a) {
  if (Rr === null) {
    var n = new Map(),
      i = Rr = new Map();
    i.set(a, n);
  } else i = Rr, n = i.get(a), n || (n = new Map(), i.set(a, n));
  if (n.has(t)) return n;
  n.set(t, null), a = a.getElementsByTagName(t);
  for (i = 0; i < a.length; i++) {
    var l = a[i];
    if (!(l[bs] || l[Yt] || t === "link" && l.getAttribute("rel") === "stylesheet") && l.namespaceURI !== "http://www.w3.org/2000/svg") {
      var s = l.getAttribute(e) || "";
      s = t + s;
      var r = n.get(s);
      r ? r.push(l) : n.set(s, [l]);
    }
  }
  return n;
}
function hh(t, e, a) {
  t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null);
}
function zA(t, e, a) {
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
function Jv(t) {
  return t.type === "stylesheet" && (t.state.loading & 3) === 0 ? !1 : !0;
}
function GA(t, e, a, n) {
  if (a.type === "stylesheet" && (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
    if (a.instance === null) {
      var i = tl(n.href),
        l = e.querySelector(Es(i));
      if (l) {
        e = l._p, e !== null && typeof e === "object" && typeof e.then === "function" && (t.count++, t = uo.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = l, qt(l);
        return;
      }
      l = e.ownerDocument || e, n = Xv(n), (i = Le.get(i)) && Xd(n, i), l = l.createElement("link"), qt(l);
      var s = l;
      s._p = new Promise(function (r, c) {
        s.onload = r, s.onerror = c;
      }), It(l, "link", n), a.instance = l;
    }
    t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = uo.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
  }
}
var uu = 0;
function RA(t, e) {
  return t.stylesheets && t.count === 0 && Ur(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (a) {
    var n = setTimeout(function () {
      if (t.stylesheets && Ur(t, t.stylesheets), t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, 60000 + e);
    0 < t.imgBytes && uu === 0 && (uu = 62500 * gA());
    var i = setTimeout(function () {
      if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ur(t, t.stylesheets), t.unsuspend)) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }, (t.imgBytes > uu ? 50 : 800) + e);
    return t.unsuspend = a, function () {
      t.unsuspend = null, clearTimeout(n), clearTimeout(i);
    };
  } : null;
}
function uo() {
  if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets) Ur(this, this.stylesheets);else if (this.unsuspend) {
      var t = this.unsuspend;
      this.unsuspend = null, t();
    }
  }
}
var fo = null;
function Ur(t, e) {
  t.stylesheets = null, t.unsuspend !== null && (t.count++, fo = new Map(), e.forEach(UA, t), fo = null, uo.call(t));
}
function UA(t, e) {
  if (!(e.state.loading & 4)) {
    var a = fo.get(t);
    if (a) var n = a.get(null);else {
      a = new Map(), fo.set(t, a);
      for (var i = t.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < i.length; l++) {
        var s = i[l];
        if (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") a.set(s.dataset.precedence, s), n = s;
      }
      n && a.set(null, n);
    }
    i = e.instance, s = i.getAttribute("data-precedence"), l = a.get(s) || n, l === n && a.set(null, i), a.set(s, i), this.count++, n = uo.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), l ? l.parentNode.insertBefore(i, l.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
  }
}
var fs = {
  $$typeof: Da,
  Provider: null,
  Consumer: null,
  _currentValue: jn,
  _currentValue2: jn,
  _threadCount: 0
};
function FA(t, e, a, n, i, l, s, r, c) {
  this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Uc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Uc(0), this.hiddenUpdates = Uc(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = l, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
}
function HA(t, e, a, n, i, l, s, r, c, d, m, h) {
  return t = new FA(t, e, a, s, c, d, m, h, r), e = 1, l === !0 && (e |= 24), l = Ae(3, null, null, e), t.current = l, l.stateNode = t, e = Sd(), e.refCount++, t.pooledCache = e, e.refCount++, l.memoizedState = {
    element: n,
    isDehydrated: a,
    cache: e
  }, _d(l), t;
}
function qA(t) {
  if (!t) return zi;
  return t = zi, t;
}
function $v(t, e, a, n, i, l) {
  i = qA(i), n.context === null ? n.context = i : n.pendingContext = i, n = Vn(e), n.payload = {
    element: a
  }, l = l === void 0 ? null : l, l !== null && (n.callback = l), a = Zn(t, n, e), a !== null && (ce(a, t, e), Vl(a, t, e));
}
function gh(t, e) {
  if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
    var a = t.retryLane;
    t.retryLane = a !== 0 && a < e ? a : e;
  }
}
function $d(t, e) {
  gh(t, e), (t = t.alternate) && gh(t, e);
}
function Pv(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = ni(t, 67108864);
    e !== null && ce(e, t, 67108864), $d(t, 67108864);
  }
}
function vh(t) {
  if (t.tag === 13 || t.tag === 31) {
    var e = He();
    e = zh(e);
    var a = ni(t, e);
    a !== null && ce(a, t, e), $d(t, e);
  }
}
var mo = !0;
function LA(t, e, a, n) {
  var i = F.T;
  F.T = null;
  var l = J.p;
  try {
    J.p = 2, Pd(t, e, a, n);
  } finally {
    J.p = l, F.T = i;
  }
}
function jA(t, e, a, n) {
  var i = F.T;
  F.T = null;
  var l = J.p;
  try {
    J.p = 8, Pd(t, e, a, n);
  } finally {
    J.p = l, F.T = i;
  }
}
function Pd(t, e, a, n) {
  if (mo) {
    var i = sd(n);
    if (i === null) ou(t, e, n, po, a), yh(t, n);else if (QA(i, t, e, a, n)) n.stopPropagation();else if (yh(t, n), e & 4 && -1 < KA.indexOf(t)) {
      for (; i !== null;) {
        var l = al(i);
        if (l !== null) switch (l.tag) {
          case 3:
            if (l = l.stateNode, l.current.memoizedState.isDehydrated) {
              var s = Fn(l.pendingLanes);
              if (s !== 0) {
                var r = l;
                r.pendingLanes |= 2;
                for (r.entangledLanes |= 2; s;) {
                  var c = 1 << 31 - Se(s);
                  r.entanglements[1] |= c, s &= ~c;
                }
                Ha(l), (X & 6) === 0 && (ao = we() + 500, Ss(0, !1));
              }
            }
            break;
          case 31:
          case 13:
            r = ni(l, 2), r !== null && ce(r, l, 2), Do(), $d(l, 2);
        }
        if (l = sd(n), l === null && ou(t, e, n, po, a), l === i) break;
        i = l;
      }
      i !== null && n.stopPropagation();
    } else ou(t, e, n, null, a);
  }
}
function sd(t) {
  return t = pd(t), tf(t);
}
var po = null;
function tf(t) {
  if (po = null, t = Di(t), t !== null) {
    var e = hs(t);
    if (e === null) t = null;else {
      var a = e.tag;
      if (a === 13) {
        if (t = wh(e), t !== null) return t;
        t = null;
      } else if (a === 31) {
        if (t = Ch(e), t !== null) return t;
        t = null;
      } else if (a === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    }
  }
  return po = t, null;
}
function ty(t) {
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
      switch (E0()) {
        case _h:
          return 2;
        case Dh:
          return 8;
        case jr:
        case B0:
          return 32;
        case Nh:
          return 268435456;
        default:
          return 32;
      }
    default:
      return 32;
  }
}
var rd = !1,
  fn = null,
  mn = null,
  pn = null,
  ms = new Map(),
  ps = new Map(),
  en = [],
  KA = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
function yh(t, e) {
  switch (t) {
    case "focusin":
    case "focusout":
      fn = null;
      break;
    case "dragenter":
    case "dragleave":
      mn = null;
      break;
    case "mouseover":
    case "mouseout":
      pn = null;
      break;
    case "pointerover":
    case "pointerout":
      ms.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ps.delete(e.pointerId);
  }
}
function Tl(t, e, a, n, i, l) {
  if (t === null || t.nativeEvent !== l) return t = {
    blockedOn: e,
    domEventName: a,
    eventSystemFlags: n,
    nativeEvent: l,
    targetContainers: [i]
  }, e !== null && (e = al(e), e !== null && Pv(e)), t;
  return t.eventSystemFlags |= n, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t;
}
function QA(t, e, a, n, i) {
  switch (e) {
    case "focusin":
      return fn = Tl(fn, t, e, a, n, i), !0;
    case "dragenter":
      return mn = Tl(mn, t, e, a, n, i), !0;
    case "mouseover":
      return pn = Tl(pn, t, e, a, n, i), !0;
    case "pointerover":
      var l = i.pointerId;
      return ms.set(l, Tl(ms.get(l) || null, t, e, a, n, i)), !0;
    case "gotpointercapture":
      return l = i.pointerId, ps.set(l, Tl(ps.get(l) || null, t, e, a, n, i)), !0;
  }
  return !1;
}
function ey(t) {
  var e = Di(t.target);
  if (e !== null) {
    var a = hs(e);
    if (a !== null) {
      if (e = a.tag, e === 13) {
        if (e = wh(a), e !== null) {
          t.blockedOn = e, np(t.priority, function () {
            vh(a);
          });
          return;
        }
      } else if (e === 31) {
        if (e = Ch(a), e !== null) {
          t.blockedOn = e, np(t.priority, function () {
            vh(a);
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
function Fr(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var a = sd(t.nativeEvent);
    if (a === null) {
      a = t.nativeEvent;
      var n = new a.constructor(a.type, a);
      Cu = n, a.target.dispatchEvent(n), Cu = null;
    } else return e = al(a), e !== null && Pv(e), t.blockedOn = a, !1;
    e.shift();
  }
  return !0;
}
function bh(t, e, a) {
  Fr(t) && a.delete(e);
}
function YA() {
  rd = !1, fn !== null && Fr(fn) && (fn = null), mn !== null && Fr(mn) && (mn = null), pn !== null && Fr(pn) && (pn = null), ms.forEach(bh), ps.forEach(bh);
}
function xr(t, e) {
  t.blockedOn === e && (t.blockedOn = null, rd || (rd = !0, Gn(zn, YA)));
}
var wr = null;
function Ah(t) {
  wr !== t && (wr = t, Gn(zn, function () {
    wr === t && (wr = null);
    for (var e = 0; e < t.length; e += 3) {
      var a = t[e],
        n = t[e + 1],
        i = t[e + 2];
      if (typeof n !== "function") if (tf(n || a) === null) continue;else break;
      var l = al(a);
      l !== null && (t.splice(e, 3), e -= 3, Hu(l, {
        pending: !0,
        data: i,
        method: a.method,
        action: n
      }, n, i));
    }
  }));
}
function el(t) {
  function e(c) {
    return xr(c, t);
  }
  fn !== null && xr(fn, t), mn !== null && xr(mn, t), pn !== null && xr(pn, t), ms.forEach(e), ps.forEach(e);
  for (var a = 0; a < en.length; a++) {
    var n = en[a];
    n.blockedOn === t && (n.blockedOn = null);
  }
  for (; 0 < en.length && (a = en[0], a.blockedOn === null);) ey(a), a.blockedOn === null && en.shift();
  if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (n = 0; n < a.length; n += 3) {
    var i = a[n],
      l = a[n + 1],
      s = i[ue] || null;
    if (typeof l === "function") s || Ah(a);else if (s) {
      var r = null;
      if (l && l.hasAttribute("formAction")) {
        if (i = l, s = l[ue] || null) r = s.formAction;else if (tf(i) !== null) continue;
      } else r = s.action;
      typeof r === "function" ? a[n + 1] = r : (a.splice(n, 3), n -= 3), Ah(a);
    }
  }
}
function VA() {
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
function ef(t) {
  this._internalRoot = t;
}
af.prototype.render = ef.prototype.render = function (t) {
  var e = this._internalRoot;
  if (e === null) throw Error(B(409));
  var a = e.current,
    n = He();
  $v(a, n, t, e, null, null);
};
af.prototype.unmount = ef.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    $v(t.current, 2, null, t, null, null), Do(), e[ys] = null;
  }
};
function af(t) {
  this._internalRoot = t;
}
af.prototype.unstable_scheduleHydration = function (t) {
  if (t) {
    var e = Gh();
    t = {
      blockedOn: null,
      target: t,
      priority: e
    };
    for (var a = 0; a < en.length && e !== 0 && e < en[a].priority; a++);
    en.splice(a, 0, t), a === 0 && ey(t);
  }
};
var xh = ic;
if (xh !== "19.2.5") throw Error(B(527, xh, "19.2.5"));
J.findDOMNode = function (t) {
  var e = t._reactInternals;
  if (e === void 0) {
    if (typeof t.render === "function") throw Error(B(188));
    throw t = Object.keys(t).join(","), Error(B(268, t));
  }
  return t = y0(e), t = t !== null ? Sh(t) : null, t = t === null ? null : t.stateNode, t;
};
var ZA = {
  bundleType: 0,
  version: "19.2.5",
  rendererPackageName: "react-dom",
  currentDispatcherRef: F,
  reconcilerVersion: "19.2.5"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  if (Ei = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Ei.isDisabled && Ei.supportsFiber) try {
    gs = Ei.inject(ZA), Ce = Ei;
  } catch (t) {}
}
var Ei;
var nf = function (t, e) {
  if (!v0(t)) throw Error(B(299));
  var a = !1,
    n = "",
    i = j9,
    l = K9,
    s = Q9;
  return e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (l = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = HA(t, 1, !1, null, null, a, n, null, i, l, s, VA), t[ys] = e.current, jv(t), new ef(e);
};
ay();
var L = Fm();
var $e = ["先秦", "兩漢", "魏晉", "南北朝", "隋代", "唐代", "五代", "宋代", "金朝", "元代", "明代", "清代", "近代", "現代"];
function lf(t) {
  let e = $e.indexOf(t);
  return e === -1 ? $e.length : e;
}
function _s(t) {
  return t.replace(/[\u0000-\u001f\u007f'"`\\;<>]/g, "").replace(/--|\/\*|\*\//g, "");
}
function iy(t) {
  return _s(t).replace(/\s/g, "");
}
function La(t) {
  return t === "male" ? "男詩人" : t === "female" ? "女詩人" : "性別不詳";
}
var Oo = ["五言絕句", "七言絕句", "六言絕句", "五言律詩", "七言律詩", "五言排律", "七言排律", "四言古詩", "五言古詩", "六言古詩", "七言古詩", "雜言古詩", "樂府", "歌行", "楚辭", "現代詩"];
function sf(t) {
  let e = t.replace(/（.*）$/, ""),
    a = Oo.indexOf(e);
  return a === -1 ? Oo.length : a;
}
function je(t) {
  return t.replace(/\[([^\]|]+)\|[^\]]*\]/g, "$1");
}
function XA(t) {
  let e = 0;
  for (let a of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) e += 1;
  return e;
}
function ly(t, e) {
  let n = je(e).split(/[\n，。；！？、,.!?;：:]/).map(c => XA(c)).filter(c => c > 0);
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
function xn(t, e, a, n) {
  let i = t ?? Number.MAX_SAFE_INTEGER,
    l = a ?? Number.MAX_SAFE_INTEGER;
  if (i !== l) return i - l;
  return e.localeCompare(n, "zh-Hant");
}
var JA = {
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
function ny(t) {
  let e = "";
  for (let a of je(t).normalize("NFKC").toLowerCase()) e += JA[a] ?? a;
  return e.replace(/[\s・、。．.,!！?？:：;；「」『』（）()[\]〈〉《》\-_=~〜'"“”‘’/\\|]/g, "");
}
function sy(t, e) {
  let a = ny(t),
    n = ny(e);
  if (!n) return !0;
  if (a.includes(n)) return !0;
  let i = 0;
  for (let l of a) {
    if (l === n[i]) i += 1;
    if (i >= n.length) return !0;
  }
  return !1;
}
function $A(t) {
  let e = t.codePointAt(0);
  if (e === void 0 || e < 13312 || e > 40959) return null;
  let a = "566332633344555566666677788899999;;;<@C4886678=A555555556666666667777777788888888888888999999999999:;:::::::::;;;;;<<<<<<<<=======>>>>>>>>>>>>>>>????????@@@@AABBCCCDDDEEGJ68:;B556777779D8;;<=F449<?46678888899:::;<<=>;6555667788888899999:::::;;;;;;<<<<<==>>>>>>>>>>>>?@@@AABCD5666778889:::;<>AAAAB;<=48;E77;===>J7<466=82378666777889:::<=>>?AH4:;;?446789<>>55566677777777777777888888888999999999999999::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>>??????????@@@@@@@@@@AAAABBBBBBBCCCDDEEEFGGIJ556889:>D5777777777788888999999999::::::::;;;;;;;<<<<<<<<<<<=======>>>>>>>?????????@@@@@@@AAAABBBCCDHI<?99958<>>B56667788888899;;;<=@5666666777777788888888888888888899999999999:::::::::::::::::::7::::;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<================>>>>>>>>>>>>>>??????@@@@@AABBCCCCDDDEFJJ67789::<=?@I45566777789999::::;;;;;;;<<=====>>>>???BEJ578:<:<>?678899:;;;;<<==566788899999:;;<<>>>??C4755556666666677777777788888888888999::::::::::::::::;;;;;;;;;;;;;;;<<<<<<<<<<=========>>>>>>>>>>>>????????????@@@@@@@AAAAABBBCCCCDEEFL64::<?58;556667777778887999999::;;;;;;<<<<<<<<=====>>>>??@@@AADDFF<<>@66677888888889999999:::::;;;;;<<<<=>>>>???@@@@CD68>?@79=46666778888999999::;;;<<<===>??E8@67888;<<>?@56778899999999::;;;;;;<<<<<=>>>??@@ACD4667667887787777778998888888898999999::99:99999:::99;:;:;::;::::9;::;;;<;;;;;;<;;<;;<;<<;;;<<;;;<<<<<<<<<==<=<=<<<===>==>===>>>>=>>>>?>??>?>>>>???@???????@??@A@BBABBBABBDDCCCDDDFFK578889:::;<=>??A7889955566677777777788888898888888899999999999::999::;:::::;;;;;;;;;;;;;;<;<<<==<<<<<<<<<<<====================>>>>>>>>>>>>>>??>>>>>>???????????????@A@@@@@@AAAAAABBBBBBBBBBBBCCDDDEEEEGGGII8::;<77889999:::;;;;;<<<<<<<<<<<<=====>>>>???@@@@BBDE7:=6589:;<?AG99::<>?68:9:9:;;;<??667777778889999999999::::::::::;;;;;;<<<<<<<<<<<<============>>>>??????@@@@@@@@@AAABBBBBBCCDFFGI6@A8::;;<<=>???@A67777788888888889999999::::::::::::::::;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<=========================>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????@??@@@@@@@@@@@@@?@@@@@@@@@AAAAAAAAAAAAABBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEDFFGGGG778888999999:::::;;;;<<<<<:<======>>>??@@AAAACDFGI677999<<>B68888999:;;<<<<<<=====>>>>??@@@ADDG78::;<<<=>@@@AB96888889:;;;;;;;<<<<=====>>>>>>@@@@@BBCJ:8;?@455656767777777777788888888888999999999;9999::::::::::::::::;;;;;;;;<;;;;;;;;<;<;;;;;;;<<<<<<<<<<<<<<<<<<<<<<=======================>>>>>>>>>>>>>>??????????????@????@@@@@@@@@@@A@@@@@@AAAAAAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFEFFGGGHHJ667778888899999999::::::;;;;;;;;;<<<<<<<<<<<<=================>>>>>>>>>>>>????????@@@@@@@@@@@AAAAAABBCCDCDDDEFGGJ88;>9:;=89<88:::>ABE4:6778888899999::::;;;;;;;;<<<>====>>>?????@@@AAABBCEF877778888888888999999::::::::;;;;;;;;<<<<<<=======>>>>>>??????@@@AAABCCDDDDH6666777789888889:999999::::::::::;;;;;;;;<<<<<<=<<<<<==========>>>>??????????@@@@AA@@ABAAABCCCCDG99::;;<>>>??BJ78899:::::;;;;;;<<<<=======>>>>>>???@@@@AAAAAAABBCCFHI:=>?A<?@777999::;;<<====>???@ABBCDG=778888999999:::::::::::::;;;;;;;;;<<<<<<<<<<<<<<<========>>>>>>>>>>>>????????????@@@@@@@AABBBBBBCCCDEEEFGHHL79:;;=>>?@CEI899::;;<==>>??@BD899:::;;<==>@@ACEFM77888889999999999::::::::;;;;;;;;<<<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>>???????????@@@@@@@@@AAAAAAAAABBBBBBBDDDDEEFGGIN89;>AAADH:::;<=>678899999::::::::::;;;;;;;<<<<<<<=================>>>>>>>>>???????@@@@@@@A@AAAAAAAABBBBBBBCDDDEEEEFFHJ79999:::;;;<<<<========>>>>>??@@@@@ABBCDEM7788888899999999::::;;;;;;;;;;;;;;;;;<<<<<<<<<============>>>>>>>>>>>>???????????@@@@@@@AAABBBBBBBDDEEEEFFN789999:::;;;;;;;<<<<<====>>???@@@@@@AAAAAAABBCCDF68899::::;<<====@ABC9:::::::;;;;;;;;;<<<<<<<<<<<<<<============>>>>>>>>>>>>>????????????????????????????@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCBBBBBBBBBBBCCCCCCCCBCDEEEEEEEEFFFFGGGGHJKN9::;;;;<<<<<<======>>>>>>???????@@AAAAAAABBBBBBBCCCDDEFGGII89999::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<========>>>>>>>>>>>>??????????????????@@@@@@@AAAAAAAAAABBBBBBCCCCCCCDDDDDEEFFFFGHHHHIIK9;:;<<=>??@C9:;;;;;;<>>@G589999:::;<<===>>@@ABCEH:::;;;;<<<=>>>>>?@@ABBF::;;;;;;;<<<<====>>>>>@@BBBDE9<<<99:9;==>>>>>??AAABE7::;;<==>>>>>??@@@AAAABDF=66778:88888888888899999999:::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<===============>>>>>@>>>>>>>>>??????????@@@@@@@@@AAAABBBBCCCDDEEEEF;B9=:;>?@::;?>@E8999::;;;;<<<<<==>>>>>>>>???@@@AAAAAAABBBD9;@@BBF3666777778888888888889999999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<<<<<<<<<<<===>==========>>>>>>>>>>>>>>>>>>???????????????@???????????????@@@@@@@@@@@@@@@B@@@@@A@?@AAAAAAAAAAAABBBBBBBBBBBBCCDCCCCCDDDDDDDDDDDDDEEEEEFFFGGHHJIJKKKLLQ89::::;;<<=====?@ABBC7999:::;;;;;;;;;<<<<<<<<<=========>>>>>>>>>>>>??????????>?@@@@@@@@AAAAAAAAAAAAAAAABBBBBCCCCCCCCDDDDDDEEEFFFFFGGGIL9:;=>?:<@@D88999:::;;;;;;<<<<<<<====>>>>>>>>>>>>>>>>???????????@@@@@@AAAAAAAAAABBBBBBCCDDDDEFGGHHIK9:;<<::;;;<<<<==>>??@@@@AAABBCCCCCEJO;===>?????@@@@AABCCDDCI999::;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<=========>>>>>>>>>>>>????????????????@@@@@AAAAABBBBBBBBCCCCCCCDDDDDDDEEEEEEFFFG;8?AABG9:<<>?ABF8;<=>>>?@@@@@AAAEI:;;;=???@@BCCEFII;;;;<<>??@ABBCCCC;;<<<<<<<===>>>?????????@@@@@@AABCDFG=??@@:=>>E:::;;;;<<<<<<<<======>>>>>>>>??????@@@@AAAABBBBBBCDDDDEFFFGHI99::;;;;;;;;<<<<<<<<<<<<<<<======>>>>>>>>?>???????????????@@@@@@@@@@AAAAAAABBBBBCCCCCDDEEFGGHIL<<<<<====?@AACDG999:;;;;;;;;;<<<<=====>>>>????@@@@@AAAAAABBBBBBBCCCCDEEEFFHJKO:;9?D=>?DD77888899:::::::;;;<<<<<=>>>>????@@@@ABBCH5677788899=99999:::::>>;;;;;;<<<===A=>>>>>????@AGG99::;;;;;<<<=<<======>>????@@@@@@@@@AAAABCCCCCEEFFHHL;:;<<<<===>>>>>>>????????@@@@AAAAAABBBBBBBBBBBCCCCCCCCCCCCDDDDDDDDDEEEEEEEEEEFFFFFFFFGGGGGGHHHIM<<<===>?BDDDL;==>C;;<<<<===>>>>>>>????@@@@@@@@@AAAAAAACDEEEF>?A55677:7788899999:::::::;;;;;;;<<<======>>>>???@@?@AAACDE:;;<<<====>??@@@AABCDDDFIP;<<=>>>>>>>>???@@@@AAAAAAABBBBBBCCCCCDDFFFGGHIKTdF;;<?D===>>>@@ADEEFH<<<======>>>>>>?@@@@@@@@AAAAAAABBBBBBBCCCCCCDDDEEEEEEFFGGHIIJJK=>>>>@ABBBCCEFG=?ACCDEG<<<=>@@BCCF<<===>>>>>>>>>????@@@@@@@@AAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDEEEEEEFFFHHI;<====>>>>>>??@@@@@AAAAAABBBBBBBCCCDDEGHAB;<<<=====>>>>>>>>>>???????@@@@@@@AAAAABBBBBBBBCCCCCDDDEEEEEFFFFGGGGHJJKLE??BC>AAAK<==>>>>>>>>???????@@@@@@@@AAAAABBBBBBBBBCCCCCCCDDDDDDDEEEEEEEEFFFFFGGGHHHIJKLMR@AD;<>>?????@@@@@@AAAAAABBCCCCDEFGHI<=>CFI<<>>>>>>??@@AAAABBBBBBBCCCCDDDDEEFHHHHIIJMDE>>?@FI>??@@BBBBCCDFFFGHHR<=>>>????????@@@@@@@@@@@AAAAABBBBBBBBBBCCCCCCCCCCCCCCCCCCDDDDDDDDDDEEEEEEEEEFFFFFFFFFFFGGGGGGGHHHHHHIIIJKK\\?@@DDEEB=>>>>>>?????????????@@@@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBBCCCCCCCCCDDDDDDDDDDDEEEEEEFFFFFFFGGGGGGGGGHHHHHIIJKORS?AACDEH?BEGI>???@@@BCEFHH>>>??@@@@ABBBCCCCCEEEFFGHFI?DD@BCDEGH?@@DDDEEEFGI=>?A@AABBBBCCDDDEEEGHIIIJBCFH@HHBBBCE@ABCEFGGBBCDDEKNAABCCDDDEEFFGGHHHIIJJKLMMSF99CDEEEIK?56388<=<:000000000000000000000000000000000000000000000000000000000000000012222223333334344444555555555566666777881233344445789:1234455891112223333334455556666789:111223333444445666666666778888889999:;;;<===1234678233334444445666878892344666677788999999:<<==@E22333344444444444444444444555555555555555555555555556666666666665666666666666666666666666666666666666666666666666667777777777777776777777777777777877777777777777777777767677778888888888888888888888888888888888888888888888888888888888888888888889999999999989999999999999999999999999999999999999999899999999999::::::::::::::::::::::::::::::::::;::::::::::::::::::::::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;:;;;;;;;;;;;;;;:;;<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<;<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<;<<<========<================<==<===>===>=>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>??>?????????>????>?????????@@@@@@@@@??@@@@AAAA@AAAAAAA@ABBBABACCBDEEEEFEGH234445666666777777788878999::;;;<<=>@D234689244445666678889:9:;==@B24444445555657899::;24455667899:::::::;>?2555566666777777788888999:::::::::::;;;<<<<<=>????@@A2333455566667888;<<>>2455555689<2223344445555566666666666666787777777777777777888888888888888888888999899999999999::::::::::::::::::::::;<;;;;:;;;<;<<;=========>>>>>????????????@@@@ACEEGG2344556566666677777777778788888888888999999899999::::::;;;;;;;;;<<<<<=====>===>>>>>???>?@AAACD234444444455555678889:;;<;;?245;;2555566667778999::;;;=>>>?@ACD244789;;;233344445565466488888899;<E244555577888;233455566777788988999;:==24444555666677778888999999::::;;;;<<<<<;=<>>>=>??@CN2444555667888;;<>?2344444555678888899999::=@B3555555555555555555555555555666666666666666666666666677777777777777777777777777777777677777777777777777777777777777777777788888888888888888889898888888888888888888888888888888878888888888799999999999999999999999999999999999999999999999899999999999999999::::::::::9:::::::::::::::::::::::::::::::::9::::::::::::::::::::::::::::;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<;;<<<<<<<<================<==<===<<======<<====================<=====>>=>>>>>>>><>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>=?????@????@????????????????????>???????>????????????@@?@?@@@@?@@@@@@@@@@@@???@@@@@@AAAAAA@@A@AAAAAAAAAAAAABBBBBBBBBABBBBBBBCCCCCCCCCACCDDDDDDDDDDEDDDDEEEEEFEFEFFFFHFGGHGHIIL355555666666677777777777777777788888888899::::::;;;;;<<<<<=====>>>>?@@FJ3445555556666666666666666666777677777777777777777777777777777777778888888888888888888888888888888888888888889999999999999999999999999999999999999999999:::9:::::::::::9::::::::99::::::::::::;;;;;;;;;;;;;9;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<;<<<<<<<=<<<<<<<<<<<===========<==========<<=====<======<====>=>>>>>>>=>>>>?>>>>>>>>>>>>>=>>>>>>>>>>>>>>??>????????????>>??????>??=>??@@@@@@@@@@@@@@@@@@AAAAA@AAAAABACCCBCCCCCDDDDFGHI34567777899:;;<<<=>=?>@345678993789::>BCCE355566688:;;<>>>>?334444455555556666666677777788878889888999999899::::;;;;;<<<<<<===>>?>?@@BFG3555666666666666666666777777777777777777777777777777777778888888888888888888888788888877888888878897899999999999999999999:9999999999999999999999999999::::9:::::::::9::::9::::::::::::::9;:::9::::;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;;9;;;;;;;;;<;;;;;;;;;;;;;;:;;;;<<<<<;<<<<<<<<<<<<<<<;<;<=<<<<<;<<<<<<<<<<<<<<<<;<<<<<<<<======<========<==<==<=========;=====>>>>>>>>>>=>>>>>>>>>>>=>>>=>>>>???>?>???????????=??????????@@@@@@@@?@@@@@?@@@@AAAAA@@AAAAAAAAA@@AAABCABBCCCDDDDDDDEEDFFFFHG333345666677777888888888999:::;;;<;<=>=>@@AACDDF355556666677777777788888888888888899999:99999::::::::::::::::;:;;;;;;;;;;;<<<<<<<<<<<<=========>>>>>>>>>>???????@AACCCDE35666777899::::;;;<<<>?344555566688999<==>34467678777899<<=<=?AA344556777777888888899999::::::::::;;;;<<<<>>????ABBCEH34634555556666666666667777777667777777777777777888788888888888888888888888888888888888889999999999999999999999999999999999:::9::::::::::::9:::::::::::::;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<=============<===<===<===>>?>>>>>>>>>>>=>>>>>>>>>?>>????????????>???????@@@@@@@@@?@?@@@@@AAAAA@AAABABCCCCDDDDECDFDEFFFFFGFGHG3236676;;?355566799:<>3334789:998:<344455556667777777788888888888899999999999::::::::::;;;;;;;;;;;<;<<<<<<<<<<<=======>>>>=>>>=>>???????>??@@@?@AAAB@CD3566688=3459<3555566677777777777777888888988889999999:::::::::9;;;;;;;;;;;;<<;<<<<<=<===<===>><>=>>=>>>>??>????????@@@@@@BCCDDDEFI368777998:34456777899:>345666<=3444556666777778888888889:999::::;;;;;;<<<<<=====>>>@?>@@AAFG3356889;<==@@BBCI377799::;;;;<=>>?F366677777888888888999999999::::::9:;;;;<;;;;;;<;;;<<<<<<<=====>?>>?>????@@AACDDE435456556777677766667766678878786787778777777777778777777787878877777888888988898888898888988988999889888888889888889998998889:999999999:999::9999::99::99:99999:9:9:9:999:9:999:::::9999999;::::::;::;;:::::;:::::::;:::::::;;:;;;::;:;;;:::;;<<;;<;;<;;;;;;;<;;<;;;;<;;<;<;;<<;;;<;;;;;;;;;<<<<;<;;;<<<;;;;<<<=<<<=<=<<<<<<<==<<<=<=<<<<=<=<<<<<<<=<===<<<=<<<<<;<<>===>=====<>====>=<>===>=>>==<=>===><===>=>>=>>?>?>>??>>=>>>?=??<=>?>??>?>>>>>?>??>>?>??>>????>?>?@?@??>?@????@@?@??>@??@????@???@????????@?@A@@@@@@@?@@@@?A@@@A@A?A@@@?@A@@@BBAB@AA@A@BAAABAAAAAABBBABCBACBBBCCDDDCEDEFGGFGGIIL45556666777788889:;;;;<<=======>>>>>>???@@ABAF44457778888999::::;<<43345555555566666666666666666666667777677777777777778777777777777777777777777777777777777778888888888888888887888888888888888888888898878888888889887888888888899999999::99999999999:99999999:9999999:99999999:::999999999999::9:::::::;::::9::99:::::::::::::::::::::::9:::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;<;;;;;;;;;;;;;;<;;;;;;;;;;;;<<;;;;;;;;;;;;<;<<<<<=<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<:<<=<<<=<<<<<=<<<;;<<<<<<<<<<<<<<<===========<=<<=======<========<=====>=<==<===>======>=<=>============>>>>>><=>>>>>=>=>>>>><>>>>>>??>>>>>??>>>>>>>>>>>>>?>?>>?>??>?@????????????>>??????????????>????????>?>????=?????@@>@@@@@@@>@@@A@@@@?@??@@??@A@@?@@@AAAAAABABAABAA@AAAAA@ABBBBBBBBBBACABABBBCCCCCCCCCCCCDDDDDDDCEEEFFFEFGFGFFGGGGHHI469<@446677777889999999:::::::;;;;;;;;;;;;;;;<;<<<<<<<<<<<<<======>>>@?>?????@@@@AAAACDD478::<;;;<<=@BEH47::;;<<=>>?A45888899;;<<=<>?@AABI48889999::::::;;;:;;;;;<<==<=>>@@ABCCBC449;<4556666666677777777788888888888878888888888888888888858999999999999999999999999999999999999:::::::::::::::::::::::;;;;;;;;;:;;;;;;;;<<<<<<<<<<<<<<<=<<<<<<<<<<<==========<<==========>=>>>>>>>>>>>>>????????>??????@@@@?@@@@@??>>@@@@@@@@A?AAAA@AAABBABBCBCBCCDDDDDDEGGGHGI45667789:;::;;<<<<<=>>@E4688889999::::;:;;;;<<<<<=>@@@AD44555555566666666666666666667777777777777777777777777777777777777788888888888888888888888788888888888888888888888888888888888888888888999999999999999:99999999999899999999999999999989999:999999999999999999:99998999999999999999999999999:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::9::9:::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;:;;;;:;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<:<<=<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<;<<<<<<<<<<<<<<<<<<<=<======================<=<============;<===<===========<======<=<====<=======================>>>>>>><>>>==>>>>>>>>>>>>>>>>>>>>>>>>>=>=>>>>>>>>=>>>>>>>=>>>>>=>=>=>>>>>>>>>>>>>>>>>??>???>???????>??????????????????>>?>>???>????????????????????????>>??@?????????@@@@@@@@>@@@@@@@@@?@@@@@@@@@@@@@@@@@@?@@A@@@@@@??@@?@@@@@@@@@@@@@@@@@@@@@@@@AAAAA@AAA@AAAAAA@AAAAAAA@AA@A?A@AA@AAA@AA@@AABABBBBBBBABBBBBBBBBBBBBBBBBABBBBCCCBCCCBCBCCBCBBACCCCCBCACCCCDDDCDBDDDDCDDCDFDDEEEDEDEEDEEEFFFFEFEEFGGGGHHGIHIIIIJILL46687888999;::::::;;:;;;;<<<<<<<====<====>>>>>???????@@A@@@AAABACF4567888898::<<>===>??@B456788888999999:::9;;;;;;;;<<<<<<<<=>>=>>?????@@@@@AAABCCE4899:;;:;<<<====>>??@@BG44567789>46999:A4778899:::::::::;;;;<<<<<<<<======<>??>?@@@@@AAAACFJ45568456667788899999:::::::;;<<<<<==>43555555665555755565556666666666667666666676666667777777877777677776777777778777777777877777777877797777787777777777777888898888888888888888888888888988888878888888889788888888788888888888:8789998888888899999999999999:99999999:99999:999999999999999999:79999999999999999:9998:999999999999999::::::::::::::::::::::::::::::::::::::::::::::::::::::::99::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;<:<;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<;<<=<<<<;<<<<<<;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<=============<===<=<===========<=====<===========<==<=========<==>======?========<==>==========>=>>>>>>>>=>>>>>>>>>?>>>>>>>>>>>>>>>?>?=>>>>>>>>>>>>=>>=>>?>=>>>>=>>>>>>>>>=>>>>>?>?>?>=>>>>>>>>>>>???>???????@???@???>??????>?????????>>???????????A??@?????>???????????=????>???@@@@@@@@@@@A@?@@@@@@@?@@@@@@@?@@?@@@@@>@?@?@@@A??@?@@@AA@@AAA@AAAAAAAAAAAA@AAAA@AAAAACAAAB@ABABBBABABB@BBABBBBBBABBBBBBCCCCCCCCCACCABCCCBCCCDCCCCCDDDCDDDDDDDDDDDDDDDEEEDEEEEEEEJEEFFGFEFFFGGGGHHHHGIIJKJKKOP44566666677777777777778888888888888888888888888888889999999999999899999999999999999999999::::::::::8::::::::::::::::::::::::::::::::;;;;;;::;;;;:;;;;;;;;;;;;;;;;;;;;;;:;;;;;;<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<===============<<===>====<>=====<===============<=======>=>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>???????>??>??????>?????????@@@@@@?A@?@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAA@AA@AA@AAAAAAAAAA@AABBBBBBBBBBCBBCCBCCCDBCCDDCDDDCDBDEEEFEFEFFGHHIILNQ4488999:<>?A468:=49;>489:=>?A4899<<<=====>>???C4<446667777788888888999999999:::::;;;;;<;<<<<<<<<<<=<====>>>>>>????@@@@ABCCCCCDDEIK43555666667667777777877777777898888888888888888888899999999999999999999::::::::::::9::::;;<;;;;<<;;;:;<;;;;;;;;;;;;;;;<<<<<;<<<<<<=<<<<<<<<=<<====<=<==>>==<===?>>?=>>?=>>???>>??????>?@?@?@@@@@@@AAAAAA@BBACCCDDDDFFFFG59:;;5545566667777777777888888888888888888888899999999:9:999989999999999999999:::::::::::::::::::::::::::::::::;;;;<;:;;;:;;;;;;;;;;;;:;;;;;;;;;<<<<<<<<<<=<<<<<:<<=<<<<<<<<<<<<<<<;<<<<<<==========================<==<====>>>>>=>>>?>>?>><=>>=>=>>>>?????@???>????>>???>?@A@@>@@?A@@@A?@@@@?@@@@ABAAAAA@AAAA@AAABCBBDBBCBBBAACCCCCCCCBDBDDDDDEEFEFEFGH58::;=@CFH5777888898898999::;;;;;<<<<<=====>>>???@?@@@@AAACD589;;==59:;;<<<>5567799<555555677778788888888899999999999999:::::::::::::;;;;;;;;;<<<<<<;<<<<======>>>??@@@AABCCDDF58:<<>>577777888888888899999999999999:::::;::::9:::::::::::::::;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<==================<========>>>>>>>>===>>=>>>>>?????>???>?>?>?>??@@@@@@@@@@@@@@@@?@@@@AA@AAAAAA?AAAABBBBBBBBBABBBBBBCCCCCBDDEEEEEFFEGGHHJLN58999<<566777789999;:::9;;;;<<<<<===?????@@@A?AABBBCDDEF58::;<<=>>>>?@ABD5778999999:::::::::;;;;;;;<<<<===>>>>?@@@AAABBD57888888999999999999999999999999:::::::::::::::::::::::;;:9::::;;;;;;;;;;;;;;;;;;:<;<<<<<<<<<<<<<<<<============================>>=>>>>>>=>=>>>>>>>>>>=>>>?????>??????@@@@@?@@@?@@@@@@A@AAAAAAAAAA@?AAAAAAABBBBBBBBBBCCCBBCCCCCDCDEEDEFHHHIHJ59:<<=I5788999:;;<<=AABD577788888888888999999999999998999999999999:::::::::;::::::9::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<;<<<<<<<<<<<<<;<<<<<<<<<<========;============================>>>>>=>=>>>>>>>>>>>=>>>>>>>>>??????>>????>?>??>???????>??@???@@@?@@@@@@?@@@@@@@@@@AAA@AAAAAAA@AAAAAAAAAAABAABBBBABBBBBBBBBCCCBCBCBCBBCCCDCDDDCDDEEEEEEEEFFFHH5566877677888898888989999999:9:9999:::9;9::;;:;::::;::;;;;;;;;;<<<<<<===<<=<<<=====<=>==========>>?>>>>>>>??A@@?@@A@BABBBEEFGG499;;=57777788888889999999999999::::::::::::::::::::99:::;;;;;;;;;;;;;;<<<<<<<;<<<<<<<<=======================>>>>>>>>>>>>>>?>???????????>??@@@@@A>@@@@@@@@@@AAAAAAAAAAABBBBCBCCCCCBCDDDFFHH5677888899999999::9::::::::;;;;;;;<<<<;<<<==========>=>>>>???????@@@@@@@@@A@AAAABBBDEEF5778899999999:::::::;;;<<<<<<===;>>>>>@AAABDDF68899999999::::9::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<=======<======<======<=>===========>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????>???????=????????@??????????@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@A@@AA@A@AAABAAAAAAAAAAA@AAAAAAA@AAAAAAABBBBBBBBBBBBBBABBBCCBBBBBBCCCBCCCCACCCCCCCDDCCDCDDDDDDDEEEEEDEFFFFFFFGFFFGGGGGFGHHIHIIJJNP6888999999999999:::::::::::::::;;:;;;;;;;;;<<<<<;<<<<<<<<<<========>>>>>>>>>>=>?????????????@@@@@?@@@@@@AAAAAAA@BBBBBBCCCCCDDDFDJFFIJ667788889999999999::::::::::::::::9:::::::::::::;;<<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=====<<==<============<=======<=====>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>????????????>???????????????????????>@????????????@@@??@?@@@?@@@@@@?@@@@@@@@@@@@@@@A@@A@AAAAAAAAAA@A@AAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBCBBABBBBCCCCCCCCBCCCCCCBCCDDDCDDDDDCEEEEEDEEEEEEFFGGGGHIIIIKKM35666666666667777777777777777777888888888888888888999999999999999:::::::::;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<;<<<<<<<<<<<============>>>>>>>????@@@@@C689::::;<<<>>@AAABBBCCDEFFG6548788989::::::::;<<<========>>>>>>????@@@?AAABABBCCCFHH687999:9:::;:9::;;;;:;<<<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<<<<<==>>>>>>>?????????@@@@AA@AABBBBBACCDD646:9:9;9:<699999689:::::;;;;;:<==>>>??@@@AABBCEFF67899:::::::::::;;;;;;;;;;;<<<<<<<====>>>>>>><>>>????????@?@AA@AAABBBCDDDDFF64::8=<=>>656666877777777777777777888888888888888888888888888888888999999999999989999<99999999999999999999999;:::::::::::::::::<::::::::::9::::::::::<;;;;;;;;;;;::;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<><<<<<<<<<<======<===============<==<===========>>>>=>>=>>>>>>>>@>????>??@??>????????A@@@@@@@@@@@@@@@?@?A@AA?AAAAAAAAAA@@AACABBBBBABCCDBCDDDDEFEIIG688<>AA67::<<<?@69<<<<<>@6899::;<<=>>@@A=6888:;<>>>??@BC6<=>689999:::::::::::::;;;;;;;;;;<<<<=======<==>>>>???????@?@?@AAAABBBCCCCBDCCDEFGH678A6:;<CH6455556665666666777766666676966678777677877878776778888778787787778:78787777777777787778888998898888989987878998888888888988888889888888889998889888898888<898:999899:9:999:99999999999999:999::9:9<9979:9999:999:99999999:9:9:99999999:999:9:::99999999:::;::::::::;::9::::::::::;:::;::;9:::::;:99::::::::;::;:::;:=:::::::::::;;=:;<;<;;:;;<;;;<;;;;;<;;;;;;;;;;;<;;;;;;;;;:;;<;;;;;<;<<;<;;;;;;;;;;;;;;<;;;;;;;;<;<;;<;;;;;;;;;;;;;;;;;;;=<<;<<<=<=<<=<<<;<<;<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<=<<<=<<<<<===<<<<<<<<=<<<<<<<<<<<<<=<<<<<<;=<<<<<<<?<<<<<<===>>===>==>=>===<===>====<======>=========>=<>===<===<;==>=>==>=========<==>@=============?>=>><>>>>>>>??>>=>>=>>?>>><>>>>>>>>>?>>>>>>>>>>=>>>>?>>>?>>>>>>?=>=>=>>?>>>>>?>>>?????@?????@@????>??????>@??????????@??????????@?>??????@@?@?@@@@@@?@@A@@@@@@@>@@@@@@@@@>@?@@A@@@@@?@@@@A@@@@@@@@BBAA@AAAAAABAA@AAAAAAAAA@AAABABBBAAAAEBBABBBBBBBBBABBBCBBBBBBABCBBABBBBCBBCCCCCCCCCCCCCDCCCCCDCCCCCCCCCEDDDDDDDDCDDCCDDDCDDDDEDDDDFEDEEDEFFEFFFFFFHHGJGHGHHJMK6889::::;;;;;;<=<==>=?@@@@AABJ6788888899999999999999999:::::::::::::::::::::::::::::::::::::::;:;;;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================<<<====>>>>>>>>>>>=>>>>>>>>>>>>>>>>>?>>>=>>>>>>>>>>>>=>>>>>?=???????>?????????????????>???>????????????>?????????>@@@?@@@@?@@@@@@@@@@?@@@@@@?@@@@@@@@@@@@AAA@A@AAAA@A@AAAAAAAAAAAAAAAA@AAAAAAAAAA@ABCBBBBBBBAABBBBBBABBBBBBBBBBCBBBBBCCCCCCBBCCCABCBCBBCCCCCCACDDDCDDCDDDDDEECEEEEDEFFFFEFEFFGGGGGGFHHHGHHIJKKK699::;<<<<DH699::;;;;<<<==????@@@@H66888888889:9:899999:99:999:99:9:9:99;::;;:::::::::::::::::;:;:::;::::::;;;::;;<;;;;;;;;;;;;;;<<;;<;<;;=<<<<=<<<<=<<<=<====<==<<<<<>====>=======>>>===>=>=>===<===>>?>>>>>>>>>>?>>>>>>>=>?>>??>?????@>@>??@@?@@????@@@@AAAA@@@A@@A?AAAAAAAAAA@A@A@AABBBABBBCBBBBCCCCCDDCDDDDEEEFFFGFFHHGHGI6669:<<=BCCGI79::;;;;;;<;<<<<==>>>>>????@@@@@AAAAABBBBCCCBCDDDEEFFI467888999:;<<=>??799;;;;:<<=<<=========>>>>?????@AABBCDDCEFEFGI779999999::::::::::::::::::;;;;;;;;;;;;;;;;;;;;:;;;;<<<<<<<<<<==<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<==========================================>>>>>>>>>==>>>>>>>>>>=>>>>>>>>>>>>>>??????????????????????????????=??????????????@@@@@@@?@@@@@?@@@@@@@@@@@@@@@@@@@@?@@@@@AAAAA@@AAA@@AAAA@AAAAAAAAAAAAAABBBBABABBBBBBABBBBBBAABBBBCBCBACBCECBCCCCCDCCCCCCCCCCCCCCCDDDDDCDDDCDDDCDDDDDDDDEDEEEEEEEEDFFFEEFFFFGGFGGGGGGGHHHGHHIIHJIKJKM244444555555555555666666666666666777777777777777777888888888888888888888889999999999999::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;<<<<<<<<<=====>>>>>>???C7:;;;=>?AAABBFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>?@@@AA@AABBCC7:::;;<<<<<<=======>>>??@@@?AAABABCHK7999::::;;;;;;;;;;<<<=<<<;<<<<<<<<<<<=============>>>>>>>>>>?????????????????????@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDCDEEEEEFFFFGGHH4666778888888888888999999999999:::::::::::;;;;<<<<<<<<<<<==>>>>?@@@@AAE7;;;===>@?@A769999:::;;;;;;;;<<<<<<<<<<<=========>>>>>>??????????@@@ABBCCCDEEGJ79::::;;;;;;:;;;;;<<<<<<<<<<<=<<<<<<<<<<<<<<======================<======>>>>>>>>>>>>>>>>>>>??????????????????????????????=??@@@@@@@?@@??@@@@@@@?@@@AA@AAAAAAAAAABABBBBBBBBBBBBBBBABBCBCCCCCCCCCCCCCCCCCCCCCCBDCDDDDBDCEEEEEEFEFFFFFFGGFGGHHHGIIIHIJJLKJ7:;;;<===>>???????@@BBBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@AAAAAAAAABBBBBABCCCCCCCCCDDDDDEEDEEFFFGGJ4567778888899999999999::::::::;;;<<<<<<<<======>>>?@@7<<===>>>?@@@@@@ABCDE7:=?C74456555576676667677677778878777777887777878888898888988988988899::99999:99:::::::9::9:::::;::::::::;;::::;;:;;::::;;;;;;<;;;<;;<;;<<;;=;=<===<=<<=<<<=<<=<<<<===<<==<=>==>===>==>>=?>?>>>>>>?=????????@@@@@?@A@@?AAABBBCEFF7455:555555556666776676667;67777777777677778888898888888888=89889=88899899999:99999:999:::::;:::8::::?::;@;;<;;:;;;;;;;;=;;<<<<<<<<<=<<==<===========>?B>>>>?>>>>>??????@@AAAAABCBCCDDEE799:::::::;;;;;;;;;;;;<<<<<<<<===========>>>>>>>>>>>>>>?????????????@@?@@@@@@@@A@@@@@AAAAAAABBBABBBBCCCCCDDDDDDDEEEGHHHHJHJJJ78;<<D79;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<;<<<<<<<<<<<<<<<<<<<<<<<<<<>=================================================================<=====>>>>>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????>?????????>>??????????????????????>?????>????>????????@@@@@@@@@@@@@@@@@@@@@@@@@@@??@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@?@@@@?@@@@@@@@@@@@A@AA@AAAAAAAAAAAAAAAAAAAAAAA@AAAAA@AAAAAAAAAAA@AAAA@AAAAAA@AAAAAAABBBBBBBBBBBBBBBBBABBABBBABBBBBBBBABBBB@BBBBBBBBBAABBBABCCCCCBCCBCBCBCBCCCCCCCCCCCCCCCCCBCCCCCCCCCCCCCCCCCCDEBDDDDDDDEDDDDDDCCCDDDCDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEDEDECEEEEEEEDECEEDDEEEEFFFFFFFEEFFFFFFFFEFGFGGGGFGEGGGGGGGGGFHHHHHIHIIIIIJIIJJJJKKKKLLLLML5667777788888888888999999999999999999999999:::::::::::::::::::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<============================>=>>>>>>>>>>>>>>>>>>????????????????@@@@@@@@@@@AAAAAAAAAAABBBBBBCDDFF87:;<?CE4899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??>>?>????@@@@@@@@@@@A@@AAAAAAAAAA@AABBBBBBBBBCCCCCCDDDEEEDEF345666667777777788999999999::::;;;;;;;;;;<<<<<====>@83555555566666666666667676677777778877778777878989889888889999:9999:9999:99999::::::;:::::;::::;:<;;;;<;;;<;;;<<;;;;;<<<<<<;<<=>==<===>>?>?>>>@>@@@@@@@ABC8@A8:::::;;<<<<<<<<===>===>>>?@@ABABBBBBBBBCBCEHHL8;;;<;<<<<<<===========>>>????>????@@@@@@@@@@@@@A@AAAAAAAABBBBCBCBCCCCDDDDECDDEEEEEEFFFEEGHHHHGHHIJKKKKMW88<<==>>>?@@B8<?C98>?@EG9;<<<<<<<======<=>>>>>>>>>>>>>????????????@@@@?@@AAAAAAAABBBBBBBBBBABBBBCCBCCCCCCDDEECEFFFEFGHHGIM9<>>???@AAABBBBBCCCBCCCEFGH479<==>9<?@AC9==>>@BACCDDDF9;;;<<<<===========>>>>>>>?????????@@???????@@@@@?@@@@@@@@@@@BBAAAAAAAAAAABBBBBBBBBBBCCCCCCCBCDDDDDEEEEEFFFGFGGHIIKJ6889999:::::::::;;;;<<<<<<<=======>??????@@@@BBCDEG9<<==>>>>>??@@AABBBCBCBCCDDDDEEEEEEFJK47999<==>>?@@9EK399;:::;;<<<<<=<==<=<=====>=?======>>>>>>>?>??>?>>@?????????@@@?@@@@@@@A@@@@AAAABAAAAA@AAAABBBBABABBABCCBCBCDDDDDDDDDDFFEDEDEEGHIIKKN35566777777788888899999999::::::;;;;<<<<<=====>>??I9;A9=>>>@@@AAABBCBDEGK:<<=======>>>>=>>>>>>>>>>>>>???????>?????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCBCCCCCCCCCBCCCDDCDDDDCDDDDCDEEEEEEEDDEEEEDEFEDFGFFFFFFFFFGGGGGGGHHHJJJJKJKKLKMN356667777888888888888999999999::::::;;;;;;;<<<<<====>>>?ACDD:;<<<<<===>>?>>>?????@@?AABBBBCCCCBCCDDDEFEEFGGI:;>?BFG:<==>>>>>>>>??@???????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDDDDEEEFFFFFGGGHHIK:>?@BDEIHK:KM:@ABBCDEEF:<====>>?>>?@@AAAAABCCDCDEDGGG;====>>>>??>????????????????????@@@@@@@@@@@@A@@@@@@@@@@@@@?@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBABBBBBBBBABBBBBCCCBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDDBDDDDDDDDDDDDDDDDCDDDDDDDDDDCDDEEEEDEEEEEDEEEEEEEEEDEEFFFFEFFFFFFFFDEFEFFFFFFGFFGGGHFGGGGGGGGGGFGHHHHHHHHHHIHGHIIHHHIJJIJIKKLNQ8:;<<<<<=============>>>>>>>>>>>>>>>?????????????@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAABBBBBBBCCCCCCCCCDDDDEEEEF;<=====9====>>>>>>???????????????????@????@@@@@?@@@@@@@A@@@@@@@@@@@@@@@@AAAA@AAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBB@BBBBBBBBBBCBBBBCACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDCDDDDDDDDDDCDDDDEEEEEEEEEEEEEEEDEEEDDEEEEEEEEEEEEEEEFFFFEFFFFFFFFEFFFGGGGGGGEFGHFGGGGGGGGFGGGHHGGHHHHHHHHHHHHHHIHIIHIIHJJKKKLLLLMNN57788899999:::::::::::::;;;;;;;;;<<<<<<<<<============>>>>>>>>????????@@@@AAAABBBBBBFF;?@CDDEHH@;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILNQ;7>????@@@AABBCCDEM;?@;>>?ACDG<;??@@@AAH<?AF<;?@@@@@?AAAAABBBCCDDDDDDDEEEEEFFGGGIJKL<@AC=8ABBBCCEGGHIJ<=D=>>>?==BBCFEEEFIHI=8AAABBBBBBBBCCDDEFFFFGGGGL>@@AABCFGGHHIKT>ABCEG6??@ABCCCDDDEDDDDDADEEEEEEFFFGGGGGHHHHHHIHIILLS8:;<====>>??AA@BCCDEFFFPQ`5;;@FL7AEFIJJ?@:A9<@EK=45B@2444568CA?=;E=B<:A8877;A<9;<E79<?<79<=@HFKD<EQ>?BFGIKMA@::=@?8>F=??ACC<BB=<>".charCodeAt(e - 13312) - 48;
  return a > 0 ? a : null;
}
function li(t) {
  let e = t.replace(/\[[^\]|]*\|[^\]]*\]/g, a => a.slice(1, a.indexOf("|")));
  for (let a of e) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(a)) return {
    char: a,
    strokes: $A(a)
  };
  return {
    char: "",
    strokes: null
  };
}
var ry = [{
    id: "guzheng",
    label: "古箏清音",
    desc: "《江樓晚照》· 程式合成古箏，五聲音階"
  }, {
    id: "bowl",
    label: "頌缽靜心",
    desc: "程式合成頌缽泛音，慢敲靜心"
  }],
  oy = 1.12,
  cy = "shiciku-music-volume",
  uy = "shiciku-music-track",
  To = 45,
  rf = 47,
  si = 50,
  my = 54,
  Ds = 57,
  of = 59,
  Ke = 62,
  ja = 64,
  wn = 66,
  ma = 69,
  Cn = 71,
  Sn = 74,
  Mo = 76,
  uf = 78,
  PA = [[[ma, 2], [Cn, 1], [Sn, 2], [Cn, 1], [ma, 1.5], [wn, 0.5], [ja, 2], [Ke, 3], [0, 1]], [[ja, 1], [wn, 1], [ma, 2], [Cn, 1], [ma, 1], [wn, 2], [ja, 1], [Ke, 1], [of, 3], [0, 1]], [[Sn, 2], [Mo, 1], [uf, 2], [Mo, 1], [Sn, 1], [Cn, 2], [ma, 1], [Cn, 1], [Sn, 3], [0, 1]], [[Cn, 1], [ma, 1], [wn, 2], [ja, 1], [wn, 1], [ja, 1], [Ke, 1], [of, 2], [Ds, 3], [0, 1]], [[ma, 1], [Sn, 2], [Mo, 1], [Sn, 1], [Cn, 1], [ma, 2], [wn, 1], [ja, 1], [Ke, 2], [0, 2]], [[ja, 1], [wn, 1], [ja, 1], [Ke, 1], [of, 2], [Ke, 4], [0, 4]]],
  t8 = [[[0, si, 0.3], [7, To, 0.24]], [[0, rf, 0.28], [6, my, 0.22]], [[0, si, 0.3], [8, To, 0.24]], [[0, rf, 0.28], [7, To, 0.22]], [[0, si, 0.28], [6, rf, 0.22]], [[0, To, 0.24], [6, si, 0.32]]],
  e8 = new Set([2, 4]),
  cf = [Ke, ja, wn, ma, Cn, Sn, Mo, uf],
  a8 = new Set([`0-${ma}`, `0-${Sn}`, `2-${uf}`, `5-${Ke}`]);
function n8() {
  let t = [],
    e = 0;
  return PA.forEach((a, n) => {
    if (e8.has(n)) cf.forEach((l, s) => {
      t.push({
        beat: e - 1 + s / cf.length * 0.92,
        midi: l,
        velocity: 0.1 + s / cf.length * 0.16,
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
          slide: a8.has(`${n}-${l}`) && s >= 2
        });
      }
      i += s;
    });
    for (let [l, s, r] of t8[n] ?? []) t.push({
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
    events: i8,
    loopBeats: l8
  } = n8(),
  s8 = 72,
  r8 = [{
    timeSec: 0,
    midi: si,
    velocity: 0.9,
    kind: "strike"
  }, {
    timeSec: 4,
    midi: Ke,
    velocity: 0.5,
    kind: "rub",
    durationSec: 13
  }, {
    timeSec: 11,
    midi: Ds,
    velocity: 0.55,
    kind: "strike"
  }, {
    timeSec: 20,
    midi: Ke,
    velocity: 0.4,
    kind: "strike"
  }, {
    timeSec: 28,
    midi: Ds,
    velocity: 0.48,
    kind: "strike"
  }, {
    timeSec: 37,
    midi: si,
    velocity: 0.85,
    kind: "strike"
  }, {
    timeSec: 41,
    midi: Ds,
    velocity: 0.45,
    kind: "rub",
    durationSec: 12
  }, {
    timeSec: 48,
    midi: my,
    velocity: 0.42,
    kind: "strike"
  }, {
    timeSec: 56,
    midi: Ds,
    velocity: 0.52,
    kind: "strike"
  }, {
    timeSec: 64,
    midi: Ke,
    velocity: 0.36,
    kind: "strike"
  }];
function df(t) {
  return 440 * Math.pow(2, (t - 69) / 12);
}
function o8(t, e, a) {
  let n = e.get(a);
  if (n) return n;
  let i = df(a),
    l = t.sampleRate,
    s = a < 55 ? 5 : 3.4,
    r = s + 0.6,
    c = Math.floor(l * r),
    d = t.createBuffer(1, c, l),
    m = d.getChannelData(0),
    h = Math.max(2, Math.round(l / i)),
    f = a * 2654435761 >>> 0,
    g = () => (f = f * 1664525 + 1013904223 >>> 0, f / 4294967296),
    x = 0;
  for (let u = 0; u < h; u++) x = x * 0.55 + (g() * 2 - 1) * 0.45, m[u] = x;
  let A = Math.min(0.999, Math.exp(-6.91 / (i * s)));
  for (let u = h; u < c; u++) {
    let p = m[u - h] ?? 0,
      y = m[u - h - 1] ?? p;
    m[u] = A * 0.5 * (p + y);
  }
  let b = 0;
  for (let u = 0; u < c; u++) b = Math.max(b, Math.abs(m[u] ?? 0));
  if (b > 0) {
    let u = 0.9 / b;
    for (let p = 0; p < c; p++) m[p] = (m[p] ?? 0) * u;
  }
  return e.set(a, d), d;
}
function c8(t) {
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
function u8(t, e, a, n) {
  let {
      ctx: i
    } = t,
    l = i.createBufferSource();
  if (l.buffer = o8(i, t.cache, a.midi), a.slide) l.playbackRate.setValueAtTime(0.94, n), l.playbackRate.exponentialRampToValueAtTime(1, n + 0.22);else if (a.kind === "melody" && a.beats >= 2) {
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
var d8 = [{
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
  f8 = [{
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
function m8(t) {
  if (t.noiseBuffer) return t.noiseBuffer;
  let {
      ctx: e
    } = t,
    a = e.createBuffer(1, Math.floor(e.sampleRate * 0.25), e.sampleRate),
    n = a.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  return t.noiseBuffer = a, a;
}
function p8(t, e, a, n, i) {
  let {
      ctx: l
    } = t,
    s = df(a),
    r = a <= si ? 1.25 : a >= Ke ? 0.75 : 1,
    c = l.createGain();
  c.gain.value = n * 0.55, c.connect(e);
  let d = 0;
  for (let g of d8) {
    let x = g.decaySec * r;
    d = Math.max(d, x);
    let A = g.ratio === 1 ? 0.025 : 0.006;
    for (let b of [-1, 1]) {
      let u = l.createOscillator();
      u.type = "sine", u.frequency.value = s * g.ratio + b * g.splitHz / 2;
      let p = l.createGain(),
        y = g.gain / 2;
      p.gain.setValueAtTime(0, i), p.gain.linearRampToValueAtTime(y, i + A), p.gain.exponentialRampToValueAtTime(0.0001, i + x), u.connect(p).connect(c), u.onended = () => {
        u.disconnect(), p.disconnect();
      }, u.start(i), u.stop(i + x + 0.1);
    }
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (i - l.currentTime + d + 0.5) * 1000));
  let m = l.createBufferSource();
  m.buffer = m8(t);
  let h = l.createBiquadFilter();
  h.type = "bandpass", h.frequency.value = Math.min(s * 3, 1800), h.Q.value = 0.8;
  let f = l.createGain();
  f.gain.setValueAtTime(0, i), f.gain.linearRampToValueAtTime(n * 0.08, i + 0.004), f.gain.exponentialRampToValueAtTime(0.0001, i + 0.09), m.connect(h).connect(f).connect(e), m.onended = () => {
    m.disconnect(), h.disconnect(), f.disconnect();
  }, m.start(i), m.stop(i + 0.15);
}
function h8(t, e, a, n, i, l) {
  let {
      ctx: s
    } = t,
    r = df(a),
    c = s.createGain();
  c.gain.value = n * 0.16, c.connect(e);
  for (let d of f8) for (let m of [-1, 1]) {
    let h = s.createOscillator();
    h.type = "sine", h.frequency.value = r * d.ratio + m * d.splitHz / 2;
    let f = s.createGain(),
      g = d.gain / 2;
    f.gain.setValueAtTime(0, l), f.gain.setTargetAtTime(g, l, i * 0.16), f.gain.setTargetAtTime(0, l + i * 0.55, i * 0.14), h.connect(f).connect(c), h.onended = () => {
      h.disconnect(), f.disconnect();
    }, h.start(l), h.stop(l + i + 2);
  }
  window.setTimeout(() => c.disconnect(), Math.max(0, (l - s.currentTime + i + 2.5) * 1000));
}
var py = {
  guzheng: {
    loopSec: l8 * oy,
    wet: 0.42,
    events: i8.map(t => ({
      timeSec: t.beat * oy,
      play: (e, a, n) => u8(e, a, t, n)
    }))
  },
  bowl: {
    loopSec: s8,
    wet: 0.22,
    events: [...r8].sort((t, e) => t.timeSec - e.timeSec).map(t => ({
      timeSec: t.timeSec,
      play: (e, a, n) => t.kind === "strike" ? p8(e, a, t.midi, t.velocity, n) : h8(e, a, t.midi, t.velocity, t.durationSec ?? 12, n)
    }))
  }
};
function dy(t) {
  let e = t.session;
  if (!e) return;
  let a = py[t.track],
    n = t.ctx.currentTime + 1.6;
  for (;;) {
    let i = a.events[t.nextIndex];
    if (!i) break;
    let l = t.loopStart + i.timeSec;
    if (l > n) break;
    if (i.play(t, e.gain, Math.max(l, t.ctx.currentTime)), t.nextIndex += 1, t.nextIndex >= a.events.length) t.nextIndex = 0, t.loopStart += a.loopSec;
  }
}
function fy(t, e, a) {
  let n = t.ctx.currentTime;
  e.gain.gain.cancelScheduledValues(n), e.gain.gain.setValueAtTime(e.gain.gain.value, n), e.gain.gain.linearRampToValueAtTime(0, n + a), window.setTimeout(() => {
    e.gain.disconnect(), e.wet.disconnect();
  }, a * 1000 + 300);
}
function hy() {
  let [t, e] = T(!1),
    [a, n] = T(() => localStorage.getItem(uy) === "bowl" ? "bowl" : "guzheng"),
    [i, l] = T(() => {
      let u = Number(localStorage.getItem(cy));
      return u > 0 && u <= 1 ? u : 0.65;
    }),
    s = Ct(null),
    r = Ct(i);
  r.current = i;
  let c = Ct(a);
  c.current = a;
  let d = Ct(t);
  d.current = t;
  let m = u => Math.pow(u, 1.6) * 0.85,
    h = ry.find(u => u.id === a) ?? {
      id: "guzheng",
      label: "古箏清音",
      desc: "《江樓晚照》· 程式合成古箏，五聲音階"
    },
    f = () => {
      let u = s.current;
      if (u) return u;
      let p = new AudioContext(),
        y = p.createDynamicsCompressor();
      y.threshold.value = -18, y.ratio.value = 4, y.connect(p.destination);
      let w = p.createGain();
      w.gain.value = 0, w.connect(y);
      let C = p.createConvolver();
      C.buffer = c8(p);
      let S = p.createGain();
      S.gain.value = 0.55, C.connect(S).connect(w);
      let E = p.createGain();
      E.gain.value = 1, E.connect(C);
      let k = {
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
      return s.current = k, k;
    },
    g = (u, p, y) => {
      let w = u.ctx.currentTime;
      if (u.session) fy(u, u.session, 1.1);
      let C = u.ctx.createGain();
      C.gain.setValueAtTime(0, w), C.gain.linearRampToValueAtTime(1, w + y);
      let S = u.ctx.createGain();
      if (S.gain.value = py[p].wet, C.connect(u.master), C.connect(S).connect(u.reverbSend), u.session = {
        gain: C,
        wet: S
      }, u.track = p, u.nextIndex = 0, u.loopStart = w + 0.12, dy(u), u.timer !== null) window.clearInterval(u.timer);
      u.timer = window.setInterval(() => dy(u), 300);
    },
    x = async () => {
      let u = f();
      if (u.suspendTimer !== null) window.clearTimeout(u.suspendTimer), u.suspendTimer = null;
      await u.ctx.resume();
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(m(r.current), p + 0.6), g(u, c.current, 0.8), e(!0);
    },
    A = () => {
      let u = s.current;
      if (e(!1), !u) return;
      if (u.timer !== null) window.clearInterval(u.timer), u.timer = null;
      if (u.session) fy(u, u.session, 0.45), u.session = null;
      let p = u.ctx.currentTime;
      u.master.gain.cancelScheduledValues(p), u.master.gain.setValueAtTime(u.master.gain.value, p), u.master.gain.linearRampToValueAtTime(0, p + 0.45), u.suspendTimer = window.setTimeout(() => {
        u.ctx.suspend(), u.suspendTimer = null;
      }, 600);
    },
    b = u => {
      if (u === c.current) return;
      n(u), localStorage.setItem(uy, u);
      let p = s.current;
      if (p && d.current) g(p, u, 1.2);
    };
  return et(() => {
    localStorage.setItem(cy, String(i));
    let u = s.current;
    if (u && t) u.master.gain.setTargetAtTime(m(i), u.ctx.currentTime, 0.08);
  }, [i]), et(() => () => {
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
      "aria-label": t ? `停止背景音樂（${h.label}）` : `播放背景音樂（${h.label}）`,
      title: h.desc,
      className: "flex min-h-9 items-center gap-1.5 text-sm whitespace-nowrap text-[var(--text)]",
      children: t ? v($t, {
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
      }) : v($t, {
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
      children: ry.map(u => {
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
var zo = "./assets/ink-landscape-47mdgwhd.webp";
var Go = typeof window < "u" ? window.__POETRY_STATIC__ ?? null : null,
  kt = Go !== null,
  mf = Go ? Go.heroVersion ? `hero.webp?v=${Go.heroVersion}` : null : zo,
  pf = "https://docs.google.com/forms/d/e/1FAIpQLSd7xFCr7hC7LLSln9PnaQ5JlpZe7y6Owh1NqUmS0_ijXbB9Kg/viewform?usp=publish-editor",
  ff = null;
function hf(t) {
  if (!kt) return;
  if (ff === window.location.hash) return;
  let e = ff === null;
  if (ff = window.location.hash, e) return;
  let a = window.location.pathname + window.location.hash;
  if (typeof window.gtag === "function") window.gtag("event", "page_view", {
    page_path: a,
    page_title: t
  });else if (window.dataLayer) window.dataLayer.push({
    event: "virtualPageview",
    pagePath: a,
    pageTitle: t
  });
}
var Ns = null;
function gy(t) {
  return new Promise((e, a) => {
    let n = document.createElement("script");
    __tunnel.setUrlProp(n, "src", t), n.onload = () => e(), n.onerror = () => a(Error(t)), document.head.appendChild(n);
  });
}
function ri() {
  if (!Ns) Ns = (async () => {
    if (!window.__POETRY_MANIFEST__) try {
      await gy("data-manifest.js");
    } catch {}
    let t = window.__POETRY_MANIFEST__;
    if (!t || !Array.isArray(t.files)) throw Error("找不到資料清單（data-manifest.js），請確認所有檔案都已上傳到網站根目錄，再重新整理。");
    let e = [];
    if (await Promise.all(t.files.map(async l => {
      try {
        await gy(`${l.name}?v=${l.v}`);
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
  })(), Ns.catch(() => {
    Ns = null;
  });
  return Ns;
}
function ol(t) {
  let e = je(t.original).split(`
`).map(a => a.trim()).find(a => a.length > 0);
  return {
    id: t.id,
    title: je(t.title),
    poet: t.poet,
    dynasty: t.dynasty,
    gender: t.gender,
    genre: t.genre,
    status: "published",
    excerpt: e ?? "",
    titleFirstChar: li(t.title).char,
    titleStrokes: t.titleStrokes,
    poetFirstChar: li(t.poet).char,
    poetStrokes: t.poetStrokes,
    hasTranslation: t.translationSource === "manual",
    hasAiTranslation: t.translationSource === "ai",
    updatedAt: t.updatedAt
  };
}
function gf(t, e) {
  let a = t.poets.get(e),
    n = li(e);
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
var Pe = {
  async listPoems(t) {
    if (!kt) return L.listPoems(t);
    let e = await ri(),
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
          if (!a.split(/\s+/).filter(Boolean).every(d => sy(r, d))) return !1;
        }
        return !0;
      }).map(s => ol(s));
    if (t.sort === "stroke") l.sort((s, r) => xn(s.titleStrokes, s.title, r.titleStrokes, r.title));else if (t.sort === "poetStroke") l.sort((s, r) => {
      let c = xn(s.poetStrokes, s.poet, r.poetStrokes, r.poet);
      return c !== 0 ? c : xn(s.titleStrokes, s.title, r.titleStrokes, r.title);
    });
    return {
      poems: l.slice(0, t.limit ?? 100),
      total: l.length,
      isAdmin: !1
    };
  },
  async listPoets(t) {
    if (!kt) return L.listPoets(t);
    let e = await ri(),
      n = [...new Set([...e.counts.keys(), ...e.poets.keys()])].map(i => gf(e, i));
    return n.sort((i, l) => {
      let s = lf(i.dynasty) - lf(l.dynasty);
      return s !== 0 ? s : xn(i.strokes, i.name, l.strokes, l.name);
    }), {
      poets: n,
      isAdmin: !1
    };
  },
  async getPoet(t) {
    if (!kt) return L.getPoet(t);
    let e = await ri(),
      a = e.poems.filter(i => i.poet === t.name);
    if (!e.poets.has(t.name) && a.length === 0) throw Error("找不到這位詩人");
    let n = a.map(i => ol(i));
    return n.sort((i, l) => xn(i.titleStrokes, i.title, l.titleStrokes, l.title)), {
      poet: gf(e, t.name),
      poems: n,
      isAdmin: !1
    };
  },
  async browseStrokes(t) {
    if (!kt) return L.browseStrokes(t);
    let e = await ri(),
      a = new Map();
    for (let i of e.poems) {
      let l = ol(i),
        s = a.get(l.titleStrokes) ?? [];
      s.push(l), a.set(l.titleStrokes, s);
    }
    return {
      groups: [...a.entries()].map(([i, l]) => ({
        strokes: i,
        poems: l.sort((s, r) => xn(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => (i.strokes ?? 999) - (l.strokes ?? 999)),
      isAdmin: !1
    };
  },
  async listGenres(t) {
    if (!kt) return L.listGenres(t);
    let e = await ri(),
      a = new Map();
    for (let i of e.poems) {
      let l = i.genre.trim() || "未分類",
        s = a.get(l) ?? [];
      s.push(ol(i)), a.set(l, s);
    }
    return {
      genres: [...a.entries()].map(([i, l]) => ({
        genre: i,
        poems: l.sort((s, r) => xn(s.titleStrokes, s.title, r.titleStrokes, r.title))
      })).sort((i, l) => {
        let s = sf(i.genre) - sf(l.genre);
        return s !== 0 ? s : i.genre.localeCompare(l.genre, "zh-Hant");
      }),
      isAdmin: !1
    };
  },
  async getFavorites(t) {
    if (!kt) return L.getFavorites(t);
    let e = await ri(),
      a = [...new Set(t.poemIds ?? [])].map(i => e.poemById.get(i)).filter(i => i !== void 0).map(i => ol(i)),
      n = [...new Set(t.poetNames ?? [])].filter(i => e.poets.has(i) || (e.counts.get(i) ?? 0) > 0).map(i => gf(e, i));
    return {
      poems: a,
      poets: n,
      isAdmin: !1
    };
  },
  async getPoem(t) {
    if (!kt) return L.getPoem(t);
    let e = await ri(),
      a = e.poemById.get(t.id);
    if (!a) throw Error("找不到這首詩");
    return {
      poem: {
        ...ol(a),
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
function cl(t) {
  let e = t.trim().toUpperCase();
  return /^(G|GTM)-[A-Z0-9]{4,}$/.test(e) ? e : "";
}
function oi(t) {
  let e = t.match(/(?:ca-)?pub-(\d{10,})/i);
  return e ? `ca-pub-${e[1]}` : "";
}
var by = {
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
  Ay = Object.keys(by);
function v8() {
  return `<script>window.__tunnel=window.__tunnel||{${Object.entries(by).map(([e, a]) => `${e}:${a}`).join(",")}};
window.__POETRY_LOAD_ERROR__="";
window.addEventListener("error",function(e){if(e&&e.message)window.__POETRY_LOAD_ERROR__=String(e.message);});
setTimeout(function(){var el=document.getElementById("poetry-loading");if(el){el.textContent="網站程式載入失敗，請重新整理頁面；若仍失敗，請把這個訊息告訴站長"+(window.__POETRY_LOAD_ERROR__?"（"+window.__POETRY_LOAD_ERROR__+"）":"")+"。";}},12000);
<\/script>`;
}
function ks(t) {
  let e = typeof t === "string" ? new TextEncoder().encode(t) : t,
    a = 2166136261;
  for (let n of e) a ^= n, a = Math.imul(a, 16777619);
  return (a >>> 0).toString(16).padStart(8, "0");
}
var vf = 200,
  y8 = {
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
function vy(t) {
  let e = $e.indexOf(t);
  return e === -1 ? $e.length : e;
}
function yy(t, e) {
  let a = JSON.stringify(e).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `/* 詩詞酷資料檔：${t} */
window.__POETRY_CHUNKS__=window.__POETRY_CHUNKS__||[];window.__POETRY_CHUNKS__.push(${a});
`;
}
function xy(t, e) {
  let a = [],
    n = (d, m, h, f) => a.push({
      name: d,
      content: m,
      label: h,
      hash: ks(m),
      group: f
    });
  n("index.html", b8(e), "網站入口（載入程式與資料）", "program");
  let i = oi(e.adsenseId ?? "");
  if (i) n("ads.txt", `google.com, ${i.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0
`, "Google AdSense 授權宣告（放網站根目錄）", "program");
  let l = t.poets.map(d => ({
    name: d.name,
    dynasty: d.dynasty,
    gender: d.gender,
    note: d.note,
    strokes: d.strokes
  }));
  n("data-poets.js", yy(`詩人資料（${l.length} 位）`, {
    poets: l
  }), `詩人資料（${l.length} 位）`, "poets");
  let s = new Map();
  for (let d of t.poems) {
    let m = d.dynasty || "未分類",
      h = s.get(m) ?? [];
    h.push(d), s.set(m, h);
  }
  let r = [...s.keys()].sort((d, m) => vy(d) - vy(m));
  for (let d of r) {
    let m = [...(s.get(d) ?? [])].sort((g, x) => g.id - x.id),
      h = y8[d] ?? "other",
      f = Math.ceil(m.length / vf);
    for (let g = 0; g < f; g++) {
      let x = m.slice(g * vf, (g + 1) * vf),
        A = f > 1 ? `${d}詩詞 第 ${g + 1}/${f} 檔（${x.length} 首）` : `${d}詩詞（${x.length} 首）`;
      n(`data-${h}-${g + 1}.js`, yy(A, {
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
function b8(t) {
  let e = cl(t.analyticsId),
    a = e.startsWith("GTM-"),
    n = !e ? "" : a ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${e}');<\/script>` : `<script async src="https://www.googletagmanager.com/gtag/js?id=${e}"><\/script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${e}');<\/script>`,
    i = e && a ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${e}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : "",
    l = oi(t.adsenseId ?? ""),
    s = l ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${l}" crossorigin="anonymous"><\/script>` : "",
    r = `<!-- 詩詞酷 Poetry Cool 靜態站：程式在 app.js／app.css（與 Muse 版同一套），詩詞資料在 data-*.js（依 data-manifest.js 載入），訪客統計：${e || "未嵌入"}，AdSense：${l || "未嵌入"} -->`,
    c = JSON.stringify({
      heroVersion: t.heroVersion
    });
  return `<!DOCTYPE html>
${r}
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>詩詞酷 Poetry Cool</title>
<meta name="description" content="古詩今詩搜尋：詩人列表、筆畫檢索、種類瀏覽、原文與白話譯文對照、生僻字注音。">
<link rel="icon" href="data:,">
${n}
${s}
<link rel="stylesheet" href="app.css?v=${t.appCssVersion}">
<script>window.__POETRY_STATIC__=${c};<\/script>
${v8()}
<script src="data-manifest.js"><\/script>
<script type="module" src="app.js?v=${t.appJsVersion}"><\/script>
</head>
<body>
${i}
<div data-generated-space-root=""><p id="poetry-loading" style="padding:3rem 1rem;text-align:center;font-family:system-ui,-apple-system,'PingFang TC','Microsoft JhengHei',sans-serif;color:#6d7a6e">載入詩詞資料中…</p></div>
<noscript><p style="padding:1rem;text-align:center">這個網站需要啟用 JavaScript 才能搜尋與閱讀詩詞。</p></noscript>
</body>
</html>
`;
}
var A8 = (() => {
  let t = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let a = e;
    for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ a >>> 1 : a >>> 1;
    t[e] = a >>> 0;
  }
  return t;
})();
function x8(t) {
  let e = 4294967295;
  for (let a of t) e = (A8[(e ^ a) & 255] ?? 0) ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}
function yf(t) {
  let e = new TextEncoder(),
    a = new Date(),
    n = a.getHours() << 11 | a.getMinutes() << 5 | a.getSeconds() >> 1,
    i = Math.max(0, a.getFullYear() - 1980) << 9 | a.getMonth() + 1 << 5 | a.getDate(),
    l = [],
    s = [],
    r = 0;
  for (let m of t) {
    let h = e.encode(m.name),
      f = x8(m.bytes),
      g = new DataView(new ArrayBuffer(30));
    g.setUint32(0, 67324752, !0), g.setUint16(4, 20, !0), g.setUint16(8, 0, !0), g.setUint16(10, n, !0), g.setUint16(12, i, !0), g.setUint32(14, f, !0), g.setUint32(18, m.bytes.length, !0), g.setUint32(22, m.bytes.length, !0), g.setUint16(26, h.length, !0), l.push(new Uint8Array(g.buffer), h, m.bytes);
    let x = new DataView(new ArrayBuffer(46));
    x.setUint32(0, 33639248, !0), x.setUint16(4, 20, !0), x.setUint16(6, 20, !0), x.setUint16(12, n, !0), x.setUint16(14, i, !0), x.setUint32(16, f, !0), x.setUint32(20, m.bytes.length, !0), x.setUint32(24, m.bytes.length, !0), x.setUint16(28, h.length, !0), x.setUint32(42, r, !0), s.push(new Uint8Array(x.buffer), h), r += 30 + h.length + m.bytes.length;
  }
  let c = s.reduce((m, h) => m + h.length, 0),
    d = new DataView(new ArrayBuffer(22));
  return d.setUint32(0, 101010256, !0), d.setUint16(8, t.length, !0), d.setUint16(10, t.length, !0), d.setUint32(12, c, !0), d.setUint32(16, r, !0), new Blob([...l, ...s, new Uint8Array(d.buffer)], {
    type: "application/zip"
  });
}
function wy(t, e, a = [], n = "") {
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

網站已拆成多個檔案：index.html 是入口，app.js／app.css 是網站程式
（與 Muse 版同一套畫面程式，含背景音樂），hero.webp 是首頁水墨圖，
詩詞資料依朝代分檔（同一朝代每 200 首一個檔），另有詩人資料檔與
資料清單。全部檔案都放在倉庫根目錄，網站會自己載入需要的資料檔；
讀者瀏覽器會快取沒變的檔案，更新後只有異動的檔案會重新下載。
${l}
## 第一次發布（只需做一次）

1. 登入 GitHub，建立新倉庫（repository）。
   - 建議倉庫名稱用「你的帳號.github.io」（個人站根目錄），
     網址就是 https://你的帳號.github.io/ ，之後放 Google 廣告的 ads.txt 也在根目錄，不用買網域。
   - 若用一般名稱（例如 poetry-cool），網址是 https://你的帳號.github.io/poetry-cool/ ，
     之後廣告的 ads.txt 會放不到根目錄，比較麻煩。
2. 在後台「網站維護」的「打包範圍」按全選，下載 ZIP，解壓縮後把裡面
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
   有更新，就勾哪個朝代。勾選任一朝代時，詩人資料與 data-manifest.js
   資料清單會自動一併打包（清單記錄全站資料檔，只上傳部分朝代，
   其他朝代維持線上現有檔案、不受影響）。上方有全選／全不選。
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
  頁尾「關於本站」是版權、譯文來源與隱私權政策說明頁（之後申請 Google 廣告會用到）。
- 資料備份 JSON 是這次匯出的原始資料，留著備查即可，不必上傳。
`;
}
var w8 = "rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] disabled:opacity-50",
  bf = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] disabled:opacity-50",
  Cy = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]",
  Os = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 [&>*]:min-w-0",
  Ro = "shiciku-ga-id",
  Uo = "shiciku-adsense-id",
  Sy = "ca-pub-2156614958178464";
function Ey(t, e, a) {
  let n = new Blob([e], {
      type: a
    }),
    i = URL.createObjectURL(n),
    l = document.createElement("a");
  return __tunnel.setUrlProp(l, "href", i), l.download = t, document.body.appendChild(l), l.click(), l.remove(), i;
}
async function C8(t, e, a) {
  let n;
  try {
    return await Promise.race([t, new Promise((i, l) => {
      n = setTimeout(() => l(Error(a)), e);
    })]);
  } finally {
    if (n) clearTimeout(n);
  }
}
async function S8() {
  let t = new AbortController(),
    e = setTimeout(() => t.abort(), 8000);
  try {
    let a = await __tunnel.fetch(zo, {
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
async function E8() {
  async function t(r, c = 20000) {
    let d = new AbortController(),
      m = setTimeout(() => d.abort(), c);
    try {
      let h = await __tunnel.fetch(r, {
        signal: d.signal
      });
      if (!h.ok) throw Error(`HTTP ${h.status}`);
      return await h.text();
    } finally {
      clearTimeout(m);
    }
  }
  function e(r, c) {
    let d = [["bundle:port", "attached"].join("-"), ["Tunnel", "WebSocket"].join("")],
      m = new Set();
    for (let f of r.matchAll(/__tunnel\.([A-Za-z_$][\w$]*)/g)) if (f[1]) m.add(f[1]);
    let h = [...m].every(f => Ay.includes(f));
    return r.length > 1e4 && c.length > 1000 && r.includes("__POETRY_STATIC__") && d.every(f => !r.includes(f)) && h && (c.includes(".font-poem") || c.includes("--bg"));
  }
  async function a(r, c) {
    try {
      let [d, m] = await Promise.all([t(r), t(c)]);
      return e(d, m) ? {
        appJs: d,
        appCss: m
      } : null;
    } catch {
      return null;
    }
  }
  function n(r) {
    let c = (d, m, h) => Array.from(r.querySelectorAll(d)).map(f => f.getAttribute(m) ?? "").find(f => f.includes("assets/") && f.split("?")[0]?.endsWith(h));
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
        scriptUrl: m,
        styleUrl: h
      } = n(d);
    if (m && h) {
      let f = await a(m, h);
      if (f) return f;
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
async function B8(t, e) {
  async function n(g) {
    let x = null;
    for (let A = 1; A <= 3; A++) try {
      return await C8(L.exportStaticData({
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
  async function m() {
    while (d < c.length) {
      let g = c[d++];
      if (g === void 0) return;
      let x = await n(g);
      s.push(x), r += x.poems.length, e(Math.min(r, l), l);
    }
  }
  await Promise.all(Array.from({
    length: Math.min(4, c.length)
  }, () => m())), s.sort((g, x) => g.offset - x.offset);
  let h = [],
    f = new Set();
  for (let g of s) for (let x of g.poems) if (!f.has(x.id)) f.add(x.id), h.push(x);
  return {
    exportedAt: i.exportedAt,
    totalPoems: h.length,
    offset: 0,
    poems: h,
    poets: i.poets
  };
}
function Fo({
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
function By({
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
function _8({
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
    c = Math.max(0, ...n.map(f => f.poems)),
    d = Math.max(0, ...i.map(f => f.poems)),
    m = Math.max(1, s.manual + s.ai + s.none),
    h = f => f === "male" ? "男詩人" : f === "female" ? "女詩人" : "性別不詳";
  return v("div", {
    className: "space-y-4",
    children: [v("div", {
      className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
      children: [o(Fo, {
        label: "詩詞總數",
        value: a.poems,
        sub: `已發布 ${a.published} 首`
      }), o(Fo, {
        label: "詩人總數",
        value: a.poets,
        sub: `有作品 ${a.poetsWithPoems} 位`
      }), o(Fo, {
        label: "已發布",
        value: a.published,
        sub: "讀者看得到"
      }), o(Fo, {
        label: "草稿",
        value: a.draft,
        sub: "尚未發布"
      })]
    }), v("section", {
      className: Os,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "白話譯文覆蓋"
      }), v("div", {
        className: "mt-3 flex h-4 overflow-hidden rounded-full bg-[var(--surface-2)]",
        children: [o("span", {
          className: "bg-[var(--gold)]",
          style: {
            width: `${s.manual / m * 100}%`
          }
        }), o("span", {
          className: "bg-[var(--accent)]/80",
          style: {
            width: `${s.ai / m * 100}%`
          }
        })]
      }), v("p", {
        className: "mt-2 text-sm text-[var(--dim)]",
        children: ["自行維護 ", s.manual, " 首・AI 譯文 ", s.ai, " 首・尚無譯文", " ", s.none, " 首", s.none === 0 && "（全站都有譯文）"]
      }), v("p", {
        className: "mt-1 text-sm text-[var(--dim)]",
        children: ["性別分布：", l.map(f => `${h(f.gender)} ${f.poets} 位（${f.poems} 首）`).join("・")]
      })]
    }), v("div", {
      className: "grid gap-4 lg:grid-cols-2",
      children: [v("section", {
        className: Os,
        children: [o("h2", {
          className: "font-poem text-lg font-bold",
          children: "各朝代"
        }), o("p", {
          className: "mt-1 text-xs text-[var(--dim)]",
          children: "依朝代先後排列；還沒收錄的朝代顯示 0，方便規劃補齊。"
        }), o("div", {
          className: "mt-2",
          children: n.map(f => o(By, {
            label: f.dynasty || "未分類",
            value: f.poems,
            max: c,
            detail: `${f.poets} 位詩人・${f.poems} 首${f.draft ? `（草稿 ${f.draft}）` : ""}`
          }, f.dynasty || "unclassified"))
        })]
      }), v("section", {
        className: Os,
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
          }) : i.map(f => o(By, {
            label: f.genre,
            value: f.poems,
            max: d,
            detail: `${f.poems} 首${f.draft ? `（草稿 ${f.draft}）` : ""}`
          }, f.genre))
        })]
      })]
    }), v("section", {
      className: Os,
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "最近更新"
      }), v("div", {
        className: "mt-1 divide-y divide-[var(--border)]",
        children: [r.map(f => v("button", {
          type: "button",
          onClick: () => e(f.id),
          className: "flex w-full items-baseline gap-2 py-2 text-left",
          children: [o("span", {
            className: "font-poem font-bold",
            children: f.title
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: [f.dynasty || "未分類", "・", f.poet, f.status === "draft" && "・草稿"]
          }), o("span", {
            className: "ml-auto shrink-0 text-xs text-[var(--dim)]",
            children: new Date(f.updatedAt).toLocaleDateString("zh-TW")
          })]
        }, f.id)), r.length === 0 && o("p", {
          className: "py-2 text-sm text-[var(--dim)]",
          children: "目前還沒有詩詞。"
        })]
      })]
    })]
  });
}
var _y = "shiciku-export-hashes-v1";
function Dy({
  adminToken: t
}) {
  let [e, a] = T(() => localStorage.getItem(Ro) ?? ""),
    [n, i] = T(""),
    l = Ct(!1),
    s = Ct(null),
    [r, c] = T(() => localStorage.getItem(Uo) ?? Sy),
    [d, m] = T(""),
    h = Ct(!1),
    f = Ct(null),
    [g, x] = T(""),
    [A, b] = T(""),
    [u, p] = T(""),
    [y, w] = T(0),
    [C, S] = T(null),
    E = Ct([]),
    [k, z] = T(!0),
    [M, R] = T(new Set()),
    j = mt({
      queryKey: ["dashboard", t],
      queryFn: () => L.getDashboard({
        adminToken: t
      }),
      refetchOnMount: "always"
    }),
    U = (j.data?.byDynasty ?? []).filter(O => O.published > 0).map(O => ({
      key: O.dynasty || "未分類",
      published: O.published
    })),
    Z = j.data ? U.filter(O => !M.has(O.key)).map(O => O.key) : null,
    Tt = Z?.length ?? U.length,
    ne = U.filter(O => !M.has(O.key)).reduce((O, lt) => O + lt.published, 0),
    vt = k && (Z === null || Z.length === U.length),
    it = !k && Z !== null && Z.length === 0;
  function D(O, lt) {
    R(ha => {
      let te = new Set(ha);
      if (lt) te.delete(O);else te.add(O);
      return te;
    });
  }
  function H() {
    if (vt) z(!1), R(new Set(U.map(O => O.key)));else z(!0), R(new Set());
  }
  et(() => () => {
    for (let O of E.current) URL.revokeObjectURL(O);
    if (s.current) clearTimeout(s.current);
    if (f.current) clearTimeout(f.current);
  }, []);
  let Mt = mt({
    queryKey: ["site-settings", t],
    queryFn: () => L.getSiteSettings({
      adminToken: t
    })
  });
  et(() => {
    if (!Mt.data) return;
    if (!l.current) {
      let O = Mt.data.analyticsId;
      if (O) a(O), localStorage.setItem(Ro, O), i("saved");else {
        let lt = cl(localStorage.getItem(Ro) ?? "");
        if (lt) Xt(lt);
      }
    }
    if (!h.current) {
      let O = Mt.data.adsenseId;
      if (O) c(O), localStorage.setItem(Uo, O), m("saved");else {
        let lt = oi(localStorage.getItem(Uo) ?? Sy);
        if (lt) N(lt);
      }
    }
  }, [Mt.data]);
  async function Xt(O) {
    i("saving");
    try {
      await L.saveAnalyticsId({
        adminToken: t,
        analyticsId: O
      }), i("saved");
    } catch {
      i("error");
    }
  }
  function Qe(O) {
    if (l.current = !0, a(O), localStorage.setItem(Ro, O), s.current) clearTimeout(s.current);
    let lt = cl(O);
    if (O.trim() !== "" && !lt) {
      i("");
      return;
    }
    s.current = setTimeout(() => void Xt(lt), 800);
  }
  async function N(O) {
    m("saving");
    try {
      await L.saveAdsenseId({
        adminToken: t,
        adsenseId: O
      }), m("saved");
    } catch {
      m("error");
    }
  }
  function xt(O) {
    if (h.current = !0, c(O), localStorage.setItem(Uo, O), f.current) clearTimeout(f.current);
    let lt = oi(O);
    if (O.trim() !== "" && !lt) {
      m("");
      return;
    }
    f.current = setTimeout(() => void N(lt), 800);
  }
  let gt = Kt({
      mutationFn: async O => {
        x(""), b(""), w(0);
        let lt = Date.now(),
          ha = setInterval(() => w(Math.floor((Date.now() - lt) / 1000)), 500);
        try {
          let te = cl(e);
          if (e.trim() !== "" && !te) throw Error("訪客統計 ID 格式不正確（應為 G- 開頭的評估 ID，或 GTM- 開頭的容器 ID），請確認後再下載；留空則不嵌入統計。");
          let Bn = oi(r);
          if (r.trim() !== "" && !Bn) throw Error("AdSense 發布商 ID 格式不正確（應為 ca-pub- 開頭，或直接貼上 AdSense 的程式碼片段），請確認後再下載；留空則不嵌入廣告程式碼。");
          let me = k,
            Ft = Z,
            na = Ft === null || Ft.length > 0;
          if (O !== "json" && !me && !na) throw Error("尚未勾選任何打包範圍，請至少勾選一項再打包。");
          let ci = O !== "site" || na,
            _n = O === "json" || !me ? null : S8(),
            ui = O === "json" || !me ? null : E8(),
            pe;
          if (ci) p("讀取已發布詩詞資料…"), pe = await B8(t, (G, Qa) => p(`讀取已發布詩詞資料…（已讀 ${G} / 共 ${Qa} 首）`));else pe = {
            exportedAt: new Date().toISOString(),
            totalPoems: 0,
            offset: 0,
            poems: [],
            poets: []
          };
          if (O === "json") {
            p("產生資料備份 JSON…");
            let G = JSON.stringify(pe, null, 2);
            return Ey("poetry-cool-data.json", G, "application/json;charset=utf-8"), {
              kind: O,
              data: pe,
              validGa: te,
              summary: ""
            };
          }
          p(na ? "依朝代切分資料檔並打包…" : "產生程式檔案並打包…");
          let Dn = _n ? await _n : null,
            di = Dn ? ks(Dn) : null,
            ga = ui ? await ui : null,
            Rs = ga ? ks(ga.appJs) : "",
            Nn = ga ? ks(ga.appCss) : "",
            Us = xy(pe, {
              analyticsId: te,
              adsenseId: Bn,
              heroVersion: di,
              appJsVersion: Rs,
              appCssVersion: Nn
            }),
            _ = G => G === "program" ? me : G === "poets" || G === "manifest" ? na : Ft === null || Ft.includes(G),
            tt = new TextEncoder(),
            P = [...Us.filter(G => _(G.group)).map(G => ({
              name: G.name,
              label: G.label,
              hash: G.hash,
              bytes: tt.encode(G.content)
            })), ...(me && ga ? [{
              name: "app.js",
              label: "網站程式（與 Muse 版同一套，含背景音樂）",
              hash: Rs,
              bytes: tt.encode(ga.appJs)
            }, {
              name: "app.css",
              label: "網站樣式（與 Muse 版同一套）",
              hash: Nn,
              bytes: tt.encode(ga.appCss)
            }] : []), ...(me && Dn && di ? [{
              name: "hero.webp",
              label: "首頁水墨山水圖",
              hash: di,
              bytes: Dn
            }] : [])],
            he = G => G === "index.html" ? 0 : G === "app.js" ? 1 : G === "app.css" ? 2 : G === "hero.webp" ? 3 : G === "ads.txt" ? 4 : 5;
          if (P.sort((G, Qa) => he(G.name) - he(Qa.name)), O === "readme") return p("產生發布說明…"), Ey("README-發布說明.md", wy(pe, te, P, Bn), "text/markdown;charset=utf-8"), {
            kind: O,
            data: pe,
            validGa: te,
            summary: ""
          };
          let ie = {};
          try {
            ie = JSON.parse(localStorage.getItem(_y) ?? "{}");
          } catch {
            ie = {};
          }
          let zt = {};
          try {
            zt = (await L.getSiteSettings({
              adminToken: t
            })).exportHashes;
          } catch {
            zt = {};
          }
          let wt = {
              ...ie,
              ...zt
            },
            _e = G => !(G.name in wt) ? "new" : wt[G.name] !== G.hash ? "changed" : "same";
          for (let G of E.current) URL.revokeObjectURL(G);
          E.current = [];
          let Ka = G => {
              let Qa = URL.createObjectURL(G);
              return E.current.push(Qa), Qa;
            },
            Ve = P.map(G => ({
              name: G.name,
              label: G.label,
              sizeKb: Math.max(1, Math.round(G.bytes.length / 1024)),
              status: _e(G),
              url: Ka(new Blob([G.bytes], {
                type: G.name.endsWith(".html") ? "text/html;charset=utf-8" : G.name.endsWith(".css") ? "text/css;charset=utf-8" : G.name.endsWith(".webp") ? "image/webp" : G.name.endsWith(".txt") ? "text/plain;charset=utf-8" : "text/javascript;charset=utf-8"
              }))
            })),
            Jt = P.filter(G => _e(G) !== "same"),
            kn = Ka(yf(P)),
            jo = Jt.length > 0 && Jt.length < P.length ? Ka(yf(Jt)) : null,
            Qy = {
              ...wt,
              ...Object.fromEntries(P.map(G => [G.name, G.hash]))
            };
          localStorage.setItem(_y, JSON.stringify(Qy));
          try {
            await L.saveExportHashes({
              adminToken: t,
              hashes: Object.fromEntries(P.map(G => [G.name, G.hash]))
            });
          } catch {}
          S({
            files: Ve,
            zipAllUrl: kn,
            zipChangedUrl: jo,
            changedCount: Jt.length,
            at: new Date().toLocaleTimeString("zh-TW", {
              hour12: !1
            })
          }), p("開始下載…");
          let dl = document.createElement("a");
          __tunnel.setUrlProp(dl, "href", kn), dl.download = "poetry-cool-site.zip", document.body.appendChild(dl), dl.click(), dl.remove();
          let Yy = Math.max(1, Math.round(P.reduce((G, Qa) => G + Qa.bytes.length, 0) / 1024)),
            _f = Ft === null || Ft.length === U.length,
            Ko = [];
          if (me) Ko.push("程式");
          if (na) Ko.push(_f ? `全部朝代資料（${pe.poems.length} 首）` : `${(Ft ?? []).join("、")}資料（${pe.poems.filter(G => (Ft ?? []).includes(G.dynasty || "未分類")).length} 首，詩人資料與資料清單自動附上）`);
          let Vy = `已打包 ${P.length} 個檔案（共約 ${Yy} KB，範圍：${Ko.join("＋")}）並開始下載 ZIP` + (me ? (te ? `，已嵌入訪客統計（${te}）` : "，未嵌入訪客統計（填評估 ID 後勾選程式重新打包即可加入）") + (Bn ? `，已嵌入 AdSense 程式碼片段（${Bn}）並附 ads.txt` : "，未嵌入 AdSense（填發布商 ID 後勾選程式重新打包即可加入）") : "") + "。解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄，記得按 Commit changes" + (na && !_f ? "；未勾選的朝代維持線上現有檔案、不受影響" : "") + (me && Bn ? "；等一兩分鐘部署完成後，回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。" : "。");
          return {
            kind: O,
            data: pe,
            validGa: te,
            summary: Vy
          };
        } finally {
          clearInterval(ha), p("");
        }
      },
      onSuccess: ({
        kind: O,
        summary: lt
      }) => {
        b(""), x(O === "site" ? lt : O === "json" ? "已產生資料備份 JSON 並開始下載（留著備查即可，不必上傳）。" : "已產生發布說明並開始下載。");
      },
      onError: O => {
        x(""), b(`打包失敗：${O.message}`);
      }
    }),
    Ut = e.trim() !== "" && !cl(e),
    Ye = r.trim() !== "" && !oi(r);
  return v("section", {
    className: `${Os} space-y-3`,
    children: [o("h2", {
      className: "font-poem text-lg font-bold",
      children: "GitHub Pages 發布"
    }), v("p", {
      className: "text-sm leading-relaxed text-[var(--dim)]",
      children: ["把目前已發布的詩詞打包成靜態網站檔案（ZIP）：程式與 Muse 版同一套（", o("code", {
        children: "index.html"
      }), "、", o("code", {
        children: "app.js"
      }), "、", o("code", {
        children: "app.css"
      }), "，含背景音樂），詩詞資料依朝代分檔（同一朝代每 200 首一個檔），另有詩人資料、資料清單與首頁水墨圖；草稿不會匯出。在下方「打包範圍」勾選這次要打包的項目，解壓縮後把 ZIP 裡的檔案上傳到 GitHub 倉庫根目錄即可發布，網址不變。第一次發布請全選。"]
    }), v("ol", {
      className: "list-decimal space-y-1 pl-5 text-sm leading-relaxed",
      children: [o("li", {
        children: "在 GitHub 建立倉庫，名稱建議用「你的帳號.github.io」（個人站根目錄，網址就是 https://你的帳號.github.io/，之後 Google 廣告的 ads.txt 也能放根目錄）。"
      }), o("li", {
        children: "在下方勾選打包範圍（第一次請全選），下載 ZIP 解壓縮，把檔案上傳到倉庫根目錄（Add file → Upload files，可一次選多個檔案）。"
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
        className: `${Cy} mt-1 max-w-xs`,
        placeholder: "例如 G-XXXXXXXXXX 或 GTM-XXXXXXX",
        value: e,
        onChange: O => Qe(O.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的網站嵌入訪客統計（總累積、日／月／年訪客、即時在線、停留時間、熱門詩詞都可在 Google Analytics 後台看）；G- 開頭與 GTM- 開頭都可以。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", n === "saving" && "儲存中…", n === "saved" && !Ut && "已記住 ✓", n === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), Ut && o("span", {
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
        className: `${Cy} mt-1 max-w-xs`,
        placeholder: "例如 ca-pub-XXXXXXXXXXXXXXXX",
        value: r,
        onChange: O => xt(O.target.value)
      }), v("p", {
        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
        children: ["填了會在打包的 index.html 嵌入 AdSense 程式碼片段（驗證網站擁有權用），並多產出一個 ads.txt 授權宣告檔，一起上傳到倉庫根目錄；上傳部署後回 AdSense 後台勾選「我已加入這段程式碼」按「驗證」。也可以直接貼上 AdSense 給的整段程式碼片段，會自動抓出 ID。ID 會存在後台設定裡，下次打開自動帶入，不用重打。留空則不嵌入。", d === "saving" && "儲存中…", d === "saved" && !Ye && "已記住 ✓", d === "error" && o("span", {
          className: "text-[var(--accent)]",
          children: "儲存失敗，請檢查網路後再改一次 ID。"
        }), Ye && o("span", {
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
        }), v("label", {
          className: "ml-auto flex cursor-pointer items-center gap-2 text-sm",
          children: [o("input", {
            type: "checkbox",
            className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
            checked: vt,
            ref: O => {
              if (O) O.indeterminate = !vt && !it;
            },
            onChange: H,
            "aria-label": "全選或全不選打包範圍"
          }), "全選／全不選"]
        })]
      }), v("label", {
        className: "flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border)] px-3 py-2.5",
        children: [o("input", {
          type: "checkbox",
          className: "mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]",
          checked: k,
          onChange: O => z(O.target.checked)
        }), v("span", {
          className: "min-w-0",
          children: [o("span", {
            className: "font-poem font-bold",
            children: "程式"
          }), o("span", {
            className: "mt-0.5 block text-xs leading-relaxed text-[var(--dim)]",
            children: "index.html、app.js、app.css（與 Muse 版同一套程式，含版面、搜尋與背景音樂）、首頁水墨圖，以及上方訪客統計 ID、AdSense ID 與 ads.txt。程式或 ID 有異動時勾選納入打包。"
          })]
        })]
      }), v("div", {
        children: [v("p", {
          className: "text-sm font-medium",
          children: ["年代資料", o("span", {
            className: "ml-2 text-xs font-normal text-[var(--dim)]",
            children: "勾選的朝代才會納入打包資料"
          })]
        }), j.isPending && !j.data ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "讀取朝代清單中…（預設全部朝代都勾選）"
        }) : j.isError && !j.data ? v("p", {
          className: "mt-2 text-sm text-[var(--accent)]",
          children: ["朝代清單讀取失敗，這次打包會納入全部朝代資料；", o("button", {
            type: "button",
            className: "underline underline-offset-4",
            onClick: () => void j.refetch(),
            children: "重新讀取清單"
          })]
        }) : U.length === 0 ? o("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "目前還沒有已發布的詩詞。"
        }) : o("div", {
          className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
          children: U.map(O => {
            let lt = !M.has(O.key);
            return v("label", {
              className: `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${lt ? "border-[var(--accent)]/60 bg-[var(--surface-2)]/60" : "border-[var(--border)]"}`,
              children: [o("input", {
                type: "checkbox",
                className: "h-4 w-4 shrink-0 accent-[var(--accent)]",
                checked: lt,
                onChange: ha => D(O.key, ha.target.checked)
              }), o("span", {
                className: "font-poem font-bold",
                children: O.key
              }), v("span", {
                className: "ml-auto shrink-0 text-xs text-[var(--dim)]",
                children: [O.published, " 首"]
              })]
            }, O.key);
          })
        }), o("p", {
          className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
          children: "勾選任一朝代時，詩人資料與資料清單會自動一併打包；清單記錄全站資料檔，只上傳部分朝代，其他朝代維持線上現有檔案、不受影響。打包時一律讀取最新資料。"
        })]
      }), o("p", {
        className: "text-sm",
        role: "status",
        children: it ? o("span", {
          className: "text-[var(--accent)]",
          children: "尚未勾選任何項目，請至少勾選一項再打包。"
        }) : v($t, {
          children: ["目前勾選：", [k ? "程式" : null, Z === null ? "全部朝代資料" : Tt > 0 ? `${Tt} 個朝代（共 ${ne} 首）` : null].filter(Boolean).join("＋")]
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
        className: w8,
        disabled: gt.isPending || it,
        onClick: () => gt.mutate("site"),
        children: gt.isPending ? "打包中…" : "下載打包 ZIP（上傳 GitHub 用）"
      }), o("button", {
        type: "button",
        className: bf,
        disabled: gt.isPending || it,
        onClick: () => gt.mutate("readme"),
        children: "下載發布說明"
      }), o("button", {
        type: "button",
        className: bf,
        disabled: gt.isPending,
        onClick: () => gt.mutate("json"),
        children: "下載資料備份 JSON"
      })]
    }), gt.isPending && v("p", {
      role: "status",
      className: "text-sm text-[var(--dim)]",
      children: [u || "打包中…", y >= 3 && `（已等待 ${y} 秒；資料分批讀取，單批卡住會自動重試，請稍候）`]
    }), C && !gt.isPending && v("div", {
      className: "space-y-2",
      children: [v("p", {
        className: "text-sm",
        children: [C.at, " 打包的檔案（下載沒有自動開始？", o("a", {
          href: C.zipAllUrl,
          download: "poetry-cool-site.zip",
          className: "font-medium text-[var(--accent)] underline underline-offset-4",
          children: "點這裡下載 ZIP"
        }), "）", C.zipChangedUrl && v($t, {
          children: ["；只想傳異動的 ", C.changedCount, " 個檔案：", o("a", {
            href: C.zipChangedUrl,
            download: "poetry-cool-changed.zip",
            className: "font-medium text-[var(--accent)] underline underline-offset-4",
            children: "下載異動檔 ZIP"
          })]
        })]
      }), o("ul", {
        className: "divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]",
        children: C.files.map(O => v("li", {
          className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-3 py-2 text-sm",
          children: [o("a", {
            href: O.url,
            download: O.name,
            className: "font-mono font-medium text-[var(--accent)] underline-offset-4 hover:underline",
            children: O.name
          }), v("span", {
            className: "text-[var(--dim)]",
            children: [O.label, "・約 ", O.sizeKb, " KB"]
          }), o("span", {
            className: `ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs ${O.status !== "same" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`,
            children: O.status === "new" ? "首次打包・請上傳" : O.status === "changed" ? "本次異動・請上傳" : "未變・可不傳"
          })]
        }, O.name))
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
function Ny({
  adminToken: t,
  onOpenPoem: e
}) {
  let a = mt({
    queryKey: ["dashboard", t],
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
        className: `${bf} ml-auto`,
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
    }) : a.data ? o(_8, {
      data: a.data,
      onOpenPoem: e
    }) : null]
  });
}
var xf = kt ? "poetry-cool-favorites-v1" : "shiciku-favorites-v1",
  Oy = 500,
  Ty = 200,
  Af = {
    poemIds: [],
    poetNames: []
  };
function ky() {
  try {
    let t = localStorage.getItem(xf);
    if (!t) return Af;
    let e = JSON.parse(t);
    if (typeof e !== "object" || e === null) return Af;
    let a = e,
      n = Array.isArray(a.poems) ? [...new Set(a.poems.filter(l => typeof l === "number" && Number.isInteger(l) && l > 0))].slice(0, Oy) : [],
      i = Array.isArray(a.poets) ? [...new Set(a.poets.filter(l => typeof l === "string" && l.trim() !== ""))].slice(0, Ty) : [];
    return {
      poemIds: n,
      poetNames: i
    };
  } catch {
    return Af;
  }
}
var My = va(null);
function zy({
  children: t
}) {
  let [e, a] = T(ky);
  et(() => {
    try {
      localStorage.setItem(xf, JSON.stringify({
        poems: e.poemIds,
        poets: e.poetNames
      }));
    } catch {}
  }, [e]), et(() => {
    let d = m => {
      if (m.key === xf) a(ky());
    };
    return window.addEventListener("storage", d), () => window.removeEventListener("storage", d);
  }, []);
  let n = Ne(d => {
      a(m => ({
        ...m,
        poemIds: m.poemIds.includes(d) ? m.poemIds.filter(h => h !== d) : [d, ...m.poemIds].slice(0, Oy)
      }));
    }, []),
    i = Ne(d => {
      a(m => ({
        ...m,
        poetNames: m.poetNames.includes(d) ? m.poetNames.filter(h => h !== d) : [d, ...m.poetNames].slice(0, Ty)
      }));
    }, []),
    l = Ne(d => {
      a(m => ({
        ...m,
        poemIds: m.poemIds.filter(h => h !== d)
      }));
    }, []),
    s = Ne(d => {
      a(m => ({
        ...m,
        poetNames: m.poetNames.filter(h => h !== d)
      }));
    }, []),
    r = Ne((d, m) => {
      a(h => ({
        poemIds: h.poemIds.filter(f => d.has(f)),
        poetNames: h.poetNames.filter(f => m.has(f))
      }));
    }, []),
    c = Tn(() => ({
      ...e,
      isPoemFavorite: d => e.poemIds.includes(d),
      isPoetFavorite: d => e.poetNames.includes(d),
      togglePoem: n,
      togglePoet: i,
      removePoem: l,
      removePoet: s,
      pruneMissing: r
    }), [e, n, i, l, s, r]);
  return o(My.Provider, {
    value: c,
    children: t
  });
}
function Ts() {
  let t = ya(My);
  if (!t) throw Error("useFavorites 必須在 FavoritesProvider 內使用");
  return t;
}
function wf({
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
function Gy({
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
    children: o(wf, {
      active: t,
      className: n
    })
  });
}
function Cf({
  poemId: t,
  title: e,
  iconClassName: a
}) {
  let {
    isPoemFavorite: n,
    togglePoem: i
  } = Ts();
  return o(Gy, {
    active: n(t),
    itemLabel: `《${e}》`,
    onToggle: () => i(t),
    iconClassName: a
  });
}
function Ho({
  name: t,
  iconClassName: e
}) {
  let {
    isPoetFavorite: a,
    togglePoet: n
  } = Ts();
  return o(Gy, {
    active: a(t),
    itemLabel: t,
    onToggle: () => n(t),
    iconClassName: e
  });
}
oc((t, e) => `操作失敗：${e}`);
var D8 = {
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
  Sf = "shiciku-admin-token";
function Ry(t) {
  return new Date(t).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  });
}
function Ef({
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
  return o($t, {
    children: a
  });
}
function Wt({
  children: t,
  tone: e
}) {
  return o("span", {
    className: `inline-flex max-w-full items-center rounded-full border px-2 py-0.5 text-xs leading-snug tracking-normal [overflow-wrap:anywhere] ${e === "accent" ? "text-[var(--accent)] border-[var(--accent)]" : e === "gold" ? "text-[var(--gold)] border-[var(--gold)]" : "text-[var(--dim)] border-[var(--border)]"}`,
    children: t
  });
}
function ul({
  poem: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i,
  showFavorite: l = !0
}) {
  let s = v("button", {
    type: "button",
    onClick: () => e(t.id),
    className: "min-w-0 flex-1 text-left",
    "aria-label": `開啟《${t.title}》`,
    children: [v("div", {
      className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
      children: [o("span", {
        className: "font-poem min-w-0 text-lg font-bold text-[var(--text)] [overflow-wrap:anywhere]",
        children: t.title
      }), v("span", {
        className: "text-sm text-[var(--dim)]",
        children: [t.dynasty ? `${t.dynasty} · ` : "", t.poet]
      }), t.status === "draft" && o(Wt, {
        tone: "accent",
        children: "草稿"
      })]
    }), t.excerpt && o("p", {
      className: "font-poem mt-1 truncate text-sm text-[var(--dim)]",
      children: t.excerpt
    }), v("div", {
      className: "mt-1.5 flex flex-wrap gap-1.5",
      children: [t.genre && o(Wt, {
        children: t.genre
      }), t.hasTranslation ? o(Wt, {
        tone: "gold",
        children: "自行維護譯文"
      }) : t.hasAiTranslation ? o(Wt, {
        tone: "gold",
        children: "AI 譯文"
      }) : o(Wt, {
        children: "尚無譯文"
      })]
    })]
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
      children: [o(Cf, {
        poemId: t.id,
        title: t.title
      }), a]
    })]
  });
}
function Ly({
  poet: t,
  onOpen: e,
  trailing: a,
  rowId: n,
  highlighted: i
}) {
  return v("div", {
    id: n,
    className: `flex items-start gap-1 border-b border-[var(--border)] py-3 transition-colors duration-700 ${i ? "rounded-[var(--radius)] bg-[var(--accent)]/10 px-2" : ""}`,
    children: [v("button", {
      type: "button",
      onClick: () => e(t.name),
      className: "min-w-0 flex-1 text-left",
      "aria-label": `查看詩人 ${t.name}`,
      children: [v("div", {
        className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
        children: [o("span", {
          className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
          children: t.name
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: [t.dynasty || "朝代未分類", " · ", La(t.gender)]
        })]
      }), t.note && o("p", {
        className: "mt-1 line-clamp-2 text-sm break-words text-[var(--dim)]",
        children: t.note
      })]
    }), v("div", {
      className: "flex shrink-0 flex-col items-end gap-1",
      children: [v("div", {
        className: "flex items-center gap-1",
        children: [v("span", {
          className: "rounded-full border border-[var(--gold)] px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-[var(--gold)]",
          children: ["收錄 ", t.poemCount, " 首"]
        }), o(Ho, {
          name: t.name
        })]
      }), a]
    })]
  });
}
function En(t, e) {
  let [a, n] = T(!1),
    i = Ct(null);
  return et(() => {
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
function fe() {
  return o("p", {
    className: "py-10 text-center text-sm text-[var(--dim)]",
    children: "載入中…"
  });
}
function Ot({
  message: t
}) {
  return o("div", {
    role: "alert",
    className: "rounded-[var(--radius)] border border-[var(--accent)] px-4 py-3 text-sm text-[var(--accent)]",
    children: t
  });
}
var ht = "w-full min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--dim)]",
  jt = "mb-1 block text-sm leading-snug font-medium text-[var(--text)] [overflow-wrap:anywhere]",
  Uy = "mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2",
  Rt = "rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 font-medium text-[var(--on-accent)] disabled:opacity-50",
  I = "rounded-[var(--radius)] border border-[var(--border)] px-3 py-2 text-sm leading-snug text-[var(--text)] [overflow-wrap:anywhere] disabled:opacity-50",
  N8 = "rounded-[var(--radius)] border border-[var(--ink-panel-text)]/40 bg-[var(--ink-panel-text)]/10 px-3 py-2 text-sm leading-snug text-[var(--ink-panel-text)] [overflow-wrap:anywhere] disabled:opacity-50",
  qo = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/70 p-4",
  Ms = "font-poem text-sm font-bold tracking-[0.3em] text-[var(--gold)]",
  ea = "overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]",
  pa = "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-3",
  aa = "px-4 [&>button:last-child]:border-b-0 [&>div:last-child]:border-b-0",
  Lo = t => `rounded-full border px-[0.9rem] py-[0.4rem] text-[0.92rem] leading-snug ${t ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`,
  Bf = "ml-1.5 text-xs opacity-75";
function Gs({
  label: t,
  confirmLabel: e,
  ariaLabel: a,
  className: n,
  disabled: i,
  onConfirm: l
}) {
  let [s, r] = T(!1);
  return et(() => {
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
function zs({
  id: t,
  label: e,
  value: a,
  onChange: n,
  autoComplete: i,
  fieldProps: l
}) {
  let [s, r] = T(!1);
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
        className: `${ht} pr-12`,
        autoComplete: i,
        value: a,
        onChange: c => n(_s(c.target.value))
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
          children: s ? v($t, {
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
          }) : v($t, {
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
function k8(t) {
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
function Fy(t) {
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
function O8(t) {
  switch (t?.kind) {
    case "favorites":
      return "← 回我的最愛";
    case "detail":
      return `← 回《${t.title}》`;
    default:
      return "← 回詩人列表";
  }
}
function T8(t) {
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
function Hy(t) {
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
function M8(t) {
  switch (t.kind) {
    case "home":
      return "詩詞酷 Poetry Cool";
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
function jy() {
  return o(zy, {
    children: o(z8, {})
  });
}
function z8() {
  let {
      poemIds: t,
      poetNames: e
    } = Ts(),
    a = t.length + e.length,
    [n, i] = T(() => kt ? Hy(window.location.hash) : {
      kind: "home"
    }),
    [l, s] = T({
      draft: "",
      filters: ""
    }),
    [r, c] = T({
      mode: "dynasty",
      selected: ""
    }),
    [d, m] = T({
      selected: void 0
    }),
    [h, f] = T({
      selected: ""
    }),
    [g, x] = T(null),
    [A, b] = T(null),
    [u, p] = T("poems"),
    [y, w] = T(D8),
    [C, S] = T(null),
    [E, k] = T(() => kt ? "" : localStorage.getItem(Sf) ?? ""),
    z = D => {
      if (k(D), D) localStorage.setItem(Sf, D);else localStorage.removeItem(Sf);
    },
    M = mt({
      queryKey: ["site-counts"],
      queryFn: async () => {
        let [D, H] = await Promise.all([Pe.listPoems({
          keyword: "",
          genre: "",
          dynasty: "",
          gender: "",
          status: "all",
          translationSource: "all",
          sort: "updated",
          limit: 1,
          adminToken: ""
        }), Pe.listPoets({
          adminToken: ""
        })]);
        return {
          poems: D.total,
          poets: H.poets.filter(Mt => Mt.poemCount > 0).length
        };
      },
      staleTime: 300000
    }),
    R = Ct(!1);
  et(() => {
    if (!kt) return;
    let D = () => {
      if (R.current) {
        R.current = !1;
        return;
      }
      x(null), b(null), i(Hy(window.location.hash));
    };
    return window.addEventListener("hashchange", D), () => window.removeEventListener("hashchange", D);
  }, []), et(() => {
    if (!kt) return;
    let D = T8(n);
    if (D && window.location.hash !== D && !(n.kind === "home" && window.location.hash === "")) R.current = !0, window.location.hash = D;
    let H = M8(n);
    if (H) document.title = H, hf(H);
    if (g === null && A === null) window.scrollTo(0, 0);
  }, [n]);
  let j = [{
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
    }, ...(kt ? [] : [{
      kind: "admin",
      label: "後台維護",
      shortLabel: "後台"
    }])],
    U = n.kind === "poet" ? n.back?.kind === "favorites" ? "favorites" : n.back?.kind === "detail" ? n.back.fromAdmin ? "admin" : Fy(n.back.returnTo) : "poets" : n.kind === "detail" ? n.fromAdmin ? "admin" : Fy(n.returnTo) : n.kind === "edit" ? "admin" : n.kind,
    Z = () => {
      x(null), b(null);
    },
    Tt = (D, H) => {
      Z(), i({
        kind: "detail",
        id: D,
        returnTo: H
      });
    },
    ne = (D, H) => {
      switch (x(D), b(null), H?.kind) {
        case "poet":
          i({
            kind: "poet",
            name: H.name,
            back: H.poetBack
          });
          break;
        case "strokes":
          m(Mt => ({
            ...Mt,
            selected: H.strokes
          })), i({
            kind: "strokes"
          });
          break;
        case "genres":
          f({
            selected: H.genre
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
    vt = (D, H) => {
      if (H?.kind === "detail") Z(), i({
        kind: "detail",
        id: H.id,
        returnTo: H.returnTo,
        fromAdmin: H.fromAdmin
      });else if (H?.kind === "favorites") x(null), b(D), i({
        kind: "favorites"
      });else x(null), b(D), i({
        kind: "poets"
      });
    },
    it = (D, H, Mt) => {
      if (p("poems"), S(Mt ?? null), D && y.mode === "poets") w({
        ...y,
        selectedPoet: D,
        selectedDynasty: H ?? ""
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
          className: "font-poem mr-1 hidden shrink-0 text-lg font-black tracking-wide sm:block",
          children: ["詩詞", o("span", {
            className: "text-[var(--accent)]",
            children: "酷"
          })]
        }), j.map(D => v("button", {
          type: "button",
          onClick: () => {
            S(null), Z(), i({
              kind: D.kind
            });
          },
          "aria-label": D.label,
          "aria-current": U === D.kind ? "page" : void 0,
          className: `inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap sm:px-3 ${U === D.kind ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]" : "text-[var(--dim)]"}`,
          children: [D.kind === "favorites" && o(wf, {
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
            className: `rounded-full px-1.5 text-xs font-medium ${U === D.kind ? "bg-[var(--on-accent)]/25 text-[var(--on-accent)]" : "bg-[var(--accent)]/12 text-[var(--accent)]"}`,
            children: a
          })]
        }, D.kind)), o("span", {
          className: "ml-auto hidden shrink-0 pl-3 text-xs tracking-[0.3em] whitespace-nowrap text-[var(--gold)] xl:block",
          children: "POETRY COOL"
        })]
      })
    }), v("main", {
      className: "mx-auto max-w-5xl px-4 pb-16",
      children: [n.kind === "home" && o(G8, {
        adminToken: E,
        state: l,
        setState: s,
        highlightPoemId: g,
        onOpenPoem: (D, H) => Tt(D, {
          kind: "home",
          searching: H
        })
      }), n.kind === "poets" && o(R8, {
        adminToken: E,
        state: r,
        setState: c,
        highlightPoetName: A,
        onOpenPoet: D => {
          Z(), i({
            kind: "poet",
            name: D,
            back: {
              kind: "poets"
            }
          });
        }
      }), n.kind === "poet" && o(U8, {
        name: n.name,
        adminToken: E,
        highlightPoemId: g,
        onOpenPoem: D => Tt(D, {
          kind: "poet",
          name: n.name,
          poetBack: n.back
        }),
        onBack: () => vt(n.name, n.back),
        backLabel: O8(n.back)
      }), n.kind === "strokes" && o(F8, {
        adminToken: E,
        state: d,
        setState: m,
        highlightPoemId: g,
        onOpenPoem: (D, H) => Tt(D, {
          kind: "strokes",
          strokes: H
        })
      }), n.kind === "genres" && o(H8, {
        adminToken: E,
        state: h,
        setState: f,
        highlightPoemId: g,
        onOpenPoem: (D, H) => Tt(D, {
          kind: "genres",
          genre: H
        })
      }), n.kind === "favorites" && o(q8, {
        adminToken: E,
        highlightPoemId: g,
        highlightPoetName: A,
        onOpenPoem: D => Tt(D, {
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
      }), n.kind === "detail" && o(j8, {
        id: n.id,
        adminToken: E,
        onOpenPoet: (D, H) => {
          Z(), i({
            kind: "poet",
            name: D,
            back: {
              kind: "detail",
              id: n.id,
              title: H,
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
        onBack: () => ne(n.id, n.returnTo),
        backLabel: k8(n.returnTo),
        showHomeButton: n.returnTo !== void 0 && n.returnTo.kind !== "home",
        onBackHome: () => {
          Z(), i({
            kind: "home"
          });
        },
        onBackToAdmin: n.fromAdmin ? (D, H, Mt) => it(D, H, Mt) : void 0,
        backToAdminMode: y.mode
      }), n.kind === "about" && o(L8, {
        onBackHome: () => {
          Z(), i({
            kind: "home"
          });
        }
      }), n.kind === "admin" && o(K8, {
        adminToken: E,
        setAdminToken: z,
        tab: u,
        setTab: p,
        poemsState: y,
        setPoemsState: w,
        highlightPoemId: C,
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
      }), n.kind === "edit" && o(J8, {
        id: n.id,
        adminToken: E,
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
          href: pf,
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
      }), M.data && v("p", {
        className: "mt-4 text-center text-sm text-[var(--dim)]",
        children: ["詩詞酷 Poetry Cool · 共收錄 ", M.data.poems, " 首詩・", M.data.poets, " 位詩人"]
      })]
    }), o(hy, {})]
  });
}
function G8({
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
    m = s.trim() !== "",
    h = mt({
      queryKey: ["poems", "home", s, t],
      queryFn: () => Pe.listPoems({
        keyword: s,
        genre: "",
        dynasty: "",
        gender: "",
        status: "all",
        sort: m ? "stroke" : "updated",
        limit: m ? 500 : 10,
        adminToken: t
      })
    }),
    f = A => {
      A.preventDefault(), d(l);
    },
    g = () => {
      c(""), d("");
    },
    x = En(n === null ? null : `poem-row-${n}`, h.data);
  return v("div", {
    children: [v("section", {
      className: "relative mt-6 overflow-hidden rounded-[calc(var(--radius)*1.5)] border border-[var(--ink-panel)] bg-[var(--ink-panel)] px-5 py-6 text-[var(--ink-panel-text)] shadow-[0_10px_30px_rgba(28,43,36,0.25)] sm:px-7 lg:flex lg:min-h-[13.5rem] lg:flex-col lg:justify-center",
      children: [mf && o("img", {
        src: mf,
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
          onSubmit: f,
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
              className: `${ht} min-w-0 flex-1`,
              placeholder: "詩名、詩人或詩句關鍵字，如：明月、李白",
              value: l,
              onChange: A => c(_s(A.target.value))
            }), o("button", {
              type: "submit",
              className: `${Rt} shrink-0 whitespace-nowrap`,
              children: "搜尋"
            }), m && o("button", {
              type: "button",
              className: `${N8} shrink-0 whitespace-nowrap`,
              onClick: g,
              children: "清除查詢"
            })]
          })
        })]
      })]
    }), v("section", {
      className: `${ea} mt-6`,
      "aria-label": m ? "查詢結果" : "最新更新",
      children: [v("div", {
        className: pa,
        children: [o("h2", {
          className: "font-poem text-xl font-bold",
          children: m ? "查詢結果" : "最新更新"
        }), h.data && o("span", {
          className: "text-sm text-[var(--dim)]",
          children: m ? `共 ${h.data.total} 首` : `共 ${h.data.total} 首，顯示最新更新的 ${h.data.poems.length} 首`
        })]
      }), h.isPending && o(fe, {}), h.error && o("div", {
        className: "px-4 py-4",
        children: o(Ot, {
          message: `載入失敗：${h.error.message}`
        })
      }), h.data && h.data.poems.length === 0 && o("div", {
        className: "px-4 py-4",
        children: o(ta, {
          children: m ? "查不到符合的詩，換個關鍵字或放寬條件試試。" : kt ? "目前還沒有詩。" : "目前還沒有詩，到「後台維護」新增第一首吧。"
        })
      }), o("div", {
        className: aa,
        children: h.data?.poems.map(A => o(ul, {
          poem: A,
          onOpen: b => i(b, m),
          rowId: `poem-row-${A.id}`,
          highlighted: x && A.id === n
        }, A.id))
      }), !m && h.data && h.data.total > 10 && o("p", {
        className: "border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--dim)]",
        children: "可用上方搜尋，或詩人列表、筆畫檢索、種類瀏覽找其他作品。"
      })]
    })]
  });
}
function R8({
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
    m = mt({
      queryKey: ["poets", t],
      queryFn: () => Pe.listPoets({
        adminToken: t
      })
    }),
    h = Tn(() => m.data?.poets ?? [], [m.data]),
    f = Tn(() => {
      if (l === "dynasty") {
        let b = $e.filter(p => h.some(y => y.dynasty === p)),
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
        label: La(b),
        count: h.filter(u => u.gender === b).length,
        poems: h.filter(u => u.gender === b).reduce((u, p) => u + p.poemCount, 0)
      })).filter(b => b.count > 0);
    }, [l, h]),
    g = f.some(b => b.key === s) ? s : f[0]?.key ?? "",
    x = h.filter(b => l === "dynasty" ? b.dynasty === g : b.gender === g).sort((b, u) => {
      let p = b.strokes ?? 999,
        y = u.strokes ?? 999;
      return p !== y ? p - y : b.name.localeCompare(u.name, "zh-Hant");
    }),
    A = En(n === null ? null : `poet-row-${n}`, m.data);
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
        className: Lo(l === b),
        children: u
      }, b))
    }), m.isPending && o(fe, {}), m.error && o("div", {
      className: "mt-3",
      children: o(Ot, {
        message: `載入失敗：${m.error.message}`
      })
    }), m.data && h.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩人資料。"
      })
    }), f.length > 0 && o("div", {
      className: "mt-3 flex flex-wrap gap-2",
      children: f.map(b => v("button", {
        type: "button",
        onClick: () => d(b.key),
        "aria-pressed": g === b.key,
        className: Lo(g === b.key),
        children: [b.label, v("span", {
          className: Bf,
          children: [b.count, " 位・", b.poems, " 首"]
        })]
      }, b.key || "unknown"))
    }), f.length > 0 && v("div", {
      className: `${ea} mt-5`,
      children: [v("div", {
        className: pa,
        children: [v("h2", {
          className: "font-poem text-lg font-bold",
          children: [f.find(b => b.key === g)?.label ?? "", l === "dynasty" ? "詩人" : ""]
        }), v("span", {
          className: "text-sm text-[var(--dim)]",
          children: ["共 ", x.length, " 位 · 收錄", " ", x.reduce((b, u) => b + u.poemCount, 0), " 首"]
        })]
      }), o("div", {
        className: aa,
        children: x.map(b => o(Ly, {
          poet: b,
          onOpen: i,
          rowId: `poet-row-${b.name}`,
          highlighted: A && b.name === n
        }, b.name))
      })]
    })]
  });
}
function U8({
  name: t,
  adminToken: e,
  highlightPoemId: a,
  onOpenPoem: n,
  onBack: i,
  backLabel: l = "← 回詩人列表"
}) {
  let s = mt({
      queryKey: ["poet", t, e],
      queryFn: () => Pe.getPoet({
        name: t,
        adminToken: e
      })
    }),
    r = En(a === null ? null : `poem-row-${a}`, s.data);
  return v("section", {
    className: "py-6",
    children: [o("button", {
      type: "button",
      className: I,
      onClick: i,
      children: l
    }), s.isPending && o(fe, {}), s.error && o("div", {
      className: "mt-4",
      children: o(Ot, {
        message: s.error.message
      })
    }), s.data && v($t, {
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
            }), o(Ho, {
              name: s.data.poet.name,
              iconClassName: "h-6 w-6"
            })]
          }), v("div", {
            className: "mt-2 flex flex-wrap gap-1.5",
            children: [o(Wt, {
              children: s.data.poet.dynasty || "朝代未分類"
            }), o(Wt, {
              children: La(s.data.poet.gender)
            }), v(Wt, {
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
          children: s.data.poems.map(c => o(ul, {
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
function F8({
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
    r = mt({
      queryKey: ["strokes", t],
      queryFn: () => Pe.browseStrokes({
        adminToken: t
      })
    }),
    c = r.data?.groups ?? [],
    d = c.find(h => h.strokes === l) ?? c[0] ?? null,
    m = En(n === null ? null : `poem-row-${n}`, r.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "首字筆畫檢索"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "依詩名第一個字的筆畫數找詩，例如《靜夜思》首字「靜」16 畫。"
    }), r.isPending && o(fe, {}), r.error && o(Ot, {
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
        className: Lo(d?.strokes === h.strokes),
        children: [h.strokes === null ? "未知筆畫" : `${h.strokes} 畫`, v("span", {
          className: Bf,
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
        children: d.poems.map(h => o(ul, {
          poem: h,
          onOpen: f => i(f, d.strokes),
          rowId: `poem-row-${h.id}`,
          highlighted: m && h.id === n
        }, h.id))
      })]
    })]
  });
}
function H8({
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
    r = mt({
      queryKey: ["genres", t],
      queryFn: () => Pe.listGenres({
        adminToken: t
      })
    }),
    c = r.data?.genres ?? [],
    d = c.find(h => h.genre === l) ?? c[0] ?? null,
    m = En(n === null ? null : `poem-row-${n}`, r.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "依種類瀏覽"
    }), o("p", {
      className: "mt-1 text-sm text-[var(--dim)]",
      children: "五言絕句、七言律詩、現代詩……先選種類，再看該種類的作品。"
    }), r.isPending && o(fe, {}), r.error && o(Ot, {
      message: `載入失敗：${r.error.message}`
    }), r.data && c.length === 0 && o("div", {
      className: "mt-4",
      children: o(ta, {
        children: "目前還沒有詩。"
      })
    }), c.length > 0 && v($t, {
      children: [o("div", {
        className: "mt-4 flex flex-wrap gap-2",
        children: c.map(h => v("button", {
          type: "button",
          onClick: () => s(h.genre),
          "aria-pressed": d?.genre === h.genre,
          className: Lo(d?.genre === h.genre),
          children: [h.genre, v("span", {
            className: Bf,
            children: [h.poems.length, " 首"]
          })]
        }, h.genre))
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
          children: d.poems.map(h => o(ul, {
            poem: h,
            onOpen: f => i(f, d.genre),
            rowId: `poem-row-${h.id}`,
            highlighted: m && h.id === n
          }, h.id))
        })]
      })]
    })]
  });
}
function q8({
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
      removePoet: m,
      pruneMissing: h
    } = Ts(),
    f = r.length > 0 || c.length > 0,
    g = mt({
      queryKey: ["favorites", r, c, t],
      queryFn: () => Pe.getFavorites({
        poemIds: r,
        poetNames: c,
        adminToken: t
      }),
      enabled: f,
      placeholderData: Zo
    }),
    x = new Map((g.data?.poems ?? []).map(C => [C.id, C])),
    A = r.map(C => x.get(C)).filter(C => C !== void 0),
    b = new Map((g.data?.poets ?? []).map(C => [C.name, C])),
    u = c.map(C => b.get(C)).filter(C => C !== void 0),
    p = g.data && !g.isFetching ? r.length - A.length + (c.length - u.length) : 0,
    y = En(e === null ? null : `poem-row-${e}`, g.data),
    w = En(a === null ? null : `poet-row-${a}`, g.data);
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black",
      children: "我的最愛"
    }), o("p", {
      className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
      children: "不用帳號，收藏保存在這台裝置的瀏覽器裡；換裝置或清除瀏覽器資料時不會保留。點詩詞或詩人可直接開啟，點愛心或「移除」可取消收藏。"
    }), !f && v("div", {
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
    }), f && g.isPending && o(fe, {}), f && g.error && v("div", {
      className: "mt-4",
      children: [o(Ot, {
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
        onClick: () => h(new Set(A.map(C => C.id)), new Set(u.map(C => C.name))),
        children: "清除這些項目"
      })]
    }), f && g.data && v($t, {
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
          children: A.map(C => o(ul, {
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
          children: u.map(C => o(Ly, {
            poet: C,
            onOpen: i,
            rowId: `poet-row-${C.name}`,
            highlighted: w && C.name === a,
            trailing: o("button", {
              type: "button",
              className: `${I} text-[var(--accent)]`,
              "aria-label": `移除最愛詩人 ${C.name}`,
              onClick: () => m(C.name),
              children: "移除"
            })
          }, C.name))
        })]
      })]
    })]
  });
}
function L8({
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
      children: "詩詞酷 Poetry Cool · 最後更新：2026 年 12 月 30 日"
    }), v("div", {
      className: "mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-5 py-6 sm:px-7",
      children: [o("h2", {
        className: "font-poem mt-8 text-xl font-black text-[var(--text)] first:mt-0",
        children: "本站介紹"
      }), o("p", {
        className: "mt-3 leading-8 text-[var(--text)]/90",
        children: "詩詞酷是一個古詩今詩搜尋網站：可以依詩名、詩人、種類或原文片段搜尋， 也可以依朝代瀏覽詩人、依種類瀏覽作品。每首詩都把原文與白話譯文並排對照， 生僻字附上注音，方便讀者一邊讀原文、一邊對照理解。看到喜歡的詩或詩人， 點愛心就能加入「我的最愛」，不用註冊帳號。"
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
        href: pf,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "鴻雁傳書：有問題或建議，寫信給站長（開啟 Google 表單）",
        className: "mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--on-accent)]",
        children: "鴻雁傳書 · 寫信給站長"
      })]
    })]
  });
}
function j8({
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
  backToAdminMode: m
}) {
  let h = ge(),
    [f, g] = T(20),
    [x, A] = T(!0),
    [b, u] = T(null),
    [p, y] = T(""),
    w = Ct(null);
  et(() => {
    u(null), y("");
  }, [t]);
  let C = mt({
      queryKey: ["poem", t, e],
      queryFn: () => Pe.getPoem({
        id: t,
        adminToken: e
      })
    }),
    S = C.data?.poem,
    E = Kt({
      mutationFn: it => L.generateTranslation({
        id: t,
        force: it,
        adminToken: e
      }),
      onSuccess: () => {
        y(""), h.invalidateQueries({
          queryKey: ["poem", t]
        }), h.invalidateQueries({
          queryKey: ["poems"]
        });
      },
      onError: it => y(`AI 譯文產生失敗：${it.message}`)
    }),
    k = !kt && S !== void 0 && S.translation.trim() === "" && S.aiTranslation.trim() === "" && S.original.trim() !== "";
  et(() => {
    if (k && w.current !== t) w.current = t, E.mutate(!1);
  }, [k, t]);
  let M = mt({
      queryKey: ["poet", S?.poet ?? "", e],
      queryFn: () => Pe.getPoet({
        name: S?.poet ?? "",
        adminToken: e
      }),
      enabled: S !== void 0
    }).data?.poems ?? [],
    R = M.findIndex(it => it.id === t),
    j = R > 0 ? M[R - 1] : void 0,
    U = R >= 0 && R < M.length - 1 ? M[R + 1] : void 0;
  et(() => {
    if (!kt || !S) return;
    let it = `《${je(S.title)}》${S.poet}・詩詞酷`;
    document.title = it, hf(it);
  }, [S]);
  let Z = (S?.original ?? "").split(`
`),
    Tt = S ? S.translation.trim() ? S.translation : S.aiTranslation : "",
    ne = S?.translation.trim() ? "manual" : S?.aiTranslation.trim() ? "ai" : null,
    vt = Tt.split(`
`);
  return v("section", {
    className: "py-6",
    children: [v("div", {
      className: "flex flex-wrap items-center gap-2",
      children: [d ? o("button", {
        type: "button",
        className: Rt,
        onClick: () => d(S?.poet, S?.dynasty, t),
        children: m === "poets" && S ? `← 回詩詞維護 · ${S.poet}的作品` : "← 回詩詞維護"
      }) : o("button", {
        type: "button",
        className: Rt,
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
    }), C.isPending && o(fe, {}), C.error && o("div", {
      className: "mt-4",
      children: o(Ot, {
        message: C.error.message
      })
    }), S && v($t, {
      children: [v("div", {
        className: "mt-6 text-center",
        children: [v("div", {
          className: "flex items-center justify-center gap-1",
          children: [o("h1", {
            className: "font-poem min-w-0 text-4xl leading-snug font-black [overflow-wrap:anywhere]",
            children: o(Ef, {
              text: S.title,
              showRuby: x
            })
          }), o(Cf, {
            poemId: S.id,
            title: je(S.title),
            iconClassName: "h-7 w-7"
          })]
        }), v("div", {
          className: "mt-1 flex items-center justify-center gap-0.5",
          children: [v("button", {
            type: "button",
            onClick: () => a(S.poet, je(S.title)),
            className: "font-poem text-lg text-[var(--dim)] underline decoration-[var(--gold)] underline-offset-4",
            "aria-label": `查看詩人 ${S.poet}`,
            children: [S.dynasty ? `${S.dynasty} · ` : "", S.poet]
          }), o(Ho, {
            name: S.poet
          })]
        }), v("div", {
          className: "mt-3 flex flex-wrap justify-center gap-1.5",
          children: [S.genre && o(Wt, {
            children: S.genre
          }), o(Wt, {
            children: La(S.gender)
          }), S.status === "draft" && o(Wt, {
            tone: "accent",
            children: "草稿"
          }), v(Wt, {
            children: ["更新於 ", Ry(S.updatedAt)]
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
          onClick: () => g(Math.max(16, f - 2)),
          children: "A−"
        }), o("button", {
          type: "button",
          className: I,
          "aria-label": "放大字體",
          onClick: () => g(Math.min(32, f + 2)),
          children: "A＋"
        }), o("button", {
          type: "button",
          className: I,
          "aria-pressed": x,
          onClick: () => A(!x),
          children: x ? "隱藏注音" : "顯示注音"
        }), C.data?.isAdmin && ne === "ai" && o("button", {
          type: "button",
          className: I,
          disabled: E.isPending,
          onClick: () => E.mutate(!0),
          children: E.isPending ? "重新產生中…" : "重新產生 AI 譯文"
        })]
      }), v("div", {
        className: "mt-4 grid gap-4 lg:grid-cols-2 [&>*]:min-w-0",
        children: [v("div", {
          className: "on-ink-panel rounded-[var(--radius)] bg-[var(--ink-panel)] p-4 text-[var(--ink-panel-text)] sm:p-5",
          children: [o("h2", {
            className: "font-poem flex min-h-7 items-center text-sm font-bold tracking-[0.4em] text-[var(--gold)]",
            children: "原文"
          }), v("div", {
            className: "font-poem mt-3",
            style: {
              fontSize: f,
              lineHeight: x ? 2.15 : 1.9
            },
            children: [Z.map((it, D) => it.trim() === "" ? o("div", {
              className: "h-4"
            }, D) : o("button", {
              type: "button",
              onClick: () => u(b === D ? null : D),
              "aria-label": `原文第 ${D + 1} 行：${je(it)}`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${b === D ? "bg-[var(--accent)]/25 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: o(Ef, {
                text: it,
                showRuby: x
              })
            }, D)), S.original.trim() === "" && o("p", {
              className: "text-base opacity-70",
              children: "（尚無原文）"
            })]
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5",
          children: [v("h2", {
            className: "font-poem flex min-h-7 flex-wrap items-center gap-2 text-sm font-bold tracking-[0.4em] text-[var(--gold)]",
            children: ["白話譯文", ne === "manual" && o(Wt, {
              tone: "gold",
              children: "自行維護"
            }), ne === "ai" && o(Wt, {
              tone: "accent",
              children: "AI 產生"
            })]
          }), E.isPending && !Tt && o("p", {
            className: "mt-4 text-sm text-[var(--dim)]",
            children: "這首尚無自備譯文，正在請 AI 即時產生白話譯文…"
          }), p && v("div", {
            className: "mt-4",
            children: [o(Ot, {
              message: p
            }), o("button", {
              type: "button",
              className: `${I} mt-2`,
              onClick: () => E.mutate(!1),
              children: "再試一次"
            })]
          }), Tt && o("div", {
            className: "mt-3",
            style: {
              fontSize: Math.max(16, f - 2),
              lineHeight: 1.95
            },
            children: vt.map((it, D) => it.trim() === "" ? o("div", {
              className: "h-4"
            }, D) : o("button", {
              type: "button",
              onClick: () => u(b === D ? null : D),
              "aria-label": `譯文第 ${D + 1} 行`,
              className: `block w-full rounded px-2 py-0.5 text-left [overflow-wrap:anywhere] ${b === D ? "bg-[var(--accent)]/15 outline outline-1 outline-[var(--gold)]" : ""}`,
              children: it
            }, D))
          }), ne === "ai" && S.aiGeneratedAt && v("p", {
            className: "mt-3 text-xs text-[var(--dim)]",
            children: ["AI 譯文產生於 ", Ry(S.aiGeneratedAt), "，僅供參考；後台可改為自行維護的譯文。"]
          }), !Tt && !E.isPending && !p && o("p", {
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
          className: Rt,
          onClick: () => d(S.poet, S.dynasty, t),
          children: m === "poets" ? `← 回詩詞維護 · ${S.poet}的作品` : "← 回詩詞維護"
        }) : o("button", {
          type: "button",
          className: Rt,
          onClick: l,
          children: s
        }), r && c && o("button", {
          type: "button",
          className: I,
          onClick: c,
          children: "← 回首頁"
        }), U && v("button", {
          type: "button",
          className: I,
          onClick: () => i(U.id),
          "aria-label": `下一首《${U.title}》`,
          children: ["下一首《", U.title, "》→"]
        })]
      })]
    })]
  });
}
function K8({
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
    m = mt({
      queryKey: ["adminStatus", t],
      queryFn: () => L.adminStatus({
        adminToken: t
      })
    });
  if (m.isPending) return o(fe, {});
  if (m.error) return o("div", {
    className: "py-6",
    children: o(Ot, {
      message: `後台狀態載入失敗：${m.error.message}`
    })
  });
  let {
    configured: h,
    loggedInAs: f,
    isOwner: g
  } = m.data;
  if (!f) return o(Q8, {
    configured: h,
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
        children: ["登入帳號：", f]
      }), o("button", {
        type: "button",
        className: `${Rt} ml-auto`,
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
    }), a === "dashboard" && o(Ny, {
      adminToken: t,
      onOpenPoem: r
    }), a === "poems" && o(Y8, {
      adminToken: t,
      state: i,
      setState: l,
      highlightPoemId: s,
      onOpenPoem: r,
      onEdit: c
    }), a === "poets" && o(V8, {
      adminToken: t
    }), a === "site" && v("div", {
      className: "mt-4 space-y-4",
      children: [o(I8, {
        adminToken: t
      }), o(Dy, {
        adminToken: t
      })]
    }), a === "account" && o(W8, {
      adminToken: t,
      setAdminToken: e,
      isOwner: g
    })]
  });
}
function Q8({
  configured: t,
  isOwner: e,
  onLoggedIn: a
}) {
  let [n, i] = T(""),
    [l, s] = T(""),
    [r, c] = T(""),
    [d, m] = T(""),
    [h, f] = T(""),
    g = Kt({
      mutationFn: () => L.setupAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => m(u.message)
    }),
    x = Kt({
      mutationFn: () => L.loginAdmin({
        username: n,
        password: l
      }),
      onSuccess: u => a(u.token),
      onError: u => m(u.message)
    }),
    A = Kt({
      mutationFn: () => L.resetAdmin({}),
      onSuccess: () => {
        f("後台帳密已重置，請重新設定帳號密碼。"), m("");
      },
      onError: u => m(u.message)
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
        if (u.preventDefault(), m(""), !n.trim()) return m("請輸入帳號");
        if (!l) return m("請輸入密碼");
        if (!t) {
          if (l.length < 8) return m("密碼至少需要 8 個字元");
          if (l !== r) return m("兩次輸入的密碼不一致");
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
          className: ht,
          autoComplete: "username",
          value: n,
          onChange: u => i(iy(u.target.value))
        })]
      }), o(zs, {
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
      }), !t && o(zs, {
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
      }), d && o(Ot, {
        message: d
      }), o("button", {
        type: "submit",
        className: `${Rt} w-full`,
        disabled: g.isPending || x.isPending,
        children: t ? "登入後台" : "設定並登入"
      })]
    }), t && e && o("div", {
      className: "mt-6 text-center",
      children: o(Gs, {
        label: "忘記密碼？由擁有者重置後台帳密",
        confirmLabel: "確定重置？舊帳密與所有登入都會失效，再按一次確認",
        className: "text-sm text-[var(--dim)] underline underline-offset-4",
        disabled: A.isPending,
        onConfirm: () => A.mutate()
      })
    })]
  });
}
function Y8({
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
      statusFilter: m,
      translationSourceFilter: h,
      searched: f,
      selectedDynasty: g,
      selectedPoet: x,
      selectedStrokes: A
    } = e,
    b = N => a(xt => ({
      ...xt,
      ...N
    })),
    u = N => b({
      mode: N
    }),
    p = N => b({
      keywordDraft: N
    }),
    y = N => b({
      keyword: N
    }),
    w = N => b({
      statusFilter: N
    }),
    C = N => b({
      translationSourceFilter: N
    }),
    S = N => b({
      searched: N
    }),
    E = N => b({
      selectedDynasty: N
    }),
    k = N => b({
      selectedPoet: N
    }),
    z = N => b({
      selectedStrokes: N
    }),
    [M, R] = T(""),
    j = mt({
      queryKey: ["adminPoems", d, m, h, t],
      queryFn: () => L.listPoems({
        keyword: d,
        genre: "",
        dynasty: "",
        gender: "",
        status: m,
        translationSource: h,
        sort: "stroke",
        limit: 500,
        adminToken: t
      }),
      enabled: r === "search" && f
    }),
    U = mt({
      queryKey: ["poets", t],
      queryFn: () => L.listPoets({
        adminToken: t
      }),
      enabled: r === "poets"
    }),
    Z = mt({
      queryKey: ["poet", x, t],
      queryFn: () => L.getPoet({
        name: x,
        adminToken: t
      }),
      enabled: r === "poets" && x !== ""
    }),
    Tt = mt({
      queryKey: ["strokes", t],
      queryFn: () => L.browseStrokes({
        adminToken: t
      }),
      enabled: r === "strokes"
    }),
    ne = Kt({
      mutationFn: N => L.deletePoem({
        id: N,
        adminToken: t
      }),
      onSuccess: () => {
        R("已刪除。"), s.invalidateQueries();
      },
      onError: N => R(`刪除失敗：${N.message}`)
    }),
    vt = En(n === null ? null : `admin-poem-${n}`, [j.data, Z.data, Tt.data]),
    it = N => h === "all" || (h === "manual" ? N.hasTranslation : h === "ai" ? !N.hasTranslation && N.hasAiTranslation : !N.hasTranslation && !N.hasAiTranslation),
    D = h === "manual" ? "自行維護" : h === "ai" ? "AI 譯文" : h === "none" ? "尚無譯文" : "",
    H = N => N.map(xt => o(ul, {
      poem: xt,
      onOpen: i,
      showFavorite: !1,
      rowId: `admin-poem-${xt.id}`,
      highlighted: vt && xt.id === n,
      trailing: v("div", {
        className: "flex shrink-0 flex-wrap gap-1 min-[520px]:flex-col min-[520px]:justify-center",
        children: [o("button", {
          type: "button",
          className: I,
          "aria-label": `編輯《${xt.title}》`,
          onClick: () => l(xt.id),
          children: "編輯"
        }), o(Gs, {
          label: "刪除",
          confirmLabel: "確定刪除？",
          ariaLabel: `刪除《${xt.title}》`,
          className: `${I} text-[var(--accent)]`,
          disabled: ne.isPending,
          onConfirm: () => ne.mutate(xt.id)
        })]
      })
    }, xt.id)),
    Mt = (Tt.data?.groups ?? []).map(N => ({
      ...N,
      poems: N.poems.filter(it)
    })),
    Xt = Mt.find(N => N.strokes === A) ?? Mt[0] ?? null,
    Qe = (Z.data?.poems ?? []).filter(it);
  return v("div", {
    className: "mt-4",
    children: [o("div", {
      className: "flex flex-wrap gap-2",
      role: "tablist",
      "aria-label": "後台找詩詞方式",
      children: [["search", "關鍵字搜尋"], ["poets", "詩人列表"], ["strokes", "筆畫檢索"]].map(([N, xt]) => o("button", {
        type: "button",
        role: "tab",
        "aria-selected": r === N,
        onClick: () => u(N),
        className: `rounded-full px-3 py-1.5 text-sm ${r === N ? "bg-[var(--surface-2)] font-medium text-[var(--text)]" : "text-[var(--dim)]"}`,
        children: xt
      }, N))
    }), v("div", {
      className: "mt-3 flex flex-wrap items-center gap-2",
      children: [o("span", {
        className: "text-sm font-medium text-[var(--text)]",
        children: "白話譯文"
      }), v("select", {
        "aria-label": "白話譯文來源篩選",
        className: `${ht} min-w-0 flex-1 basis-40 sm:w-auto sm:flex-none`,
        value: h,
        onChange: N => C(N.target.value),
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
    }), M && o("p", {
      role: "status",
      className: "mt-2 text-sm text-[var(--gold)]",
      children: M
    }), r === "search" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: qo,
        children: [o("p", {
          className: Ms,
          children: "搜尋條件"
        }), v("form", {
          className: "mt-3 flex flex-wrap gap-2",
          onSubmit: N => {
            N.preventDefault(), y(c), S(!0);
          },
          children: [o("input", {
            ...{
              name: "keyword",
              maxLength: 200
            },
            "aria-label": "後台搜尋關鍵字",
            className: `${ht} min-w-0 flex-1 basis-48`,
            placeholder: "搜尋詩名、詩人、種類或內文",
            value: c,
            onChange: N => p(_s(N.target.value))
          }), v("select", {
            "aria-label": "狀態篩選",
            className: `${ht} min-w-0 flex-1 basis-32 sm:w-auto sm:flex-none`,
            value: m,
            onChange: N => w(N.target.value),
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
            className: Rt,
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
      }), !f && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "後台一開始不載入全部詩詞，請先搜尋，或用詩人列表／筆畫檢索找詩詞再編輯。"
      }), f && j.isPending && o(fe, {}), j.error && o(Ot, {
        message: j.error.message
      }), j.data && v("div", {
        className: `${ea} mt-5`,
        children: [v("p", {
          className: `${pa} text-sm text-[var(--dim)]`,
          children: ["共 ", j.data.total, " 首", h !== "all" && `（${D}）`, j.data.total > j.data.poems.length && `，顯示前 ${j.data.poems.length} 首，請縮小搜尋範圍`]
        }), j.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: H(j.data.poems)
        })]
      })]
    }), r === "poets" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: qo,
        children: [o("p", {
          className: Ms,
          children: "選擇朝代"
        }), U.isPending && o(fe, {}), U.error && o("div", {
          className: "mt-3",
          children: o(Ot, {
            message: `載入失敗：${U.error.message}`
          })
        }), U.data && (U.data.poets.length === 0 ? o("p", {
          className: "mt-3 text-sm text-[var(--dim)]",
          children: "目前還沒有詩人資料。"
        }) : o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: [...$e.filter(N => U.data.poets.some(xt => xt.dynasty === N)).map(N => ({
            key: N,
            label: N
          })), ...(U.data.poets.some(N => !N.dynasty) ? [{
            key: "",
            label: "未分類"
          }] : [])].map(({
            key: N,
            label: xt
          }) => {
            let gt = U.data.poets.filter(Ut => Ut.dynasty === N);
            return v("button", {
              type: "button",
              onClick: () => {
                E(N), k("");
              },
              "aria-pressed": g === N,
              className: `rounded-[var(--radius)] border px-3 py-2 text-left ${g === N ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)]"}`,
              children: [o("span", {
                className: "font-poem font-bold",
                children: xt
              }), v("span", {
                className: "ml-2 text-xs text-[var(--dim)]",
                children: [gt.length, " 位詩人 ·", " ", gt.reduce((Ut, Ye) => Ut + Ye.poemCount, 0), " 首"]
              })]
            }, N || "unknown");
          })
        })), g !== null && U.data && v($t, {
          children: [v("p", {
            className: `${Ms} mt-5`,
            children: ["選擇", g || "未分類", "詩人"]
          }), o("div", {
            className: "mt-3 flex flex-wrap gap-2",
            children: U.data.poets.filter(N => N.dynasty === g).map(N => v("button", {
              type: "button",
              onClick: () => k(N.name),
              "aria-pressed": x === N.name,
              className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${x === N.name ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
              children: [N.name, v("span", {
                className: "ml-1 text-xs text-[var(--dim)]",
                children: ["收錄 ", N.poemCount, " 首"]
              })]
            }, N.name))
          })]
        })]
      }), g === null && U.data && o("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: "先選朝代，再選該朝代的詩人，就會顯示他的詩詞。"
      }), g !== null && !x && v("p", {
        className: "mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm text-[var(--dim)]",
        children: ["已選", g || "未分類", "，請再選一位詩人查看他的詩詞。"]
      }), x && Z.isPending && o(fe, {}), Z.error && o("div", {
        className: "mt-4",
        children: o(Ot, {
          message: Z.error.message
        })
      }), x && Z.data && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [v("h2", {
            className: "font-poem text-lg font-bold [overflow-wrap:anywhere]",
            children: [g ? `${g} · ` : "", x]
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", Qe.length, " 首", h !== "all" && `（${D}）`]
          })]
        }), Z.data.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "這位詩人目前還沒有詩詞。"
          })
        }) : Qe.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: H(Qe)
        })]
      })]
    }), r === "strokes" && v("div", {
      className: "mt-3",
      children: [v("div", {
        className: qo,
        children: [o("p", {
          className: Ms,
          children: "選擇筆畫"
        }), Tt.isPending && o(fe, {}), o("div", {
          className: "mt-3 flex flex-wrap gap-2",
          children: Mt.map(N => v("button", {
            type: "button",
            onClick: () => z(N.strokes),
            "aria-pressed": Xt?.strokes === N.strokes,
            className: `rounded-[var(--radius)] border px-3 py-1.5 text-sm ${Xt?.strokes === N.strokes ? "border-[var(--accent)] bg-[var(--surface)] font-medium" : "border-[var(--border)]"}`,
            children: [N.strokes === null ? "未知筆畫" : `${N.strokes} 畫`, v("span", {
              className: "ml-1 text-xs text-[var(--dim)]",
              children: [N.poems.length, " 首"]
            })]
          }, N.strokes ?? "unknown"))
        })]
      }), Xt && v("div", {
        className: `${ea} mt-5`,
        children: [v("div", {
          className: pa,
          children: [o("h2", {
            className: "font-poem text-lg font-bold",
            children: Xt.strokes === null ? "未知筆畫" : `首字 ${Xt.strokes} 畫`
          }), v("span", {
            className: "text-sm text-[var(--dim)]",
            children: ["共 ", Xt.poems.length, " 首", h !== "all" && `（${D}）`]
          })]
        }), Xt.poems.length === 0 ? o("div", {
          className: "px-4 py-4",
          children: o(ta, {
            children: "查不到符合譯文篩選的詩詞。"
          })
        }) : o("div", {
          className: aa,
          children: H(Xt.poems)
        })]
      })]
    })]
  });
}
function V8({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = T(null),
    [i, l] = T(""),
    [s, r] = T(""),
    [c, d] = T(""),
    m = mt({
      queryKey: ["poets", t],
      queryFn: () => L.listPoets({
        adminToken: t
      })
    }),
    h = m.data?.poets ?? [],
    f = h.filter(b => {
      if (s === "__unknown__" && b.dynasty) return !1;
      if (s && s !== "__unknown__" && b.dynasty !== s) return !1;
      if (c && b.gender !== c) return !1;
      return !0;
    }),
    g = s !== "" || c !== "",
    x = $e.filter(b => h.some(u => u.dynasty === b)),
    A = h.filter(b => !b.dynasty).length;
  return v("div", {
    className: "mt-4",
    children: [o("p", {
      className: "text-sm text-[var(--dim)]",
      children: "先選朝代、性別縮小範圍，再點「編輯」修改朝代、性別、背景備註或筆畫修正。"
    }), v("div", {
      className: `${qo} mt-3`,
      children: [o("p", {
        className: Ms,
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
            className: ht,
            value: s,
            onChange: b => {
              r(b.target.value), n(null);
            },
            children: [v("option", {
              value: "",
              children: ["全部朝代（", h.length, " 位）"]
            }), x.map(b => v("option", {
              value: b,
              children: [b, "（", h.filter(u => u.dynasty === b).length, " 位）"]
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
            className: ht,
            value: c,
            onChange: b => {
              d(b.target.value), n(null);
            },
            children: [o("option", {
              value: "",
              children: "全部性別"
            }), ["male", "female", "unknown"].map(b => v("option", {
              value: b,
              children: [La(b), "（", h.filter(u => u.gender === b).length, " 位）"]
            }, b))]
          })]
        })]
      }), m.data && v("p", {
        className: "mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: g ? `符合條件的詩人共 ${f.length} 位（全部 ${h.length} 位）` : `共 ${h.length} 位詩人`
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
    }), m.isPending && o(fe, {}), m.error && o("div", {
      className: "mt-3",
      children: o(Ot, {
        message: m.error.message
      })
    }), m.data && f.length === 0 && o("div", {
      className: "mt-5",
      children: o(ta, {
        children: "沒有符合這個朝代與性別組合的詩人，請換個條件或清除篩選。"
      })
    }), f.length > 0 && o("div", {
      className: `${ea} mt-5`,
      children: o("div", {
        className: aa,
        children: f.map(b => v("div", {
          className: "border-b border-[var(--border)] py-3",
          children: [v("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "font-poem min-w-0 text-lg font-bold [overflow-wrap:anywhere]",
              children: b.name
            }), o(Wt, {
              children: b.dynasty || "未分類"
            }), o(Wt, {
              children: La(b.gender)
            }), v(Wt, {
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
          }), a === b.name && o(Z8, {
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
function Z8({
  poet: t,
  adminToken: e,
  onDone: a
}) {
  let [n, i] = T(t.name),
    [l, s] = T(t.dynasty),
    [r, c] = T(t.gender),
    [d, m] = T(t.note),
    [h, f] = T(""),
    [g, x] = T(""),
    A = li(n || t.name),
    b = Kt({
      mutationFn: () => L.savePoet({
        name: t.name,
        newName: n.trim() !== t.name ? n.trim() : null,
        dynasty: l,
        gender: r,
        note: d,
        strokeOverride: h ? Number(h) : null,
        adminToken: e
      }),
      onSuccess: p => a(`已儲存詩人「${p.name}」的資料。`),
      onError: p => x(p.message)
    }),
    u = Kt({
      mutationFn: () => L.deletePoetRecord({
        name: t.name,
        adminToken: e
      }),
      onSuccess: () => a(`已清除「${t.name}」的詩人資料，作品保留。`),
      onError: p => x(p.message)
    });
  return v("form", {
    className: "mt-3 grid gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]/60 p-4 sm:grid-cols-2 [&>*]:min-w-0",
    onSubmit: p => {
      if (p.preventDefault(), !n.trim()) return x("請輸入詩人姓名");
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
        className: ht,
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
        className: ht,
        value: l,
        onChange: p => s(p.target.value),
        children: [o("option", {
          value: "",
          children: "未分類"
        }), $e.map(p => o("option", {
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
        className: ht,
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
        className: ht,
        placeholder: "留空 = 自動判斷",
        value: h,
        onChange: p => f(p.target.value)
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
        className: ht,
        rows: 3,
        placeholder: "字號、生平、詩風等背景說明，會顯示在詩人頁與詩詳情",
        value: d,
        onChange: p => m(p.target.value)
      })]
    }), g && o("div", {
      className: "sm:col-span-2",
      children: o(Ot, {
        message: g
      })
    }), v("div", {
      className: "flex flex-wrap gap-2 sm:col-span-2",
      children: [o("button", {
        type: "submit",
        className: Rt,
        disabled: b.isPending,
        children: b.isPending ? "儲存中…" : "儲存詩人資料"
      }), o(Gs, {
        label: "清除詩人資料",
        confirmLabel: "確定清除？作品保留，詩人回到未分類",
        className: `${I} text-[var(--accent)]`,
        disabled: u.isPending,
        onConfirm: () => u.mutate()
      })]
    })]
  });
}
function I8({
  adminToken: t
}) {
  let e = ge(),
    [a, n] = T(""),
    [i, l] = T(""),
    s = mt({
      queryKey: ["translation-coverage", t],
      queryFn: () => L.listPoems({
        adminToken: t,
        limit: 500
      })
    }),
    r = s.data?.poems ?? [],
    c = r.filter(f => f.hasTranslation).length,
    d = r.filter(f => !f.hasTranslation && f.hasAiTranslation).length,
    m = r.length - c - d,
    h = Kt({
      mutationFn: async () => {
        let f = 0,
          g = 0;
        for (;;) {
          let x = await L.backfillAiTranslations({
            adminToken: t,
            limit: 40
          });
          if (f += x.generated, g += x.failed, n(`已產生 ${f} 首${g ? `，失敗 ${g} 首` : ""}，尚餘 ${x.remaining} 首…`), e.invalidateQueries({
            queryKey: ["translation-coverage", t]
          }), x.remaining === 0 || x.generated === 0) return {
            generatedTotal: f,
            failedTotal: g,
            remaining: x.remaining
          };
        }
      },
      onSuccess: ({
        generatedTotal: f,
        failedTotal: g,
        remaining: x
      }) => {
        l(""), n(x === 0 ? `補齊完成：本次產生 ${f} 首 AI 白話譯文，全站詩詞都有白話譯文了。` : `本次產生 ${f} 首，失敗 ${g} 首，尚餘 ${x} 首；可再按一次續跑。`), e.invalidateQueries();
      },
      onError: f => {
        n(""), l(f.message);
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
    }) : s.isError && !s.data ? o(Ot, {
      message: `統計失敗：${s.error.message}`
    }) : s.data ? v("p", {
      className: "text-sm",
      children: ["目前共 ", s.data.total, " 首：自行維護譯文 ", c, " 首、AI 譯文", " ", d, " 首、尚無譯文 ", m, " 首。", s.dataUpdatedAt > 0 && v("span", {
        className: "text-[var(--dim)]",
        children: ["（最後更新", " ", new Date(s.dataUpdatedAt).toLocaleTimeString("zh-TW", {
          hour12: !1
        }), "）"]
      })]
    }) : null, i && o(Ot, {
      message: i
    }), a && o("p", {
      role: "status",
      className: "text-sm text-[var(--gold)]",
      children: a
    }), v("div", {
      className: "flex flex-wrap gap-2",
      children: [o("button", {
        type: "button",
        className: Rt,
        disabled: h.isPending || s.isPending || m === 0,
        onClick: () => {
          l(""), n("產生中，詩詞較多時需要幾分鐘，請勿關閉頁面…"), h.mutate();
        },
        children: h.isPending ? "產生中…" : m === 0 ? "已全部補齊" : `批次產生 ${m} 首 AI 譯文`
      }), o("button", {
        type: "button",
        className: I,
        disabled: s.isFetching,
        onClick: async () => {
          l("");
          let f = await s.refetch();
          if (f.isError) l(`更新狀態失敗：${f.error.message}`);else n(h.isPending ? "產生中…上方首數為最新狀態。" : "");
        },
        children: s.isFetching && !s.isPending ? "更新中…" : "更新譯文狀態"
      })]
    }), o("p", {
      className: "text-xs leading-relaxed text-[var(--dim)]",
      children: "批次產生進行中時，按「更新譯文狀態」即可查看最新首數，不必重新整理頁面，也不會跳回首頁或需要重新登入後台。"
    })]
  });
}
function W8({
  adminToken: t,
  setAdminToken: e,
  isOwner: a
}) {
  let n = ge(),
    [i, l] = T(""),
    [s, r] = T(""),
    [c, d] = T(""),
    [m, h] = T(""),
    [f, g] = T(""),
    x = Kt({
      mutationFn: () => L.changeAdminPassword({
        adminToken: t,
        currentPassword: i,
        newPassword: s
      }),
      onSuccess: b => {
        e(b.token), l(""), r(""), d(""), g("密碼已變更，其他裝置的登入已失效。"), h("");
      },
      onError: b => h(b.message)
    }),
    A = Kt({
      mutationFn: () => L.logoutAdmin({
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
        x.mutate();
      },
      children: [o("h2", {
        className: "font-poem text-lg font-bold",
        children: "變更密碼"
      }), o(zs, {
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
      }), o(zs, {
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
      }), o(zs, {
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
      }), m && o(Ot, {
        message: m
      }), f && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: f
      }), o("button", {
        type: "submit",
        className: Rt,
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
function qy(t) {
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
function X8(t, e) {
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
function J8({
  id: t,
  adminToken: e,
  onDone: a,
  onCancel: n
}) {
  let i = mt({
    queryKey: ["poem", t, e],
    queryFn: () => L.getPoem({
      id: t ?? 0,
      adminToken: e
    }),
    enabled: t !== null
  });
  if (t !== null && i.isPending) return o(fe, {});
  if (t !== null && i.error) return v("div", {
    className: "py-6",
    children: [o(Ot, {
      message: i.error.message
    }), o("button", {
      type: "button",
      className: `${I} mt-3`,
      onClick: n,
      children: "回後台"
    })]
  });
  return o($8, {
    id: t,
    initial: i.data?.poem ?? null,
    adminToken: e,
    onDone: a,
    onCancel: n
  });
}
function $8({
  id: t,
  initial: e,
  adminToken: a,
  onDone: n,
  onCancel: i
}) {
  let l = ge(),
    [s, r] = T(e?.title ?? ""),
    [c, d] = T(e?.poet ?? ""),
    [m, h] = T(e?.dynasty ?? ""),
    [f, g] = T(e?.gender ?? "unknown"),
    [x, A] = T(e?.poetNote ?? ""),
    [b, u] = T(e?.genre ?? ""),
    [p, y] = T(e !== null),
    [w, C] = T(e?.status ?? "published"),
    [S, E] = T(e?.original ?? ""),
    [k, z] = T(e?.translation ?? ""),
    [M, R] = T("manual"),
    [j, U] = T(e?.note ?? ""),
    [Z, Tt] = T(e?.titleStrokeOverride ? String(e.titleStrokeOverride) : ""),
    [ne, vt] = T(""),
    [it, D] = T(""),
    [H, Mt] = T(!1),
    [Xt, Qe] = T(null),
    N = Ct(null),
    xt = Ct(null),
    [gt, Ut] = T(null),
    Ye = () => {
      let _ = N.current;
      if (!_) return;
      let {
        selectionStart: tt,
        selectionEnd: P
      } = _;
      if (tt === P) {
        Ut(null);
        return;
      }
      let he = _.value.slice(tt, P),
        ie = he.trim();
      if (!(/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(ie) || !("error" in qy(ie)))) {
        Ut(null);
        return;
      }
      let wt = _.getBoundingClientRect(),
        _e = X8(_, tt),
        Ka = wt.left + _e.left - _.scrollLeft,
        Ve = wt.top + _e.top - _.scrollTop;
      if (Ve < wt.top - _e.lineHeight || Ve > wt.bottom || Ve < 0 || Ve > window.innerHeight) {
        Ut(null);
        return;
      }
      let Jt = 110,
        kn = Math.min(Math.max(Ka, Jt + 8), window.innerWidth - Jt - 8),
        jo = Ve > 72 ? Ve - 52 : Ve + _e.lineHeight + 8;
      ha(), Ut({
        start: tt,
        end: P,
        text: he,
        left: kn,
        top: jo
      });
    },
    O = Ct(Ye);
  O.current = Ye;
  let lt = Ct(null),
    ha = () => {
      if (lt.current !== null) window.clearTimeout(lt.current), lt.current = null;
    };
  et(() => {
    let _ = () => {
      if (document.activeElement === N.current) O.current();
    };
    return document.addEventListener("selectionchange", _), window.addEventListener("scroll", _, !0), window.addEventListener("resize", _), () => {
      document.removeEventListener("selectionchange", _), window.removeEventListener("scroll", _, !0), window.removeEventListener("resize", _);
    };
  }, []);
  let te = Ct(e?.poet ?? ""),
    me = mt({
      queryKey: ["poets", a],
      queryFn: () => L.listPoets({
        adminToken: a
      })
    }).data?.poets ?? [];
  et(() => {
    let _ = c.trim();
    if (!_ || te.current === _) return;
    let tt = me.find(P => P.name === _);
    if (tt) te.current = _, h(tt.dynasty), g(tt.gender), A(tt.note), D(`已帶入詩人「${_}」的資料：${tt.dynasty || "朝代未分類"} · ${La(tt.gender)}，可再修改。`);
  }, [c, me]);
  let Ft = Tn(() => ly(s, S), [s, S]);
  et(() => {
    if (!p && Ft) u(Ft);
  }, [Ft, p]);
  let na = li(s),
    ci = S.split(`
`).filter(_ => _.trim()).length,
    _n = k.split(`
`).filter(_ => _.trim()).length,
    ui = Kt({
      mutationFn: () => L.savePoem({
        id: t,
        adminToken: a,
        title: s.trim(),
        poet: c.trim(),
        genre: b.trim(),
        status: w,
        original: S,
        translation: k,
        translationSource: M,
        note: j,
        titleStrokeOverride: Z ? Number(Z) : null,
        poetDynasty: m,
        poetGender: f,
        poetNote: x
      }),
      onSuccess: _ => {
        l.invalidateQueries(), n(_.id);
      },
      onError: _ => vt(`儲存失敗：${_.message}`)
    }),
    pe = Kt({
      mutationFn: () => L.deletePoem({
        id: t ?? 0,
        adminToken: a
      }),
      onSuccess: () => {
        l.invalidateQueries(), n(null);
      },
      onError: _ => vt(`刪除失敗：${_.message}`)
    }),
    Dn = (_, tt, P, he, ie) => {
      let zt = `[${P}|${he}]`;
      E(wt => wt.slice(_, tt) === ie ? wt.slice(0, _) + zt + wt.slice(tt) : wt), vt(""), Ut(null), D(`已標註「${P}」的注音「${he}」，生成 ${zt}。`), requestAnimationFrame(() => {
        let wt = N.current;
        if (!wt) return;
        wt.focus();
        let _e = _ + zt.length;
        wt.setSelectionRange(_e, _e);
      });
    },
    di = async _ => {
      let tt = N.current;
      if (!tt || H) return;
      let P = _?.start ?? tt.selectionStart,
        he = _?.end ?? tt.selectionEnd;
      if (P === he) {
        vt("請先在原文中選取反白一個詞（例如：漢中），再按「標註選取文字」。");
        return;
      }
      let ie = S.slice(P, he);
      if (_ && ie !== _.text) {
        Ut(null), vt("原文已變更，請重新選取要標註的詞。");
        return;
      }
      let zt = ie.trim(),
        wt = qy(zt);
      if (!("error" in wt)) {
        let Jt = ie.indexOf(zt);
        Dn(P + Jt, P + Jt + zt.length, wt.base, wt.reading, zt);
        return;
      }
      if (!/^[\u3400-\u9fff\uf900-\ufaff]{1,12}$/.test(zt)) {
        vt("請選取純漢字的詞（例如：漢中），或選取已手打的「漢字＋注音」（例如：鸛ㄍㄨㄢˋ）。");
        return;
      }
      let _e = S.lastIndexOf(`
`, P - 1) + 1,
        Ka = S.indexOf(`
`, he),
        Ve = S.slice(_e, Ka === -1 ? S.length : Ka);
      Mt(!0), vt(""), D(`正在為「${zt}」產生注音…`);
      try {
        let Jt = await L.generateZhuyin({
          text: zt,
          context: Ve,
          adminToken: a
        });
        if (N.current && S.slice(P, he) !== ie) {
          Ut(null), vt("原文已變更，請重新選取要標註的詞。"), D("");
          return;
        }
        let kn = ie.indexOf(zt);
        Dn(P + kn, P + kn + zt.length, Jt.text, Jt.zhuyin, zt);
      } catch (Jt) {
        Ut(null), D(""), vt(Jt instanceof Error ? Jt.message : "注音產生失敗，請再試一次。");
      } finally {
        Mt(!1);
      }
    },
    ga = () => {
      Ut(null), E(je(S)), D("已清除原文中的全部注音標記。");
    },
    Rs = () => {
      if (e?.aiTranslation) z(e.aiTranslation), R("ai"), D("已把 AI 譯文填入欄位，來源標示為 AI 產生，儲存後仍是 AI 譯文；若大幅改寫，可在譯文欄位下方改選「自行維護」再儲存。");
    },
    Nn = Kt({
      mutationFn: _ => L.generateFormTranslation({
        title: _.title.trim(),
        poet: _.poet.trim(),
        genre: _.genre.trim(),
        original: _.original,
        adminToken: a
      }),
      onSuccess: (_, tt) => {
        z(_.translation), R("ai");
        let P = (N.current?.value ?? tt.original) !== tt.original || (xt.current?.value ?? tt.translation) !== tt.translation;
        Qe({
          kind: "info",
          text: P ? `已取得 AI 白話譯文（${_.lineCount} 行）並填入上方欄位；產生期間原文或譯文有更動，請對照檢查後再儲存。來源已標示為 AI 產生，儲存後仍是 AI 譯文。` : `已取得 AI 白話譯文（${_.lineCount} 行）並填入上方欄位，請檢查後再儲存；來源已標示為 AI 產生，儲存後仍是 AI 譯文，不會變成自備譯文。`
        });
      },
      onError: _ => Qe({
        kind: "error",
        text: `取得 AI 白話譯文失敗：${_.message}`
      })
    }),
    Us = () => {
      if (Nn.isPending) return;
      if (!S.replace(/<br\s*\/?>/gi, "").trim()) {
        Qe({
          kind: "error",
          text: "請先貼上原文，再取得 AI 白話譯文。"
        }), N.current?.focus();
        return;
      }
      Qe({
        kind: "info",
        text: "正在依目前原文產生 AI 白話譯文，長詩可能需要一點時間…"
      }), Nn.mutate({
        title: s,
        poet: c,
        genre: b,
        original: S,
        translation: k
      });
    };
  return v("section", {
    className: "py-6",
    children: [o("h1", {
      className: "font-poem text-2xl font-black [overflow-wrap:anywhere]",
      children: t === null ? "新增詩詞" : `編輯《${je(e?.title ?? "")}》`
    }), v("form", {
      className: "mt-5 space-y-4",
      onSubmit: _ => {
        if (_.preventDefault(), !s.trim()) return vt("請輸入詩名");
        if (!c.trim()) return vt("請輸入詩人");
        vt(""), ui.mutate();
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
            className: ht,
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
              className: ht,
              placeholder: "例如：五言絕句、七言律詩、現代詩",
              list: "genre-options",
              value: b,
              onChange: _ => {
                u(_.target.value), y(!0);
              }
            }), o("datalist", {
              id: "genre-options",
              children: Oo.map(_ => o("option", {
                value: _
              }, _))
            }), o("button", {
              type: "button",
              className: `${I} shrink-0`,
              onClick: () => {
                if (Ft) u(Ft), y(!1), D(`已依原文判斷種類為「${Ft}」。`);else D("目前原文不足以判斷種類，請先貼上原文。");
              },
              children: "自動判斷"
            })]
          }), v("p", {
            className: "mt-1 text-xs text-[var(--dim)]",
            children: ["貼上原文後自動判斷，可修改。", Ft && b !== Ft && `依原文判斷為「${Ft}」，目前填的是「${b || "（空白）"}」。`]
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
              className: ht,
              placeholder: "例如：李白",
              list: "poet-options",
              value: c,
              onChange: _ => d(_.target.value)
            }), o("datalist", {
              id: "poet-options",
              children: me.map(_ => v("option", {
                value: _.name,
                children: [_.dynasty, " · ", La(_.gender)]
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
              className: ht,
              value: m,
              onChange: _ => h(_.target.value),
              children: [o("option", {
                value: "",
                children: "未分類"
              }), $e.map(_ => o("option", {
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
              className: ht,
              value: f,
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
            className: ht,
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
            className: Uy,
            children: v("label", {
              htmlFor: "poem-original",
              className: "min-w-0 text-sm font-medium",
              children: ["原文（", ci, " 行）"]
            })
          }), o("textarea", {
            id: "poem-original",
            ref: N,
            ...{
              name: "original",
              maxLength: 30000
            },
            className: `${ht} font-poem h-72 leading-loose`,
            placeholder: `一行一句貼上原文，例如：
床前明月光，
疑是地上霜。`,
            value: S,
            onChange: _ => {
              if (E(_.target.value), Ut(null), !Nn.isPending) Qe(null);
            },
            onSelect: Ye,
            onMouseUp: Ye,
            onKeyUp: Ye,
            onScroll: Ye,
            onTouchEnd: () => {
              window.setTimeout(() => O.current(), 50);
            },
            onBlur: _ => {
              if (H) return;
              if (_.relatedTarget instanceof HTMLElement && _.relatedTarget.dataset.selectionToolbar) return;
              ha(), lt.current = window.setTimeout(() => {
                lt.current = null, Ut(null);
              }, 350);
            }
          }), o("p", {
            className: "mt-2 text-xs text-[var(--dim)]",
            children: "反白選取原文中的一個詞，選取處旁會浮出標註按鈕，按下就自動產生注音，不必捲到下方。"
          }), gt && o("div", {
            className: "fixed z-50 -translate-x-1/2",
            style: {
              left: gt.left,
              top: gt.top
            },
            children: o("button", {
              type: "button",
              "data-selection-toolbar": "true",
              "aria-label": `標註選取文字「${gt.text.trim()}」`,
              className: `${Rt} text-sm whitespace-nowrap shadow-lg`,
              disabled: H,
              onPointerDown: ha,
              onMouseDown: _ => _.preventDefault(),
              onClick: () => void di({
                start: gt.start,
                end: gt.end,
                text: gt.text
              }),
              children: H ? "產生注音中…" : `標註「${gt.text.trim().length > 6 ? `${gt.text.trim().slice(0, 6)}…` : gt.text.trim()}」`
            })
          })]
        }), v("div", {
          className: "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4",
          children: [v("div", {
            className: Uy,
            children: [v("label", {
              htmlFor: "poem-translation",
              className: "min-w-0 text-sm font-medium",
              children: ["白話譯文（", M === "ai" && k.trim() ? "AI 產生" : "自行維護", "，", _n, " 行）"]
            }), o("div", {
              className: "flex flex-wrap justify-end gap-2",
              children: Nn.isPending ? o("button", {
                type: "button",
                className: `${Rt} text-sm whitespace-nowrap`,
                disabled: !0,
                children: "產生譯文中…"
              }) : k.trim() ? o(Gs, {
                label: "取得 AI 白話譯文",
                confirmLabel: "再按一次取代目前譯文",
                className: `${Rt} text-sm whitespace-nowrap`,
                onConfirm: Us
              }) : o("button", {
                type: "button",
                className: `${Rt} text-sm whitespace-nowrap`,
                onClick: Us,
                children: "取得 AI 白話譯文"
              })
            })]
          }), o("textarea", {
            id: "poem-translation",
            ref: xt,
            ...{
              name: "translation",
              maxLength: 30000
            },
            className: `${ht} h-72 leading-loose`,
            placeholder: "自己撰寫的譯文直接填這裡；或按上方「取得 AI 白話譯文」依目前原文產生譯文填入，儲存後仍標示 AI 譯文。留空時，讀者在檢索後會看到 AI 即時產生的白話譯文。",
            value: k,
            onChange: _ => {
              if (z(_.target.value), !_.target.value.trim()) R("manual");
            }
          }), k.trim() && v("div", {
            className: "mt-2 flex flex-wrap items-center gap-2",
            children: [o("span", {
              className: "text-sm text-[var(--dim)]",
              children: "譯文來源："
            }), o("button", {
              type: "button",
              "aria-pressed": M === "manual",
              className: M === "manual" ? `${Rt} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => R("manual"),
              children: "自行維護"
            }), o("button", {
              type: "button",
              "aria-pressed": M === "ai",
              className: M === "ai" ? `${Rt} text-sm whitespace-nowrap` : `${I} whitespace-nowrap`,
              onClick: () => R("ai"),
              children: "AI 產生"
            }), o("span", {
              className: "text-xs text-[var(--dim)]",
              children: M === "ai" ? "儲存後標示 AI 譯文；若已大幅改寫成自己的譯文，請改選自行維護。" : "儲存後標示自備譯文；若內容是從 AI 取得的，請改選 AI 產生。"
            })]
          }), Xt && o("p", {
            role: Xt.kind === "error" ? "alert" : "status",
            className: `mt-2 text-sm ${Xt.kind === "error" ? "text-[var(--accent)]" : "text-[var(--gold)]"}`,
            children: Xt.text
          })]
        })]
      }), ci > 0 && _n > 0 && ci !== _n && v("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: ["原文 ", ci, " 行、譯文 ", _n, " ", "行，行數不同，逐行對照時可能錯位。"]
      }), e?.aiTranslation && !k.trim() && v("div", {
        className: "flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]",
        children: [o("span", {
          children: "這首目前顯示的是 AI 產生的譯文。"
        }), o("button", {
          type: "button",
          className: I,
          onClick: Rs,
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
            className: Rt,
            disabled: H,
            onClick: () => void di(),
            children: H ? "產生注音中…" : "標註選取文字"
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
`).map((_, tt) => o("div", {
            children: o(Ef, {
              text: _ || " "
            })
          }, tt))]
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
            className: `${ht} sm:flex-1`,
            rows: 3,
            placeholder: "寫作背景、賞析、版本說明等",
            value: j,
            onChange: _ => U(_.target.value)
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
              className: ht,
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
              children: ["詩名首字筆畫修正（自動判斷：", na.strokes !== null ? `「${na.char}」${na.strokes} 畫` : "查無資料", "）"]
            }), o("input", {
              id: "poem-stroke-override",
              ...{
                name: "titleStrokeOverride",
                type: "number",
                step: 1,
                min: 1,
                max: 60
              },
              className: ht,
              placeholder: "留空 = 自動判斷",
              value: Z,
              onChange: _ => Tt(_.target.value)
            })]
          })]
        })]
      }), it && o("p", {
        role: "status",
        className: "text-sm text-[var(--gold)]",
        children: it
      }), ne && o(Ot, {
        message: ne
      }), v("div", {
        className: "flex flex-wrap gap-2 pb-safe",
        children: [o("button", {
          type: "submit",
          className: Rt,
          disabled: ui.isPending,
          children: ui.isPending ? "儲存中…" : t === null ? "新增詩詞" : "儲存修改"
        }), o("button", {
          type: "button",
          className: I,
          onClick: i,
          children: "取消"
        }), t !== null && o(Gs, {
          label: "刪除這首",
          confirmLabel: "確定刪除？無法復原，再按一次",
          className: `${I} ml-auto text-[var(--accent)]`,
          disabled: pe.isPending,
          onConfirm: () => pe.mutate()
        })]
      })]
    })]
  });
}
var Ky = document.querySelector("[data-generated-space-root]");
if (!Ky) throw Error("missing generated space root element");
nf(Ky).render(o(nc, {
  children: o(sc, {
    client: ve,
    children: o("div", {
      className: "hatch-space-root",
      "data-hatch-space-root": !0,
      children: o(jy, {})
    })
  })
}));

})();
