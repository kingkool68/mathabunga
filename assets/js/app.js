(()=>{var bt=Object.defineProperty,yt=Object.defineProperties;var wt=Object.getOwnPropertyDescriptors;var et=Object.getOwnPropertySymbols;var vt=Object.prototype.hasOwnProperty,kt=Object.prototype.propertyIsEnumerable;var K=(o,i,t)=>i in o?bt(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t,v=(o,i)=>{for(var t in i||(i={}))vt.call(i,t)&&K(o,t,i[t]);if(et)for(var t of et(i))kt.call(i,t)&&K(o,t,i[t]);return o},M=(o,i)=>yt(o,wt(i));var N=(o,i,t)=>(K(o,typeof i!="symbol"?i+"":i,t),t);var g=(o,i,t)=>new Promise((e,s)=>{var n=c=>{try{a(t.next(c))}catch(l){s(l)}},r=c=>{try{a(t.throw(c))}catch(l){s(l)}},a=c=>c.done?e(c.value):Promise.resolve(c.value).then(n,r);a((t=t.apply(o,i)).next())});var T={addition:{id:"addition",symbol:"+",label:"Addition"},subtraction:{id:"subtraction",symbol:"\u2212",label:"Subtraction"},multiplication:{id:"multiplication",symbol:"\xD7",label:"Multiplication"},division:{id:"division",symbol:"\xF7",label:"Division"}},St={"+":"addition",addition:"addition","-":"subtraction","\u2212":"subtraction",subtraction:"subtraction","*":"multiplication","\xD7":"multiplication",multiplication:"multiplication","/":"division","\xF7":"division",division:"division"},_={vertical:{large:{id:"large",label:"Large (16/page)",cols:4,rows:4},standard:{id:"standard",label:"Standard (25/page)",cols:5,rows:5},compact:{id:"compact",label:"Compact (40/page)",cols:5,rows:8},drill:{id:"drill",label:"Drill (100/page)",cols:10,rows:10}},horizontal:{large:{id:"large",label:"Large (16/page)",cols:2,rows:8},standard:{id:"standard",label:"Standard (30/page)",cols:3,rows:10},compact:{id:"compact",label:"Compact (48/page)",cols:4,rows:12},drill:{id:"drill",label:"Drill (80/page)",cols:4,rows:20}}};function P(o,i="vertical"){let t=Math.max(1,Math.trunc(Number(o)||25)),e=_[i==="horizontal"?"horizontal":"vertical"],s=n=>e[n].cols*e[n].rows;return t<=s("large")?"large":t<=s("standard")?"standard":t<=s("compact")?"compact":t%s("standard")===0&&t<=s("standard")*3?"standard":t%s("compact")===0&&t<=s("compact")*2?"compact":t<=s("drill")?"drill":t%s("standard")===0?"standard":t%s("compact")===0?"compact":"drill"}function xt(o){return typeof o!="string"?null:St[o.trim().toLowerCase()]||null}function _t(o,i=Math.random){let t=o.slice();for(let e=t.length-1;e>0;e--){let s=Math.floor(i()*(e+1));[t[e],t[s]]=[t[s],t[e]]}return t}function x(o,i,t,e){let s=T[o];return{operation:o,symbol:s.symbol,a:i,b:t,answer:e,key:`${o}:${i}:${t}`}}function $t(o,i,t,e){let s=[];if(o==="addition")for(let n=i;n<=t;n++)for(let r=i;r<=t;r++)s.push(x("addition",n,r,n+r));else if(o==="multiplication")for(let n=i;n<=t;n++)for(let r=i;r<=t;r++)s.push(x("multiplication",n,r,n*r));else if(o==="subtraction")for(let n=i;n<=t;n++){let r=e?t:n;for(let a=i;a<=r;a++)s.push(x("subtraction",n,a,n-a))}else if(o==="division"){let n=Math.max(1,i),r=Math.max(n,t);for(let a=n;a<=r;a++)for(let c=i;c<=t;c++){let l=a*c;s.push(x("division",l,a,c))}}return s}function S(o,i,t){return Math.floor(t()*(i-o+1))+o}function Mt(o,i,t,e,s){if(o==="addition"){let l=S(i,t,s),d=S(i,t,s);return x("addition",l,d,l+d)}if(o==="multiplication"){let l=S(i,t,s),d=S(i,t,s);return x("multiplication",l,d,l*d)}if(o==="subtraction"){let l=S(i,t,s),d=S(i,t,s);return!e&&d>l&&([l,d]=[d,l]),x("subtraction",l,d,l-d)}let n=Math.max(1,i),r=Math.max(n,t),a=S(n,r,s),c=S(i,t,s);return x("division",a*c,a,c)}function q(o={}){let i=Array.isArray(o.operations)?o.operations:[o.operations||"addition"],t=[...new Set(i.map(xt).filter(Boolean))];t.length===0&&t.push("addition");let e=Number.isFinite(Number(o.min))?Math.trunc(Number(o.min)):0,s=Number.isFinite(Number(o.max))?Math.trunc(Number(o.max)):12;e>s&&([e,s]=[s,e]),e=Math.max(0,e),s=Math.max(e,s);let n=Math.max(1,Math.min(500,Math.trunc(Number(o.count)||25))),r=!!o.allowNegatives,a=typeof o.rng=="function"?o.rng:Math.random;if(s-e+1<=60){let p=[];for(let f of t)p.push(...$t(f,e,s,r));let h=[],y=null;for(;h.length<n;){let f=_t(p,a);if(f.length>1&&y!==null&&f[0].key===y){let b=1+Math.floor(a()*(f.length-1));[f[0],f[b]]=[f[b],f[0]]}for(let b of f){if(h.length>=n)break;h.push(b),y=b.key}}return{problems:h,meta:{uniquePoolSize:p.length,repeated:n>p.length,operations:t,min:e,max:s}}}let l=[],d=new Set,u=0,m=n*20;for(;l.length<n&&u<m;){u++;let p=t[Math.floor(a()*t.length)],h=Mt(p,e,s,r,a);d.has(h.key)||(d.add(h.key),l.push(h))}return{problems:l,meta:{uniquePoolSize:1/0,repeated:!1,operations:t,min:e,max:s}}}var st="mathabunga:sound-muted:v1",z=class{constructor(i=null){this._storage=i||(typeof window!="undefined"?window.localStorage:null),this._ctx=null,this._muted=this._loadMuted(),this._ducked=!1}_loadMuted(){var i;try{return((i=this._storage)==null?void 0:i.getItem(st))==="true"}catch(t){return!1}}isMuted(){return this._muted}setMuted(i){var t;this._muted=!!i;try{(t=this._storage)==null||t.setItem(st,String(this._muted))}catch(e){}return this._muted}toggleMute(){return this.setMuted(!this._muted)}setDucked(i){this._ducked=!!i}isDucked(){return this._ducked}getGainScale(){return this._muted?0:this._ducked?.25:1}_ensureContext(){if(this._muted||typeof window=="undefined")return null;let i=window.AudioContext||window.webkitAudioContext;return i?(this._ctx||(this._ctx=new i),this._ctx.state==="suspended"&&this._ctx.resume().catch(()=>{}),this._ctx):null}_tone(i,{type:t="sine",startFreq:e,endFreq:s,start:n,duration:r,gain:a}){let c=this.getGainScale();if(c<=0)return;let l=i.createOscillator(),d=i.createGain();l.type=t,l.frequency.setValueAtTime(e,n),s&&s!==e&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s),n+r);let u=Math.max(.001,a*c);d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(u,n+Math.min(.02,r*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+r),l.connect(d),d.connect(i.destination),l.start(n),l.stop(n+r+.02)}playCorrect(i=1){let t=this._ensureContext();if(!t)return;let e=t.currentTime,s=Math.min(i,10)*14;this._tone(t,{type:"triangle",startFreq:340+s,endFreq:560+s,start:e,duration:.12,gain:.16}),this._tone(t,{type:"sine",startFreq:520+s,endFreq:740+s,start:e+.06,duration:.11,gain:.14})}playStreak(){let i=this._ensureContext();if(!i)return;let t=i.currentTime;[240,320,260,420,560].forEach((s,n)=>{this._tone(i,{type:"triangle",startFreq:s,endFreq:s*1.25,start:t+n*.055,duration:.09,gain:.18})}),this._tone(i,{type:"sawtooth",startFreq:440,endFreq:880,start:t+.28,duration:.2,gain:.09})}playWrong(){let i=this._ensureContext();if(!i)return;let t=i.currentTime;this._tone(i,{type:"triangle",startFreq:310,endFreq:195,start:t,duration:.16,gain:.16}),this._tone(i,{type:"sine",startFreq:210,endFreq:145,start:t+.13,duration:.18,gain:.14})}playComplete(i=100){let t=this._ensureContext();if(!t)return;let e=t.currentTime;(i>=80?[392,494,587,784]:[330,392,494,523]).forEach((n,r)=>{this._tone(t,{type:"triangle",startFreq:n,endFreq:n*1.03,start:e+r*.09,duration:.18,gain:.16})})}},k=new z;var U=class extends HTMLElement{static get observedAttributes(){return["a","b","symbol","answer","layout","show-answer"]}attributeChangedCallback(i,t,e){t!==e&&this.isConnected&&this.render()}connectedCallback(){this.render()}render(){var a,c,l,d;let i=(a=this.getAttribute("a"))!=null?a:"0",t=(c=this.getAttribute("b"))!=null?c:"0",e=(l=this.getAttribute("symbol"))!=null?l:"+",s=(d=this.getAttribute("answer"))!=null?d:"",n=this.getAttribute("layout")==="horizontal"?"horizontal":"vertical",r=this.hasAttribute("show-answer");if(this.setAttribute("data-layout",n),n==="horizontal"){this.innerHTML=`
				<div class="mp-inner mp-horizontal ${r?"is-answer":""}">
					<span class="mp-operand">${i}</span>
					<span class="mp-operator" aria-hidden="true">${e}</span>
					<span class="mp-operand">${t}</span>
					<span class="mp-equals" aria-hidden="true">=</span>
					<span class="mp-answer-line">${r?`<span class="mp-answer">${s}</span>`:""}</span>
				</div>
			`;return}this.innerHTML=`
			<div class="mp-inner mp-vertical ${r?"is-answer":""}">
				<div class="mp-top">${i}</div>
				<div class="mp-bottom">
					<span class="mp-operator" aria-hidden="true">${e}</span>
					<span class="mp-bottom-num">${t}</span>
				</div>
				<div class="mp-answer-space">
					${r?`<span class="mp-answer">${s}</span>`:""}
				</div>
			</div>
		`}};customElements.get("mathabunga-problem")||customElements.define("mathabunga-problem",U);var G=class extends HTMLElement{constructor(){super(),this._state=null}setState(i){this._state=i,this.render()}connectedCallback(){this._state&&this.render()}getTitle(i){return!i||i.length===0?"Math Practice":i.length===4?"Mixed Math Facts":i.map(t=>{var e;return((e=T[t])==null?void 0:e.label)||t}).join(" & ")}chunkProblems(i,t){let e=[];for(let s=0;s<i.length;s+=t)e.push(i.slice(s,s+t));return e}renderPage({problems:i,pageIndex:t,totalPages:e,isAnswerKey:s,layout:n,preset:r,paper:a,showHeader:c,title:l,rangeLabel:d}){let u=t===0?`
			<header class="ws-page-header">
				<div class="ws-page-title-row">
					<h2 class="ws-page-title">${l}${s?" \u2014 Answer Key":""}</h2>
					<span class="ws-page-meta">${d}</span>
				</div>
				${c&&!s?`
				<div class="ws-student-fields">
					<span class="ws-field ws-field-name">Name: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-date">Date: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-score">Score: <span class="ws-line"></span> / ${this._state.problems.length}</span>
				</div>`:""}
			</header>`:`
			<header class="ws-page-header ws-page-header-cont">
				<span class="ws-page-title">${l}${s?" \u2014 Answer Key":""}</span>
				<span class="ws-page-meta">Page ${t+1} of ${e}</span>
			</header>`,m=i.map(p=>`
				<div class="ws-cell">
					<mathabunga-problem
						a="${p.a}"
						b="${p.b}"
						symbol="${p.symbol}"
						answer="${p.answer}"
						layout="${n}"
						${s?"show-answer":""}
					></mathabunga-problem>
				</div>`).join("");return`
			<section
				class="worksheet-page ${s?"is-answer-key":""}"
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
					<span>${s?"Answer Key \u2022 ":""}Page ${t+1} of ${e}</span>
				</footer>
			</section>
		`}render(){if(!this._state)return;let{problems:i,meta:t,options:e}=this._state,s=e.layout==="horizontal"?"horizontal":"vertical",n=_[s],r=!e.density||e.density==="auto"?P(i.length,s):e.density,a=n[r]||n.standard,c=e.paper==="a4"?"a4":"letter",l=e.showHeader!==!1,d=!!e.answerKey,u=a.cols*a.rows,m=this.chunkProblems(i,u),p=this.getTitle(t.operations),h=`Numbers ${t.min}\u2013${t.max}`,y=m.map((b,w)=>this.renderPage({problems:b,pageIndex:w,totalPages:m.length,isAnswerKey:!1,layout:s,preset:a,paper:c,showHeader:l,title:p,rangeLabel:h})).join(""),f=d?m.map((b,w)=>this.renderPage({problems:b,pageIndex:w,totalPages:m.length,isAnswerKey:!0,layout:s,preset:a,paper:c,showHeader:!1,title:p,rangeLabel:h})).join(""):"";this.innerHTML=`<div class="ws-pages">${y}${f}</div>`}};customElements.get("mathabunga-worksheet")||customElements.define("mathabunga-worksheet",G);var Et="mathabunga-db";var E="profiles",A="sessions",C="facts",it="mathabunga:active-profile:v1",rt="mathabunga:stats-fallback:v1",$={id:"default",name:"Player 1",createdAt:0};function R(o,i=0){let t=0,e=0,s=0,n=0,r=0,a=[];for(let u of o){let m=Math.max(0,Number(u.durationMs)||0);r+=m,u.correct?(t++,s++,s>n&&(n=s)):(e++,s=0,a.push(u))}let c=t+e,l=c>0?Math.round(t/c*100):0,d=c>0?Math.round(r/c):0;return{correct:t,incorrect:e,total:c,accuracy:l,bestStreak:n,avgMs:d,totalMs:Math.max(0,Math.round(i||r)),missed:a}}function nt(o,i,t,e=Date.now()){let s=t.problem,n=`${i}::${s.key}`,r=o||{id:n,profileId:i,key:s.key,operation:s.operation,a:s.a,b:s.b,symbol:s.symbol,answer:s.answer,attempts:0,correct:0,incorrect:0,totalMs:0,avgMs:0,lastSeen:e},a=r.attempts+1,c=r.correct+(t.correct?1:0),l=r.incorrect+(t.correct?0:1),d=r.totalMs+Math.max(0,Math.round(t.durationMs||0));return M(v({},r),{attempts:a,correct:c,incorrect:l,totalMs:d,avgMs:Math.round(d/a),lastSeen:e})}function at(o,i=6){return o.filter(t=>t.incorrect>0).slice().sort((t,e)=>{let s=t.incorrect/Math.max(1,t.attempts),n=e.incorrect/Math.max(1,e.attempts);return n!==s?n-s:e.incorrect!==t.incorrect?e.incorrect-t.incorrect:e.avgMs-t.avgMs}).slice(0,i)}function ct(o,i,t=!1){let e=String(i),s=String(o!=null?o:"").trim();return!s||s==="-"?{ready:!1,correct:!1}:!t&&s.length<e.length?{ready:!1,correct:!1}:{ready:!0,correct:Number(s)===i&&s===e}}function At(){return typeof indexedDB!="undefined"}function Ct(){return new Promise((o,i)=>{let t=indexedDB.open(Et,1);t.onupgradeneeded=()=>{let e=t.result;e.objectStoreNames.contains(E)||e.createObjectStore(E,{keyPath:"id"}),e.objectStoreNames.contains(A)||e.createObjectStore(A,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1}),e.objectStoreNames.contains(C)||e.createObjectStore(C,{keyPath:"id"}).createIndex("byProfile","profileId",{unique:!1})},t.onsuccess=()=>o(t.result),t.onerror=()=>i(t.error)})}function O(){try{let o=window.localStorage.getItem(rt);if(o)return JSON.parse(o)}catch(o){}return{profiles:[$],sessions:[],facts:{}}}function ot(o){try{window.localStorage.setItem(rt,JSON.stringify(o))}catch(i){}}var D=class{constructor(){this._dbPromise=null}_db(){return g(this,null,function*(){return At()?(this._dbPromise||(this._dbPromise=Ct().catch(()=>null)),this._dbPromise):null})}getActiveProfileId(){try{return window.localStorage.getItem(it)||$.id}catch(i){return $.id}}setActiveProfileId(i){try{window.localStorage.setItem(it,i)}catch(t){}}getProfiles(){return g(this,null,function*(){let i=yield this._db();if(!i){let t=O();return t.profiles.length>0?t.profiles:[$]}return new Promise(t=>{let s=i.transaction(E,"readwrite").objectStore(E),n=s.getAll();n.onsuccess=()=>{let r=n.result||[];r.length===0?(s.put($),t([$])):(r.sort((a,c)=>a.createdAt-c.createdAt),t(r))},n.onerror=()=>t([$])})})}createProfile(i){return g(this,null,function*(){let t=String(i||"").trim().slice(0,24);if(!t)return null;let e={id:`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:t,createdAt:Date.now()},s=yield this._db();if(!s){let n=O();return n.profiles.push(e),ot(n),e}return new Promise((n,r)=>{let a=s.transaction(E,"readwrite");a.objectStore(E).put(e),a.oncomplete=()=>n(e),a.onerror=()=>r(a.error)})})}recordSession(i,t,e){return g(this,null,function*(){let s=Date.now(),n=R(e,t.totalMs),r={id:`s_${s.toString(36)}_${Math.random().toString(36).slice(2,6)}`,profileId:i,createdAt:s,mode:t.mode,operations:t.operations,min:t.min,max:t.max,correct:n.correct,incorrect:n.incorrect,total:n.total,accuracy:n.accuracy,bestStreak:n.bestStreak,avgMs:n.avgMs,totalMs:n.totalMs},a=yield this._db();if(!a){let c=O();c.sessions.push(r);for(let l of e){let d=`${i}::${l.problem.key}`;c.facts[d]=nt(c.facts[d],i,l,s)}return ot(c),r}return new Promise((c,l)=>{let d=a.transaction([A,C],"readwrite");d.objectStore(A).put(r);let u=d.objectStore(C),m=new Map,p=[...new Set(e.map(y=>`${i}::${y.problem.key}`))],h=p.length;if(h===0){d.oncomplete=()=>c(r);return}for(let y of p){let f=u.get(y);f.onsuccess=()=>{if(m.set(y,f.result||null),h--,h===0){for(let b of e){let w=`${i}::${b.problem.key}`,L=nt(m.get(w),i,b,s);m.set(w,L)}for(let b of m.values())u.put(b)}}}d.oncomplete=()=>c(r),d.onerror=()=>l(d.error)})})}getProfileOverview(i,t=8){return g(this,null,function*(){let e=yield this._db();if(!e){let s=O(),n=s.sessions.filter(a=>a.profileId===i).sort((a,c)=>c.createdAt-a.createdAt),r=Object.values(s.facts).filter(a=>a.profileId===i);return{recentSessions:n.slice(0,t),totalSessions:n.length,trickyFacts:at(r)}}return new Promise(s=>{let n=e.transaction([A,C],"readonly"),r=n.objectStore(A).index("byProfile").getAll(i),a=n.objectStore(C).index("byProfile").getAll(i);n.oncomplete=()=>{let c=(r.result||[]).sort((d,u)=>u.createdAt-d.createdAt),l=a.result||[];s({recentSessions:c.slice(0,t),totalSessions:c.length,trickyFacts:at(l)})},n.onerror=()=>s({recentSessions:[],totalSessions:0,trickyFacts:[]})})})}};var lt={zero:0,oh:0,one:1,won:1,two:2,to:2,too:2,tu:2,three:3,tree:3,free:3,four:4,for:4,fore:4,five:5,six:6,sex:6,sicks:6,seven:7,eight:8,ate:8,ait:8,nine:9,nein:9,ten:10,tin:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19},dt={twenty:20,thirty:30,forty:40,fourty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},Lt=new Set(["negative","minus"]),Tt=new Set(["and","a"]);function ut(o){let i=String(o||"").toLowerCase().replace(/[^a-z\s]/g," ").trim();if(!i)return null;let t=i.split(/\s+/);return t.some(e=>e==="repeat"||e==="again")?"repeat":t.some(e=>e==="skip"||e==="pass")?"skip":t.some(e=>e==="stop"||e==="quit"||e==="finish"||e==="end")?"stop":null}function Y(o){if(typeof o=="number"&&Number.isFinite(o))return Math.trunc(o);let i=String(o||"").toLowerCase().replace(/[–—−]/g,"-").trim();if(!i)return null;let t=i.match(/(negative\s+|minus\s+)?(-?\d+)/);if(t){let l=!!t[1],d=parseInt(t[2],10);if(l&&d>0&&(d=-d),Number.isFinite(d))return d}let e=i.replace(/-/g," ").replace(/[^a-z\s]/g," ").trim().split(/\s+/).filter(Boolean);if(e.length===0)return null;let s=!1,n=0,r=0,a=!1;for(let l=0;l<e.length;l++){let d=e[l];if(Lt.has(d)&&!a){s=!0;continue}if(!(Tt.has(d)&&a)){if(Object.prototype.hasOwnProperty.call(lt,d)){let u=lt[d];a&&n>=10&&n%10===0&&u<10?n+=u:a&&n>0&&n<10&&u>=10?n=n*100+u:n+=u,a=!0;continue}if(Object.prototype.hasOwnProperty.call(dt,d)){let u=dt[d];a&&n>0&&n<10?n=n*100+u:n+=u,a=!0;continue}if(d==="hundred"){n=(a&&n>0?n:1)*100,a=!0;continue}if(d==="thousand"){r+=(a&&n>0?n:1)*1e3,n=0,a=!0;continue}if(a)break}}if(!a)return null;let c=r+n;return s?-c:c}function pt(o){if(!o)return"";let t={addition:"plus",subtraction:"minus",multiplication:"times",division:"divided by"}[o.operation]||"plus";return`${o.a} ${t} ${o.b}`}function J(){let o=typeof window!="undefined",i=o&&(window.SpeechRecognition||window.webkitSpeechRecognition)||null,t=o&&"speechSynthesis"in window&&typeof window.SpeechSynthesisUtterance!="undefined",e=typeof navigator!="undefined"&&"wakeLock"in navigator,s=typeof navigator!="undefined"?navigator.onLine!==!1:!0;return{recognition:!!i,synthesis:t,wakeLock:e,online:s,RecognitionCtor:i}}var F=class{constructor({onTranscript:i,onStatusChange:t,onError:e,onWakeLockChange:s}={}){this.onTranscript=i||(()=>{}),this.onStatusChange=t||(()=>{}),this.onError=e||(()=>{}),this.onWakeLockChange=s||(()=>{}),this.caps=J(),this.recognition=null,this.wakeLock=null,this.active=!1,this.isSpeaking=!1,this.wantListening=!1,this.restartTimer=null,this.speakSafetyTimer=null,this._onVisibilityChange=this._onVisibilityChange.bind(this)}start(){return g(this,arguments,function*({acquireWakeLock:i=!1}={}){this.active=!0,i&&(yield this.requestWakeLock(),document.addEventListener("visibilitychange",this._onVisibilityChange))})}stop(){this.active=!1,this.wantListening=!1,this.isSpeaking=!1,this._clearTimers(),this.stopListening(),this.cancelSpeech(),this.releaseWakeLock(),typeof document!="undefined"&&document.removeEventListener("visibilitychange",this._onVisibilityChange),this.onStatusChange("idle")}_clearTimers(){this.restartTimer&&(window.clearTimeout(this.restartTimer),this.restartTimer=null),this.speakSafetyTimer&&(window.clearTimeout(this.speakSafetyTimer),this.speakSafetyTimer=null)}requestWakeLock(){return g(this,null,function*(){if(!this.caps.wakeLock)return!1;try{return this.wakeLock=yield navigator.wakeLock.request("screen"),this.onWakeLockChange(!0),this.wakeLock.addEventListener("release",()=>{this.onWakeLockChange(!1)}),!0}catch(i){return this.onWakeLockChange(!1),!1}})}releaseWakeLock(){return g(this,null,function*(){if(this.wakeLock){try{yield this.wakeLock.release()}catch(i){}this.wakeLock=null,this.onWakeLockChange(!1)}})}_onVisibilityChange(){return g(this,null,function*(){this.active&&document.visibilityState==="visible"&&!this.wakeLock&&(yield this.requestWakeLock())})}cancelSpeech(){if(this.caps.synthesis)try{window.speechSynthesis.cancel()}catch(i){}}speak(i,{rate:t=1}={}){if(!this.caps.synthesis||!i)return Promise.resolve();let e=this.wantListening;return this.isSpeaking=!0,this._abortRecognitionOnly(),this.onStatusChange("speaking"),new Promise(s=>{this.cancelSpeech();let n=new window.SpeechSynthesisUtterance(i);n.lang="en-US",n.rate=t;let r=!1,a=()=>{r||(r=!0,this.speakSafetyTimer&&(window.clearTimeout(this.speakSafetyTimer),this.speakSafetyTimer=null),this.isSpeaking=!1,window.setTimeout(()=>{this.active&&e&&this.wantListening&&this._beginRecognition(),s()},160))};n.onend=a,n.onerror=a;let c=Math.max(2500,i.length*140);this.speakSafetyTimer=window.setTimeout(a,c);try{window.speechSynthesis.speak(n)}catch(l){a()}})}startListening(){return this.caps.recognition?(this.wantListening=!0,!this.isSpeaking&&this.active&&this._beginRecognition(),!0):(this.onError("unsupported"),!1)}stopListening(){this.wantListening=!1,this.restartTimer&&(window.clearTimeout(this.restartTimer),this.restartTimer=null),this._abortRecognitionOnly()}_abortRecognitionOnly(){if(this.recognition){try{this.recognition.onresult=null,this.recognition.onerror=null,this.recognition.onend=null,this.recognition.abort()}catch(i){}this.recognition=null}}_beginRecognition(){if(!this.active||!this.wantListening||this.isSpeaking||!this.caps.RecognitionCtor)return;this._abortRecognitionOnly();let i=new this.caps.RecognitionCtor;i.lang="en-US",i.continuous=!1,i.interimResults=!0,i.maxAlternatives=3,i.onstart=()=>{this.active&&this.wantListening&&this.onStatusChange("listening")},i.onresult=t=>{if(!this.active||this.isSpeaking)return;let e=t.results[t.results.length-1];if(!e)return;let s=[];for(let n=0;n<e.length;n++)s.push(e[n].transcript);this.onTranscript({transcript:s[0]||"",alternatives:s,isFinal:!!e.isFinal})},i.onerror=t=>{let e=(t==null?void 0:t.error)||"unknown";if(e==="not-allowed"||e==="service-not-allowed"){this.wantListening=!1,this.onStatusChange("error"),this.onError("permission-denied");return}e==="network"&&this.onError("network")},i.onend=()=>{this.recognition=null,this.active&&this.wantListening&&!this.isSpeaking&&(this.restartTimer=window.setTimeout(()=>{this._beginRecognition()},250))},this.recognition=i;try{i.start()}catch(t){this.restartTimer=window.setTimeout(()=>{this._beginRecognition()},400)}}};var Z=class extends HTMLElement{constructor(){super(...arguments);N(this,"_onClick",t=>{let e=t.target.closest("button[data-key]");!e||e.disabled||this.dispatchEvent(new CustomEvent("numpad-input",{bubbles:!0,detail:{value:e.getAttribute("data-key")}}))})}static get observedAttributes(){return["allow-negative","disabled"]}attributeChangedCallback(t,e,s){e!==s&&this.isConnected&&this.render()}connectedCallback(){this.render(),this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick)}render(){let t=this.hasAttribute("allow-negative"),e=this.hasAttribute("disabled")?"disabled":"";this.innerHTML=`
			<div class="numpad-grid" role="group" aria-label="Number pad">
				<button type="button" class="numpad-btn" data-key="1" ${e}>1</button>
				<button type="button" class="numpad-btn" data-key="2" ${e}>2</button>
				<button type="button" class="numpad-btn" data-key="3" ${e}>3</button>
				<button type="button" class="numpad-btn" data-key="4" ${e}>4</button>
				<button type="button" class="numpad-btn" data-key="5" ${e}>5</button>
				<button type="button" class="numpad-btn" data-key="6" ${e}>6</button>
				<button type="button" class="numpad-btn" data-key="7" ${e}>7</button>
				<button type="button" class="numpad-btn" data-key="8" ${e}>8</button>
				<button type="button" class="numpad-btn" data-key="9" ${e}>9</button>
				${t?`<button type="button" class="numpad-btn numpad-btn-alt" data-key="minus" aria-label="Negative sign" ${e}>\u2212</button>`:'<span class="numpad-spacer" aria-hidden="true"></span>'}
				<button type="button" class="numpad-btn" data-key="0" ${e}>0</button>
				<button type="button" class="numpad-btn numpad-btn-alt" data-key="backspace" aria-label="Backspace" ${e}>\u232B</button>
			</div>
		`}};customElements.get("mathabunga-numpad")||customElements.define("mathabunga-numpad",Z);var Pt={idle:"",correct:"GRR-YEAH! \u2605",streak:"RAWR!! \u{1F525}",wrong:"BWAH?!",celebrate:"OOGA-BOOGA!! \u{1F389}"},Q=class extends HTMLElement{constructor(){super(),this._mood="idle",this._resetTimer=null}connectedCallback(){this.render()}disconnectedCallback(){this._resetTimer&&(window.clearTimeout(this._resetTimer),this._resetTimer=null)}react(i="idle",{durationMs:t}={}){this._resetTimer&&(window.clearTimeout(this._resetTimer),this._resetTimer=null),this._mood=i;let e=this.querySelector(".mascot-stage"),s=this.querySelector("[data-mascot-bubble]");if(e&&(e.dataset.mood=i,e.classList.remove("is-pulsing"),e.offsetWidth,i!=="idle"&&e.classList.add("is-pulsing")),s){let n=Pt[i]||"";s.textContent=n,s.hidden=!n}if(i!=="idle"&&i!=="celebrate"){let n=t||(i==="streak"?1100:i==="wrong"?900:500);this._resetTimer=window.setTimeout(()=>{this.react("idle")},n)}}render(){this.innerHTML=`
			<div class="mascot-stage" data-mood="${this._mood}" aria-hidden="true">
				<div class="mascot-bubble" data-mascot-bubble hidden></div>

				<!-- Caveman: wild shaggy hair, big eyebrows, Animal-from-the-Muppets energy -->
				<svg class="mascot-svg mascot-caveman" viewBox="0 0 96 96" width="76" height="76">
					<!-- Wild spiky hair -->
					<path
						class="cm-hair"
						d="M16 44 C10 28, 18 14, 30 18 C34 6, 48 4, 54 14 C64 5, 78 14, 74 28 C86 30, 86 46, 76 52 Z"
						fill="#c2410c"
					/>
					<!-- Leopard-print tunic body -->
					<path d="M26 64 C26 52, 70 52, 70 64 L74 88 L22 88 Z" fill="#f59e0b" />
					<circle cx="38" cy="74" r="3.5" fill="#78350f" />
					<circle cx="56" cy="70" r="3" fill="#78350f" />
					<circle cx="50" cy="81" r="3.5" fill="#78350f" />
					<!-- Face -->
					<circle cx="48" cy="44" r="21" fill="#fdba74" />
					<!-- Wild shaggy beard -->
					<path d="M29 48 C30 66, 66 66, 67 48 C61 55, 35 55, 29 48 Z" fill="#9a3412" />
					<!-- Giant expressive eyes -->
					<circle cx="40" cy="40" r="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
					<circle cx="56" cy="40" r="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
					<circle class="cm-pupil" cx="41" cy="40" r="2.7" fill="#0f172a" />
					<circle class="cm-pupil" cx="55" cy="40" r="2.7" fill="#0f172a" />
					<!-- Thick crazy eyebrows -->
					<path class="cm-brows" d="M31 31 L46 34 M65 31 L50 34" stroke="#7c2d12" stroke-width="4" stroke-linecap="round" />
					<!-- Open goofy mouth -->
					<ellipse class="cm-mouth" cx="48" cy="54" rx="7" ry="4.5" fill="#7f1d1d" />
					<rect x="44" y="50" width="8" height="2.6" rx="1" fill="#ffffff" />
					<!-- Little bone club raised on right -->
					<g class="cm-club">
						<rect x="74" y="42" width="7" height="26" rx="3.5" transform="rotate(18 77 55)" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
						<circle cx="79" cy="41" r="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
						<circle cx="84" cy="44" r="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
					</g>
				</svg>

				<!-- Pet Brontosaurus: friendly long neck, spots, wagging tail -->
				<svg class="mascot-svg mascot-dino" viewBox="0 0 112 96" width="88" height="76">
					<!-- Wagging tail -->
					<path
						class="dino-tail"
						d="M72 72 C88 72, 98 62, 104 52 C100 68, 88 80, 70 80 Z"
						fill="#16a34a"
					/>
					<!-- Legs -->
					<rect x="34" y="72" width="11" height="16" rx="5" fill="#15803d" />
					<rect x="58" y="72" width="11" height="16" rx="5" fill="#15803d" />
					<!-- Round body -->
					<ellipse cx="52" cy="68" rx="24" ry="16" fill="#22c55e" />
					<!-- Belly & playful spots -->
					<ellipse cx="50" cy="74" rx="16" ry="7" fill="#86efac" />
					<circle cx="58" cy="62" r="4" fill="#15803d" />
					<circle cx="46" cy="60" r="3" fill="#15803d" />
					<!-- Long expressive neck & head -->
					<g class="dino-neck">
						<path d="M34 64 C24 52, 22 32, 30 22 L42 26 C36 38, 38 52, 46 62 Z" fill="#22c55e" />
						<ellipse cx="32" cy="22" rx="14" ry="10.5" fill="#22c55e" />
						<!-- Big friendly eye -->
						<circle cx="28" cy="20" r="4.5" fill="#ffffff" stroke="#14532d" stroke-width="1.5" />
						<circle cx="27" cy="20" r="2.2" fill="#0f172a" />
						<!-- Happy grin -->
						<path d="M20 26 Q28 31 36 26" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round" />
					</g>
				</svg>
			</div>
		`}};customElements.get("mathabunga-mascots")||customElements.define("mathabunga-mascots",Q);var mt="mathabunga:flashcard-options:v1",B={operations:["addition"],min:0,max:12,allowNegatives:!1,mode:"timer",inputMode:"keyboard",timerSeconds:60,problemCount:20};function qt(){try{let o=window.localStorage.getItem(mt);if(!o)return v({},B);let i=JSON.parse(o);return M(v(v({},B),i),{operations:Array.isArray(i.operations)&&i.operations.length>0?i.operations:B.operations})}catch(o){return v({},B)}}function It(o){try{window.localStorage.setItem(mt,JSON.stringify(o))}catch(i){}}function H(o){let i=Math.max(0,Math.round(o/1e3)),t=Math.floor(i/60),e=i%60;return t>0?`${t}:${String(e).padStart(2,"0")}`:`${e}s`}function ht(o){return o?`${(o/1e3).toFixed(1)}s`:"\u2014"}function I(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var X=class extends HTMLElement{constructor(){super();N(this,"_onKeyDown",t=>{this.phase!=="playing"||!this._isVisible()||t.metaKey||t.ctrlKey||t.altKey||(t.key>="0"&&t.key<="9"?(t.preventDefault(),this.handleDigitInput(t.key)):t.key==="Backspace"?(t.preventDefault(),this.handleDigitInput("backspace")):t.key==="-"&&this.options.allowNegatives&&this.options.operations.includes("subtraction")?(t.preventDefault(),this.handleDigitInput("minus")):t.key==="Enter"?(t.preventDefault(),this.submitCurrent(!0)):t.key==="Escape"&&(t.preventDefault(),this.finishSession()))});this.store=new D,this.options=qt(),this.profiles=[],this.activeProfileId=this.store.getActiveProfileId(),this.overview={recentSessions:[],totalSessions:0,trickyFacts:[]},this.phase="setup",this.queue=[],this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.sessionStartMs=0,this.problemStartMs=0,this.timerInterval=null,this.feedbackTimer=null,this.locked=!1,this.lastSummary=null,this.customPool=null,this.voiceStatus="idle",this.voiceError=null,this.wakeLockActive=!1,this.lastTranscript="",this.voice=new F({onTranscript:t=>this._handleVoiceTranscript(t),onStatusChange:t=>{this.voiceStatus=t,this._updateVoiceHUD()},onError:t=>{this.voiceError=t,this._updateVoiceHUD()},onWakeLockChange:t=>{this.wakeLockActive=t,this._updateVoiceHUD()}})}connectedCallback(){return g(this,null,function*(){yield this.loadProfileData(),this.render(),window.addEventListener("keydown",this._onKeyDown)})}disconnectedCallback(){this._clearTimers(),this.voice.stop(),window.removeEventListener("keydown",this._onKeyDown)}loadProfileData(){return g(this,null,function*(){this.profiles=yield this.store.getProfiles(),!this.profiles.some(e=>e.id===this.activeProfileId)&&this.profiles.length>0&&(this.activeProfileId=this.profiles[0].id,this.store.setActiveProfileId(this.activeProfileId)),this.overview=yield this.store.getProfileOverview(this.activeProfileId)})}_clearTimers(){this.timerInterval&&(window.clearInterval(this.timerInterval),this.timerInterval=null),this.feedbackTimer&&(window.clearTimeout(this.feedbackTimer),this.feedbackTimer=null)}_isVisible(){return!this.closest("[hidden]")}startSession(t=null){return g(this,null,function*(){if(this._clearTimers(),this.voice.stop(),this.customPool=t,Array.isArray(t)&&t.length>0)this.queue=t.slice();else{let s=this.options.mode==="count"?this.options.problemCount:60;this.queue=q({operations:this.options.operations,min:this.options.min,max:this.options.max,count:s,allowNegatives:this.options.allowNegatives}).problems}this.phase="playing",this.currentIndex=0,this.input="",this.attempts=[],this.streak=0,this.bestStreak=0,this.correctCount=0,this.incorrectCount=0,this.locked=!1,this.voiceError=null,this.lastTranscript="",this.sessionStartMs=performance.now(),this.problemStartMs=this.sessionStartMs,this.render();let e=this.options.inputMode==="voice"||this.options.inputMode==="audio";k.setDucked(this.options.inputMode==="audio"),e&&(yield this.voice.start({acquireWakeLock:this.options.inputMode==="audio"}),this.voice.startListening(),this.options.inputMode==="audio"&&(yield this._speakCurrentProblem())),this.timerInterval=window.setInterval(()=>{this._updateClockHUD()},100)})}_speakCurrentProblem(){return g(this,null,function*(){let t=this._currentProblem();!t||this.phase!=="playing"||(yield this.voice.speak(pt(t)),this.phase==="playing"&&(this.problemStartMs=performance.now()))})}_handleVoiceTranscript({transcript:t,alternatives:e,isFinal:s}){if(this.phase!=="playing"||this.locked)return;let n=this._currentProblem();if(!n)return;this.lastTranscript=t,this._updateVoiceHUD();let r=ut(t);if(r==="repeat"){this._speakCurrentProblem();return}if(r==="skip"){this._recordAndAdvance(!1,"skipped",n);return}if(r==="stop"){this.finishSession();return}for(let a of e){let c=Y(a);if(c!==null&&c===n.answer){this.input=String(c),this._updateAnswerDisplay(),this._recordAndAdvance(!0,String(c),n);return}}if(s){let a=Y(t);a!==null&&(this.input=String(a),this._updateAnswerDisplay(),this._recordAndAdvance(a===n.answer,String(a),n))}}_recordAndAdvance(t,e,s){if(this.locked||this.phase!=="playing")return;let n=performance.now(),r=Math.round(n-this.problemStartMs);this.attempts.push({problem:s,userAnswer:e,correct:t,durationMs:r}),t?(this.correctCount++,this.streak++,this.streak>this.bestStreak&&(this.bestStreak=this.streak)):(this.incorrectCount++,this.streak=0),this.locked=!0,this._showCardFeedback(t,s.answer);let a=this.querySelector("[data-fc-mascots]");if(t){let l=this.streak>0&&this.streak%5===0;a&&a.react(l?"streak":"correct"),l?k.playStreak():k.playCorrect(this.streak)}else a&&a.react("wrong"),k.playWrong();if(this.options.inputMode==="audio"){let l=t?"Correct":`The answer is ${s.answer}`;this.voice.speak(l,{rate:1.1}).then(()=>{this.phase==="playing"&&this._advanceProblem()});return}let c=t?180:900;this.feedbackTimer=window.setTimeout(()=>{this._advanceProblem()},c)}_currentProblem(){return this.queue[this.currentIndex]||null}_ensureQueueSupply(){if(this.options.mode==="timer"&&!this.customPool&&this.currentIndex>=this.queue.length-5){let t=q({operations:this.options.operations,min:this.options.min,max:this.options.max,count:40,allowNegatives:this.options.allowNegatives}).problems;this.queue.push(...t)}}handleDigitInput(t){if(this.phase!=="playing"||this.locked)return;let e=this._currentProblem();if(!e)return;if(t==="backspace"){this.input=this.input.slice(0,-1),this._updateAnswerDisplay();return}if(t==="minus"){this.input=this.input.startsWith("-")?this.input.slice(1):`-${this.input}`,this._updateAnswerDisplay();return}let s=Math.max(String(e.answer).length,4);this.input.length>=s||(this.input+=t,this._updateAnswerDisplay(),this.submitCurrent(!1))}submitCurrent(t=!1){if(this.locked||this.phase!=="playing")return;let e=this._currentProblem();if(!e)return;let s=ct(this.input,e.answer,t);s.ready&&this._recordAndAdvance(s.correct,this.input,e)}_advanceProblem(){if(this.locked=!1,this.input="",this.lastTranscript="",this.currentIndex++,(this.options.mode==="count"||this.customPool)&&this.currentIndex>=this.queue.length){this.finishSession();return}this._ensureQueueSupply(),this.problemStartMs=performance.now(),this._renderPlayingCard(),this._updateStatsHUD(),this._updateVoiceHUD(),this.options.inputMode==="audio"&&this._speakCurrentProblem()}finishSession(){return g(this,null,function*(){if(this.phase!=="playing")return;this._clearTimers(),this.voice.stop(),k.setDucked(!1);let t=Math.round(performance.now()-this.sessionStartMs);this.lastSummary=R(this.attempts,t),this.phase="summary",this.attempts.length>0&&(k.playComplete(this.lastSummary.accuracy),yield this.store.recordSession(this.activeProfileId,{mode:this.customPool?"practice":this.options.mode,operations:this.options.operations,min:this.options.min,max:this.options.max,totalMs:t},this.attempts),yield this.loadProfileData()),this.render()})}_updateVoiceHUD(){let t=this.querySelector("[data-fc-voice-status]"),e=this.querySelector("[data-fc-transcript]"),s=this.querySelector("[data-fc-wakelock]");t&&(t.className="fc-voice-pill",this.voiceError==="permission-denied"?(t.textContent="\u{1F3A4} Mic blocked \u2014 use keyboard or pad",t.classList.add("is-error")):this.voiceError==="unsupported"?(t.textContent="\u{1F3A4} Voice unsupported in this browser \u2014 use keyboard or pad",t.classList.add("is-error")):this.voiceError==="network"?(t.textContent="\u{1F3A4} Offline or voice network error \u2014 retrying\u2026",t.classList.add("is-warn")):this.voiceStatus==="speaking"?(t.textContent="\u{1F50A} Reading problem\u2026",t.classList.add("is-speaking")):this.voiceStatus==="listening"?(t.textContent="\u{1F3A4} Listening\u2026",t.classList.add("is-listening")):t.textContent="\u{1F3A4} Starting microphone\u2026"),e&&(e.textContent=this.lastTranscript?`Heard: \u201C${this.lastTranscript}\u201D`:"\xA0"),s&&(s.hidden=!this.wakeLockActive)}_updateClockHUD(){let t=performance.now()-this.sessionStartMs,e=this.querySelector("[data-fc-clock]"),s=this.querySelector("[data-fc-progress]");if(this.options.mode==="timer"&&!this.customPool){let n=this.options.timerSeconds*1e3,r=Math.max(0,n-t);if(e&&(e.textContent=H(r),e.classList.toggle("is-urgent",r<=1e4)),s){let a=Math.max(0,Math.min(100,r/n*100));s.style.width=`${a}%`}r<=0&&this.finishSession()}else if(e&&(e.textContent=H(t)),s){let n=Math.min(100,this.currentIndex/Math.max(1,this.queue.length)*100);s.style.width=`${n}%`}}_updateStatsHUD(){let t=this.querySelector("[data-fc-right]"),e=this.querySelector("[data-fc-wrong]"),s=this.querySelector("[data-fc-streak]"),n=this.querySelector("[data-fc-count]");t&&(t.textContent=String(this.correctCount)),e&&(e.textContent=String(this.incorrectCount)),s&&(s.textContent=String(this.streak)),n&&(n.textContent=`${Math.min(this.currentIndex+1,this.queue.length)} / ${this.queue.length}`)}_updateAnswerDisplay(){let t=this.querySelector("[data-fc-input]");t&&(t.textContent=this.input||"\xA0")}_showCardFeedback(t,e){let s=this.querySelector("[data-fc-card]"),n=this.querySelector("[data-fc-feedback]");s&&(s.classList.remove("is-correct","is-wrong"),s.classList.add(t?"is-correct":"is-wrong")),n&&(n.textContent=t?"Nice!":`Answer: ${e}`,n.classList.toggle("is-wrong",!t),n.classList.toggle("is-correct",t)),this._updateStatsHUD()}_renderPlayingCard(){let t=this._currentProblem(),e=this.querySelector("[data-fc-card]"),s=this.querySelector("[data-fc-equation]"),n=this.querySelector("[data-fc-feedback]");e&&e.classList.remove("is-correct","is-wrong"),s&&t&&(s.innerHTML=`
				<span class="fc-operand">${t.a}</span>
				<span class="fc-symbol">${t.symbol}</span>
				<span class="fc-operand">${t.b}</span>
			`),n&&(n.textContent="\xA0",n.classList.remove("is-correct","is-wrong")),this._updateAnswerDisplay()}render(){this.phase==="playing"?this.renderPlaying():this.phase==="summary"?this.renderSummary():this.renderSetup()}renderSetup(){let t=this.profiles.find(u=>u.id===this.activeProfileId)||this.profiles[0],e=this.options.operations.includes("subtraction"),s=this.options.mode==="timer",n=this.options.inputMode||"keyboard",r=J(),a=r.recognition?r.online?"":"You appear to be offline \u2014 browser voice recognition may require an internet connection.":"Voice recognition is not supported in this browser (try Chrome, Edge, or Safari). Keyboard & pad still work.",c=this.profiles.map(u=>`<option value="${I(u.id)}" ${u.id===this.activeProfileId?"selected":""}>${I(u.name)}</option>`).join(""),l=this.overview.trickyFacts.length>0?`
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
								<span class="fc-history-ops">${(u.operations||[]).map(p=>{var h;return((h=T[p])==null?void 0:h.symbol)||p}).join(" ")} <small>(${u.min}\u2013${u.max})</small></span>
								<span class="fc-history-score">${u.correct}/${u.total} (${u.accuracy}%)</span>
								<span class="fc-history-meta">\u{1F525} ${u.bestStreak} \u2022 ${ht(u.avgMs)}/q</span>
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
							<label class="ws-toggle" data-fc-negatives-row ${e?"":"hidden"}>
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
									<input type="radio" name="mode" value="timer" ${s?"checked":""} />
									<span>\u23F1 Timed Sprint</span>
								</label>
								<label class="ws-chip">
									<input type="radio" name="mode" value="count" ${s?"":"checked"} />
									<span>\u{1F3AF} Fixed Count</span>
								</label>
							</div>

							<div data-fc-timer-opts ${s?"":"hidden"}>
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

							<div data-fc-count-opts ${s?"hidden":""}>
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
		`,this._bindSetupEvents()}_bindSetupEvents(){let t=this.querySelector("[data-fc-profile]"),e=this.querySelector("[data-fc-add-profile]"),s=this.querySelector("[data-fc-form]"),n=this.querySelector("[data-fc-practice-tricky]");if(t&&t.addEventListener("change",()=>g(this,null,function*(){this.activeProfileId=t.value,this.store.setActiveProfileId(this.activeProfileId),yield this.loadProfileData(),this.render()})),e&&e.addEventListener("submit",a=>g(this,null,function*(){a.preventDefault();let c=e.elements.profileName,l=yield this.store.createProfile(c.value);l&&(this.activeProfileId=l.id,this.store.setActiveProfileId(l.id),yield this.loadProfileData(),this.render())})),n&&n.addEventListener("click",()=>{let a=this.overview.trickyFacts.map(c=>({operation:c.operation,symbol:c.symbol,a:c.a,b:c.b,answer:c.answer,key:c.key}));a.length>0&&this.startSession(a)}),!s)return;let r=()=>{var p;let a=Array.from(s.querySelectorAll('input[name="operations"]:checked')).map(h=>h.value),c=(p=s.elements.inputMode)==null?void 0:p.value,l=c==="voice"||c==="audio"?c:"keyboard";this.options={operations:a.length>0?a:["addition"],min:Math.max(0,parseInt(s.elements.min.value,10)||0),max:Math.max(0,parseInt(s.elements.max.value,10)||0),allowNegatives:s.elements.allowNegatives.checked,mode:s.elements.mode.value==="count"?"count":"timer",inputMode:l,timerSeconds:Math.max(10,Math.min(600,parseInt(s.elements.timerSeconds.value,10)||60)),problemCount:Math.max(5,Math.min(200,parseInt(s.elements.problemCount.value,10)||20))},It(this.options);let d=s.querySelector("[data-fc-negatives-row]");d&&(d.hidden=!this.options.operations.includes("subtraction"));let u=s.querySelector("[data-fc-timer-opts]"),m=s.querySelector("[data-fc-count-opts]");u&&m&&(u.hidden=this.options.mode!=="timer",m.hidden=this.options.mode!=="count")};s.querySelectorAll('input[name="operations"]').forEach(a=>{a.addEventListener("change",()=>{s.querySelectorAll('input[name="operations"]:checked').length===0&&(a.checked=!0)})}),s.querySelectorAll("[data-fc-time]").forEach(a=>{a.addEventListener("click",()=>{s.elements.timerSeconds.value=a.getAttribute("data-fc-time"),r()})}),s.querySelectorAll("[data-fc-count]").forEach(a=>{a.addEventListener("click",()=>{s.elements.problemCount.value=a.getAttribute("data-fc-count"),r()})}),s.addEventListener("change",r),s.addEventListener("submit",a=>{a.preventDefault(),r(),this.startSession()})}renderPlaying(){let t=this.options.mode==="timer"&&!this.customPool,e=this.options.allowNegatives&&this.options.operations.includes("subtraction"),s=this.options.inputMode||"keyboard",n=s==="audio",r=s==="voice"||n;this.innerHTML=`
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

				<mathabunga-mascots data-fc-mascots></mathabunga-mascots>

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
					${e?"allow-negative":""}
				></mathabunga-numpad>
				<p class="fc-tip">${r?"Speak your answer aloud, or use the keyboard / pad anytime.":"Type on your keyboard or tap the pad \u2014 answers submit automatically."}</p>`}
			</div>
		`,this._renderPlayingCard(),this._updateStatsHUD(),r&&this._updateVoiceHUD();let a=this.querySelector("[data-fc-end]");a&&a.addEventListener("click",()=>this.finishSession());let c=this.querySelector("[data-fc-repeat]");c&&c.addEventListener("click",()=>this._speakCurrentProblem());let l=this.querySelector("[data-fc-skip]");l&&l.addEventListener("click",()=>{let u=this._currentProblem();u&&this._recordAndAdvance(!1,"skipped",u)});let d=this.querySelector("[data-fc-numpad]");d&&d.addEventListener("numpad-input",u=>{this.handleDigitInput(u.detail.value)})}renderSummary(){let t=this.lastSummary||R([],0),e=t.missed.length>0?`
				<div class="fc-missed-section">
					<h2 class="fc-card-heading">Facts to Review (${t.missed.length})</h2>
					<ul class="fc-missed-list">
						${t.missed.map(c=>`
							<li>
								<span class="fc-missed-eq">${c.problem.a} ${c.problem.symbol} ${c.problem.b} = <strong>${c.problem.answer}</strong></span>
								<span class="fc-missed-you">You answered ${I(c.userAnswer)}</span>
							</li>`).join("")}
					</ul>
				</div>`:t.total>0?'<p class="fc-perfect">Perfect score \u2014 zero missed facts!</p>':'<p class="fc-muted">Session ended before any problems were answered.</p>';this.innerHTML=`
			<div class="fc-summary-shell">
				<div class="fc-card fc-summary-card">
					<mathabunga-mascots data-fc-summary-mascots></mathabunga-mascots>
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
							<span class="fc-metric-val">${ht(t.avgMs)}</span>
							<span class="fc-metric-label">Avg / Problem</span>
						</div>
						<div class="fc-metric">
							<span class="fc-metric-val">${H(t.totalMs)}</span>
							<span class="fc-metric-label">Total Time</span>
						</div>
					</div>

					${e}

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
		`;let s=this.querySelector("[data-fc-again]"),n=this.querySelector("[data-fc-retry-missed]"),r=this.querySelector("[data-fc-setup]"),a=this.querySelector("[data-fc-summary-mascots]");a&&t.total>0&&a.react("celebrate"),s&&s.addEventListener("click",()=>this.startSession()),n&&n.addEventListener("click",()=>{let c=[],l=new Set;for(let d of t.missed)l.has(d.problem.key)||(l.add(d.problem.key),c.push(d.problem));this.startSession(c)}),r&&r.addEventListener("click",()=>{this.phase="setup",this.render()})}};customElements.get("mathabunga-flashcards")||customElements.define("mathabunga-flashcards",X);var gt="mathabunga:worksheet-options:v1",V={operations:["addition"],min:0,max:12,count:25,layout:"vertical",density:"auto",paper:"letter",allowNegatives:!1,showHeader:!0,answerKey:!0};function Nt(){try{let o=window.localStorage.getItem(gt);if(!o)return v({},V);let i=JSON.parse(o);return M(v(v({},V),i),{operations:Array.isArray(i.operations)&&i.operations.length>0?i.operations:V.operations})}catch(o){return v({},V)}}function ft(o){try{window.localStorage.setItem(gt,JSON.stringify(o))}catch(i){}}function Ot(o){let i=document.getElementById("mathabunga-page-rule");i||(i=document.createElement("style"),i.id="mathabunga-page-rule",document.head.appendChild(i));let t=o==="a4"?"A4 portrait":"letter portrait";i.textContent=`@page { size: ${t}; margin: 0.4in; }`}function Dt(){let o=document.querySelectorAll("[data-view-target]"),i=document.querySelectorAll("[data-view-panel]");o.forEach(t=>{t.addEventListener("click",()=>{var s;let e=t.getAttribute("data-view-target");if(o.forEach(n=>{let r=n===t;n.classList.toggle("is-active",r),n.setAttribute("aria-selected",String(r))}),i.forEach(n=>{let r=n.getAttribute("data-view-panel")===e;n.hidden=!r}),e!=="flashcards"){let n=document.querySelector("mathabunga-flashcards");n&&typeof((s=n.voice)==null?void 0:s.stop)=="function"&&n.voice.stop()}})})}function Rt(){let o=document.getElementById("worksheet-form"),i=document.getElementById("worksheet-preview"),t=document.getElementById("worksheet-summary"),e=document.getElementById("ws-density"),s=document.getElementById("ws-negatives-row"),n=document.getElementById("ws-shuffle"),r=document.getElementById("ws-print");if(!o||!i)return;let a=Nt();function c(p,h,y){var tt;let f=_[p]||_.vertical,b=P(y,p),w=((tt=f[b])==null?void 0:tt.label)||"",L=`<option value="auto" ${h==="auto"?"selected":""}>Auto \u2014 ${w}</option>`,W=Object.values(f).map(j=>`<option value="${j.id}" ${j.id===h?"selected":""}>${j.label}</option>`).join("");e.innerHTML=L+W}function l(){o.querySelectorAll('input[name="operations"]').forEach(p=>{p.checked=a.operations.includes(p.value)}),o.elements.min.value=a.min,o.elements.max.value=a.max,o.elements.count.value=a.count,o.elements.layout.value=a.layout,o.elements.paper.value=a.paper,o.elements.allowNegatives.checked=a.allowNegatives,o.elements.showHeader.checked=a.showHeader,o.elements.answerKey.checked=a.answerKey,c(a.layout,a.density,a.count),d()}function d(){if(!s)return;let p=a.operations.includes("subtraction");s.hidden=!p}function u(){let p=Array.from(o.querySelectorAll('input[name="operations"]:checked')).map(h=>h.value);return{operations:p.length>0?p:["addition"],min:Math.max(0,parseInt(o.elements.min.value,10)||0),max:Math.max(0,parseInt(o.elements.max.value,10)||0),count:Math.max(1,Math.min(500,parseInt(o.elements.count.value,10)||25)),layout:o.elements.layout.value==="horizontal"?"horizontal":"vertical",density:o.elements.density.value||"auto",paper:o.elements.paper.value==="a4"?"a4":"letter",allowNegatives:o.elements.allowNegatives.checked,showHeader:o.elements.showHeader.checked,answerKey:o.elements.answerKey.checked}}function m(){let p=q({operations:a.operations,min:a.min,max:a.max,count:a.count,allowNegatives:a.allowNegatives});if(Ot(a.paper),i.setState({problems:p.problems,meta:p.meta,options:a}),t){let h=_[a.layout],y=a.density==="auto"?P(p.problems.length,a.layout):a.density,f=h[y]||h.standard,b=f.cols*f.rows,w=Math.ceil(p.problems.length/b),L=a.answerKey?` + ${w} answer key`:"",W=p.meta.repeated?` \u2022 Cycling evenly across ${p.meta.uniquePoolSize} unique facts`:"";t.textContent=`${p.problems.length} problems \u2022 ${w} ${w===1?"page":"pages"}${L}${W}`}}o.querySelectorAll('input[name="operations"]').forEach(p=>{p.addEventListener("change",()=>{o.querySelectorAll('input[name="operations"]:checked').length===0&&(p.checked=!0)})}),o.querySelectorAll("[data-count-preset]").forEach(p=>{p.addEventListener("click",()=>{o.elements.count.value=p.getAttribute("data-count-preset"),a=u(),c(a.layout,a.density,a.count),ft(a),m()})}),o.addEventListener("change",p=>{a=u(),(p.target.name==="layout"||p.target.name==="count")&&c(a.layout,a.density,a.count),d(),ft(a),m()}),n&&n.addEventListener("click",()=>{m()}),r&&r.addEventListener("click",()=>{window.print()}),l(),m()}function Ft(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}function Bt(){let o=document.getElementById("app-mute-btn"),i=document.getElementById("app-install-btn"),t=document.getElementById("app-offline-badge");if(o){let e=()=>{let s=k.isMuted();o.textContent=s?"\u{1F507}":"\u{1F50A}",o.setAttribute("aria-pressed",String(s)),o.setAttribute("aria-label",s?"Unmute mascot sounds":"Mute mascot sounds")};e(),o.addEventListener("click",()=>{k.toggleMute(),e()})}if(t){let e=()=>{t.hidden=navigator.onLine!==!1};e(),window.addEventListener("online",e),window.addEventListener("offline",e)}if(i){let e=null;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),e=s,i.hidden=!1}),i.addEventListener("click",()=>g(this,null,function*(){if(e){e.prompt();try{yield e.userChoice}catch(s){}e=null,i.hidden=!0}})),window.addEventListener("appinstalled",()=>{e=null,i.hidden=!0})}}document.addEventListener("DOMContentLoaded",()=>{Dt(),Bt(),Rt(),Ft()});})();
//# sourceMappingURL=app.src.js.map
