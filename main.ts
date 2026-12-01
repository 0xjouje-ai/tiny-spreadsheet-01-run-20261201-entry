import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),G=v=>v?.e;
const[A0,B0,C0,D0,E0,F0,H0]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const EP=Date.UTC(1899,11,30);
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(s){let t=[...s.matchAll(RX)],i=0;
const ex=p=>{let a;const x=t[i++];
if(x[1]||x[2])a=['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]){const[q,r=q]=x[3].replaceAll('$','').split(':').map(at);a=['g',[Math.min(q[0],r[0]),Math.min(q[1],r[1]),Math.max(q[0],r[0]),Math.max(q[1],r[1])],q===r]}
else if(x[4]){const w=x[4].toUpperCase();if(t[i]?.[5]==='('){i++;const b=[];for(;t[i]?.[5]!==')';){b.push(ex(0));if(t[i]?.[5]===',')i++}i++;a=['f',w,b]}else a=['l',{TRUE:!0,FALSE:!1}[w]??D0]}
else if(x[5]==='('){a=ex(0);i++}
else a=x[5]==='+'?ex(6):['u',x[5],ex(6)];
for(;;){const y=t[i],o=y?.[5];if(o==='%'){i++;a=['p',a];continue}const q=o&&P[o];if(!q||q<p)break;i++;a=['b',o,a,ex(q+1)]}
return a};
return ex(0)}
function wb(text){
const C={},fm=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,w]=at(f),x={c,r:w,n:f};
if(s[0]==='='){x.a=parse(s.slice(1));fm.push(x)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C[w*32+c]=x}
const nm=(n,Q)=>{Array.isArray(n)&&(n[0]===+n[0]?Q.push(n):n.forEach(x=>nm(x,Q)))};
for(const f of fm){const Q=[];nm(f.a,Q);f.d=Q.flatMap(q=>fm.filter(g=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]))}
for(const f of fm){const sn=new Set(),q=[...f.d];while(q.length){const w=q.pop();if(w===f){f.i=1;break}if(sn.has(w))continue;sn.add(w);q.push(...w.d)}}
const fin=x=>isFinite(x)?x:F0;
const val=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.i)return H0;x.v??=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v!=='string')return G(v)?v:v===null?0:+v;const m=NT.exec(v);return m?m[1]/(m[4]?100:1):B0};
const toT=v=>{if(typeof v==='string')return v;if(G(v))return v;return v===null?'':typeof v==='boolean'?['FALSE','TRUE'][+v]:''+(+v.toPrecision(15))};
const toB=v=>{if(typeof v!=='string')return G(v)?v:v===null?false:!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??B0};
const rk=v=>v===+v?0:typeof v==='string'?1:2;
const nz=(v,t)=>v??{number:0,string:''}[t]??false;
const od=(a,b)=>{a=nz(a,typeof b);b=nz(b,typeof a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const fl=(a,f)=>a.flatMap(n=>{const q=rc(n);return q?co(q):[f(ev(n))]});
const nu=a=>{const vs=fl(a,toN);for(const v of vs)if(G(v))return v;return vs.filter(v=>v===+v)};
const lk=(v,l,t)=>{let f=-1,k=-1;const y=rk(v);for(const x of l){k++;if(x==null||x?.e||rk(x)!==y)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const toI=v=>{const n=toN(v);return G(n)?n:Math.trunc(n)};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=nu(a);return G(x)?x:f(x)};
const lu=(a,l,h)=>{if(!cn(a,l,h))return B0;const v=ev(a[0])??E0;if(G(v))return v;const q=rc(a[1]);if(!q)return B0;const t=a[2]?toI(ev(a[2])):1;return G(t)?t:[v,q,t]};
const sd=(a,L)=>{if(!cn(a,1,2))return B0;const t=toT(ev(a[0]));if(G(t))return t;const n=a[1]?toI(ev(a[1])):1;if(G(n))return n;return n<0?B0:L?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(!cn(a,1,1))return B0;let n=toN(ev(a[0]));if(G(n))return n;n=Math.floor(n);const s=new Date(EP+n*864e5).toISOString().slice(0,10);return n<61||n>2958465?F0:+s.split('-')[k]};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):A0),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))n+=v===+v}else{const v=ev(x);n+=v===+v||v===!0||v===!1||(typeof v==='string'&&!G(toN(v)))}}return n},
IF:a=>{if(!cn(a,2,3))return B0;const c=toB(ev(a[0]));if(G(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{const g=lu(a,3,4);if(G(g))return g;const[v,q,c]=g;const p=a[3]?toB(ev(a[3])):true;if(G(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?B0:C0;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E0:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return B0;const q=rc(a[0]);if(!q)return B0;let r=toI(ev(a[1]));if(G(r))return r;let c=1;if(a[2]){c=toI(ev(a[2]));if(G(c))return c}else if(q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return B0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return C0;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const g=lu(a,2,3);if(G(g))return g;let[v,q,t]=g;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return E0;const k=lk(v,co(q),t);return k<0?E0:k+1},
CONCAT:a=>{let s='';for(const v of fl(a,toT)){const t=toT(v);if(G(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return B0;const t=toT(ev(a[0]));return G(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return B0;const p=a.map(x=>toI(ev(x)));for(const v of p)if(G(v))return v;if(p[0]<1900)return F0;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:F0},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?val(n[1][0],n[1][1]):B0;
if(k==='u'){const x=toN(ev(n[2]));return G(x)?x:-x}
if(k==='p'){const x=toN(ev(n[1]));return G(x)?x:x/100}
if(k==='f'){const f=FN[n[1]];return f?f(n[2]):D0}
return bi(n[1],ev(n[2]),ev(n[3]))}
function bi(op,a,b){
if(op==='&'){const s=toT(a);if(G(s))return s;const t=toT(b);return G(t)?t:s+t}
if('<=>'.includes(op[0])){if(G(a))return a;if(G(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=toN(a);if(G(x))return x;const y=toN(b);if(G(y))return y;
const r={'+':x+y,'-':x-y,'*':x*y}[op];if(r!==undefined)return fin(r);
if(op==='/')return y===0?A0:fin(x/y);
if(x===0)return y===0?F0:y<0?A0:0;
return fin(x**y)}
const fm2=v=>G(v)?v.e:typeof v==='boolean'?['FALSE','TRUE'][+v]:typeof v==='string'?JSON.stringify(v):''+v;
return fm.map(x=>x.n+'\t'+fm2(val(x.c,x.r))+'\n').join('')}
for(const id of D(I)){const o=O+'/'+id;M(o,{recursive:!0});W(o+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')))}
