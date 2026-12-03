const fs=process.getBuiltinModule('node:fs');
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=v=>!!v?.e,K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const[DV,VA,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const N=v=>K(v)===0?v:v===null?0:E(v)?v:K(v)===2?v?1:0:(m=>m?+m[1]/(m[2]?100:1):VA)(/^\s*([+-]?[\d.]+)\s*(%?)\s*$/.exec(v));
const T=v=>K(v)===1?v:v===null?'':E(v)?v:K(v)===2?(v?'TRUE':'FALSE'):v===0?'0':String(+v.toPrecision(15));
const Y=v=>E(v)?v:typeof v==='boolean'?v:v===null?false:K(v)===0?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VA)(v.toUpperCase());
function D(a,b){if(a===null)a=[0,'',false][K(b)];if(b===null)b=[0,'',false][K(a)];const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const cr=s=>[s.charCodeAt()-64,+s.slice(1)];
function ps(s,dp){const t=[...s.matchAll(/(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1)]:m[3]?['r',m[3].replaceAll('$','')]:m[5]?['w',m[5].toUpperCase()]:['o',m[6]]),P=o=>o==='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o==='&'?2:'=<>'.includes(o[0])?1:0;let i=0,lq=null;const op=v=>t[i]?.[0]==='o'&&t[i][1]===v;
function pr(){const x=t[i++];lq=null;if('ns'.includes(x[0]))return x[0]==='n'?''+x[1]:JSON.stringify(x[1]);if(x[0]==='r'){const p=x[1].split(':'),a=cr(p[0]),b=p[1]?cr(p[1]):a,q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];dp.push(q);lq=q;return p[1]?`R(${q})`:`C(${a})`}if(x[0]==='w'){if(op('(')){i++;const a=[];while(!op(')')){a.push([ex(1),lq]);if(op(','))i++;else break}i++;lq=null;const n=x[1];if(n==='IF')return`(x=>E(x)?x:x?${a[1][0]}:${a[2]?.[0]??'false'})(Y(${a[0][0]}))`;const rp=n==='INDEX'?0:n[0]==='V'||n==='MATCH'?1:-1,all='SUM AVERAGE MIN MAX COUNT CONCAT'.includes(n);return`Z('${n}',[${a.map((g,j)=>g[1]&&(all||j===rp)?`R(${g[1]})`:g[0]).join(',')}])`}return x[1]==='TRUE'||x[1]==='FALSE'?x[1].toLowerCase():'NM'}const e=ex(1);i++;return e}
function un(){if(op('-')||op('+')){const o=t[i++][1],a=un();lq=null;return o==='+'?a:`U(${a})`}return pr()}function pc(){let a=un();while(op('%')){i++;a=`P(${a})`;lq=null}return a}function ex(m){let a=pc();while(P(t[i]?.[1]??'(')>=m){const o=t[i++][1];a=`O('${o}',${a},${ex(P(o)+1)})`;lq=null}return a}return ex(1)}
function s(tx){const G=[],F=[];for(const ln of tx.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),c=rf.charCodeAt()-64,r=+rf.slice(1),f=ct[0]==='=';const x={c,r,rf,f,dp:[]};if(f)x.code=ps(ct.slice(1),x.dp);else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'||ct==='FALSE'?ct==='TRUE':isNaN(ct)?ct:+ct;G[r*32+c]=x;if(f)F.push(x)}
F.forEach(f=>f.deps=F.filter(g=>f.dp.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])));
const v=(f,g,s)=>g===f||(!s.has(g)&&(s.add(g),g.deps.some(h=>v(f,h,s))));for(const f of F)if(f.deps.some(g=>v(f,g,new Set())))f.cc=1;
function C(c,r){const x=G[r*32+c];return!x?null:!x.f?x.v:x.cc?CI:x.v===undefined?(x.v=x.run()??0):x.v}
const R=(...q)=>({e:'#VALUE!',q}),g=q=>{const w=q[2]-q[0]+1;return Array.from({length:w*(q[3]-q[1]+1)},(_,k)=>C(q[0]+k%w,q[1]+(k/w|0)))};
const L=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||E(x)||K(x)!==K(v))continue;const o=D(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},W=v=>E(v)?v:Math.trunc(v),B=(q,rw,co)=>rw<1||co<1?VA:rw>q[3]-q[1]+1||co>q[2]-q[0]+1?RF:null;
const V=a=>E(a[0])?a[0]:a[0]===null?NA:a[1]?.q?[a[0],a[1].q]:VA;
const S=(a,lf)=>{const t=T(a[0]),n=a[1]===undefined?1:W(N(a[1]));if(E(t))return t;if(E(n))return n;return lf?t.slice(0,n):t.slice(-n)};
const Q=(a,k)=>{let n=N(a[0]);if(E(n))return n;const d=new Date((Math.floor(n)-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
function Z(n,a){
if('SUM AVERAGE MIN MAX'.includes(n)){const x=[];for(const v of a){if(v?.q){const vs=g(v.q),e=vs.find(E);if(e)return e;x.push(...vs.filter(z=>K(z)===0))}else{const z=N(v);if(E(z))return z;x.push(z)}}const s=x.reduce((s,v)=>s+v,0);return n==='SUM'?s:n==='AVERAGE'?x.length?s/x.length:DV:x.length?(n==='MIN'?Math.min(...x):Math.max(...x)):0}
if(n==='COUNT'){let c=0;for(const v of a){if(v?.q)c+=g(v.q).filter(x=>K(x)===0).length;else if(v!==null&&!E(v)&&(K(v)!==1||!E(N(v))))c++}return c}
if(n==='VLOOKUP'){const z=V(a);if(E(z))return z;const[v,q]=z,co=W(N(a[2]));if(E(co))return co;const ap=a[3]===undefined||Y(a[3]);if(E(ap))return ap;const k=L(v,g([q[0],q[1],q[0],q[3]]),ap?1:0);return B(q,1,co)??(k<0?NA:C(q[0]+co-1,q[1]+k))}
if(n==='INDEX'){const q=a[0]?.q;if(!q)return VA;let rw=W(N(a[1]));if(E(rw))return rw;let co=a[2]===undefined?1:W(N(a[2]));if(E(co))return co;return B(q,rw,co)??C(q[0]+co-1,q[1]+rw-1)}
if(n==='MATCH'){const z=V(a);if(E(z))return z;const[v,q]=z,u=a[2]===undefined?1:W(N(a[2]));if(E(u))return u;const k=L(v,g(q),Math.sign(u));return k<0?NA:k+1}
if(n==='CONCAT'){let s='';for(const v of a){for(const x of v?.q?g(v.q):[v]){const t=T(x);if(E(t))return t;s+=t}}return s}
if(n==='LEFT'||n==='RIGHT')return S(a,n==='LEFT');
if(n==='LEN'){const t=T(a[0]);return E(t)?t:t.length}
if(n==='DATE'){const p=a.map(x=>W(N(x))),e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;return Date.UTC(p[0],p[1]-1,p[2])/864e5+25569}
if(n==='YEAR'||n==='MONTH'||n==='DAY')return Q(a,n==='YEAR'?0:n==='MONTH'?1:2);return NM}
function O(o,a,b){if(o==='&'){const s=T(a),t=T(b);return E(s)?s:E(t)?t:s+t}if('=<>'.includes(o[0])){if(E(a))return a;if(E(b))return b;const x=D(a,b);return o==='='?!x:o==='<>'?!!x:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}const x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;const p=Math.pow(x,y);return o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(y===0?DV:x/y):x===0&&y===0?NU:Number.isNaN(p)?NU:p}
const U=v=>{const x=N(v);return E(x)?x:-x||0},P=v=>E(N(v))?N(v):N(v)/100;
F.forEach(f=>f.run=eval('()=>'+f.code));
const fm=v=>E(v)?v.e:v===null?'0':K(v)===1?JSON.stringify(v):K(v)===2?(v?'TRUE':'FALSE'):''+(v===0?0:v);return F.map(f=>f.rf+'\t'+fm(C(f.c,f.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,s(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))}
