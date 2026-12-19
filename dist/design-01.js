(function(){"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Tt;const Z=globalThis,me=Z.ShadowRoot&&(Z.ShadyCSS===void 0||Z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Oe=Symbol(),ze=new WeakMap;let Ht=class{constructor(e,a,o){if(this._$cssResult$=!0,o!==Oe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=a}get styleSheet(){let e=this.o;const a=this.t;if(me&&e===void 0){const o=a!==void 0&&a.length===1;o&&(e=ze.get(a)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&ze.set(a,e))}return e}toString(){return this.cssText}};const Pt=t=>new Ht(typeof t=="string"?t:t+"",void 0,Oe),Rt=(t,e)=>{if(me)t.adoptedStyleSheets=e.map(a=>a instanceof CSSStyleSheet?a:a.styleSheet);else for(const a of e){const o=document.createElement("style"),r=Z.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=a.cssText,t.appendChild(o)}},Ne=me?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let a="";for(const o of e.cssRules)a+=o.cssText;return Pt(a)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ot,defineProperty:zt,getOwnPropertyDescriptor:Nt,getOwnPropertyNames:Mt,getOwnPropertySymbols:Lt,getPrototypeOf:Ft}=Object,_=globalThis,Me=_.trustedTypes,Dt=Me?Me.emptyScript:"",fe=_.reactiveElementPolyfillSupport,M=(t,e)=>t,be={toAttribute(t,e){switch(e){case Boolean:t=t?Dt:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let a=t;switch(e){case Boolean:a=t!==null;break;case Number:a=t===null?null:Number(t);break;case Object:case Array:try{a=JSON.parse(t)}catch{a=null}}return a}},Le=(t,e)=>!Ot(t,e),Fe={attribute:!0,type:String,converter:be,reflect:!1,useDefault:!1,hasChanged:Le};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),_.litPropertyMetadata??(_.litPropertyMetadata=new WeakMap);let H=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,a=Fe){if(a.state&&(a.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((a=Object.create(a)).wrapped=!0),this.elementProperties.set(e,a),!a.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(e,o,a);r!==void 0&&zt(this.prototype,e,r)}}static getPropertyDescriptor(e,a,o){const{get:r,set:s}=Nt(this.prototype,e)??{get(){return this[a]},set(i){this[a]=i}};return{get:r,set(i){const n=r==null?void 0:r.call(this);s==null||s.call(this,i),this.requestUpdate(e,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fe}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;const e=Ft(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){const a=this.properties,o=[...Mt(a),...Lt(a)];for(const r of o)this.createProperty(r,a[r])}const e=this[Symbol.metadata];if(e!==null){const a=litPropertyMetadata.get(e);if(a!==void 0)for(const[o,r]of a)this.elementProperties.set(o,r)}this._$Eh=new Map;for(const[a,o]of this.elementProperties){const r=this._$Eu(a,o);r!==void 0&&this._$Eh.set(r,a)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const a=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const r of o)a.unshift(Ne(r))}else e!==void 0&&a.push(Ne(e));return a}static _$Eu(e,a){const o=a.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(a=>a(this))}addController(e){var a;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((a=e.hostConnected)==null||a.call(e))}removeController(e){var a;(a=this._$EO)==null||a.delete(e)}_$E_(){const e=new Map,a=this.constructor.elementProperties;for(const o of a.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Rt(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(a=>{var o;return(o=a.hostConnected)==null?void 0:o.call(a)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(a=>{var o;return(o=a.hostDisconnected)==null?void 0:o.call(a)})}attributeChangedCallback(e,a,o){this._$AK(e,o)}_$ET(e,a){var s;const o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(r!==void 0&&o.reflect===!0){const i=(((s=o.converter)==null?void 0:s.toAttribute)!==void 0?o.converter:be).toAttribute(a,o.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,a){var s,i;const o=this.constructor,r=o._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=o.getPropertyOptions(r),d=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:be;this._$Em=r;const l=d.fromAttribute(a,n.type);this[r]=l??((i=this._$Ej)==null?void 0:i.get(r))??l,this._$Em=null}}requestUpdate(e,a,o,r=!1,s){var i;if(e!==void 0){const n=this.constructor;if(r===!1&&(s=this[e]),o??(o=n.getPropertyOptions(e)),!((o.hasChanged??Le)(s,a)||o.useDefault&&o.reflect&&s===((i=this._$Ej)==null?void 0:i.get(e))&&!this.hasAttribute(n._$Eu(e,o))))return;this.C(e,a,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,a,{useDefault:o,reflect:r,wrapped:s},i){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,i??a??this[e]),s!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(a=void 0),this._$AL.set(e,a)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(a){Promise.reject(a)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[s,i]of r){const{wrapped:n}=i,d=this[s];n!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,i,d)}}let e=!1;const a=this._$AL;try{e=this.shouldUpdate(a),e?(this.willUpdate(a),(o=this._$EO)==null||o.forEach(r=>{var s;return(s=r.hostUpdate)==null?void 0:s.call(r)}),this.update(a)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(a)}willUpdate(e){}_$AE(e){var a;(a=this._$EO)==null||a.forEach(o=>{var r;return(r=o.hostUpdated)==null?void 0:r.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(a=>this._$ET(a,this[a]))),this._$EM()}updated(e){}firstUpdated(e){}};H.elementStyles=[],H.shadowRootOptions={mode:"open"},H[M("elementProperties")]=new Map,H[M("finalized")]=new Map,fe==null||fe({ReactiveElement:H}),(_.reactiveElementVersions??(_.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const L=globalThis,De=t=>t,J=L.trustedTypes,Ue=J?J.createPolicy("lit-html",{createHTML:t=>t}):void 0,Be="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Ie="?"+$,Ut=`<${Ie}>`,S=document,F=()=>S.createComment(""),D=t=>t===null||typeof t!="object"&&typeof t!="function",ve=Array.isArray,Bt=t=>ve(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",we=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ve=/-->/g,je=/>/g,C=RegExp(`>|${we}(?:([^\\s"'>=/]+)(${we}*=${we}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ge=/'/g,qe=/"/g,We=/^(?:script|style|textarea|title)$/i,It=t=>(e,...a)=>({_$litType$:t,strings:e,values:a}),g=It(1),P=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ke=new WeakMap,E=S.createTreeWalker(S,129);function Ze(t,e){if(!ve(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ue!==void 0?Ue.createHTML(e):e}const Vt=(t,e)=>{const a=t.length-1,o=[];let r,s=e===2?"<svg>":e===3?"<math>":"",i=U;for(let n=0;n<a;n++){const d=t[n];let l,u,h=-1,f=0;for(;f<d.length&&(i.lastIndex=f,u=i.exec(d),u!==null);)f=i.lastIndex,i===U?u[1]==="!--"?i=Ve:u[1]!==void 0?i=je:u[2]!==void 0?(We.test(u[2])&&(r=RegExp("</"+u[2],"g")),i=C):u[3]!==void 0&&(i=C):i===C?u[0]===">"?(i=r??U,h=-1):u[1]===void 0?h=-2:(h=i.lastIndex-u[2].length,l=u[1],i=u[3]===void 0?C:u[3]==='"'?qe:Ge):i===qe||i===Ge?i=C:i===Ve||i===je?i=U:(i=C,r=void 0);const b=i===C&&t[n+1].startsWith("/>")?" ":"";s+=i===U?d+Ut:h>=0?(o.push(l),d.slice(0,h)+Be+d.slice(h)+$+b):d+$+(h===-2?n:b)}return[Ze(t,s+(t[a]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]};class B{constructor({strings:e,_$litType$:a},o){let r;this.parts=[];let s=0,i=0;const n=e.length-1,d=this.parts,[l,u]=Vt(e,a);if(this.el=B.createElement(l,o),E.currentNode=this.el.content,a===2||a===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=E.nextNode())!==null&&d.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const h of r.getAttributeNames())if(h.endsWith(Be)){const f=u[i++],b=r.getAttribute(h).split($),m=/([.?@])?(.*)/.exec(f);d.push({type:1,index:s,name:m[2],strings:b,ctor:m[1]==="."?Gt:m[1]==="?"?qt:m[1]==="@"?Wt:Y}),r.removeAttribute(h)}else h.startsWith($)&&(d.push({type:6,index:s}),r.removeAttribute(h));if(We.test(r.tagName)){const h=r.textContent.split($),f=h.length-1;if(f>0){r.textContent=J?J.emptyScript:"";for(let b=0;b<f;b++)r.append(h[b],F()),E.nextNode(),d.push({type:2,index:++s});r.append(h[f],F())}}}else if(r.nodeType===8)if(r.data===Ie)d.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf($,h+1))!==-1;)d.push({type:7,index:s}),h+=$.length-1}s++}}static createElement(e,a){const o=S.createElement("template");return o.innerHTML=e,o}}function R(t,e,a=t,o){var i,n;if(e===P)return e;let r=o!==void 0?(i=a._$Co)==null?void 0:i[o]:a._$Cl;const s=D(e)?void 0:e._$litDirective$;return(r==null?void 0:r.constructor)!==s&&((n=r==null?void 0:r._$AO)==null||n.call(r,!1),s===void 0?r=void 0:(r=new s(t),r._$AT(t,a,o)),o!==void 0?(a._$Co??(a._$Co=[]))[o]=r:a._$Cl=r),r!==void 0&&(e=R(t,r._$AS(t,e.values),r,o)),e}class jt{constructor(e,a){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=a}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:a},parts:o}=this._$AD,r=((e==null?void 0:e.creationScope)??S).importNode(a,!0);E.currentNode=r;let s=E.nextNode(),i=0,n=0,d=o[0];for(;d!==void 0;){if(i===d.index){let l;d.type===2?l=new I(s,s.nextSibling,this,e):d.type===1?l=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(l=new Kt(s,this,e)),this._$AV.push(l),d=o[++n]}i!==(d==null?void 0:d.index)&&(s=E.nextNode(),i++)}return E.currentNode=S,r}p(e){let a=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,a),a+=o.strings.length-2):o._$AI(e[a])),a++}}class I{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,a,o,r){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=a,this._$AM=o,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const a=this._$AM;return a!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=a.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,a=this){e=R(this,e,a),D(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==P&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Bt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){var s;const{values:a,_$litType$:o}=e,r=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=B.createElement(Ze(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===r)this._$AH.p(a);else{const i=new jt(r,this),n=i.u(this.options);i.p(a),this.T(n),this._$AH=i}}_$AC(e){let a=Ke.get(e.strings);return a===void 0&&Ke.set(e.strings,a=new B(e)),a}k(e){ve(this._$AH)||(this._$AH=[],this._$AR());const a=this._$AH;let o,r=0;for(const s of e)r===a.length?a.push(o=new I(this.O(F()),this.O(F()),this,this.options)):o=a[r],o._$AI(s),r++;r<a.length&&(this._$AR(o&&o._$AB.nextSibling,r),a.length=r)}_$AR(e=this._$AA.nextSibling,a){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,a);e!==this._$AB;){const r=De(e).nextSibling;De(e).remove(),e=r}}setConnected(e){var a;this._$AM===void 0&&(this._$Cv=e,(a=this._$AP)==null||a.call(this,e))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,a,o,r,s){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=a,this._$AM=r,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=c}_$AI(e,a=this,o,r){const s=this.strings;let i=!1;if(s===void 0)e=R(this,e,a,0),i=!D(e)||e!==this._$AH&&e!==P,i&&(this._$AH=e);else{const n=e;let d,l;for(e=s[0],d=0;d<s.length-1;d++)l=R(this,n[o+d],a,d),l===P&&(l=this._$AH[d]),i||(i=!D(l)||l!==this._$AH[d]),l===c?e=c:e!==c&&(e+=(l??"")+s[d+1]),this._$AH[d]=l}i&&!r&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Gt extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}}class qt extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}}class Wt extends Y{constructor(e,a,o,r,s){super(e,a,o,r,s),this.type=5}_$AI(e,a=this){if((e=R(this,e,a,0)??c)===P)return;const o=this._$AH,r=e===c&&o!==c||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==c&&(o===c||r);r&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var a;typeof this._$AH=="function"?this._$AH.call(((a=this.options)==null?void 0:a.host)??this.element,e):this._$AH.handleEvent(e)}}class Kt{constructor(e,a,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=a,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){R(this,e)}}const xe=L.litHtmlPolyfillSupport;xe==null||xe(B,I),(L.litHtmlVersions??(L.litHtmlVersions=[])).push("3.3.3");const V=(t,e,a)=>{const o=(a==null?void 0:a.renderBefore)??e;let r=o._$litPart$;if(r===void 0){const s=(a==null?void 0:a.renderBefore)??null;o._$litPart$=r=new I(e.insertBefore(F(),s),s,void 0,a??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=globalThis;class X extends H{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var a;const e=super.createRenderRoot();return(a=this.renderOptions).renderBefore??(a.renderBefore=e.firstChild),e}update(e){const a=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=V(a,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return P}}X._$litElement$=!0,X.finalized=!0,(Tt=T.litElementHydrateSupport)==null||Tt.call(T,{LitElement:X});const ye=T.litElementPolyfillSupport;ye==null||ye({LitElement:X}),(T.litElementVersions??(T.litElementVersions=[])).push("4.2.2");const Q="design-01-home-title",Zt="House name",Jt="Show your home's name as the page title.";let ee=()=>!1,Je={},ke=!1;const _e=new Set,Yt=t=>{ke||(ke=!0,t.connection.subscribeMessage(({value:e})=>{Je=e||{};for(const a of _e)a.refresh()},{type:"frontend/subscribe_system_data",key:"home"}).catch(()=>{ke=!1}))};class Xt extends HTMLElement{constructor(){super(...arguments),this._root=this.attachShadow({mode:"open"})}setConfig(e){this._config=e,this._stock=void 0,this.refresh()}set hass(e){this._hass=e,Yt(e),this._stock&&(this._stock.hass=e),this.refresh()}connectedCallback(){_e.add(this),this.refresh()}disconnectedCallback(){_e.delete(this)}getCardSize(){return 2}_stockCard(){var e;if((e=this._config)!=null&&e.stock){if(!this._stock){const a=document.createElement("hui-card");a.config=this._config.stock,this._stock=a}return this._hass&&(this._stock.hass=this._hass),this._stock}}refresh(){var s;const e=this._hass,a=this._config;if(!e||!a)return;if(!ee()){const i=this._stockCard();this.style.display=i?"":"none",V(i??c,this._root);return}const o=a.welcome,r=!Je.hide_house_name&&e.config.location_name;this.style.display=o||r?"":"none",V(g`<style>
          :host {
            display: block;
          }
          .title {
            display: flex;
            flex-direction: column;
            gap: var(--ha-space-2, 8px);
            font-family: var(--ha-font-family-heading, inherit);
          }
          .greeting {
            margin: 0;
            font-size: 16px;
            font-weight: 400;
            line-height: 18px;
            color: var(--secondary-text-color);
          }
          h1 {
            margin: 0;
            font-size: 52px;
            font-weight: 800;
            line-height: 1.05;
            letter-spacing: -0.055em;
            color: var(--primary-text-color);
            overflow-wrap: anywhere;
          }
          @media (max-width: 600px) {
            h1 {
              font-size: 36px;
              line-height: 1;
            }
          }
        </style>
        <div class="title">
          ${o?g`<p class="greeting">
                ${e.localize("ui.panel.lovelace.strategy.home.welcome_user",{user:((s=e.user)==null?void 0:s.name)??""})}
              </p>`:c}
          ${r?g`<h1>${r}</h1>`:c}
        </div>`,this._root)}}const Qt=(t,e)=>{var r,s,i;const a={favourites:e.localize("ui.panel.lovelace.strategy.home.favorites"),summaries:e.localize("ui.panel.lovelace.strategy.home.summaries")},o=((r=t.sidebar)==null?void 0:r.sections)??[];for(const n of[...t.sections??[],...o]){const d=(i=(s=n.cards)==null?void 0:s.find(l=>l.type==="heading"))==null?void 0:i.heading;for(const[l,u]of Object.entries(a))d&&d===u&&(n.d01_group=l)}},ea=()=>customElements.whenDefined("home-overview-view-strategy").then(()=>{const t=customElements.get("home-overview-view-strategy");if(!t||t.__d01)return;t.__d01=!0,customElements.get(Q)||customElements.define(Q,Xt);const e=t.generate.bind(t);t.generate=async(a,o)=>{var s,i;const r=await e(a,o);return Qt(r,o),{...r,header:{...r.header,layout:((s=r.header)==null?void 0:s.layout)??"responsive",card:{type:`custom:${Q}`,welcome:!a.hide_welcome_message,stock:(i=r.header)==null?void 0:i.card}}}},ta()}),ta=()=>{const t=e=>{var a;for(const o of e.querySelectorAll("*"))o.localName==="ha-panel-home"&&((a=o._setLovelace)==null||a.call(o).catch(()=>{})),o.shadowRoot&&t(o.shadowRoot)};t(document)},aa=t=>{var e;return[...((e=t.shadowRoot)==null?void 0:e.querySelectorAll("ha-form"))??[]].find(a=>{var o;return(o=a.schema)==null?void 0:o.some(r=>r.name==="show_welcome_message")})},oa=()=>customElements.whenDefined("dialog-edit-home").then(()=>{const t=customElements.get("dialog-edit-home"),e=t==null?void 0:t.prototype;if(!e||e.__d01)return;e.__d01=!0;const a=e.showDialog;e.showDialog=function(i){var n;a.call(this,i),this._state&&(this._state={...this._state,show_house_name:!i.config.hide_house_name},(n=this._initDirtyTracking)==null||n.call(this,{type:"shallow"},this._state))};const o=e._welcomeChanged;e._welcomeChanged=function(i){var d;const n=i.detail.value.show_house_name;o.call(this,i),n!==void 0&&this._state&&(this._state={...this._state,show_house_name:n},(d=this._updateDirtyState)==null||d.call(this,this._state))};const r=e._save;e._save=function(){return this._params&&this._state&&ee()&&(this._params={...this._params,config:{...this._params.config,hide_house_name:this._state.show_house_name?void 0:!0}}),r.call(this)};const s=e.updated;e.updated=function(i){s==null||s.call(this,i);const n=aa(this);if(!n||!this._state)return;const d=ee(),l=n.schema.some(u=>u.name==="show_house_name");if(d){l||(n.schema=[...n.schema,{name:"show_house_name",selector:{boolean:{}}}]);const u=n.computeLabel,h=n.computeHelper;if(!u.__d01){const f=m=>m.name==="show_house_name"?Zt:u(m),b=m=>m.name==="show_house_name"?Jt:h(m);f.__d01=!0,n.computeLabel=f,n.computeHelper=b}n.data.show_house_name!==this._state.show_house_name&&(n.data={...n.data,show_house_name:this._state.show_house_name!==!1})}else l&&(n.schema=n.schema.filter(u=>u.name!=="show_house_name"))}}),ra=t=>{var e,a;if(t.localName==="hui-grid-section"){const o=(e=t._config)==null?void 0:e.d01_group;o&&t.getAttribute("d01-group")!==o&&t.setAttribute("d01-group",o)}else t.localName===Q?t.refresh():t.localName==="dialog-edit-home"&&((a=t.requestUpdate)==null||a.call(t))},sa=t=>{ee=t,ea(),oa()},ia="https://github.com/home-assistant/frontend/blob/dev/",Ye=t=>`${ia}${t}`,Xe={colours:{was:[["Page (dark)","#111111","#090909"],["Card (dark)","#1C1C1C","#222222"],["Text (dark)","#E1E1E1","#D9D9D9"],["Muted text (dark)","#9B9B9B","#969696"],["Page (light)","#FAFAFA","#EEEBE8"],["Card (light)","#FFFFFF","#FBF9F6"],["Text (light)","#212121","#26221E"],["Accent","#009AC7","#03A9F4, both modes"],["Light that's on","its colour at 20% behind the icon","a soft tint of its colour (55% white) with a richer icon; a white light uses amber 255 170 0, not its kelvin peach"],["Other devices that are on","their colour at 20%","the same soft tint of their kind's colour: climate, covers, media, fans, switches…"],["Controls on a tile that's on","Home Assistant's colour (white lights: kelvin peach)","the same colour as the icon"],["Brightness bar (white light)","flat #FFAA00","gradient #FFC247 → #FFAA00"],["Warmth bar","Home Assistant's kelvin colours (peach to blue)","#FFAA00, #FFC247, warm white #FFF7EE, cool #D7E7FF"],["Alerts (smoke, leak, unlocked, triggered…)","red at 20%","solid red #E53935 chip, white icon"],["Tile icon at rest","its colour at 20%","solid grey chip #3A3A3A dark / #E6E6E6 light, icon in the text colour"],["Summaries","coloured icon, no chip","no chip, icon in its colour (dark enough to read), only the soft 3D shading"],["Badge icons with no state colour (sensors)","accent blue","the text colour"]],code:["src/components/tile/ha-tile-icon.ts","src/panels/lovelace/cards/hui-tile-card.ts","src/panels/lovelace/badges/hui-entity-badge.ts","src/components/ha-control-slider.ts","src/panels/lovelace/card-features/hui-light-brightness-card-feature.ts","src/panels/lovelace/card-features/hui-light-color-temp-card-feature.ts"]},type:{was:[["Font","Roboto","Geist"],["Room kept for the weather °C","24 (Roboto's width)","32 (Geist's °C is 27 wide and was cut off)"]],code:["src/html/_style_base.html.template"]},titles:{was:[["Card title (entities, history, logbook…)","24, 400","18, 500, −2%"],["Weather condition","28","18"],["Calendar month","24","18, 500"],["Card title place","20 down, 16 in, 24 above the content","16 down, 28 in (card 12 + 16), 16 above the content"],["Card content","16 in","12 in; words 28 in, lined up with the title"],["Calendar title row","12 down, 8 in","28 tall, 12 down, title 28 in; Today and views 20 in, 12 below"],["Section label (Summaries, Favourites…)","16, 400, line 1.6","18, 400, line 1.2, −1% (16 on phones)"]],code:["src/panels/lovelace/cards/hui-heading-card.ts","src/components/ha-card.ts","src/panels/lovelace/cards/hui-weather-forecast-card.ts","src/panels/calendar/ha-full-calendar.ts"]},textSizes:{was:[["Tile title","14, line 22.4","14, line 20"],["Tile subtitle (state)","12, line 14.4","16, line 20"]]},groupFavourites:{was:[["Favourites","a heading, then one card per favourite","one card, rows inside, no heading, rows 8 apart"]],code:["src/panels/lovelace/strategies/home/home-overview-view-strategy.ts","src/panels/lovelace/sections/hui-grid-section.ts"]},groupSummaries:{was:[["Summaries","a heading, then one card per summary","one card, rows inside, no heading, rows 8 apart"]],code:["src/panels/lovelace/strategies/home/home-overview-view-strategy.ts","src/panels/lovelace/sections/hui-grid-section.ts"]},homeTitle:{was:[["Page title","none","house name, 52, weight 800 (36 on phones)"],["Greeting","20 bold, the only title","16 grey, above the house name"],["Edit overview","Welcome message","Welcome message + House name"]],code:["src/panels/lovelace/strategies/home/home-overview-view-strategy.ts","src/panels/home/dialogs/dialog-edit-home.ts","src/data/frontend.ts"]},shadows:{was:[["Shadows","soft","none"]]},grid:{was:[["Row height","56","56 (unchanged)"],["Space between cards side by side","8","16"],["Space between sections","32 across, 24 down","16"],["Space between rows of cards","8","8 (unchanged, so as much fits on screen)"]]},sections:{was:[["Corner","16","36"],["Padding","8","12"],["Space between cards inside","8","12"],["Strip holding a section's handle and menu (edit mode)","the section's corner (a dome)","top corners 16, like the buttons in it"]],code:["src/panels/lovelace/sections/section-container.ts","src/panels/lovelace/sections/hui-grid-section.ts"]},cards:{was:[["Corner, card that holds tiles","12","36"],["Corner, any other card","12","Tile shape: 24 one row tall, 28 taller"],["Entity card from the edge","16 sides, 8 top","12 all round, like a tile"],["Edge","1","0.4"],["Media card content from the edge","16","28, like card titles (icons line up by their glyph)"]],code:["src/panels/lovelace/cards/hui-media-control-card.ts"]},tiles:{was:[["Corner, one row","12","24"],["Corner, with controls","12","28"],["Edge","1 line","none (cards keep their 0.4 line)"],["Area tile corners (card, hover)","card 36, hover 24","28, all matching"],["Icon","36","40"],["Padding, one row","10 sides","8 all round (icon corner 16 + 8 = tile corner 24)"],["Padding, with controls","10 sides, 0 top","12 all round, inside a card too (icon corner 16 + 12 = corner 28)"],["Controls","42 tall","44 tall"],["Space between controls","12","12"],["Space between rows of cards","8","8 (unchanged), so a two-row tile is 120: 12 + 40 + 12 + 44 + 12"]],code:["src/components/tile/ha-tile-container.ts","src/panels/lovelace/cards/hui-tile-card.ts","src/components/tile/ha-tile-icon.ts","src/panels/lovelace/card-features/hui-card-features.ts"]},icons:{was:[["Size","48","40"],["Shape","round","corner 16"],["Tile icon shape","round","corner 16"],["Settings page icons (coloured)","round","corner 16"],["Section handle and menu (edit mode)","36 buttons, 20 icons","40 buttons, 24 icons"],["Icon in a row (entities card)","bare, in its state colour","40 box, corner 16, faint fill, text colour (lights that are on keep their colour)"]],code:["src/components/entity/state-badge.ts","src/panels/lovelace/components/hui-generic-entity-row.ts"]},controls:{was:[["Corner","12","16"]]},segments:{was:[["Height","set by the content","44"],["Corner","12","16"],["Each segment's corner","8","12"],["Selected segment","blue","card fill"],["Button bar in popups (light modes…)","48 pill, picked one a 40 circle in the text colour","44, corner 16; picked one a 36 box, corner 12, card fill"]],code:["src/panels/lovelace/cards/map/hui-map-overview.ts","src/components/ha-button-toggle-group.ts"]},buttons:{was:[["Height","40","44"],["Shape","pill","corner 16"]]},switch:{was:[["Size","48 × 24","40 × 24"],["Knob","18","20"]]},inputs:{was:[["Height","56","44"],["Shape","underlined, no corners","corner 16, 0.4 hairline"],["Label","inside the field","above it, 12, 8 apart"],["Focus","blue underline","blue ring"],["Search","40, corner 10","44, corner 16"],["Space between fields","8","16"],["Empty warning area","28","0"]],code:["src/components/input/wa-input-mixin.ts","src/components/input/ha-input.ts","src/components/ha-picker-field.ts","src/components/ha-labels-picker.ts","src/panels/config/entities/entity-registry-settings-editor.ts"]},rows:{was:[["Row height","48","56"],["Padding","12 / 16","12 sides; the 56 height centres the content (8 above and below a 40 icon)"],["Gap","16","12"],["Corner (and hover)","4","24"],["List inside its card","0","12 in"],["Rows in a settings card","on the card's edge","12 in from the card's sides, words 28 in (like the title)"],["Intro text in a settings card","16 in","28 in, lined up with the title and rows"],["Space under the last row of a card (settings, profile)","0","12"],["Map pictures","48, corner 12","40, corner 16"],["Icon in a taller line (a field with its label, a slider)","centred, the field right against it","stays top left (8 in, 8 down), 12 to the field; the line grows downwards"],["Entities card lines of data","40 tall, 8 apart, words 16 from the icon","one-row tiles like the Favourites card: 56 tall, padding 8 all round, corner 24, 8 apart, value on the right, words 12 from the icon, highlight on hover like a tile"]],code:["src/components/item/ha-list-item-base.ts","src/panels/lovelace/cards/map/hui-map-overview.ts"]},tables:{was:[["Row height","52 / 60 / 72","56"],["Cell padding","16","12"],["Content from the edge","16","24"],["Line between rows","1","0.4"]],code:["src/components/data-table/ha-data-table.ts"]},automationRows:{was:[["Corner","12 (36 with Cards on)","24"],["Height","48","56"],["Padding","12","12"],["Icon","bare, at the top","40 box, corner 16, centred"]],code:["src/components/automation/ha-automation-row.ts","src/panels/config/automation/styles.ts"]},tileEdge:{was:[["Tile edge","none (Tile layout)","0.4 hairline on a tile on its own, like cards; none on a tile inside a card"]],code:["src/components/tile/ha-tile-container.ts"]},softChips:{was:[["Icon that isn't a button in a row","flat faint box","no box: only a touch lighter at the top, a lit top edge and a faint shade along the base in the icon's colour, like a summary icon"],["Summary icon","bare","no box, only the soft 3D shading (lit top edge, faint shade along the base in the icon's colour)"],["Area card's own icon","bare","bare, no box (it isn't a button and toggles nothing)"]],code:["src/components/tile/ha-tile-icon.ts","src/components/entity/state-badge.ts"]},mediaCards:{was:[["Player off or unavailable","accent fill turned grey, faded film icon, white text","plain card, normal text"]],code:["src/panels/lovelace/cards/hui-media-control-card.ts"]},calendar:{was:[["Lines","1","0.4"],["Box inside the card","edge, corner 4","none"],["Card padding","8","12"],["Add event from the card's corner","24","16"],["Buttons and views","blue","neutral"],["Arrows","32","40"],["Title","24","18"],["Top bar on its page","12 in","20 in"]],code:["src/panels/calendar/ha-full-calendar.ts","src/panels/lovelace/cards/hui-calendar-card.ts","src/panels/calendar/ha-panel-calendar.ts","src/resources/fullcalendar-theme.ts"]},popups:{was:[["Corner","20","36"],["Padding","24","20"],["Header sides","4–8","20"],["Header height","48","40"],["Space between parts (map sheet)","8","16"],["Map sheet corner","16","36"]],code:["src/components/ha-dialog-header.ts","src/panels/lovelace/cards/map/hui-map-overview.ts"]},stripPopups:{was:[["Cards inside popups","background and edge","none"]]}},na=.55,Qe=[255,170,0],da=["hs","xy","rgb","rgbw","rgbww"],la={heat:[255,111,34],cool:[33,150,243],heat_cool:[255,193,7],auto:[76,175,80],dry:[255,152,0],fan_only:[0,188,212]},ha=new Set(["battery","carbon_monoxide","gas","heat","lock","moisture","problem","safety","smoke","sound","tamper"]),ca="linear-gradient(90deg, #ffc247, #ffaa00)",et="#ffaa00, #ffc247 25%, #fff7ee 55%, #d7e7ff",$e=t=>{const e=t/255;return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4)},tt=t=>.2126*$e(t[0])+.7152*$e(t[1])+.0722*$e(t[2]),pa=(t,e)=>{const a=tt(t),o=tt(e);return(Math.max(a,o)+.05)/(Math.min(a,o)+.05)},ua=(t,e)=>[5,3,1].map(a=>{const o=(a+t/60)%6;return 255*(1-e/100*Math.max(0,Math.min(o,4-o,1)))}),at=(t,e,a=!1)=>{const[o,r,s]=t.map(m=>m/255),i=Math.max(o,r,s),n=Math.min(o,r,s),d=i-n,l=d?(i===o?(r-s)/d+(r<s?6:0):i===r?(s-o)/d+2:(o-r)/d+4)*60:0,u=(i+n)/2,h=d?d/(1-Math.abs(2*u-1)):0,f=d<.1?Math.min(h,.25):1,b=m=>{const K=ge=>(ge+l/30)%12,Wa=f*Math.min(m,1-m);return[0,8,4].map(ge=>Math.round(255*(m-Wa*Math.max(-1,Math.min(K(ge)-3,9-K(ge),1)))))};for(let m=.5;a?m<.96:m>.04;m+=a?.01:-.01){const K=b(m);if(pa(K,e)>=3)return`rgb(${K.join(",")})`}return a?"#ffffff":"#26221e"},ga=t=>{const e=da.includes(String(t.color_mode));return(e&&Array.isArray(t.rgb_color)?t.rgb_color:e&&Array.isArray(t.hs_color)?ua(...t.hs_color):Qe).map(o=>Math.round(Math.max(0,Math.min(255,o))))},ma=(t,e)=>{const a=e.state;return a==="unavailable"||a==="unknown"?null:t==="light"?a==="on"?ga(e.attributes):null:t==="climate"?la[a]||null:t==="cover"?a!=="closed"?[146,107,199]:null:t==="media_player"?["playing","paused","on","buffering"].includes(a)?[3,169,244]:null:t==="humidifier"||t==="valve"?["on","open","opening","closing"].includes(a)?[33,150,243]:null:t==="vacuum"?["cleaning","returning"].includes(a)?[0,150,136]:null:t==="alarm_control_panel"?a!=="disarmed"&&a!=="triggered"?[76,175,80]:null:t==="fan"?a==="on"?[0,188,212]:null:(t==="switch"||t==="input_boolean")&&a==="on"?[255,193,7]:null},fa=(t,e)=>t==="binary_sensor"&&e.state==="on"&&ha.has(String(e.attributes.device_class))||t==="alarm_control_panel"&&e.state==="triggered"||t==="lock"&&["unlocked","jammed","open"].includes(e.state)||t==="siren"&&e.state==="on"||["vacuum","lawn_mower"].includes(t)&&e.state==="error",ba=(t,e)=>{if(!e)return{tone:"",vars:{}};const a=t.split(".")[0];if(fa(a,e))return{tone:"alert",vars:{}};const o=ma(a,e);if(!o)return{tone:"",vars:{}};const r=o.map(i=>Math.round(i+(255-i)*na)),s=a==="light"&&o.join()===Qe.join();return{tone:"on",vars:{"--d01-rgb":`rgb(${o.join(",")})`,"--d01-soft":`rgb(${r.join(",")})`,"--d01-ink":at(o,r),...s?{"--d01-bar":ca}:{}}}},va=(t,e)=>{let a;const o=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(o){const r=o[1].length===3?o[1].replace(/./g,"$&$&"):o[1];a=[0,2,4].map(s=>parseInt(r.slice(s,s+2),16))}else{const r=t.match(/\d+(\.\d+)?/g);if(!r||r.length<3)return"";a=r.slice(0,3).map(Number)}return Math.max(...a)-Math.min(...a)<26?"":at(a,e?[58,58,58]:[230,230,230],e)},Ae="var(--ha-tile-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))",ot=`var(--ha-tile-border-radius-tall, ${Ae})`,Se="var(--ha-automation-row-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))",O=`
  ha-card {
    border-radius: ${Se};
  }
`,te=`
  .sortable-ghost {
    border-radius: ${Se};
  }
`,rt=`
  .section-container.has-background {
    padding: var(--ha-section-padding, var(--ha-space-2));
    --ha-section-inner-gap: var(--ha-section-background-gap);
    /* a coloured section is a card: tiles inside a card have no edge */
    --ha-tile-edge-width: 0px;
  }
  .section-container.align-background {
    margin-top: var(--ha-section-padding, var(--ha-space-2));
    margin-bottom: var(--ha-section-padding, var(--ha-space-2));
  }
`,st=`
  .input::part(label) {
    position: var(--ha-input-label-position, absolute);
    margin-bottom: var(--ha-input-label-gap, 0);
    font-size: var(--ha-input-label-font-size, var(--ha-font-size-m));
  }
  .input::part(base) {
    border-top-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-top-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-bottom-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border-bottom-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border: var(--ha-input-border, none);
    font-size: var(--ha-input-font-size, inherit);
  }
  .input::part(hint) {
    min-height: var(--ha-input-hint-min-height, var(--ha-space-5));
  }
`,wa={"ha-tile-container":`
    .background {
      border-radius: ${Ae};
    }
    :host([d01-tall]) .background {
      border-radius: ${ot};
    }
    .content:not(.vertical) {
      padding: var(--ha-tile-head-padding, 0 10px);
    }
    /* vertical content layout keeps Home Assistant's centred stack (icon,
       name, state); with controls it takes the rule's 12 all round and 12 down
       to the controls */
    :host([d01-tall]) .content.vertical {
      padding: var(--ha-tile-head-padding-vertical-tall, 10px var(--ha-space-2));
    }
    :host([d01-tall]) .content:not(.vertical) {
      padding: var(--ha-tile-head-padding-tall, var(--ha-tile-head-padding, 0 10px));
      align-items: var(--ha-tile-head-align, center);
      flex-grow: var(--ha-tile-head-grow, 1);
      min-height: var(--ha-tile-head-min-height, var(--row-height, 56px));
      /* head + gap to the controls as one box that gives way, so the padding
         round the tile stays equal when the tile is shorter */
      box-sizing: content-box;
      height: var(--ha-tile-head-height-tall, auto);
      /* Home Assistant gives the head flex-basis 0, which ignores the height
         above and squashes the head to nothing; take the height instead */
      flex-basis: auto;
      flex-shrink: 1;
    }
    :host([d01-tall]) ::slotted([slot="features"]) {
      margin-top: auto;
    }
    ::slotted([slot="features"]) {
      padding: var(--ha-tile-features-padding, 0 var(--ha-space-3) var(--ha-space-3) var(--ha-space-3));
    }
  `,"hui-tile-card":`
    ha-card {
      border-radius: ${Ae};
    }
    ha-card:has(ha-tile-container[d01-tall]) {
      border-radius: ${ot};
    }
    /* tiles have no edge line (Matt, 2 Dec); cards keep the 0.4 hairline */
    :host([d01~="tiles"]) ha-card {
      --ha-card-border-width: var(--ha-tile-edge-width, 0px);
    }
    /* a device that's on is a soft tint of its colour with a
       richer icon; its controls take the same colour; an alert is solid red */
    :host([d01~="colours"][d01-tone="on"]) ha-card {
      --tile-color: var(--d01-rgb) !important;
      --ha-tile-icon-fill: var(--d01-soft);
      --ha-tile-icon-glyph: var(--d01-ink);
    }
    :host([d01~="colours"][d01-tone="alert"]) ha-card {
      --ha-tile-icon-fill: #e53935;
      --ha-tile-icon-glyph: #ffffff;
    }
  `,"hui-entity-badge":`
    :host([d01~="colours"]) ha-badge.active {
      --badge-color: var(--primary-text-color);
    }
  `,"ha-control-slider":`
    .slider .slider-track-bar {
      background-image: var(--ha-control-slider-fill-image, none);
    }
  `,"hui-light-brightness-card-feature":`
    :host([d01~="colours"]) ha-control-slider {
      --ha-control-slider-fill-image: var(--d01-bar, none);
    }
  `,"hui-light-color-temp-card-feature":`
    :host([d01~="colours"]) ha-control-slider {
      --control-slider-background: linear-gradient(to right, ${et});
    }
    :host([d01~="colours"]) ha-control-slider:dir(rtl) {
      --control-slider-background: linear-gradient(to left, ${et});
    }
  `,"hui-home-summary-card":`
    :host([d01~="colours"]) ha-card {
      --ha-tile-icon-glyph: var(--d01-sum-ink, var(--primary-text-color));
    }
    :host([d01~="colours"]) ha-card.alert {
      --ha-tile-icon-fill: #e53935;
      --ha-tile-icon-glyph: #ffffff;
    }
  `,"hui-area-card":`
    :host([d01~="tiles"]) ha-card {
      --ha-tile-border-radius: var(--ha-tile-border-radius-tall);
      --ha-card-border-radius: var(--ha-tile-border-radius-tall);
      border-radius: var(--ha-tile-border-radius-tall);
      /* tiles have no edge line (Tile layout rule), unless Tile edge is on */
      --ha-card-border-width: var(--ha-tile-edge-width, 0px);
    }
    /* the area's own icon stays bare, as in Home Assistant: it isn't a
       button and doesn't toggle anything (Matt, 6 Dec) */
    ha-tile-icon {
      --d01-icon-bare: 1;
    }
  `,"ha-config-navigation-list":`
    :host([d01~="icons"]) .icon-background {
      border-radius: var(--ha-icon-button-border-radius, var(--ha-border-radius-circle));
    }
  `,"ha-icon-button-group":`
    :host([d01~="segments"]) {
      height: var(--ha-segments-height, 48px);
      border-radius: var(--ha-segments-border-radius, var(--ha-border-radius-4xl));
      background-color: var(--ha-color-form-background, rgba(139, 145, 151, 0.1));
    }
    :host([d01~="segments"]) .thumb {
      width: 36px;
      height: 36px;
      top: calc(50% - 18px);
      margin-left: 2px;
      border-radius: calc(var(--ha-segments-border-radius, 16px) - var(--ha-segments-padding, 4px));
      background-color: var(--card-background-color);
    }
  `,"ha-icon-button-toggle":`
    :host([d01~="segments"][selected]) ha-button::part(base) {
      color: var(--primary-text-color);
    }
    :host([d01~="segments"]) ha-button::part(base)::before {
      height: 36px;
      width: 36px;
      border-radius: calc(var(--ha-segments-border-radius, 16px) - var(--ha-segments-padding, 4px));
      background-color: var(--card-background-color);
    }
  `,"ha-tile-icon":`
    :host {
      --tile-icon-size: var(--ha-tile-icon-size, 36px);
    }
    /* Figma Icon button: a solid box (grey at rest, the light's colour when
       on, red for an alert) with its own glyph colour */
    .container.background {
      isolation: isolate;
    }
    .container.background::before {
      background-color: var(--ha-tile-icon-fill, var(--tile-icon-color));
      opacity: var(--ha-tile-icon-fill-opacity, var(--tile-icon-opacity));
      z-index: -1;
    }
    .container ::slotted([slot="icon"]),
    .container ha-icon,
    .container ha-svg-icon {
      color: var(--ha-tile-icon-glyph, var(--tile-icon-color));
    }
    /* icons you can't tap (summaries) have no grey box (Matt, 6 Dec): only
       the soft 3D shading below, when Soft icon chips is on */
    :host([d01~="colours"]) .container:not(.background):not(:has(img)) {
      isolation: isolate;
    }
    :host([d01~="colours"]) .container:not(.background):not(:has(img))::before {
      content: "";
      position: absolute;
      inset: 0;
      background-color: transparent;
      z-index: -1;
    }
    @container style(--d01-icon-bare: 1) {
      .container:not(.background)::before {
        display: none;
      }
    }
    /* demo icon chips: soft 3D, a lit top edge and the icon's own colour
       along the base (only on boxes that aren't buttons) */
    :host([d01~="colours"][d01~="softChips"]) .container:not(.background):not(:has(img))::before {
      background-image: linear-gradient(180deg, var(--ha-icon-soft-top), transparent);
      box-shadow:
        inset 0 1px 0 var(--ha-icon-soft-edge),
        inset 0 -1px 0 color-mix(in srgb, var(--d01-sum-ink, var(--ha-tile-icon-glyph, currentColor)) 3%, transparent),
        inset 0 -3px 6px color-mix(in srgb, var(--d01-sum-ink, var(--ha-tile-icon-glyph, currentColor)) 3.5%, transparent);
    }
  `,"hui-card-features":`
    :host {
      --feature-height: var(--ha-card-feature-height, 42px);
    }
  `,"ha-button-toggle-group":`
    :host([d01~="segments"]) wa-button-group {
      box-sizing: border-box;
      padding: var(--ha-segments-padding);
      border-radius: var(--ha-segments-border-radius);
      background: var(--ha-color-form-background);
      border: 0.4px solid var(--divider-color);
    }
    :host([d01~="segments"]) wa-button-group::part(base) {
      gap: var(--ha-segments-padding);
    }
    /* Figma Segments: only the selected segment has a fill (the card's) */
    :host([d01~="segments"]) ha-button {
      --wa-color-neutral-fill-normal: transparent;
      --wa-color-neutral-on-normal: var(--secondary-text-color);
      --wa-color-neutral-fill-loud: var(--card-background-color);
      --wa-color-neutral-on-loud: var(--primary-text-color);
      --ha-button-height: calc(var(--ha-segments-height) - 2 * var(--ha-segments-padding));
      --_button-start-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-start-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
    }
  `,"ha-card":`
    .card-header,
    :host ::slotted(.card-header) {
      font-weight: var(--ha-card-title-font-weight, var(--ha-font-weight-normal));
      line-height: var(--ha-card-title-line-height, var(--ha-line-height-condensed));
      letter-spacing: var(--ha-card-title-letter-spacing, -0.012em);
    }
    /* a card that ends in a list of rows keeps its 12 padding below the
       last row, so the words don't sit on the bottom edge */
    /* a card of setting rows: rows 12 in from the card's sides (the card's
       padding), 12 under the last */
    :host([d01~="rows"]) ::slotted([d01-row]) {
      display: block;
      margin-inline: var(--ha-space-3, 12px);
      --ha-row-item-padding-inline: var(--ha-space-4, 16px);
    }
    :host([d01~="rows"]) ::slotted([d01-last-row]) {
      margin-bottom: var(--ha-space-3, 12px);
    }
    /* Figma Favourites card (View=Board): card padding 14 on top, 10 at the
       sides; title row 28 tall and 18 in, so the title starts 28 in; 10 above
       the rows. On the 4 px scale: card 12 + title row inset 16 = 28 in;
       16 above and below the 19.8 line = 52 to the rows */
    :host([d01~="titles"]) .card-header,
    :host([d01~="titles"]) ::slotted(.card-header) {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px)) var(--ha-space-4, 16px);
    }
  `,"hui-entities-card":`
    :host([d01~="titles"]) .card-content {
      padding: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) .card-header + .card-content,
    :host([d01~="titles"]) .card-header ~ #states {
      padding-top: 0;
      margin-top: 0;
    }
    #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)) {
      padding: var(--ha-entity-row-padding, 0px);
      min-height: var(--ha-entity-row-min-height, auto);
      border-radius: var(--ha-entity-row-border-radius, 0);
      display: var(--ha-entity-row-display, block);
      flex-direction: column;
      justify-content: center;
      box-sizing: border-box;
    }
    /* a line highlights on hover like a tile does: the grey of an off tile
       at 4% */
    :host([d01~="rows"]) #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)) {
      transition: background-color 180ms ease-in-out;
    }
    :host([d01~="rows"]) #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)):hover {
      background-color: color-mix(in srgb, var(--state-inactive-color, #969696) 4%, transparent);
    }
  `,"state-badge":`
    @container style(--ha-state-badge-ink: text) {
      ha-state-icon:not([data-domain="light"][data-state="on"]) {
        color: var(--primary-text-color) !important;
        filter: none !important;
      }
    }
  `,"hui-generic-entity-row":`
    :host([d01~="icons"]) state-badge:not(.has-image):not(.has-media-image) {
      border-radius: var(--ha-icon-button-border-radius, 50%);
      background: var(--ha-icon-opens-fill);
      --ha-state-badge-ink: text;
    }
    /* a row's icon isn't a button (the row opens its popup): no box, only the
       soft shading, like a summary icon (Matt, 10 Dec) */
    :host([d01~="icons"][d01~="softChips"]) state-badge:not(.has-image):not(.has-media-image) {
      background-color: transparent;
      background-image: linear-gradient(180deg, var(--ha-icon-soft-top), transparent);
      box-shadow:
        inset 0 1px 0 var(--ha-icon-soft-edge),
        inset 0 -1px 0 color-mix(in srgb, currentColor 3%, transparent),
        inset 0 -3px 6px color-mix(in srgb, currentColor 3.5%, transparent);
    }
    /* the icon stays in the top left corner: when a line grows taller (a
       field with its label, a slider), what's beside it grows downwards and
       the icon doesn't move to the middle (Matt, 10 Dec) */
    /* and 12 to whatever follows it, words or a field or a control, so a
       custom input isn't pressed up against the icon (Matt, 10 Dec): the gap
       belongs to the icon, not to the words */
    :host([d01~="rows"]) state-badge {
      align-self: flex-start;
      flex: none;
      margin-inline-end: var(--ha-entity-row-info-gap, 12px);
    }
    .info {
      padding-left: var(--ha-entity-row-info-gap, 16px);
      padding-inline-start: var(--ha-entity-row-info-gap, 16px);
    }
    :host([d01~="rows"]) .info {
      padding-left: 0;
      padding-inline-start: 0;
    }
  `,"hui-media-control-card":`
    :host([d01~="cards"]) .player {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px));
    }
    :host([d01~="cards"]) .player.no-image:not(.no-controls) {
      padding-bottom: calc(var(--ha-space-4, 16px) - 7px);
    }
    /* the ⋮ is a 40 button round a 24 glyph: 8 + 8 puts the glyph 16 down,
       level with the device icon, and 20 + 8 puts it 28 in */
    :host([d01~="cards"]) .more-info {
      top: var(--ha-space-2, 8px);
      inset-inline-end: var(--ha-space-5, 20px);
    }
    :host([d01~="cards"]) .controls {
      margin-inline-start: -7px;
      padding-inline-end: 0;
    }
    :host([d01~="cards"]) ha-icon-button.browse-media,
    :host([d01~="cards"]) ha-icon-button.join-media {
      margin-inline-end: -10px;
    }
    /* a player that's off or unavailable: Home Assistant fills the card with
       the accent and greys it out; a plain card with normal text instead.
       A playing card keeps its artwork colours */
    :host([d01~="mediaCards"]) .background.off {
      filter: none;
    }
    :host([d01~="mediaCards"]) .background.off .color-block {
      background-color: var(--card-background-color);
    }
    :host([d01~="mediaCards"]) .background.off .no-img {
      opacity: 0;
    }
    :host([d01~="mediaCards"]) .player.off {
      color: var(--primary-text-color);
    }
  `,"hui-history-graph-card":`
    /* the chevron makes the row 24, so 16 + 24 + 12 = 52 like any title */
    :host([d01~="titles"]) .card-header {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px)) var(--ha-space-3, 12px);
      align-items: center;
    }
    :host([d01~="titles"]) .content {
      padding: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) .content.has-header {
      padding-top: 0;
    }
  `,"hui-weather-forecast-card":`
    /* the °C floats beside the number in 24 kept for Roboto; Geist's °C is
       27 wide, so its edge was cut off. Keep 32 while Type is on */
    :host([d01~="type"]) .temp-attribute .temp {
      margin-right: var(--ha-space-8, 32px);
    }
    :host([d01~="titles"]) .state {
      font-size: 18px;
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
  `,"hui-heading-card":`
    .content:not(.subtitle) {
      letter-spacing: var(--ha-heading-card-title-letter-spacing, 0.1px);
    }
    @media (max-width: 600px) {
      :host([d01~="titles"]) .content:not(.subtitle) {
        font-size: 16px;
      }
    }
  `,"ha-full-calendar":`
    ha-button[slot="fab"]:not(.below) {
      bottom: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      right: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      inset-inline-end: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
    }
    /* only while the Calendar switch is on (the plugin marks the part) */
    :host([d01~="calendar"]) .prev,
    :host([d01~="calendar"]) .next {
      --ha-icon-button-size: 40px;
    }
    /* Figma Button: the field fill (no colour) */
    :host([d01~="calendar"]) ha-button.today {
      --wa-color-neutral-fill-normal: var(--ha-color-form-background);
      --wa-color-neutral-on-normal: var(--primary-text-color);
      --wa-color-neutral-fill-quiet: var(--ha-color-form-background);
      --wa-color-neutral-on-quiet: var(--primary-text-color);
    }
    :host([d01~="calendar"]) h1,
    :host([d01~="titles"]) h1 {
      font-size: 18px;
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .ha-fc-day-row,
    .ha-fc-table-header > * {
      border-bottom-width: var(--ha-calendar-line-width, 1px);
    }
    .ha-fc-day-row > *,
    .ha-fc-table-header > * > *,
    .ha-fc-table-header > * > * > * {
      border-left-width: var(--ha-calendar-line-width, 1px);
    }
    :host([narrow]) .header {
      padding-inline: var(--ha-calendar-header-inline, 8px);
      padding-bottom: var(--ha-calendar-header-bottom, 8px);
    }
    .header > .controls:first-child {
      padding-inline-start: var(--ha-calendar-title-inset, 0px);
      padding-inline-end: var(--ha-calendar-title-inset-end, 0px);
      height: var(--ha-calendar-title-row-height, auto);
      box-sizing: border-box;
    }
    .header > .controls.buttons {
      padding-inline: var(--ha-calendar-buttons-inset, 0px);
      box-sizing: border-box;
    }
    .header > .controls:first-child h1 {
      margin-block: var(--ha-calendar-title-margin, 0.67em);
    }
    .header > .controls.buttons {
      margin-top: var(--ha-calendar-row-gap, 0px);
    }
    ha-button.below[slot="fab"] {
      margin-bottom: var(--ha-fab-offset, 0px);
      margin-inline-end: var(--ha-fab-offset, 0px);
    }
  `,"ha-panel-calendar":`
    ha-full-calendar {
      --calendar-header-padding: var(--ha-calendar-inset, 12px);
      --calendar-border-width: var(--ha-calendar-line-width, 1px) 0;
    }
  `,"hui-calendar-card":`
    /* no box inside the card: the grid keeps only its lines */
    ha-full-calendar {
      --calendar-border-width: var(--ha-calendar-frame-width, 1px);
    }
    ha-card {
      padding: 0 var(--ha-calendar-card-padding, 8px) var(--ha-calendar-card-padding, 8px);
    }
    ha-full-calendar {
      --ha-fab-offset: calc(var(--ha-fab-inset) - var(--ha-calendar-card-padding, 8px));
    }
    /* Figma Card: 14 on top, title row 10 in, 10 to the next row */
    :host([d01~="titles"]) ha-card {
      padding-top: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) ha-full-calendar {
      --ha-calendar-header-inline: 0px;
      --ha-calendar-header-bottom: var(--ha-space-3, 12px);
      /* the title row of a card of rows: 28 tall, title 18 in (28 from the
         card edge); the arrows' glyphs end 28 from the right edge too */
      --ha-calendar-title-row-height: 28px;
      --ha-calendar-title-inset: var(--ha-space-4, 16px);
      --ha-calendar-title-inset-end: calc(var(--ha-space-4, 16px) - (var(--ha-icon-button-size, 32px) - 24px) / 2);
      --ha-calendar-buttons-inset: var(--ha-space-2, 8px);
      --ha-calendar-title-margin: 0px;
      --ha-calendar-row-gap: var(--ha-space-3, 12px);
    }
  `,"hui-sections-view":rt,"hui-view-sidebar":rt,"hui-entity-card":`
    :host([d01~="cards"]) .header {
      padding: var(--ha-space-3, 12px) var(--ha-space-3, 12px) 0;
    }
    :host([d01~="cards"]) .info {
      padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    }
  `,"hui-grid-section":`
    :host {
      --row-gap: var(--ha-section-inner-gap, var(--ha-section-grid-row-gap, 8px));
      --column-gap: var(--ha-section-inner-gap, var(--ha-section-grid-column-gap, 8px));
    }
    /* Favourites card / Summaries card: one card, padding 12, rows inside
       without a fill of their own; no title */
    :host([d01~="groupFavourites"][d01-group="favourites"]),
    :host([d01~="groupSummaries"][d01-group="summaries"]) {
      background: var(--ha-card-background, var(--card-background-color));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      padding: var(--ha-space-3, 12px);
      --column-gap: var(--ha-space-2, 8px);
    }
    :host([d01~="groupFavourites"][d01-group="favourites"]) .card,
    :host([d01~="groupSummaries"][d01-group="summaries"]) .card {
      /* tiles inside a card have no edge (Tile edge) */
      --ha-tile-edge-width: 0px;
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      --ha-card-box-shadow: none;
    }
    /* favourites and summaries: rows 8 apart, the same in both cards */
    :host([d01~="groupFavourites"][d01-group="favourites"]),
    :host([d01~="groupSummaries"][d01-group="summaries"]) {
      --row-gap: var(--ha-space-2, 8px);
    }
    :host([d01~="groupFavourites"][d01-group="favourites"]) .card:has(hui-heading-card),
    :host([d01~="groupSummaries"][d01-group="summaries"]) .card:has(hui-heading-card) {
      display: none;
    }
  `,"hui-section-edit-mode":`
    :host([d01~="sections"]) .section-actions {
      border-radius: var(--ha-icon-button-border-radius, 16px) var(--ha-icon-button-border-radius, 16px) 0 0;
    }
    :host([d01~="icons"]) .section-actions {
      height: var(--ha-icon-button-size, 36px);
      --ha-icon-button-size: var(--ha-section-actions-button-size, 36px);
      --mdc-icon-size: var(--ha-section-actions-icon-size, 20px);
    }
    :host([d01~="icons"]) .handle {
      padding: var(--ha-space-2, 8px);
    }
  `,"ha-data-table":`
    :host {
      --_cell-padding-inline: var(--ha-table-cell-padding, 16px);
      --_row-height: var(--ha-table-row-height, var(--data-table-row-height, 52px));
    }
    :host([narrow]) {
      --_cell-padding-inline: var(--ha-table-cell-padding, 8px);
    }
    .mdc-data-table__row {
      height: var(--_row-height);
    }
    .group-header {
      height: var(--_row-height);
    }
    lit-virtualizer.grouped {
      scroll-padding-top: var(--_row-height);
    }
    .mdc-data-table__row,
    :host(:not([narrow])) .mdc-data-table__header-row {
      padding-left: calc(var(--_inset-left) + var(--ha-table-inset, 0px));
      padding-right: calc(var(--_inset-right) + var(--ha-table-inset, 0px));
    }
  `,"ha-dialog-header":`
    .header-bar {
      padding: var(--ha-dialog-header-padding, 0 var(--ha-space-1));
    }
    .header-content {
      padding: var(--ha-dialog-header-content-padding, 10px var(--ha-space-1));
      min-height: var(--ha-dialog-header-min-height, var(--ha-space-12));
    }
    @media all and (min-width: 450px) and (min-height: 500px) {
      .header-bar {
        padding: var(--ha-dialog-header-padding, 0 var(--ha-space-2));
      }
    }
  `,"ha-input":`
    ${st}
    :host([appearance="material"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-top, var(--ha-space-5));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label) {
      color: var(--ha-input-label-focus-color, var(--primary-color));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label),
    :host([appearance="material"]) wa-input.has-value::part(label),
    :host([type="date"]) wa-input::part(label),
    :host([type="color"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-raised-top, var(--ha-space-3));
      font-size: var(--ha-input-label-font-size, var(--ha-font-size-xs));
    }
    wa-input::part(base) {
      height: var(--ha-input-height, 56px);
    }
    :host([appearance="outlined"]) wa-input::part(base) {
      border: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-quiet));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-md));
    }
    :host([appearance="material"]) ::part(base)::after {
      height: var(--ha-input-underline-height, 1px);
    }
    /* a fixed prefix ("light.") lines up with the value */
    .prefix.inset {
      margin-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
    :host([appearance="material"]:focus-within) wa-input::part(base)::after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
    :host(:focus-within) wa-input::part(base) {
      border-color: var(--ha-input-focus-border-color, var(--primary-color));
      box-shadow: var(--ha-input-focus-ring, none);
    }
    wa-input.invalid:not([disabled])::part(base) {
      border-color: var(--ha-input-invalid-border-color, inherit);
    }
    wa-input::part(input) {
      padding-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
  `,"ha-textarea":st,"entity-registry-settings-editor":`
    ha-input,
    ha-icon-picker,
    ha-select,
    ha-area-picker {
      margin: var(--ha-form-field-gap, var(--ha-space-2)) 0;
    }
  `,"ha-labels-picker":`
    ha-chip-set {
      background-color: var(--ha-input-background, var(--mdc-text-field-fill-color));
      border: var(--ha-input-border, none);
      border-bottom: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-normal));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm) var(--ha-border-radius-sm) 0 0);
    }
  `,"ha-picker-field":`
    .field {
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
      border-end-end-radius: var(--ha-input-border-radius, 0);
      border-end-start-radius: var(--ha-input-border-radius, 0);
      border: var(--ha-input-border, none);
      font-size: var(--ha-input-font-size, inherit);
    }
    ha-combo-box-item {
      --ha-combo-box-item-min-height: var(--ha-input-height, 56px);
      --ha-combo-box-item-two-line-min-height: var(--ha-input-height, 56px);
    }
    .field:after {
      height: var(--ha-input-underline-height, 1px);
    }
    .field:focus-within {
      border-color: var(--ha-input-focus-border-color, transparent);
    }
    .field:focus-within:after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
  `,"ha-automation-row":`
    .row {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
      min-height: var(--ha-automation-row-min-height, 48px);
      align-items: var(--ha-automation-row-align, flex-start);
      border-radius: ${Se};
    }
    .link {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
    }
    .leading-icon-wrapper {
      padding-top: var(--ha-automation-row-icon-offset, var(--ha-space-3));
    }
    :host(:not([building-block])) .leading-icon-wrapper {
      flex: none;
      box-sizing: border-box;
      width: var(--ha-automation-row-icon-box, auto);
      height: var(--ha-automation-row-icon-box, auto);
      border-radius: var(--ha-automation-row-icon-box-radius, 0);
      background: var(--ha-automation-row-icon-box-background, none);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ::slotted([slot="header"]) {
      margin: 0 var(--ha-automation-row-gap, var(--ha-space-3));
    }
  `,"ha-automation-action-row":O,"ha-automation-condition-row":O,"ha-automation-condition-trigger":O,"ha-automation-option-row":O,"ha-automation-trigger-row":O,"ha-script-field-row":O,"ha-automation-action":te,"ha-automation-condition":te,"ha-automation-option":te,"ha-automation-trigger":te,...Object.fromEntries(["ha-list-item-base","ha-list-item-button","ha-list-item-option","ha-list-item-value","ha-list-item-switch","ha-media-player-browse-list-item"].map(t=>[t,`:host {
        --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-sm));
      }`])),"ha-sidebar":`
    :host {
      --ha-icon-button-size: initial;
      --ha-icon-button-border-radius: initial;
      --ha-list-row-border-radius: initial;
    }
    ha-list-nav {
      --ha-list-padding: initial;
      --ha-list-gap: initial;
    }
    ha-list-item-button {
      --ha-row-item-gap: initial;
    }
  `,"hui-map-overview":`
    .panel {
      --avatar-size: var(--ha-list-avatar-size, 48px);
      --sheet-padding: var(--ha-sheet-padding, var(--ha-space-3));
      --segments-padding: var(--ha-segments-padding, var(--ha-space-1));
      --segments-radius: var(--ha-segments-border-radius, var(--ha-border-radius-lg));
      padding: var(--sheet-padding);
      border-radius: var(--ha-sheet-border-radius, var(--ha-border-radius-xl));
    }
    .panel.sheet {
      --sheet-bottom-space: max(var(--sheet-padding), var(--safe-area-inset-bottom));
      padding-top: var(--ha-space-7);
      padding-right: max(var(--sheet-padding), var(--safe-area-inset-right));
      padding-bottom: var(--sheet-bottom-space);
      padding-left: max(var(--sheet-padding), var(--safe-area-inset-left));
    }
    .tabs {
      padding: var(--segments-padding);
      border-radius: var(--segments-radius);
    }
    .tablist {
      gap: var(--segments-padding);
    }
    .tabs .pill {
      --segment-width: calc((100% - (var(--tab-count) + 1) * var(--segments-padding)) / var(--tab-count));
      inset-block: var(--segments-padding);
      inset-inline-start: calc(var(--segments-padding) + var(--tab-index) * (var(--segment-width) + var(--segments-padding)));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    .tabs button {
      min-height: calc(var(--ha-segments-height, 0px) - 2 * var(--segments-padding));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    ha-list-base {
      margin-top: var(--ha-sheet-gap, var(--ha-space-2));
    }
    ha-list-item-button {
      border-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-row-item-gap: var(--ha-list-row-gap, var(--ha-space-3));
      --ha-row-item-padding-inline: var(--ha-list-row-padding, var(--ha-space-2));
    }
    .avatar,
    .activity-icon {
      border-radius: var(--ha-list-avatar-border-radius, var(--ha-border-radius-lg));
    }
  `},xa=`
  body {
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
`,v=[{key:"cards",name:"Cards",rule:"A card that holds tiles: corner 36. Any other card takes the tile shape: corner 24 when one row tall, 28 when taller, and the entity card 12 in from its edges. Hairline edge 0.4",vars:{"--ha-card-border-radius":"36px","--ha-card-border-width":"0.4px"},misses:"Card padding is fixed in each card (the Titles switch sets it to 12 for the cards it covers). Tiles keep the card corner unless Tile layout is on."},{key:"icons",name:"Icon buttons",rule:"40 × 40, corner 16",vars:{"--ha-icon-button-size":"40px","--ha-icon-button-border-radius":"16px","--ha-tile-icon-border-radius":"16px","--ha-section-actions-button-size":"40px","--ha-section-actions-icon-size":"24px"},dark:{"--ha-icon-opens-fill":"rgba(255, 255, 255, 0.08)"},light:{"--ha-icon-opens-fill":"rgba(38, 34, 30, 0.06)"},misses:"54 components set their own icon button size. Tile icons follow Tile layout. Icons in entity rows get the Opens look (faint fill, text-colour glyph) through new code; a light that is on keeps its colour."},{key:"tiles",name:"Tile layout",rule:"One row: corner 24, padding 8 all round, icon 40. With controls: corner 28, padding 12 all round (icon corner 16 + 12 = 28), head at the top, controls 44 tall and 12 apart. No edge line. Home Assistant's own 8 between rows of cards, so a two-row tile is 120 (12 + 40 + 12 + 44 + 12) and as much fits on screen as before",vars:{"--ha-tile-border-radius":"24px","--ha-tile-border-radius-tall":"28px","--ha-tile-icon-size":"40px","--ha-tile-head-padding":"0 var(--ha-space-2, 8px)","--ha-tile-head-padding-tall":"var(--ha-space-3, 12px) var(--ha-space-3, 12px) 0","--ha-tile-head-height-tall":"calc(40px + var(--ha-space-3, 12px))","--ha-tile-head-padding-vertical-tall":"var(--ha-space-3, 12px)","--ha-tile-head-align":"flex-start","--ha-tile-head-grow":"0","--ha-tile-head-min-height":"0px","--ha-tile-features-padding":"0 var(--ha-space-3, 12px) var(--ha-space-3, 12px)","--ha-card-feature-gap":"var(--ha-space-3, 12px)","--ha-card-feature-height":"44px"},misses:"Uses new tokens added in this lab only: --ha-tile-border-radius(-tall), --ha-tile-icon-size, --ha-tile-head-padding(-tall, -vertical-tall), --ha-tile-head-height-tall (head 40 + 12 gap, gives way when the tile is shorter so the padding stays 12 top and bottom), --ha-tile-head-align, --ha-tile-head-grow, --ha-tile-head-min-height, --ha-tile-features-padding, --ha-card-feature-height."},{key:"tileEdge",name:"Tile edge",rule:"A tile on its own gets the 0.4 hairline edge, like cards; a tile inside a card (the Favourites or Summaries card, a coloured section) has none (off: no edge anywhere)",off:!0,vars:{"--ha-tile-edge-width":"0.4px"},misses:"Uses a new token added in this lab only: --ha-tile-edge-width. Tiles otherwise take the card edge."},{key:"controls",name:"Controls",rule:"Corner 16 (tracks, buttons, segments)",vars:{"--ha-card-features-border-radius":"16px"},misses:"Controls in more-info set their own corner. Card control height follows Tile layout."},{key:"grid",name:"Grid",rule:"Rows 56 and 8 between rows (Home Assistant's own, so as much fits on screen as before); 16 between cards side by side and between sections",vars:{"--ha-section-grid-row-height":"56px","--ha-section-grid-column-gap":"var(--ha-space-4, 16px)","--ha-view-sections-column-gap":"var(--ha-space-4, 16px)","--ha-view-sections-row-gap":"var(--ha-space-4, 16px)"}},{key:"sections",name:"Sections",rule:"A coloured section is a card: corner 36, padding 12, cards 12 apart",vars:{"--ha-section-border-radius":"36px","--ha-section-padding":"var(--ha-space-3, 12px)","--ha-section-background-gap":"var(--ha-space-3, 12px)"},misses:"Uses new tokens added in this lab only: --ha-section-padding, --ha-section-background-gap. The colour stays the one picked for the section."},{key:"shadows",name:"Shadows",rule:"None; edges are the 0.4 hairline",vars:{"--ha-box-shadow-s":"none","--ha-box-shadow-m":"none","--ha-box-shadow-l":"none"},misses:"Components that write their own shadow instead of using these three keep it."},{key:"segments",name:"Segments",rule:"44 tall, corner 16, 4 padding, each segment corner 12",vars:{"--ha-segments-height":"44px","--ha-segments-border-radius":"16px","--ha-segments-padding":"var(--ha-space-1, 4px)"},misses:"Uses new tokens added in this lab only (map page so far): --ha-segments-height, --ha-segments-border-radius, --ha-segments-padding."},{key:"rows",name:"Rows",rule:"Rows 56 tall (8 above and below a 40 icon, 12 at the sides), corner 24, gap 12, picture 40 with corner 16. Entities card lines of data are one-row tiles: padding 8 all round, 8 apart, value on the right. The icon stays in the top left with 12 to whatever follows it (words, a field, a control); a taller line grows downwards, the icon never moves to the middle",vars:{"--ha-list-row-border-radius":"24px","--ha-list-row-padding":"var(--ha-space-3, 12px)","--ha-list-row-gap":"var(--ha-space-3, 12px)","--ha-list-avatar-size":"40px","--ha-list-avatar-border-radius":"16px","--ha-list-padding":"var(--ha-space-3, 12px)","--ha-row-item-min-height":"56px","--ha-row-item-padding-block":"var(--ha-space-1, 4px)","--ha-row-item-padding-inline":"var(--ha-space-3, 12px)","--ha-row-item-gap":"var(--ha-space-3, 12px)","--ha-entity-row-padding":"var(--ha-space-2, 8px)","--ha-entity-row-min-height":"56px","--ha-entity-row-display":"flex","--ha-entity-row-border-radius":"24px","--entities-card-row-gap":"var(--ha-space-2, 8px)","--ha-entity-row-info-gap":"var(--ha-space-3, 12px)"},misses:"Uses new tokens added in this lab only (map page so far): --ha-list-row-border-radius, --ha-list-row-padding, --ha-list-row-gap, --ha-list-avatar-size, --ha-list-avatar-border-radius."},{key:"tables",name:"Tables",rule:"Rows 56, content 24 in, cells 12 each side, hairline 0.4 between rows (corners unchanged)",vars:{"--ha-table-row-height":"56px","--ha-table-cell-padding":"var(--ha-space-3, 12px)","--ha-table-inset":"var(--ha-space-3, 12px)","--data-table-row-border-width":"0.4px"},misses:"Uses new tokens added in this lab only: --ha-table-row-height (wins over the 52 / 60 / 72 each page sets), --ha-table-cell-padding, --ha-table-inset. The header row stays 56."},{key:"automationRows",name:"Automation rows",rule:"Figma Row: corner 24, 56 tall, padding 12, icon in a 40 box (corner 16), 12 to the title",vars:{"--ha-automation-row-border-radius":"24px","--ha-automation-row-min-height":"56px","--ha-automation-row-padding":"var(--ha-space-3, 12px)","--ha-automation-row-gap":"var(--ha-space-3, 12px)","--ha-automation-row-align":"center","--ha-automation-row-icon-offset":"0px","--ha-automation-row-icon-box":"40px","--ha-automation-row-icon-box-radius":"16px","--ha-automation-row-icon-box-background":"var(--ha-color-fill-neutral-quiet-resting)"},misses:"Triggers, conditions, actions, options and script fields. Uses new tokens added in this lab only: --ha-automation-row-border-radius, -min-height, -padding, -gap, -align, -icon-offset, -icon-box, -icon-box-radius, -icon-box-background. Before, the rows took the card corner, so with Cards on they became pills."},{key:"calendar",name:"Calendar",rule:"On its page a table: no card, 0.4 lines, top bar 20 in. As a card: padding 12, Add event 16 from the corner",vars:{"--ha-calendar-line-width":"0.4px","--ha-calendar-frame-width":"0px","--ha-calendar-inset":"var(--ha-space-5, 20px)","--ha-calendar-card-padding":"var(--ha-space-3, 12px)","--ha-fab-inset":"var(--ha-space-4, 16px)"},misses:"Uses new tokens: --ha-calendar-line-width, --ha-calendar-inset, --ha-calendar-card-padding, --ha-fab-inset. The week and list views keep their own lines."},{key:"mediaCards",name:"Plain media cards",rule:"A media player that's off or unavailable is a plain card with normal text; a playing one keeps its artwork colours",vars:{},misses:"The media card fills an off player with the accent and turns it grey; it has no setting for that."},{key:"softChips",name:"Soft icon chips",rule:"An icon that isn't a button gets a soft 3D look: a touch lighter at the top, a lit top edge and a faint shade along the base in the icon's colour. In a row or a summary it has no box, only the shading (a button keeps its fill); the area card's own icon stays bare",vars:{"--ha-icon-soft-top":"rgba(255, 255, 255, 0.03)","--ha-icon-soft-edge":"rgba(255, 255, 255, 0.0375)"},misses:"Home Assistant's icon boxes are flat and have no setting for a lit edge or shade."},{key:"popups",name:"Popups",rule:"Corner 36, padding 20, gap 16",vars:{"--ha-dialog-border-radius":"36px","--ha-bottom-sheet-border-radius":"36px","--dialog-content-padding":"var(--ha-space-5, 20px)","--ha-sheet-border-radius":"36px","--ha-sheet-padding":"var(--ha-space-5, 20px)","--ha-sheet-gap":"var(--ha-space-4, 16px)","--ha-dialog-header-padding":"var(--ha-space-5, 20px) var(--ha-space-5, 20px) 0","--ha-dialog-header-content-padding":"var(--ha-space-1, 4px) 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px)","--ha-dialog-header-min-height":"40px"},misses:"Uses new tokens added in this lab only: --ha-sheet-border-radius, --ha-sheet-padding, --ha-sheet-gap (map sheet), --ha-dialog-header-padding, --ha-dialog-header-content-padding, --ha-dialog-header-min-height (every dialog header)."},{key:"buttons",name:"Buttons",rule:"44 tall, corner 16, padding 0 16",vars:{"--ha-button-height":"44px","--ha-button-border-radius":"16px"},misses:"The bright fill only once the action can go ahead is behaviour, not a theme setting. Every button size becomes 44."},{key:"switch",name:"Switch",rule:"40 × 24, knob 20",vars:{"--ha-switch-width":"40px","--ha-switch-size":"24px","--ha-switch-thumb-size":"20px"},misses:"The D-shaped knob and the on colour (accent, white knob) aren't theme settings."},{key:"inputs",name:"Fields",rule:"Figma Input: label above (12, muted, 8 gap), field 44, corner 16, hairline, text 16 centred; focus blue ring, error red edge",vars:{"--wa-form-control-height":"44px","--wa-form-control-border-radius":"16px","--ha-input-search-height":"44px","--ha-input-search-border-radius":"16px","--ha-input-height":"44px","--ha-input-border-radius":"16px","--ha-input-border":"0.4px solid var(--divider-color)","--ha-input-background":"var(--ha-color-form-background)","--ha-form-field-gap":"var(--ha-space-4, 16px)","--ha-input-padding-bottom":"0px","--ha-input-underline-height":"0px","--ha-input-underline-focus-height":"0px","--ha-input-focus-border-color":"var(--primary-color)","--ha-input-font-size":"16px","--ha-input-label-position":"static","--ha-input-label-top":"0px","--ha-input-label-raised-top":"0px","--ha-input-label-gap":"var(--ha-space-2, 8px)","--ha-input-label-font-size":"12px","--ha-input-label-focus-color":"var(--secondary-text-color)","--ha-input-value-offset":"0px","--ha-input-focus-ring":"0 0 0 1px var(--primary-color)","--ha-input-invalid-border-color":"var(--error-color)"},misses:"Search height and corner already have tokens. The rest uses new tokens added in this lab only: --ha-input-height, --ha-input-border-radius, --ha-input-border, --ha-input-underline-height, --ha-input-underline-focus-height, --ha-input-focus-border-color, --ha-input-font-size, --ha-input-label-top, --ha-input-label-raised-top. --ha-input-label-position, -label-gap, -label-font-size, -label-focus-color, -value-offset, -focus-ring, -invalid-border-color. Pickers (area, entity…) still float their label inside: their label is part of the row, not before the box."},{key:"colours",name:"Colours",rule:"Page, card and text colours; #03A9F4 the one accent; icon chips: grey at rest, a soft tint of the device's colour with a richer icon while on, red for alerts",vars:{"--primary-color":"#03a9f4","--ha-color-primary-40":"#03a9f4","--ha-color-primary-50":"#03a9f4","--rgb-primary-color":"3, 169, 244","--ha-tile-icon-fill":"var(--ha-icon-rest-fill)","--ha-tile-icon-glyph":"var(--primary-text-color)","--ha-tile-icon-fill-opacity":"1"},dark:{"--primary-background-color":"#090909","--card-background-color":"#222222","--ha-dialog-surface-background":"#222222","--ha-color-form-background":"#2b2b2b","--primary-text-color":"#d9d9d9","--secondary-text-color":"#969696","--divider-color":"rgba(255, 255, 255, 0.14)","--error-color":"#ff7777","--ha-color-danger-text":"#ff7777","--ha-icon-rest-fill":"#3a3a3a","--state-icon-color":"#d9d9d9","--state-inactive-color":"#969696"},light:{"--primary-background-color":"#eeebe8","--card-background-color":"#fbf9f6","--ha-dialog-surface-background":"#fbf9f6","--ha-color-form-background":"#f3efea","--primary-text-color":"#26221e","--secondary-text-color":"#6a625a","--divider-color":"rgba(38, 34, 30, 0.12)","--error-color":"#b42a2a","--ha-color-danger-text":"#b42a2a","--ha-icon-rest-fill":"#e6e6e6","--state-icon-color":"#26221e","--state-inactive-color":"#6a625a"},misses:"The greyer title colour for names (light mode) has no single theme setting. The icon chip needs code: --ha-tile-icon-fill, --ha-tile-icon-glyph, --ha-tile-icon-fill-opacity, plus a tint and ink for each device's colour (tones.ts)."},{key:"type",name:"Type",rule:"Geist only",vars:{"--ha-font-family-body":"Geist, sans-serif","--ha-font-family-heading":"Geist, sans-serif"},misses:"The page font was fixed to Roboto in the HTML template, so dialogs and anything else that inherits it stayed Roboto. The lab's template now reads --ha-font-family-body (a code change).",font:!0},{key:"titles",name:"Titles",rule:"Card titles 18 / 1.1, 500, −2%; section labels and weather condition 18 / 1.2, 400, −1% (labels 16 on phones)",vars:{"--ha-card-header-font-size":"18px","--ha-heading-card-title-font-size":"18px","--ha-heading-card-title-font-weight":"400","--ha-heading-card-title-line-height":"1.2","--ha-heading-card-title-letter-spacing":"-0.01em","--ha-card-title-font-weight":"500","--ha-card-title-line-height":"1.1","--ha-card-title-letter-spacing":"-0.02em"},misses:"Card titles: only the size has a setting today (--ha-card-header-font-size). Section labels (heading cards) have settings for size, weight and line height. Uses new tokens: --ha-card-title-font-weight, --ha-card-title-line-height, --ha-card-title-letter-spacing, --ha-heading-card-title-letter-spacing. The weather and calendar cards draw their own titles."},{key:"textSizes",name:"Text sizes",rule:"Tile title 14 / 20, subtitle 16 / 20 (the Head in Figma)",vars:{"--ha-tile-info-primary-font-size":"14px","--ha-tile-info-primary-line-height":"20px","--ha-tile-info-secondary-font-size":"16px","--ha-tile-info-secondary-line-height":"20px"},misses:"Uses Home Assistant's own tile text settings. Lines of text drawn outside a tile (entity rows, settings lists) keep their sizes.",off:!0},{key:"groupFavourites",name:"Grouped favourites",rule:"Overview: favourites in one card; padding 12, rows 8 apart without their own fill, no title",vars:{},misses:"The overview strategy puts each favourite in its own card under a heading. Figma's Home page draws one Favourites card."},{key:"groupSummaries",name:"Grouped summaries",rule:"Overview: summaries in one card; padding 12, rows 8 apart without their own fill, no title",vars:{},misses:"The overview strategy puts each summary in its own card under a heading. Figma's Home page draws one Summaries card."},{key:"homeTitle",name:"Overview title",rule:"Greeting 16 grey, then the house name 52 / 1.05, 800, −5.5% (36 on phones), 8 apart",vars:{},misses:"Overview has no page title. Edit overview › Personalize gets a House name switch next to Welcome message."}],ya=[{key:"look",name:"Look"},{key:"layout",name:"Layout"},{key:"parts",name:"Parts"},{key:"lists",name:"Lists and popups"}],A={colours:{group:"look",changes:"Page, card, text and state colours; one blue",works:!1,todo:"Page and text colours are settings Home Assistant has. The icon chip (grey at rest, a soft tint of the device's colour when on) needs code. Not covered yet: the greyer colour for names in light mode."},titles:{group:"look",changes:"Card titles and section labels: size and place",works:!1,todo:"Card titles only have a setting for size; section labels have all but letter spacing. The weather and calendar cards draw their own titles."},groupFavourites:{group:"layout",changes:"Overview: favourites in one card",works:!1,todo:"The overview builds each favourite as its own card under a heading."},groupSummaries:{group:"layout",changes:"Overview: summaries in one card",works:!1,todo:"The overview builds each summary as its own card under a heading."},homeTitle:{group:"layout",changes:"Overview: house name as the page title, greeting above",works:!1,todo:"Overview has no page title, and Edit overview has no House name switch."},textSizes:{group:"look",changes:"Tile title and subtitle sizes",works:!0,todo:"Not covered yet: lines of text outside tiles (entity rows, settings lists)."},type:{group:"look",changes:"Font: Geist everywhere",works:!1,todo:"The page font was fixed to Roboto, so popups ignored the font setting. One line of code fixes it."},shadows:{group:"look",changes:"Shadows under cards and menus",works:!0,todo:"Not covered yet: parts that draw their own shadow."},grid:{group:"layout",changes:"Row height, space between cards",works:!0},sections:{group:"layout",changes:"Corners, padding, space between cards",works:!1,todo:"Home Assistant has no setting for the padding inside a coloured section or the space between its cards."},cards:{group:"layout",changes:"Corners (tile shape unless it holds tiles), edge",works:!1,todo:"Not covered yet: the 10 padding inside a card. Each card sets its own. Tiles copy the card corner unless Tile layout is on."},tiles:{group:"layout",changes:"Corners, padding, icon size, control height",works:!1,todo:"Tiles have no settings of their own for corner, padding, icon size or control height."},tileEdge:{group:"layout",changes:"Tiles on their own: 0.4 hairline edge; inside a card: none",works:!1,todo:"Tiles have no edge setting of their own; they take the card's."},icons:{group:"parts",changes:"Size, corners; row icons in a faint box",works:!1,todo:"Size and corners are settings Home Assistant has. The box behind icons in rows (entities card) needs code. Not covered yet: 54 parts set their own icon button size."},controls:{group:"parts",changes:"Corners of tile controls",works:!0,todo:"Not covered yet: controls in more-info popups set their own corners."},buttons:{group:"parts",changes:"Height, corners",works:!0,todo:"Not covered yet: the bright fill only once a button's action can go ahead."},switch:{group:"parts",changes:"Size",works:!0,todo:"Not covered yet: the D-shaped knob and the on colour."},inputs:{group:"parts",changes:"Height, corners, edge, label above",works:!1,todo:"Only the search field's height and corner have settings. The rest of the field needs new settings. Pickers (area, entity) still put the label inside."},segments:{group:"parts",changes:"Height, corners, padding",works:!1,todo:"Segments have no settings of their own (done on the map page so far)."},rows:{group:"lists",changes:"Corners, padding, spacing, picture size",works:!1,todo:"Every list's inset, row height, padding and gap work now. The row corner (24, so the hover nests in the card) needs a new setting, and so does the map's list."},tables:{group:"lists",changes:"Row height, padding, lines",works:!1,todo:"Only the line between rows has a setting. Each page sets its own row height."},automationRows:{group:"lists",changes:"Corners, height, padding, icon",works:!1,todo:"Triggers, conditions and actions took the card corner, so they became pills. They need settings of their own."},calendar:{group:"lists",changes:"Lines, inset, card padding, Add event",works:!1,todo:"Follows the table rule on its own page and the card rule on a dashboard. Home Assistant has no settings for the calendar's lines, inset or card padding, or for where Add event sits."},softChips:{group:"parts",changes:"Icons that aren't buttons: soft 3D box, as in the demo",works:!1,todo:"Home Assistant's icon boxes are flat. There is no setting for the lit edge and shade."},mediaCards:{group:"parts",changes:"Media card when the player is off: plain card, not grey",works:!1,todo:"The media card fills an off player with the accent and turns it grey. There is no setting for that."},popups:{group:"lists",changes:"Corners, padding, header",works:!1,todo:"Popup corners work now. The header, close button and sheet padding need new settings."}},j=[{key:"stripPopups",name:"No cards in popups",changes:"Cards inside popups",todo:"The lab removes these with a script. Each popup needs its cards taken out in code."}],ae="0.3.14",it="design-01",oe={open:!0,rules:Object.fromEntries(v.map(t=>[t.key,!t.off])),stripPopups:!0,stripSettings:!1,mode:"basics",flash:!0,showNames:!1,showButton:!0},ka=()=>{try{const t=localStorage.getItem(it);if(!t)return oe;const e=JSON.parse(t);return{...oe,...e,rules:{...oe.rules,...e.rules},stripSettings:!1}}catch{return oe}},_a=()=>{try{localStorage.setItem(it,JSON.stringify(p))}catch{}};let p=ka(),x=!1;sa(()=>!x&&!!p.rules.homeTitle);const re=()=>{var a,o;const t=document.querySelector("home-assistant"),e=(o=(a=t==null?void 0:t.hass)==null?void 0:a.themes)==null?void 0:o.darkMode;return typeof e=="boolean"?e:matchMedia("(prefers-color-scheme: dark)").matches};let z;const se=()=>{if(z||(z=document.createElement("style"),z.id="design-01",document.head.append(z)),x){z.textContent="";return}const t={},e=re();for(const o of v)p.rules[o.key]&&Object.assign(t,o.vars,e?o.dark:o.light);const a=Object.entries(t).map(([o,r])=>`${o}: ${r} !important;`);z.textContent=`${a.length?`html:root { ${a.join(" ")} }`:""}
${xa}`};let nt=!1;const Ce=(t=document)=>{if(t===document&&nt)return;t===document&&(nt=!0);const e=t.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap",t.head.append(e)},Ee=new Map;for(const[t,e]of Object.entries(wa)){const a=new CSSStyleSheet;a.replaceSync(e),Ee.set(t,a)}const dt=t=>{var a;const e=!!t.querySelector(':scope > [slot="features"]')&&!((a=t.shadowRoot)!=null&&a.querySelector(".container.inline"));t.hasAttribute("d01-tall")!==e&&t.toggleAttribute("d01-tall",e)},$a=t=>{const e=[t];for(;e.length;){const a=e.pop();for(const o of a.querySelectorAll("*")){if(o.localName==="hui-tile-card")return!0;o.shadowRoot&&e.push(o.shadowRoot)}a instanceof Element&&a.shadowRoot&&e.push(a.shadowRoot)}return!1},Aa=t=>{const e=!x&&p.rules.cards;let a="";if(e&&!$a(t)){const o=t.getBoundingClientRect().height;if(!o)return;a=o<=64?"var(--ha-tile-border-radius, 24px)":"var(--ha-tile-border-radius-tall, 28px)"}t.style.getPropertyValue("--ha-card-border-radius")!==a&&(a?t.style.setProperty("--ha-card-border-radius",a):t.style.removeProperty("--ha-card-border-radius"))},Sa=["--d01-rgb","--d01-soft","--d01-ink","--d01-bar"],lt=t=>{var r,s;const e=(r=t._config)==null?void 0:r.entity,{tone:a,vars:o}=e?ba(e,(s=t.hass)==null?void 0:s.states[e]):{tone:"",vars:{}};(t.getAttribute("d01-tone")??"")!==a&&(a?t.setAttribute("d01-tone",a):t.removeAttribute("d01-tone"));for(const i of Sa){const n=o[i]??"";t.style.getPropertyValue(i)!==n&&(n?t.style.setProperty(i,n):t.style.removeProperty(i))}},Ca=t=>{var r;const e=(r=t.shadowRoot)==null?void 0:r.querySelector("ha-card");if(!e)return;const a=getComputedStyle(e).getPropertyValue("--tile-color").trim(),o=a?va(a,re()):"";t.style.getPropertyValue("--d01-sum-ink")!==o&&(o?t.style.setProperty("--d01-sum-ink",o):t.style.removeProperty("--d01-sum-ink"))};for(const[t,e]of Ee)customElements.whenDefined(t).then(()=>{const a=customElements.get(t);if(a!=null&&a.elementStyles&&!a.elementStyles.includes(e)&&a.elementStyles.push(e),t==="hui-tile-card"&&a){const o=a.prototype.updated;a.prototype.updated=function(r){o==null||o.call(this,r),lt(this)}}if(t==="ha-tile-container"&&a){const o=a.prototype.updated;a.prototype.updated=function(r){o==null||o.call(this,r),dt(this)}}});const Ea=()=>x?"":[...v.filter(t=>p.rules[t.key]).map(t=>t.key),...j.filter(t=>p[t.key]).map(t=>t.key)].join(" "),Ta=[{rule:"calendar",host:"ha-full-calendar",sel:"ha-button.today",attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:'ha-button[slot="fab"]',attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:"ha-button-toggle-group",attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:"ha-button-toggle-group",attr:"active-variant",value:"neutral"}],Ha=t=>{for(const e of Ta){if(e.host!==t.localName||!t.shadowRoot)continue;const a=!x&&!!p.rules[e.rule],o=`data-d01-was-${e.attr}`;for(const r of t.shadowRoot.querySelectorAll(e.sel))if(a)r.hasAttribute(o)||r.setAttribute(o,r.getAttribute(e.attr)??""),r.getAttribute(e.attr)!==e.value&&r.setAttribute(e.attr,e.value);else if(r.hasAttribute(o)){const s=r.getAttribute(o);s?r.setAttribute(e.attr,s):r.removeAttribute(e.attr),r.removeAttribute(o)}}},Pa=t=>{const e=Ee.get(t.localName),a=t.shadowRoot;if(e&&a){a.adoptedStyleSheets.includes(e)||(a.adoptedStyleSheets=[...a.adoptedStyleSheets,e]);const o=Ea();t.getAttribute("d01")!==o&&t.setAttribute("d01",o)}t.localName==="ha-tile-container"&&dt(t),t.localName==="hui-tile-card"?lt(t):/^hui-.+-card$/.test(t.localName)&&Aa(t),t.localName==="hui-home-summary-card"&&Ca(t),At(t),t.localName==="ha-card"&&Ga(t),Ha(t),ra(t)};let G;const ht=()=>{const t=[],e=a=>{for(const o of a.querySelectorAll("*"))o!==G&&(t.push(o),o.shadowRoot&&e(o.shadowRoot))};return e(document),t},ie=()=>{for(const t of ht())Pa(t)},Te=new Set(["ha-dialog","ha-adaptive-dialog","ha-bottom-sheet","ha-snap-bottom-sheet","ha-more-info-dialog","wa-dialog","wa-drawer","dialog"]),ne=new Set,He=/input|textfield|textarea|select|picker|combo|search|button|chip|menu|tooltip|dropdown|popup|popover|list-item/;let ct="";const Ra=()=>{const t=document.createElement("div");t.style.background="var(--card-background-color)",document.body.append(t),ct=getComputedStyle(t).backgroundColor,t.remove()},Oa=(t,e)=>{if(t.localName==="ha-card")return!0;if(He.test(e)||He.test(t.localName)||Te.has(t.localName))return!1;const a=getComputedStyle(t);if(a.position==="sticky"||a.position==="fixed")return!1;const o=["Top","Right","Bottom","Left"].every(d=>parseFloat(a.getPropertyValue(`border-${d.toLowerCase()}-width`))>0&&a.getPropertyValue(`border-${d.toLowerCase()}-style`)!=="none"),r=a.boxShadow&&a.boxShadow!=="none",s=a.backgroundColor===ct&&(parseFloat(a.borderTopWidth)>0||r),i=o&&a.backgroundColor==="rgba(0, 0, 0, 0)"&&!r;if(!s&&!i)return!1;const n=t.getBoundingClientRect();return n.width>=120&&n.height>=40},pt=()=>{for(const t of ne)t.style.removeProperty("background"),t.style.removeProperty("border-color"),t.style.removeProperty("box-shadow");ne.clear()},Pe=()=>{if(x||!p.stripPopups&&!p.stripSettings)return;Ra();const t=(e,a,o,r)=>{if(e===G)return;const s=a||Te.has(e.localName),i=o||e.localName==="ha-panel-config",n=Te.has(r[r.length-1]??""),d=r.some(h=>/^hui-.+-card$/.test(h)||h==="hui-card-preview"),l=r.some(h=>He.test(h));!n&&!d&&!l&&(s&&p.stripPopups||!s&&i&&p.stripSettings)&&e instanceof HTMLElement&&!ne.has(e)&&Oa(e,r[r.length-1]??"")&&(e.style.setProperty("background","transparent","important"),e.style.setProperty("border-color","transparent","important"),e.style.setProperty("box-shadow","none","important"),ne.add(e));for(const h of e.children)t(h,s,i,r);if(e.shadowRoot){const h=[...r,e.localName];for(const f of e.shadowRoot.children)t(f,s,i,h)}};t(document.documentElement,!1,!1,[])},q=t=>{x!==t&&(x=t,se(),ie(),t?pt():Pe(),k())},za=["borderTopLeftRadius","paddingTop","paddingLeft","rowGap","columnGap","boxShadow","backgroundColor","fontFamily","borderTopWidth","minHeight","width"],ut=t=>{const e=getComputedStyle(t);return za.map(a=>e[a]).join("|")},Na=()=>{const t=new Map;for(const e of ht()){const a=e.getBoundingClientRect();a.width&&a.height&&t.set(e,ut(e))}return t},gt=t=>{if(t.parentElement)return t.parentElement;const e=t.parentNode;return e instanceof ShadowRoot?e.host:null},mt=()=>{for(const t of document.getAnimations())t instanceof CSSTransition&&t.finish()},ft=()=>new Promise(t=>{const e=setTimeout(t,60);requestAnimationFrame(()=>{clearTimeout(e),t()})});let de,N;const Ma=t=>{N==null||N.remove();const e=document.createElement("div");e.setAttribute("popover","manual"),e.style.cssText="position:fixed;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none;";const a=document.createElement("style");a.textContent="@keyframes d01-flash{0%,45%{opacity:1}100%{opacity:0}}div>i{position:absolute;box-sizing:border-box;border:2px solid #03a9f4;box-shadow:0 0 0 4px rgba(3,169,244,.25);animation:d01-flash 1.8s ease-out forwards}",e.append(a);for(const o of t.slice(0,250)){const r=o.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const s=document.createElement("i");s.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(o).borderTopLeftRadius}`,e.append(s)}document.body.append(e);try{e.showPopover()}catch{}N=e,setTimeout(()=>{N===e&&(e.remove(),N=void 0)},1900)},le=async t=>{if(p.mode!=="all"||!p.flash){t();return}const e=Na();t(),await ft(),mt(),await ft(),mt();const a=new Set;for(const[r,s]of e)r.isConnected&&ut(r)!==s&&a.add(r);const o=[...a].filter(r=>{for(let s=gt(r);s;s=gt(s))if(a.has(s))return!1;return!0});de=o.length,Ma(o),k()},La=()=>{const t=(e,a,o)=>{const r=Xe[e],s=[`### ${a}`,o];r&&s.push(...r.was.map(([n,d,l])=>`- ${n}: ${d} → ${l}`)),r!=null&&r.code&&s.push(...r.code.map(n=>`- Code: [${n}](${Ye(n)})`));const i=vt[e];return i&&s.push(`- Settings: ${Object.entries({...i.vars,...i.dark}).map(([n,d])=>`\`${n}: ${d}\``).join(", ")}`),[...s,""].join(`
`)};return[`# Design 01 ${ae}: front-end list`,"","## Needs code","",...v.filter(e=>!A[e.key].works).map(e=>t(e.key,e.name,A[e.key].todo??"")),...j.map(e=>t(e.key,e.name,e.todo)),"## Works now (a theme can do it today)","",...v.filter(e=>A[e.key].works).map(e=>t(e.key,e.name,A[e.key].todo??""))].join(`
`)},w=t=>{const e=p;p={...p,...t},_a(),v.some(a=>a.font&&p.rules[a.key])&&Ce(),se(),(e.stripPopups!==p.stripPopups||e.stripSettings!==p.stripSettings)&&(pt(),Pe()),ie(),k()},Fa=(t,e)=>le(()=>w({rules:{...p.rules,[t]:e}})),bt=t=>le(()=>w({rules:Object.fromEntries(v.map(e=>[e.key,t])),stripPopups:t}));let Re;const Da=async(t,e)=>{try{await navigator.clipboard.writeText(e),Re=t,k(),setTimeout(()=>{Re=void 0,k()},1600)}catch{}},he={tune:"M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",popOut:"M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"},ce=t=>g`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d=${t}></path>
  </svg>`,pe=new Set,Ua=t=>{pe.has(t)?pe.delete(t):pe.add(t),k()},vt=Object.fromEntries(v.map(t=>[t.key,t])),wt=(t,e,a,o=!1)=>g`<input
    class="switch"
    type="checkbox"
    role="switch"
    aria-label=${a}
    .checked=${t}
    .indeterminate=${o}
    @change=${r=>e(r.target.checked)}
  />`,W=t=>{const e=pe.has(t.key),a=vt[t.key],o=Xe[t.key];return g`
    <div class="row">
      <label class="row-main">
        ${wt(t.checked,t.onChange,t.name)}
        <span class="words">
          <span class="name">${t.name}</span>
          <span class="sub">${t.sub}</span>
        </span>
      </label>
      ${t.works===void 0?c:g`<button
              class="pill ${t.works?"":"code"}"
              aria-expanded=${e}
              @click=${()=>Ua(t.key)}
            >
              ${t.works?"Works now":"Needs code"}
            </button>`}
      ${e?g`<div class="note">
              <p class="how">
                ${t.works?"Works now: it only uses settings Home Assistant already has, so a theme could do this today.":"Needs code: Home Assistant has no setting for this yet. The plugin adds it while it runs; front-end builds it into the files below."}
              </p>
              ${o?g`<dl class="was">
                      ${o.was.map(([r,s,i])=>g`<dt>${r}</dt>
                            <dd>${s} <span class="arrow">→</span> ${i}</dd>`)}
                    </dl>`:c}
              ${t.todo?g`<p>${t.todo}</p>`:c}
              ${o!=null&&o.code&&!t.works?g`<p class="code-head">Code to change</p>
                      <ul class="code">
                        ${o.code.map(r=>g`<li>
                              <a href=${Ye(r)} target="_blank" rel="noopener"
                                >${r.split("/").pop()}</a
                              >
                            </li>`)}
                      </ul>`:c}
              ${p.mode==="all"&&p.showNames&&a?g`<p class="code-head">Settings</p>
                      <ul class="names">
                      ${Object.entries({...a.vars,...a.dark}).map(([r,s])=>g`<li><code>${r}</code> ${s}</li>`)}
                    </ul>`:c}
            </div>`:c}
    </div>
  `},Ba=t=>{const e=p,a=v.filter(n=>{var d;return((d=A[n.key])==null?void 0:d.group)===t.key}),o=t.key==="lists"?j:[],r=[...a.map(n=>!!e.rules[n.key]),...o.map(n=>e[n.key])],s=r.filter(Boolean).length,i=n=>{const d={rules:{...e.rules,...Object.fromEntries(a.map(l=>[l.key,n]))}};for(const l of o)d[l.key]=n;le(()=>w(d))};return g`
    <section class="group">
      <label class="group-head">
        ${wt(s===r.length,i,`All of ${t.name}`,s>0&&s<r.length)}
        <span class="label">${t.name}</span>
        <span class="count">${s} of ${r.length}</span>
      </label>
      ${a.map(n=>W({key:n.key,name:n.name,sub:A[n.key].changes,checked:!!e.rules[n.key],onChange:d=>Fa(n.key,d),works:A[n.key].works,values:n.rule,todo:A[n.key].todo}))}
      ${o.map(n=>W({key:n.key,name:n.name,sub:n.changes,checked:e[n.key],onChange:d=>le(()=>w({[n.key]:d})),works:!1,todo:n.todo}))}
    </section>
  `},Ia=()=>{const t=p;return g`
    <button
      class="btn bright hold"
      @pointerdown=${e=>{e.currentTarget.setPointerCapture(e.pointerId),q(!0)}}
      @pointerup=${()=>q(!1)}
      @pointercancel=${()=>q(!1)}
      @keydown=${e=>{(e.key===" "||e.key==="Enter")&&q(!0)}}
      @keyup=${()=>q(!1)}
    >
      ${x?"Showing the original":"Hold to see the original"}
    </button>
    <div class="list">
      ${W({key:"flash",name:"Show what changes",sub:de===void 0?"Outlines what a switch changed, for a moment":`The last switch changed ${de} ${de===1?"thing":"things"} on this screen`,checked:t.flash,onChange:e=>w({flash:e})})}
      ${W({key:"showNames",name:"For front-end",sub:"Shows the setting names in each switch's note",checked:t.showNames,onChange:e=>w({showNames:e})})}
    </div>
    ${t.showNames?g`<button
            class="btn"
            @click=${()=>Da("list",La())}
          >
            ${Re==="list"?"Copied":"Copy the front-end list"}
          </button>`:c}
  `};let y=null;const xt=t=>{const e=p,a=re()?"dark":"light";if(!e.showButton&&!t)return g``;if(!e.open&&!t)return g`<div class="d01 ${a}">
      <button class="launcher" @click=${()=>w({open:!0})}>
        <span class="icon-btn small faint">${ce(he.tune)}</span>
        Design 01
      </button>
    </div>`;const o=v.length+j.length,r=v.filter(s=>e.rules[s.key]).length+j.filter(s=>e[s.key]).length;return g`
    <div class="d01 ${a} ${t?"window":""}">
      <div class="popup">
        <div class="head-row">
          <span class="icon-btn faint">${ce(he.tune)}</span>
          <span class="words">
            <span class="name">Design 01</span>
            <span class="subtitle">${r} of ${o} on</span>
          </span>
          ${t?c:g`<button
                    class="icon-btn small plain"
                    title="Open in its own window, so it still works while a popup is open"
                    @click=${Va}
                  >
                    ${ce(he.popOut)}
                  </button>
                  <button
                    class="icon-btn small plain"
                    title="Hide"
                    @click=${()=>w({open:!1})}
                  >
                    ${ce(he.close)}
                  </button>`}
        </div>

        <div class="tabs" role="tablist">
          ${["basics","all"].map(s=>g`<button
                role="tab"
                aria-selected=${e.mode===s}
                @click=${()=>w({mode:s})}
              >
                ${s==="basics"?"Basics":"All"}
              </button>`)}
        </div>

        ${e.mode==="all"?Ia():c}

        <div class="btn-row">
          <button class="btn" @click=${()=>bt(!0)}>All on</button>
          <button class="btn" @click=${()=>bt(!1)}>All off</button>
        </div>

        ${ya.map(s=>Ba(s))}

        <div class="list">
          ${W({key:"showButton",name:"Show the Design 01 button",sub:"Turn it back on in your profile, under Browser settings",checked:e.showButton,onChange:s=>w({showButton:s,open:s?e.open:!1})})}
        </div>

        <p class="foot">Design 01 ${ae}</p>
      </div>
    </div>
  `},yt=`
  :host { all: initial; }
  .d01 {
    --primary: #03a9f4;
    --font: Geist, system-ui, -apple-system, "Segoe UI", sans-serif;
    font-family: var(--font);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }
  .d01.dark {
    color-scheme: dark;
    --card: #222222; --tile: #2b2b2b; --bright: #f1f1f1; --on-bright: #090909;
    --text: #d9d9d9; --title: #d9d9d9; --muted: #969696;
    --line: rgba(255,255,255,.14); --hover: rgba(255,255,255,.08);
    --d01-icon: #2b2b2b; --lift: rgba(0,0,0,.5);
  }
  .d01.light {
    color-scheme: light;
    --card: #fbf9f6; --tile: #f3efea; --bright: #26221e; --on-bright: #fbf9f6;
    --text: #26221e; --title: #55504a; --muted: #6a625a;
    --line: rgba(38,34,30,.12); --hover: rgba(38,34,30,.06);
    --d01-icon: #f3efea; --lift: rgba(38,34,30,.16);
  }
  * { box-sizing: border-box; }
  button { font: inherit; color: inherit; }
  p { margin: 0; }

  /* Popup: 440 wide, padding 20, gap 16, corner 36, card fill, hairline */
  .popup {
    position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
    width: 440px; max-height: calc(100vh - 32px); overflow: auto;
    display: flex; flex-direction: column; gap: 16px;
    padding: 20px; border-radius: 36px;
    background: var(--card); border: .4px solid var(--line);
    box-shadow: 0 12px 40px var(--lift);
    overscroll-behavior: contain;
  }
  .window .popup {
    position: static; width: auto; max-height: none; min-height: 100vh;
    border: 0; border-radius: 0; box-shadow: none;
  }
  @media (max-width: 600px) {
    .d01:not(.window) .popup {
      left: 0; right: 0; bottom: 0; width: auto; max-height: 75vh;
      border-radius: 36px 36px 0 0; padding-bottom: 32px;
    }
  }

  /* Head row 40: icon button 40, title 14/20 600, subtitle 16/20; close 32 */
  .head-row { display: flex; align-items: center; gap: 12px; min-height: 40px; }
  .head-row .words { flex: 1; }
  .words { display: flex; flex-direction: column; min-width: 0; }
  .name {
    font: 600 14px/20px var(--font); color: var(--title);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .subtitle { font: 400 16px/20px var(--font); color: var(--muted); }
  .sub { font: 400 12px/1.4 var(--font); color: var(--muted); }
  .icon-btn {
    flex: none; display: grid; place-items: center; padding: 0; border: 0;
    width: 40px; height: 40px; border-radius: 16px;
    background: var(--d01-icon); color: var(--text);
  }
  .icon-btn.faint { background: color-mix(in srgb, var(--text) 9%, transparent); }
  .icon-btn.small { width: 32px; height: 32px; border-radius: 12px; }
  .icon-btn.plain { background: none; color: var(--muted); cursor: pointer; }
  .icon-btn.plain:hover { background: var(--hover); color: var(--text); }
  .icon-btn svg { width: 24px; height: 24px; fill: currentColor; }
  .icon-btn.small svg { width: 20px; height: 20px; }

  /* Tabs: 40 pill, padding 4, gap 4; tab 12 corner, padding 0 12 */
  .tabs {
    align-self: flex-start; display: flex; gap: 4px; padding: 4px; height: 40px;
    border-radius: 16px; background: var(--tile); border: .4px solid var(--line);
  }
  .tabs button {
    border: 0; background: none; padding: 0 12px; border-radius: 12px;
    font: 600 14px/20px var(--font); color: var(--muted); cursor: pointer;
  }
  .tabs button[aria-selected="true"] { background: var(--card); color: var(--text); }

  /* Button: 44, corner 16, padding 0 16, Geist 600 14/20 */
  .btn {
    height: 44px; padding: 0 16px; border-radius: 16px; cursor: pointer;
    font: 600 14px/20px var(--font); color: var(--text);
    background: var(--tile); border: .4px solid var(--line);
  }
  .btn:hover { background: color-mix(in srgb, var(--tile) 100%, var(--text) 6%); }
  .btn.bright { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .btn.hold { user-select: none; touch-action: none; }
  .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  /* Section label: 18 / 1.2, 400, −0.01em; switch on the left */
  .group { display: flex; flex-direction: column; }
  .group-head {
    display: flex; align-items: center; gap: 12px; padding: 16px 12px 4px; cursor: pointer;
  }
  .label { flex: 1; font: 400 18px/1.2 var(--font); letter-spacing: -0.01em; color: var(--text); }
  .count { font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Row, Setting: min 56, padding 8 12, gap 12, corner 24; switch, then words */
  .list { display: flex; flex-direction: column; }
  .row {
    display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px;
    min-height: 56px; padding: 8px 12px; border-radius: 24px;
  }
  .row:hover { background: var(--hover); }
  .row-main { display: flex; align-items: center; gap: 12px; min-width: 0; cursor: pointer; }

  /* Pill: 24, corner 12, padding 0 12, Geist 600 12/16, tile fill + hairline */
  .pill {
    height: 24px; padding: 0 12px; border-radius: 12px; cursor: pointer; white-space: nowrap;
    font: 600 12px/16px var(--font); color: var(--muted);
    background: var(--tile); border: .4px solid var(--line);
  }
  .pill.code { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .note {
    grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px;
    padding: 8px 0 4px 52px; font: 400 12px/1.4 var(--font); color: var(--muted);
  }
  .note .how { color: var(--text); }
  .was {
    display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 4px 0;
  }
  .was dt { color: var(--muted); }
  .was dd { margin: 0; color: var(--text); }
  .was .arrow { color: var(--muted); }
  .code-head { margin-top: 4px; font-weight: 600; color: var(--text); }
  .code { margin: 0; padding: 0; list-style: none; }
  .code a { color: var(--primary); text-decoration: none; }
  .code a:hover { text-decoration: underline; }
  .names { margin: 4px 0 0; padding: 0; list-style: none; }
  .names code { font: 11px/1.5 ui-monospace, Menlo, monospace; color: var(--text); }

  /* Switch 40 × 24, corner 12, hairline; knob 20, D-shaped, 2 from the side */
  .switch {
    appearance: none; flex: none; margin: 0; padding: 0; width: 40px; height: 24px;
    border-radius: 12px; background: var(--line); border: .4px solid var(--line);
    position: relative; cursor: pointer; transition: background .18s ease;
  }
  .switch::after {
    content: ""; position: absolute; top: 50%; left: 2px; width: 20px; height: 20px;
    border-radius: 10px 3px 3px 10px; background: var(--text); transform: translateY(-50%);
    transition: left .18s ease, border-radius .18s ease, background .18s ease;
  }
  .switch:checked { background: var(--primary); }
  .switch:checked::after { left: calc(100% - 22px); border-radius: 3px 10px 10px 3px; background: #fff; }
  .switch:indeterminate { background: color-mix(in srgb, var(--primary) 45%, var(--line)); }
  .switch:focus-visible, .btn:focus-visible, .pill:focus-visible, .tabs button:focus-visible,
  .icon-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }

  .foot { padding: 4px 12px 0; font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Closed: one button bottom right */
  /* bottom centre, so it never covers a page's own corner button (Add event, Create) */
  .launcher {
    position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 2147483647;
    display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 16px 0 4px;
    border-radius: 16px; cursor: pointer; font: 600 14px/20px var(--font); color: var(--text);
    background: var(--card); border: .4px solid var(--line); box-shadow: 0 8px 28px var(--lift);
  }
`;let ue;function k(){const t=!!y&&!y.closed;ue&&V(t?c:xt(!1),ue),t&&y&&V(xt(!0),y.document.body)}function Va(){if(y=window.open("","design-01","width=460,height=820"),!y)return;const t=y.document;t.title="Design 01";const e=t.createElement("style");e.textContent=`${yt.replace(":host { all: initial; }","body { margin: 0; }")}`,t.head.replaceChildren(e),Ce(t),t.body.replaceChildren();const a=setInterval(()=>{(!y||y.closed)&&(clearInterval(a),y=null,k())},500);k()}const kt=/-row$|^ha-list-item|^ha-row-item|^ha-md-list-item|^ha-settings-row$/,_t=/^ha-automation-row$/,$t=(t,e,a)=>{t.hasAttribute(e)!==a&&t.toggleAttribute(e,a)},ja="calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px))",Ga=t=>{const e=[...t.children],a=e[e.length-1],r=e.some(s=>kt.test(s.localName)&&!_t.test(s.localName))&&!x&&!!p.rules.rows;for(const s of e){const i=kt.test(s.localName)&&!_t.test(s.localName);if($t(s,"d01-row",i),$t(s,"d01-last-row",i&&s===a),s.classList.contains("card-content")){const n=r?ja:"";s.style.paddingInline!==n&&(s.style.paddingInline=n)}}},At=t=>{if(t.localName!=="ha-profile-section-browser"||!t.shadowRoot)return;const e=t.shadowRoot.querySelector("ha-card");if(!e)return;let a=e.querySelector("#design-01-button");if(!a){if(!customElements.get("ha-list-item-switch"))return;a=document.createElement("ha-list-item-switch"),a.id="design-01-button";const o=document.createElement("span");o.slot="headline",o.textContent="Design 01 button";const r=document.createElement("span");r.slot="supporting-text",r.textContent="Shows the Design 01 button at the bottom of the page.",a.append(o,r),a.addEventListener("change",s=>{const i=!!s.target.checked;i!==p.showButton&&w({showButton:i,open:i?p.open:!1})}),e.append(a)}a.checked!==p.showButton&&(a.checked=p.showButton)};customElements.whenDefined("ha-profile-section-browser").then(()=>{var a;const t=(a=customElements.get("ha-profile-section-browser"))==null?void 0:a.prototype;if(!t||t.__d01)return;t.__d01=!0;const e=t.updated;t.updated=function(o){e==null||e.call(this,o),At(this)}});let St;const Ct=()=>{ie(),Pe();const t=re();t!==St&&(St=t,se(),k())},Et=()=>{G=document.createElement("design-01");const t=G.attachShadow({mode:"open"}),e=document.createElement("style");e.textContent=yt,ue=document.createElement("div"),t.append(e,ue),document.body.append(G),Ce(),se(),ie(),k(),setInterval(Ct,1500),window.addEventListener("location-changed",()=>setTimeout(Ct,300))},qa=()=>{const t=new Set(performance.getEntriesByType("resource").map(e=>e.name).filter(e=>/\/design-01\.js(\?|$)/.test(e)));for(const e of t)fetch(e,{cache:"reload"}).catch(()=>{})};window.__design01||(window.__design01=ae,setTimeout(qa,1e4),console.info(`%c Design 01 ${ae} `,"background:#03a9f4;color:#fff;border-radius:4px"),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Et):Et())})();
