import fs from 'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
const err=c=>({e:c});
const V=err('#VALUE!'),A=err('#N/A'),M=err('#NUM!'),R=err('#REF!'),Z=err('#NAME?'),D=err('#DIV/0!'),C=err('#CIRC!');
const fin=x=>{if(isFinite(x))return x;throw M};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw V;return m[2]?+m[1]/100:+m[1]};
const T=v=>typeof v=='string'?v:v===null?'':v&&v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15));
const B=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(a,b)=>a===null?typeof b=='number'?0:typeof b=='string'?'':false:a;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return (l>m)-(l<m)}return (a>b)-(a<b)};
const cc=s=>s.charCodeAt(0)-64;
const tk=s=>{const o=[];for(const m of s.matchAll(/\d+(?:\.\d+)?|"[^"]*"|[A-Za-z_$][\w$.:]*|<=|>=|<>|\S/g)){const t=m[0],c=t[0];o.push(/\d/.test(c)?['n',+t]:c=='"'?['s',t.slice(1,-1)]:/[A-Za-z_$]/.test(c)?['w',t]:['o',t])}return o};
let Q,I,CU;
const op=v=>Q[I]?.[0]=='o'&&Q[I][1]==v;
const pr=o=>o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:'<><=>='.includes(o)?1:0;
const ex=p=>{let a;if(op('-')||op('+')){const o=Q[I++][1];a=['u',o,ex(6)]}else a=pi();while(op('%')){I++;a=['p',a]}while(Q[I]?.[0]=='o'){const o=Q[I][1],q=pr(o);if(q<p)break;I++;a=['b',o,a,ex(q+1)]}return a};
const pi=()=>{const t=Q[I++];if(t[0]=='n'||t[0]=='s')return['l',t[1]];
if(t[0]=='w'){const w=t[1],W=w.toUpperCase(),m=/^\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?$/.exec(w);
if(m){const a=cc(m[1]),r1=+m[2];if(m[3]){const b=cc(m[3]),r2=+m[4],c1=Math.min(a,b),c2=Math.max(a,b),r3=Math.min(r1,r2),r4=Math.max(r1,r2);if(CU.c>=c1&&CU.c<=c2&&CU.r>=r3&&CU.r<=r4)sr.add(CU);return['R',c1,r3,c2,r4]}if(a==CU.c&&r1==CU.r)sr.add(CU);return['R',a,r1,a,r1]}
if(op('(')){I++;const a=[];if(!op(')')){a.push(ex(1));while(op(',')){I++;a.push(ex(1))}}I++;return['f',W,a]}
if(W=='TRUE')return['l',true];if(W=='FALSE')return['l',false];return['n',W]}
if(t[1]=='('){const e=ex(1);I++;return e}throw new Error('parse')};
let cs,fm;const vs=new Set(),sr=new Set();
const cv=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v===undefined){if(sr.has(x)||vs.has(x))return C;vs.add(x);try{const v=ev(x.a);x.v=v??0}catch(e){if(!e||!e.e)throw e;x.v=e}vs.delete(x)}return x.v};
const ct=(c,r)=>{const v=cv(c,r);if(v&&v.e)throw v;return v};
const rt=n=>n[0]=='R'?n:null;
const cf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ev=n=>{switch(n[0]){
case 'l':return n[1];
case 'R':if(n[1]!=n[3]||n[2]!=n[4])throw V;return ct(n[1],n[2]);
case 'n':throw Z;
case 'u':{const v=ev(n[2]);if(n[1]=='+')return v;return -N(v)||0}
case 'p':return N(ev(n[1]))/100
case 'f':{const f=Fn[n[1]];if(!f)throw Z;return f(n[2])}
default:return bn(n[1],ev(n[2]),ev(n[3]))}};
const bn=(o,a,b)=>{
if(o=='&')return T(a)+T(b);
if(pr(o)==1){const c=ord(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=N(a),y=N(b);
if(o=='+'||o=='-'||o=='*')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/'){if(y==0)throw D;return fin(x/y)}
if(x==0&&y==0)throw M;if(x==0&&y<0)throw D;
const p=x**y;if(p!==p)throw M;return fin(p)};
const nums=a=>{const o=[];for(const x of a){const q=rt(x);if(q){for(const v of cf(q)){if(v&&v.e)throw v;if(typeof v=='number')o.push(v)}}else o.push(N(ev(x)))}return o};
const lk=(v,q,t)=>{const l=cf(q);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x&&x.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const ar=(a,lo,hi,f)=>{if(a.length<lo||a.length>hi)throw V;return f()};
const iw=a=>Math.trunc(N(ev(a)));
const vr=(a,i)=>{const v=ev(a[0]);if(v===null)throw A;const q=rt(a[i]);if(!q)throw V;return[v,q]};
const sd=(a,l)=>ar(a,1,2,()=>{const t=T(ev(a[0]));const n=a.length==2?iw(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):n==0?'':t.slice(-n)});
const EP=Date.UTC(1899,11,30);
const pt=(a,k)=>ar(a,1,1,()=>{const n=iw(a[0]);if(n<61||n>2958465)throw M;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]});
const tt=a=>{const x=nums(a);let s=0;for(const v of x)s+=v;return[s,x.length]};
const e2=(a,c)=>{const x=nums(a);let m=x.length?x[0]:0;for(const v of x)if(c(v,m))m=v;return m};
const Fn={
SUM:a=>{const r=tt(a);return fin(r[0])},
AVERAGE:a=>{const r=tt(a);if(!r[1])throw D;return fin(r[0]/r[1])},
MIN:a=>e2(a,(v,m)=>v<m),MAX:a=>e2(a,(v,m)=>v>m),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of cf(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}}return n},
IF:a=>ar(a,2,3,()=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false}),
VLOOKUP:a=>ar(a,3,4,()=>{const[v,q]=vr(a,1);const col=iw(a[2]);const ap=a.length<4||B(ev(a[3]));if(col<1)throw V;if(col>q[3]-q[1]+1)throw R;const k=lk(v,[0,q[1],q[2],q[1],q[4]],ap?1:0);if(k<0)throw A;return ct(q[1]+col-1,q[2]+k)}),
INDEX:a=>ar(a,2,3,()=>{const q=rt(a[0]);if(!q)throw V;let row=iw(a[1]),col=1;if(a.length==3)col=iw(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)throw V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)throw R;return ct(q[1]+col-1,q[2]+row-1)}),
MATCH:a=>ar(a,2,3,()=>{const[v,q]=vr(a,1);const t=a.length==3?Math.sign(iw(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])throw A;const k=lk(v,q,t);if(k<0)throw A;return k+1}),
CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q?cf(q):[ev(x)]){if(v&&v.e)throw v;s+=T(v)}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>ar(a,1,1,()=>T(ev(a[0])).length),
DATE:a=>ar(a,3,3,()=>{const[y,m,d]=a.map(iw);const s=(Date.UTC(y,m-1,d)-EP)/864e5;if(y<1900||y>9999||s<61||s>2958465)throw M;return s}),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
for(const id of fs.readdirSync(IN)){
const ls=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n');
cs=new Map();fm=[];vs.clear();sr.clear();
for(const l of ls){if(!l)continue;const t=l.indexOf('\t'),c=cc(l),r=+l.slice(1,t),s=l.slice(t+1),f=s[0]=='=',x={c,r,f,s:l.slice(0,t),v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&s==+s?+s:s};if(f){CU=x;x.a=(Q=tk(s.slice(1)),I=0,ex(1));fm.push(x)}cs.set(r*32+c,x)}
let out='';
for(const x of fm){const v=cv(x.c,x.r);out+=x.s+'\t'+(v&&v.e?v.e:v===null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v+'')+'\n'}
fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',out)}
