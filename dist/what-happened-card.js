// \0rolldown/runtime.js
var e = Object.defineProperty, t = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, n = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, r, i, a, o, s, c, l, u, d, f = t((() => {
	r = globalThis, i = r.ShadowRoot && (r.ShadyCSS === void 0 || r.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, a = Symbol(), o = /* @__PURE__ */ new WeakMap(), s = class {
		constructor(e, t, n) {
			if (this._$cssResult$ = !0, n !== a) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
			this.cssText = e, this.t = t;
		}
		get styleSheet() {
			let e = this.o, t = this.t;
			if (i && e === void 0) {
				let n = t !== void 0 && t.length === 1;
				n && (e = o.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && o.set(t, e));
			}
			return e;
		}
		toString() {
			return this.cssText;
		}
	}, c = (e) => new s(typeof e == "string" ? e : e + "", void 0, a), l = (e, ...t) => {
		let n = e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
			if (!0 === e._$cssResult$) return e.cssText;
			if (typeof e == "number") return e;
			throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
		})(n) + e[r + 1], e[0]);
		return new s(n, e, a);
	}, u = (e, t) => {
		if (i) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
		else for (let n of t) {
			let t = document.createElement("style"), i = r.litNonce;
			i !== void 0 && t.setAttribute("nonce", i), t.textContent = n.cssText, e.appendChild(t);
		}
	}, d = i ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
		let t = "";
		for (let n of e.cssRules) t += n.cssText;
		return c(t);
	})(e) : e;
})), p, m, h, ee, g, te, _, ne, v, y, b, x, S, re, C, w = t((() => {
	f(), {is: p, defineProperty: m, getOwnPropertyDescriptor: h, getOwnPropertyNames: ee, getOwnPropertySymbols: g, getPrototypeOf: te} = Object, _ = globalThis, ne = _.trustedTypes, v = ne ? ne.emptyScript : "", y = _.reactiveElementPolyfillSupport, b = (e, t) => e, x = {
		toAttribute(e, t) {
			switch (t) {
				case Boolean:
					e = e ? v : null;
					break;
				case Object:
				case Array: e = e == null ? e : JSON.stringify(e);
			}
			return e;
		},
		fromAttribute(e, t) {
			let n = e;
			switch (t) {
				case Boolean:
					n = e !== null;
					break;
				case Number:
					n = e === null ? null : Number(e);
					break;
				case Object:
				case Array: try {
					n = JSON.parse(e);
				} catch {
					n = null;
				}
			}
			return n;
		}
	}, S = (e, t) => !p(e, t), re = {
		attribute: !0,
		type: String,
		converter: x,
		reflect: !1,
		useDefault: !1,
		hasChanged: S
	}, Symbol.metadata ??= Symbol("metadata"), _.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap(), C = class extends HTMLElement {
		static addInitializer(e) {
			this._$Ei(), (this.l ??= []).push(e);
		}
		static get observedAttributes() {
			return this.finalize(), this._$Eh && [...this._$Eh.keys()];
		}
		static createProperty(e, t = re) {
			if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
				let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
				r !== void 0 && m(this.prototype, e, r);
			}
		}
		static getPropertyDescriptor(e, t, n) {
			let { get: r, set: i } = h(this.prototype, e) ?? {
				get() {
					return this[t];
				},
				set(e) {
					this[t] = e;
				}
			};
			return {
				get: r,
				set(t) {
					let a = r?.call(this);
					i?.call(this, t), this.requestUpdate(e, a, n);
				},
				configurable: !0,
				enumerable: !0
			};
		}
		static getPropertyOptions(e) {
			return this.elementProperties.get(e) ?? re;
		}
		static _$Ei() {
			if (this.hasOwnProperty(b("elementProperties"))) return;
			let e = te(this);
			e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
		}
		static finalize() {
			if (this.hasOwnProperty(b("finalized"))) return;
			if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(b("properties"))) {
				let e = this.properties, t = [...ee(e), ...g(e)];
				for (let n of t) this.createProperty(n, e[n]);
			}
			let e = this[Symbol.metadata];
			if (e !== null) {
				let t = litPropertyMetadata.get(e);
				if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
			}
			this._$Eh = /* @__PURE__ */ new Map();
			for (let [e, t] of this.elementProperties) {
				let n = this._$Eu(e, t);
				n !== void 0 && this._$Eh.set(n, e);
			}
			this.elementStyles = this.finalizeStyles(this.styles);
		}
		static finalizeStyles(e) {
			let t = [];
			if (Array.isArray(e)) {
				let n = new Set(e.flat(1 / 0).reverse());
				for (let e of n) t.unshift(d(e));
			} else e !== void 0 && t.push(d(e));
			return t;
		}
		static _$Eu(e, t) {
			let n = t.attribute;
			return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
		}
		constructor() {
			super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
		}
		_$Ev() {
			this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
		}
		addController(e) {
			(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
		}
		removeController(e) {
			this._$EO?.delete(e);
		}
		_$E_() {
			let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
			for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
			e.size > 0 && (this._$Ep = e);
		}
		createRenderRoot() {
			let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
			return u(e, this.constructor.elementStyles), e;
		}
		connectedCallback() {
			this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
		}
		enableUpdating(e) {}
		disconnectedCallback() {
			this._$EO?.forEach((e) => e.hostDisconnected?.());
		}
		attributeChangedCallback(e, t, n) {
			this._$AK(e, n);
		}
		_$ET(e, t) {
			let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
			if (r !== void 0 && !0 === n.reflect) {
				let i = (n.converter?.toAttribute === void 0 ? x : n.converter).toAttribute(t, n.type);
				this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
			}
		}
		_$AK(e, t) {
			let n = this.constructor, r = n._$Eh.get(e);
			if (r !== void 0 && this._$Em !== r) {
				let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? x : e.converter;
				this._$Em = r;
				let a = i.fromAttribute(t, e.type);
				this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
			}
		}
		requestUpdate(e, t, n, r = !1, i) {
			if (e !== void 0) {
				let a = this.constructor;
				if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? S)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
				this.C(e, t, n);
			}
			!1 === this.isUpdatePending && (this._$ES = this._$EP());
		}
		C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
			n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
		}
		async _$EP() {
			this.isUpdatePending = !0;
			try {
				await this._$ES;
			} catch (e) {
				Promise.reject(e);
			}
			let e = this.scheduleUpdate();
			return e != null && await e, !this.isUpdatePending;
		}
		scheduleUpdate() {
			return this.performUpdate();
		}
		performUpdate() {
			if (!this.isUpdatePending) return;
			if (!this.hasUpdated) {
				if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
					for (let [e, t] of this._$Ep) this[e] = t;
					this._$Ep = void 0;
				}
				let e = this.constructor.elementProperties;
				if (e.size > 0) for (let [t, n] of e) {
					let { wrapped: e } = n, r = this[t];
					!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
				}
			}
			let e = !1, t = this._$AL;
			try {
				e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
			} catch (t) {
				throw e = !1, this._$EM(), t;
			}
			e && this._$AE(t);
		}
		willUpdate(e) {}
		_$AE(e) {
			this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
		}
		_$EM() {
			this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
		}
		get updateComplete() {
			return this.getUpdateComplete();
		}
		getUpdateComplete() {
			return this._$ES;
		}
		shouldUpdate(e) {
			return !0;
		}
		update(e) {
			this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
		}
		updated(e) {}
		firstUpdated(e) {}
	}, C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[b("elementProperties")] = /* @__PURE__ */ new Map(), C[b("finalized")] = /* @__PURE__ */ new Map(), y?.({ ReactiveElement: C }), (_.reactiveElementVersions ??= []).push("2.1.2");
}));
// node_modules/lit-html/lit-html.js
function ie(e, t) {
	if (!de(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return se === void 0 ? t : se.createHTML(t);
}
function T(e, t, n = e, r) {
	if (t === P) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = A(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = T(e, i._$AS(e, t.values), i, r)), t;
}
var ae, oe, E, se, ce, D, le, ue, O, k, A, de, fe, pe, j, me, he, M, ge, _e, ve, ye, N, P, F, be, I, xe, Se, Ce, we, L, Te, Ee, De, Oe, ke, R = t((() => {
	ae = globalThis, oe = (e) => e, E = ae.trustedTypes, se = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ce = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, le = "?" + D, ue = `<${le}>`, O = document, k = () => O.createComment(""), A = (e) => e === null || typeof e != "object" && typeof e != "function", de = Array.isArray, fe = (e) => de(e) || typeof e?.[Symbol.iterator] == "function", pe = "[ 	\n\f\r]", j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, he = />/g, M = RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, _e = /"/g, ve = /^(?:script|style|textarea|title)$/i, ye = (e) => (t, ...n) => ({
		_$litType$: e,
		strings: t,
		values: n
	}), N = ye(1), ye(2), ye(3), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), be = /* @__PURE__ */ new WeakMap(), I = O.createTreeWalker(O, 129), xe = (e, t) => {
		let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = j;
		for (let t = 0; t < n; t++) {
			let n = e[t], s, c, l = -1, u = 0;
			for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === j ? c[1] === "!--" ? o = me : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = M) : (ve.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = M) : o = he : o === M ? c[0] === ">" ? (o = i ?? j, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? M : c[3] === "\"" ? _e : ge) : o === _e || o === ge ? o = M : o === me || o === he ? o = j : (o = M, i = void 0);
			let d = o === M && e[t + 1].startsWith("/>") ? " " : "";
			a += o === j ? n + ue : l >= 0 ? (r.push(s), n.slice(0, l) + ce + n.slice(l) + D + d) : n + D + (l === -2 ? t : d);
		}
		return [ie(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
	}, Se = class e {
		constructor({ strings: t, _$litType$: n }, r) {
			let i;
			this.parts = [];
			let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = xe(t, n);
			if (this.el = e.createElement(l, r), I.currentNode = this.el.content, n === 2 || n === 3) {
				let e = this.el.content.firstChild;
				e.replaceWith(...e.childNodes);
			}
			for (; (i = I.nextNode()) !== null && c.length < s;) {
				if (i.nodeType === 1) {
					if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ce)) {
						let t = u[o++], n = i.getAttribute(e).split(D), r = /([.?@])?(.*)/.exec(t);
						c.push({
							type: 1,
							index: a,
							name: r[2],
							strings: n,
							ctor: r[1] === "." ? Te : r[1] === "?" ? Ee : r[1] === "@" ? De : L
						}), i.removeAttribute(e);
					} else e.startsWith(D) && (c.push({
						type: 6,
						index: a
					}), i.removeAttribute(e));
					if (ve.test(i.tagName)) {
						let e = i.textContent.split(D), t = e.length - 1;
						if (t > 0) {
							i.textContent = E ? E.emptyScript : "";
							for (let n = 0; n < t; n++) i.append(e[n], k()), I.nextNode(), c.push({
								type: 2,
								index: ++a
							});
							i.append(e[t], k());
						}
					}
				} else if (i.nodeType === 8) {
					if (i.data === le) c.push({
						type: 2,
						index: a
					});
					else {
						let e = -1;
						for (; (e = i.data.indexOf(D, e + 1)) !== -1;) c.push({
							type: 7,
							index: a
						}), e += D.length - 1;
					}
				}
				a++;
			}
		}
		static createElement(e, t) {
			let n = O.createElement("template");
			return n.innerHTML = e, n;
		}
	}, Ce = class {
		constructor(e, t) {
			this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
		}
		get parentNode() {
			return this._$AM.parentNode;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		u(e) {
			let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? O).importNode(t, !0);
			I.currentNode = r;
			let i = I.nextNode(), a = 0, o = 0, s = n[0];
			for (; s !== void 0;) {
				if (a === s.index) {
					let t;
					s.type === 2 ? t = new we(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Oe(i, this, e)), this._$AV.push(t), s = n[++o];
				}
				a !== s?.index && (i = I.nextNode(), a++);
			}
			return I.currentNode = O, r;
		}
		p(e) {
			let t = 0;
			for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
		}
	}, we = class e {
		get _$AU() {
			return this._$AM?._$AU ?? this._$Cv;
		}
		constructor(e, t, n, r) {
			this.type = 2, this._$AH = F, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
		}
		get parentNode() {
			let e = this._$AA.parentNode, t = this._$AM;
			return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
		}
		get startNode() {
			return this._$AA;
		}
		get endNode() {
			return this._$AB;
		}
		_$AI(e, t = this) {
			e = T(this, e, t), A(e) ? e === F || e == null || e === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : e !== this._$AH && e !== P && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? fe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
		}
		O(e) {
			return this._$AA.parentNode.insertBefore(e, this._$AB);
		}
		T(e) {
			this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
		}
		_(e) {
			this._$AH !== F && A(this._$AH) ? this._$AA.nextSibling.data = e : this.T(O.createTextNode(e)), this._$AH = e;
		}
		$(e) {
			let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Se.createElement(ie(n.h, n.h[0]), this.options)), n);
			if (this._$AH?._$AD === r) this._$AH.p(t);
			else {
				let e = new Ce(r, this), n = e.u(this.options);
				e.p(t), this.T(n), this._$AH = e;
			}
		}
		_$AC(e) {
			let t = be.get(e.strings);
			return t === void 0 && be.set(e.strings, t = new Se(e)), t;
		}
		k(t) {
			de(this._$AH) || (this._$AH = [], this._$AR());
			let n = this._$AH, r, i = 0;
			for (let a of t) i === n.length ? n.push(r = new e(this.O(k()), this.O(k()), this, this.options)) : r = n[i], r._$AI(a), i++;
			i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
		}
		_$AR(e = this._$AA.nextSibling, t) {
			for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
				let t = oe(e).nextSibling;
				oe(e).remove(), e = t;
			}
		}
		setConnected(e) {
			this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
		}
	}, L = class {
		get tagName() {
			return this.element.tagName;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		constructor(e, t, n, r, i) {
			this.type = 1, this._$AH = F, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = F;
		}
		_$AI(e, t = this, n, r) {
			let i = this.strings, a = !1;
			if (i === void 0) e = T(this, e, t, 0), a = !A(e) || e !== this._$AH && e !== P, a && (this._$AH = e);
			else {
				let r = e, o, s;
				for (e = i[0], o = 0; o < i.length - 1; o++) s = T(this, r[n + o], t, o), s === P && (s = this._$AH[o]), a ||= !A(s) || s !== this._$AH[o], s === F ? e = F : e !== F && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
			}
			a && !r && this.j(e);
		}
		j(e) {
			e === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
		}
	}, Te = class extends L {
		constructor() {
			super(...arguments), this.type = 3;
		}
		j(e) {
			this.element[this.name] = e === F ? void 0 : e;
		}
	}, Ee = class extends L {
		constructor() {
			super(...arguments), this.type = 4;
		}
		j(e) {
			this.element.toggleAttribute(this.name, !!e && e !== F);
		}
	}, De = class extends L {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), this.type = 5;
		}
		_$AI(e, t = this) {
			if ((e = T(this, e, t, 0) ?? F) === P) return;
			let n = this._$AH, r = e === F && n !== F || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== F && (n === F || r);
			r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
		}
		handleEvent(e) {
			typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
		}
	}, Oe = class {
		constructor(e, t, n) {
			this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AI(e) {
			T(this, e);
		}
	}, (0, ae.litHtmlPolyfillSupport)?.(Se, we), (ae.litHtmlVersions ??= []).push("3.3.3"), ke = (e, t, n) => {
		let r = n?.renderBefore ?? t, i = r._$litPart$;
		if (i === void 0) {
			let e = n?.renderBefore ?? null;
			r._$litPart$ = i = new we(t.insertBefore(k(), e), e, void 0, n ?? {});
		}
		return i._$AI(e), i;
	};
})), Ae, z, je = t((() => {
	w(), w(), R(), R(), Ae = globalThis, z = class extends C {
		constructor() {
			super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
		}
		createRenderRoot() {
			let e = super.createRenderRoot();
			return this.renderOptions.renderBefore ??= e.firstChild, e;
		}
		update(e) {
			let t = this.render();
			this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ke(t, this.renderRoot, this.renderOptions);
		}
		connectedCallback() {
			super.connectedCallback(), this._$Do?.setConnected(!0);
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this._$Do?.setConnected(!1);
		}
		render() {
			return P;
		}
	}, z._$litElement$ = !0, z.finalized = !0, Ae.litElementHydrateSupport?.({ LitElement: z }), (0, Ae.litElementPolyfillSupport)?.({ LitElement: z }), (Ae.litElementVersions ??= []).push("4.2.2");
})), Me = t((() => {})), Ne = t((() => {
	w(), R(), je(), Me();
})), Pe, Fe = t((() => {
	Pe = (e) => (t, n) => {
		n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
			customElements.define(e, t);
		});
	};
}));
// node_modules/@lit/reactive-element/decorators/property.js
function Ie(e) {
	return (t, n) => typeof n == "object" ? Re(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
var Le, Re, ze = t((() => {
	w(), Le = {
		attribute: !0,
		type: String,
		converter: x,
		reflect: !1,
		hasChanged: S
	}, Re = (e = Le, t, n) => {
		let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
		if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
			let { name: r } = n;
			return {
				set(n) {
					let i = t.get.call(this);
					t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
				},
				init(t) {
					return t !== void 0 && this.C(r, void 0, e, t), t;
				}
			};
		}
		if (r === "setter") {
			let { name: r } = n;
			return function(n) {
				let i = this[r];
				t.call(this, n), this.requestUpdate(r, i, e, !0, n);
			};
		}
		throw Error("Unsupported decorator location: " + r);
	};
}));
// node_modules/@lit/reactive-element/decorators/state.js
function B(e) {
	return Ie({
		...e,
		state: !0,
		attribute: !1
	});
}
var Be = t((() => {
	ze();
})), Ve = t((() => {})), He = t((() => {})), Ue = t((() => {})), We = t((() => {})), Ge = t((() => {})), Ke = t((() => {
	Fe(), ze(), Be(), Ve(), He(), Ue(), We(), Ge();
}));
Ne(), Ke();
var qe = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Je = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Ye = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
};
// node_modules/lit-html/directives/class-map.js
R();
var V = Je(class extends Ye {
	constructor(e) {
		if (super(e), e.type !== qe.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return " " + Object.keys(e).filter((t) => e[t]).join(" ") + " ";
	}
	update(e, [t]) {
		if (this.st === void 0) {
			this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter((e) => e !== "")));
			for (let e in t) t[e] && !this.nt?.has(e) && this.st.add(e);
			return this.render(t);
		}
		let n = e.element.classList;
		for (let e of this.st) e in t || (n.remove(e), this.st.delete(e));
		for (let e in t) {
			let r = !!t[e];
			r === this.st.has(e) || this.nt?.has(e) || (r ? (n.add(e), this.st.add(e)) : (n.remove(e), this.st.delete(e)));
		}
		return P;
	}
});
// node_modules/lit-html/directives/style-map.js
R();
var Xe = "important", Ze = " !" + Xe, Qe = Je(class extends Ye {
	constructor(e) {
		if (super(e), e.type !== qe.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(Ze);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Xe : "") : n[e] = r;
			}
		}
		return P;
	}
});
// src/targets.ts
function H(e) {
	return e == null ? [] : Array.isArray(e) ? e : [e];
}
function $e(e) {
	return e ? Object.values(e).some((e) => H(e).length > 0) : !1;
}
function et(e, t) {
	let n = /* @__PURE__ */ new Set(), r = e.entities ?? {}, i = e.devices ?? {}, a = e.areas ?? {}, o = new Set(H(t.area_id));
	for (let e of H(t.floor_id)) for (let t of Object.values(a)) t.floor_id === e && o.add(t.area_id);
	let s = new Set(H(t.device_id)), c = new Set(H(t.label_id));
	for (let e of H(t.entity_id)) n.add(e);
	for (let e of Object.values(r)) {
		let t = e.device_id ? i[e.device_id] : void 0, r = e.area_id ?? t?.area_id ?? void 0;
		r && o.has(r) && n.add(e.entity_id), e.device_id && s.has(e.device_id) && n.add(e.entity_id), e.labels?.some((e) => c.has(e)) && n.add(e.entity_id), t?.labels?.some((e) => c.has(e)) && n.add(e.entity_id);
	}
	return n;
}
// src/relevance.ts
function U(e, t) {
	let n = lt.get(e);
	if (n && n.entities === t?.entities && n.devices === t?.devices) return n.ids;
	let r = new Set([e.target?.entity_id ?? [], e.also_show_entities ?? []].flat());
	if (t && e.also_show_labels?.length) for (let n of et(t, { label_id: e.also_show_labels })) r.add(n);
	return lt.set(e, {
		entities: t?.entities,
		devices: t?.devices,
		ids: r
	}), r;
}
function tt(e, t, n) {
	if (!e.hide_devices?.length) return !1;
	let r = t?.entities?.[n]?.device_id;
	return !r || !e.hide_devices.includes(r) ? !1 : !U(e, t).has(n);
}
function nt(e) {
	let t = e.domain ?? e.entity_id?.split(".")[0];
	return (t === "automation" || t === "script") && e.state === void 0 && e.message !== void 0;
}
function rt(e) {
	return !!(e.context_user_id || e.context_event_type || e.context_entity_id || e.context_name || e.context_service);
}
function it(e, t, n) {
	let r = e.domain ?? e.entity_id?.split(".")[0] ?? "homeassistant";
	if (e.entity_id && U(t, n).has(e.entity_id) || t.also_show_domains?.includes(r) || t.include_domains?.length || nt(e)) return !0;
	if (ot.has(r)) return !!e.context_user_id;
	if (r === "binary_sensor") {
		let t = e.entity_id && n?.states[e.entity_id]?.attributes.device_class;
		return t ? st.has(t) : rt(e);
	}
	return at.has(r);
}
var at, ot, st, ct, lt, ut = t((() => {
	at = /* @__PURE__ */ new Set([
		"light",
		"switch",
		"fan",
		"cover",
		"lock",
		"climate",
		"humidifier",
		"water_heater",
		"valve",
		"siren",
		"alarm_control_panel",
		"media_player",
		"vacuum",
		"lawn_mower",
		"person",
		"device_tracker",
		"scene",
		"event",
		"doorbell",
		"homeassistant"
	]), ot = /* @__PURE__ */ new Set([
		"input_boolean",
		"input_select",
		"input_number",
		"input_text",
		"input_datetime",
		"input_button",
		"button",
		"counter",
		"timer",
		"group",
		"remote",
		"automation",
		"script"
	]), st = /* @__PURE__ */ new Set([
		"door",
		"garage_door",
		"opening",
		"window",
		"lock",
		"motion",
		"moving",
		"occupancy",
		"presence",
		"smoke",
		"gas",
		"carbon_monoxide",
		"moisture",
		"problem",
		"safety",
		"tamper",
		"vibration",
		"sound",
		"plug"
	]), ct = /* @__PURE__ */ new Set([
		"person",
		"device_tracker",
		"homeassistant"
	]), lt = /* @__PURE__ */ new WeakMap();
}));
// src/people.ts
function W(e) {
	return (e.activity ?? "meaningful") === "meaningful" && !e.include_domains?.length;
}
function dt(e, t, n) {
	if (!W(n)) return t;
	let r = U(n, e);
	for (let n of t) {
		if (n.domain !== "person" || !n.entityId) continue;
		let r = e.states[n.entityId]?.attributes.device_trackers;
		if (!Array.isArray(r)) continue;
		let i = t.find((e) => e.domain === "device_tracker" && e.entityId && r.includes(e.entityId) && e.verb === n.verb && Math.abs(e.when - n.when) <= ft);
		i && !n.cause?.actor && (n.cause = {
			trigger: `device ${i.name}`,
			triggerEntityId: i.entityId
		});
	}
	return t.filter((e) => !(e.domain === "device_tracker" && !(e.entityId && r.has(e.entityId))));
}
var ft, pt = t((() => {
	ut(), ft = 6e4;
}));
// src/context.ts
function mt(e, t) {
	return t.replace(wt, (t) => e.states[t]?.attributes.friendly_name ?? t);
}
function ht(e, t) {
	for (let [n, r] of Object.entries(e.states)) if (n.startsWith("person.") && r.attributes.user_id === t) return {
		entityId: n,
		name: r.attributes.friendly_name ?? n,
		picture: r.attributes.entity_picture
	};
}
function gt(e) {
	if (e) return e.match(/\b[a-z_]+\.[a-z0-9_]+\b/)?.[0];
}
function _t(e) {
	if (e.context_source) return e.context_source;
	if (e.context_message?.startsWith("triggered by ")) return e.context_message.slice(13);
}
function vt(e) {
	return e.replace(/event 'automation_triggered'/g, "another automation");
}
function yt(e, t) {
	let n = t.context_source;
	return !n && t.context_message?.startsWith("triggered by ") && (n = t.context_message.slice(13)), n ? vt(mt(e, n)) : void 0;
}
function bt(e, t) {
	let n = ht(e, t);
	return n ? {
		kind: "user",
		name: n.name,
		entityId: n.entityId,
		picture: n.picture
	} : e.user && e.user.id === t ? {
		kind: "user",
		name: e.user.name
	} : {
		kind: "user",
		name: "A user"
	};
}
function xt(e, t, n) {
	return (t ? e.states[t]?.attributes.friendly_name : void 0) ?? n ?? t ?? "Unknown";
}
function St(e, t) {
	let n = t.context_event_type;
	if (n === "automation_triggered" || n === "script_started") return {
		actor: {
			kind: n === "automation_triggered" ? "automation" : "script",
			name: xt(e, t.context_entity_id, t.context_name ?? t.context_entity_id_name),
			entityId: t.context_entity_id
		},
		trigger: yt(e, t),
		triggerEntityId: gt(_t(t))
	};
	if (t.context_user_id) {
		let n = bt(e, t.context_user_id);
		return t.context_domain && t.context_service && (n.detail = `${t.context_domain}.${t.context_service}`), { actor: n };
	}
	if (n === "call_service" && t.context_domain && t.context_service) {
		let e = `${t.context_domain}.${t.context_service}`;
		return t.context_domain === "scene" ? { actor: {
			kind: "scene",
			name: "A scene",
			detail: e
		} } : { actor: {
			kind: "service",
			name: e,
			detail: e
		} };
	}
	if (n === "logbook_entry" && t.context_name) return { actor: {
		kind: "other",
		name: t.context_name
	} };
	if (t.context_entity_id) return { actor: {
		kind: "entity",
		name: xt(e, t.context_entity_id, t.context_entity_id_name),
		entityId: t.context_entity_id,
		detail: t.context_message
	} };
	if (t.context_name) return { actor: {
		kind: "other",
		name: t.context_name
	} };
}
function Ct(e, t) {
	let n = t.source ?? (t.message?.startsWith("triggered by ") ? t.message.slice(13) : void 0);
	return n ? vt(mt(e, n)) : void 0;
}
var wt, Tt = t((() => {
	wt = /\b([a-z_]+)\.([a-z0-9_]+)\b/g;
}));
// src/appearance.ts
function Et(e, t) {
	return t || (e === "homeassistant" ? "mdi:home-assistant" : Dt);
}
function G(e, t, n, r, i) {
	let a = "var(--state-icon-color, var(--primary-text-color))";
	if (i && e === "vacuum" && r !== "alert" && r !== "unavailable") {
		let e = "var(--state-vacuum-active-color, var(--teal-color, #009688))";
		return n ? `var(--state-vacuum-${n}-color, ${e})` : e;
	}
	if (!i) return r === "unavailable" ? "var(--state-unavailable-color)" : a;
	switch (r) {
		case "unavailable": return "var(--state-unavailable-color, var(--disabled-text-color))";
		case "alert": return "var(--error-color)";
		case "inactive": return `var(--state-${e}-inactive-color, var(--state-inactive-color, ${a}))`;
		case "active": {
			let r = `var(--state-${e}-active-color, var(--state-active-color, ${a}))`, i = n ? `var(--state-${e}-${n}-color, ${r})` : r;
			return t && n ? `var(--state-${e}-${t}-${n}-color, ${i})` : i;
		}
		default: return a;
	}
}
var Dt, Ot, kt, At = t((() => {
	Dt = "mdi:information-outline", Ot = {
		user: "mdi:account",
		automation: "mdi:robot",
		script: "mdi:script-text",
		scene: "mdi:palette",
		service: "mdi:cog-play",
		entity: "mdi:circle-medium",
		other: "mdi:information-outline"
	}, kt = "var(--error-color)";
}));
// src/runs.ts
function jt(e, t) {
	return t.map((t) => e.states[t]?.attributes.friendly_name ?? t).join(", ");
}
function Mt(e, t, n, r, i, a, o) {
	let s = r.kind === "say";
	return {
		key: `action|${t.key}|${i}`,
		when: t.when,
		entityId: s ? r.speakers[0] : void 0,
		domain: s ? "media_player" : "notify",
		name: s ? r.speakers.length ? jt(e, r.speakers) : "Speaker" : "Notification",
		verb: s ? `said “${r.text}”` : `sent “${r.title ? `${r.title}: ` : ""}${r.text}”`,
		tone: "active",
		icon: s ? "mdi:bullhorn" : "mdi:bell-ring",
		fixedIcon: !0,
		isPerson: !1,
		isRun: !1,
		count: 1,
		rich: !0,
		cause: {
			actor: n,
			by: o,
			trigger: t.cause?.trigger,
			triggerEntityId: t.cause?.triggerEntityId
		},
		accent: G("media_player", void 0, "playing", "active", a)
	};
}
function Nt(e, t, n, r, i, a = /* @__PURE__ */ new Set()) {
	let o = /* @__PURE__ */ new Set(), s = [];
	for (let c of t) {
		if (!c.isRun || c.rich || (n !== "all" && !(c.entityId && a.has(c.entityId)) && o.add(c), n === "none" || !i)) continue;
		let l = i(c) ?? [], u = c.domain === "script" ? "script" : "automation", d = {
			kind: u,
			name: c.name,
			entityId: c.entityId,
			icon: Ot[u]
		}, f = c.cause?.actor?.kind === "user" ? c.cause.actor : void 0, p = f ? d : c.cause?.actor ?? d, m = /* @__PURE__ */ new Set([c.entityId, p.entityId]);
		l.forEach((n, i) => {
			s.push(Mt(e, c, p, n, i, r, f));
			for (let e of t) e !== c && e.entityId && n.speakers.includes(e.entityId) && m.has(e.cause?.actor?.entityId) && Math.abs(e.when - c.when) <= Pt && o.add(e);
		});
	}
	return [...t.filter((e) => !o.has(e)), ...s];
}
var Pt, Ft = t((() => {
	At(), Pt = 9e4;
}));
// src/vacuum.ts
function It(e) {
	return Object.values(e.entities ?? {}).filter((e) => e.platform === "tapo_rv30" && e.entity_id.startsWith("vacuum.")).map((e) => e.entity_id);
}
function Lt(e) {
	let t = e.match(/^(You started|Started) cleaning (.+?)\.(?: (.+))?$/s);
	return t ? {
		byUser: t[1] === "You started",
		names: t[2],
		why: t[3]?.replace(/\.$/, "")
	} : { byUser: e.startsWith("You") };
}
function Rt(e, t, n) {
	let r;
	for (let i of e) {
		if (i.kind !== "start" || n.has(i)) continue;
		let e = Math.abs(i.ts - t);
		e <= Jt && (!r || e < Math.abs(r.ts - t)) && (r = i);
	}
	return r;
}
function zt(e) {
	let t = e.match(/^(.+?) came home: (.*?)\.?$/s);
	return t ? {
		people: t[1],
		note: t[2]
	} : void 0;
}
function Bt(e, t) {
	let n = t.split(/, | and /).map((e) => e.trim()), r = n.length === 1 ? Object.values(e.states).find((e) => e.entity_id.startsWith("person.") && e.attributes.friendly_name === n[0]) : void 0;
	return {
		kind: "user",
		name: t,
		entityId: r?.entity_id,
		picture: r?.attributes.entity_picture
	};
}
function Vt() {
	return {
		kind: "other",
		name: "Cleaning planner",
		icon: "mdi:calendar-clock"
	};
}
function Ht(e) {
	return {
		kind: "user",
		name: e.user?.name ?? "You"
	};
}
function Ut(e) {
	let t = [];
	return e.minutes != null && t.push(`${e.minutes} min`), e.area != null && t.push(`${e.area} m²`), e.emptied_bin && t.push("bin emptied"), t;
}
function Wt(e, t, n) {
	let r = e.states[t.entityId]?.attributes.friendly_name ?? t.entityId, i = n.state_color ?? !0, a = [], o = /* @__PURE__ */ new Set(), s = {
		entityId: t.entityId,
		domain: "vacuum",
		name: r,
		isPerson: !1,
		isRun: !1,
		count: 1,
		rich: !0,
		fixedIcon: !0
	};
	for (let n of t.runs) {
		let r = Rt(t.log, n.started, o);
		r && o.add(r);
		let c = r ? Lt(r.text) : void 0, l = !!n.error, u;
		r && c ? u = {
			actor: c.byUser ? Ht(e) : Vt(),
			trigger: c.why
		} : n.start_type != null && Gt[n.start_type] && (u = { actor: {
			kind: "other",
			name: Gt[n.start_type],
			icon: "mdi:gesture-tap"
		} }), a.push({
			...s,
			key: `vac|${t.entityId}|start|${n.started}`,
			when: n.started * 1e3,
			verb: c?.names ? `started cleaning ${c.names}` : "started cleaning",
			tone: "active",
			phase: "start",
			icon: "mdi:robot-vacuum",
			details: n.rule_name ? [`preset “${n.rule_name}”`] : void 0,
			cause: u,
			accent: G("vacuum", void 0, "cleaning", "active", i)
		});
		let d = (n.started + (n.minutes ?? 0) * 60) * 1e3;
		a.push({
			...s,
			key: `vac|${t.entityId}|finish|${n.started}`,
			when: Math.max(d, n.started * 1e3 + 1e3),
			verb: l ? `stopped with error ${n.error}` : c?.names ? `finished cleaning ${c.names}` : "finished cleaning",
			tone: l ? "alert" : "inactive",
			phase: "finish",
			icon: l ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum",
			details: Ut(n),
			accent: l ? kt : G("vacuum", void 0, "docked", "inactive", i)
		});
	}
	let c = t.log.filter((e) => e.kind === "return"), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set();
	for (let e of t.log.filter((e) => e.kind === "docked")) {
		let t = c.find((t) => !u.has(t) && t.ts <= e.ts && e.ts - t.ts <= 1800);
		t && (l.set(e, t), u.add(t));
	}
	let d = new Set(t.runs.map((e) => e.started));
	for (let n of t.log) {
		if (!qt.has(n.kind) || o.has(n) || n.kind === "done" && t.runs.length > 0 || n.kind === "start" && [...d].some((e) => Math.abs(e - n.ts) <= Jt) || u.has(n)) continue;
		let r = n.kind === "start" ? Lt(n.text) : void 0, c = n.kind === "docked" ? l.get(n) : void 0, f = c ? zt(c.text) : void 0;
		if (f) {
			a.push({
				...s,
				key: `vac|${t.entityId}|log|${n.ts}|docked`,
				when: n.ts * 1e3,
				verb: "was sent home",
				tone: "neutral",
				icon: "mdi:robot-vacuum",
				details: [f.note.charAt(0).toUpperCase() + f.note.slice(1)],
				cause: {
					actor: Bt(e, f.people),
					trigger: "coming home"
				},
				accent: G("vacuum", void 0, "docked", "inactive", i)
			});
			continue;
		}
		let p = n.kind === "error" ? "alert" : n.kind === "start" ? "active" : "neutral";
		a.push({
			...s,
			key: `vac|${t.entityId}|log|${n.ts}|${n.kind}`,
			when: n.ts * 1e3,
			verb: r?.names ? `started cleaning ${r.names}` : "",
			text: r?.names ? void 0 : n.text.replace(/\.$/, ""),
			tone: p,
			phase: n.kind === "start" ? "start" : n.kind === "done" ? "finish" : void 0,
			icon: n.kind === "error" ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum",
			cause: {
				actor: r?.byUser ? Ht(e) : Vt(),
				trigger: r?.why
			},
			accent: p === "alert" ? kt : G("vacuum", void 0, "cleaning", p === "active" ? "active" : "neutral", i)
		});
	}
	return a;
}
var Gt, Kt, qt, Jt, Yt = t((() => {
	At(), Gt = {
		0: "the robot button",
		1: "the Tapo app",
		2: "Alexa",
		3: "Google Assistant",
		4: "the robot's schedule",
		5: "an automation",
		6: "IFTTT",
		7: "Alice"
	}, Kt = {
		cleaning: "start",
		docked: "finish"
	}, qt = /* @__PURE__ */ new Set([
		"start",
		"done",
		"override",
		"return",
		"docked",
		"skip",
		"error"
	]), Jt = 300;
}));
// src/strings.ts
function Xt(e) {
	return (e ?? "en").split("-")[0].toLowerCase();
}
function K(e, t, n) {
	let r = Qt[Xt(t)]?.[e] ?? Zt[e] ?? e;
	if (n) for (let [e, t] of Object.entries(n)) r = r.split(`{${e}}`).join(String(t));
	return r;
}
var Zt, Qt, $t = t((() => {
	Zt = {
		"was opened": "was opened",
		"was closed": "was closed",
		"was unlocked": "was unlocked",
		"was locked": "was locked",
		"detected motion": "detected motion",
		"motion cleared": "motion cleared",
		"started moving": "started moving",
		"stopped moving": "stopped moving",
		"detected occupancy": "detected occupancy",
		"occupancy cleared": "occupancy cleared",
		"detected presence": "detected presence",
		"presence cleared": "presence cleared",
		"detected smoke": "detected smoke",
		"smoke cleared": "smoke cleared",
		"detected gas": "detected gas",
		"gas cleared": "gas cleared",
		"detected carbon monoxide": "detected carbon monoxide",
		"carbon monoxide cleared": "carbon monoxide cleared",
		"detected moisture": "detected moisture",
		"became dry": "became dry",
		"reported a problem": "reported a problem",
		"problem resolved": "problem resolved",
		"is unsafe": "is unsafe",
		"is safe": "is safe",
		"detected tampering": "detected tampering",
		"tampering cleared": "tampering cleared",
		connected: "connected",
		disconnected: "disconnected",
		"was plugged in": "was plugged in",
		"was unplugged": "was unplugged",
		"detected power": "detected power",
		"lost power": "lost power",
		"reported low battery": "reported low battery",
		"battery is normal": "battery is normal",
		"started charging": "started charging",
		"stopped charging": "stopped charging",
		"got cold": "got cold",
		"is no longer cold": "is no longer cold",
		"got hot": "got hot",
		"is no longer hot": "is no longer hot",
		"detected light": "detected light",
		"no longer detects light": "no longer detects light",
		"detected sound": "detected sound",
		"no longer detects sound": "no longer detects sound",
		"detected vibration": "detected vibration",
		"vibration cleared": "vibration cleared",
		"started running": "started running",
		"stopped running": "stopped running",
		"has an update available": "has an update available",
		"is up to date": "is up to date",
		"is locking": "is locking",
		"is unlocking": "is unlocking",
		"is opening": "is opening",
		"is jammed": "is jammed",
		"started opening": "started opening",
		"started closing": "started closing",
		"was disarmed": "was disarmed",
		"was armed (home)": "was armed (home)",
		"was armed (away)": "was armed (away)",
		"was armed (night)": "was armed (night)",
		"was armed (vacation)": "was armed (vacation)",
		"was armed (custom bypass)": "was armed (custom bypass)",
		"is pending": "is pending",
		"is arming": "is arming",
		"is disarming": "is disarming",
		"was triggered": "was triggered",
		"started playing": "started playing",
		paused: "paused",
		"is idle": "is idle",
		"is buffering": "is buffering",
		"went to standby": "went to standby",
		"started cleaning": "started cleaning",
		"returned to its dock": "returned to its dock",
		"is returning to its dock": "is returning to its dock",
		"reported an error": "reported an error",
		"started mowing": "started mowing",
		started: "started",
		finished: "finished",
		rose: "rose",
		set: "set",
		rang: "rang",
		"detected a person": "detected a person",
		"was pressed": "was pressed",
		"was double-pressed": "was double-pressed",
		"was triple-pressed": "was triple-pressed",
		"was long-pressed": "was long-pressed",
		"reported {text}": "reported {text}",
		"detected an event": "detected an event",
		"arrived home": "arrived home",
		"left home": "left home",
		"arrived at {zone}": "arrived at {zone}",
		"became unavailable": "became unavailable",
		"became unknown": "became unknown",
		"was activated": "was activated",
		"was turned on": "was turned on",
		"was turned off": "was turned off",
		"changed to {value}": "changed to {value}",
		"was triggered {n} times": "was triggered {n} times",
		"{verb} {n} times": "{verb} {n} times",
		"fired {n} times": "fired {n} times",
		"changed {n} times": "changed {n} times",
		"latest: {verb}": "latest: {verb}",
		"{shown} and {more} more": "{shown} and {more} more",
		"just now": "just now",
		"{count} changes in the last {minutes} min": "{count} changes in the last {minutes} min"
	}, Qt = {
		en: Zt,
		de: {
			"was opened": "wurde geöffnet",
			"was closed": "wurde geschlossen",
			"was unlocked": "wurde entriegelt",
			"was locked": "wurde verriegelt",
			"detected motion": "Bewegung erkannt",
			"motion cleared": "Keine Bewegung erkannt",
			"started moving": "hat sich in Bewegung gesetzt",
			"stopped moving": "hat die Bewegung beendet",
			"detected occupancy": "Belegung erkannt",
			"occupancy cleared": "Frei",
			"detected presence": "Anwesenheit erkannt",
			"presence cleared": "Abwesend",
			"detected smoke": "Rauch erkannt",
			"smoke cleared": "Kein Rauch erkannt",
			"detected gas": "Gas erkannt",
			"gas cleared": "Kein Gas erkannt",
			"detected carbon monoxide": "Kohlenmonoxid erkannt",
			"carbon monoxide cleared": "Kein Kohlenmonoxid erkannt",
			"detected moisture": "Feuchtigkeit erkannt",
			"became dry": "Trocken",
			"reported a problem": "Problem erkannt",
			"problem resolved": "Problem behoben",
			"is unsafe": "ist unsicher",
			"is safe": "ist sicher",
			"detected tampering": "Manipulation erkannt",
			"tampering cleared": "Keine Manipulation erkannt",
			connected: "Verbunden",
			disconnected: "Getrennt",
			"was plugged in": "wurde eingesteckt",
			"was unplugged": "wurde ausgesteckt",
			"detected power": "Strom erkannt",
			"lost power": "Stromversorgung unterbrochen",
			"reported low battery": "Batterie niedrig",
			"battery is normal": "Batterie normal",
			"started charging": "Ladevorgang gestartet",
			"stopped charging": "Ladevorgang beendet",
			"got cold": "ist kalt geworden",
			"is no longer cold": "ist nicht mehr kalt",
			"got hot": "ist heiß geworden",
			"is no longer hot": "ist nicht mehr heiß",
			"detected light": "Licht erkannt",
			"no longer detects light": "Kein Licht mehr erkannt",
			"detected sound": "Geräusch erkannt",
			"no longer detects sound": "Kein Geräusch mehr erkannt",
			"detected vibration": "Vibration erkannt",
			"vibration cleared": "Keine Vibration erkannt",
			"started running": "hat den Betrieb aufgenommen",
			"stopped running": "hat den Betrieb beendet",
			"has an update available": "Update verfügbar",
			"is up to date": "ist aktuell",
			"is locking": "verriegelt",
			"is unlocking": "entriegelt",
			"is opening": "öffnet",
			"is jammed": "blockiert",
			"started opening": "begann sich zu öffnen",
			"started closing": "begann sich zu schließen",
			"was disarmed": "wurde deaktiviert",
			"was armed (home)": "wurde im Zuhause-Modus aktiviert",
			"was armed (away)": "wurde im Abwesenheitsmodus aktiviert",
			"was armed (night)": "wurde im Nachtmodus aktiviert",
			"was armed (vacation)": "wurde im Urlaubsmodus aktiviert",
			"was armed (custom bypass)": "wurde mit benutzerdefinierter Umgehung aktiviert",
			"is pending": "wartet",
			"is arming": "wird aktiviert",
			"is disarming": "wird deaktiviert",
			"was triggered": "wurde ausgelöst",
			"started playing": "Wiedergabe gestartet",
			paused: "pausiert",
			"is idle": "Leerlauf",
			"is buffering": "puffert",
			"went to standby": "in den Standby gewechselt",
			"started cleaning": "Reinigung gestartet",
			"returned to its dock": "zur Ladestation zurückgekehrt",
			"is returning to its dock": "kehrt zur Ladestation zurück",
			"reported an error": "Fehler gemeldet",
			"started mowing": "Mähen gestartet",
			started: "gestartet",
			finished: "abgeschlossen",
			rose: "ist gestiegen",
			set: "wurde gesetzt",
			rang: "hat geklingelt",
			"detected a person": "Person erkannt",
			"was pressed": "wurde gedrückt",
			"was double-pressed": "wurde doppelt gedrückt",
			"was triple-pressed": "wurde dreimal gedrückt",
			"was long-pressed": "wurde lange gedrückt",
			"reported {text}": "meldete {text}",
			"detected an event": "Ereignis erkannt",
			"arrived home": "ist nach Hause gekommen",
			"left home": "hat das Zuhause verlassen",
			"arrived at {zone}": "ist in {zone} angekommen",
			"became unavailable": "ist nicht verfügbar",
			"became unknown": "ist unbekannt",
			"was activated": "wurde aktiviert",
			"was turned on": "wurde eingeschaltet",
			"was turned off": "wurde ausgeschaltet",
			"changed to {value}": "wurde zu {value}",
			"was triggered {n} times": "wurde {n}-mal ausgelöst",
			"{verb} {n} times": "{verb} ({n}-mal)",
			"fired {n} times": "wurde {n}-mal ausgelöst",
			"changed {n} times": "{n}-mal geändert",
			"latest: {verb}": "zuletzt: {verb}",
			"{shown} and {more} more": "{shown} und {more} weitere",
			"just now": "gerade eben",
			"{count} changes in the last {minutes} min": "{count} Änderungen in den letzten {minutes} Min."
		}
	};
}));
// src/noise.ts
function en(e, t) {
	return e.length > t ? `${e.slice(0, t - 1).trimEnd()}…` : e;
}
function tn(e) {
	return e.entityId ?? e.name;
}
function nn(e, t, n = /* @__PURE__ */ new Set(), r, i = 10, a = 10) {
	if (t === "show") return e;
	let o = i * 6e4, s = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (t.rich || t.entityId && n.has(t.entityId)) continue;
		let e = tn(t), r = s.get(e);
		r ? r.push(t) : s.set(e, [t]);
	}
	let c = /* @__PURE__ */ new Map();
	for (let e of s.values()) {
		let t = [];
		for (let n of e) t.length && t[t.length - 1].when - n.when >= o && (l(t), t = []), t.push(n);
		l(t);
	}
	function l(e) {
		if (!(e.length < a) && !((e[0].when - e[e.length - 1].when) / 36e5 > e.length)) for (let t of e) c.set(t, e);
	}
	if (c.size === 0) return e;
	let u = [], d = /* @__PURE__ */ new Set();
	for (let i of e) {
		let e = c.get(i);
		if (!e || i.entityId && n.has(i.entityId)) {
			u.push(i);
			continue;
		}
		if (d.has(e) || t === "hide") continue;
		d.add(e);
		let a = e.length, o = i.domain === "event", s = o && e.every((e) => e.verb === i.verb);
		u.push({
			...i,
			key: `chatty|${tn(i)}|${e[0].when}`,
			verb: i.isRun ? K("was triggered {n} times", r, { n: a }) : s ? K("{verb} {n} times", r, {
				n: a,
				verb: i.verb
			}) : K(o ? "fired {n} times" : "changed {n} times", r, { n: a }),
			details: i.isRun || s ? void 0 : [K("latest: {verb}", r, { verb: en(i.verb, 70) })],
			isRun: !1,
			count: 1,
			rich: !0
		});
	}
	return u;
}
function rn(e) {
	return ln[e] ?? `${e.replace(/_/g, " ")} entities`;
}
function an(e) {
	return e.startsWith("was ") ? `were ${e.slice(4)}` : e.startsWith("is ") ? `are ${e.slice(3)}` : e;
}
function on(e, t) {
	return (e.cause?.actor?.name ?? "") === (t.cause?.actor?.name ?? "") && (e.cause?.trigger ?? "") === (t.cause?.trigger ?? "");
}
function sn(e, t) {
	let n = /* @__PURE__ */ new Map(), r = [];
	for (let t of e) {
		if (t.rich || !t.entityId) continue;
		let e = `${t.domain}|${t.verb}|${t.tone}`, i = n.get(e);
		if (i && i.oldest - t.when <= 1e4) i.members.push(t), i.oldest = t.when;
		else {
			let i = {
				members: [t],
				oldest: t.when
			};
			n.set(e, i), r.push(i);
		}
	}
	let i = /* @__PURE__ */ new Map();
	for (let { members: e } of r) {
		let n = new Set(e.map((e) => e.entityId));
		if (n.size < 3) continue;
		let r = e[0], a = [...new Set(e.map((e) => e.name))], o = a.slice(0, 6).join(", ");
		i.set(r, {
			...r,
			key: `burst|${r.key}`,
			entityId: void 0,
			name: `${n.size} ${rn(r.domain)}`,
			verb: an(r.verb),
			details: [a.length > 6 ? K("{shown} and {more} more", t, {
				shown: o,
				more: a.length - 6
			}) : o],
			cause: e.every((e) => on(e, r)) ? r.cause : void 0,
			count: 1,
			stateValue: void 0,
			rich: !0
		});
		for (let t of e.slice(1)) i.set(t, null);
	}
	return i.size === 0 ? e : e.flatMap((e) => {
		if (!i.has(e)) return [e];
		let t = i.get(e);
		return t ? [t] : [];
	});
}
function cn(e, t, n = /* @__PURE__ */ new Set()) {
	let r = /* @__PURE__ */ new Set();
	for (let i of t) {
		if (i.rich || !i.entityId) continue;
		let a = e.states[i.entityId]?.attributes.entity_id;
		if (!Array.isArray(a) || a.length === 0) continue;
		let o = new Set(a.filter((e) => typeof e == "string"));
		for (let e of t) e !== i && !e.rich && e.entityId && !n.has(e.entityId) && o.has(e.entityId) && e.verb === i.verb && Math.abs(e.when - i.when) <= un && r.add(e);
	}
	return r.size ? t.filter((e) => !r.has(e)) : t;
}
var ln, un, dn = t((() => {
	$t(), ln = {
		update: "updates",
		light: "lights",
		switch: "switches",
		binary_sensor: "sensors",
		sensor: "sensors",
		cover: "covers",
		fan: "fans",
		lock: "locks",
		climate: "thermostats",
		media_player: "media players",
		input_boolean: "toggles",
		automation: "automations",
		script: "scripts",
		button: "buttons",
		number: "numbers",
		select: "selects"
	}, un = 3e4;
}));
// src/colors.ts
function fn(e) {
	let t = e.trim();
	return t in hn ? `var(--${t}-color, ${hn[t]})` : t === "primary" ? "var(--primary-color)" : t;
}
function pn(e, t, n) {
	if (!e?.length) return;
	let r, i;
	for (let a of e) a?.match && a.color && (a.match.includes(".") ? a.match === t && (i = a.color) : a.match === n && (r = a.color));
	let a = i ?? r;
	return a ? fn(a) : void 0;
}
function mn(e, t) {
	let n = t.colors;
	if (!n?.length) return e;
	for (let t of e) {
		let e = pn(n, t.entityId, t.domain);
		e && (t.accent = e);
		for (let e of t.effects ?? []) {
			let t = pn(n, e.entityId, e.domain);
			t && (e.accent = t);
		}
	}
	return e;
}
var hn, gn = t((() => {
	hn = {
		red: "#f44336",
		pink: "#e91e63",
		purple: "#926bc7",
		"deep-purple": "#6e41ab",
		indigo: "#3f51b5",
		blue: "#2196f3",
		"light-blue": "#03a9f4",
		cyan: "#00bcd4",
		teal: "#009688",
		green: "#4caf50",
		"light-green": "#8bc34a",
		lime: "#cddc39",
		yellow: "#ffeb3b",
		amber: "#ffc107",
		orange: "#ff9800",
		"deep-orange": "#ff6f22",
		brown: "#795548",
		"light-grey": "#bdbdbd",
		grey: "#9e9e9e",
		"dark-grey": "#606060",
		"blue-grey": "#607d8b",
		black: "#000000",
		white: "#ffffff"
	};
}));
// src/effects.ts
function _n(e) {
	return {
		key: e.key,
		domain: e.domain,
		name: e.name,
		verb: e.verb,
		entityId: e.entityId,
		icon: e.icon,
		fixedIcon: e.fixedIcon,
		stateValue: e.stateValue,
		accent: e.accent,
		details: e.details
	};
}
function vn(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = r.cause?.actor, i = e?.entityId ?? e?.name;
		e && (e.kind === "automation" || e.kind === "script") && i && !t.has(i) && (t.add(i), n.push(e));
	}
	return n;
}
function yn(e) {
	return e.domain === "script" && !e.isRun && /^was turned (on|off)$/.test(e.verb);
}
function bn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.entityId ?? n.name;
		t.has(e) || t.set(e, {
			...n,
			verb: "ran",
			stateValue: void 0,
			tone: "active"
		});
	}
	return [...t.values()];
}
function xn(e) {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		e && e.name === n.name && e.verb === n.verb && (e.details ?? []).join() === (n.details ?? []).join() ? e.count = (e.count ?? 1) + 1 : t.push({ ...n });
	}
	return t;
}
function Sn(e) {
	let t = e.find((e) => e.cause?.by)?.cause?.by, n = Cn(e);
	return t || n ? {
		actor: t,
		...n
	} : void 0;
}
function Cn(e) {
	let t = e.find((e) => e.cause?.trigger);
	return t ? {
		trigger: t.cause.trigger,
		triggerEntityId: t.cause.triggerEntityId
	} : void 0;
}
function wn(e, t) {
	let n = e.cause, r = n?.triggerEntityId ?? n?.source?.entityId;
	return r ? `entity|${r}` : t && n?.trigger ? `text|${n.trigger}` : void 0;
}
function Tn(e) {
	return e.flatMap((e) => {
		let t = e.some((e) => e.cause?.triggerEntityId ?? e.cause?.source?.entityId), n = (e) => wn(e, !t), r = e.filter((e) => n(e)), i = new Set(r.map((e) => n(e)));
		if (i.size <= 1) return [e];
		let a = new Map([...i].map((e) => [e, []]));
		for (let t of e) {
			let e = n(t);
			if (!e) {
				let i = 1e400;
				for (let a of r) {
					let r = Math.abs(a.when - t.when);
					r < i && (i = r, e = n(a));
				}
			}
			a.get(e).push(t);
		}
		return [...a.values()];
	});
}
function En(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.cause?.actor;
		if (!t?.entityId || t.kind !== "automation" && t.kind !== "script" || e.effects) continue;
		let r = t.entityId, i = n.get(r);
		i ? i.push(e) : n.set(r, [e]);
	}
	let r = /* @__PURE__ */ new Set(), i = [], a = t.filter((e) => !e.rich && e.cause?.actor?.kind === "service");
	for (let [, e] of n) {
		let n = [...e].sort((e, t) => e.when - t.when), o = [];
		for (let e of n) {
			let t = o[o.length - 1];
			t && e.when - t[t.length - 1].when <= On ? t.push(e) : o.push([e]);
		}
		for (let e of Tn(o)) {
			e.sort((e, t) => e.when - t.when);
			let n = e.find((e) => e.cause?.source)?.cause?.source, o = e.filter(yn), s = e.filter((e) => !o.includes(e));
			if (s.length === 0) continue;
			let c = s.some((e) => e.cause?.by);
			if (s.length < 2 && n?.cause?.actor?.kind !== "user" && !n?.soft && !c) continue;
			e.splice(0, e.length, ...s);
			for (let t of a) !r.has(t) && !e.includes(t) && t.when >= e[0].when - kn && t.when <= e[e.length - 1].when + An && e.push(t);
			e.sort((e, t) => e.when - t.when);
			let l = e[0], u = vn(e), d = xn([...e, ...bn(o)].sort((e, t) => e.when - t.when).map(_n)), f;
			if (n) f = {
				...n,
				soft: void 0,
				key: `group|${n.key}|${l.key}`,
				effects: d,
				via: u,
				count: 1,
				rich: !0
			};
			else {
				let t = u[0], n = t.kind === "script" ? "script" : "automation";
				f = {
					key: `group|${l.key}`,
					when: l.when,
					entityId: t.entityId,
					domain: n,
					name: t.name,
					verb: "ran",
					tone: "active",
					icon: Ot[n],
					isPerson: !1,
					isRun: !1,
					count: 1,
					rich: !0,
					cause: Sn(e),
					effects: d,
					accent: G(n, void 0, "on", "active", !0)
				};
			}
			for (let t of [...e, ...o]) r.add(t);
			if (!n) for (let n of t) yn(n) && n.entityId === f.entityId && n.when >= l.when - jn && n.when <= e[e.length - 1].when + jn && r.add(n);
			i.push(f);
		}
	}
	return Dn(r.size ? [...t.filter((e) => !r.has(e)), ...i] : t);
}
function Dn(e) {
	let t = e.filter(yn);
	if (!t.length) return e;
	let n = t.filter((e) => e.verb === "was turned on"), r = /* @__PURE__ */ new Set();
	return e.map((e) => {
		if (!t.includes(e)) return e;
		let i = e.entityId ?? e.name;
		return e.verb === "was turned on" ? {
			...e,
			verb: "ran",
			stateValue: void 0,
			tone: "active"
		} : (n.some((t) => (t.entityId ?? t.name) === i && t.when <= e.when) && r.add(e), e);
	}).filter((e) => !r.has(e));
}
var On, kn, An, jn, Mn = t((() => {
	At(), On = 3e4, kn = 5e3, An = 1e4, jn = 3e4;
}));
// src/format.ts
function Nn(e) {
	return e?.locale?.language ?? "en-US";
}
function Pn(e) {
	let t = new Date(e);
	return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
}
function Fn(e) {
	let t = new Date(e), n = (e) => String(e).padStart(2, "0");
	return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}`;
}
function In(e) {
	let t = e?.locale?.time_format;
	return t === "12" ? !0 : t === "24" ? !1 : new Intl.DateTimeFormat(void 0, { hour: "numeric" }).resolvedOptions().hour12 ?? !1;
}
function Ln(e, t, n = !1) {
	let r = In(t);
	return new Intl.DateTimeFormat(Nn(t), {
		hour: r ? "numeric" : "2-digit",
		minute: "2-digit",
		second: n ? "2-digit" : void 0,
		hourCycle: r ? "h12" : "h23"
	}).format(e);
}
function Rn(e, t) {
	return `${new Intl.DateTimeFormat(Nn(t), {
		weekday: "short",
		year: "numeric",
		month: "short",
		day: "numeric"
	}).format(e)}, ${Ln(e, t, !0)}`;
}
function zn(e) {
	let t = Hn.get(e);
	return t || (t = new Intl.RelativeTimeFormat(e, { numeric: "auto" }), Hn.set(e, t)), t;
}
function Bn(e, t, n) {
	let r = Math.max(0, Math.round((t - e) / 1e3)), i = Nn(n);
	if (r < 45) return K("just now", i);
	let a = Math.round(r / 60);
	if (a < 60) return zn(i).format(-a, "minute");
	let o = Math.round(a / 60);
	if (o < 24) return zn(i).format(-o, "hour");
	let s = Math.round(o / 24);
	return zn(i).format(-s, "day");
}
function Vn(e, t, n) {
	let r = Math.round((Pn(t) - Pn(e)) / 864e5), i = Nn(n);
	if (r === 0 || r === 1) {
		let e = zn(i).format(-r, "day");
		return e.charAt(0).toUpperCase() + e.slice(1);
	}
	let a = new Date(e).getFullYear() === new Date(t).getFullYear();
	return new Intl.DateTimeFormat(i, {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: a ? void 0 : "numeric"
	}).format(e);
}
var Hn, Un = t((() => {
	$t(), Hn = /* @__PURE__ */ new Map();
}));
// src/state-message.ts
function Wn(e, t, n) {
	if (t) {
		let e = er[t];
		if (e) return {
			verb: K(e[0], n),
			tone: e[1]
		};
		let r = t.replace(/_/g, " ");
		return {
			verb: K("reported {text}", n, { text: r }),
			tone: /(error|fail)/i.test(r) ? "alert" : "active"
		};
	}
	return {
		verb: K((e ? tr[e] : void 0) ?? "detected an event", n),
		tone: "active"
	};
}
function Gn(e) {
	let t = e.replace(/_/g, " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function Kn(e, t, n) {
	let r = e.states[t];
	if (r && e.formatEntityState) try {
		let t = e.formatEntityState({
			...r,
			state: n
		}, n);
		if (t) return t;
	} catch {}
	let i = r?.attributes.unit_of_measurement;
	return n !== "" && !Number.isNaN(Number(n)) ? i ? `${n} ${i}` : n : Gn(n);
}
function qn(e, t) {
	return Object.values(e.states).find((e) => e.entity_id.startsWith("zone.") && (e.attributes.friendly_name ?? "").toLowerCase() === t.toLowerCase())?.attributes.friendly_name ?? Gn(t);
}
function Jn(e, t, n, r, i) {
	let a = e.locale?.language;
	if (r === "unavailable") return {
		verb: K("became unavailable", a),
		tone: "unavailable"
	};
	if (r === "unknown") return {
		verb: K("became unknown", a),
		tone: "neutral"
	};
	let o = (n ? e.states[n] : void 0)?.attributes.device_class;
	if (t === "event") return Wn(o, i, a);
	if (Qn.has(t)) return r === "home" ? {
		verb: K("arrived home", a),
		tone: "active"
	} : r === "not_home" ? {
		verb: K("left home", a),
		tone: "inactive"
	} : {
		verb: K("arrived at {zone}", a, { zone: qn(e, r) }),
		tone: "active"
	};
	if (t === "binary_sensor" && o && Yn[o]) {
		let [e, t, n, i] = Yn[o];
		if (r === "on") return {
			verb: K(e, a),
			tone: n ?? "active"
		};
		if (r === "off") return {
			verb: K(t, a),
			tone: i ?? "inactive"
		};
	}
	let s = Xn[t]?.[r];
	if (s) return {
		verb: K(s[0], a),
		tone: s[1]
	};
	if ($n.has(t)) return {
		verb: K("was pressed", a),
		tone: "active"
	};
	if (t === "scene") return {
		verb: K("was activated", a),
		tone: "active"
	};
	if (t === "climate" && r === "off") return {
		verb: K("was turned off", a),
		tone: "inactive"
	};
	if (Zn.has(t) || r === "on" || r === "off") {
		if (r === "on") return {
			verb: K("was turned on", a),
			tone: "active"
		};
		if (r === "off") return {
			verb: K("was turned off", a),
			tone: "inactive"
		};
	}
	return {
		verb: K("changed to {value}", a, { value: en(n ? Kn(e, n, r) : Gn(r), 80) }),
		tone: "neutral"
	};
}
var Yn, Xn, Zn, Qn, $n, er, tr, nr = t((() => {
	dn(), $t(), Yn = {
		door: ["was opened", "was closed"],
		garage_door: ["was opened", "was closed"],
		opening: ["was opened", "was closed"],
		window: ["was opened", "was closed"],
		lock: ["was unlocked", "was locked"],
		motion: ["detected motion", "motion cleared"],
		moving: ["started moving", "stopped moving"],
		occupancy: ["detected occupancy", "occupancy cleared"],
		presence: ["detected presence", "presence cleared"],
		smoke: [
			"detected smoke",
			"smoke cleared",
			"alert"
		],
		gas: [
			"detected gas",
			"gas cleared",
			"alert"
		],
		carbon_monoxide: [
			"detected carbon monoxide",
			"carbon monoxide cleared",
			"alert"
		],
		moisture: [
			"detected moisture",
			"became dry",
			"alert"
		],
		problem: [
			"reported a problem",
			"problem resolved",
			"alert"
		],
		safety: [
			"is unsafe",
			"is safe",
			"alert"
		],
		tamper: [
			"detected tampering",
			"tampering cleared",
			"alert"
		],
		connectivity: ["connected", "disconnected"],
		plug: ["was plugged in", "was unplugged"],
		power: ["detected power", "lost power"],
		battery: [
			"reported low battery",
			"battery is normal",
			"alert"
		],
		battery_charging: ["started charging", "stopped charging"],
		cold: ["got cold", "is no longer cold"],
		heat: ["got hot", "is no longer hot"],
		light: ["detected light", "no longer detects light"],
		sound: ["detected sound", "no longer detects sound"],
		vibration: ["detected vibration", "vibration cleared"],
		running: ["started running", "stopped running"],
		update: ["has an update available", "is up to date"]
	}, Xn = {
		lock: {
			locked: ["was locked", "active"],
			unlocked: ["was unlocked", "inactive"],
			locking: ["is locking", "neutral"],
			unlocking: ["is unlocking", "neutral"],
			open: ["was opened", "inactive"],
			opening: ["is opening", "neutral"],
			jammed: ["is jammed", "alert"]
		},
		cover: {
			open: ["was opened", "active"],
			closed: ["was closed", "inactive"],
			opening: ["started opening", "neutral"],
			closing: ["started closing", "neutral"]
		},
		alarm_control_panel: {
			disarmed: ["was disarmed", "inactive"],
			armed_home: ["was armed (home)", "active"],
			armed_away: ["was armed (away)", "active"],
			armed_night: ["was armed (night)", "active"],
			armed_vacation: ["was armed (vacation)", "active"],
			armed_custom_bypass: ["was armed (custom bypass)", "active"],
			pending: ["is pending", "neutral"],
			arming: ["is arming", "neutral"],
			disarming: ["is disarming", "neutral"],
			triggered: ["was triggered", "alert"]
		},
		media_player: {
			playing: ["started playing", "active"],
			paused: ["paused", "neutral"],
			idle: ["is idle", "inactive"],
			buffering: ["is buffering", "neutral"],
			standby: ["went to standby", "inactive"],
			off: ["was turned off", "inactive"],
			on: ["was turned on", "active"]
		},
		vacuum: {
			cleaning: ["started cleaning", "active"],
			docked: ["returned to its dock", "inactive"],
			returning: ["is returning to its dock", "neutral"],
			paused: ["paused", "neutral"],
			idle: ["is idle", "inactive"],
			error: ["reported an error", "alert"]
		},
		lawn_mower: {
			mowing: ["started mowing", "active"],
			docked: ["returned to its dock", "inactive"],
			paused: ["paused", "neutral"],
			returning: ["is returning to its dock", "neutral"],
			error: ["reported an error", "alert"]
		},
		timer: {
			active: ["started", "active"],
			paused: ["paused", "neutral"],
			idle: ["finished", "inactive"]
		},
		sun: {
			above_horizon: ["rose", "active"],
			below_horizon: ["set", "inactive"]
		}
	}, Zn = /* @__PURE__ */ new Set([
		"light",
		"switch",
		"fan",
		"input_boolean",
		"humidifier",
		"siren",
		"remote",
		"group",
		"schedule",
		"valve",
		"water_heater",
		"automation",
		"binary_sensor",
		"calendar",
		"update"
	]), Qn = /* @__PURE__ */ new Set(["person", "device_tracker"]), $n = /* @__PURE__ */ new Set([
		"button",
		"input_button",
		"doorbell"
	]), er = {
		ring: ["rang", "active"],
		motion: ["detected motion", "active"],
		camera_motion: ["detected motion", "active"],
		person: ["detected a person", "active"],
		camera_person: ["detected a person", "active"],
		sound: ["detected sound", "active"],
		camera_sound: ["detected sound", "active"],
		press: ["was pressed", "active"],
		initial_press: ["was pressed", "active"],
		single_press: ["was pressed", "active"],
		short_press: ["was pressed", "active"],
		double_press: ["was double-pressed", "active"],
		triple_press: ["was triple-pressed", "active"],
		long_press: ["was long-pressed", "active"]
	}, tr = {
		doorbell: "rang",
		motion: "detected motion",
		button: "was pressed"
	};
}));
// src/timeline.ts
function q(e) {
	return [
		e.when,
		e.entity_id ?? e.name,
		e.state ?? e.message,
		e.context_id
	].map((e) => e ?? "").join("|");
}
function J(e, [t, n], r) {
	let i = typeof e == "number" ? e : Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, Math.round(i))) : r;
}
function rr(e) {
	return J(e.hours_to_show, X.hours, Y.hours_to_show);
}
function ir(e) {
	return J(e.max_entries, X.entries, Y.max_entries);
}
function ar(e) {
	return J(e.group_window_minutes, X.groupWindow, Y.group_window_minutes);
}
function or(e) {
	return J(e.chatty_min_events, X.chattyMinEvents, Y.chatty_min_events);
}
function sr(e) {
	return J(e.chatty_gap_minutes, X.chattyGap, Y.chatty_gap_minutes);
}
function cr(e) {
	return e.domain ?? e.entity_id?.split(".")[0] ?? "homeassistant";
}
function lr(e, t, n, r, i = !1, a = !1) {
	let o = cr(e);
	if (!i && r && e.entity_id && !(t.show_diagnostic ?? Y.show_diagnostic)) {
		let n = r.entities?.[e.entity_id], i = U(t, r).has(e.entity_id);
		if (n && (n.entity_category || n.hidden) && !i) return !1;
	}
	return !(n && (!e.entity_id || !n.has(e.entity_id)) || e.entity_id && t.exclude_entities?.includes(e.entity_id) || t.include_domains?.length && !t.include_domains.includes(o) || t.exclude_domains?.includes(o) || e.entity_id && tt(t, r, e.entity_id) || !i && (t.activity ?? Y.activity) === "meaningful" && !it(e, t, r) || (t.hide_unavailable ?? Y.hide_unavailable) && !a && wr.has(e.state ?? ""));
}
function ur(e) {
	return !!(e.context_user_id || e.context_service || e.context_event_type);
}
function dr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!n.entity_id || n.state === void 0 || n.message !== void 0) continue;
		let e = t.get(n.entity_id);
		e ? e.push(n) : t.set(n.entity_id, [n]);
	}
	let n = /* @__PURE__ */ new Set();
	for (let e of t.values()) {
		e.sort((e, t) => e.when - t.when);
		let t, r = !1;
		for (let i of e) wr.has(i.state) ? r = !0 : (r && t === i.state && !ur(i) && n.add(q(i)), t = i.state, r = !1);
	}
	return n;
}
function fr(e, t, n) {
	let r = cr(t), i = t.entity_id ? e.states[t.entity_id] : void 0, a = t.name ?? i?.attributes.friendly_name ?? t.entity_id ?? "Home Assistant", o, s = "neutral", c = St(e, t);
	if (t.state !== void 0 && t.message === void 0) ({verb: o, tone: s} = Jn(e, r, t.entity_id, t.state, t.attributes?.event_type));
	else {
		let n = t.message ?? "did something";
		if (n.match(/^triggered(?: by (.+))?$/)) {
			o = "was triggered", s = "active";
			let r = Ct(e, t);
			if (r) {
				let e = t.source ?? n.replace(/^triggered by /, "");
				c = {
					...c,
					trigger: r,
					triggerEntityId: gt(e)
				};
			}
		} else o = n, s = /(error|fail)/i.test(n) ? "alert" : "neutral";
	}
	let l = c?.actor;
	l && !l.icon && (l.icon = Ot[l.kind]);
	let u = r === "person", d = u ? i?.attributes.entity_picture : void 0, f = n.state_color ?? Y.state_color;
	return {
		key: q(t),
		when: t.when * 1e3,
		entityId: t.entity_id,
		domain: r,
		name: a,
		verb: o,
		tone: s,
		icon: Et(r, t.icon),
		stateValue: t.state,
		picture: d,
		isPerson: u,
		isRun: nt(t),
		cause: c,
		count: 1,
		accent: G(r, i?.attributes.device_class, t.state, s, f)
	};
}
function pr(e) {
	let t = e.cause;
	return `${t?.actor?.kind ?? ""}:${t?.actor?.name ?? ""}:${t?.trigger ?? ""}`;
}
function mr(e, t) {
	if (!t || !e.entity_id || !t.vacuums.has(e.entity_id)) return !1;
	let n = Kt[e.state ?? ""];
	return n ? t.items.some((t) => t.entityId === e.entity_id && t.phase === n && Math.abs(t.when - e.when * 1e3) <= 6e5) : !1;
}
function hr(e, t = !0, n = /* @__PURE__ */ new Set()) {
	let r = /* @__PURE__ */ new Set();
	for (let i of e) {
		let a = i.cause?.actor;
		if (!a?.entityId || a.kind !== "automation" && a.kind !== "script") continue;
		for (let o of e) t && o.isRun && !(o.entityId && n.has(o.entityId)) && o.entityId === a.entityId && Math.abs(o.when - i.when) <= xr && r.add(o);
		let o = i.cause?.triggerEntityId;
		if (!o) continue;
		let s = e.find((e) => e !== i && !e.isRun && e.entityId === o && e.when <= i.when + 5e3 && i.when - e.when <= xr);
		s && (r.add(s), i.cause = {
			...i.cause,
			trigger: `${s.name} ${s.verb}`,
			source: s
		});
	}
	return e.filter((e) => !r.has(e));
}
function gr(e, t, n) {
	return W(n) ? cn(e, t, U(n, e)) : t;
}
function _r(e, t) {
	if (e.domain === "light") return 4;
	if (e.domain === "binary_sensor") {
		let n = e.entityId && t.states[e.entityId]?.attributes.device_class;
		if (n && Tr.has(n)) return 4;
	}
	return 2;
}
function vr(e, t, n) {
	if (!(n.group_device_actions ?? Y.group_device_actions)) return t;
	let r = ar(n) * 6e4, i = U(n, e);
	function a(t) {
		if (t.rich || !t.entityId || i.has(t.entityId)) return;
		let n = e.entities?.[t.entityId];
		if (n) return n.device_id ? `device|${n.device_id}` : n.device_id === null ? `entity|${t.entityId}` : void 0;
	}
	let o = /* @__PURE__ */ new Map(), s = [];
	for (let e of t) {
		let t = a(e);
		if (!t) continue;
		let n = o.get(t);
		if (n && n.oldest - e.when <= r) n.members.push(e), n.oldest = e.when;
		else {
			let n = {
				members: [e],
				oldest: e.when
			};
			o.set(t, n), s.push(n);
		}
	}
	let c = /* @__PURE__ */ new Map();
	for (let { members: t } of s) {
		let n = Math.max(...t.map((t) => _r(t, e)));
		if (t.length < n) continue;
		let [r, ...i] = t;
		c.set(r, {
			...r,
			key: `devgroup|${r.key}`,
			group: [...i].reverse(),
			groupCount: t.length
		});
		for (let e of i) c.set(e, null);
	}
	return c.size === 0 ? t : t.flatMap((e) => {
		if (!c.has(e)) return [e];
		let t = c.get(e);
		return t ? [t] : [];
	});
}
function yr(e, t, n, r, i, a, o) {
	let s = r - rr(n) * 36e5, c = ir(n), l = n.collapse_repeats ?? Y.collapse_repeats, u = e.locale?.language, d = (a?.items ?? []).filter((e) => e.when >= s && e.when <= r + Cr), f = a ? {
		items: d,
		vacuums: a.vacuums
	} : void 0, p = [...t], m = p.filter((e) => e.domain === "homeassistant" && e.message === "started").map((e) => e.when), h = U(n, e), ee = n.hide_unavailable ?? Y.hide_unavailable ? dr(p) : /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map();
	for (let e of p) {
		let t = gt(nt(e) ? e.source ?? e.message?.replace(/^triggered by /, "") : e.context_event_type === "automation_triggered" || e.context_event_type === "script_started" ? e.context_source ?? e.context_message?.replace(/^triggered by /, "") : void 0);
		t && g.set(t, [...g.get(t) ?? [], e.when]);
	}
	let te = (e) => !!e.entity_id && (g.get(e.entity_id) ?? []).some((t) => e.when <= t + 5 && t - e.when <= 60), _ = /* @__PURE__ */ new Set(), ne = (e) => (n.activity ?? Y.activity) === "meaningful" ? e.domain === "homeassistant" ? e.message === "stopped" && m.some((t) => t >= e.when && t - e.when <= 900) : rt(e) || te(e) || e.entity_id && h.has(e.entity_id) || ct.has(e.domain ?? e.entity_id?.split(".")[0] ?? "") ? !1 : m.some((t) => e.when >= t - 30 && e.when <= t + 180) : !1, v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
	for (let e of p) {
		if (cr(e) !== "event" || !e.entity_id || e.state === void 0 || e.state === "unavailable" || e.state === "unknown") continue;
		let t = `${e.entity_id}|${e.state}`, n = y.get(t);
		n ? e.when < n.when ? (v.add(n), y.set(t, e)) : v.add(e) : y.set(t, e);
	}
	let b = p.filter((e) => !v.has(e)).filter((e) => {
		let t = e.when * 1e3;
		return t >= s && t <= r + Cr;
	}).filter((t) => lr(t, n, i, e) ? !0 : W(n) && te(t) && lr(t, n, i, e, !0) ? (_.add(q(t)), !0) : !1).filter((e) => !ee.has(q(e))).filter((e) => !ne(e)).filter((e) => !mr(e, f)).sort((e, t) => t.when - e.when), x = n.automation_runs ?? Y.automation_runs, S = sn(nn(gr(e, dt(e, hr(Nt(e, [...b.map((t) => {
		let r = fr(e, t, n);
		return _.has(r.key) && (r.soft = !0), r;
	}), ...d], x, n.state_color ?? Y.state_color, n.show_actions === !1 ? void 0 : o, h).sort((e, t) => t.when - e.when), x !== "all", h).filter((e) => !e.soft), n), n), n.chatty ?? Y.chatty, h, u, sr(n), or(n)), u), re = mn((W(n) ? En(e, S) : S).sort((e, t) => t.when - e.when), n), C = [], w = 0;
	for (let e of re) {
		let t = C[C.length - 1];
		if (l && t && !e.rich && !t.rich && e.entityId && t.entityId === e.entityId && t.verb === e.verb && pr(t) === pr(e) && w - e.when <= Sr) t.count += 1, w = e.when;
		else if (C.push(e), w = e.when, C.length > c) break;
	}
	let ie = vr(e, C, n).slice(0, c);
	(n.order ?? Y.order) === "oldest_first" && ie.reverse();
	let T = [];
	for (let t of ie) {
		let n = Fn(t.when), i = T[T.length - 1];
		i && i.key === n || (i = {
			key: n,
			label: Vn(t.when, r, e),
			items: []
		}, T.push(i)), i.items.push(t);
	}
	return T;
}
function br(e) {
	let t = e.text ?? `${e.name} ${e.verb}`;
	e.count > 1 && (t += ` ${e.count} times`);
	let n = e.cause;
	return n?.actor && (t += ` by ${n.actor.name}`), n?.trigger && (t += `, triggered by ${n.trigger}`), e.details?.length && (t += ` (${e.details.join(", ")})`), e.effects?.length && (t += `. ${e.effects.map((e) => `${e.name} ${e.verb}`).join(". ")}`), t;
}
var Y, X, xr, Sr, Cr, wr, Tr, Er = t((() => {
	Tt(), At(), Ft(), Yt(), ut(), dn(), gn(), Mn(), pt(), Un(), nr(), Y = {
		hours_to_show: 24,
		max_entries: 50,
		order: "newest_first",
		show_cause: !0,
		show_avatars: !0,
		show_day_headers: !0,
		state_color: !0,
		compact: !1,
		time_display: "both",
		tap_action: "more-info",
		vacuum_details: !0,
		hide_unavailable: !0,
		activity: "meaningful",
		automation_runs: "actions",
		show_actions: !0,
		chatty: "summarize",
		chatty_min_events: 10,
		chatty_gap_minutes: 60,
		show_diagnostic: !1,
		collapse_repeats: !0,
		group_device_actions: !0,
		group_window_minutes: 3
	}, X = {
		hours: [1, 720],
		entries: [1, 500],
		groupWindow: [1, 60],
		chattyMinEvents: [2, 100],
		chattyGap: [1, 180]
	}, xr = 6e4, Sr = 6e5, Cr = 3e5, wr = /* @__PURE__ */ new Set(["unavailable", "unknown"]), Tr = /* @__PURE__ */ new Set([
		"motion",
		"occupancy",
		"presence",
		"moving"
	]);
}));
pt(), Er();
var Dr = 3e3;
function Or(e, t, n, r, i, a) {
	for (let o of e) {
		let e = q(o);
		lr(o, t, n, r, !1, !0) ? (a.delete(e), i.set(e, o)) : W(t) && !i.has(e) && lr(o, t, n, r, !0, !0) && a.set(e, o);
	}
	a.size > 500 && kr(a, 500);
}
function kr(e, t) {
	if (e.size <= t) return;
	let n = new Set([...e.entries()].sort((e, t) => t[1].when - e[1].when).slice(0, t).map(([e]) => e));
	for (let t of [...e.keys()]) n.has(t) || e.delete(t);
}
// src/logbook.ts
function Ar(e, t, n, r) {
	let i = {
		type: "logbook/event_stream",
		start_time: n.toISOString()
	};
	return r && r.length > 0 && (i.entity_ids = r), e.connection.subscribeMessage((e) => t(e.events ?? []), i);
}
// src/trace.ts
dn();
var jr = 200;
function Mr(e) {
	return typeof e == "string" ? e.split(",").map((e) => e.trim()) : Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
function Nr(e) {
	return typeof e == "string" && e.trim() ? en(e.trim(), jr) : void 0;
}
function Pr(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.trace ?? {})) if (n.startsWith("action/") || n.startsWith("sequence/")) for (let e of r) {
		let n = e.result?.params;
		if (!n?.domain || !n.service) continue;
		let r = n.service_data ?? {}, i = Nr(r.message);
		if (!i) continue;
		let a = `${n.domain}.${n.service}`;
		if (n.domain === "tts") {
			let e = [
				...Mr(r.media_player_entity_id),
				...Mr(r.entity_id),
				...Mr(n.target?.entity_id)
			].filter((e) => e.startsWith("media_player."));
			t.push({
				kind: "say",
				text: i,
				speakers: [...new Set(e)],
				service: a
			});
		} else (n.domain === "notify" || n.domain === "persistent_notification") && t.push({
			kind: "notify",
			text: i,
			title: Nr(r.title),
			speakers: [],
			service: a
		});
	}
	return t;
}
function Fr(e, t, n, r = 5e3) {
	let i, a = 1e400;
	for (let o of e) {
		let e = Date.parse(o.timestamp.start);
		if (Number.isNaN(e) || e > t + r || t - e > n) continue;
		let s = Math.abs(t - e);
		s < a && (i = o, a = s);
	}
	return i;
}
var Ir = 45e3, Lr = 6e4, Rr = class {
	constructor(e) {
		this.hass = e, this.lists = /* @__PURE__ */ new Map(), this.details = /* @__PURE__ */ new Map(), this.tried = /* @__PURE__ */ new Map(), this.inflight = /* @__PURE__ */ new Map();
	}
	setHass(e) {
		this.hass = e;
	}
	item(e) {
		let [t, n] = e.split(".");
		if (t === "script") return {
			domain: t,
			itemId: n
		};
		if (t === "automation") {
			let n = this.hass.states[e]?.attributes.id;
			return typeof n == "string" || typeof n == "number" ? {
				domain: t,
				itemId: String(n)
			} : void 0;
		}
	}
	lookup(e, t, n) {
		let r = this.item(e), i = r && this.lists.get(`${r.domain}|${r.itemId}`), a = i && Fr(i.runs, t, n);
		return r && a ? this.details.get(`${r.domain}|${r.itemId}|${a.run_id}`) : void 0;
	}
	ensure(e, t, n) {
		let r = this.item(e);
		if (!r) return;
		let i = `${r.domain}|${r.itemId}`, a = this.lists.get(i), o = a && Fr(a.runs, t, n);
		if (o && this.details.has(`${i}|${o.run_id}`)) return;
		let s = `${i}|${o?.run_id ?? Math.floor(t / 6e4)}`, c = this.tried.get(s);
		if (c && Date.now() - c < Lr) return;
		let l = this.inflight.get(s);
		if (l) return l;
		let u = (async () => {
			this.tried.set(s, Date.now());
			try {
				let e = this.lists.get(i);
				if (!e || Date.now() - e.at > Ir) {
					let t = await this.hass.callWS({
						type: "trace/list",
						domain: r.domain,
						item_id: r.itemId
					});
					e = {
						at: Date.now(),
						runs: Array.isArray(t) ? t : []
					}, this.lists.set(i, e);
				}
				let a = Fr(e.runs, t, n);
				if (a && !this.details.has(`${i}|${a.run_id}`)) {
					let e = await this.hass.callWS({
						type: "trace/get",
						domain: r.domain,
						item_id: r.itemId,
						run_id: a.run_id
					});
					this.details.set(`${i}|${a.run_id}`, e);
				}
			} catch {} finally {
				this.inflight.delete(s);
			}
		})();
		return this.inflight.set(s, u), u;
	}
}, zr = l`
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    container-type: inline-size;
    container-name: wh;
    --wh-node: 32px;
    --wh-icon: 20px;
    --wh-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --wh-secondary: var(--secondary-text-color);
  }
  ha-card.compact {
    --wh-node: 24px;
    --wh-icon: 16px;
  }
  .card-header {
    flex: none;
  }
  .scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    max-height: var(--wh-max-height, none);
    padding: 0 var(--ha-space-4, 16px) var(--ha-space-2, 8px);
    overscroll-behavior: contain;
  }
  ha-card:not(.has-header) .scroll {
    padding-top: var(--ha-space-2, 8px);
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  /* Day headings */
  .day {
    position: sticky;
    top: 0;
    z-index: 2;
    padding: var(--ha-space-2, 8px) 0;
    /* Leaves room for the grouped-node ring (see .node.grouped), which paints outside
       its 32px box and would otherwise sit under this header's background. */
    margin-bottom: var(--ha-space-1, 4px);
    background: var(--wh-surface);
    -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none);
    backdrop-filter: var(--ha-card-backdrop-filter, none);
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.2);
  }

  /* Entries */
  .item {
    display: grid;
    grid-template-columns: var(--wh-node) minmax(0, 1fr);
    column-gap: var(--ha-space-3, 12px);
  }
  .rail {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .line {
    flex: 1;
    width: 2px;
    min-height: var(--ha-space-2, 8px);
    margin: var(--ha-space-1, 4px) 0;
    border-radius: 1px;
    background: var(--divider-color);
  }
  .item.last .line {
    visibility: hidden;
  }
  .node {
    position: relative;
    flex: none;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: var(--wh-node);
    height: var(--wh-node);
    border-radius: var(--ha-border-radius-circle, 50%);
    color: var(--accent);
    --mdc-icon-size: var(--wh-icon);
  }
  .node::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--accent);
    opacity: 0.2;
  }
  .node.photo::before {
    display: none;
  }
  /* A device/entity group's icon gets a ring, signalling several folded actions. */
  .node.grouped {
    box-shadow:
      0 0 0 2px var(--wh-surface),
      0 0 0 4px var(--accent);
  }
  .glyph {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    line-height: 0;
  }
  .glyph ha-state-icon,
  .glyph ha-icon {
    display: block;
    flex: none;
    width: var(--wh-icon);
    height: var(--wh-icon);
    margin: 0;
    padding: 0;
    --mdc-icon-size: var(--wh-icon);
  }
  .photo-img {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
  }
  .avatar {
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin: 0 4px -3px 6px;
    border-radius: var(--ha-border-radius-circle, 50%);
    object-fit: cover;
  }
  .avatar.initial {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font-size: var(--ha-font-size-xs, 10px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1;
  }

  .row {
    display: flex;
    justify-content: space-between;
    gap: var(--ha-space-3, 12px);
    min-width: 0;
    min-height: var(--wh-node);
    margin: 0 calc(-1 * var(--ha-space-2, 8px)) var(--ha-space-2, 8px);
    padding: 0 var(--ha-space-2, 8px) var(--ha-space-1, 4px);
    border-radius: var(--ha-border-radius-md, 8px);
    outline: none;
  }
  .row.clickable {
    cursor: pointer;
  }
  .row.clickable:hover {
    background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
  }
  .row.clickable:active {
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }
  .row.clickable:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .body {
    min-width: 0;
    flex: 1;
    /* Center the first line against the icon. */
    padding-top: var(--ha-space-1, 4px);
  }
  .primary {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-normal, 400);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .subject {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .secondary {
    margin-top: 2px;
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .link {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    text-underline-offset: 2px;
    cursor: pointer;
  }
  .link:hover {
    color: var(--primary-text-color);
    text-decoration-color: currentColor;
  }
  .link:focus-visible {
    outline: 2px solid var(--primary-color);
    border-radius: 2px;
  }
  .effects {
    list-style: none;
    margin: var(--ha-space-2, 8px) 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
  }
  .effect {
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
    padding: 2px var(--ha-space-1, 4px);
    margin: 0 calc(-1 * var(--ha-space-1, 4px));
    border-radius: var(--ha-border-radius-sm, 4px);
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    line-height: 1.3;
    outline: none;
  }
  .effect.clickable {
    cursor: pointer;
  }
  .effect.clickable:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .effect.clickable:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .e-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    color: var(--accent);
    --mdc-icon-size: 16px;
  }
  .e-icon ha-state-icon,
  .e-icon ha-icon {
    display: block;
    width: 16px;
    height: 16px;
  }
  .e-name {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .e-count {
    color: var(--wh-secondary);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .e-details {
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-s, 12px);
  }
  .group-caption {
    display: flex;
    align-items: center;
    gap: 2px;
    cursor: pointer;
    outline: none;
    margin-left: calc(-1 * var(--ha-space-1, 4px));
    border-radius: var(--ha-border-radius-sm, 4px);
  }
  .group-caption:hover {
    color: var(--primary-text-color);
  }
  .group-caption:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .group-caption .chevron {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .group-members {
    list-style: none;
    margin: var(--ha-space-1, 4px) 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    border-left: 2px solid var(--divider-color);
    padding-left: var(--ha-space-2, 8px);
  }
  .group-member {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: 2px var(--ha-space-1, 4px);
    margin: 0 calc(-1 * var(--ha-space-1, 4px));
    border-radius: var(--ha-border-radius-sm, 4px);
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.3;
    outline: none;
  }
  .group-member.clickable {
    cursor: pointer;
  }
  .group-member.clickable:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .group-member.clickable:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .gm-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    --mdc-icon-size: 14px;
  }
  .gm-icon ha-state-icon,
  .gm-icon ha-icon {
    display: block;
    width: 14px;
    height: 14px;
  }
  .gm-text {
    flex: 1;
    min-width: 0;
  }
  .gm-name {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .gm-time {
    flex: none;
    font-variant-numeric: tabular-nums;
  }
  .count {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    height: 20px;
    margin-left: var(--ha-space-1, 4px);
    padding: 0 var(--ha-space-2, 8px);
    border: 1px solid var(--ha-card-border-color, var(--divider-color));
    border-radius: var(--ha-border-radius-pill, 9999px);
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1;
    vertical-align: 1px;
  }

  /* Trailing meta */
  .time {
    flex: none;
    padding-top: var(--ha-space-1, 4px);
    text-align: right;
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.3;
  }
  .time .abs {
    display: block;
    color: var(--primary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }

  .state {
    padding: var(--ha-space-8, 32px) var(--ha-space-2, 8px);
    text-align: center;
    color: var(--wh-secondary);
    font-size: var(--ha-font-size-m, 14px);
  }
  .state ha-icon {
    display: block;
    margin: 0 auto var(--ha-space-2, 8px);
    --mdc-icon-size: 36px;
    color: var(--disabled-text-color);
  }

  ha-card.compact .body,
  ha-card.compact .time {
    padding-top: 0;
  }
  ha-card.compact .row {
    margin-bottom: var(--ha-space-1, 4px);
  }

  @container wh (max-width: 340px) {
    .row {
      flex-direction: column;
      gap: 0;
    }
    .time {
      display: flex;
      gap: var(--ha-space-2, 8px);
      padding-top: 0;
      text-align: left;
    }
    .time .abs {
      display: inline;
    }
    .body {
      padding-top: var(--ha-space-1, 4px);
    }
    .item {
      column-gap: var(--ha-space-2, 8px);
    }
  }
`;
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function Z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
var Br = /* @__PURE__ */ n({ WhatHappenedCardEditor: () => Q }), Vr, Hr, Ur, Wr, Gr, Kr, qr, Jr, Yr, Q, Xr = t((() => {
	Ne(), Er(), Hr = [
		"alarm_control_panel",
		"automation",
		"binary_sensor",
		"button",
		"climate",
		"cover",
		"device_tracker",
		"fan",
		"input_boolean",
		"light",
		"lock",
		"media_player",
		"person",
		"scene",
		"script",
		"sensor",
		"siren",
		"sun",
		"switch",
		"update",
		"vacuum"
	].map((e) => ({
		value: e,
		label: e
	})), Ur = {
		title: "Title",
		show_day_headers: "Show day headings (Today, Yesterday)",
		hours_to_show: "Time window",
		max_entries: "Maximum number of entries",
		order: "Order",
		target: "Only show activity of",
		exclude_entities: "Hide these entities",
		hide_devices: "Hide these devices",
		also_show_entities: "Also show these entities",
		also_show_domains: "Also show these domains",
		also_show_labels: "Also show these labels",
		colors: "Icon colors",
		include_domains: "Only these domains",
		exclude_domains: "Hide these domains",
		show_cause: "Show why it happened (who / what / trigger)",
		show_avatars: "Show profile pictures",
		state_color: "Show state color",
		compact: "Compact layout",
		time_display: "Time",
		tap_action: "Tap action",
		max_height: "Maximum height",
		vacuum_details: "TapoVac-ADV: show cleaning runs with rooms, duration and reason",
		activity: "What to show",
		automation_runs: "Automation and script runs",
		show_actions: "Show what automations said or sent (needs an admin user)",
		chatty: "Very frequent entities",
		chatty_min_events: "Minimum entries",
		chatty_gap_minutes: "Quiet gap that starts a new group",
		show_diagnostic: "Include diagnostic, configuration and hidden entities",
		hide_unavailable: "Hide unavailable / unknown states",
		collapse_repeats: "Merge rapid repeats of the same event",
		group_device_actions: "Group a device's different actions together",
		group_window_minutes: "Grouping window"
	}, Wr = {
		colors: "Pick a domain (light, input_boolean, …) or a single entity and the color of its icons. An entity beats its domain.",
		title: "Leave empty to show no title.",
		also_show_entities: "Shown even when the default view would hide them (helpers, buttons, diagnostic entities, restart noise, very frequent entities). Pick an automation or script to always list its runs. Also the way to keep one entity of a hidden device visible.",
		hide_devices: "Every entity of these devices is hidden, handy for a device with many sensors (a presence sensor, a laptop). Add an entity to \"Also show these entities\" to keep just that one visible.",
		also_show_labels: "Everything carrying one of these labels (entities and devices) is shown like an entity in the list above. Handy for a \"watch this\" label.",
		also_show_domains: "Added to the default view, e.g. sensor or update. Pick from the list or type your own.",
		hours_to_show: "How far back the timeline reaches, in hours (1 – 720).",
		max_entries: "Between 1 and 500. Rapid repeats count as one entry when merging is on.",
		target: "Leave empty to show everything. Choose areas, devices, entities or labels to narrow it.",
		include_domains: "Leave empty for all domains. Pick from the list or type your own.",
		activity: "Recommended hides clocks, text and number sensors and update entities.",
		automation_runs: "Most runs are plumbing. By default only what a run said on a speaker or sent as a notification is shown, as its own entry.",
		chatty: "Entities with at least `chatty_min_events` entries at a pace of one per hour or faster, such as a clock sensor or an automation that runs every 15 minutes. A quiet stretch of `chatty_gap_minutes` starts a new group.",
		chatty_min_events: "How many entries, at least, before a burst counts as chatty.",
		chatty_gap_minutes: "How long a pause, in minutes, between entries ends a chatty burst and starts a new group.",
		max_height: "Pixels. Only needed in Masonry and Panel views. In Sections views, resize the card with its handles.",
		group_device_actions: "A chatty device (a laptop, a presence sensor with many sub-sensors) gets one expandable entry instead of one row per sensor.",
		group_window_minutes: "How close together, in minutes, actions of one device have to be."
	}, Gr = [
		{
			name: "title",
			selector: { text: {} }
		},
		{
			name: "show_day_headers",
			selector: { boolean: {} }
		},
		{
			type: "grid",
			name: "",
			schema: [{
				name: "hours_to_show",
				selector: { number: {
					min: X.hours[0],
					max: X.hours[1],
					step: 1,
					mode: "box",
					unit_of_measurement: "h"
				} }
			}, {
				name: "max_entries",
				selector: { number: {
					min: X.entries[0],
					max: X.entries[1],
					step: 1,
					mode: "box"
				} }
			}]
		},
		{
			name: "order",
			selector: { select: {
				mode: "dropdown",
				options: [{
					value: "newest_first",
					label: "Newest first"
				}, {
					value: "oldest_first",
					label: "Oldest first"
				}]
			} }
		}
	], Kr = [
		{
			name: "target",
			selector: { target: {} }
		},
		{
			name: "exclude_entities",
			selector: { entity: { multiple: !0 } }
		},
		{
			name: "hide_devices",
			selector: { device: { multiple: !0 } }
		},
		{
			name: "also_show_entities",
			selector: { entity: { multiple: !0 } }
		},
		{
			name: "also_show_labels",
			selector: { label: { multiple: !0 } }
		},
		{
			name: "also_show_domains",
			selector: { select: {
				multiple: !0,
				custom_value: !0,
				mode: "dropdown",
				options: Hr
			} }
		},
		{
			name: "include_domains",
			selector: { select: {
				multiple: !0,
				custom_value: !0,
				mode: "dropdown",
				options: Hr
			} }
		},
		{
			name: "exclude_domains",
			selector: { select: {
				multiple: !0,
				custom_value: !0,
				mode: "dropdown",
				options: Hr
			} }
		}
	], qr = [
		{
			name: "colors",
			selector: { object: {
				multiple: !0,
				label_field: "match",
				fields: {
					match: {
						label: "Domain or entity id",
						required: !0,
						selector: { text: {} }
					},
					color: {
						label: "Color",
						required: !0,
						selector: { ui_color: {} }
					}
				}
			} }
		},
		{
			name: "show_cause",
			selector: { boolean: {} }
		},
		{
			name: "show_avatars",
			selector: { boolean: {} }
		},
		{
			name: "state_color",
			selector: { boolean: {} }
		},
		{
			name: "compact",
			selector: { boolean: {} }
		},
		{
			name: "time_display",
			selector: { select: {
				mode: "dropdown",
				options: [
					{
						value: "both",
						label: "Clock time and relative"
					},
					{
						value: "absolute",
						label: "Clock time only"
					},
					{
						value: "relative",
						label: "Relative only"
					}
				]
			} }
		},
		{
			name: "tap_action",
			selector: { select: {
				mode: "dropdown",
				options: [{
					value: "more-info",
					label: "Open more info"
				}, {
					value: "none",
					label: "Do nothing"
				}]
			} }
		},
		{
			name: "max_height",
			selector: { number: {
				min: 100,
				max: 2e3,
				step: 10,
				mode: "box",
				unit_of_measurement: "px"
			} }
		}
	], Jr = [
		{
			name: "activity",
			selector: { select: {
				mode: "dropdown",
				options: [{
					value: "meaningful",
					label: "Things that happened (recommended)"
				}, {
					value: "everything",
					label: "Everything, including sensors and clocks"
				}]
			} }
		},
		{
			name: "automation_runs",
			selector: { select: {
				mode: "dropdown",
				options: [
					{
						value: "actions",
						label: "Only what they said or sent (recommended)"
					},
					{
						value: "all",
						label: "Every run"
					},
					{
						value: "none",
						label: "Never"
					}
				]
			} }
		},
		{
			name: "chatty",
			selector: { select: {
				mode: "dropdown",
				options: [
					{
						value: "summarize",
						label: "Summarize in one entry"
					},
					{
						value: "hide",
						label: "Hide"
					},
					{
						value: "show",
						label: "Show every entry"
					}
				]
			} }
		},
		{
			type: "grid",
			name: "",
			schema: [{
				name: "chatty_min_events",
				selector: { number: {
					min: X.chattyMinEvents[0],
					max: X.chattyMinEvents[1],
					step: 1,
					mode: "box"
				} }
			}, {
				name: "chatty_gap_minutes",
				selector: { number: {
					min: X.chattyGap[0],
					max: X.chattyGap[1],
					step: 1,
					mode: "box",
					unit_of_measurement: "min"
				} }
			}]
		},
		{
			name: "show_actions",
			selector: { boolean: {} }
		},
		{
			name: "show_diagnostic",
			selector: { boolean: {} }
		},
		{
			name: "vacuum_details",
			selector: { boolean: {} }
		},
		{
			name: "hide_unavailable",
			selector: { boolean: {} }
		},
		{
			name: "collapse_repeats",
			selector: { boolean: {} }
		},
		{
			name: "group_device_actions",
			selector: { boolean: {} }
		},
		{
			name: "group_window_minutes",
			selector: { number: {
				min: X.groupWindow[0],
				max: X.groupWindow[1],
				step: 1,
				mode: "box",
				unit_of_measurement: "min"
			} }
		}
	], Yr = [
		{
			id: "source",
			header: "What to include",
			icon: "mdi:filter-variant",
			schema: Kr
		},
		{
			id: "display",
			header: "Appearance",
			icon: "mdi:palette-outline",
			schema: qr
		},
		{
			id: "rules",
			header: "Rules",
			icon: "mdi:tune-variant",
			schema: Jr
		}
	], Q = (Vr = class extends z {
		constructor(...e) {
			super(...e), this._computeLabel = (e) => Ur[e.name] ?? e.name, this._computeHelper = (e) => Wr[e.name];
		}
		setConfig(e) {
			this._config = e;
		}
		_data() {
			return {
				...Y,
				...this._config
			};
		}
		_valueChanged(e) {
			if (e.stopPropagation(), !this._config) return;
			let t = e.detail.value, n = { type: this._config.type };
			for (let [e, r] of Object.entries(t)) e !== "type" && (r === void 0 || r === "" || Array.isArray(r) && r.length === 0 || e === "target" && (!r || Object.keys(r).length === 0) || (Y[e] !== r || e in this._config) && (n[e] = r));
			this._config = n, this.dispatchEvent(new CustomEvent("config-changed", {
				detail: { config: this._config },
				bubbles: !0,
				composed: !0
			}));
		}
		_deviceEntities(e) {
			let t = this.hass;
			return t?.entities ? Object.values(t.entities).filter((t) => t.device_id === e).map((e) => ({
				entityId: e.entity_id,
				name: t.states[e.entity_id]?.attributes.friendly_name ?? e.entity_id
			})).sort((e, t) => e.name.localeCompare(t.name)) : [];
		}
		_toggleAlsoShow(e, t) {
			if (!this._config) return;
			let n = this._config.also_show_entities ?? [], r = t ? [.../* @__PURE__ */ new Set([...n, e])] : n.filter((t) => t !== e);
			this._config = {
				...this._config,
				also_show_entities: r
			}, this.dispatchEvent(new CustomEvent("config-changed", {
				detail: { config: this._config },
				bubbles: !0,
				composed: !0
			}));
		}
		_renderDeviceExceptions() {
			let e = this._config?.hide_devices;
			if (!e?.length || !this.hass) return F;
			let t = new Set(this._config?.also_show_entities ?? []);
			return N`
      <div class="device-exceptions">
        ${e.map((e) => {
				let n = this._deviceEntities(e);
				if (!n.length) return F;
				let r = this.hass?.devices?.[e]?.name ?? e;
				return N`
            <p class="device-exceptions-title">${r}: keep visible</p>
            <ul class="device-exceptions-list">
              ${n.map((e) => N`
                  <li>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${t.has(e.entityId)}
                        @change=${(t) => this._toggleAlsoShow(e.entityId, t.target.checked)}
                      />
                      ${e.name}
                    </label>
                  </li>
                `)}
            </ul>
          `;
			})}
      </div>
    `;
		}
		_form(e) {
			return N`<ha-form
      .hass=${this.hass}
      .data=${this._data()}
      .schema=${e}
      .computeLabel=${this._computeLabel}
      .computeHelper=${this._computeHelper}
      @value-changed=${this._valueChanged}
    ></ha-form>`;
		}
		render() {
			return !this.hass || !this._config ? F : N`
      ${this._form(Gr)}
      ${Yr.map((e) => N`
          <ha-expansion-panel outlined .header=${e.header} .expanded=${e.id === "source"}>
            <ha-icon slot="leading-icon" .icon=${e.icon}></ha-icon>
            <div class="panel-content">
              ${this._form(e.schema)}
              ${e.id === "source" ? this._renderDeviceExceptions() : F}
            </div>
          </ha-expansion-panel>
        `)}
    `;
		}
	}, Vr.styles = l`
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    ha-expansion-panel ha-icon {
      color: var(--secondary-text-color);
    }
    .panel-content {
      padding: 0 16px 16px;
    }
    .device-exceptions {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--divider-color);
    }
    .device-exceptions-title {
      margin: 8px 0 4px;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .device-exceptions-list {
      list-style: none;
      margin: 0 0 8px;
      padding: 0;
    }
    .device-exceptions-list label {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 2px 0;
      font-size: 0.9em;
    }
  `, Vr), Z([Ie({ attribute: !1 })], Q.prototype, "hass", void 0), Z([B()], Q.prototype, "_config", void 0), Q = Z([Pe("what-happened-card-editor")], Q);
}));
Ne(), Ke(), Un(), $t(), Yt(), Er();
var Zr, Qr = 6e4, $ = (Zr = class extends z {
	constructor(...e) {
		super(...e), this._groups = [], this._loading = !0, this._now = Date.now(), this._expandedGroups = /* @__PURE__ */ new Set(), this._entries = /* @__PURE__ */ new Map(), this._soft = /* @__PURE__ */ new Map(), this._subToken = 0, this._vacuums = /* @__PURE__ */ new Map(), this._vacUnsubs = [], this._vacToken = 0, this._traceBudget = 0, this._registryRefs = [], this._resolveRun = (e) => {
			let t = this._hass;
			if (!t || !e.entityId) return;
			let n = this._traces ??= new Rr(t), r = n.lookup(e.entityId, e.when, 15e3);
			if (r) return Pr(r);
			this._traceBudget-- > 0 && n.ensure(e.entityId, e.when, 15e3)?.then(() => this._scheduleRecompute());
		};
	}
	static async getConfigElement() {
		return await Promise.resolve().then(() => (Xr(), Br)), document.createElement("what-happened-card-editor");
	}
	static getStubConfig() {
		return {
			title: "What happened",
			hours_to_show: 24,
			max_entries: 50
		};
	}
	setConfig(e) {
		if (!e || typeof e != "object") throw Error("Invalid configuration");
		if (e.target !== void 0 && (typeof e.target != "object" || e.target === null)) throw Error("`target` must be an object with entity_id, device_id, area_id or label_id");
		this._config = { ...e }, this._subKey = void 0, this._vacKey = void 0, this._ensureSubscription(), this._scheduleRecompute();
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, this._traces?.setHass(e);
		let n = [
			e.entities,
			e.devices,
			e.areas
		], r = n.some((e, t) => e !== this._registryRefs[t]);
		this._registryRefs = n, (t || r) && (this._ensureSubscription(), this._scheduleRecompute());
	}
	get hass() {
		return this._hass;
	}
	getCardSize() {
		let e = this._config;
		if (e?.max_height) return Math.max(3, Math.ceil(e.max_height / 50));
		let t = this._groups.reduce((e, t) => e + t.items.length, 0);
		return Math.min(12, Math.max(3, Math.ceil(t * 1.2) + 1));
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 6,
			min_columns: 3,
			min_rows: 2
		};
	}
	connectedCallback() {
		super.connectedCallback(), this._tick = window.setInterval(() => {
			this._now = Date.now(), this._refreshHistories(), this._recompute();
		}, Qr), this._hass && this._config && (this._subKey = void 0, this._vacKey = void 0, this._ensureSubscription(), this._scheduleRecompute());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearInterval(this._tick), window.clearTimeout(this._recomputeTimer), this._unsubscribe(), this._unsubscribeVacuums(), this._subKey = void 0, this._vacKey = void 0;
	}
	_unsubscribe() {
		this._subToken++, this._unsub?.(), this._unsub = void 0;
	}
	_ensureSubscription() {
		this._ensureLogbook(), this._ensureVacuums();
	}
	_unsubscribeVacuums() {
		this._vacToken++;
		for (let e of this._vacUnsubs) e();
		this._vacUnsubs = [];
	}
	_vacuumVisible(e, t) {
		return this._allowed && !this._allowed.has(e) || t.exclude_entities?.includes(e) || t.include_domains?.length && !t.include_domains.includes("vacuum") ? !1 : !t.exclude_domains?.includes("vacuum");
	}
	_ensureVacuums() {
		let e = this._hass, t = this._config;
		if (!e || !t || !this.isConnected) return;
		let n = t.vacuum_details === !1 ? [] : It(e).filter((e) => this._vacuumVisible(e, t)), r = JSON.stringify([...n].sort());
		if (r === this._vacKey) return;
		this._vacKey = r, this._unsubscribeVacuums(), this._vacuums.clear();
		let i = this._vacToken;
		for (let t of n) {
			let n = {
				entityId: t,
				log: [],
				runs: []
			};
			this._vacuums.set(t, n), e.connection.subscribeMessage((e) => {
				i === this._vacToken && (n.log = e.log ?? [], this._refreshHistory(n), this._scheduleRecompute());
			}, {
				type: "tapo_rv30/planner/subscribe",
				entity_id: t
			}).then((e) => {
				i === this._vacToken ? this._vacUnsubs.push(e) : e();
			}).catch(() => void 0), this._refreshHistory(n);
		}
	}
	_refreshHistory(e) {
		let t = this._hass;
		if (!t) return;
		let n = this._vacToken;
		t.callWS({
			type: "tapo_rv30/history/list",
			entity_id: e.entityId
		}).then((t) => {
			n === this._vacToken && (e.runs = (t.runs ?? []).filter((e) => e.started), this._scheduleRecompute());
		}).catch(() => void 0);
	}
	_refreshHistories() {
		for (let e of this._vacuums.values()) this._refreshHistory(e);
	}
	_ensureLogbook() {
		let e = this._hass, t = this._config;
		if (!e || !t || !this.isConnected) return;
		let n;
		$e(t.target) && (n = et(e, t.target));
		let r = rr(t), i = JSON.stringify([r, n ? [...n].sort() : null]);
		if (i === this._subKey) {
			this._allowed = n;
			return;
		}
		if (this._subKey = i, this._allowed = n, this._unsubscribe(), this._entries.clear(), this._soft.clear(), this._error = void 0, n && n.size === 0) {
			this._loading = !1;
			return;
		}
		this._loading = !0;
		let a = this._subToken;
		Ar(e, (e) => {
			if (a !== this._subToken) return;
			let t = this._config;
			t && Or(e, t, this._allowed, this._hass, this._entries, this._soft), kr(this._entries, Dr), this._loading = !1, this._scheduleRecompute();
		}, /* @__PURE__ */ new Date(Date.now() - r * 36e5), n ? [...n] : void 0).then((e) => {
			a === this._subToken ? this._unsub = e : e();
		}).catch((e) => {
			a === this._subToken && (this._loading = !1, this._error = e instanceof Error ? e.message : "Could not load the logbook");
		});
	}
	_scheduleRecompute() {
		window.clearTimeout(this._recomputeTimer), this._recomputeTimer = window.setTimeout(() => this._recompute(), 50);
	}
	_recompute() {
		if (!this._hass || !this._config) return;
		this._now = Date.now(), this._traceBudget = 40;
		let e = yr(this._hass, [...this._entries.values(), ...this._soft.values()], this._config, this._now, this._allowed, this._extraItems(), this._resolveRun);
		this._groups = e;
	}
	_extraItems() {
		let e = this._hass, t = this._config, n = /* @__PURE__ */ new Set(), r = [];
		if (e && t) for (let i of this._vacuums.values()) (i.log.length || i.runs.length) && (n.add(i.entityId), r.push(...Wt(e, i, t)));
		return {
			items: r,
			vacuums: n
		};
	}
	_moreInfo(e) {
		e && this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_onRowClick(e) {
		(this._config?.tap_action ?? Y.tap_action) !== "none" && this._moreInfo(e.entityId);
	}
	_onRowKey(e, t) {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._onRowClick(t));
	}
	_toggleGroup(e, t) {
		e.stopPropagation();
		let n = new Set(this._expandedGroups);
		n.has(t) ? n.delete(t) : n.add(t), this._expandedGroups = n;
	}
	render() {
		let e = this._config;
		if (!e) return F;
		let t = this._groups.reduce((e, t) => e + t.items.length, 0), n = this._groups[this._groups.length - 1], r = n?.items[n.items.length - 1]?.key;
		return N`
      <ha-card
        class=${V({
			compact: e.compact ?? Y.compact,
			"has-header": !!e.title
		})}
        style=${Qe({ "--wh-max-height": e.max_height ? `${e.max_height}px` : "" })}
      >
        ${e.title ? N`<h1 class="card-header">${e.title}</h1>` : F}
        <div class="scroll">
          ${this._error ? N`<ha-alert alert-type="error">${this._error}</ha-alert>` : this._loading && t === 0 ? N`<div class="state">Loading…</div>` : t === 0 ? this._renderEmpty(e) : N`<ol>
                      ${this._groups.map((t) => this._renderGroup(t, e, r))}
                    </ol>`}
        </div>
      </ha-card>
    `;
	}
	_renderEmpty(e) {
		let t = rr(e), n = t % 24 == 0 && t > 24 ? `${t / 24} days` : t === 1 ? "hour" : `${t} hours`, r = t === 1 ? "No activity in the last hour" : `No activity in the last ${n}`;
		return N`<div class="state">
      <ha-icon icon="mdi:timeline-clock-outline"></ha-icon>${r}
    </div>`;
	}
	_renderGroup(e, t, n) {
		let r = t.show_day_headers ?? Y.show_day_headers;
		return N`
      ${r ? N`<li class="day" role="presentation">${e.label}</li>` : F}
      ${e.items.map((e) => this._renderItem(e, t, e.key === n))}
    `;
	}
	_renderIcon(e) {
		let t = e.entityId && !e.fixedIcon ? this._hass?.states[e.entityId] : void 0;
		return N`<span class="glyph"
      >${t ? N`<ha-state-icon
              .hass=${this._hass}
              .stateObj=${t}
              .stateValue=${e.stateValue}
            ></ha-state-icon>` : N`<ha-icon .icon=${e.icon}></ha-icon>`}</span
    >`;
	}
	_renderItem(e, t, n) {
		let r = t.show_avatars ?? Y.show_avatars, i = t.show_cause ?? Y.show_cause, a = !!e.entityId && (t.tap_action ?? Y.tap_action) !== "none", o = r && e.picture, s = !!e.groupCount && e.groupCount > 1;
		return N`
      <li class=${V({
			item: !0,
			last: n
		})}>
        <div class="rail">
          <div
            class=${V({
			node: !0,
			photo: !!o,
			grouped: s
		})}
            style=${Qe({ "--accent": e.accent })}
          >
            ${o ? N`<img class="photo-img" src=${e.picture} alt="" loading="lazy" />` : this._renderIcon(e)}
          </div>
          <div class="line"></div>
        </div>
        <div
          class=${V({
			row: !0,
			clickable: a
		})}
          style=${Qe({ "--accent": e.accent })}
          role=${a ? "button" : "text"}
          tabindex=${a ? "0" : "-1"}
          aria-label=${br(e)}
          @click=${() => this._onRowClick(e)}
          @keydown=${(t) => this._onRowKey(t, e)}
        >
          <div class="body">
            <div class="primary">
              ${e.text ? e.text : N`<span class="subject">${e.name}</span> ${e.verb}`}
              ${e.count > 1 ? N`<span class="count">×${e.count}</span>` : F}
            </div>
            ${e.details?.length ? N`<div class="secondary">${e.details.join(" · ")}</div>` : F}
            ${i ? this._renderCause(e, r) : F}
            ${i ? this._renderVia(e) : F} ${this._renderEffects(e)}
            ${s ? this._renderGroupCaption(e, t) : F}
            ${s && this._expandedGroups.has(e.key) ? this._renderGroupMembers(e) : F}
          </div>
          ${this._renderTime(e, t)}
        </div>
      </li>
    `;
	}
	_renderAvatar(e) {
		return e.picture ? N`<img class="avatar" src=${e.picture} alt="" loading="lazy" />` : N`<span class="avatar initial">${e.name.charAt(0).toUpperCase()}</span>`;
	}
	_renderCause(e, t) {
		let n = e.cause;
		if (!n || !n.actor && !n.trigger) return F;
		let r = n.by ?? n.actor, i = n.by ? n.actor : void 0, a = !!r?.entityId && (this._config?.tap_action ?? Y.tap_action) !== "none";
		return N`
      <div class="secondary">
        ${r ? N`by${t && r.kind === "user" ? this._renderAvatar(r) : F}
              ${a ? this._actorLink(r) : N`<span title=${r.detail ?? r.name}>${r.name}</span>`}` : F}${i ? N`, via ${this._actorLink(i)}` : F}${r && n.trigger ? ", " : F}${n.trigger ? N`${r ? "triggered by" : "by"} ${n.trigger}` : F}
      </div>
    `;
	}
	_actorLink(e) {
		return N`<span
      class="link"
      role="button"
      tabindex="0"
      title=${e.detail ? `${e.name} – ${e.detail}` : e.name}
      @click=${(t) => {
			t.stopPropagation(), this._moreInfo(e.entityId);
		}}
      @keydown=${(t) => {
			t.stopPropagation(), (t.key === "Enter" || t.key === " ") && (t.preventDefault(), this._moreInfo(e.entityId));
		}}
      >${e.name}</span
    >`;
	}
	_renderVia(e) {
		if (!e.via?.length) return F;
		let t = (this._config?.tap_action ?? Y.tap_action) !== "none";
		return N`<div class="secondary">
      via
      ${e.via.map((e, n) => N`${n ? ", " : F}${e.entityId && t ? this._actorLink(e) : e.name}`)}
    </div>`;
	}
	_renderGroupCaption(e, t) {
		let n = t.group_window_minutes ?? Y.group_window_minutes, r = K("{count} changes in the last {minutes} min", this._hass?.locale?.language, {
			count: e.groupCount,
			minutes: n
		}), i = this._expandedGroups.has(e.key);
		return N`
      <div
        class="secondary group-caption"
        role="button"
        tabindex="0"
        aria-expanded=${i ? "true" : "false"}
        @click=${(t) => this._toggleGroup(t, e.key)}
        @keydown=${(t) => {
			(t.key === "Enter" || t.key === " ") && (t.preventDefault(), this._toggleGroup(t, e.key));
		}}
      >
        <ha-icon class="chevron" icon=${i ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
        ${r}
      </div>
    `;
	}
	_renderGroupMembers(e) {
		let t = (this._config?.tap_action ?? Y.tap_action) !== "none";
		return N`<ul class="group-members">
      ${e.group?.map((e) => {
			let n = e.entityId && !e.fixedIcon ? this._hass?.states[e.entityId] : void 0, r = t && !!e.entityId;
			return N`<li
          class=${V({
				"group-member": !0,
				clickable: r
			})}
          role=${r ? "button" : "text"}
          tabindex=${r ? "0" : "-1"}
          @click=${(t) => {
				r && (t.stopPropagation(), this._moreInfo(e.entityId));
			}}
          @keydown=${(t) => {
				(t.key === "Enter" || t.key === " ") && r && (t.stopPropagation(), t.preventDefault(), this._moreInfo(e.entityId));
			}}
        >
          <span class="gm-icon"
            >${n ? N`<ha-state-icon
                    .hass=${this._hass}
                    .stateObj=${n}
                    .stateValue=${e.stateValue}
                  ></ha-state-icon>` : N`<ha-icon .icon=${e.icon}></ha-icon>`}</span
          >
          <span class="gm-text"><span class="gm-name">${e.name}</span> ${e.verb}</span>
          <span class="gm-time">${Ln(e.when, this._hass)}</span>
        </li>`;
		})}
    </ul>`;
	}
	_renderEffects(e) {
		if (!e.effects?.length) return F;
		let t = (this._config?.tap_action ?? Y.tap_action) !== "none";
		return N`<ul class="effects">
      ${e.effects.map((e) => {
			let n = e.entityId && !e.fixedIcon ? this._hass?.states[e.entityId] : void 0, r = t && !!e.entityId;
			return N`<li
          class=${V({
				effect: !0,
				clickable: r
			})}
          style=${Qe({ "--accent": e.accent })}
          role=${r ? "button" : "text"}
          tabindex=${r ? "0" : "-1"}
          @click=${(t) => {
				r && (t.stopPropagation(), this._moreInfo(e.entityId));
			}}
          @keydown=${(t) => {
				(t.key === "Enter" || t.key === " ") && (t.stopPropagation(), t.preventDefault(), r && this._moreInfo(e.entityId));
			}}
        >
          <span class="e-icon"
            >${n ? N`<ha-state-icon
                    .hass=${this._hass}
                    .stateObj=${n}
                    .stateValue=${e.stateValue}
                  ></ha-state-icon>` : N`<ha-icon .icon=${e.icon}></ha-icon>`}</span
          >
          <span class="e-text"
            ><span class="e-name">${e.name}</span> ${e.verb}${e.count && e.count > 1 ? N`<span class="e-count"> ×${e.count}</span>` : F}${e.details?.length ? N`<span class="e-details"> · ${e.details.join(" · ")}</span>` : F}</span
          >
        </li>`;
		})}
    </ul>`;
	}
	_renderTime(e, t) {
		let n = t.time_display ?? Y.time_display, r = Ln(e.when, this._hass), i = Bn(e.when, this._now, this._hass);
		return N`
      <div class="time" title=${Rn(e.when, this._hass)}>
        ${n === "relative" ? F : N`<span class="abs">${r}</span>`}
        ${n === "absolute" ? F : N`<span class="rel">${i}</span>`}
      </div>
    `;
	}
}, Zr.styles = zr, Zr);
Z([B()], $.prototype, "_config", void 0), Z([B()], $.prototype, "_groups", void 0), Z([B()], $.prototype, "_loading", void 0), Z([B()], $.prototype, "_error", void 0), Z([B()], $.prototype, "_now", void 0), Z([B()], $.prototype, "_expandedGroups", void 0), $ = Z([Pe("what-happened-card")], $), window.customCards = window.customCards || [], window.customCards.push({
	type: "what-happened-card",
	name: "What Happened",
	description: "A live timeline that explains what happened, when, why and who or what caused it.",
	preview: !0,
	documentationURL: "https://github.com/jan-tdy/ha-what-happened-card"
}), console.info("%c WHAT-HAPPENED-CARD %c v0.1.0 ", "color:#fff;background:#03a9f4;font-weight:600;border-radius:3px 0 0 3px;padding:2px 4px", "color:#03a9f4;background:#fff;border:1px solid #03a9f4;border-radius:0 3px 3px 0;padding:1px 4px");
