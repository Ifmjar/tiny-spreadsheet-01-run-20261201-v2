import fs from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[e0,e1,e2,e3,e4,e5,e6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),K=v=>v&&v.e,J=Math.floor;
const R=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let CY=0;
const P=(s,ax,ay)=>{let t=[],m,i=0;CY=0;for(R.lastIndex=0;m=R.exec(s);)t.push(m);
const op=v=>t[i]?.[5]===v,B=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const q=()=>{const x=t[i++];
if(x[1]!=null)return['l',+x[1]];
if(x[2]!=null)return['l',x[2].slice(1,-1)];
if(x[3]!=null){const p=x[3].split(':').map(s=>at(s.replaceAll('$',''))),a=p[0],b=p[1]||a;if(a[0]<=ax&&ax<=b[0]&&a[1]<=ay&&ay<=b[1])CY=1;return['g',a[0],a[1],b[0],b[1]]}
if(x[4]!=null){const w=x[4].toUpperCase(),a=[];if(op('(')){i++;while(!op(')')){a.push(C());if(op(','))i++}i++;return['f',w,a]}return w==='TRUE'||w==='FALSE'?['l',w[0]==='T']:['n',w]}
const y=C();return i++,y};
const U=()=>op('-')?(i++,['u',U()]):q(),Y=()=>{let a=U();while(op('%')){i++;a=['p',a]}return a},C=B(B(B(B(B(Y,'^'),'*/'),'+-'),'&'),'<>=<=>');
const e=C();return e};
const DS=(y,m,d)=>J(Date.UTC(y,m-1,d)/864e5)+25569,CV=n=>{const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
function W(text){const M=new Map(),S=[],cc=new Set();
for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),a=at(r),x={};
if(s[0]==='='){x.a=P(s.slice(1),a[0],a[1]);if(CY)cc.add(x);x.f=r;S.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(a[1]<<5|a[0],x)}
const NT=/^\s*([+-]?\d+(?:\.\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:K(v)?v:typeof v==='boolean'?+v:(m=>m===null?e1:m[2]==='%'?+m[1]/100:+m[1])(NT.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v?''+ +v.toPrecision(15):'0';
const G=v=>typeof v==='boolean'?v:K(v)?v:v===null?!1:typeof v==='number'?v!==0:(u=>u==='TRUE'?!0:u==='FALSE'?!1:e1)(v.toUpperCase());
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2,d=(v,w)=>v??(typeof w==='number'?0:typeof w==='string'?'':!1);
const O=(a,b)=>{a=d(a,b);b=d(b,a);const x=k(a),y=k(b);return x!==y?x<y?-1:1:x===1?a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0:a<b?-1:a>b?1:0};
const sm=(a,b)=>a!==null&&b!==null&&!K(a)&&!K(b)&&k(a)===k(b);
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(x.a==null)return x.v;if(cc.has(x)||x.v===e6)return e6;if(x.v===undefined){x.v=e6;x.v=ev(x.a)}return x.v};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
const ns=a=>{const o=[];for(const n of a){if(n[0]==='g'){for(const v of cs(n)){if(K(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(n));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let z=0;z<l.length;z++){const x=l[z];if(!sm(x,v))continue;const o=O(x,v);if(t===0){if(o===0)return z}else if(o<=0)f=z;else break}return f};
const wh=v=>K(v)?v:Math.trunc(v),fn=x=>Number.isFinite(x)?x:e5;
const H=(a,f)=>{const x=ns(a);return K(x)?x:f(x)};
const sd=(a,l)=>{const t=T(ev(a[0]));if(K(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(K(n))return n;if(n<0)return e1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,z)=>{let n=N(ev(a[0]));if(K(n))return n;if((n=J(n))<61||n>2958465)return e5;return CV(n)[z]};
const A={SUM:a=>H(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>H(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):e0),
MIN:a=>H(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>H(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of cs(x))if(typeof v==='number')n++;continue}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!K(N(v)))n++}return n},
IF:a=>{const c=G(ev(a[0]));return K(c)?c:c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const q=a[1];if(q[0]!=='g')return e1;const p=a.length===4?G(ev(a[3])):!0;if(K(p))return p;const m=A.MATCH([a[0],['g',q[1],q[2],q[1],q[4]],['l',p?1:0]]);return K(m)?m:A.INDEX([a[1],['l',m],a[2]])},
INDEX:a=>{const q=a[0];if(q[0]!=='g')return e1;let r=wh(N(ev(a[1])));if(K(r))return r;let c=1;if(a.length===3){c=wh(N(ev(a[2])));if(K(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e2;return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return e4;const q=a[1];if(q[0]!=='g')return e1;let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(K(t))return t;t=t>0?1:0}if(q[2]!==q[4]&&q[1]!==q[3])return e4;const z=lk(v,cs(q),t);return z<0?e4:z+1},
CONCAT:a=>{let s='';for(const x of a){const q=x[0]==='g'?cs(x):[ev(x)];for(const v of q){const t=T(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{const t=T(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{const p=[];for(const x of a){const v=wh(N(ev(x)));if(K(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return e5;const s=DS(p[0],p[1],p[2]);return s<61||s>2958465?e5:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o==='&'){const s=T(a);if(K(s))return s;const t=T(b);return K(t)?t:s+t}
if(o[1]||o==='='||o==='<'||o==='>'){if(K(a))return a;if(K(b))return b;const c=O(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if(o==='^'){if(x===0&&y===0)return e5;if(x===0&&y<0)return e0;const p=Math.pow(x,y);return p!==p?e5:fn(p)}
if(o==='/')return y===0?e0:fn(x/y);return fn(o==='+'?x+y:o==='-'?x-y:x*y)};
const ev=n=>n[0]==='l'?n[1]:n[0]==='g'?n[1]===n[3]&&n[2]===n[4]?g(n[1],n[2]):e1:n[0]==='n'?e3:n[0]==='u'?(x=>K(x)?x:-x)(N(ev(n[1]))):n[0]==='p'?(x=>K(x)?x:x/100)(N(ev(n[1]))):n[0]==='f'?(f=>f?f(n[2]):e3)(A[n[1]]):bn(n[1],ev(n[2]),ev(n[3]));
const fm=v=>K(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?'"'+v+'"':v===null?'0':''+v;
return S.map(x=>x.f+'\t'+fm(g(...at(x.f)))+'\n').join('')}
for(const d of fs.readdirSync(I))fs.mkdirSync(O+'/'+d,{recursive:!0}),fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
