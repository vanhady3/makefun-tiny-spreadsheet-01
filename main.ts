const fs=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
X=c=>{throw{e:{V:'#VALUE!',D:'#DIV/0!',U:'#NUM!',A:'#N/A',F:'#REF!',M:'#NAME?',C:'#CIRC!'}[c]}},Y=v=>v&&typeof v=='object',t=v=>typeof v,z=v=>v===+v?0:''+v===v?'':false,NR=/^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i,WB=/^-?\d+(\.\d+)?$/,
N=v=>{if(v===+v)return v;if(v===!!v)return v?1:0;if(v===null)return 0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);return NR.test(s)?+s/(99*p+1):X('V')},
T=v=>''+v===v?v:v===null?'':v===!!v?v?'TRUE':'FALSE':+v.toPrecision(15)+'',
B=v=>{if(v===!!v)return v;if(v===+v)return!!v;if(v===null)return false;v=v.toLowerCase();return v=='true'?true:v=='false'?false:X('V')},
K=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);let x='nsb'.indexOf(t(a)[0])-'nsb'.indexOf(t(b)[0]);if(x)return x;if(''+a===a)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
H=(o,a,b)=>{a=N(a);b=N(b);let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:X('D'):a**b;if(o=='^'&(!a&b<=0||isNaN(r)))X(!a&b<0?'D':'U');return isFinite(r)?r:X('U')},
D=(y,m,d)=>{if(m<=2)y--;m+=m>2?-3:9;let e=y/400|0,o=y-e*400;return e*146097+o*365+~~(o/4)-~~(o/100)+~~((153*m+2)/5)+d-1-719468},EP=D(1899,12,30);
let M,C,W,w=[];
function P(f){w=[];f=f.replace(/"(""|[^"])*"| /g,m=>m[0]>' '?m:'');let i=0;
function p(){let c=f[i];
if(c=='('){i++;let x=e();i++;return x}
if(c=='"'){let m=f.slice(i).match(/^"((?:""|[^"])*)"/);i+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(c>='0'&&c<='9'){let m=f.slice(i).match(/^\d+\.?\d*(e[+-]?\d+)?/i);i+=m[0].length;return['n',+m[0]]}
let m=f.slice(i).match(/^\$?([A-Za-z])\$?(\d+)/);
if(m){i+=m[0].length;let a=(m[1].charCodeAt(0)|32)-97,b=+m[2];w.push(a+','+b);if(f[i]==':'){i++;let z=f.slice(i).match(/^\$?([A-Za-z])\$?(\d+)/),c=(z[1].charCodeAt(0)|32)-97,d=+z[2],e=a<c?a:c,h=a<c?c:a,j=b<d?b:d,k=b<d?d:b;i+=z[0].length;for(let x=e;x<=h;x++)for(let y=j;y<=k;y++)w.push(x+','+y);return['g',e,j,h,k]}return['r',a,b,a,b]}
let y=(f.slice(i).match(/^[A-Za-z]+/)||[''])[0].toUpperCase();i+=y.length||1;if(y=='TRUE')return['b',true];if(y=='FALSE')return['b',false];if(f[i]=='('){i++;let A=[];while(f[i]!=')'){A.push(e());if(f[i]==',')i++}i++;return['c',y,A]}return['e','M']}
function u(){if('+-'.includes(f[i]))return['u',f[i++],u()];let x=p();for(;f[i]=='%';)x=['u',f[i++],x];return x}
function v(){let x=u();for(;f[i]=='^';)x=['o',f[i++],x,u()];return x}
function m(){let x=v();for(;~'*/'.indexOf(f[i]);)x=['o',f[i++],x,v()];return x}
function a(){let x=m();for(;~'+-'.indexOf(f[i]);)x=['o',f[i++],x,m()];return x}
function t(){let x=a();for(;f[i]=='&';)x=['o',f[i++],x,a()];return x}
function e(){let x=t(),q;while(q=f.slice(i).match(/^(<[=>]?|>=?|=)/)){i+=q[0].length;x=['o',q[0],x,t()]}return x}
return e()}
const g=k=>{let x=M.get(k);if(!x||!x.f)return x?x.v:null;if(k in W)return W[k];return W[k]=C[k]||R(x.f)},
J=n=>n.slice(1),
L=n=>{let o=[],q=J(n);for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c+','+r));return o},
gv=k=>{let v=g(k);if(Y(v))throw v;return v},
it=(a,f,e)=>{for(let x of a){if('rg'.includes(x[0]))L(x).forEach(v=>f(v,1));else f(e(x))}},
A=(a,l,u)=>{if(a.length<l|a.length>u)X('V')},
J2=(a,i)=>{if(!'rg'.includes(a[i][0]))X('V');return J(a[i])},
R=n=>{try{return V(n)}catch(e){return e.e?e:{e:'#VALUE!'}}},
G=x=>Math.trunc(N(V(x))),
S=(v,l,ty)=>{let b=-1;for(let i=0;i<l.length;i++){let c=l[i];if(c===null|Y(c)|t(c)!=t(v))continue;let k=K(c,v);if(!ty){if(!k)return i}else{if(ty==1?k>0:k<0)break;b=i}}return b},
Z=v=>v==null?0:v===+v?''+v:''+v===v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':v.e;
function V(n){let w=n[0];
if(w=='r')return gv(n[1]+','+n[2]);
if(w=='g')X('V');
if(w=='e')X(n[1]);
if(w=='u'){let v=V(n[2]);return n[1]=='+'?v:n[1]=='%'?N(v)/100:-N(v)}
if(w=='o'){let a=V(n[2]),b=V(n[3]),o=n[1];if(o=='&')return T(a)+T(b);if('<><=>='.includes(o)){let c=K(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}return H(o,a,b)}
if(w=='c')return F(n);
return n[1]}
function F(n){let f=n[1],a=n[2];
if('SUM AVERAGE MIN MAX'.includes(f)){if(!a.length)X('V');let s=0,c=0,j=1/0,k=-1/0;it(a,(v,r)=>{if(Y(v))throw v;if(r&v!==+v)return;v=N(v);s+=v;c++;j=v<j?v:j;k=v>k?v:k},V);if(!isFinite(s))X('U');return f=='SUM'?s:f=='AVERAGE'?c?s/c:X('D'):f=='MIN'?c?j:0:c?k:0}
if(f=='COUNT'){if(!a.length)X('V');let c=0;it(a,(v,r)=>{if(Y(v))return;if(v===+v)c++;else if(!r&v!==null)try{v===!!v?c++:(N(v),c++)}catch(e){}},R);return c}
if(f=='IF'){A(a,2,3);let c=B(V(a[0]));return c?V(a[1]):a.length>2?V(a[2]):false}
if(f=='VLOOKUP'){A(a,3,4);let v=V(a[0]);if(v===null)X('A');let q=J2(a,1),l=G(a[2]),p=a.length==4?B(V(a[3])):true;if(l<1)X('V');if(l>q[2]-q[0]+1)X('F');let i=S(v,L(['g',q[0],q[1],q[0],q[3]]),p?1:0);if(i<0)X('A');return gv(q[0]+l-1+','+(q[1]+i))}
if(f=='INDEX'){A(a,2,3);let q=J2(a,0),r=G(a[1]),h=q[3]-q[1]+1,w=q[2]-q[0]+1,c=1;if(a.length==3)c=G(a[2]);else if(h==1&w>1){c=r;r=1}if(r<1|c<1)X('V');if(r>h|c>w)X('F');return gv(q[0]+c-1+','+(q[1]+r-1))}
if(f=='MATCH'){A(a,2,3);let v=V(a[0]);if(v===null)X('A');let q=J2(a,1),y=a.length==3?G(a[2]):1;y=y>0?1:y<0?-1:0;if(q[3]-q[1]>0&q[2]-q[0]>0)X('A');let i=S(v,L(a[1]),y);if(i<0)X('A');return i+1}
if(f=='CONCAT'){if(!a.length)X('V');let o='';it(a,v=>{if(Y(v))throw v;o+=T(v)},V);return o}
if('LEFT RIGHT'.includes(f)){A(a,1,2);let t=T(V(a[0])),m=1;if(a.length==2)m=G(a[1]);if(m<0)X('V');if(f=='LEFT')return t.slice(0,m);return m==0?'':t.slice(-m)}
if(f=='LEN'){A(a,1,1);return T(V(a[0])).length}
if(f=='DATE'){A(a,3,3);let y=G(a[0]),m=G(a[1]),d=G(a[2]);if(y<1900|y>9999)X('U');m+=119999;y+=(m/12|0)-10000;m=m%12+1;let s=D(y,m,1)+d-1-EP;if(s<61|s>2958465)X('U');return s}
if('YEAR MONTH DAY'.includes(f)){A(a,1,1);let s=Math.floor(N(V(a[0])));if(s<61|s>2958465)X('U');let y=1900+(s/365|0),m=1;s+=EP;while(D(y+1,1,1)<=s)y++;while(D(y,1,1)>s)y--;while(D(y,m+1,1)<=s)m++;if(f=='YEAR')return y;if(f=='MONTH')return m;return s-D(y,m,1)+1}
X('M')}
for(let id of fs.readdirSync(I)){let d=I+'/'+id;if(!fs.existsSync(d+'/workbook.txt'))continue;M=new Map();
for(let ln of fs.readFileSync(d+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[f,y]=ln.split('\t'),c=f.charCodeAt()-65,r=+f.slice(1),x;x=y[0]=='='?{f:P(y.slice(1)),e:w}:y[0]=="'"?{v:y.slice(1)}:y=='TRUE'||y=='FALSE'?{v:y=='TRUE'}:WB.test(y)?{v:+y}:{v:y};M.set(c+','+r,x)}
C={};W={};let z=[];for(let[k,x]of M)if(x.f)z.push(k);let h={};for(let k of z)h[k]=M.get(k).e.filter(q=>M.get(q)?.f);
for(let k of z){let s={},d=x=>{if(x==k)return C[k]={e:'#CIRC!'};if(s[x])return;s[x]=1;for(let y of h[x])d(y)};for(let y of h[k])d(y)}
let o='';for(let[k,x]of M)if(x.f){let[a,b]=k.split(',');o+=String.fromCharCode(+a+65)+b+'\t'+Z(g(k))+'\n'}
let y=O+'/'+id;fs.mkdirSync(y,{recursive:true});fs.writeFileSync(y+'/values.txt',o)}
