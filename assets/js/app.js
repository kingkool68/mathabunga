(()=>{var q=Object.defineProperty,K=Object.defineProperties;var _=Object.getOwnPropertyDescriptors;var L=Object.getOwnPropertySymbols;var D=Object.prototype.hasOwnProperty,R=Object.prototype.propertyIsEnumerable;var T=(t,a,e)=>a in t?q(t,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[a]=e,E=(t,a)=>{for(var e in a||(a={}))D.call(a,e)&&T(t,e,a[e]);if(L)for(var e of L(a))R.call(a,e)&&T(t,e,a[e]);return t},H=(t,a)=>K(t,_(a));var P={addition:{id:"addition",symbol:"+",label:"Addition"},subtraction:{id:"subtraction",symbol:"\u2212",label:"Subtraction"},multiplication:{id:"multiplication",symbol:"\xD7",label:"Multiplication"},division:{id:"division",symbol:"\xF7",label:"Division"}},F={"+":"addition",addition:"addition","-":"subtraction","\u2212":"subtraction",subtraction:"subtraction","*":"multiplication","\xD7":"multiplication",multiplication:"multiplication","/":"division","\xF7":"division",division:"division"},$={vertical:{large:{id:"large",label:"Large (16/page)",cols:4,rows:4},standard:{id:"standard",label:"Standard (25/page)",cols:5,rows:5},compact:{id:"compact",label:"Compact (40/page)",cols:5,rows:8},drill:{id:"drill",label:"Drill (100/page)",cols:10,rows:10}},horizontal:{large:{id:"large",label:"Large (16/page)",cols:2,rows:8},standard:{id:"standard",label:"Standard (30/page)",cols:3,rows:10},compact:{id:"compact",label:"Compact (48/page)",cols:4,rows:12},drill:{id:"drill",label:"Drill (80/page)",cols:4,rows:20}}};function k(t,a="vertical"){let e=Math.max(1,Math.trunc(Number(t)||25)),o=$[a==="horizontal"?"horizontal":"vertical"],s=r=>o[r].cols*o[r].rows;return e<=s("large")?"large":e<=s("standard")?"standard":e<=s("compact")?"compact":e%s("standard")===0&&e<=s("standard")*3?"standard":e%s("compact")===0&&e<=s("compact")*2?"compact":e<=s("drill")?"drill":e%s("standard")===0?"standard":e%s("compact")===0?"compact":"drill"}function j(t){return typeof t!="string"?null:F[t.trim().toLowerCase()]||null}function W(t,a=Math.random){let e=t.slice();for(let o=e.length-1;o>0;o--){let s=Math.floor(a()*(o+1));[e[o],e[s]]=[e[s],e[o]]}return e}function y(t,a,e,o){let s=P[t];return{operation:t,symbol:s.symbol,a,b:e,answer:o,key:`${t}:${a}:${e}`}}function J(t,a,e,o){let s=[];if(t==="addition")for(let r=a;r<=e;r++)for(let l=a;l<=e;l++)s.push(y("addition",r,l,r+l));else if(t==="multiplication")for(let r=a;r<=e;r++)for(let l=a;l<=e;l++)s.push(y("multiplication",r,l,r*l));else if(t==="subtraction")for(let r=a;r<=e;r++){let l=o?e:r;for(let n=a;n<=l;n++)s.push(y("subtraction",r,n,r-n))}else if(t==="division"){let r=Math.max(1,a),l=Math.max(r,e);for(let n=r;n<=l;n++)for(let u=a;u<=e;u++){let c=n*u;s.push(y("division",c,n,u))}}return s}function v(t,a,e){return Math.floor(e()*(a-t+1))+t}function G(t,a,e,o,s){if(t==="addition"){let c=v(a,e,s),d=v(a,e,s);return y("addition",c,d,c+d)}if(t==="multiplication"){let c=v(a,e,s),d=v(a,e,s);return y("multiplication",c,d,c*d)}if(t==="subtraction"){let c=v(a,e,s),d=v(a,e,s);return!o&&d>c&&([c,d]=[d,c]),y("subtraction",c,d,c-d)}let r=Math.max(1,a),l=Math.max(r,e),n=v(r,l,s),u=v(a,e,s);return y("division",n*u,n,u)}function z(t={}){let a=Array.isArray(t.operations)?t.operations:[t.operations||"addition"],e=[...new Set(a.map(j).filter(Boolean))];e.length===0&&e.push("addition");let o=Number.isFinite(Number(t.min))?Math.trunc(Number(t.min)):0,s=Number.isFinite(Number(t.max))?Math.trunc(Number(t.max)):12;o>s&&([o,s]=[s,o]),o=Math.max(0,o),s=Math.max(o,s);let r=Math.max(1,Math.min(500,Math.trunc(Number(t.count)||25))),l=!!t.allowNegatives,n=typeof t.rng=="function"?t.rng:Math.random;if(s-o+1<=60){let i=[];for(let m of e)i.push(...J(m,o,s,l));let p=[],w=null;for(;p.length<r;){let m=W(i,n);if(m.length>1&&w!==null&&m[0].key===w){let g=1+Math.floor(n()*(m.length-1));[m[0],m[g]]=[m[g],m[0]]}for(let g of m){if(p.length>=r)break;p.push(g),w=g.key}}return{problems:p,meta:{uniquePoolSize:i.length,repeated:r>i.length,operations:e,min:o,max:s}}}let c=[],d=new Set,f=0,h=r*20;for(;c.length<r&&f<h;){f++;let i=e[Math.floor(n()*e.length)],p=G(i,o,s,l,n);d.has(p.key)||(d.add(p.key),c.push(p))}return{problems:c,meta:{uniquePoolSize:1/0,repeated:!1,operations:e,min:o,max:s}}}var O=class extends HTMLElement{static get observedAttributes(){return["a","b","symbol","answer","layout","show-answer"]}attributeChangedCallback(a,e,o){e!==o&&this.isConnected&&this.render()}connectedCallback(){this.render()}render(){var n,u,c,d;let a=(n=this.getAttribute("a"))!=null?n:"0",e=(u=this.getAttribute("b"))!=null?u:"0",o=(c=this.getAttribute("symbol"))!=null?c:"+",s=(d=this.getAttribute("answer"))!=null?d:"",r=this.getAttribute("layout")==="horizontal"?"horizontal":"vertical",l=this.hasAttribute("show-answer");if(this.setAttribute("data-layout",r),r==="horizontal"){this.innerHTML=`
				<div class="mp-inner mp-horizontal ${l?"is-answer":""}">
					<span class="mp-operand">${a}</span>
					<span class="mp-operator" aria-hidden="true">${o}</span>
					<span class="mp-operand">${e}</span>
					<span class="mp-equals" aria-hidden="true">=</span>
					<span class="mp-answer-line">${l?`<span class="mp-answer">${s}</span>`:""}</span>
				</div>
			`;return}this.innerHTML=`
			<div class="mp-inner mp-vertical ${l?"is-answer":""}">
				<div class="mp-top">${a}</div>
				<div class="mp-bottom">
					<span class="mp-operator" aria-hidden="true">${o}</span>
					<span class="mp-bottom-num">${e}</span>
				</div>
				<div class="mp-answer-space">
					${l?`<span class="mp-answer">${s}</span>`:""}
				</div>
			</div>
		`}};customElements.get("mathabunga-problem")||customElements.define("mathabunga-problem",O);var x=class extends HTMLElement{constructor(){super(),this._state=null}setState(a){this._state=a,this.render()}connectedCallback(){this._state&&this.render()}getTitle(a){return!a||a.length===0?"Math Practice":a.length===4?"Mixed Math Facts":a.map(e=>{var o;return((o=P[e])==null?void 0:o.label)||e}).join(" & ")}chunkProblems(a,e){let o=[];for(let s=0;s<a.length;s+=e)o.push(a.slice(s,s+e));return o}renderPage({problems:a,pageIndex:e,totalPages:o,isAnswerKey:s,layout:r,preset:l,paper:n,showHeader:u,title:c,rangeLabel:d}){let f=e===0?`
			<header class="ws-page-header">
				<div class="ws-page-title-row">
					<h2 class="ws-page-title">${c}${s?" \u2014 Answer Key":""}</h2>
					<span class="ws-page-meta">${d}</span>
				</div>
				${u&&!s?`
				<div class="ws-student-fields">
					<span class="ws-field ws-field-name">Name: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-date">Date: <span class="ws-line"></span></span>
					<span class="ws-field ws-field-score">Score: <span class="ws-line"></span> / ${this._state.problems.length}</span>
				</div>`:""}
			</header>`:`
			<header class="ws-page-header ws-page-header-cont">
				<span class="ws-page-title">${c}${s?" \u2014 Answer Key":""}</span>
				<span class="ws-page-meta">Page ${e+1} of ${o}</span>
			</header>`,h=a.map(i=>`
				<div class="ws-cell">
					<mathabunga-problem
						a="${i.a}"
						b="${i.b}"
						symbol="${i.symbol}"
						answer="${i.answer}"
						layout="${r}"
						${s?"show-answer":""}
					></mathabunga-problem>
				</div>`).join("");return`
			<section
				class="worksheet-page ${s?"is-answer-key":""}"
				data-paper="${n}"
				data-layout="${r}"
				data-density="${l.id}"
				style="--ws-cols: ${l.cols}; --ws-rows: ${l.rows};"
			>
				${f}
				<div class="ws-grid">
					${h}
				</div>
				<footer class="ws-page-footer">
					<span>Mathabunga</span>
					<span>${s?"Answer Key \u2022 ":""}Page ${e+1} of ${o}</span>
				</footer>
			</section>
		`}render(){if(!this._state)return;let{problems:a,meta:e,options:o}=this._state,s=o.layout==="horizontal"?"horizontal":"vertical",r=$[s],l=!o.density||o.density==="auto"?k(a.length,s):o.density,n=r[l]||r.standard,u=o.paper==="a4"?"a4":"letter",c=o.showHeader!==!1,d=!!o.answerKey,f=n.cols*n.rows,h=this.chunkProblems(a,f),i=this.getTitle(e.operations),p=`Numbers ${e.min}\u2013${e.max}`,w=h.map((g,b)=>this.renderPage({problems:g,pageIndex:b,totalPages:h.length,isAnswerKey:!1,layout:s,preset:n,paper:u,showHeader:c,title:i,rangeLabel:p})).join(""),m=d?h.map((g,b)=>this.renderPage({problems:g,pageIndex:b,totalPages:h.length,isAnswerKey:!0,layout:s,preset:n,paper:u,showHeader:!1,title:i,rangeLabel:p})).join(""):"";this.innerHTML=`<div class="ws-pages">${w}${m}</div>`}};customElements.get("mathabunga-worksheet")||customElements.define("mathabunga-worksheet",x);var C="mathabunga:worksheet-options:v1",S={operations:["addition"],min:0,max:12,count:25,layout:"vertical",density:"auto",paper:"letter",allowNegatives:!1,showHeader:!0,answerKey:!0};function U(){try{let t=window.localStorage.getItem(C);if(!t)return E({},S);let a=JSON.parse(t);return H(E(E({},S),a),{operations:Array.isArray(a.operations)&&a.operations.length>0?a.operations:S.operations})}catch(t){return E({},S)}}function B(t){try{window.localStorage.setItem(C,JSON.stringify(t))}catch(a){}}function V(t){let a=document.getElementById("mathabunga-page-rule");a||(a=document.createElement("style"),a.id="mathabunga-page-rule",document.head.appendChild(a));let e=t==="a4"?"A4 portrait":"letter portrait";a.textContent=`@page { size: ${e}; margin: 0.4in; }`}function Y(){let t=document.querySelectorAll("[data-view-target]"),a=document.querySelectorAll("[data-view-panel]");t.forEach(e=>{e.addEventListener("click",()=>{let o=e.getAttribute("data-view-target");t.forEach(s=>{let r=s===e;s.classList.toggle("is-active",r),s.setAttribute("aria-selected",String(r))}),a.forEach(s=>{let r=s.getAttribute("data-view-panel")===o;s.hidden=!r})})})}function Q(){let t=document.getElementById("worksheet-form"),a=document.getElementById("worksheet-preview"),e=document.getElementById("worksheet-summary"),o=document.getElementById("ws-density"),s=document.getElementById("ws-negatives-row"),r=document.getElementById("ws-shuffle"),l=document.getElementById("ws-print");if(!t||!a)return;let n=U();function u(i,p,w){var I;let m=$[i]||$.vertical,g=k(w,i),b=((I=m[g])==null?void 0:I.label)||"",M=`<option value="auto" ${p==="auto"?"selected":""}>Auto \u2014 ${b}</option>`,A=Object.values(m).map(N=>`<option value="${N.id}" ${N.id===p?"selected":""}>${N.label}</option>`).join("");o.innerHTML=M+A}function c(){t.querySelectorAll('input[name="operations"]').forEach(i=>{i.checked=n.operations.includes(i.value)}),t.elements.min.value=n.min,t.elements.max.value=n.max,t.elements.count.value=n.count,t.elements.layout.value=n.layout,t.elements.paper.value=n.paper,t.elements.allowNegatives.checked=n.allowNegatives,t.elements.showHeader.checked=n.showHeader,t.elements.answerKey.checked=n.answerKey,u(n.layout,n.density,n.count),d()}function d(){if(!s)return;let i=n.operations.includes("subtraction");s.hidden=!i}function f(){let i=Array.from(t.querySelectorAll('input[name="operations"]:checked')).map(p=>p.value);return{operations:i.length>0?i:["addition"],min:Math.max(0,parseInt(t.elements.min.value,10)||0),max:Math.max(0,parseInt(t.elements.max.value,10)||0),count:Math.max(1,Math.min(500,parseInt(t.elements.count.value,10)||25)),layout:t.elements.layout.value==="horizontal"?"horizontal":"vertical",density:t.elements.density.value||"auto",paper:t.elements.paper.value==="a4"?"a4":"letter",allowNegatives:t.elements.allowNegatives.checked,showHeader:t.elements.showHeader.checked,answerKey:t.elements.answerKey.checked}}function h(){let i=z({operations:n.operations,min:n.min,max:n.max,count:n.count,allowNegatives:n.allowNegatives});if(V(n.paper),a.setState({problems:i.problems,meta:i.meta,options:n}),e){let p=$[n.layout],w=n.density==="auto"?k(i.problems.length,n.layout):n.density,m=p[w]||p.standard,g=m.cols*m.rows,b=Math.ceil(i.problems.length/g),M=n.answerKey?` + ${b} answer key`:"",A=i.meta.repeated?` \u2022 Cycling evenly across ${i.meta.uniquePoolSize} unique facts`:"";e.textContent=`${i.problems.length} problems \u2022 ${b} ${b===1?"page":"pages"}${M}${A}`}}t.querySelectorAll('input[name="operations"]').forEach(i=>{i.addEventListener("change",()=>{t.querySelectorAll('input[name="operations"]:checked').length===0&&(i.checked=!0)})}),t.querySelectorAll("[data-count-preset]").forEach(i=>{i.addEventListener("click",()=>{t.elements.count.value=i.getAttribute("data-count-preset"),n=f(),u(n.layout,n.density,n.count),B(n),h()})}),t.addEventListener("change",i=>{n=f(),(i.target.name==="layout"||i.target.name==="count")&&u(n.layout,n.density,n.count),d(),B(n),h()}),r&&r.addEventListener("click",()=>{h()}),l&&l.addEventListener("click",()=>{window.print()}),c(),h()}function X(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}document.addEventListener("DOMContentLoaded",()=>{Y(),Q(),X()});})();
//# sourceMappingURL=app.src.js.map
