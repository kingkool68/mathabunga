(()=>{var ot=Object.defineProperty,rt=Object.defineProperties;var ct=Object.getOwnPropertyDescriptors;var Y=Object.getOwnPropertySymbols;var lt=Object.prototype.hasOwnProperty,dt=Object.prototype.propertyIsEnumerable;var K=(i,a,t)=>a in i?ot(i,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[a]=t,v=(i,a)=>{for(var t in a||(a={}))lt.call(a,t)&&K(i,t,a[t]);if(Y)for(var t of Y(a))dt.call(a,t)&&K(i,t,a[t]);return i},M=(i,a)=>rt(i,ct(a));var L=(i,a,t)=>(K(i,typeof a!="symbol"?a+"":a,t),t);var w=(i,a,t)=>new Promise((s,e)=>{var o=r=>{try{n(t.next(r))}catch(l){e(l)}},c=r=>{try{n(t.throw(r))}catch(l){e(l)}},n=r=>r.done?s(r.value):Promise.resolve(r.value).then(o,c);n((t=t.apply(i,a)).next())});var _={addition:{id:"addition",symbol:"+",label:"Addition"},subtraction:{id:"subtraction",symbol:"\u2212",label:"Subtraction"},multiplication:{id:"multiplication",symbol:"\xD7",label:"Multiplication"},division:{id:"division",symbol:"\xF7",label:"Division"}},ut={"+":"addition",addition:"addition","-":"subtraction","\u2212":"subtraction",subtraction:"subtraction","*":"multiplication","\xD7":"multiplication",multiplication:"multiplication","/":"division","\xF7":"division",division:"division"},$={vertical:{large:{id:"large",label:"Large (16/page)",cols:4,rows:4},standard:{id:"standard",label:"Standard (25/page)",cols:5,rows:5},compact:{id:"compact",label:"Compact (40/page)",cols:5,rows:8},drill:{id:"drill",label:"Drill (100/page)",cols:10,rows:10}},horizontal:{large:{id:"large",label:"Large (16/page)",cols:2,rows:8},standard:{id:"standard",label:"Standard (30/page)",cols:3,rows:10},compact:{id:"compact",label:"Compact (48/page)",cols:4,rows:12},drill:{id:"drill",label:"Drill (80/page)",cols:4,rows:20}}};function C(i,a="vertical"){let t=Math.max(1,Math.trunc(Number(i)||25)),s=$[a==="horizontal"?"horizontal":"vertical"],e=o=>s[o].cols*s[o].rows;return t<=e("large")?"large":t<=e("standard")?"standard":t<=e("compact")?"compact":t%e("standard")===0&&t<=e("standard")*3?"standard":t%e("compact")===0&&t<=e("compact")*2?"compact":t<=e("drill")?"drill":t%e("standard")===0?"standard":t%e("compact")===0?"compact":"drill"}function pt(i){return typeof i!="string"?null:ut[i.trim().toLowerCase()]||null}function mt(i,a=Math.random){let t=i.slice();for(let s=t.length-1;s>0;s--){let e=Math.floor(a()*(s+1));[t[s],t[e]]=[t[e],t[s]]}return t}function k(i,a,t,s){let e=_[i];return{operation:i,symbol:e.symbol,a,b:t,answer:s,key:`${i}:${a}:${t}`}}function ht(i,a,t,s){let e=[];if(i==="addition")for(let o=a;o<=t;o++)for(let c=a;c<=t;c++)e.push(k("addition",o,c,o+c));else if(i==="multiplication")for(let o=a;o<=t;o++)for(let c=a;c<=t;c++)e.push(k("multiplication",o,c,o*c));else if(i==="subtraction")for(let o=a;o<=t;o++){let c=s?t:o;for(let n=a;n<=c;n++)e.push(k("subtraction",o,n,o-n))}else if(i==="division"){let o=Math.max(1,a),c=Math.max(o,t);for(let n=o;n<=c;n++)for(let r=a;r<=t;r++){let l=n*r;e.push(k("division",l,n,r))}}return e}function S(i,a,t){return Math.floor(t()*(a-i+1))+i}function ft(i,a,t,s,e){if(i==="addition"){let l=S(a,t,e),d=S(a,t,e);return k("addition",l,d,l+d)}if(i==="multiplication"){let l=S(a,t,e),d=S(a,t,e);return k("multiplication",l,d,l*d)}if(i==="subtraction"){let l=S(a,t,e),d=S(a,t,e);return!s&&d>l&&([l,d]=[d,l]),k("subtraction",l,d,l-d)}let o=Math.max(1,a),c=Math.max(o,t),n=S(o,c,e),r=S(a,t,e);return k("division",n*r,n,r)}function q(i={}){let a=Array.isArray(i.operations)?i.operations:[i.operations||"addition"],t=[...new Set(a.map(pt).filter(Boolean))];t.length===0&&t.push("addition");let s=Number.isFinite(Number(i.min))?Math.trunc(Number(i.min)):0,e=Number.isFinite(Number(i.max))?Math.trunc(Number(i.max)):12;s>e&&([s,e]=[e,s]),s=Math.max(0,s),e=Math.max(s,e);let o=Math.max(1,Math.min(500,Math.trunc(Number(i.count)||25))),c=!!i.allowNegatives,n=typeof i.rng=="function"?i.rng:Math.random;if(e-s+1<=60){let u=[];for(let h of t)u.push(...ht(h,s,e,c));let p=[],g=null;for(;p.length<o;){let h=mt(u,n);if(h.length>1&&g!==null&&h[0].key===g){let b=1+Math.floor(n()*(h.length-1));[h[0],h[b]]=[h[b],h[0]]}for(let b of h){if(p.length>=o)break;p.push(b),g=b.key}}return{problems:p,meta:{uniquePoolSize:u.length,repeated:o>u.length,operations:t,min:s,max:e}}}let l=[],d=new Set,m=0,f=o*20;for(;l.length<o&&m<f;){m++;let u=t[Math.floor(n()*t.length)],p=ft(u,s,e,c,n);d.has(p.key)||(d.add(p.key),l.push(p))}return{problems:l,meta:{uniquePoolSize:1/0,repeated:!1,operations:t,min:s,max:e}}}var z=class extends HTMLElement{static get observedAttributes(){return["a","b","symbol","answer","layout","show-answer"]}attributeChangedCallback(a,t,s){t!==s&&this.isConnected&&this.render()}connectedCallback(){this.render()}render(){var n,r,l,d;let a=(n=this.getAttribute("a"))!=null?n:"0",t=(r=this.getAttribute("b"))!=null?r:"0",s=(l=this.getAttribute("symbol"))!=null?l:"+",e=(d=this.getAttribute("answer"))!=null?d:"",o=this.getAttribute("layout")==="horizontal"?"horizontal":"vertical",c=this.hasAttribute("show-answer");if(this.setAttribute("data-layout",o),o==="horizontal"){this.innerHTML=`
				<div class="mp-inner mp-horizontal ${c?"is-answer":""}">
					<span class="mp-operand">${a}</span>
					<span class="mp-operator" aria-hidden="true">${s}</span>
					<span class="mp-operand">${t}</span>
					<span class="mp-equals" aria-hidden="true">=</span>
					<span class="mp-answer-line">${c?`<span class="mp-answer">${e}</span>`:""}</span>
				</div>
			`;return}this.innerHTML=`
			<div class="mp-inner mp-vertical ${c?"is-answer":""}">
				<div class="mp-top">${a}</div>
				<div class="mp-bottom">
					<span class="mp-operator" aria-hidden="true">${s}</span>
					<span class="mp-bottom-num">${t}</span>
				</div>
				<div class="mp-answer-space">
					${c?`<span class="mp-answer">${e}</span>`:""}
				</div>
			</div>
		`}};customElements.get("mathabunga-problem")||customElements.define("mathabunga-problem",z);var U=class extends HTMLElement{constructor(){super(),this._state=null}setState(a){this._state=a,this.render()}connectedCallback(){this._state&&this.render()}getTitle(a){return!a||a.length===0?"Math Practice":a.length===4?"Mixed Math Facts":a.map(t=>{var s;return((s=_[t])==null?void 0:s.label)||t}).join(" & ")}chunkProblems(a,t){let s=[];for(let e=0;e<a.length;e+=t)s.push(a.slice(e,e+t));return s}renderPage({problems:a,pageIndex:t,totalPages:s,isAnswerKey:e,layout:o,preset:c,paper:n,showHeader:r,title:l,rangeLabel:d}){let m=t===0?`
			<header class="ws-page-header">
				<div class="ws-page-title-row">
					<h2 class="ws-page-title">${l}${e?" \u2014 Answer Key":""}</h2>
					<span class="ws-page-meta">${d}</span>
				</div>
				${r&&!e?`
				<div class="ws-student-fields">
					<span class="ws-field ws-field-name">Name: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-date">Date: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-score">Score: <span class="ws-line"></span> / ${this._state.problems.length}</span>
				</div>`:""}
			</header>`:`
			<header class="ws-page-header ws-page-header-cont">
				<span class="ws-page-title">${l}${e?" \u2014 Answer Key":""}</span>
				<span class="ws-page-meta">Page ${t+1} of ${s}</span>
			</header>`,f=a.map(u=>`
				<div class="ws-cell">
					<mathabunga-problem
						a="${u.a}"
						b="${u.b}"
						symbol="${u.symbol}"
						answer="${u.answer}"
						layout="${o}"
						${e?"show-answer":""}
					></mathabunga-problem>
				</div>`).join("");return`
			<section
				class="worksheet-page ${e?"is-answer-key":""}"
				data-paper="${n}"
				data-layout="${o}"
				data-density="${c.id}"
				style="--ws-cols: ${c.cols}; --ws-rows: ${c.rows};"
			>
				${m}
				<div class="ws-grid">
					${f}
				</div>
				<footer class="ws-page-footer">
					<span>Mathabunga</span>
					<span>${e?"Answer Key \u2022 ":""}Page ${t+1} of ${s}</span>
				</footer>
			</section>
		`}render(){if(!this._state)return;let{problems:a,meta:t,options:s}=this._state,e=s.layout==="horizontal"?"horizontal":"vertical",o=$[e],c=!s.density||s.density==="auto"?C(a.length,e):s.density,n=o[c]||o.standard,r=s.paper==="a4"?"a4":"letter",l=s.showHeader!==!1,d=!!s.answerKey,m=n.cols*n.rows,f=this.chunkProblems(a,m),u=this.getTitle(t.operations),p=`Numbers ${t.min}\u2013${t.max}`,g=f.map((b,y)=>this.renderPage({problems:b,pageIndex:y,totalPages:f.length,isAnswerKey:!1,layout:e,preset:n,paper:r,showHeader:l,title:u,rangeLabel:p})).join(""),h=d?f.map((b,y)=>this.renderPage({problems:b,pageIndex:y,totalPages:f.length,isAnswerKey:!0,layout:e,preset:n,paper:r,showHeader:!1,title:u,rangeLabel:p})).join(""):"";this.innerHTML=`<div class="ws-pages">${g}${h}</div>`}};customElements.get("mathabunga-worksheet")||customElements.define("mathabunga-worksheet",U);var bt="mathabunga-db";var x="profiles",P="sessions",A="facts",G="mathabunga:active-profile:v1",tt="mathabunga:stats-fallback:v1",E={id:"default",name:"Player 1",createdAt:0};function O(i,a=0){let t=0,s=0,e=0,o=0,c=0,n=[];for(let m of i){let f=Math.max(0,Number(m.durationMs)||0);c+=f,m.correct?(t++,e++,e>o&&(o=e)):(s++,e=0,n.push(m))}let r=t+s,l=r>0?Math.round(t/r*100):0,d=r>0?Math.round(c/r):0;return{correct:t,incorrect:s,total:r,accuracy:l,bestStreak:o,avgMs:d,totalMs:Math.max(0,Math.round(a||c)),missed:n}}function Q(i,a,t,s=Date.now()){let e=t.problem,o=`${a}::${e.key}`,c=i||{id:o,profileId:a,key:e.key,operation:e.operation,a:e.a,b:e.b,symbol:e.symbol,answer:e.answer,attempts:0,correct:0,incorrect:0,totalMs:0,avgMs:0,lastSeen:s},n=c.attempts+1,r=c.correct+(t.correct?1:0),l=c.incorrect+(t.correct?0:1),d=c.totalMs+Math.max(0,Math.round(t.durationMs||0));return M(v({},c),{attempts:n,correct:r,incorrect:l,totalMs:d,avgMs:Math.round(d/n),lastSeen:s})}function X(i,a=6){return i.filter(t=>t.incorrect>0).slice().sort((t,s)=>{let e=t.incorrect/Math.max(1,t.attempts),o=s.incorrect/Math.max(1,s.attempts);return o!==e?o-e:s.incorrect!==t.incorrect?s.incorrect-t.incorrect:s.avgMs-t.avgMs}).slice(0,a)}function et(i,a,t=!1){let s=String(a),e=String(i!=null?i:"").trim();return!e||e==="-"?{ready:!1,correct:!1}:!t&&e.length<s.length?{ready:!1,correct:!1}:{ready:!0,correct:Number(e)===a&&e===s}}function gt(){return typeof indexedDB!="undefined"}function yt(){return new Promise((i,a)=>{let t=indexedDB.open(bt,1);t.onupgradeneeded=()=>{let s=t.result;s.objectStoreNames.contains(x)||s.createObjectStore(x,{keyPath:"id"}),s.objectStoreNames.contains(P)||s.createObjectStore(P,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1}),s.objectStoreNames.contains(A)||s.createObjectStore(A,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1})},t.onsuccess=()=>i(t.result),t.onerror=()=>a(t.error)})}function T(){try{let i=window.localStorage.getItem(tt);if(i)return JSON.parse(i)}catch(i){}return{profiles:[E],sessions:[],facts:{}}}function Z(i){try{window.localStorage.setItem(tt,JSON.stringify(i))}catch(a){}}var D=class{constructor(){this._dbPromise=null}_db(){return w(this,null,function*(){return gt()?(this._dbPromise||(this._dbPromise=yt().catch(()=>null)),this._dbPromise):null})}getActiveProfileId(){try{return window.localStorage.getItem(G)||E.id}catch(a){return E.id}}setActiveProfileId(a){try{window.localStorage.setItem(G,a)}catch(t){}}getProfiles(){return w(this,null,function*(){let a=yield this._db();if(!a){let t=T();return t.profiles.length>0?t.profiles:[E]}return new Promise(t=>{let e=a.transaction(x,"readwrite").objectStore(x),o=e.getAll();o.onsuccess=()=>{let c=o.result||[];c.length===0?(e.put(E),t([E])):(c.sort((n,r)=>n.createdAt-r.createdAt),t(c))},o.onerror=()=>t([E])})})}createProfile(a){return w(this,null,function*(){let t=String(a||"").trim().slice(0,24);if(!t)return null;let s={id:`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:t,createdAt:Date.now()},e=yield this._db();if(!e){let o=T();return o.profiles.push(s),Z(o),s}return new Promise((o,c)=>{let n=e.transaction(x,"readwrite");n.objectStore(x).put(s),n.oncomplete=()=>o(s),n.onerror=()=>c(n.error)})})}recordSession(a,t,s){return w(this,null,function*(){let e=Date.now(),o=O(s,t.totalMs),c={id:`s_${e.toString(36)}_${Math.random().toString(36).slice(2,6)}`,profileId:a,createdAt:e,mode:t.mode,operations:t.operations,min:t.min,max:t.max,correct:o.correct,incorrect:o.incorrect,total:o.total,accuracy:o.accuracy,bestStreak:o.bestStreak,avgMs:o.avgMs,totalMs:o.totalMs},n=yield this._db();if(!n){let r=T();r.sessions.push(c);for(let l of s){let d=`${a}::${l.problem.key}`;r.facts[d]=Q(r.facts[d],a,l,e)}return Z(r),c}return new Promise((r,l)=>{let d=n.transaction([P,A],"readwrite");d.objectStore(P).put(c);let m=d.objectStore(A),f=new Map,u=[...new Set(s.map(g=>`${a}::${g.problem.key}`))],p=u.length;if(p===0){d.oncomplete=()=>r(c);return}for(let g of u){let h=m.get(g);h.onsuccess=()=>{if(f.set(g,h.result||null),p--,p===0){for(let b of s){let y=`${a}::${b.problem.key}`,I=Q(f.get(y),a,b,e);f.set(y,I)}for(let b of f.values())m.put(b)}}}d.oncomplete=()=>r(c),d.onerror=()=>l(d.error)})})}getProfileOverview(a,t=8){return w(this,null,function*(){let s=yield this._db();if(!s){let e=T(),o=e.sessions.filter(n=>n.profileId===a).sort((n,r)=>r.createdAt-n.createdAt),c=Object.values(e.facts).filter(n=>n.profileId===a);return{recentSessions:o.slice(0,t),totalSessions:o.length,trickyFacts:X(c)}}return new Promise(e=>{let o=s.transaction([P,A],"readonly"),c=o.objectStore(P).index("byProfile").getAll(a),n=o.objectStore(A).index("byProfile").getAll(a);o.oncomplete=()=>{let r=(c.result||[]).sort((d,m)=>m.createdAt-d.createdAt),l=n.result||[];e({recentSessions:r.slice(0,t),totalSessions:r.length,trickyFacts:X(l)})},o.onerror=()=>e({recentSessions:[],totalSessions:0,trickyFacts:[]})})})}};var W=class extends HTMLElement{constructor(){super(...arguments);L(this,"_onClick",t=>{let s=t.target.closest("button[data-key]");!s||s.disabled||this.dispatchEvent(new CustomEvent("numpad-input",{bubbles:!0,detail:{value:s.getAttribute("data-key")}}))})}static get observedAttributes(){return["allow-negative","disabled"]}attributeChangedCallback(t,s,e){s!==e&&this.isConnected&&this.render()}connectedCallback(){this.render(),this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick)}render(){let t=this.hasAttribute("allow-negative"),s=this.hasAttribute("disabled")?"disabled":"";this.innerHTML=`
			<div class="numpad-grid" role="group" aria-label="Number pad">
				<button type="button" class="numpad-btn" data-key="1" ${s}>1</button>
				<button type="button" class="numpad-btn" data-key="2" ${s}>2</button>
				<button type="button" class="numpad-btn" data-key="3" ${s}>3</button>
				<button type="button" class="numpad-btn" data-key="4" ${s}>4</button>
				<button type="button" class="numpad-btn" data-key="5" ${s}>5</button>
				<button type="button" class="numpad-btn" data-key="6" ${s}>6</button>
				<button type="button" class="numpad-btn" data-key="7" ${s}>7</button>
				<button type="button" class="numpad-btn" data-key="8" ${s}>8</button>
				<button type="button" class="numpad-btn" data-key="9" ${s}>9</button>
				${t?`<button type="button" class="numpad-btn numpad-btn-alt" data-key="minus" aria-label="Negative sign" ${s}>\u2212</button>`:'<span class="numpad-spacer" aria-hidden="true"></span>'}
				<button type="button" class="numpad-btn" data-key="0" ${s}>0</button>
				<button type="button" class="numpad-btn numpad-btn-alt" data-key="backspace" aria-label="Backspace" ${s}>\u232B</button>
			</div>
		`}};customElements.get("mathabunga-numpad")||customElements.define("mathabunga-numpad",W);var at="mathabunga:flashcard-options:v1",F={operations:["addition"],min:0,max:12,allowNegatives:!1,mode:"timer",timerSeconds:60,problemCount:20};function vt(){try{let i=window.localStorage.getItem(at);if(!i)return v({},F);let a=JSON.parse(i);return M(v(v({},F),a),{operations:Array.isArray(a.operations)&&a.operations.length>0?a.operations:F.operations})}catch(i){return v({},F)}}function wt(i){try{window.localStorage.setItem(at,JSON.stringify(i))}catch(a){}}function H(i){let a=Math.max(0,Math.round(i/1e3)),t=Math.floor(a/60),s=a%60;return t>0?`${t}:${String(s).padStart(2,"0")}`:`${s}s`}function st(i){return i?`${(i/1e3).toFixed(1)}s`:"\u2014"}function N(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var J=class extends HTMLElement{constructor(){super();L(this,"_onKeyDown",t=>{this.phase!=="playing"||!this._isVisible()||t.metaKey||t.ctrlKey||t.altKey||(t.key>="0"&&t.key<="9"?(t.preventDefault(),this.handleDigitInput(t.key)):t.key==="Backspace"?(t.preventDefault(),this.handleDigitInput("backspace")):t.key==="-"&&this.options.allowNegatives&&this.options.operations.includes("subtraction")?(t.preventDefault(),this.handleDigitInput("minus")):t.key==="Enter"?(t.preventDefault(),this.submitCurrent(!0)):t.key==="Escape"&&(t.preventDefault(),this.finishSession()))});this.store=new D,this.options=vt(),this.profiles=[],this.activeProfileId=this.store.getActiveProfileId(),this.overview={recentSessions:[],totalSessions:0,trickyFacts:[]},this.phase="setup",this.queue=[],this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.sessionStartMs=0,this.problemStartMs=0,this.timerInterval=null,this.feedbackTimer=null,this.locked=!1,this.lastSummary=null,this.customPool=null}connectedCallback(){return w(this,null,function*(){yield this.loadProfileData(),this.render(),window.addEventListener("keydown",this._onKeyDown)})}disconnectedCallback(){this._clearTimers(),window.removeEventListener("keydown",this._onKeyDown)}loadProfileData(){return w(this,null,function*(){this.profiles=yield this.store.getProfiles(),!this.profiles.some(s=>s.id===this.activeProfileId)&&this.profiles.length>0&&(this.activeProfileId=this.profiles[0].id,this.store.setActiveProfileId(this.activeProfileId)),this.overview=yield this.store.getProfileOverview(this.activeProfileId)})}_clearTimers(){this.timerInterval&&(window.clearInterval(this.timerInterval),this.timerInterval=null),this.feedbackTimer&&(window.clearTimeout(this.feedbackTimer),this.feedbackTimer=null)}_isVisible(){return!this.closest("[hidden]")}startSession(t=null){if(this._clearTimers(),this.customPool=t,Array.isArray(t)&&t.length>0)this.queue=t.slice();else{let s=this.options.mode==="count"?this.options.problemCount:60;this.queue=q({operations:this.options.operations,min:this.options.min,max:this.options.max,count:s,allowNegatives:this.options.allowNegatives}).problems}this.phase="playing",this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.locked=!1,this.sessionStartMs=performance.now(),this.problemStartMs=this.sessionStartMs,this.render(),this.timerInterval=window.setInterval(()=>{this._updateClockHUD()},100)}_currentProblem(){return this.queue[this.currentIndex]||null}_ensureQueueSupply(){if(this.options.mode==="timer"&&!this.customPool&&this.currentIndex>=this.queue.length-5){let t=q({operations:this.options.operations,min:this.options.min,max:this.options.max,count:40,allowNegatives:this.options.allowNegatives}).problems;this.queue.push(...t)}}handleDigitInput(t){if(this.phase!=="playing"||this.locked)return;let s=this._currentProblem();if(!s)return;if(t==="backspace"){this.input=this.input.slice(0,-1),this._updateAnswerDisplay();return}if(t==="minus"){this.input=this.input.startsWith("-")?this.input.slice(1):`-${this.input}`,this._updateAnswerDisplay();return}let e=Math.max(String(s.answer).length,4);this.input.length>=e||(this.input+=t,this._updateAnswerDisplay(),this.submitCurrent(!1))}submitCurrent(t=!1){if(this.locked||this.phase!=="playing")return;let s=this._currentProblem();if(!s)return;let e=et(this.input,s.answer,t);if(!e.ready)return;let o=performance.now(),c=Math.round(o-this.problemStartMs);this.attempts.push({problem:s,userAnswer:this.input,correct:e.correct,durationMs:c}),e.correct?(this.correctCount++,this.streak++,this.streak>this.bestStreak&&(this.bestStreak=this.streak)):(this.incorrectCount++,this.streak=0),this.locked=!0,this._showCardFeedback(e.correct,s.answer);let n=e.correct?180:900;this.feedbackTimer=window.setTimeout(()=>{this._advanceProblem()},n)}_advanceProblem(){if(this.locked=!1,this.input="",this.currentIndex++,(this.options.mode==="count"||this.customPool)&&this.currentIndex>=this.queue.length){this.finishSession();return}this._ensureQueueSupply(),this.problemStartMs=performance.now(),this._renderPlayingCard(),this._updateStatsHUD()}finishSession(){return w(this,null,function*(){if(this.phase!=="playing")return;this._clearTimers();let t=Math.round(performance.now()-this.sessionStartMs);this.lastSummary=O(this.attempts,t),this.phase="summary",this.attempts.length>0&&(yield this.store.recordSession(this.activeProfileId,{mode:this.customPool?"practice":this.options.mode,operations:this.options.operations,min:this.options.min,max:this.options.max,totalMs:t},this.attempts),yield this.loadProfileData()),this.render()})}_updateClockHUD(){let t=performance.now()-this.sessionStartMs,s=this.querySelector("[data-fc-clock]"),e=this.querySelector("[data-fc-progress]");if(this.options.mode==="timer"&&!this.customPool){let o=this.options.timerSeconds*1e3,c=Math.max(0,o-t);if(s&&(s.textContent=H(c),s.classList.toggle("is-urgent",c<=1e4)),e){let n=Math.max(0,Math.min(100,c/o*100));e.style.width=`${n}%`}c<=0&&this.finishSession()}else if(s&&(s.textContent=H(t)),e){let o=Math.min(100,this.currentIndex/Math.max(1,this.queue.length)*100);e.style.width=`${o}%`}}_updateStatsHUD(){let t=this.querySelector("[data-fc-right]"),s=this.querySelector("[data-fc-wrong]"),e=this.querySelector("[data-fc-streak]"),o=this.querySelector("[data-fc-count]");t&&(t.textContent=String(this.correctCount)),s&&(s.textContent=String(this.incorrectCount)),e&&(e.textContent=String(this.streak)),o&&(o.textContent=`${Math.min(this.currentIndex+1,this.queue.length)} / ${this.queue.length}`)}_updateAnswerDisplay(){let t=this.querySelector("[data-fc-input]");t&&(t.textContent=this.input||"\xA0")}_showCardFeedback(t,s){let e=this.querySelector("[data-fc-card]"),o=this.querySelector("[data-fc-feedback]");e&&(e.classList.remove("is-correct","is-wrong"),e.classList.add(t?"is-correct":"is-wrong")),o&&(o.textContent=t?"Nice!":`Answer: ${s}`,o.classList.toggle("is-wrong",!t),o.classList.toggle("is-correct",t)),this._updateStatsHUD()}_renderPlayingCard(){let t=this._currentProblem(),s=this.querySelector("[data-fc-card]"),e=this.querySelector("[data-fc-equation]"),o=this.querySelector("[data-fc-feedback]");s&&s.classList.remove("is-correct","is-wrong"),e&&t&&(e.innerHTML=`
				<span class="fc-operand">${t.a}</span>
				<span class="fc-symbol">${t.symbol}</span>
				<span class="fc-operand">${t.b}</span>
			`),o&&(o.textContent="\xA0",o.classList.remove("is-correct","is-wrong")),this._updateAnswerDisplay()}render(){this.phase==="playing"?this.renderPlaying():this.phase==="summary"?this.renderSummary():this.renderSetup()}renderSetup(){let t=this.profiles.find(r=>r.id===this.activeProfileId)||this.profiles[0],s=this.options.operations.includes("subtraction"),e=this.options.mode==="timer",o=this.profiles.map(r=>`<option value="${N(r.id)}" ${r.id===this.activeProfileId?"selected":""}>${N(r.name)}</option>`).join(""),c=this.overview.trickyFacts.length>0?`
				<div class="fc-tricky-list">
					${this.overview.trickyFacts.map(r=>`
						<span class="fc-tricky-pill">
							${r.a} ${r.symbol} ${r.b} = <strong>${r.answer}</strong>
							<small>(${r.correct}/${r.attempts})</small>
						</span>`).join("")}
				</div>
				<button type="button" class="btn btn-secondary fc-practice-tricky-btn" data-fc-practice-tricky>
					Practice Tricky Facts
				</button>`:'<p class="fc-muted">No tricky facts yet \u2014 complete a session to track mastery.</p>',n=this.overview.recentSessions.length>0?`
				<ul class="fc-history-list">
					${this.overview.recentSessions.slice(0,5).map(r=>`
							<li class="fc-history-item">
								<span class="fc-history-ops">${(r.operations||[]).map(d=>{var m;return((m=_[d])==null?void 0:m.symbol)||d}).join(" ")} <small>(${r.min}\u2013${r.max})</small></span>
								<span class="fc-history-score">${r.correct}/${r.total} (${r.accuracy}%)</span>
								<span class="fc-history-meta">\u{1F525} ${r.bestStreak} \u2022 ${st(r.avgMs)}/q</span>
							</li>`).join("")}
				</ul>`:`<p class="fc-muted">No sessions recorded for ${N((t==null?void 0:t.name)||"Player 1")} yet.</p>`;this.innerHTML=`
			<div class="fc-setup-layout">
				<div class="fc-card fc-setup-card">
					<div class="fc-profile-bar">
						<label class="fc-profile-select-wrap">
							<span class="ws-legend">Player</span>
							<select data-fc-profile>${o}</select>
						</label>
						<form class="fc-add-profile" data-fc-add-profile>
							<input
								type="text"
								name="profileName"
								placeholder="Add kid name\u2026"
								maxlength="24"
								aria-label="New kid profile name"
							/>
							<button type="submit" class="ws-preset-btn">+ Add</button>
						</form>
					</div>

					<form class="ws-form" data-fc-form>
						<fieldset class="ws-group">
							<legend class="ws-legend">Operations</legend>
							<div class="ws-op-grid">
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="addition" ${this.options.operations.includes("addition")?"checked":""} />
									<span>+ Add</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="subtraction" ${this.options.operations.includes("subtraction")?"checked":""} />
									<span>\u2212 Subtract</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="multiplication" ${this.options.operations.includes("multiplication")?"checked":""} />
									<span>\xD7 Multiply</span>
								</label>
								<label class="ws-chip">
									<input type="checkbox" name="operations" value="division" ${this.options.operations.includes("division")?"checked":""} />
									<span>\xF7 Divide</span>
								</label>
							</div>
							<label class="ws-toggle" data-fc-negatives-row ${s?"":"hidden"}>
								<input type="checkbox" name="allowNegatives" ${this.options.allowNegatives?"checked":""} />
								<span>Allow negative subtraction answers</span>
							</label>
						</fieldset>

						<fieldset class="ws-group">
							<legend class="ws-legend">Number Range</legend>
							<div class="ws-range-row">
								<label class="ws-input-label">
									<span>Min</span>
									<input type="number" name="min" min="0" max="999" value="${this.options.min}" />
								</label>
								<span class="ws-range-sep">to</span>
								<label class="ws-input-label">
									<span>Max</span>
									<input type="number" name="max" min="0" max="999" value="${this.options.max}" />
								</label>
							</div>
						</fieldset>

						<fieldset class="ws-group">
							<legend class="ws-legend">Practice Mode</legend>
							<div class="ws-radio-row">
								<label class="ws-chip">
									<input type="radio" name="mode" value="timer" ${e?"checked":""} />
									<span>\u23F1 Timed Sprint</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="mode" value="count" ${e?"":"checked"} />
									<span>\u{1F3AF} Fixed Count</span>
								</label>
							</div>

							<div data-fc-timer-opts ${e?"":"hidden"}>
								<label class="ws-input-label">
									<span>Time limit (seconds)</span>
									<input type="number" name="timerSeconds" min="10" max="600" value="${this.options.timerSeconds}" />
								</label>
								<div class="ws-presets fc-presets-gap">
									<button type="button" class="ws-preset-btn" data-fc-time="30">30s</button>
									<button type="button" class="ws-preset-btn" data-fc-time="60">60s</button>
									<button type="button" class="ws-preset-btn" data-fc-time="120">2 min</button>
									<button type="button" class="ws-preset-btn" data-fc-time="180">3 min</button>
								</div>
							</div>

							<div data-fc-count-opts ${e?"hidden":""}>
								<label class="ws-input-label">
									<span>Number of problems</span>
									<input type="number" name="problemCount" min="5" max="200" value="${this.options.problemCount}" />
								</label>
								<div class="ws-presets fc-presets-gap">
									<button type="button" class="ws-preset-btn" data-fc-count="10">10</button>
									<button type="button" class="ws-preset-btn" data-fc-count="20">20</button>
									<button type="button" class="ws-preset-btn" data-fc-count="25">25</button>
									<button type="button" class="ws-preset-btn" data-fc-count="50">50</button>
								</div>
							</div>
						</fieldset>

						<button type="submit" class="btn btn-primary fc-start-btn">
							Start Flash Cards
						</button>
					</form>
				</div>

				<div class="fc-stats-column">
					<div class="fc-card">
						<h2 class="fc-card-heading">Tricky Facts \u2014 ${N((t==null?void 0:t.name)||"Player 1")}</h2>
						${c}
					</div>
					<div class="fc-card">
						<h2 class="fc-card-heading">Recent Sessions</h2>
						${n}
					</div>
				</div>
			</div>
		`,this._bindSetupEvents()}_bindSetupEvents(){let t=this.querySelector("[data-fc-profile]"),s=this.querySelector("[data-fc-add-profile]"),e=this.querySelector("[data-fc-form]"),o=this.querySelector("[data-fc-practice-tricky]");if(t&&t.addEventListener("change",()=>w(this,null,function*(){this.activeProfileId=t.value,this.store.setActiveProfileId(this.activeProfileId),yield this.loadProfileData(),this.render()})),s&&s.addEventListener("submit",n=>w(this,null,function*(){n.preventDefault();let r=s.elements.profileName,l=yield this.store.createProfile(r.value);l&&(this.activeProfileId=l.id,this.store.setActiveProfileId(l.id),yield this.loadProfileData(),this.render())})),o&&o.addEventListener("click",()=>{let n=this.overview.trickyFacts.map(r=>({operation:r.operation,symbol:r.symbol,a:r.a,b:r.b,answer:r.answer,key:r.key}));n.length>0&&this.startSession(n)}),!e)return;let c=()=>{let n=Array.from(e.querySelectorAll('input[name="operations"]:checked')).map(m=>m.value);this.options={operations:n.length>0?n:["addition"],min:Math.max(0,parseInt(e.elements.min.value,10)||0),max:Math.max(0,parseInt(e.elements.max.value,10)||0),allowNegatives:e.elements.allowNegatives.checked,mode:e.elements.mode.value==="count"?"count":"timer",timerSeconds:Math.max(10,Math.min(600,parseInt(e.elements.timerSeconds.value,10)||60)),problemCount:Math.max(5,Math.min(200,parseInt(e.elements.problemCount.value,10)||20))},wt(this.options);let r=e.querySelector("[data-fc-negatives-row]");r&&(r.hidden=!this.options.operations.includes("subtraction"));let l=e.querySelector("[data-fc-timer-opts]"),d=e.querySelector("[data-fc-count-opts]");l&&d&&(l.hidden=this.options.mode!=="timer",d.hidden=this.options.mode!=="count")};e.querySelectorAll('input[name="operations"]').forEach(n=>{n.addEventListener("change",()=>{e.querySelectorAll('input[name="operations"]:checked').length===0&&(n.checked=!0)})}),e.querySelectorAll("[data-fc-time]").forEach(n=>{n.addEventListener("click",()=>{e.elements.timerSeconds.value=n.getAttribute("data-fc-time"),c()})}),e.querySelectorAll("[data-fc-count]").forEach(n=>{n.addEventListener("click",()=>{e.elements.problemCount.value=n.getAttribute("data-fc-count"),c()})}),e.addEventListener("change",c),e.addEventListener("submit",n=>{n.preventDefault(),c(),this.startSession()})}renderPlaying(){let t=this.options.mode==="timer"&&!this.customPool,s=this.options.allowNegatives&&this.options.operations.includes("subtraction");this.innerHTML=`
			<div class="fc-play-shell">
				<div class="fc-hud">
					<div class="fc-hud-stats">
						<span class="fc-stat fc-stat-right">\u2713 <strong data-fc-right>0</strong></span>
						<span class="fc-stat fc-stat-wrong">\u2717 <strong data-fc-wrong>0</strong></span>
						<span class="fc-stat fc-stat-streak">\u{1F525} <strong data-fc-streak>0</strong></span>
					</div>
					<div class="fc-hud-right">
						${t?"":`<span class="fc-stat-count" data-fc-count>1 / ${this.queue.length}</span>`}
						<span class="fc-clock" data-fc-clock>${t?H(this.options.timerSeconds*1e3):"0s"}</span>
						<button type="button" class="ws-preset-btn" data-fc-end>End</button>
					</div>
				</div>

				<div class="fc-progress-track">
					<div class="fc-progress-fill" data-fc-progress style="width: ${t?100:0}%"></div>
				</div>

				<div class="fc-stage-card" data-fc-card>
					<div class="fc-equation" data-fc-equation></div>
					<div class="fc-answer-box" data-fc-input aria-live="polite">&nbsp;</div>
					<div class="fc-feedback" data-fc-feedback aria-live="assertive">&nbsp;</div>
				</div>

				<mathabunga-numpad
					data-fc-numpad
					${s?"allow-negative":""}
				></mathabunga-numpad>

				<p class="fc-tip">Type on your keyboard or tap the pad \u2014 answers submit automatically.</p>
			</div>
		`,this._renderPlayingCard(),this._updateStatsHUD();let e=this.querySelector("[data-fc-end]");e&&e.addEventListener("click",()=>this.finishSession());let o=this.querySelector("[data-fc-numpad]");o&&o.addEventListener("numpad-input",c=>{this.handleDigitInput(c.detail.value)})}renderSummary(){let t=this.lastSummary||O([],0),s=t.missed.length>0?`
				<div class="fc-missed-section">
					<h2 class="fc-card-heading">Facts to Review (${t.missed.length})</h2>
					<ul class="fc-missed-list">
						${t.missed.map(n=>`
							<li>
								<span class="fc-missed-eq">${n.problem.a} ${n.problem.symbol} ${n.problem.b} = <strong>${n.problem.answer}</strong></span>
								<span class="fc-missed-you">You answered ${N(n.userAnswer)}</span>
							</li>`).join("")}
					</ul>
				</div>`:t.total>0?'<p class="fc-perfect">Perfect score \u2014 zero missed facts!</p>':'<p class="fc-muted">Session ended before any problems were answered.</p>';this.innerHTML=`
			<div class="fc-summary-shell">
				<div class="fc-card fc-summary-card">
					<h1 class="fc-summary-title">Session Complete!</h1>
					<div class="fc-summary-grid">
						<div class="fc-metric">
							<span class="fc-metric-val">${t.correct}/${t.total}</span>
							<span class="fc-metric-label">Correct</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${t.accuracy}%</span>
							<span class="fc-metric-label">Accuracy</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">\u{1F525} ${t.bestStreak}</span>
							<span class="fc-metric-label">Best Streak</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${st(t.avgMs)}</span>
							<span class="fc-metric-label">Avg / Problem</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${H(t.totalMs)}</span>
							<span class="fc-metric-label">Total Time</span>
						</div>
					</div>

					${s}

					<div class="fc-summary-actions">
						<button type="button" class="btn btn-primary" data-fc-again>
							Play Again
						</button>
						${t.missed.length>0?'<button type="button" class="btn btn-secondary" data-fc-retry-missed>Practice Missed Facts</button>':""}
						<button type="button" class="btn btn-secondary" data-fc-setup>
							Change Settings
						</button>
					</div>
				</div>
			</div>
		`;let e=this.querySelector("[data-fc-again]"),o=this.querySelector("[data-fc-retry-missed]"),c=this.querySelector("[data-fc-setup]");e&&e.addEventListener("click",()=>this.startSession()),o&&o.addEventListener("click",()=>{let n=[],r=new Set;for(let l of t.missed)r.has(l.problem.key)||(r.add(l.problem.key),n.push(l.problem));this.startSession(n)}),c&&c.addEventListener("click",()=>{this.phase="setup",this.render()})}};customElements.get("mathabunga-flashcards")||customElements.define("mathabunga-flashcards",J);var it="mathabunga:worksheet-options:v1",B={operations:["addition"],min:0,max:12,count:25,layout:"vertical",density:"auto",paper:"letter",allowNegatives:!1,showHeader:!0,answerKey:!0};function St(){try{let i=window.localStorage.getItem(it);if(!i)return v({},B);let a=JSON.parse(i);return M(v(v({},B),a),{operations:Array.isArray(a.operations)&&a.operations.length>0?a.operations:B.operations})}catch(i){return v({},B)}}function nt(i){try{window.localStorage.setItem(it,JSON.stringify(i))}catch(a){}}function kt(i){let a=document.getElementById("mathabunga-page-rule");a||(a=document.createElement("style"),a.id="mathabunga-page-rule",document.head.appendChild(a));let t=i==="a4"?"A4 portrait":"letter portrait";a.textContent=`@page { size: ${t}; margin: 0.4in; }`}function $t(){let i=document.querySelectorAll("[data-view-target]"),a=document.querySelectorAll("[data-view-panel]");i.forEach(t=>{t.addEventListener("click",()=>{let s=t.getAttribute("data-view-target");i.forEach(e=>{let o=e===t;e.classList.toggle("is-active",o),e.setAttribute("aria-selected",String(o))}),a.forEach(e=>{let o=e.getAttribute("data-view-panel")===s;e.hidden=!o})})})}function Et(){let i=document.getElementById("worksheet-form"),a=document.getElementById("worksheet-preview"),t=document.getElementById("worksheet-summary"),s=document.getElementById("ws-density"),e=document.getElementById("ws-negatives-row"),o=document.getElementById("ws-shuffle"),c=document.getElementById("ws-print");if(!i||!a)return;let n=St();function r(u,p,g){var V;let h=$[u]||$.vertical,b=C(g,u),y=((V=h[b])==null?void 0:V.label)||"",I=`<option value="auto" ${p==="auto"?"selected":""}>Auto \u2014 ${y}</option>`,R=Object.values(h).map(j=>`<option value="${j.id}" ${j.id===p?"selected":""}>${j.label}</option>`).join("");s.innerHTML=I+R}function l(){i.querySelectorAll('input[name="operations"]').forEach(u=>{u.checked=n.operations.includes(u.value)}),i.elements.min.value=n.min,i.elements.max.value=n.max,i.elements.count.value=n.count,i.elements.layout.value=n.layout,i.elements.paper.value=n.paper,i.elements.allowNegatives.checked=n.allowNegatives,i.elements.showHeader.checked=n.showHeader,i.elements.answerKey.checked=n.answerKey,r(n.layout,n.density,n.count),d()}function d(){if(!e)return;let u=n.operations.includes("subtraction");e.hidden=!u}function m(){let u=Array.from(i.querySelectorAll('input[name="operations"]:checked')).map(p=>p.value);return{operations:u.length>0?u:["addition"],min:Math.max(0,parseInt(i.elements.min.value,10)||0),max:Math.max(0,parseInt(i.elements.max.value,10)||0),count:Math.max(1,Math.min(500,parseInt(i.elements.count.value,10)||25)),layout:i.elements.layout.value==="horizontal"?"horizontal":"vertical",density:i.elements.density.value||"auto",paper:i.elements.paper.value==="a4"?"a4":"letter",allowNegatives:i.elements.allowNegatives.checked,showHeader:i.elements.showHeader.checked,answerKey:i.elements.answerKey.checked}}function f(){let u=q({operations:n.operations,min:n.min,max:n.max,count:n.count,allowNegatives:n.allowNegatives});if(kt(n.paper),a.setState({problems:u.problems,meta:u.meta,options:n}),t){let p=$[n.layout],g=n.density==="auto"?C(u.problems.length,n.layout):n.density,h=p[g]||p.standard,b=h.cols*h.rows,y=Math.ceil(u.problems.length/b),I=n.answerKey?` + ${y} answer key`:"",R=u.meta.repeated?` \u2022 Cycling evenly across ${u.meta.uniquePoolSize} unique facts`:"";t.textContent=`${u.problems.length} problems \u2022 ${y} ${y===1?"page":"pages"}${I}${R}`}}i.querySelectorAll('input[name="operations"]').forEach(u=>{u.addEventListener("change",()=>{i.querySelectorAll('input[name="operations"]:checked').length===0&&(u.checked=!0)})}),i.querySelectorAll("[data-count-preset]").forEach(u=>{u.addEventListener("click",()=>{i.elements.count.value=u.getAttribute("data-count-preset"),n=m(),r(n.layout,n.density,n.count),nt(n),f()})}),i.addEventListener("change",u=>{n=m(),(u.target.name==="layout"||u.target.name==="count")&&r(n.layout,n.density,n.count),d(),nt(n),f()}),o&&o.addEventListener("click",()=>{f()}),c&&c.addEventListener("click",()=>{window.print()}),l(),f()}function Mt(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}document.addEventListener("DOMContentLoaded",()=>{$t(),Et(),Mt()});})();
//# sourceMappingURL=app.src.js.map
