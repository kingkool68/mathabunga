(()=>{var ht=Object.defineProperty,mt=Object.defineProperties;var ft=Object.getOwnPropertyDescriptors;var X=Object.getOwnPropertySymbols;var bt=Object.prototype.hasOwnProperty,gt=Object.prototype.propertyIsEnumerable;var K=(o,i,t)=>i in o?ht(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t,v=(o,i)=>{for(var t in i||(i={}))bt.call(i,t)&&K(o,t,i[t]);if(X)for(var t of X(i))gt.call(i,t)&&K(o,t,i[t]);return o},M=(o,i)=>mt(o,ft(i));var q=(o,i,t)=>(K(o,typeof i!="symbol"?i+"":i,t),t);var b=(o,i,t)=>new Promise((s,e)=>{var n=c=>{try{a(t.next(c))}catch(l){e(l)}},r=c=>{try{a(t.throw(c))}catch(l){e(l)}},a=c=>c.done?s(c.value):Promise.resolve(c.value).then(n,r);a((t=t.apply(o,i)).next())});var L={addition:{id:"addition",symbol:"+",label:"Addition"},subtraction:{id:"subtraction",symbol:"\u2212",label:"Subtraction"},multiplication:{id:"multiplication",symbol:"\xD7",label:"Multiplication"},division:{id:"division",symbol:"\xF7",label:"Division"}},yt={"+":"addition",addition:"addition","-":"subtraction","\u2212":"subtraction",subtraction:"subtraction","*":"multiplication","\xD7":"multiplication",multiplication:"multiplication","/":"division","\xF7":"division",division:"division"},$={vertical:{large:{id:"large",label:"Large (16/page)",cols:4,rows:4},standard:{id:"standard",label:"Standard (25/page)",cols:5,rows:5},compact:{id:"compact",label:"Compact (40/page)",cols:5,rows:8},drill:{id:"drill",label:"Drill (100/page)",cols:10,rows:10}},horizontal:{large:{id:"large",label:"Large (16/page)",cols:2,rows:8},standard:{id:"standard",label:"Standard (30/page)",cols:3,rows:10},compact:{id:"compact",label:"Compact (48/page)",cols:4,rows:12},drill:{id:"drill",label:"Drill (80/page)",cols:4,rows:20}}};function C(o,i="vertical"){let t=Math.max(1,Math.trunc(Number(o)||25)),s=$[i==="horizontal"?"horizontal":"vertical"],e=n=>s[n].cols*s[n].rows;return t<=e("large")?"large":t<=e("standard")?"standard":t<=e("compact")?"compact":t%e("standard")===0&&t<=e("standard")*3?"standard":t%e("compact")===0&&t<=e("compact")*2?"compact":t<=e("drill")?"drill":t%e("standard")===0?"standard":t%e("compact")===0?"compact":"drill"}function wt(o){return typeof o!="string"?null:yt[o.trim().toLowerCase()]||null}function vt(o,i=Math.random){let t=o.slice();for(let s=t.length-1;s>0;s--){let e=Math.floor(i()*(s+1));[t[s],t[e]]=[t[e],t[s]]}return t}function S(o,i,t,s){let e=L[o];return{operation:o,symbol:e.symbol,a:i,b:t,answer:s,key:`${o}:${i}:${t}`}}function kt(o,i,t,s){let e=[];if(o==="addition")for(let n=i;n<=t;n++)for(let r=i;r<=t;r++)e.push(S("addition",n,r,n+r));else if(o==="multiplication")for(let n=i;n<=t;n++)for(let r=i;r<=t;r++)e.push(S("multiplication",n,r,n*r));else if(o==="subtraction")for(let n=i;n<=t;n++){let r=s?t:n;for(let a=i;a<=r;a++)e.push(S("subtraction",n,a,n-a))}else if(o==="division"){let n=Math.max(1,i),r=Math.max(n,t);for(let a=n;a<=r;a++)for(let c=i;c<=t;c++){let l=a*c;e.push(S("division",l,a,c))}}return e}function k(o,i,t){return Math.floor(t()*(i-o+1))+o}function St(o,i,t,s,e){if(o==="addition"){let l=k(i,t,e),d=k(i,t,e);return S("addition",l,d,l+d)}if(o==="multiplication"){let l=k(i,t,e),d=k(i,t,e);return S("multiplication",l,d,l*d)}if(o==="subtraction"){let l=k(i,t,e),d=k(i,t,e);return!s&&d>l&&([l,d]=[d,l]),S("subtraction",l,d,l-d)}let n=Math.max(1,i),r=Math.max(n,t),a=k(n,r,e),c=k(i,t,e);return S("division",a*c,a,c)}function T(o={}){let i=Array.isArray(o.operations)?o.operations:[o.operations||"addition"],t=[...new Set(i.map(wt).filter(Boolean))];t.length===0&&t.push("addition");let s=Number.isFinite(Number(o.min))?Math.trunc(Number(o.min)):0,e=Number.isFinite(Number(o.max))?Math.trunc(Number(o.max)):12;s>e&&([s,e]=[e,s]),s=Math.max(0,s),e=Math.max(s,e);let n=Math.max(1,Math.min(500,Math.trunc(Number(o.count)||25))),r=!!o.allowNegatives,a=typeof o.rng=="function"?o.rng:Math.random;if(e-s+1<=60){let p=[];for(let f of t)p.push(...kt(f,s,e,r));let h=[],y=null;for(;h.length<n;){let f=vt(p,a);if(f.length>1&&y!==null&&f[0].key===y){let g=1+Math.floor(a()*(f.length-1));[f[0],f[g]]=[f[g],f[0]]}for(let g of f){if(h.length>=n)break;h.push(g),y=g.key}}return{problems:h,meta:{uniquePoolSize:p.length,repeated:n>p.length,operations:t,min:s,max:e}}}let l=[],d=new Set,u=0,m=n*20;for(;l.length<n&&u<m;){u++;let p=t[Math.floor(a()*t.length)],h=St(p,s,e,r,a);d.has(h.key)||(d.add(h.key),l.push(h))}return{problems:l,meta:{uniquePoolSize:1/0,repeated:!1,operations:t,min:s,max:e}}}var W=class extends HTMLElement{static get observedAttributes(){return["a","b","symbol","answer","layout","show-answer"]}attributeChangedCallback(i,t,s){t!==s&&this.isConnected&&this.render()}connectedCallback(){this.render()}render(){var a,c,l,d;let i=(a=this.getAttribute("a"))!=null?a:"0",t=(c=this.getAttribute("b"))!=null?c:"0",s=(l=this.getAttribute("symbol"))!=null?l:"+",e=(d=this.getAttribute("answer"))!=null?d:"",n=this.getAttribute("layout")==="horizontal"?"horizontal":"vertical",r=this.hasAttribute("show-answer");if(this.setAttribute("data-layout",n),n==="horizontal"){this.innerHTML=`
				<div class="mp-inner mp-horizontal ${r?"is-answer":""}">
					<span class="mp-operand">${i}</span>
					<span class="mp-operator" aria-hidden="true">${s}</span>
					<span class="mp-operand">${t}</span>
					<span class="mp-equals" aria-hidden="true">=</span>
					<span class="mp-answer-line">${r?`<span class="mp-answer">${e}</span>`:""}</span>
				</div>
			`;return}this.innerHTML=`
			<div class="mp-inner mp-vertical ${r?"is-answer":""}">
				<div class="mp-top">${i}</div>
				<div class="mp-bottom">
					<span class="mp-operator" aria-hidden="true">${s}</span>
					<span class="mp-bottom-num">${t}</span>
				</div>
				<div class="mp-answer-space">
					${r?`<span class="mp-answer">${e}</span>`:""}
				</div>
			</div>
		`}};customElements.get("mathabunga-problem")||customElements.define("mathabunga-problem",W);var z=class extends HTMLElement{constructor(){super(),this._state=null}setState(i){this._state=i,this.render()}connectedCallback(){this._state&&this.render()}getTitle(i){return!i||i.length===0?"Math Practice":i.length===4?"Mixed Math Facts":i.map(t=>{var s;return((s=L[t])==null?void 0:s.label)||t}).join(" & ")}chunkProblems(i,t){let s=[];for(let e=0;e<i.length;e+=t)s.push(i.slice(e,e+t));return s}renderPage({problems:i,pageIndex:t,totalPages:s,isAnswerKey:e,layout:n,preset:r,paper:a,showHeader:c,title:l,rangeLabel:d}){let u=t===0?`
			<header class="ws-page-header">
				<div class="ws-page-title-row">
					<h2 class="ws-page-title">${l}${e?" \u2014 Answer Key":""}</h2>
					<span class="ws-page-meta">${d}</span>
				</div>
				${c&&!e?`
				<div class="ws-student-fields">
					<span class="ws-field ws-field-name">Name: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-date">Date: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-score">Score: <span class="ws-line"></span> / ${this._state.problems.length}</span>
				</div>`:""}
			</header>`:`
			<header class="ws-page-header ws-page-header-cont">
				<span class="ws-page-title">${l}${e?" \u2014 Answer Key":""}</span>
				<span class="ws-page-meta">Page ${t+1} of ${s}</span>
			</header>`,m=i.map(p=>`
				<div class="ws-cell">
					<mathabunga-problem
						a="${p.a}"
						b="${p.b}"
						symbol="${p.symbol}"
						answer="${p.answer}"
						layout="${n}"
						${e?"show-answer":""}
					></mathabunga-problem>
				</div>`).join("");return`
			<section
				class="worksheet-page ${e?"is-answer-key":""}"
				data-paper="${a}"
				data-layout="${n}"
				data-density="${r.id}"
				style="--ws-cols: ${r.cols}; --ws-rows: ${r.rows};"
			>
				${u}
				<div class="ws-grid">
					${m}
				</div>
				<footer class="ws-page-footer">
					<span>Mathabunga</span>
					<span>${e?"Answer Key \u2022 ":""}Page ${t+1} of ${s}</span>
				</footer>
			</section>
		`}render(){if(!this._state)return;let{problems:i,meta:t,options:s}=this._state,e=s.layout==="horizontal"?"horizontal":"vertical",n=$[e],r=!s.density||s.density==="auto"?C(i.length,e):s.density,a=n[r]||n.standard,c=s.paper==="a4"?"a4":"letter",l=s.showHeader!==!1,d=!!s.answerKey,u=a.cols*a.rows,m=this.chunkProblems(i,u),p=this.getTitle(t.operations),h=`Numbers ${t.min}\u2013${t.max}`,y=m.map((g,w)=>this.renderPage({problems:g,pageIndex:w,totalPages:m.length,isAnswerKey:!1,layout:e,preset:a,paper:c,showHeader:l,title:p,rangeLabel:h})).join(""),f=d?m.map((g,w)=>this.renderPage({problems:g,pageIndex:w,totalPages:m.length,isAnswerKey:!0,layout:e,preset:a,paper:c,showHeader:!1,title:p,rangeLabel:h})).join(""):"";this.innerHTML=`<div class="ws-pages">${y}${f}</div>`}};customElements.get("mathabunga-worksheet")||customElements.define("mathabunga-worksheet",z);var $t="mathabunga-db";var x="profiles",A="sessions",_="facts",Z="mathabunga:active-profile:v1",it="mathabunga:stats-fallback:v1",E={id:"default",name:"Player 1",createdAt:0};function O(o,i=0){let t=0,s=0,e=0,n=0,r=0,a=[];for(let u of o){let m=Math.max(0,Number(u.durationMs)||0);r+=m,u.correct?(t++,e++,e>n&&(n=e)):(s++,e=0,a.push(u))}let c=t+s,l=c>0?Math.round(t/c*100):0,d=c>0?Math.round(r/c):0;return{correct:t,incorrect:s,total:c,accuracy:l,bestStreak:n,avgMs:d,totalMs:Math.max(0,Math.round(i||r)),missed:a}}function tt(o,i,t,s=Date.now()){let e=t.problem,n=`${i}::${e.key}`,r=o||{id:n,profileId:i,key:e.key,operation:e.operation,a:e.a,b:e.b,symbol:e.symbol,answer:e.answer,attempts:0,correct:0,incorrect:0,totalMs:0,avgMs:0,lastSeen:s},a=r.attempts+1,c=r.correct+(t.correct?1:0),l=r.incorrect+(t.correct?0:1),d=r.totalMs+Math.max(0,Math.round(t.durationMs||0));return M(v({},r),{attempts:a,correct:c,incorrect:l,totalMs:d,avgMs:Math.round(d/a),lastSeen:s})}function et(o,i=6){return o.filter(t=>t.incorrect>0).slice().sort((t,s)=>{let e=t.incorrect/Math.max(1,t.attempts),n=s.incorrect/Math.max(1,s.attempts);return n!==e?n-e:s.incorrect!==t.incorrect?s.incorrect-t.incorrect:s.avgMs-t.avgMs}).slice(0,i)}function nt(o,i,t=!1){let s=String(i),e=String(o!=null?o:"").trim();return!e||e==="-"?{ready:!1,correct:!1}:!t&&e.length<s.length?{ready:!1,correct:!1}:{ready:!0,correct:Number(e)===i&&e===s}}function Et(){return typeof indexedDB!="undefined"}function Mt(){return new Promise((o,i)=>{let t=indexedDB.open($t,1);t.onupgradeneeded=()=>{let s=t.result;s.objectStoreNames.contains(x)||s.createObjectStore(x,{keyPath:"id"}),s.objectStoreNames.contains(A)||s.createObjectStore(A,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1}),s.objectStoreNames.contains(_)||s.createObjectStore(_,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1})},t.onsuccess=()=>o(t.result),t.onerror=()=>i(t.error)})}function N(){try{let o=window.localStorage.getItem(it);if(o)return JSON.parse(o)}catch(o){}return{profiles:[E],sessions:[],facts:{}}}function st(o){try{window.localStorage.setItem(it,JSON.stringify(o))}catch(i){}}var D=class{constructor(){this._dbPromise=null}_db(){return b(this,null,function*(){return Et()?(this._dbPromise||(this._dbPromise=Mt().catch(()=>null)),this._dbPromise):null})}getActiveProfileId(){try{return window.localStorage.getItem(Z)||E.id}catch(i){return E.id}}setActiveProfileId(i){try{window.localStorage.setItem(Z,i)}catch(t){}}getProfiles(){return b(this,null,function*(){let i=yield this._db();if(!i){let t=N();return t.profiles.length>0?t.profiles:[E]}return new Promise(t=>{let e=i.transaction(x,"readwrite").objectStore(x),n=e.getAll();n.onsuccess=()=>{let r=n.result||[];r.length===0?(e.put(E),t([E])):(r.sort((a,c)=>a.createdAt-c.createdAt),t(r))},n.onerror=()=>t([E])})})}createProfile(i){return b(this,null,function*(){let t=String(i||"").trim().slice(0,24);if(!t)return null;let s={id:`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:t,createdAt:Date.now()},e=yield this._db();if(!e){let n=N();return n.profiles.push(s),st(n),s}return new Promise((n,r)=>{let a=e.transaction(x,"readwrite");a.objectStore(x).put(s),a.oncomplete=()=>n(s),a.onerror=()=>r(a.error)})})}recordSession(i,t,s){return b(this,null,function*(){let e=Date.now(),n=O(s,t.totalMs),r={id:`s_${e.toString(36)}_${Math.random().toString(36).slice(2,6)}`,profileId:i,createdAt:e,mode:t.mode,operations:t.operations,min:t.min,max:t.max,correct:n.correct,incorrect:n.incorrect,total:n.total,accuracy:n.accuracy,bestStreak:n.bestStreak,avgMs:n.avgMs,totalMs:n.totalMs},a=yield this._db();if(!a){let c=N();c.sessions.push(r);for(let l of s){let d=`${i}::${l.problem.key}`;c.facts[d]=tt(c.facts[d],i,l,e)}return st(c),r}return new Promise((c,l)=>{let d=a.transaction([A,_],"readwrite");d.objectStore(A).put(r);let u=d.objectStore(_),m=new Map,p=[...new Set(s.map(y=>`${i}::${y.problem.key}`))],h=p.length;if(h===0){d.oncomplete=()=>c(r);return}for(let y of p){let f=u.get(y);f.onsuccess=()=>{if(m.set(y,f.result||null),h--,h===0){for(let g of s){let w=`${i}::${g.problem.key}`,P=tt(m.get(w),i,g,e);m.set(w,P)}for(let g of m.values())u.put(g)}}}d.oncomplete=()=>c(r),d.onerror=()=>l(d.error)})})}getProfileOverview(i,t=8){return b(this,null,function*(){let s=yield this._db();if(!s){let e=N(),n=e.sessions.filter(a=>a.profileId===i).sort((a,c)=>c.createdAt-a.createdAt),r=Object.values(e.facts).filter(a=>a.profileId===i);return{recentSessions:n.slice(0,t),totalSessions:n.length,trickyFacts:et(r)}}return new Promise(e=>{let n=s.transaction([A,_],"readonly"),r=n.objectStore(A).index("byProfile").getAll(i),a=n.objectStore(_).index("byProfile").getAll(i);n.oncomplete=()=>{let c=(r.result||[]).sort((d,u)=>u.createdAt-d.createdAt),l=a.result||[];e({recentSessions:c.slice(0,t),totalSessions:c.length,trickyFacts:et(l)})},n.onerror=()=>e({recentSessions:[],totalSessions:0,trickyFacts:[]})})})}};var at={zero:0,oh:0,one:1,won:1,two:2,to:2,too:2,tu:2,three:3,tree:3,free:3,four:4,for:4,fore:4,five:5,six:6,sex:6,sicks:6,seven:7,eight:8,ate:8,ait:8,nine:9,nein:9,ten:10,tin:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19},ot={twenty:20,thirty:30,forty:40,fourty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},xt=new Set(["negative","minus"]),At=new Set(["and","a"]);function rt(o){let i=String(o||"").toLowerCase().replace(/[^a-z\s]/g," ").trim();if(!i)return null;let t=i.split(/\s+/);return t.some(s=>s==="repeat"||s==="again")?"repeat":t.some(s=>s==="skip"||s==="pass")?"skip":t.some(s=>s==="stop"||s==="quit"||s==="finish"||s==="end")?"stop":null}function U(o){if(typeof o=="number"&&Number.isFinite(o))return Math.trunc(o);let i=String(o||"").toLowerCase().replace(/[–—−]/g,"-").trim();if(!i)return null;let t=i.match(/(negative\s+|minus\s+)?(-?\d+)/);if(t){let l=!!t[1],d=parseInt(t[2],10);if(l&&d>0&&(d=-d),Number.isFinite(d))return d}let s=i.replace(/-/g," ").replace(/[^a-z\s]/g," ").trim().split(/\s+/).filter(Boolean);if(s.length===0)return null;let e=!1,n=0,r=0,a=!1;for(let l=0;l<s.length;l++){let d=s[l];if(xt.has(d)&&!a){e=!0;continue}if(!(At.has(d)&&a)){if(Object.prototype.hasOwnProperty.call(at,d)){let u=at[d];a&&n>=10&&n%10===0&&u<10?n+=u:a&&n>0&&n<10&&u>=10?n=n*100+u:n+=u,a=!0;continue}if(Object.prototype.hasOwnProperty.call(ot,d)){let u=ot[d];a&&n>0&&n<10?n=n*100+u:n+=u,a=!0;continue}if(d==="hundred"){n=(a&&n>0?n:1)*100,a=!0;continue}if(d==="thousand"){r+=(a&&n>0?n:1)*1e3,n=0,a=!0;continue}if(a)break}}if(!a)return null;let c=r+n;return e?-c:c}function ct(o){if(!o)return"";let t={addition:"plus",subtraction:"minus",multiplication:"times",division:"divided by"}[o.operation]||"plus";return`${o.a} ${t} ${o.b}`}function J(){let o=typeof window!="undefined",i=o&&(window.SpeechRecognition||window.webkitSpeechRecognition)||null,t=o&&"speechSynthesis"in window&&typeof window.SpeechSynthesisUtterance!="undefined",s=typeof navigator!="undefined"&&"wakeLock"in navigator,e=typeof navigator!="undefined"?navigator.onLine!==!1:!0;return{recognition:!!i,synthesis:t,wakeLock:s,online:e,RecognitionCtor:i}}var R=class{constructor({onTranscript:i,onStatusChange:t,onError:s,onWakeLockChange:e}={}){this.onTranscript=i||(()=>{}),this.onStatusChange=t||(()=>{}),this.onError=s||(()=>{}),this.onWakeLockChange=e||(()=>{}),this.caps=J(),this.recognition=null,this.wakeLock=null,this.active=!1,this.isSpeaking=!1,this.wantListening=!1,this.restartTimer=null,this.speakSafetyTimer=null,this._onVisibilityChange=this._onVisibilityChange.bind(this)}start(){return b(this,arguments,function*({acquireWakeLock:i=!1}={}){this.active=!0,i&&(yield this.requestWakeLock(),document.addEventListener("visibilitychange",this._onVisibilityChange))})}stop(){this.active=!1,this.wantListening=!1,this.isSpeaking=!1,this._clearTimers(),this.stopListening(),this.cancelSpeech(),this.releaseWakeLock(),typeof document!="undefined"&&document.removeEventListener("visibilitychange",this._onVisibilityChange),this.onStatusChange("idle")}_clearTimers(){this.restartTimer&&(window.clearTimeout(this.restartTimer),this.restartTimer=null),this.speakSafetyTimer&&(window.clearTimeout(this.speakSafetyTimer),this.speakSafetyTimer=null)}requestWakeLock(){return b(this,null,function*(){if(!this.caps.wakeLock)return!1;try{return this.wakeLock=yield navigator.wakeLock.request("screen"),this.onWakeLockChange(!0),this.wakeLock.addEventListener("release",()=>{this.onWakeLockChange(!1)}),!0}catch(i){return this.onWakeLockChange(!1),!1}})}releaseWakeLock(){return b(this,null,function*(){if(this.wakeLock){try{yield this.wakeLock.release()}catch(i){}this.wakeLock=null,this.onWakeLockChange(!1)}})}_onVisibilityChange(){return b(this,null,function*(){this.active&&document.visibilityState==="visible"&&!this.wakeLock&&(yield this.requestWakeLock())})}cancelSpeech(){if(this.caps.synthesis)try{window.speechSynthesis.cancel()}catch(i){}}speak(i,{rate:t=1}={}){if(!this.caps.synthesis||!i)return Promise.resolve();let s=this.wantListening;return this.isSpeaking=!0,this._abortRecognitionOnly(),this.onStatusChange("speaking"),new Promise(e=>{this.cancelSpeech();let n=new window.SpeechSynthesisUtterance(i);n.lang="en-US",n.rate=t;let r=!1,a=()=>{r||(r=!0,this.speakSafetyTimer&&(window.clearTimeout(this.speakSafetyTimer),this.speakSafetyTimer=null),this.isSpeaking=!1,window.setTimeout(()=>{this.active&&s&&this.wantListening&&this._beginRecognition(),e()},160))};n.onend=a,n.onerror=a;let c=Math.max(2500,i.length*140);this.speakSafetyTimer=window.setTimeout(a,c);try{window.speechSynthesis.speak(n)}catch(l){a()}})}startListening(){return this.caps.recognition?(this.wantListening=!0,!this.isSpeaking&&this.active&&this._beginRecognition(),!0):(this.onError("unsupported"),!1)}stopListening(){this.wantListening=!1,this.restartTimer&&(window.clearTimeout(this.restartTimer),this.restartTimer=null),this._abortRecognitionOnly()}_abortRecognitionOnly(){if(this.recognition){try{this.recognition.onresult=null,this.recognition.onerror=null,this.recognition.onend=null,this.recognition.abort()}catch(i){}this.recognition=null}}_beginRecognition(){if(!this.active||!this.wantListening||this.isSpeaking||!this.caps.RecognitionCtor)return;this._abortRecognitionOnly();let i=new this.caps.RecognitionCtor;i.lang="en-US",i.continuous=!1,i.interimResults=!0,i.maxAlternatives=3,i.onstart=()=>{this.active&&this.wantListening&&this.onStatusChange("listening")},i.onresult=t=>{if(!this.active||this.isSpeaking)return;let s=t.results[t.results.length-1];if(!s)return;let e=[];for(let n=0;n<s.length;n++)e.push(s[n].transcript);this.onTranscript({transcript:e[0]||"",alternatives:e,isFinal:!!s.isFinal})},i.onerror=t=>{let s=(t==null?void 0:t.error)||"unknown";if(s==="not-allowed"||s==="service-not-allowed"){this.wantListening=!1,this.onStatusChange("error"),this.onError("permission-denied");return}s==="network"&&this.onError("network")},i.onend=()=>{this.recognition=null,this.active&&this.wantListening&&!this.isSpeaking&&(this.restartTimer=window.setTimeout(()=>{this._beginRecognition()},250))},this.recognition=i;try{i.start()}catch(t){this.restartTimer=window.setTimeout(()=>{this._beginRecognition()},400)}}};var Y=class extends HTMLElement{constructor(){super(...arguments);q(this,"_onClick",t=>{let s=t.target.closest("button[data-key]");!s||s.disabled||this.dispatchEvent(new CustomEvent("numpad-input",{bubbles:!0,detail:{value:s.getAttribute("data-key")}}))})}static get observedAttributes(){return["allow-negative","disabled"]}attributeChangedCallback(t,s,e){s!==e&&this.isConnected&&this.render()}connectedCallback(){this.render(),this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick)}render(){let t=this.hasAttribute("allow-negative"),s=this.hasAttribute("disabled")?"disabled":"";this.innerHTML=`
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
		`}};customElements.get("mathabunga-numpad")||customElements.define("mathabunga-numpad",Y);var dt="mathabunga:flashcard-options:v1",F={operations:["addition"],min:0,max:12,allowNegatives:!1,mode:"timer",inputMode:"keyboard",timerSeconds:60,problemCount:20};function _t(){try{let o=window.localStorage.getItem(dt);if(!o)return v({},F);let i=JSON.parse(o);return M(v(v({},F),i),{operations:Array.isArray(i.operations)&&i.operations.length>0?i.operations:F.operations})}catch(o){return v({},F)}}function Pt(o){try{window.localStorage.setItem(dt,JSON.stringify(o))}catch(i){}}function H(o){let i=Math.max(0,Math.round(o/1e3)),t=Math.floor(i/60),s=i%60;return t>0?`${t}:${String(s).padStart(2,"0")}`:`${s}s`}function lt(o){return o?`${(o/1e3).toFixed(1)}s`:"\u2014"}function I(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var G=class extends HTMLElement{constructor(){super();q(this,"_onKeyDown",t=>{this.phase!=="playing"||!this._isVisible()||t.metaKey||t.ctrlKey||t.altKey||(t.key>="0"&&t.key<="9"?(t.preventDefault(),this.handleDigitInput(t.key)):t.key==="Backspace"?(t.preventDefault(),this.handleDigitInput("backspace")):t.key==="-"&&this.options.allowNegatives&&this.options.operations.includes("subtraction")?(t.preventDefault(),this.handleDigitInput("minus")):t.key==="Enter"?(t.preventDefault(),this.submitCurrent(!0)):t.key==="Escape"&&(t.preventDefault(),this.finishSession()))});this.store=new D,this.options=_t(),this.profiles=[],this.activeProfileId=this.store.getActiveProfileId(),this.overview={recentSessions:[],totalSessions:0,trickyFacts:[]},this.phase="setup",this.queue=[],this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.sessionStartMs=0,this.problemStartMs=0,this.timerInterval=null,this.feedbackTimer=null,this.locked=!1,this.lastSummary=null,this.customPool=null,this.voiceStatus="idle",this.voiceError=null,this.wakeLockActive=!1,this.lastTranscript="",this.voice=new R({onTranscript:t=>this._handleVoiceTranscript(t),onStatusChange:t=>{this.voiceStatus=t,this._updateVoiceHUD()},onError:t=>{this.voiceError=t,this._updateVoiceHUD()},onWakeLockChange:t=>{this.wakeLockActive=t,this._updateVoiceHUD()}})}connectedCallback(){return b(this,null,function*(){yield this.loadProfileData(),this.render(),window.addEventListener("keydown",this._onKeyDown)})}disconnectedCallback(){this._clearTimers(),this.voice.stop(),window.removeEventListener("keydown",this._onKeyDown)}loadProfileData(){return b(this,null,function*(){this.profiles=yield this.store.getProfiles(),!this.profiles.some(s=>s.id===this.activeProfileId)&&this.profiles.length>0&&(this.activeProfileId=this.profiles[0].id,this.store.setActiveProfileId(this.activeProfileId)),this.overview=yield this.store.getProfileOverview(this.activeProfileId)})}_clearTimers(){this.timerInterval&&(window.clearInterval(this.timerInterval),this.timerInterval=null),this.feedbackTimer&&(window.clearTimeout(this.feedbackTimer),this.feedbackTimer=null)}_isVisible(){return!this.closest("[hidden]")}startSession(t=null){return b(this,null,function*(){if(this._clearTimers(),this.voice.stop(),this.customPool=t,Array.isArray(t)&&t.length>0)this.queue=t.slice();else{let e=this.options.mode==="count"?this.options.problemCount:60;this.queue=T({operations:this.options.operations,min:this.options.min,max:this.options.max,count:e,allowNegatives:this.options.allowNegatives}).problems}this.phase="playing",this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.locked=!1,this.voiceError=null,this.lastTranscript="",this.sessionStartMs=performance.now(),this.problemStartMs=this.sessionStartMs,this.render(),(this.options.inputMode==="voice"||this.options.inputMode==="audio")&&(yield this.voice.start({acquireWakeLock:this.options.inputMode==="audio"}),this.voice.startListening(),this.options.inputMode==="audio"&&(yield this._speakCurrentProblem())),this.timerInterval=window.setInterval(()=>{this._updateClockHUD()},100)})}_speakCurrentProblem(){return b(this,null,function*(){let t=this._currentProblem();!t||this.phase!=="playing"||(yield this.voice.speak(ct(t)),this.phase==="playing"&&(this.problemStartMs=performance.now()))})}_handleVoiceTranscript({transcript:t,alternatives:s,isFinal:e}){if(this.phase!=="playing"||this.locked)return;let n=this._currentProblem();if(!n)return;this.lastTranscript=t,this._updateVoiceHUD();let r=rt(t);if(r==="repeat"){this._speakCurrentProblem();return}if(r==="skip"){this._recordAndAdvance(!1,"skipped",n);return}if(r==="stop"){this.finishSession();return}for(let a of s){let c=U(a);if(c!==null&&c===n.answer){this.input=String(c),this._updateAnswerDisplay(),this._recordAndAdvance(!0,String(c),n);return}}if(e){let a=U(t);a!==null&&(this.input=String(a),this._updateAnswerDisplay(),this._recordAndAdvance(a===n.answer,String(a),n))}}_recordAndAdvance(t,s,e){if(this.locked||this.phase!=="playing")return;let n=performance.now(),r=Math.round(n-this.problemStartMs);if(this.attempts.push({problem:e,userAnswer:s,correct:t,durationMs:r}),t?(this.correctCount++,this.streak++,this.streak>this.bestStreak&&(this.bestStreak=this.streak)):(this.incorrectCount++,this.streak=0),this.locked=!0,this._showCardFeedback(t,e.answer),this.options.inputMode==="audio"){let c=t?"Correct":`The answer is ${e.answer}`;this.voice.speak(c,{rate:1.1}).then(()=>{this.phase==="playing"&&this._advanceProblem()});return}let a=t?180:900;this.feedbackTimer=window.setTimeout(()=>{this._advanceProblem()},a)}_currentProblem(){return this.queue[this.currentIndex]||null}_ensureQueueSupply(){if(this.options.mode==="timer"&&!this.customPool&&this.currentIndex>=this.queue.length-5){let t=T({operations:this.options.operations,min:this.options.min,max:this.options.max,count:40,allowNegatives:this.options.allowNegatives}).problems;this.queue.push(...t)}}handleDigitInput(t){if(this.phase!=="playing"||this.locked)return;let s=this._currentProblem();if(!s)return;if(t==="backspace"){this.input=this.input.slice(0,-1),this._updateAnswerDisplay();return}if(t==="minus"){this.input=this.input.startsWith("-")?this.input.slice(1):`-${this.input}`,this._updateAnswerDisplay();return}let e=Math.max(String(s.answer).length,4);this.input.length>=e||(this.input+=t,this._updateAnswerDisplay(),this.submitCurrent(!1))}submitCurrent(t=!1){if(this.locked||this.phase!=="playing")return;let s=this._currentProblem();if(!s)return;let e=nt(this.input,s.answer,t);e.ready&&this._recordAndAdvance(e.correct,this.input,s)}_advanceProblem(){if(this.locked=!1,this.input="",this.lastTranscript="",this.currentIndex++,(this.options.mode==="count"||this.customPool)&&this.currentIndex>=this.queue.length){this.finishSession();return}this._ensureQueueSupply(),this.problemStartMs=performance.now(),this._renderPlayingCard(),this._updateStatsHUD(),this._updateVoiceHUD(),this.options.inputMode==="audio"&&this._speakCurrentProblem()}finishSession(){return b(this,null,function*(){if(this.phase!=="playing")return;this._clearTimers(),this.voice.stop();let t=Math.round(performance.now()-this.sessionStartMs);this.lastSummary=O(this.attempts,t),this.phase="summary",this.attempts.length>0&&(yield this.store.recordSession(this.activeProfileId,{mode:this.customPool?"practice":this.options.mode,operations:this.options.operations,min:this.options.min,max:this.options.max,totalMs:t},this.attempts),yield this.loadProfileData()),this.render()})}_updateVoiceHUD(){let t=this.querySelector("[data-fc-voice-status]"),s=this.querySelector("[data-fc-transcript]"),e=this.querySelector("[data-fc-wakelock]");t&&(t.className="fc-voice-pill",this.voiceError==="permission-denied"?(t.textContent="\u{1F3A4} Mic blocked \u2014 use keyboard or pad",t.classList.add("is-error")):this.voiceError==="unsupported"?(t.textContent="\u{1F3A4} Voice unsupported in this browser \u2014 use keyboard or pad",t.classList.add("is-error")):this.voiceError==="network"?(t.textContent="\u{1F3A4} Offline or voice network error \u2014 retrying\u2026",t.classList.add("is-warn")):this.voiceStatus==="speaking"?(t.textContent="\u{1F50A} Reading problem\u2026",t.classList.add("is-speaking")):this.voiceStatus==="listening"?(t.textContent="\u{1F3A4} Listening\u2026",t.classList.add("is-listening")):t.textContent="\u{1F3A4} Starting microphone\u2026"),s&&(s.textContent=this.lastTranscript?`Heard: \u201C${this.lastTranscript}\u201D`:"\xA0"),e&&(e.hidden=!this.wakeLockActive)}_updateClockHUD(){let t=performance.now()-this.sessionStartMs,s=this.querySelector("[data-fc-clock]"),e=this.querySelector("[data-fc-progress]");if(this.options.mode==="timer"&&!this.customPool){let n=this.options.timerSeconds*1e3,r=Math.max(0,n-t);if(s&&(s.textContent=H(r),s.classList.toggle("is-urgent",r<=1e4)),e){let a=Math.max(0,Math.min(100,r/n*100));e.style.width=`${a}%`}r<=0&&this.finishSession()}else if(s&&(s.textContent=H(t)),e){let n=Math.min(100,this.currentIndex/Math.max(1,this.queue.length)*100);e.style.width=`${n}%`}}_updateStatsHUD(){let t=this.querySelector("[data-fc-right]"),s=this.querySelector("[data-fc-wrong]"),e=this.querySelector("[data-fc-streak]"),n=this.querySelector("[data-fc-count]");t&&(t.textContent=String(this.correctCount)),s&&(s.textContent=String(this.incorrectCount)),e&&(e.textContent=String(this.streak)),n&&(n.textContent=`${Math.min(this.currentIndex+1,this.queue.length)} / ${this.queue.length}`)}_updateAnswerDisplay(){let t=this.querySelector("[data-fc-input]");t&&(t.textContent=this.input||"\xA0")}_showCardFeedback(t,s){let e=this.querySelector("[data-fc-card]"),n=this.querySelector("[data-fc-feedback]");e&&(e.classList.remove("is-correct","is-wrong"),e.classList.add(t?"is-correct":"is-wrong")),n&&(n.textContent=t?"Nice!":`Answer: ${s}`,n.classList.toggle("is-wrong",!t),n.classList.toggle("is-correct",t)),this._updateStatsHUD()}_renderPlayingCard(){let t=this._currentProblem(),s=this.querySelector("[data-fc-card]"),e=this.querySelector("[data-fc-equation]"),n=this.querySelector("[data-fc-feedback]");s&&s.classList.remove("is-correct","is-wrong"),e&&t&&(e.innerHTML=`
				<span class="fc-operand">${t.a}</span>
				<span class="fc-symbol">${t.symbol}</span>
				<span class="fc-operand">${t.b}</span>
			`),n&&(n.textContent="\xA0",n.classList.remove("is-correct","is-wrong")),this._updateAnswerDisplay()}render(){this.phase==="playing"?this.renderPlaying():this.phase==="summary"?this.renderSummary():this.renderSetup()}renderSetup(){let t=this.profiles.find(u=>u.id===this.activeProfileId)||this.profiles[0],s=this.options.operations.includes("subtraction"),e=this.options.mode==="timer",n=this.options.inputMode||"keyboard",r=J(),a=r.recognition?r.online?"":"You appear to be offline \u2014 browser voice recognition may require an internet connection.":"Voice recognition is not supported in this browser (try Chrome, Edge, or Safari). Keyboard & pad still work.",c=this.profiles.map(u=>`<option value="${I(u.id)}" ${u.id===this.activeProfileId?"selected":""}>${I(u.name)}</option>`).join(""),l=this.overview.trickyFacts.length>0?`
				<div class="fc-tricky-list">
					${this.overview.trickyFacts.map(u=>`
						<span class="fc-tricky-pill">
							${u.a} ${u.symbol} ${u.b} = <strong>${u.answer}</strong>
							<small>(${u.correct}/${u.attempts})</small>
						</span>`).join("")}
				</div>
				<button type="button" class="btn btn-secondary fc-practice-tricky-btn" data-fc-practice-tricky>
					Practice Tricky Facts
				</button>`:'<p class="fc-muted">No tricky facts yet \u2014 complete a session to track mastery.</p>',d=this.overview.recentSessions.length>0?`
				<ul class="fc-history-list">
					${this.overview.recentSessions.slice(0,5).map(u=>`
							<li class="fc-history-item">
								<span class="fc-history-ops">${(u.operations||[]).map(p=>{var h;return((h=L[p])==null?void 0:h.symbol)||p}).join(" ")} <small>(${u.min}\u2013${u.max})</small></span>
								<span class="fc-history-score">${u.correct}/${u.total} (${u.accuracy}%)</span>
								<span class="fc-history-meta">\u{1F525} ${u.bestStreak} \u2022 ${lt(u.avgMs)}/q</span>
							</li>`).join("")}
				</ul>`:`<p class="fc-muted">No sessions recorded for ${I((t==null?void 0:t.name)||"Player 1")} yet.</p>`;this.innerHTML=`
			<div class="fc-setup-layout">
				<div class="fc-card fc-setup-card">
					<div class="fc-profile-bar">
						<label class="fc-profile-select-wrap">
							<span class="ws-legend">Player</span>
							<select data-fc-profile>${c}</select>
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

						<fieldset class="ws-group">
							<legend class="ws-legend">Input &amp; Audio</legend>
							<div class="fc-input-modes">
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="keyboard" ${n==="keyboard"?"checked":""} />
									<span>\u2328\uFE0F Keyboard &amp; Pad</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="voice" ${n==="voice"?"checked":""} ${r.recognition?"":"disabled"} />
									<span>\u{1F3A4} Voice Input</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="inputMode" value="audio" ${n==="audio"?"checked":""} ${r.recognition&&r.synthesis?"":"disabled"} />
									<span>\u{1F50A} Pure Audio (Driving)</span>
								</label>
							</div>
							${a?`<p class="ws-help fc-voice-note">${a}</p>`:'<p class="ws-help">Pure Audio reads problems aloud, keeps your screen awake, and listens for answers or \u201Crepeat\u201D, \u201Cskip\u201D, \u201Cstop\u201D.</p>'}
						</fieldset>

						<button type="submit" class="btn btn-primary fc-start-btn">
							Start Flash Cards
						</button>
					</form>
				</div>

				<div class="fc-stats-column">
					<div class="fc-card">
						<h2 class="fc-card-heading">Tricky Facts \u2014 ${I((t==null?void 0:t.name)||"Player 1")}</h2>
						${l}
					</div>
					<div class="fc-card">
						<h2 class="fc-card-heading">Recent Sessions</h2>
						${d}
					</div>
				</div>
			</div>
		`,this._bindSetupEvents()}_bindSetupEvents(){let t=this.querySelector("[data-fc-profile]"),s=this.querySelector("[data-fc-add-profile]"),e=this.querySelector("[data-fc-form]"),n=this.querySelector("[data-fc-practice-tricky]");if(t&&t.addEventListener("change",()=>b(this,null,function*(){this.activeProfileId=t.value,this.store.setActiveProfileId(this.activeProfileId),yield this.loadProfileData(),this.render()})),s&&s.addEventListener("submit",a=>b(this,null,function*(){a.preventDefault();let c=s.elements.profileName,l=yield this.store.createProfile(c.value);l&&(this.activeProfileId=l.id,this.store.setActiveProfileId(l.id),yield this.loadProfileData(),this.render())})),n&&n.addEventListener("click",()=>{let a=this.overview.trickyFacts.map(c=>({operation:c.operation,symbol:c.symbol,a:c.a,b:c.b,answer:c.answer,key:c.key}));a.length>0&&this.startSession(a)}),!e)return;let r=()=>{var p;let a=Array.from(e.querySelectorAll('input[name="operations"]:checked')).map(h=>h.value),c=(p=e.elements.inputMode)==null?void 0:p.value,l=c==="voice"||c==="audio"?c:"keyboard";this.options={operations:a.length>0?a:["addition"],min:Math.max(0,parseInt(e.elements.min.value,10)||0),max:Math.max(0,parseInt(e.elements.max.value,10)||0),allowNegatives:e.elements.allowNegatives.checked,mode:e.elements.mode.value==="count"?"count":"timer",inputMode:l,timerSeconds:Math.max(10,Math.min(600,parseInt(e.elements.timerSeconds.value,10)||60)),problemCount:Math.max(5,Math.min(200,parseInt(e.elements.problemCount.value,10)||20))},Pt(this.options);let d=e.querySelector("[data-fc-negatives-row]");d&&(d.hidden=!this.options.operations.includes("subtraction"));let u=e.querySelector("[data-fc-timer-opts]"),m=e.querySelector("[data-fc-count-opts]");u&&m&&(u.hidden=this.options.mode!=="timer",m.hidden=this.options.mode!=="count")};e.querySelectorAll('input[name="operations"]').forEach(a=>{a.addEventListener("change",()=>{e.querySelectorAll('input[name="operations"]:checked').length===0&&(a.checked=!0)})}),e.querySelectorAll("[data-fc-time]").forEach(a=>{a.addEventListener("click",()=>{e.elements.timerSeconds.value=a.getAttribute("data-fc-time"),r()})}),e.querySelectorAll("[data-fc-count]").forEach(a=>{a.addEventListener("click",()=>{e.elements.problemCount.value=a.getAttribute("data-fc-count"),r()})}),e.addEventListener("change",r),e.addEventListener("submit",a=>{a.preventDefault(),r(),this.startSession()})}renderPlaying(){let t=this.options.mode==="timer"&&!this.customPool,s=this.options.allowNegatives&&this.options.operations.includes("subtraction"),e=this.options.inputMode||"keyboard",n=e==="audio",r=e==="voice"||n;this.innerHTML=`
			<div class="fc-play-shell ${n?"is-pure-audio":""}">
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

				${r?`
				<div class="fc-voice-bar">
					<span class="fc-voice-pill" data-fc-voice-status>\u{1F3A4} Starting microphone\u2026</span>
					<span class="fc-wakelock-badge" data-fc-wakelock hidden>\u2600 Screen Awake</span>
				</div>`:""}

				<div class="fc-stage-card ${n?"is-audio-card":""}" data-fc-card>
					<div class="fc-equation" data-fc-equation></div>
					<div class="fc-answer-box" data-fc-input aria-live="polite">&nbsp;</div>
					<div class="fc-feedback" data-fc-feedback aria-live="assertive">&nbsp;</div>
					${r?'<div class="fc-transcript" data-fc-transcript>&nbsp;</div>':""}
				</div>

				${n?`
				<div class="fc-audio-controls">
					<button type="button" class="btn btn-secondary fc-audio-btn" data-fc-repeat>
						\u{1F501} Repeat
					</button>
					<button type="button" class="btn btn-secondary fc-audio-btn" data-fc-skip>
						\u23ED Skip
					</button>
				</div>
				<p class="fc-tip">Speak your answer aloud, or say \u201Crepeat\u201D, \u201Cskip\u201D, or \u201Cstop\u201D.</p>`:`
				<mathabunga-numpad
					data-fc-numpad
					${s?"allow-negative":""}
				></mathabunga-numpad>
				<p class="fc-tip">${r?"Speak your answer aloud, or use the keyboard / pad anytime.":"Type on your keyboard or tap the pad \u2014 answers submit automatically."}</p>`}
			</div>
		`,this._renderPlayingCard(),this._updateStatsHUD(),r&&this._updateVoiceHUD();let a=this.querySelector("[data-fc-end]");a&&a.addEventListener("click",()=>this.finishSession());let c=this.querySelector("[data-fc-repeat]");c&&c.addEventListener("click",()=>this._speakCurrentProblem());let l=this.querySelector("[data-fc-skip]");l&&l.addEventListener("click",()=>{let u=this._currentProblem();u&&this._recordAndAdvance(!1,"skipped",u)});let d=this.querySelector("[data-fc-numpad]");d&&d.addEventListener("numpad-input",u=>{this.handleDigitInput(u.detail.value)})}renderSummary(){let t=this.lastSummary||O([],0),s=t.missed.length>0?`
				<div class="fc-missed-section">
					<h2 class="fc-card-heading">Facts to Review (${t.missed.length})</h2>
					<ul class="fc-missed-list">
						${t.missed.map(a=>`
							<li>
								<span class="fc-missed-eq">${a.problem.a} ${a.problem.symbol} ${a.problem.b} = <strong>${a.problem.answer}</strong></span>
								<span class="fc-missed-you">You answered ${I(a.userAnswer)}</span>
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
							<span class="fc-metric-val">${lt(t.avgMs)}</span>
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
		`;let e=this.querySelector("[data-fc-again]"),n=this.querySelector("[data-fc-retry-missed]"),r=this.querySelector("[data-fc-setup]");e&&e.addEventListener("click",()=>this.startSession()),n&&n.addEventListener("click",()=>{let a=[],c=new Set;for(let l of t.missed)c.has(l.problem.key)||(c.add(l.problem.key),a.push(l.problem));this.startSession(a)}),r&&r.addEventListener("click",()=>{this.phase="setup",this.render()})}};customElements.get("mathabunga-flashcards")||customElements.define("mathabunga-flashcards",G);var pt="mathabunga:worksheet-options:v1",B={operations:["addition"],min:0,max:12,count:25,layout:"vertical",density:"auto",paper:"letter",allowNegatives:!1,showHeader:!0,answerKey:!0};function Lt(){try{let o=window.localStorage.getItem(pt);if(!o)return v({},B);let i=JSON.parse(o);return M(v(v({},B),i),{operations:Array.isArray(i.operations)&&i.operations.length>0?i.operations:B.operations})}catch(o){return v({},B)}}function ut(o){try{window.localStorage.setItem(pt,JSON.stringify(o))}catch(i){}}function Ct(o){let i=document.getElementById("mathabunga-page-rule");i||(i=document.createElement("style"),i.id="mathabunga-page-rule",document.head.appendChild(i));let t=o==="a4"?"A4 portrait":"letter portrait";i.textContent=`@page { size: ${t}; margin: 0.4in; }`}function Tt(){let o=document.querySelectorAll("[data-view-target]"),i=document.querySelectorAll("[data-view-panel]");o.forEach(t=>{t.addEventListener("click",()=>{var e;let s=t.getAttribute("data-view-target");if(o.forEach(n=>{let r=n===t;n.classList.toggle("is-active",r),n.setAttribute("aria-selected",String(r))}),i.forEach(n=>{let r=n.getAttribute("data-view-panel")===s;n.hidden=!r}),s!=="flashcards"){let n=document.querySelector("mathabunga-flashcards");n&&typeof((e=n.voice)==null?void 0:e.stop)=="function"&&n.voice.stop()}})})}function It(){let o=document.getElementById("worksheet-form"),i=document.getElementById("worksheet-preview"),t=document.getElementById("worksheet-summary"),s=document.getElementById("ws-density"),e=document.getElementById("ws-negatives-row"),n=document.getElementById("ws-shuffle"),r=document.getElementById("ws-print");if(!o||!i)return;let a=Lt();function c(p,h,y){var Q;let f=$[p]||$.vertical,g=C(y,p),w=((Q=f[g])==null?void 0:Q.label)||"",P=`<option value="auto" ${h==="auto"?"selected":""}>Auto \u2014 ${w}</option>`,V=Object.values(f).map(j=>`<option value="${j.id}" ${j.id===h?"selected":""}>${j.label}</option>`).join("");s.innerHTML=P+V}function l(){o.querySelectorAll('input[name="operations"]').forEach(p=>{p.checked=a.operations.includes(p.value)}),o.elements.min.value=a.min,o.elements.max.value=a.max,o.elements.count.value=a.count,o.elements.layout.value=a.layout,o.elements.paper.value=a.paper,o.elements.allowNegatives.checked=a.allowNegatives,o.elements.showHeader.checked=a.showHeader,o.elements.answerKey.checked=a.answerKey,c(a.layout,a.density,a.count),d()}function d(){if(!e)return;let p=a.operations.includes("subtraction");e.hidden=!p}function u(){let p=Array.from(o.querySelectorAll('input[name="operations"]:checked')).map(h=>h.value);return{operations:p.length>0?p:["addition"],min:Math.max(0,parseInt(o.elements.min.value,10)||0),max:Math.max(0,parseInt(o.elements.max.value,10)||0),count:Math.max(1,Math.min(500,parseInt(o.elements.count.value,10)||25)),layout:o.elements.layout.value==="horizontal"?"horizontal":"vertical",density:o.elements.density.value||"auto",paper:o.elements.paper.value==="a4"?"a4":"letter",allowNegatives:o.elements.allowNegatives.checked,showHeader:o.elements.showHeader.checked,answerKey:o.elements.answerKey.checked}}function m(){let p=T({operations:a.operations,min:a.min,max:a.max,count:a.count,allowNegatives:a.allowNegatives});if(Ct(a.paper),i.setState({problems:p.problems,meta:p.meta,options:a}),t){let h=$[a.layout],y=a.density==="auto"?C(p.problems.length,a.layout):a.density,f=h[y]||h.standard,g=f.cols*f.rows,w=Math.ceil(p.problems.length/g),P=a.answerKey?` + ${w} answer key`:"",V=p.meta.repeated?` \u2022 Cycling evenly across ${p.meta.uniquePoolSize} unique facts`:"";t.textContent=`${p.problems.length} problems \u2022 ${w} ${w===1?"page":"pages"}${P}${V}`}}o.querySelectorAll('input[name="operations"]').forEach(p=>{p.addEventListener("change",()=>{o.querySelectorAll('input[name="operations"]:checked').length===0&&(p.checked=!0)})}),o.querySelectorAll("[data-count-preset]").forEach(p=>{p.addEventListener("click",()=>{o.elements.count.value=p.getAttribute("data-count-preset"),a=u(),c(a.layout,a.density,a.count),ut(a),m()})}),o.addEventListener("change",p=>{a=u(),(p.target.name==="layout"||p.target.name==="count")&&c(a.layout,a.density,a.count),d(),ut(a),m()}),n&&n.addEventListener("click",()=>{m()}),r&&r.addEventListener("click",()=>{window.print()}),l(),m()}function qt(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}document.addEventListener("DOMContentLoaded",()=>{Tt(),It(),qt()});})();
//# sourceMappingURL=app.src.js.map
