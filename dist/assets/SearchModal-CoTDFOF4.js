import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{C as r,E as i,J as a,L as o,_ as s}from"./index-_bmehuSk.js";var c=e(t(),1);function l(e){return Array.isArray?Array.isArray(e):y(e)===`[object Array]`}function u(e){if(typeof e==`string`)return e;if(typeof e==`bigint`)return e.toString();let t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function d(e){return e==null?``:u(e)}function f(e){return typeof e==`string`}function p(e){return typeof e==`number`}function m(e){return e===!0||e===!1||g(e)&&y(e)==`[object Boolean]`}function h(e){return typeof e==`object`}function g(e){return h(e)&&e!==null}function _(e){return e!=null}function v(e){return!e.trim().length}function y(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}var b=`Incorrect 'index' type`,x=`Invalid doc index: must be a non-negative integer within the bounds of the docs array`,S=e=>`Invalid value for key ${e}`,ee=e=>`Pattern length exceeds max of ${e}.`,C=e=>`Missing ${e} property in key`,w=e=>`Property 'weight' in key '${e}' must be a positive integer`,te=`Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.`,T=Object.prototype.hasOwnProperty,ne=class{constructor(e){this._keys=[],this._keyMap={};let t=0;e.forEach(e=>{let n=E(e);this._keys.push(n),this._keyMap[n.id]=n,t+=n.weight}),this._keys.forEach(e=>{e.weight/=t})}get(e){return this._keyMap[e]}keys(){return this._keys}toJSON(){return JSON.stringify(this._keys)}};function E(e){let t=null,n=null,r=null,i=1,a=null;if(f(e)||l(e))r=e,t=D(e),n=O(e);else{if(!T.call(e,`name`))throw Error(C(`name`));let o=e.name;if(r=o,T.call(e,`weight`)&&e.weight!==void 0&&(i=e.weight,i<=0))throw Error(w(O(o)));t=D(o),n=O(o),a=e.getFn??null}return{path:t,id:n,weight:i,src:r,getFn:a}}function D(e){return l(e)?e:e.split(`.`)}function O(e){return l(e)?e.join(`.`):e}function re(e,t){let n=[],r=!1,i=(e,t,a,o)=>{if(_(e)){if(!t[a])n.push(o===void 0?e:{v:e,i:o});else{let s=e[t[a]];if(!_(s))return;if(a===t.length-1&&(f(s)||p(s)||m(s)||typeof s==`bigint`))n.push(o===void 0?d(s):{v:d(s),i:o});else if(l(s)){r=!0;for(let e=0,n=s.length;e<n;e+=1)i(s[e],t,a+1,e)}else t.length&&i(s,t,a+1,o)}}};return i(e,f(t)?t.split(`.`):t,0),r?n:n[0]}var ie={includeMatches:!1,findAllMatches:!1,minMatchCharLength:1},ae={isCaseSensitive:!1,ignoreDiacritics:!1,includeScore:!1,keys:[],shouldSort:!0,sortFn:(e,t)=>e.score===t.score?e.idx<t.idx?-1:1:e.score<t.score?-1:1},oe={location:0,threshold:.6,distance:100},se={useExtendedSearch:!1,useTokenSearch:!1,tokenize:void 0,tokenMatch:`any`,getFn:re,ignoreLocation:!1,ignoreFieldNorm:!1,fieldNormWeight:1},k=Object.freeze({...ae,...ie,...oe,...se});function ce(e){return e>=9&&e<=13||e===32||e===160}function le(e=1,t=3){let n=new Map,r=10**t;return{get(t){let i=0,a=!1;for(let e=0;e<t.length;e++)ce(t.charCodeAt(e))?a=!1:a||=(i++,!0);if(i===0&&(i=1),n.has(i))return n.get(i);let o=Math.round(r/i**(.5*e))/r;return n.set(i,o),o},clear(){n.clear()}}}var A=class{constructor({getFn:e=k.getFn,fieldNormWeight:t=k.fieldNormWeight}={}){this.norm=le(t,3),this.getFn=e,this.isCreated=!1,this.docs=[],this.keys=[],this._keysMap={},this.setIndexRecords()}setSources(e=[]){this.docs=e}setIndexRecords(e=[]){this.records=e}setKeys(e=[]){this.keys=e,this._keysMap={},e.forEach((e,t)=>{this._keysMap[e.id]=t})}create(){if(this.isCreated||!this.docs.length)return;this.isCreated=!0;let e=this.docs.length;this.records=Array(e);let t=0;if(f(this.docs[0]))for(let n=0;n<e;n++){let e=this._createStringRecord(this.docs[n],n);e&&(this.records[t++]=e)}else for(let n=0;n<e;n++)this.records[t++]=this._createObjectRecord(this.docs[n],n);this.records.length=t,this.norm.clear()}add(e,t){if(!Number.isInteger(t)||t<0)throw Error(x);if(f(e)){let n=this._createStringRecord(e,t);return n&&this.records.push(n),n}let n=this._createObjectRecord(e,t);return this.records.push(n),n}removeAt(e){if(!Number.isInteger(e)||e<0)throw Error(x);for(let t=0,n=this.records.length;t<n;t+=1)if(this.records[t].i===e){this.records.splice(t,1);break}for(let t=0,n=this.records.length;t<n;t+=1)this.records[t].i>e&&--this.records[t].i}removeAll(e){let t=new Set;for(let n of e)Number.isInteger(n)&&n>=0&&t.add(n);if(t.size===0)return;this.records=this.records.filter(e=>!t.has(e.i));let n=Array.from(t).sort((e,t)=>e-t);for(let e of this.records){let t=0,r=n.length;for(;t<r;){let i=t+r>>>1;n[i]<e.i?t=i+1:r=i}e.i-=t}}getValueForItemAtKeyId(e,t){return e[this._keysMap[t]]}size(){return this.records.length}_createStringRecord(e,t){return!_(e)||v(e)?null:{v:e,i:t,n:this.norm.get(e)}}_createObjectRecord(e,t){let n={i:t,$:{}};for(let t=0,r=this.keys.length;t<r;t++){let r=this.keys[t],i=r.getFn?r.getFn(e):this.getFn(e,r.path);if(_(i)){if(l(i)){let e=[];for(let t=0,n=i.length;t<n;t+=1){let n=i[t];if(_(n)){if(f(n)){if(!v(n)){let r={v:n,i:t,n:this.norm.get(n)};e.push(r)}}else if(_(n.v)){let t=f(n.v)?n.v:d(n.v);if(!v(t)){let r={v:t,i:n.i,n:this.norm.get(t)};e.push(r)}}}}n.$[t]=e}else if(f(i)&&!v(i)){let e={v:i,n:this.norm.get(i)};n.$[t]=e}}}return n}toJSON(){return{keys:this.keys.map(({getFn:e,...t})=>t),records:this.records}}};function ue(e,t,{getFn:n=k.getFn,fieldNormWeight:r=k.fieldNormWeight}={}){let i=new A({getFn:n,fieldNormWeight:r});return i.setKeys(e.map(E)),i.setSources(t),i.create(),i}function de(e,{getFn:t=k.getFn,fieldNormWeight:n=k.fieldNormWeight}={}){let{keys:r,records:i}=e,a=new A({getFn:t,fieldNormWeight:n});return a.setKeys(r),a.setIndexRecords(i),a}function fe(e=[],t=k.minMatchCharLength){let n=[],r=-1,i=-1,a=0;for(let o=e.length;a<o;a+=1){let o=e[a];o&&r===-1?r=a:!o&&r!==-1&&(i=a-1,i-r+1>=t&&n.push([r,i]),r=-1)}return e[a-1]&&a-r>=t&&n.push([r,a-1]),n}function pe(e,t,n,{location:r=k.location,distance:i=k.distance,threshold:a=k.threshold,findAllMatches:o=k.findAllMatches,minMatchCharLength:s=k.minMatchCharLength,includeMatches:c=k.includeMatches,ignoreLocation:l=k.ignoreLocation}={}){if(t.length>32)throw Error(ee(32));let u=t.length,d=e.length,f=Math.max(0,Math.min(r,d)),p=a,m=f,h=(e,t)=>{let n=e/u;if(l)return n;let r=Math.abs(f-t);return i?n+r/i:r?1:n},g=s>1||c,_=g?Array(d):[],v;for(;(v=e.indexOf(t,m))>-1;){let e=h(0,v);if(p=Math.min(e,p),m=v+u,g){let e=0;for(;e<u;)_[v+e]=1,e+=1}}m=-1;let y=[],b=1,x=0,S=u+d,C=1<<u-1;for(let t=0;t<u;t+=1){let r=0,i=S;for(;r<i;)h(t,f+i)<=p?r=i:S=i,i=Math.floor((S-r)/2+r);S=i;let a=Math.max(1,f-i+1),s=o?d:Math.min(f+i,d)+u,c=Array(s+2);c[s+1]=(1<<t)-1;for(let r=s;r>=a;--r){let i=r-1,o=n[e[i]];if(c[r]=(c[r+1]<<1|1)&o,t&&(c[r]|=(y[r+1]|y[r])<<1|1|y[r+1]),c[r]&C&&(b=h(t,i),b<=p)){if(p=b,m=i,x=t,m<=f)break;a=Math.max(1,2*f-m)}}if(h(t+1,f)>p)break;y=c}if(g&&m>=0){let t=Math.min(d-1,m+u-1+x);for(let r=m;r<=t;r+=1)n[e[r]]&&(_[r]=1)}let w={isMatch:m>=0,score:Math.max(.001,b)};if(g){let e=fe(_,s);e.length?c&&(w.indices=e):w.isMatch=!1}return w}function me(e){let t={};for(let n=0,r=e.length;n<r;n+=1){let i=e.charAt(n);t[i]=(t[i]||0)|1<<r-n-1}return t}function j(e){if(e.length<=1)return e;e.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let t=[e[0]];for(let n=1,r=e.length;n<r;n+=1){let r=t[t.length-1],i=e[n];i[0]<=r[1]+1?r[1]=Math.max(r[1],i[1]):t.push(i)}return t}var M={ł:`l`,Ł:`L`,đ:`d`,Đ:`D`,ø:`o`,Ø:`O`,ħ:`h`,Ħ:`H`,ŧ:`t`,Ŧ:`T`,ı:`i`,ß:`ss`},he=RegExp(`[`+Object.keys(M).join(``)+`]`,`g`),N=typeof String.prototype.normalize==`function`?e=>e.normalize(`NFD`).replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,``).replace(he,e=>M[e]):e=>e,P=class{constructor(e,{location:t=k.location,threshold:n=k.threshold,distance:r=k.distance,includeMatches:i=k.includeMatches,findAllMatches:a=k.findAllMatches,minMatchCharLength:o=k.minMatchCharLength,isCaseSensitive:s=k.isCaseSensitive,ignoreDiacritics:c=k.ignoreDiacritics,ignoreLocation:l=k.ignoreLocation}={}){if(this.options={location:t,threshold:n,distance:r,includeMatches:i,findAllMatches:a,minMatchCharLength:o,isCaseSensitive:s,ignoreDiacritics:c,ignoreLocation:l},e=s?e:e.toLowerCase(),e=c?N(e):e,this.pattern=e,this.chunks=[],!this.pattern.length)return;let u=(e,t)=>{this.chunks.push({pattern:e,alphabet:me(e),startIndex:t})},d=this.pattern.length;if(d>32){let e=0,t=d%32,n=d-t;for(;e<n;)u(this.pattern.substr(e,32),e),e+=32;if(t){let e=d-32;u(this.pattern.substr(e),e)}}else u(this.pattern,0)}searchIn(e){let{isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r}=this.options;if(e=t?e:e.toLowerCase(),e=n?N(e):e,this.pattern===e){if(e.length<this.options.minMatchCharLength)return{isMatch:!1,score:1};let t={isMatch:!0,score:0};return r&&(t.indices=[[0,e.length-1]]),t}let{location:i,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,ignoreLocation:l}=this.options,u=[],d=0,f=!1;this.chunks.forEach(({pattern:t,alphabet:n,startIndex:p})=>{let{isMatch:m,score:h,indices:g}=pe(e,t,n,{location:i+p,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,includeMatches:r,ignoreLocation:l});m&&(f=!0),d+=h,m&&g&&u.push(...g)});let p={isMatch:f,score:f?d/this.chunks.length:1};return f&&r&&(p.indices=j(u)),p}},ge=new Set([`fuzzy`,`include`]);function _e(e){return e.startsWith(`inverse`)}var F=[{type:`exact`,multiRegex:/^="(.*)"$/,singleRegex:/^=(.*)$/,create:e=>({type:`exact`,search(t){let n=t===e;return{isMatch:n,score:+!n,indices:[0,e.length-1]}}})},{type:`include`,multiRegex:/^'"(.*)"$/,singleRegex:/^'(.*)$/,create:e=>({type:`include`,search(t){let n=0,r,i=[],a=e.length;for(;(r=t.indexOf(e,n))>-1;)n=r+a,i.push([r,n-1]);let o=!!i.length;return{isMatch:o,score:+!o,indices:i}}})},{type:`prefix-exact`,multiRegex:/^\^"(.*)"$/,singleRegex:/^\^(.*)$/,create:e=>({type:`prefix-exact`,search(t){let n=t.startsWith(e);return{isMatch:n,score:+!n,indices:[0,e.length-1]}}})},{type:`inverse-prefix-exact`,multiRegex:/^!\^"(.*)"$/,singleRegex:/^!\^(.*)$/,create:e=>({type:`inverse-prefix-exact`,search(t){let n=!t.startsWith(e);return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`inverse-suffix-exact`,multiRegex:/^!"(.*)"\$$/,singleRegex:/^!(.*)\$$/,create:e=>({type:`inverse-suffix-exact`,search(t){let n=!t.endsWith(e);return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`suffix-exact`,multiRegex:/^"(.*)"\$$/,singleRegex:/^(.*)\$$/,create:e=>({type:`suffix-exact`,search(t){let n=t.endsWith(e);return{isMatch:n,score:+!n,indices:[t.length-e.length,t.length-1]}}})},{type:`inverse-exact`,multiRegex:/^!"(.*)"$/,singleRegex:/^!(.*)$/,create:e=>({type:`inverse-exact`,search(t){let n=t.indexOf(e)===-1;return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`fuzzy`,multiRegex:/^"(.*)"$/,singleRegex:/^(.*)$/,create:(e,t={})=>{let n=new P(e,{location:t.location??k.location,threshold:t.threshold??k.threshold,distance:t.distance??k.distance,includeMatches:t.includeMatches??k.includeMatches,findAllMatches:t.findAllMatches??k.findAllMatches,minMatchCharLength:t.minMatchCharLength??k.minMatchCharLength,isCaseSensitive:t.isCaseSensitive??k.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics??k.ignoreDiacritics,ignoreLocation:t.ignoreLocation??k.ignoreLocation});return{type:`fuzzy`,search(e){return n.searchIn(e)}}}}],I=F.length,ve=`\0`,ye=`|`;function be(e){let t=[],n=e.length,r=0;for(;r<n;){for(;r<n&&e[r]===` `;)r++;if(r>=n)break;let i=r;for(;i<n&&e[i]!==` `&&e[i]!==`"`;)i++;if(i<n&&e[i]===`"`){for(i++;i<n;){if(e[i]===`"`){let t=i+1;if(t>=n||e[t]===` `){i++;break}if(e[t]===`$`&&(t+1>=n||e[t+1]===` `)){i+=2;break}}i++}t.push(e.substring(r,i)),r=i}else{for(;i<n&&e[i]!==` `;)i++;t.push(e.substring(r,i)),r=i}}return t}function L(e,t){let n=e.match(t);return n?n[1]:null}function xe(e,t={}){return e.replace(/\\\|/g,ve).split(ye).map(e=>{let n=be(e.replace(/\u0000/g,`|`).trim()).filter(e=>e&&!!e.trim()),r=[];for(let e=0,i=n.length;e<i;e+=1){let i=n[e],a=!1,o=-1;for(;!a&&++o<I;){let e=F[o],n=L(i,e.multiRegex);n&&(r.push(e.create(n,t)),a=!0)}if(!a)for(o=-1;++o<I;){let e=F[o],n=L(i,e.singleRegex);if(n){r.push(e.create(n,t));break}}}return r})}var Se=class{constructor(e,{isCaseSensitive:t=k.isCaseSensitive,ignoreDiacritics:n=k.ignoreDiacritics,includeMatches:r=k.includeMatches,minMatchCharLength:i=k.minMatchCharLength,ignoreLocation:a=k.ignoreLocation,findAllMatches:o=k.findAllMatches,location:s=k.location,threshold:c=k.threshold,distance:l=k.distance}={}){this.query=null,this.options={isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r,minMatchCharLength:i,findAllMatches:o,ignoreLocation:a,location:s,threshold:c,distance:l},e=t?e:e.toLowerCase(),e=n?N(e):e,this.pattern=e,this.query=xe(this.pattern,this.options)}static condition(e,t){return t.useExtendedSearch}searchIn(e){let t=this.query;if(!t)return{isMatch:!1,score:1};let{includeMatches:n,isCaseSensitive:r,ignoreDiacritics:i}=this.options;e=r?e:e.toLowerCase(),e=i?N(e):e;let a=0,o=[],s=0,c=!1;for(let r=0,i=t.length;r<i;r+=1){let i=t[r];o.length=0,a=0,c=!1;for(let t=0,r=i.length;t<r;t+=1){let r=i[t],{isMatch:l,indices:u,score:d}=r.search(e);if(l)a+=1,s+=d,_e(r.type)&&(c=!0),n&&(ge.has(r.type)?o.push(...u):o.push(u));else{s=0,a=0,o.length=0,c=!1;break}}if(a){let e={isMatch:!0,score:s/a};return c&&(e.hasInverse=!0),n&&(e.indices=j(o)),e}}return{isMatch:!1,score:1}}},R=[];function z(...e){R.push(...e)}function B(e,t){for(let n=0,r=R.length;n<r;n+=1){let r=R[n];if(r.condition(e,t))return new r(e,t)}return new P(e,t)}var V={AND:`$and`,OR:`$or`},H={PATH:`$path`,PATTERN:`$val`},U=e=>!!(e[V.AND]||e[V.OR]),Ce=e=>!!e[H.PATH],we=e=>!l(e)&&h(e)&&!U(e),W=e=>({[V.AND]:Object.keys(e).map(t=>({[t]:e[t]}))});function G(e,t,{auto:n=!0}={}){let r=e=>{if(f(e)){let r={keyId:null,pattern:e};return n&&(r.searcher=B(e,t)),r}let i=Object.keys(e),a=Ce(e);if(!a&&i.length>1&&!U(e))return r(W(e));if(we(e)){let r=a?e[H.PATH]:i[0],o=a?e[H.PATTERN]:e[r];if(!f(o))throw Error(S(r));let s={keyId:O(r),pattern:o};return n&&(s.searcher=B(o,t)),s}let o={children:[],operator:i[0]};return i.forEach(t=>{let n=e[t];l(n)&&n.forEach(e=>{o.children.push(r(e))})}),o};return U(e)||(e=W(e)),r(e)}function K(e,{ignoreFieldNorm:t=k.ignoreFieldNorm}){let n=1;return e.forEach(({key:e,norm:r,score:i})=>{let a=e?e.weight:null;n*=(i===0&&a?2**-52:i)**+((a||1)*(t?1:r))}),n}function Te(e,{ignoreFieldNorm:t=k.ignoreFieldNorm}){e.forEach(e=>{e.score=K(e.matches,{ignoreFieldNorm:t})})}var Ee=class{constructor(e,t){this.limit=e,this.heap=[],this.comparator=t}get size(){return this.heap.length}insert(e){this.size<this.limit?(this.heap.push(e),this._bubbleUp(this.size-1)):this.comparator(e,this.heap[0])<0&&(this.heap[0]=e,this._sinkDown(0))}extractSorted(){return this.heap.sort(this.comparator)}_bubbleUp(e){let t=this.heap;for(;e>0;){let n=e-1>>1;if(this.comparator(t[e],t[n])<=0)break;let r=t[e];t[e]=t[n],t[n]=r,e=n}}_sinkDown(e){let t=this.heap,n=t.length,r=e;do{e=r;let i=2*e+1,a=2*e+2;if(i<n&&this.comparator(t[i],t[r])>0&&(r=i),a<n&&this.comparator(t[a],t[r])>0&&(r=a),r!==e){let n=t[e];t[e]=t[r],t[r]=n}}while(r!==e)}};function De(e){let t=[];return e.matches.forEach(e=>{if(!_(e.indices)||!e.indices.length)return;let n={indices:e.indices,value:e.value};e.key&&(n.key=e.key.id),e.idx>-1&&(n.refIndex=e.idx),t.push(n)}),t}function Oe(e,t,{includeMatches:n=k.includeMatches,includeScore:r=k.includeScore}={}){return e.map(e=>{let{idx:i}=e,a={item:t[i],refIndex:i};return n&&(a.matches=De(e)),r&&(a.score=e.score),a})}var ke=/[\p{L}\p{M}\p{N}_]+/gu,q=new WeakSet;function Ae(e){q.has(e)||(q.add(e),console.warn(`[Fuse] tokenize regex ${e} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`))}function je(e){if(typeof e==`function`){let t=!1;return n=>{let r=e(n);if(!t&&(t=!0,!Array.isArray(r)||r.some(e=>typeof e!=`string`)))throw Error(`[Fuse] tokenize function must return string[]; received ${Array.isArray(r)?`array containing non-strings`:typeof r}.`);return r}}return e instanceof RegExp?(e.global||Ae(e),t=>t.match(e)||[]):e=>e.match(ke)||[]}function J({isCaseSensitive:e=!1,ignoreDiacritics:t=!1,tokenize:n}={}){let r=je(n);return{tokenize(n){return e||(n=n.toLowerCase()),t&&(n=N(n)),r(n)}}}var Me=class{static condition(e,t){return t.useTokenSearch}constructor(e,t){this.options=t,this.analyzer=J({isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,tokenize:t.tokenize});let n=this.analyzer.tokenize(e),{df:r,fieldCount:i}=t._invertedIndex;this.termSearchers=[],this.idfWeights=[];for(let e of n){this.termSearchers.push(new P(e,{location:t.location,threshold:t.threshold,distance:t.distance,includeMatches:t.includeMatches,findAllMatches:t.findAllMatches,minMatchCharLength:t.minMatchCharLength,isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,ignoreLocation:!0}));let n=r.get(e)||0,a=Math.log(1+(i-n+.5)/(n+.5));this.idfWeights.push(a)}this.combineAll=t.tokenMatch===`all`,this.numTerms=this.termSearchers.length,this.useMask=this.numTerms<=31}searchIn(e){if(!this.termSearchers.length)return{isMatch:!1,score:1};let t=[],n=0,r=0,i=0,a=0,o=this.combineAll&&!this.useMask?new Set:null;for(let s=0;s<this.termSearchers.length;s++){let c=this.termSearchers[s].searchIn(e),l=this.idfWeights[s];r+=l,c.isMatch&&(i++,n+=l*(1-c.score),c.indices&&t.push(...c.indices),this.combineAll&&(this.useMask?a|=1<<s:o.add(s)))}if(i===0)return{isMatch:!1,score:1};let s=r>0?1-n/r:0,c={isMatch:!0,score:Math.max(.001,s)};return this.options.includeMatches&&t.length&&(c.indices=j(t)),this.combineAll&&(this.useMask?c.matchedMask=a:c.matchedTerms=o,c.termCount=this.numTerms),c}};function Y(e,t,n,r){let i=r.tokenize(t);if(!i.length)return;e.fieldCount++,e.docFieldCount.set(n,(e.docFieldCount.get(n)||0)+1);let a=new Set(i),o=e.docTermFieldHits.get(n);o||(o=new Map,e.docTermFieldHits.set(n,o));for(let t of a)o.set(t,(o.get(t)||0)+1),e.df.set(t,(e.df.get(t)||0)+1)}function X(e,t,n,r){let{i,v:a,$:o}=t;if(a!==void 0){Y(e,a,i,r);return}if(o)for(let t=0;t<n;t++){let n=o[t];if(n){if(Array.isArray(n))for(let t of n)Y(e,t.v,i,r);else Y(e,n.v,i,r)}}}function Ne(e,t,n){let r={fieldCount:0,df:new Map,docFieldCount:new Map,docTermFieldHits:new Map};for(let i of e)X(r,i,t,n);return r}function Pe(e,t,n,r){X(e,t,n,r)}function Fe(e,t){let n=e.docFieldCount.get(t);if(n===void 0)return;e.fieldCount-=n,e.docFieldCount.delete(t);let r=e.docTermFieldHits.get(t);if(r){for(let[t,n]of r){let r=(e.df.get(t)||0)-n;r<=0?e.df.delete(t):e.df.set(t,r)}e.docTermFieldHits.delete(t)}}function Z(e,t){if(t.length===0)return;let n=Array.from(new Set(t)).sort((e,t)=>e-t);for(let t of n)Fe(e,t);let r=e=>{let t=0,r=n.length;for(;t<r;){let i=t+r>>>1;n[i]<e?t=i+1:r=i}return e-t},i=n[0],a=new Map;for(let[t,n]of e.docFieldCount)a.set(t>i?r(t):t,n);e.docFieldCount=a;let o=new Map;for(let[t,n]of e.docTermFieldHits)o.set(t>i?r(t):t,n);e.docTermFieldHits=o}var Q=class{constructor(e,t,n){this.options={...k,...t},this.options.useExtendedSearch,this.options.useTokenSearch,this._keyStore=new ne(this.options.keys),this._docs=e,this._myIndex=null,this._invertedIndex=null,this.setCollection(e,n),this._lastQuery=null,this._lastSearcher=null}_getSearcher(e){if(this._lastQuery===e)return this._lastSearcher;let t=B(e,this._invertedIndex?{...this.options,_invertedIndex:this._invertedIndex}:this.options);return this._lastQuery=e,this._lastSearcher=t,t}setCollection(e,t){if(this._docs=e,t&&!(t instanceof A))throw Error(b);if(this._myIndex=t||ue(this.options.keys,this._docs,{getFn:this.options.getFn,fieldNormWeight:this.options.fieldNormWeight}),this.options.useTokenSearch){let e=J({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});this._invertedIndex=Ne(this._myIndex.records,this._myIndex.keys.length,e)}this._invalidateSearcherCache()}add(e){if(!_(e))return;this._docs.push(e);let t=this._myIndex.add(e,this._docs.length-1);if(this._invertedIndex&&t){let e=J({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});Pe(this._invertedIndex,t,this._myIndex.keys.length,e)}this._invalidateSearcherCache()}remove(e=()=>!1){let t=[],n=[];for(let r=0,i=this._docs.length;r<i;r+=1)e(this._docs[r],r)&&(t.push(this._docs[r]),n.push(r));if(n.length){this._invertedIndex&&Z(this._invertedIndex,n);let e=new Set(n);this._docs=this._docs.filter((t,n)=>!e.has(n)),this._myIndex.removeAll(n),this._invalidateSearcherCache()}return t}removeAt(e){if(!Number.isInteger(e)||e<0||e>=this._docs.length)throw Error(x);this._invertedIndex&&Z(this._invertedIndex,[e]);let t=this._docs.splice(e,1)[0];return this._myIndex.removeAt(e),this._invalidateSearcherCache(),t}_invalidateSearcherCache(){this._lastQuery=null,this._lastSearcher=null}getIndex(){return this._myIndex}_normalizedKeys(){return this._myIndex.keys.map(e=>this._keyStore.get(e.id)||e)}search(e,t){let{limit:n=-1}=t||{},{includeMatches:r,includeScore:i,shouldSort:a,sortFn:o,ignoreFieldNorm:s}=this.options;if(f(e)&&!e.trim()){let e=this._docs.map((e,t)=>({item:e,refIndex:t}));return p(n)&&n>-1&&(e=e.slice(0,n)),e}let c=a&&p(n)&&n>0&&f(e),l=o,u=(e,t)=>l(e,t)||e.idx-t.idx,d;if(c){let t=new Ee(n,u);f(this._docs[0])?this._searchStringList(e,{heap:t,ignoreFieldNorm:s}):this._searchObjectList(e,{heap:t,ignoreFieldNorm:s}),d=t.extractSorted()}else d=f(e)?f(this._docs[0])?this._searchStringList(e):this._searchObjectList(e):this._searchLogical(e),Te(d,{ignoreFieldNorm:s}),a&&d.sort(f(e)?u:l),p(n)&&n>-1&&(d=d.slice(0,n));return Oe(d,this._docs,{includeMatches:r,includeScore:i})}_searchStringList(e,{heap:t,ignoreFieldNorm:n}={}){let r=this._getSearcher(e),i=this.options.useTokenSearch&&this.options.tokenMatch===`all`,{records:a}=this._myIndex,o=t?null:[];return a.forEach(({v:e,i:a,n:s})=>{if(!_(e))return;let c=r.searchIn(e);if(c.isMatch){let r={score:c.score,value:e,norm:s,indices:c.indices};i&&(r.matchedMask=c.matchedMask,r.matchedTerms=c.matchedTerms,r.termCount=c.termCount);let l=[r];if(!i||this._coversAllTokens(l)){let r={item:e,idx:a,matches:l};t?(r.score=K(r.matches,{ignoreFieldNorm:n}),t.insert(r)):o.push(r)}}}),o}_searchLogical(e){let t=G(e,this.options),n=this._normalizedKeys(),r=(e,t,i)=>{if(!(`children`in e)){let{keyId:r,searcher:a}=e,o;return r===null?(o=[],n.forEach((e,n)=>{o.push(...this._findMatches({key:e,value:t[n],searcher:a}))})):o=this._findMatches({key:this._keyStore.get(r),value:this._myIndex.getValueForItemAtKeyId(t,r),searcher:a}),o&&o.length?[{idx:i,item:t,matches:o}]:[]}let{children:a,operator:o}=e,s=[];for(let e=0,n=a.length;e<n;e+=1){let n=a[e],c=r(n,t,i);if(c.length)s.push(...c);else if(o===V.AND)return[]}return s},i=this._myIndex.records,a=new Map,o=[];return i.forEach(({$:e,i:n})=>{if(_(e)){let i=r(t,e,n);i.length&&(a.has(n)||(a.set(n,{idx:n,item:e,matches:[]}),o.push(a.get(n))),i.forEach(({matches:e})=>{a.get(n).matches.push(...e)}))}}),o}_searchObjectList(e,{heap:t,ignoreFieldNorm:n}={}){let r=this._getSearcher(e),i=this.options.useTokenSearch&&this.options.tokenMatch===`all`,{records:a}=this._myIndex,o=this._normalizedKeys(),s=t?null:[];return a.forEach(({$:e,i:a})=>{if(!_(e))return;let c=[],l=!1,u=!1;if(o.forEach((t,n)=>{let i=this._findMatches({key:t,value:e[n],searcher:r});i.length?(c.push(...i),i[0].hasInverse&&(u=!0)):l=!0}),!(u&&l)&&c.length&&(!i||this._coversAllTokens(c))){let r={idx:a,item:e,matches:c};t?(r.score=K(r.matches,{ignoreFieldNorm:n}),t.insert(r)):s.push(r)}}),s}_findMatches({key:e,value:t,searcher:n}){if(!_(t))return[];let r=[];if(l(t))t.forEach(({v:t,i,n:a})=>{if(!_(t))return;let o=n.searchIn(t);if(o.isMatch){let n={score:o.score,key:e,value:t,idx:i,norm:a,indices:o.indices,hasInverse:o.hasInverse};o.termCount!==void 0&&(n.matchedMask=o.matchedMask,n.matchedTerms=o.matchedTerms,n.termCount=o.termCount),r.push(n)}});else{let{v:i,n:a}=t,o=n.searchIn(i);if(o.isMatch){let t={score:o.score,key:e,value:i,norm:a,indices:o.indices,hasInverse:o.hasInverse};o.termCount!==void 0&&(t.matchedMask=o.matchedMask,t.matchedTerms=o.matchedTerms,t.termCount=o.termCount),r.push(t)}}return r}_coversAllTokens(e){let t=e.length?e[0].termCount:void 0;if(t===void 0)return!0;if(t<=31){let n=0;for(let t=0;t<e.length;t++)n|=e[t].matchedMask||0;return n===2**t-1}let n=new Set;for(let t=0;t<e.length;t++){let r=e[t].matchedTerms;if(r)for(let e of r)n.add(e)}return n.size===t}};Q.version=`7.5.0`,Q.createIndex=ue,Q.parseIndex=de,Q.config=k,Q.match=function(e,t,n){if(n&&n.useTokenSearch)throw Error(te);return B(e,{...k,...n}).searchIn(t)},Q.parseQuery=G,z(Se),z(Me),Q.use=function(...e){e.forEach(e=>z(e))};var Ie=Q,$=n();function Le(e,t){if(!e)return!1;if(!t||t===`all`)return!0;let n=(e.type||``).toLowerCase(),r=(e.category||``).toLowerCase(),i=t.toLowerCase();return i===`indian`?r.includes(`indian`)||n===`indian`||[`hindi`,`tamil`,`telugu`,`malayalam`,`kannada`,`bengali`,`marathi`,`punjabi`].some(t=>(e.language||``).toLowerCase().includes(t)):i===`hollywood`?r.includes(`hollywood`)||n===`hollywood`:i===`international`?r.includes(`international`)||n===`international`:i===`series`?n===`series`||r.includes(`series`):i===`review`?n===`review`||r.includes(`review`):i===`game`?n===`game`||n===`book`||r.includes(`game`)||r.includes(`book`):i===`sports`?n===`sports`||r.includes(`sports`):i===`emergency`?n===`emergency`||r.includes(`emergency`)||r.includes(`disaster`):n===i||r.includes(i)}function Re({isOpen:e,onClose:t,searchIndex:n,onSelectItem:l}){let[u,d]=(0,c.useState)(``),[f,p]=(0,c.useState)(`all`),[m,h]=(0,c.useState)([]),[g,_]=(0,c.useState)(0),v=(0,c.useRef)(null),y=(0,c.useRef)(null),b=c.useMemo(()=>!n||n.length===0?null:new Ie(n,{keys:[{name:`title`,weight:.6},{name:`keywords`,weight:.4},{name:`id`,weight:.3},{name:`genre`,weight:.2},{name:`language`,weight:.2},{name:`author`,weight:.2},{name:`year`,weight:.1}],threshold:.35,distance:100}),[n]);return(0,c.useEffect)(()=>{e&&(setTimeout(()=>v.current?.focus(),50),d(``),_(0))},[e]),(0,c.useEffect)(()=>{if(!n||n.length===0){h([]);return}if(!u.trim()){let e=f===`all`?n:n.filter(e=>Le(e,f));h(e.slice(0,15)),_(0);return}if(b){let e=b.search(u).map(e=>e.item),t=f===`all`?e:e.filter(e=>Le(e,f));h(t.slice(0,25)),_(0)}},[u,f,b,n]),e?(0,$.jsxs)(`div`,{className:`search-modal-backdrop animate-fade-in`,onClick:t,children:[(0,$.jsxs)(`div`,{className:`search-modal-container`,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(`div`,{className:`search-input-header`,children:[(0,$.jsx)(i,{size:20,className:`search-input-icon`}),(0,$.jsx)(`input`,{ref:v,type:`text`,className:`search-text-input`,placeholder:`Search over 1,200+ movies, series, reviews, or cast...`,value:u,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Escape`?t():e.key===`ArrowDown`?(e.preventDefault(),_(e=>(e+1)%Math.max(1,m.length))):e.key===`ArrowUp`?(e.preventDefault(),_(e=>(e-1+m.length)%Math.max(1,m.length))):e.key===`Enter`&&m[g]&&(e.preventDefault(),l(m[g]),t())}}),u&&(0,$.jsx)(`button`,{className:`search-clear-btn`,onClick:()=>d(``),title:`Clear search`,children:(0,$.jsx)(s,{size:16})}),(0,$.jsx)(`button`,{className:`search-close-btn`,onClick:t,title:`Close search (ESC)`,children:`ESC`})]}),(0,$.jsx)(`div`,{className:`search-filter-chips`,children:[{id:`all`,label:`All Items`},{id:`indian`,label:`🇮🇳 Indian`},{id:`hollywood`,label:`🎬 Hollywood`},{id:`international`,label:`🌍 International`},{id:`series`,label:`📺 Web Series`},{id:`review`,label:`⭐ Critic Reviews`},{id:`game`,label:`🎮 Games & Books`},{id:`sports`,label:`🏆 Sports`},{id:`emergency`,label:`🚨 Emergencies`}].map(e=>(0,$.jsx)(`button`,{className:`search-chip ${f===e.id?`search-chip-active`:``}`,onClick:()=>p(e.id),children:e.label},e.id))}),(0,$.jsx)(`div`,{className:`search-results-container`,ref:y,children:m.length>0?(0,$.jsx)(`div`,{className:`search-results-list`,children:m.map((e,n)=>{let r=n===g,i=e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:null,s=e.filename||e.fileName||(e.cleanUrl?e.cleanUrl.replace(/^\/+/,``):null),c=(e.type||``).toLowerCase(),u=e.id||(s?s.replace(/\.html$/i,``):null),d=s?s.startsWith(`/`)?s:`/${s}`:u?`/${u}.html`:`#`;return(0,$.jsxs)(`a`,{href:d,className:`search-result-row ${r?`search-result-selected`:``}`,style:{textDecoration:`none`,color:`inherit`},onClick:n=>{n.metaKey||n.ctrlKey||n.shiftKey||n.button===1||(n.preventDefault(),l(e),t())},onMouseEnter:()=>_(n),children:[(0,$.jsxs)(`div`,{className:`result-thumb-wrap`,children:[i?(0,$.jsx)(`img`,{src:i,alt:e.title,className:`result-thumb-img`,onError:e=>{e.target.style.display=`none`,e.target.nextElementSibling&&(e.target.nextElementSibling.style.display=`flex`)}}):null,(0,$.jsx)(`div`,{className:`result-thumb-fallback`,style:{display:i?`none`:`flex`},children:(0,$.jsx)(o,{size:18})})]}),(0,$.jsxs)(`div`,{className:`result-meta`,children:[(0,$.jsx)(`h4`,{className:`result-title`,title:e.title,children:e.title}),(0,$.jsxs)(`div`,{className:`result-tags`,children:[(0,$.jsx)(`span`,{className:`badge ${c===`movie`?`badge-gold`:c===`series`?`badge-red`:`badge-cyan`}`,children:c===`movie`?`Movie`:c===`series`?`Series`:c===`game`?`Game`:c===`book`?`Book`:e.type||`Movie`}),e.category&&(0,$.jsx)(`span`,{className:`badge ${e.category===`Hollywood`?`badge-red`:e.category===`International`?`badge-cyan`:`badge-gold`}`,children:e.category}),e.year&&(0,$.jsxs)(`span`,{className:`result-tag`,children:[`• `,e.year]}),e.language&&(0,$.jsxs)(`span`,{className:`result-tag`,children:[`• `,e.language]}),e.author&&(0,$.jsxs)(`span`,{className:`result-tag`,children:[`• By `,e.author]})]})]}),(0,$.jsx)(a,{size:18,className:`result-arrow-icon`})]},`${e.id||u||n}-${n}`)})}):(0,$.jsxs)(`div`,{className:`search-empty-state`,children:[(0,$.jsx)(r,{size:36,className:`empty-icon`}),(0,$.jsx)(`h3`,{children:u?`No direct matches found for "${u}"`:`No titles available in this category`}),(0,$.jsx)(`p`,{children:`Try searching for keywords like "Baahubali", "Avengers", "Tamil", "Jithin", or "2019".`})]})}),(0,$.jsxs)(`div`,{className:`search-modal-footer`,children:[(0,$.jsxs)(`div`,{className:`shortcut-hint`,children:[(0,$.jsx)(`kbd`,{children:`↑`}),` `,(0,$.jsx)(`kbd`,{children:`↓`}),` `,(0,$.jsx)(`span`,{children:`to navigate`})]}),(0,$.jsxs)(`div`,{className:`shortcut-hint`,children:[(0,$.jsx)(`kbd`,{children:`↵`}),` `,(0,$.jsx)(`span`,{children:`to select`})]}),(0,$.jsxs)(`div`,{className:`shortcut-hint`,children:[(0,$.jsx)(`kbd`,{children:`ESC`}),` `,(0,$.jsx)(`span`,{children:`to close`})]})]})]}),(0,$.jsx)(`style`,{children:`
        .search-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 8, 19, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 1000;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 80px 16px 40px;
        }
        .search-modal-container {
          width: 100%;
          max-width: 720px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg), 0 0 35px rgba(2, 132, 199, 0.12);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: 82vh;
        }
        .search-input-header {
          display: flex;
          align-items: center;
          padding: 14px 20px;
          border-bottom: 1px solid var(--border-subtle);
          gap: 12px;
          background: var(--bg-surface-elevated);
        }
        .search-input-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }
        .search-text-input {
          flex: 1;
          background: transparent;
          border: none;
          font-family: var(--font-body);
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--text-heading);
          outline: none;
          padding: 0;
          margin: 0;
          line-height: 1.4;
        }
        .search-text-input::placeholder {
          color: var(--text-dim);
        }
        .search-clear-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-muted);
          padding: 6px;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .search-clear-btn:hover {
          color: var(--text-heading);
          background: var(--border-subtle);
        }
        .search-close-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
          font-weight: 800;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 4px 8px;
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: all var(--transition-fast);
        }
        .search-close-btn:hover {
          color: var(--text-heading);
          border-color: var(--accent-primary);
          background: var(--bg-surface-elevated);
        }
        .search-filter-chips {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-bottom: 1px solid var(--border-subtle);
          overflow-x: auto;
          scrollbar-width: none;
          background: var(--bg-surface);
        }
        .search-filter-chips::-webkit-scrollbar {
          display: none;
        }
        .search-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          background: var(--bg-surface-elevated);
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-fast);
          white-space: nowrap;
          cursor: pointer;
        }
        .search-chip:hover {
          color: var(--text-heading);
          background: var(--bg-surface);
          border-color: var(--accent-primary);
        }
        .search-chip-active {
          background: rgba(2, 132, 199, 0.12);
          color: var(--accent-primary);
          border-color: var(--accent-primary);
          font-weight: 700;
        }
        .search-results-container {
          flex: 1;
          overflow-y: auto;
          padding: 8px 12px;
          max-height: 480px;
        }
        .search-results-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .search-result-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          border: 1px solid transparent;
        }
        .search-result-row:hover,
        .search-result-selected {
          background: var(--bg-surface-elevated);
          border-color: var(--border-subtle);
        }
        .result-thumb-wrap {
          width: 42px;
          height: 58px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
        }
        .result-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .result-thumb-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-dim);
          background: var(--bg-surface-elevated);
        }
        .result-meta {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
        }
        .result-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.3;
        }
        .result-tags {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          font-size: 0.75rem;
        }
        .result-tag {
          color: var(--text-muted);
          font-size: 0.75rem;
          font-weight: 500;
        }
        .result-arrow-icon {
          color: var(--text-dim);
          flex-shrink: 0;
          opacity: 0;
          transform: translateX(-4px);
          transition: all var(--transition-fast);
        }
        .search-result-row:hover .result-arrow-icon,
        .search-result-selected .result-arrow-icon {
          opacity: 1;
          color: var(--accent-primary);
          transform: translateX(0);
        }
        .search-empty-state {
          padding: 48px 20px;
          text-align: center;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .empty-icon {
          color: var(--accent-primary);
        }
        .search-modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 16px;
          padding: 8px 20px;
          background: var(--bg-surface-elevated);
          border-top: 1px solid var(--border-subtle);
          font-size: 0.75rem;
          color: var(--text-dim);
        }
        .shortcut-hint {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .shortcut-hint kbd {
          background: var(--bg-surface);
          padding: 2px 6px;
          border-radius: 4px;
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
          font-weight: 700;
          font-size: 0.72rem;
        }
      `})]}):null}export{Re as default};