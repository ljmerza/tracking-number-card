function e(e,t,i,r){var s,a=arguments.length,o=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(s=e[n])&&(o=(a<3?s(o):a>3?s(t,i,o):s(t,i))||o);return a>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),s=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const o=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new a(i,e,r)},n=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:l,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,_=g?g.emptyScript:"",f=m.reactiveElementPolyfillSupport,v=(e,t)=>e,y={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},b=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=l(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);s?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),s=t.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:y;this._$Em=r;const a=s.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,i){if(void 0!==e){const r=this.constructor,s=this[e];if(i??=r.getPropertyOptions(e),!((i.hasChanged??b)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==s||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.1");const k=globalThis,w=k.trustedTypes,A=w?w.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,D=`<${C}>`,O=document,P=()=>O.createComment(""),T=e=>null===e||"object"!=typeof e&&"function"!=typeof e,N=Array.isArray,U="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,M=/-->/g,R=/>/g,F=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,L=/"/g,j=/^(?:script|style|textarea|title)$/i,I=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),q=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),V=new WeakMap,W=O.createTreeWalker(O,129);function Y(e,t){if(!N(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const Z=(e,t)=>{const i=e.length-1,r=[];let s,a=2===t?"<svg>":3===t?"<math>":"",o=z;for(let t=0;t<i;t++){const i=e[t];let n,c,d=-1,l=0;for(;l<i.length&&(o.lastIndex=l,c=o.exec(i),null!==c);)l=o.lastIndex,o===z?"!--"===c[1]?o=M:void 0!==c[1]?o=R:void 0!==c[2]?(j.test(c[2])&&(s=RegExp("</"+c[2],"g")),o=F):void 0!==c[3]&&(o=F):o===F?">"===c[0]?(o=s??z,d=-1):void 0===c[1]?d=-2:(d=o.lastIndex-c[2].length,n=c[1],o=void 0===c[3]?F:'"'===c[3]?L:H):o===L||o===H?o=F:o===M||o===R?o=z:(o=F,s=void 0);const h=o===F&&e[t+1].startsWith("/>")?" ":"";a+=o===z?i+D:d>=0?(r.push(n),i.slice(0,d)+S+i.slice(d)+E+h):i+E+(-2===d?t:h)}return[Y(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class K{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0;const o=e.length-1,n=this.parts,[c,d]=Z(e,t);if(this.el=K.createElement(c,i),W.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=W.nextNode())&&n.length<o;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(S)){const t=d[a++],i=r.getAttribute(e).split(E),o=/([.?@])?(.*)/.exec(t);n.push({type:1,index:s,name:o[2],strings:i,ctor:"."===o[1]?ee:"?"===o[1]?te:"@"===o[1]?ie:X}),r.removeAttribute(e)}else e.startsWith(E)&&(n.push({type:6,index:s}),r.removeAttribute(e));if(j.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=w?w.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],P()),W.nextNode(),n.push({type:2,index:++s});r.append(e[t],P())}}}else if(8===r.nodeType)if(r.data===C)n.push({type:2,index:s});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)n.push({type:7,index:s}),e+=E.length-1}s++}}static createElement(e,t){const i=O.createElement("template");return i.innerHTML=e,i}}function G(e,t,i=e,r){if(t===q)return t;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const a=T(t)?void 0:t._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),void 0===a?s=void 0:(s=new a(e),s._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(t=G(e,s._$AS(e,t.values),s,r)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??O).importNode(t,!0);W.currentNode=r;let s=W.nextNode(),a=0,o=0,n=i[0];for(;void 0!==n;){if(a===n.index){let t;2===n.type?t=new Q(s,s.nextSibling,this,e):1===n.type?t=new n.ctor(s,n.name,n.strings,this,e):6===n.type&&(t=new re(s,this,e)),this._$AV.push(t),n=i[++o]}a!==n?.index&&(s=W.nextNode(),a++)}return W.currentNode=O,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),T(e)?e===B||null==e||""===e?(this._$AH!==B&&this._$AR(),this._$AH=B):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>N(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==B&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(O.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new K(e)),t}k(e){N(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new Q(this.O(P()),this.O(P()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=e.nextSibling;e.remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=B,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(e,t=this,i,r){const s=this.strings;let a=!1;if(void 0===s)e=G(this,e,t,0),a=!T(e)||e!==this._$AH&&e!==q,a&&(this._$AH=e);else{const r=e;let o,n;for(e=s[0],o=0;o<s.length-1;o++)n=G(this,r[i+o],t,o),n===q&&(n=this._$AH[o]),a||=!T(n)||n!==this._$AH[o],n===B?e=B:e!==B&&(e+=(n??"")+s[o+1]),this._$AH[o]=n}a&&!r&&this.j(e)}j(e){e===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ee extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===B?void 0:e}}class te extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==B)}}class ie extends X{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??B)===q)return;const i=this._$AH,r=e===B&&i!==B||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==B&&(i===B||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}}const se=k.litHtmlPolyfillSupport;se?.(K,Q),(k.litHtmlVersions??=[]).push("3.3.1");const ae=globalThis;class oe extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let s=r._$litPart$;if(void 0===s){const e=i?.renderBefore??null;r._$litPart$=s=new Q(t.insertBefore(P(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}oe._$litElement$=!0,oe.finalized=!0,ae.litElementHydrateSupport?.({LitElement:oe});const ne=ae.litElementPolyfillSupport;ne?.({LitElement:oe}),(ae.litElementVersions??=[]).push("4.2.1");const ce={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:b},de=(e=ce,t,i)=>{const{kind:r,metadata:s}=i;let a=globalThis.litPropertyMetadata.get(s);if(void 0===a&&globalThis.litPropertyMetadata.set(s,a=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,s,e)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];t.call(this,i),this.requestUpdate(r,s,e)}}throw Error("Unsupported decorator location: "+r)};function le(e){return(t,i)=>"object"==typeof i?de(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function he(e){return le({...e,state:!0,attribute:!1})}const pe=o`
  :host {
    display: block;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid var(--divider-color);
  }

  .card-header-content {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  }

  .card-header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .add-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    padding: 4px;
    cursor: pointer;
    color: var(--secondary-text-color);
    border-radius: 4px;
  }

  .add-button:hover {
    color: var(--primary-color);
    background: var(--divider-color);
  }

  .add-button ha-icon {
    --mdc-icon-size: 20px;
  }

  .card-header ha-icon {
    color: var(--primary-color);
    --mdc-icon-size: 24px;
  }

  .card-title {
    font-size: 20px;
    font-weight: 500;
    color: var(--primary-text-color);
    margin: 0;
  }

  .card-count {
    background: var(--primary-color);
    color: var(--text-primary-color);
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
  }

  .card-content {
    flex: 1;
    overflow-y: auto;
    padding: 8px;
  }

  .package-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .package-item {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 12px 16px;
    transition: all 0.2s ease-in-out;
  }

  .package-item:hover {
    background: var(--secondary-background-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }

  .package-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .package-header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .manual-badge {
    background: var(--accent-color);
    color: var(--text-primary-color);
    border-radius: 999px;
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .remove-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    padding: 4px;
    cursor: pointer;
    color: var(--secondary-text-color);
    border-radius: 4px;
  }

  .remove-button[disabled] {
    opacity: 0.4;
    pointer-events: none;
  }

  .remove-button:hover {
    color: var(--error-color);
    background: var(--divider-color);
  }

  .remove-button ha-icon {
    --mdc-icon-size: 18px;
  }

  .package-tracking {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .tracking-link {
    font-size: 16px;
    font-weight: 600;
    color: var(--primary-color);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: color 0.2s;
  }

  .tracking-link:hover {
    color: var(--accent-color);
    text-decoration: underline;
  }

  .tracking-link ha-icon {
    --mdc-icon-size: 18px;
  }

  .copy-button {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: var(--secondary-text-color);
    display: flex;
    align-items: center;
    border-radius: 4px;
    transition: all 0.2s;
  }

  .copy-button:hover {
    background: var(--divider-color);
    color: var(--primary-text-color);
  }

  .copy-button ha-icon {
    --mdc-icon-size: 18px;
  }

  /* One grid for all rows so values line up under the widest label. */
  .package-details {
    display: grid;
    grid-template-columns: auto auto 1fr;
    align-items: center;
    column-gap: 8px;
    row-gap: 4px;
  }

  .package-detail {
    display: contents;
    font-size: 14px;
    color: var(--secondary-text-color);
  }

  .package-detail > .status-chip {
    grid-column: 1 / -1;
    justify-self: start;
  }

  .package-detail ha-icon {
    --mdc-icon-size: 16px;
    color: var(--primary-color);
  }

  .package-detail-label {
    font-weight: 500;
    white-space: nowrap;
    /* Fits "Est. delivery:" so values line up across cards too */
    min-width: 7em;
  }

  .package-detail-value {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .order-link {
    color: var(--primary-color);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .order-link:hover {
    color: var(--accent-color);
    text-decoration: underline;
  }

  .order-link ha-icon {
    --mdc-icon-size: 14px;
  }

  .delivery-source {
    margin-left: 6px;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 11px;
    color: var(--secondary-text-color);
    background: var(--divider-color);
    white-space: nowrap;
  }

  .status-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }

  .status-chip ha-icon {
    --mdc-icon-size: 16px;
    color: inherit;
  }

  .status-chip.status-delivered {
    color: var(--success-color, #2e7d32);
    background: color-mix(in srgb, var(--success-color, #2e7d32) 15%, transparent);
  }

  .status-chip.status-out-for-delivery {
    color: #0d9488;
    background: color-mix(in srgb, #0d9488 15%, transparent);
  }

  .status-chip.status-transit {
    color: var(--info-color, #0288d1);
    background: color-mix(in srgb, var(--info-color, #0288d1) 15%, transparent);
  }

  .status-chip.status-pending {
    color: var(--warning-color, #f9a825);
    background: color-mix(in srgb, var(--warning-color, #f9a825) 15%, transparent);
  }

  .status-chip.status-exception {
    color: var(--error-color, #c62828);
    background: color-mix(in srgb, var(--error-color, #c62828) 15%, transparent);
  }

  .status-chip.status-unknown,
  .status-chip.status-default {
    color: var(--secondary-text-color);
    background: var(--divider-color);
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color);
    font-size: 12px;
    color: var(--secondary-text-color);
    gap: 6px;
  }

  .card-footer ha-icon {
    --mdc-icon-size: 14px;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 16px;
    text-align: center;
    color: var(--secondary-text-color);
  }

  .empty-state ha-icon {
    --mdc-icon-size: 64px;
    color: var(--disabled-text-color);
    margin-bottom: 16px;
  }

  .empty-state-title {
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--primary-text-color);
  }

  .empty-state-description {
    font-size: 14px;
    max-width: 300px;
  }

  .dialog-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .dialog-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    width: 100%;
  }

  .dialog-fields {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .dialog-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .dialog-field label {
    font-weight: 600;
    color: var(--primary-text-color);
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .dialog-field .required-marker {
    color: var(--error-color);
    font-size: 14px;
  }

  .dialog-input {
    box-sizing: border-box;
    width: 100%;
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font-size: 14px;
    transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  }

  .dialog-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 1px var(--primary-color);
  }

  .field-helper {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  .dialog-error {
    color: var(--error-color);
    font-size: 14px;
  }

  .dialog-helper {
    color: var(--secondary-text-color);
    font-size: 13px;
  }

  .summary-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 16px;
    background: var(--secondary-background-color);
    border-bottom: 1px solid var(--divider-color);
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    background: var(--card-background-color);
    border-radius: 6px;
    font-size: 13px;
  }

  .stat-item ha-icon {
    --mdc-icon-size: 16px;
    color: var(--primary-color);
  }

  .stat-label {
    color: var(--secondary-text-color);
  }

  .stat-value {
    font-weight: 600;
    color: var(--primary-text-color);
  }

  /* Scrollbar styling */
  .card-content::-webkit-scrollbar {
    width: 6px;
  }

  .card-content::-webkit-scrollbar-track {
    background: transparent;
  }

  .card-content::-webkit-scrollbar-thumb {
    background: var(--divider-color);
    border-radius: 3px;
  }

  .card-content::-webkit-scrollbar-thumb:hover {
    background: var(--secondary-text-color);
  }

  /* Responsive design */
  @media (max-width: 600px) {
    .card-header {
      padding: 12px;
    }

    .card-title {
      font-size: 18px;
    }

    .package-item {
      padding: 10px 12px;
    }

    .tracking-link {
      font-size: 14px;
    }
  }
`,ue="_tracking_numbers";function me(e){const t=t=>e[t].attributes.friendly_name||t;return Object.keys(e).filter(e=>e.startsWith("sensor.")&&e.endsWith(ue)).sort((e,i)=>t(e).localeCompare(t(i)))}function ge(e){const t=new Date(e),i=new Date,r=i.getTime()-t.getTime(),s=Math.floor(r/1e3),a=Math.floor(s/60),o=Math.floor(a/60),n=Math.floor(o/24);return s<60?"just now":a<60?`${a} minute${1!==a?"s":""} ago`:o<24?`${o} hour${1!==o?"s":""} ago`:n<7?`${n} day${1!==n?"s":""} ago`:t.toLocaleDateString(void 0,{month:"short",day:"numeric",year:t.getFullYear()!==i.getFullYear()?"numeric":void 0})}function _e(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());return t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e)}function fe(e){const t=_e(e);if(!Number.isFinite(t.getTime()))return e;const i=new Date;return t.toLocaleDateString(void 0,{month:"short",day:"numeric",year:t.getFullYear()!==i.getFullYear()?"numeric":void 0})}function ve(e){const t=e=>{if(function(e){return!!e.delivered_date||"delivered"===(e.delivery_status??"").toLowerCase()}(e))return[2,0];const t=function(e){if(!e.estimated_delivery)return;const t=_e(e.estimated_delivery);return Number.isFinite(t.getTime())?new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime():void 0}(e);return void 0===t?[1,0]:[0,t]};return[...e].sort((e,i)=>{const[r,s]=t(e),[a,o]=t(i);return r!==a?r-a:s-o})}function ye(e,t="first_seen",i="desc"){if("estimated_delivery"===t)return ve(ye(e,"first_seen",i));const r=(...e)=>{for(const t of e){if(!t)continue;const e=new Date(t).getTime();if(Number.isFinite(e))return e}return 0},s=e=>(e??"").toLowerCase(),a=[...e].sort((e,a)=>{let o,n;switch(t){case"first_seen":default:o=r(e.first_seen,e.last_updated),n=r(a.first_seen,a.last_updated);break;case"last_updated":o=r(e.last_updated,e.first_seen),n=r(a.last_updated,a.first_seen);break;case"carrier":o=s(e.carrier),n=s(a.carrier);break;case"tracking_number":o=s(e.tracking_number),n=s(a.tracking_number)}return o<n?"asc"===i?-1:1:o>n?"asc"===i?1:-1:0});return a}function be(e){const t=e.toLowerCase(),i={ups:"mdi:package-variant",usps:"mdi:email",fedex:"mdi:truck-fast",dhl:"mdi:airplane",amazon:"mdi:amazon","ui.com":"mdi:package-variant-closed"};for(const[e,r]of Object.entries(i))if(t.includes(e))return r;return"mdi:package"}const $e={entity:"Entity",title:"Title (Optional)",show_summary:"Show Summary",show_carrier:"Show Carrier",show_order:"Show Order",show_status:"Show Status",show_estimated_delivery:"Show Estimated Delivery",show_origin:"Show Origin",show_delivery_source:"Show Delivery Source",show_delivered:"Show Delivered Date",show_dates:"Show Last Updated",show_email_date:"Show Email Date",sort_by:"Sort By",sort_direction:"Sort Direction",max_items:"Maximum Items"},xe={entity:"Select a sensor entity that contains tracking number data",title:"Custom title for the card. Leave empty to use entity friendly name",show_summary:"Display summary statistics by carrier",show_carrier:"Display carrier information for each package",show_order:"Display the retailer order number and link when available",show_status:"Display the delivery status chip",show_estimated_delivery:"Display the estimated delivery date",show_origin:"Display retailer or sender information when available",show_delivery_source:"Tag estimated delivery dates as coming from an email or the carrier",show_delivered:"Display the date a package was delivered",show_dates:"Display when the live carrier status was last updated",show_email_date:"Display the date of the first email about the package",sort_by:"Choose how to sort the packages",sort_direction:"Sort in ascending or descending order",max_items:"Limit the number of packages displayed. Leave empty to show all"},ke=["show_summary","show_carrier","show_order","show_status","show_estimated_delivery","show_origin","show_delivery_source","show_delivered","show_dates","show_email_date"];class we extends oe{constructor(){super(...arguments),this._computeLabel=e=>$e[e.name]??e.name,this._computeHelper=e=>xe[e.name]??""}static{this.styles=o`
    .no-entities {
      padding: 8px 12px;
      margin-bottom: 16px;
      background: var(--warning-color, #ffa726);
      color: var(--text-primary-color);
      border-radius: 4px;
      font-size: 13px;
    }
  `}setConfig(e){this._config={...e}}render(){if(!this.hass||!this._config)return B;const e=me(this.hass.states),t=this._config.entity&&!e.includes(this._config.entity)?[...e,this._config.entity]:e;return I`
      ${0===e.length?I`<div class="no-entities">
              No sensor entities ending with "${ue}" found. Please ensure you have a
              tracking number integration configured.
            </div>`:B}
      <ha-form
        .hass=${this.hass}
        .data=${this._formData(this._config)}
        .schema=${function(e){return[{name:"entity_section",type:"expandable",title:"Entity",flatten:!0,expanded:!0,schema:[{name:"entity",selector:{entity:{include_entities:e}}},{name:"title",selector:{text:{placeholder:"Tracking Numbers"}}}]},{name:"display_section",type:"expandable",title:"Display Options",flatten:!0,expanded:!0,schema:ke.map(e=>({name:e,default:!0,selector:{boolean:{}}}))},{name:"sorting_section",type:"expandable",title:"Sorting",flatten:!0,expanded:!0,schema:[{name:"sort_by",selector:{select:{mode:"dropdown",options:[{value:"first_seen",label:"First Seen"},{value:"carrier",label:"Carrier"},{value:"tracking_number",label:"Tracking Number"},{value:"estimated_delivery",label:"Estimated Delivery"}]}}},{name:"sort_direction",selector:{select:{mode:"dropdown",options:[{value:"desc",label:"Newest First"},{value:"asc",label:"Oldest First"}]}}}]},{name:"advanced_section",type:"expandable",title:"Advanced",flatten:!0,expanded:!0,schema:[{name:"max_items",selector:{number:{min:1,step:1,mode:"box"}}}]}]}(t)}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._formChanged}
      ></ha-form>
    `}_formData(e){const t=e.sort_by;return{...e,sort_by:t&&"last_updated"!==t?t:"first_seen",sort_direction:e.sort_direction||"desc"}}_formChanged(e){if(e.stopPropagation(),!this._config||!this.hass)return;const t=e.detail.value,i=this._formData(this._config),r={...this._config};let s=!1;for(const e of Object.keys(t)){let a=t[e];if(a!==i[e]){switch(e){case"entity":if(!a)continue;break;case"sort_by":"last_updated"===a&&(a="first_seen");break;case"max_items":a=void 0===a||""===a?void 0:parseInt(String(a),10);break;case"title":""===a&&(a=void 0)}if(a!==this._config[e]){if(void 0===a||"entity"!==e&&""===a){if(!(e in r))continue;delete r[e]}else r[e]=a;s=!0}}}s&&(this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0})))}}e([le({attribute:!1})],we.prototype,"hass",void 0),e([he()],we.prototype,"_config",void 0),customElements.get("tracking-number-card-editor")||customElements.define("tracking-number-card-editor",we);console.info("%c TRACKING-NUMBER-CARD %c v4.5.0 ","color: white; background: #039be5; font-weight: bold; padding: 2px 4px; border-radius: 3px 0 0 3px;","color: #039be5; background: white; font-weight: bold; padding: 2px 4px; border-radius: 0 3px 3px 0;");class Ae extends oe{constructor(){super(...arguments),this.showAddDialog=!1,this.isSubmitting=!1,this.addForm={tracking_number:"",link:"",carrier:"",origin:"",status:""},this.removingTracking={}}static{this.styles=pe}setConfig(e){if(!e.entity)throw new Error("You need to define an entity");const t={...e},i=t.sort_by;i&&"last_updated"!==i||(t.sort_by="first_seen"),this._config={show_summary:!0,show_carrier:!0,show_origin:!0,show_delivery_source:!0,show_order:!0,show_status:!0,show_estimated_delivery:!0,show_delivered:!0,show_dates:!0,show_email_date:!0,sort_by:"first_seen",sort_direction:"desc",...t}}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6}}static getConfigElement(){return document.createElement("tracking-number-card-editor")}static getStubConfig(e){const t=e?.states??{};return{type:"custom:tracking-number-card",entity:me(t)[0]??(t["sensor.tracking_numbers"]?"sensor.tracking_numbers":""),show_summary:!0,show_carrier:!0,show_origin:!0,show_delivery_source:!0,show_order:!0,show_status:!0,show_estimated_delivery:!0,show_delivered:!0,show_dates:!0,show_email_date:!0,sort_by:"first_seen",sort_direction:"desc"}}render(){if(!this._config||!this.hass)return I``;const e=this.hass.states[this._config.entity];if(!e)return this._renderError("Entity not found");const t=e.attributes,i=t.packages||[],r=this._config.sort_by,s=ye(i,"last_updated"===r?"first_seen":r??"first_seen",this._config.sort_direction??"desc"),a=this._config.max_items?s.slice(0,this._config.max_items):s;return I`
      <ha-card>
        ${this._renderHeader(t)}
        ${this._config.show_summary?this._renderSummary(t):""}
        <div class="card-content">
          ${a.length>0?this._renderPackageList(a):this._renderEmptyState()}
        </div>
        ${this._renderFooter(t)}
        ${this._renderAddDialog()}
      </ha-card>
    `}_renderHeader(e){const t=this._config?.title||e.friendly_name||"Tracking Numbers",i=e.count||0,r=e.icon||"mdi:package-variant-closed";return I`
      <div class="card-header">
        <div class="card-header-content">
          <ha-icon .icon=${r}></ha-icon>
          <h2 class="card-title">${t}</h2>
        </div>
          <div class="card-header-actions">
            <div class="card-count">${i}</div>
            <button
              class="add-button"
              title="Add tracking number"
              @click=${this._openAddDialog}
            >
              <ha-icon icon="mdi:plus"></ha-icon>
            </button>
          </div>
      </div>
    `}_renderSummary(e){if(!e.summary)return I``;const t=Object.entries(e.summary.by_carrier||{});return 0===t.length?I``:I`
      <div class="summary-stats">
        ${t.map(([e,t])=>I`
            <div class="stat-item">
              <ha-icon .icon=${be(e)}></ha-icon>
              <span class="stat-label">${e}:</span>
              <span class="stat-value">${t}</span>
            </div>
          `)}
      </div>
    `}_renderPackageList(e){return I`
      <div class="package-list">
        ${e.map(e=>this._renderPackageItem(e))}
      </div>
    `}_renderPackageItem(e){const t="manual"===e.source||"manual_entry"===e.retailer_code,i=this.removingTracking[e.tracking_number],r=this._isOrderOnly(e);return I`
      <div class="package-item">
        <div class="package-header">
          <div class="package-tracking">
            <a
              href=${e.link}
              target="_blank"
              rel="noopener noreferrer"
              class="tracking-link"
              title=${r?"Open order":"Open tracking link"}
            >
              ${e.tracking_number}
              <ha-icon icon="mdi:open-in-new"></ha-icon>
            </a>
            <button
              class="copy-button"
              @click=${()=>this._handleCopy(e.tracking_number)}
              title=${r?"Copy order number":"Copy tracking number"}
            >
              <ha-icon icon="mdi:content-copy"></ha-icon>
            </button>
          </div>
          <div class="package-header-actions">
            ${t?I`<span class="manual-badge">Manual</span>`:""}
            <button
              class="remove-button"
              title="Remove tracking number"
              @click=${()=>this._handleRemove(e)}
              ?disabled=${i}
            >
              <ha-icon icon="mdi:trash-can-outline"></ha-icon>
            </button>
          </div>
        </div>
        ${this._renderPackageDetails(e)}
      </div>
    `}_isOrderOnly(e){return!!e.order_number&&e.order_number===e.tracking_number}_renderPackageDetails(e){const t=[];this._isOrderOnly(e)&&!1!==this._config?.show_carrier?t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:package"></ha-icon>
          <span class="package-detail-label">Tracking:</span>
          <span class="package-detail-value">none</span>
        </div>
      `):!this._isOrderOnly(e)&&this._config?.show_carrier&&t.push(I`
        <div class="package-detail">
          <ha-icon .icon=${be(e.carrier)}></ha-icon>
          <span class="package-detail-label">Carrier:</span>
          <span class="package-detail-value">${e.carrier}</span>
        </div>
      `),!1!==this._config?.show_order&&e.order_number&&e.order_number!==e.tracking_number&&t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:receipt-text-outline"></ha-icon>
          <span class="package-detail-label">Order:</span>
          <span class="package-detail-value">
            ${e.order_link?I`<a
                  href=${e.order_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="order-link"
                  title="Open order"
                  >${e.order_number}<ha-icon icon="mdi:open-in-new"></ha-icon
                ></a>`:e.order_number}
          </span>
        </div>
      `);const i=!e.delivery_status&&!!e.delivered_date;if(!1!==this._config?.show_status&&(e.status||i)){const{className:r,icon:s}=function(e){switch((e??"").toLowerCase()){case"delivered":return{className:"status-delivered",icon:"mdi:check-circle"};case"out_for_delivery":return{className:"status-out-for-delivery",icon:"mdi:truck-delivery"};case"transit":case"pickup":return{className:"status-transit",icon:"mdi:truck-fast"};case"pending":case"inforeceived":return{className:"status-pending",icon:"mdi:clock-outline"};case"exception":case"undelivered":return{className:"status-exception",icon:"mdi:alert-circle"};case"notfound":case"expired":return{className:"status-unknown",icon:"mdi:help-circle"};default:return{className:"status-default",icon:"mdi:information-outline"}}}(i?"delivered":e.delivery_status);t.push(I`
        <div class="package-detail">
          <span class="status-chip ${r}">
            <ha-icon icon=${s}></ha-icon>
            <span>${i?"Delivered":e.status}</span>
          </span>
        </div>
      `)}if(!1!==this._config?.show_estimated_delivery&&e.estimated_delivery){const i=(e.estimated_delivery_source??"").toLowerCase(),r=!1!==this._config?.show_delivery_source&&("email"===i||"carrier"===i);t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span class="package-detail-label">Est. delivery:</span>
          <span class="package-detail-value">
            ${fe(e.estimated_delivery)}
            ${r?I`<span class="delivery-source">from ${i}</span>`:""}
          </span>
        </div>
      `)}!1!==this._config?.show_delivered&&e.delivered_date&&t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:calendar-check"></ha-icon>
          <span class="package-detail-label">Delivered:</span>
          <span class="package-detail-value">${fe(e.delivered_date)}</span>
        </div>
      `),!1!==this._config?.show_dates&&e.status_updated&&t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:update"></ha-icon>
          <span class="package-detail-label">Updated:</span>
          <span class="package-detail-value">${ge(e.status_updated)}</span>
        </div>
      `);const r="manual"===e.source||"manual_entry"===e.retailer_code;return!1!==this._config?.show_email_date&&e.first_seen&&!r&&t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:email-outline"></ha-icon>
          <span class="package-detail-label">Email:</span>
          <span class="package-detail-value">${function(e){const t=/(Z|[+-]\d{2}:?\d{2})$/i.test(e.trim()),i=new Date(t?e:`${e.trim()}Z`);if(!Number.isFinite(i.getTime()))return e;const r=new Date;return i.toLocaleDateString(void 0,{month:"short",day:"numeric",year:i.getFullYear()!==r.getFullYear()?"numeric":void 0})}(e.first_seen)}</span>
        </div>
      `),!1!==this._config?.show_origin&&e.origin&&"Unknown"!==e.origin&&t.push(I`
        <div class="package-detail">
          <ha-icon icon="mdi:store"></ha-icon>
          <span class="package-detail-label">Origin:</span>
          <span class="package-detail-value">${e.origin}</span>
        </div>
      `),0===t.length?I``:I`
      <div class="package-details">
        ${t}
      </div>
    `}_renderEmptyState(){return I`
      <div class="empty-state">
        <ha-icon icon="mdi:package-variant"></ha-icon>
        <div class="empty-state-title">No packages to track</div>
        <div class="empty-state-description">
          When you have packages to track, they will appear here.
        </div>
      </div>
    `}_renderFooter(e){return e.last_update?I`
      <div class="card-footer">
        <ha-icon icon="mdi:update"></ha-icon>
        <span>Last synced: ${ge(e.last_update)}</span>
      </div>
    `:I``}_renderError(e){return I`
      <ha-card>
        <div class="card-header">
          <div class="card-header-content">
            <ha-icon icon="mdi:alert-circle"></ha-icon>
            <h2 class="card-title">Error</h2>
          </div>
        </div>
        <div class="card-content">
          <div class="empty-state">
            <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
            <div class="empty-state-title">${e}</div>
          </div>
        </div>
      </ha-card>
    `}async _handleCopy(e){await async function(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0;{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.left="-999999px",t.style.top="-999999px",document.body.appendChild(t),t.focus(),t.select();const i=document.execCommand("copy");return t.remove(),i}}catch(e){return console.error("Failed to copy text:",e),!1}}(e)&&this._notify(`Copied ${e} to clipboard`)}_renderAddDialog(){if(!this.showAddDialog)return I``;return I`
      <ha-dialog
        open
        header-title="Add tracking number"
        @closed=${this._handleDialogClosed}
      >
        <div class="dialog-content">
          <div class="dialog-fields">
            <div class="dialog-field">
              <label for="manual-tracking-number">
                Tracking number <span class="required-marker">*</span>
              </label>
              <input
                id="manual-tracking-number"
                name="tracking_number"
                class="dialog-input"
                .value=${this.addForm.tracking_number}
                placeholder="e.g. 1Z9999999999999999"
                required
                autofocus
                @input=${e=>this._handleFormInput(e,"tracking_number")}
              />
              <div class="field-helper">Required</div>
            </div>
            ${[{key:"link",label:"Tracking link",placeholder:"https://example.com/track"},{key:"carrier",label:"Carrier",placeholder:"UPS, USPS, FedEx…"},{key:"origin",label:"Origin",placeholder:"Retailer or sender"},{key:"status",label:"Status",placeholder:"Out for delivery"}].map(({key:e,label:t,placeholder:i})=>I`
                <div class="dialog-field">
                  <label for="manual-${e}">${t}</label>
                  <input
                    id="manual-${e}"
                    name=${e}
                    class="dialog-input"
                    .value=${this.addForm[e]}
                    placeholder=${i??""}
                    @input=${t=>this._handleFormInput(t,e)}
                  />
                  <div class="field-helper">Optional</div>
                </div>
              `)}
          </div>
          <div class="dialog-helper">
            * Required. Leave link empty to auto-generate one from the carrier.
          </div>
          ${this.addFormError?I`<div class="dialog-error">${this.addFormError}</div>`:""}
        </div>
        <div class="dialog-actions" slot="footer">
          <ha-button
            appearance="plain"
            @click=${this._closeAddDialog}
            ?disabled=${this.isSubmitting}
          >
            Cancel
          </ha-button>
          <ha-button
            @click=${this._submitManualEntry}
            ?disabled=${this.isSubmitting||!this.addForm.tracking_number.trim()}
          >
            ${this.isSubmitting?"Saving…":"Add"}
          </ha-button>
        </div>
      </ha-dialog>
    `}_handleFormInput(e,t){const i=e.target.value??"";this.addForm={...this.addForm,[t]:i}}_openAddDialog(){this.addForm={tracking_number:"",link:"",carrier:"",origin:"",status:""},this.addFormError=void 0,this.showAddDialog=!0,this.updateComplete.then(()=>{const e=this.renderRoot.querySelector("#manual-tracking-number");e?.focus?.()})}_closeAddDialog(){this.isSubmitting||(this.showAddDialog=!1)}_handleDialogClosed(){this.showAddDialog=!1}async _submitManualEntry(){if(!this.hass||!this._config)return;const e=this.addForm.tracking_number.trim(),t=this.renderRoot.querySelector("#manual-tracking-number");if(!e)return this.addFormError="Tracking number is required.",t?.setCustomValidity?.("Tracking number is required"),void t?.reportValidity?.();t?.setCustomValidity?.(""),t?.reportValidity?.(),this.isSubmitting=!0,this.addFormError=void 0;const i={entity_id:this._config.entity,tracking_number:e};["link","carrier","origin","status"].forEach(e=>{const t=this.addForm[e].trim();t&&(i[e]=t)});try{await this.hass.callService("tracking_numbers","add_manual_tracking_number",i),this._notify("Manual tracking number added"),this.showAddDialog=!1}catch(e){const t=e?.message||"Failed to add tracking number";this.addFormError=t,this._notify(t,!0)}finally{this.isSubmitting=!1}}_notify(e,t=!1){const i=new CustomEvent("hass-notification",{detail:{message:e,duration:2500,type:t?"error":"info"},bubbles:!0,composed:!0});this.dispatchEvent(i)}async _handleRemove(e){if(!this.hass||!this._config)return;const t=e.tracking_number;if(!this.removingTracking[t]){this.removingTracking={...this.removingTracking,[t]:!0};try{await this.hass.callService("tracking_numbers","remove_tracking_number",{entity_id:this._config.entity,tracking_number:t}),this._notify(`Removed ${t}`)}catch(e){const t=e?.message||"Failed to remove tracking number";this._notify(t,!0)}finally{const e={...this.removingTracking};delete e[t],this.removingTracking=e}}}}e([le({attribute:!1})],Ae.prototype,"hass",void 0),e([he()],Ae.prototype,"_config",void 0),e([he()],Ae.prototype,"showAddDialog",void 0),e([he()],Ae.prototype,"isSubmitting",void 0),e([he()],Ae.prototype,"addFormError",void 0),e([he()],Ae.prototype,"addForm",void 0),e([he()],Ae.prototype,"removingTracking",void 0),customElements.get("tracking-number-card")||customElements.define("tracking-number-card",Ae),window.customCards=window.customCards??[],window.customCards.some(e=>"tracking-number-card"===e.type)||window.customCards.push({type:"tracking-number-card",name:"Tracking Number Card",description:"A modern card for displaying tracking numbers with clickable links",preview:!0,documentationURL:"https://github.com/ljmerza/tracking-number-card"});export{Ae as TrackingNumberCard};
