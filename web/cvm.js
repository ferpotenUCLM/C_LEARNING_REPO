// ───────── CVM: un compilador de C a generadores de JavaScript, con memoria vigilada, hilos y procesos ─────────
// Cada función de C se traduce a una función* de JS. Cada `yield` es un punto donde el planificador puede cambiar de hilo.
class CError extends Error{constructor(m,ln,kind='compilación'){super(m);this.ln=ln;this.kind=kind}}
const u8enc=new TextEncoder(),u8dec=new TextDecoder();
// ── tipos
const ti=(name,size,sg,x)=>({k:'i',name,size,al:size,sg,...x});
const TY={char:ti('char',1,1),schar:ti('signed char',1,1),uchar:ti('unsigned char',1,0),short:ti('short',2,1),ushort:ti('unsigned short',2,0),int:ti('int',4,1),uint:ti('unsigned int',4,0),long:ti('long',8,1),ulong:ti('unsigned long',8,0),bool:ti('bool',1,0,{bool:1}),
  float:{k:'f',name:'float',size:4,al:4},double:{k:'f',name:'double',size:8,al:8},void:{k:'v',name:'void',size:1,al:1}};
const ptrT=to=>({k:'p',to,size:8,al:8}),arrT=(of,n)=>({k:'a',of,n,size:n==null?0:n*of.size,al:of.al}),fnT=(ret,ps,va)=>({k:'fn',ret,ps,va,size:1,al:1});
const mkStruct=(name,fs,un)=>{const t={k:'s',name,un,f:[],size:0,al:1};layout(t,fs);return t};
function layout(t,fs){let o=0,al=1;t.f=fs.map(([name,ty])=>{if(t.un)o=0;else o=Math.ceil(o/ty.al)*ty.al;const r={name,ty,off:o};o+=ty.size;al=Math.max(al,ty.al);t.max=Math.max(t.max||0,ty.size);return r});t.al=al;t.size=Math.ceil((t.un?t.max||0:o)/al)*al;t.ok=1}
const tname=t=>t.k==='p'?t.to.k==='fn'?tname(t.to.ret)+' (*)('+t.to.ps.map(p=>tname(p.ty)).join(', ')+')':tname(t.to)+' *':t.k==='a'?tname(t.of)+'['+(t.n??'')+']':t.k==='s'?(t.un?'union ':'struct ')+(t.name||'anónima'):t.k==='fn'?'función':t.name;
const is64=t=>t.k==='i'&&t.size===8,isNum=t=>t.k==='i'||t.k==='f',isInt=t=>t.k==='i';
const opaque=(n,s)=>({k:'s',name:n,f:[],size:s,al:8,ok:1,opaque:1});
const sameT=(a,b)=>a===b||(a.k===b.k&&(a.k==='p'?sameT(a.to,b.to):a.k==='i'||a.k==='f'?a.size===b.size&&a.sg===b.sg:a.k==='a'?sameT(a.of,b.of):a.k==='s'?false:a.k!=='fn'||a.ps.length===b.ps.length));
const STD_T={size_t:TY.ulong,ssize_t:TY.long,ptrdiff_t:TY.long,off_t:TY.long,time_t:TY.long,clock_t:TY.long,int8_t:TY.schar,uint8_t:TY.uchar,int16_t:TY.short,uint16_t:TY.ushort,int32_t:TY.int,uint32_t:TY.uint,int64_t:TY.long,uint64_t:TY.ulong,uintptr_t:TY.ulong,intptr_t:TY.long,uintmax_t:TY.ulong,pid_t:TY.int,mode_t:TY.uint,bool:TY.bool,
  pthread_t:TY.ulong,pthread_mutex_t:opaque('pthread_mutex_t',40),pthread_cond_t:opaque('pthread_cond_t',48),pthread_attr_t:opaque('pthread_attr_t',56),pthread_barrier_t:opaque('pthread_barrier_t',32),pthread_rwlock_t:opaque('pthread_rwlock_t',56),pthread_once_t:TY.int,sem_t:opaque('sem_t',32),FILE:opaque('FILE',216),
  atomic_int:{...TY.int,at:1},atomic_uint:{...TY.uint,at:1},atomic_long:{...TY.long,at:1},atomic_ulong:{...TY.ulong,at:1},atomic_bool:{...TY.bool,at:1},atomic_size_t:{...TY.ulong,at:1},atomic_flag:{...TY.bool,at:1}};
const T_FILE=ptrT(STD_T.FILE),T_TIMESPEC=mkStruct('timespec',[['tv_sec',TY.long],['tv_nsec',TY.long]]);
// ── léxico
const PUNCT=['<<=','>>=','...','->','++','--','<<','>>','<=','>=','==','!=','&&','||','+=','-=','*=','/=','%=','&=','|=','^=','##','{','}','(',')','[',']',';',',','<','>','=','+','-','*','/','%','&','|','^','~','!','?',':','.','#'];
const ESC={n:10,t:9,r:13,0:0,a:7,b:8,f:12,v:11,e:27,'\\':92,'"':34,"'":39,'?':63};
function lex(src){const out=[];let i=0,ln=1,nl=true,sp=false;const n=src.length;const E=m=>{throw new CError(m,ln)};
  const chars=q=>{const b=[];i++;for(;;){if(i>=n||src[i]==='\n')E(q==='"'?'Comillas sin cerrar: falta " al final del texto':"Comilla simple sin cerrar");const c=src[i];if(c===q){i++;return b}
      if(c==='\\'){const d=src[++i];if(d==='\n'){i++;ln++;continue}if(d==='x'){i++;let v='';while(/[0-9a-fA-F]/.test(src[i]||'')){v+=src[i++]}b.push(parseInt(v,16)&255)}else if(/[0-7]/.test(d)){let v='';while(v.length<3&&/[0-7]/.test(src[i]))v+=src[i++];b.push(parseInt(v,8)&255)}else{if(!(d in ESC))E('Secuencia de escape desconocida: \\'+d);b.push(ESC[d]);i++}}
      else{const cp=String.fromCodePoint(src.codePointAt(i));b.push(...u8enc.encode(cp));i+=cp.length}}};
  while(i<n){const c=src[i];
    if(c==='\n'){i++;ln++;nl=true;continue}if(c==='\\'&&/^\\\r?\n/.test(src.slice(i,i+3))){i+=src[i+1]==='\r'?3:2;ln++;continue}
    if(/\s/.test(c)){i++;sp=true;continue}
    if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}
    if(c==='/'&&src[i+1]==='*'){const e=src.indexOf('*/',i+2);if(e<0)E('Comentario /* sin cerrar');for(;i<e+2;i++)if(src[i]==='\n')ln++;sp=true;continue}
    const t={ln,nl,sp};nl=false;sp=false;out.push(t);
    if(/[A-Za-z_]/.test(c)){let j=i;while(/\w/.test(src[j]||''))j++;t.t='id';t.v=src.slice(i,j);i=j;continue}
    if(/\d/.test(c)||(c==='.'&&/\d/.test(src[i+1]||''))){const m=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)([uUlLfF]*)/.exec(src.slice(i,i+80));i+=m[0].length;if(/\w/.test(src[i]||''))E('Número mal escrito: '+m[0]+src[i]);t.t='num';t.raw=m[0];const s=m[1],sf=m[2].toLowerCase();
      if(!/^0[xXbB]/.test(s)&&/[.eE]/.test(s)){t.ty=sf.includes('f')?TY.float:TY.double;t.v=t.ty===TY.float?Math.fround(+s):+s}
      else{const v=BigInt(/^0\d+$/.test(s)?'0o'+s:s),dec=!/^0./.test(s);let ty=sf.includes('l')?(sf.includes('u')||v>0x7fffffffffffffffn?TY.ulong:TY.long):sf.includes('u')?(v>0xffffffffn?TY.ulong:TY.uint):v<=0x7fffffffn?TY.int:!dec&&v<=0xffffffffn?TY.uint:v<=0x7fffffffffffffffn?TY.long:TY.ulong;t.ty=ty;t.v=is64(ty)?v:Number(v)}continue}
    if(c==='"'){t.t='str';t.v=chars('"');continue}
    if(c==="'"){t.t='chr';const b=chars("'");if(!b.length)E("Carácter vacío ''");if(b.length>1)E("Un char guarda un solo byte: usa comillas dobles para textos");t.v=b[0]<<24>>24;continue}
    const p=PUNCT.find(p=>src.startsWith(p,i));if(!p)E('Símbolo inesperado: '+c);t.t='p';t.v=p;i+=p.length}
  out.push({t:'eof',v:'fin del archivo',ln,nl:true});return out}
// ── preprocesador
const PRE=`#define NULL ((void*)0)
#define EOF (-1)
#define EXIT_SUCCESS 0
#define EXIT_FAILURE 1
#define RAND_MAX 2147483647
#define true 1
#define false 0
#define CHAR_BIT 8
#define CHAR_MIN (-128)
#define CHAR_MAX 127
#define SCHAR_MAX 127
#define UCHAR_MAX 255
#define SHRT_MIN (-32768)
#define SHRT_MAX 32767
#define USHRT_MAX 65535
#define INT_MAX 2147483647
#define INT_MIN (-2147483647-1)
#define UINT_MAX 4294967295u
#define LONG_MAX 9223372036854775807L
#define LONG_MIN (-9223372036854775807L-1)
#define ULONG_MAX 18446744073709551615uL
#define SIZE_MAX 18446744073709551615uL
#define INT32_MAX 2147483647
#define UINT8_MAX 255
#define UINT32_MAX 4294967295u
#define UINT64_MAX 18446744073709551615uL
#define FLT_EPSILON 1.1920929e-7f
#define DBL_EPSILON 2.220446049250313e-16
#define DBL_MAX 1.7976931348623157e308
#define M_PI 3.14159265358979323846
#define M_E 2.7182818284590452354
#define SEEK_SET 0
#define SEEK_CUR 1
#define SEEK_END 2
#define BUFSIZ 8192
#define CLOCKS_PER_SEC 1000000L
#define CLOCK_MONOTONIC 1
#define CLOCK_REALTIME 0
#define STDIN_FILENO 0
#define STDOUT_FILENO 1
#define STDERR_FILENO 2
#define O_RDONLY 0
#define O_WRONLY 1
#define O_RDWR 2
#define O_CREAT 64
#define O_TRUNC 512
#define O_APPEND 1024
#define WIFEXITED(s) (((s)&127)==0)
#define WEXITSTATUS(s) (((s)>>8)&255)
#define WNOHANG 1
#define PTHREAD_MUTEX_INITIALIZER {0}
#define PTHREAD_COND_INITIALIZER {0}
#define PTHREAD_RWLOCK_INITIALIZER {0}
#define PTHREAD_ONCE_INIT 0
#define PTHREAD_BARRIER_SERIAL_THREAD (-1)
#define ATOMIC_VAR_INIT(x) (x)
#define ATOMIC_FLAG_INIT 0
#define memory_order_relaxed 0
#define memory_order_consume 1
#define memory_order_acquire 2
#define memory_order_release 3
#define memory_order_acq_rel 4
#define memory_order_seq_cst 5
#define PRIu64 "lu"
#define PRId64 "ld"
#define PRIx64 "lx"
#define PRIX64 "lX"
#define PRIu32 "u"
#define PRId32 "d"
#define PRIx32 "x"
#define PRIX32 "X"
#define PRIu8 "u"
#define PRIx8 "x"
#define PRIu16 "u"
#define PRIx16 "x"
#define assert(e) ((e)?(void)0:__assert_fail(#e,__LINE__))
#define __STDC_VERSION__ 201710L
`;
function preprocess(toks,{base}={}){const mac=base?new Map(base):new Map(),inc=new Set(),done=[],warn=[];let out=[];const flush=()=>{for(const t of expand(out))done.push(t);out=[]};let i=0;const stack=[];const E=(m,t)=>{throw new CError(m,t.ln)};const active=()=>stack.every(s=>s.on);
  const str=ts=>ts.map((t,i)=>(i&&t.sp?' ':'')+txt(t)).join('');const txt=t=>t.t==='str'?'"'+u8dec.decode(new Uint8Array(t.v)).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/"/g,'\\"')+'"':t.t==='chr'?t.v===10?"'\\n'":"'"+String.fromCharCode(t.v)+"'":t.t==='num'?t.raw:t.v;
  const expand=(ts,hide=new Set())=>{const o=[];for(let i=0;i<ts.length;i++){const t=ts[i];if(t.t!=='id'||hide.has(t.v)||t.nx){o.push(t);continue}
      if(t.v==='__LINE__'){o.push({...t,t:'num',v:t.ln,raw:String(t.ln),ty:TY.int});continue}if(t.v==='__FILE__'){o.push({...t,t:'str',v:[...u8enc.encode('programa.c')]});continue}
      const m=mac.get(t.v);if(!m){o.push(t);continue}let body;
      if(m.ps){if(ts[i+1]?.v!=='('||ts[i+1].t!=='p'){o.push(t);continue}let d=0,j=i+1;const args=[[]];for(;;j++){const u=ts[j];if(!u||u.t==='eof')E('Falta ) al usar la macro '+t.v,t);if(u.t==='p'){if(u.v==='('&&d++===0)continue;if(u.v===')'&&--d===0)break;if(u.v===','&&d===1&&!(m.va&&args.length>=m.ps.length)){args.push([]);continue}}args.at(-1).push(u)}
        if(m.ps.length===0&&args.length===1&&!args[0].length)args.pop();if(m.va&&args.length<m.ps.length)args.push([]);if(args.length!==m.ps.length)E(`La macro ${t.v} espera ${m.ps.length} argumentos y recibe ${args.length}`,t);i=j;body=[];
        for(let k=0;k<m.b.length;k++){const u=m.b[k],pi=u.t==='id'?m.ps.indexOf(u.v):-1;const nx=m.b[k+1];
          if(u.v==='#'&&u.t==='p'&&nx&&m.ps.includes(nx.v)){body.push({t:'str',v:[...u8enc.encode(str(args[m.ps.indexOf(nx.v)]))],sp:u.sp});k++;continue}
          if(u.v==='##'){const a=body.pop(),q=m.ps.indexOf(nx.v);const r=q>=0?args[q]:[nx];if(a&&a.v===','&&!r.length&&m.va){k++;continue}const z=lex((a?txt(a):'')+(r[0]?txt(r[0]):'')).slice(0,-1);body.push(...z,...r.slice(1));k++;continue}
          if(pi>=0){const paste=nx&&nx.v==='##';body.push(...(paste?args[pi]:expand(args[pi],hide)).map((x,q)=>q?x:{...x,sp:u.sp}))}else body.push(u)}}
      else body=m.b;
      const r=expand(body.map(x=>({...x,ln:t.ln,nl:false,mac:t.v})),new Set(hide).add(t.v));if(r[0])r[0]={...r[0],sp:t.sp};
      // el resultado puede formar una llamada con lo que sigue
      const last=r.at(-1);if(last&&last.t==='id'&&mac.get(last.v)?.ps&&ts[i+1]?.v==='('&&!hide.has(last.v)&&last.v!==t.v){r.pop();o.push(...r);ts=[...ts.slice(0,i+1),last,...ts.slice(i+1)];continue}o.push(...r)}return o};
  const cond=(ts,t0)=>{const a=[];for(let i=0;i<ts.length;i++){if(ts[i].v==='defined'){const p=ts[i+1]?.v==='(';const n=ts[i+(p?2:1)];a.push({t:'num',v:mac.has(n?.v)?1:0,raw:mac.has(n?.v)?'1':'0'});i+=p?3:1}else a.push(ts[i])}const s=expand(a).map(t=>t.t==='id'?'0':t.t==='num'?String(t.v):t.t==='chr'?t.v:t.v).join(' ');try{return !!Function('return ('+s+')')()}catch{E('No entiendo la condición de #if',t0)}};
  while(toks[i].t!=='eof'){const t=toks[i];
    if(t.nl&&t.v==='#'&&t.t==='p'){let j=i+1;const L=[];while(!toks[j].nl)L.push(toks[j++]);i=j;const d=L.shift();if(!d)continue;const D=d.v;
      if(D==='if'||D==='ifdef'||D==='ifndef'){const v=active()&&(D==='if'?cond(L,d):mac.has(L[0]?.v)===(D==='ifdef'));stack.push({on:v,done:v||!active()})}
      else if(D==='elif'){const s=stack.at(-1);if(!s)E('#elif sin #if',d);s.on=false;s.on=!s.done&&cond(L,d);s.done=s.done||s.on}
      else if(D==='else'){const s=stack.at(-1);if(!s)E('#else sin #if',d);s.on=!s.done;s.done=true}
      else if(D==='endif'){if(!stack.pop())E('#endif sin #if',d)}
      else if(!active())continue;
      else if(D==='define'){flush();const n=L.shift();if(!n||n.t!=='id')E('#define necesita un nombre',d);const m={b:L};if(L[0]&&L[0].v==='('&&!L[0].sp){m.ps=[];L.shift();while(L.length&&L[0].v!==')'){const p=L.shift();if(p.v==='...'){m.ps.push('__VA_ARGS__');m.va=1}else if(p.v!==',')m.ps.push(p.v)}L.shift()}mac.set(n.v,m)}
      else if(D==='undef'){flush();mac.delete(L[0]?.v)}
      else if(D==='include'){if(L[0]?.t==='str')E('El simulador trabaja con un solo archivo: copia aquí el contenido de la cabecera',d);inc.add(L.slice(1,-1).map(x=>x.v).join(''))}
      else if(D==='error')E('#error '+str(L),d);else if(D!=='pragma'&&D!=='line'&&D!=='warning')E('Directiva desconocida: #'+D,d);continue}
    if(active())out.push(t);i++}
  if(stack.length)E('Falta un #endif',toks[i]);out.push(toks[i]);flush();return{toks:done,mac,inc,warn,str}}
let PREMAC=null;const baseMacros=()=>PREMAC||(PREMAC=preprocess(lex(PRE)).mac);
/** Texto tras el preprocesador (para la lección de macros) */
function cppText(src){const r=preprocess(lex(src),{base:baseMacros()});let o='',l=0;for(const t of r.toks){if(t.t==='eof')break;if(t.ln!==l){o+=(o?'\n':'');l=t.ln}else if(t.sp)o+=' ';o+=r.str([t])}return o}
// ── compilador (una pasada: analiza y genera a la vez)
const KW=new Set('auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool _Atomic _Thread_local _Static_assert static_assert _Alignof'.split(' '));
const TKW=new Set('char const double enum extern float int long register short signed static struct typedef union unsigned void volatile inline auto _Bool _Atomic _Thread_local restrict'.split(' '));
function compile(src){
  const pp=preprocess(lex(src),{base:baseMacros()}),tk=pp.toks,inc=pp.inc;let p=0;const warns=[...pp.warn];const warn=(m,ln)=>{if(!warns.some(w=>w.m===m&&w.ln===ln))warns.push({m,ln})};
  const E=(m,t=tk[p])=>{throw new CError(m,t.ln)};const is=v=>tk[p].v===v&&tk[p].t!=='str'&&tk[p].t!=='chr'&&tk[p].t!=='num',eat=v=>is(v)&&(p++,true);
  const sh=t=>t.t==='str'?'un texto':t.t==='num'?t.raw:`«${t.v}»`;
  const need=(v,w)=>{if(!eat(v)){const a=tk[p-1]||tk[p];if(v===';')throw new CError(`Falta ; al final de la línea ${a.ln}`,a.ln);E(`Falta ${v} ${w||''} antes de ${sh(tk[p])}`)}};
  let addr=0x1000;const data=[],strs=new Map(),globals=[],metas=[],fns=new Map(),inits=[];const scopes=[new Map()],tags=[new Map()];let fn=null,tmpN=0;
  for(const k in STD_T)scopes[0].set(k,{kind:'td',ty:STD_T[k]});tags[0].set('timespec',T_TIMESPEC);
  const look=n=>{for(let i=scopes.length-1;i>=0;i--){const v=scopes[i].get(n);if(v)return v}};const tagL=n=>{for(let i=tags.length-1;i>=0;i--){const v=tags[i].get(n);if(v)return v}};
  const alloc=(sz,al)=>{addr=Math.ceil(addr/Math.max(al,1))*Math.max(al,1);const a=addr;addr+=sz+16;if(addr>0x40000)E('Demasiadas variables globales para el simulador');return a};
  const strLit=b=>{const k=b.join();if(!strs.has(k)){const a=alloc(b.length+1,1);strs.set(k,a);data.push([a,[...b,0]])}return strs.get(k)};
  const tmp=()=>{const n='t'+(++tmpN);if(fn)fn.tmps.push(n);else gt.push(n);return n};const gt=[];
  const slot=(sz,al)=>{fn.size=Math.ceil(fn.size/8)*8+16;fn.size=Math.ceil(fn.size/al)*al;const o=fn.size;fn.size+=sz;return o};
  const complete=(t,tok)=>{if(t.k==='s'&&!t.ok)E(`El compilador aún no conoce el contenido de ${tname(t)}`,tok);if(t.k==='v')E('No puede haber variables de tipo void',tok);return t};
  // tipos
  const isType=(t=tk[p])=>t.t==='id'&&(TKW.has(t.v)||(look(t.v)?.kind==='td'));
  const spec=()=>{let base=null,sg=null,ln=0,st={},at=false;const t0=tk[p];for(;;){const t=tk[p];if(t.t!=='id')break;const v=t.v;
      if(['const','volatile','restrict','register','auto','inline'].includes(v)){if(v==='const')st.const=1;p++}else if(v==='_Atomic'){at=true;p++;if(eat('(')){base=typeName();need(')')}}else if(v==='static'||v==='extern'||v==='typedef'||v==='_Thread_local'){st[v]=1;p++}
      else if(v==='signed'||v==='unsigned'){sg=v;p++}else if(v==='long'){ln++;p++}else if(v==='short'){ln=-1;p++}
      else if(v==='struct'||v==='union'){p++;base=structSpec(v==='union')}else if(v==='enum'){p++;let n=tk[p].t==='id'?tk[p++].v:null;if(eat('{')){let x=0;while(!is('}')){const id=tk[p++];if(id.t!=='id')E('Esperaba un nombre dentro del enum',id);if(eat('='))x=Number(constE());scopes.at(-1).set(id.v,{kind:'en',v:x++});if(!eat(','))break}need('}')}base={...TY.int,en:n}}
      else if(['int','char','float','double','void','_Bool'].includes(v)){if(base&&!(v==='int'))break;base=TY[v==='_Bool'?'bool':v];p++}
      else if(!base&&sg==null&&!ln&&look(v)?.kind==='td'){base=look(v).ty;p++}else break}
    if(!base&&sg==null&&!ln)E(tk[p].t==='id'?`No conozco el tipo «${tk[p].v}»`:`Esperaba un tipo y encuentro ${sh(tk[p])}`,t0);
    if(!base||base===TY.int){base=ln<0?(sg==='unsigned'?TY.ushort:TY.short):ln>0?(sg==='unsigned'?TY.ulong:TY.long):sg==='unsigned'?TY.uint:TY.int}else if(base===TY.char&&sg)base=sg==='unsigned'?TY.uchar:TY.schar;if(at)base={...base,at:1};st.ty=base;return st};
  const structSpec=un=>{const nt=tk[p].t==='id'?tk[p++]:null;let t;if(is('{')){t=nt&&tags.at(-1).get(nt.v);if(t&&t.ok)E(`${un?'union':'struct'} ${nt.v} ya estaba definida`,nt);if(!t){t={k:'s',name:nt?.v,un,f:[],size:0,al:1};if(nt)tags.at(-1).set(nt.v,t)}p++;const fs=[];
      while(!is('}')){const s=spec();if(is(';')&&s.ty.k==='s')fs.push([null,s.ty]);else do{const d=declr(s.ty);if(is(':'))E('Los campos de bits no están en el simulador: usa máscaras con & y |');fs.push([d.name,complete(d.ty)])}while(eat(','));need(';')}p++;layout(t,fs);
      const extra=[];for(const f of t.f)if(f.name==null)for(const g of f.ty.f)extra.push({...g,off:g.off+f.off});t.f=[...t.f.filter(f=>f.name!=null),...extra]}
    else{if(!nt)E('Falta el nombre de la estructura');t=tagL(nt.v);if(!t){t={k:'s',name:nt.v,un,f:[],size:0,al:1};tags.at(-1).set(nt.v,t)}}return t};
  const declr=base=>{while(eat('*')){base=ptrT(base);while(['const','volatile','restrict','_Atomic'].includes(tk[p].v))p++}
    if(is('(')&&(tk[p+1].v==='*'||tk[p+1].v==='(')){p++;const s=p;let d=1;while(d){if(tk[p].t==='eof')E('Paréntesis sin cerrar',tk[s]);if(tk[p].t==='p'){if(tk[p].v==='(')d++;if(tk[p].v===')')d--}p++}const t=suffix(base),e=p;p=s;const r=declr(t.ty||t);need(')');p=e;return r}
    let name=null,tok=tk[p];if(tk[p].t==='id'&&!KW.has(tk[p].v)){name=tk[p++].v}const s=suffix(base);return{name,ty:s.ty||s,ps:s.ps,tok,vla:s.vla}};
  const suffix=base=>{if(eat('[')){let n=null,vla=null;while(['static','const','restrict'].includes(tk[p].v))p++;if(!is(']')){const t=tk[p],e=rv(cond_());if(e.k===undefined){if(!fn)E('El tamaño de un array global debe ser una constante',t);vla=`Number(${e.c})`}else{n=Number(e.k);if(n<0)E('Un array no puede tener tamaño negativo',t)}}need(']');const s=suffix(base),of=s.ty||s;const a=arrT(complete(of),n);if(vla){a.vla=vla}return{ty:a,vla}}
    if(is('(')){p++;const ps=[];let va=false;scopes.push(new Map());tags.push(new Map());if(is('void')&&tk[p+1].v===')')p++;else while(!is(')')){if(eat('...')){va=true;break}const s=spec(),d=declr(s.ty);let t=d.ty;if(t.k==='a')t=ptrT(t.of);if(t.k==='fn')t=ptrT(t);ps.push({name:d.name,ty:t});if(!eat(','))break}need(')','en la lista de parámetros');scopes.pop();tags.pop();const s=suffix(base);return{ty:fnT(s.ty||s,ps,va),ps}}
    return base};
  const typeName=()=>declr(spec().ty).ty;
  // conversiones
  const narrow=(c,t)=>t.bool?`+((${c})!=0)`:t.size===4?(t.sg?`(${c}|0)`:`(${c}>>>0)`):t.size===2?(t.sg?`(${c}<<16>>16)`:`(${c}&65535)`):(t.sg?`(${c}<<24>>24)`:`(${c}&255)`);
  const conv=(e,t,tok)=>{const a=e.t,c=e.c;if(a===t)return c;if(t.k==='v')return c;if(a.k==='v')E('Aquí hace falta un valor y esta expresión es void',tok);if(t.k==='s'){if(a!==t&&!(a.k==='s'&&a.name===t.name))E(`No puedo convertir ${tname(a)} en ${tname(t)}`,tok);return c}if(a.k==='s')E(`No puedo convertir ${tname(a)} en ${tname(t)}`,tok);
    if(t.k==='f'){if(a.k==='p')E('Un puntero no se convierte en decimal',tok);const x=is64(a)?`Number(${c})`:c;return t.size===4&&!(a.k==='f'&&a.size===4)?`Math.fround(${x})`:x}
    if(t.k==='p')return a.k==='f'?E('Un decimal no se convierte en puntero',tok):is64(a)?`Number(${c})`:c;
    if(t.bool)return `+((${c})!=0)`;if(is64(t)){if(is64(a))return a.sg===t.sg?c:`BigInt.as${t.sg?'I':'Ui'}ntN(64,${c})`;if(a.k==='f')return `R.f2l(${c},${t.sg})`;return t.sg||(a.k==='i'&&!a.sg)||a.k==='p'?`BigInt(${c})`:`BigInt.asUintN(64,BigInt(${c}))`}
    if(is64(a))return narrow(`Number(BigInt.asIntN(32,${c}))`,t);if(a.k==='f')return narrow(`R.f2i(${c})`,t);if(a.k==='i'&&!a.bool&&(a.size<t.size&&(t.sg||!a.sg)||a.size===t.size&&a.sg===t.sg))return c;return narrow(c,t)};
  const cR={add:(a,b)=>a+b|0,sub:(a,b)=>a-b|0,mul:(a,b)=>Math.imul(a,b),div:(a,b)=>Math.trunc(a/b),mod:(a,b)=>a%b,bdiv:(a,b)=>a/b,bmod:(a,b)=>a%b,i64:x=>BigInt.asIntN(64,x),shn:n=>n,f2i:x=>Math.trunc(x),f2l:x=>BigInt(Math.trunc(x))};
  const E1=(c,t,x)=>({c,t,...x});const K=(v,t)=>({c:is64(t)?`${v}n`:v<0||Object.is(v,-0)?`(${Object.is(v,-0)?'-0':v})`:String(v),t,k:v});const fold=(r,...es)=>{if(es.every(e=>e.k!==undefined)&&isNum(r.t)){try{const v=Function('R','return '+r.c)(cR);return K(v,r.t)}catch{}}return r};
  const load=(a,t)=>{const n=t.k==='p'?'rp':t.k==='f'?(t.size===4?'rf':'rd'):(t.sg?'ri':'ru')+t.size;return (t.at?`R.sync(${a}),`:'')+`R.${n}(${a})`};
  const store=(a,v,t)=>{const n=t.k==='p'?'wp':t.k==='f'?(t.size===4?'wf':'wd'):'w'+t.size;return (t.at?`R.sync(${a}),`:'')+`R.${n}(${a},${v})`};
  const rv=e=>{if(!e.lv){if(e.t.k==='fn')return{c:e.c,t:ptrT(e.t)};return e}const t=e.t;if(t.k==='a')return{c:e.c,t:ptrT(t.of),arr:t};if(t.k==='fn')return{c:e.c,t:ptrT(t)};if(t.k==='s')return{c:e.c,t};return{c:`(${load(e.c,t)})`,t:t.at?{...t,at:0}:t,nm:e.nm}};
  const promo=e=>e.t.k==='i'&&e.t.size<4?{...e,t:TY.int}:e.t.en!==undefined?{...e,t:TY.int}:e;
  const usual=(a,b)=>{if(a.k==='f'||b.k==='f')return a.k==='f'&&b.k==='f'&&a.size===4&&b.size===4||(a.k==='f'&&a.size===4&&b.k==='i')||(b.k==='f'&&b.size===4&&a.k==='i')?TY.float:TY.double;if(a.size===8||b.size===8){return (a.size===8&&!a.sg)||(b.size===8&&!b.sg)?TY.ulong:TY.long}return a.sg&&b.sg?TY.int:TY.uint};
  const bin=(op,a,b,tok)=>{a=promo(rv(a));b=promo(rv(b));const A=a.t,B=b.t;if(A.k==='s'||B.k==='s')E(`El operador ${op} no funciona con estructuras: compara campo a campo`,tok);if(A.k==='v'||B.k==='v')E('Una función void no devuelve ningún valor que usar aquí',tok);
    const cmp=['<','>','<=','>=','==','!='].includes(op);
    if(A.k==='p'||B.k==='p'){if(cmp){if((A.k==='p'&&B.k==='i'&&b.k!==0)||(B.k==='p'&&A.k==='i'&&a.k!==0))warn(`Comparas un puntero con un número${tok?.v==='=='?'. Para comparar textos usa strcmp':''}`,tok.ln);if(A.k==='p'&&B.k==='p'&&(op==='=='||op==='!=')&&(a.lit||b.lit))warn('Con == comparas direcciones, no textos: usa strcmp',tok.ln);return E1(`+(Number(${a.c})${op}Number(${b.c}))`,TY.int)}
      if(op==='+'||op==='-'){if(A.k==='p'&&B.k==='i')return E1(`(${a.c}${op}${is64(B)?`Number(${b.c})`:b.c}*${szOf(A.to,tok)})`,A);if(op==='+'&&A.k==='i'&&B.k==='p')return bin('+',b,a,tok);if(op==='-'&&A.k==='p'&&B.k==='p')return E1(`BigInt((${a.c}-${b.c})/${szOf(A.to,tok)})`,TY.long)}E(`No se puede hacer ${tname(A)} ${op} ${tname(B)}`,tok)}
    if(op==='<<'||op==='>>'){if(!isInt(A)||!isInt(B))E(`${op} solo funciona con enteros`,tok);const n=`R.shn(${is64(B)?`Number(${b.c})`:b.c},${A.size*8})`;const c=is64(A)?(op==='<<'?`BigInt.as${A.sg?'I':'Ui'}ntN(64,${a.c}<<BigInt(${n}))`:`(${a.c}>>BigInt(${n}))`):op==='<<'?(A.sg?`(${a.c}<<${n})`:`(${a.c}<<${n}>>>0)`):A.sg?`(${a.c}>>${n})`:`(${a.c}>>>${n})`;return fold(E1(c,A),a,b)}
    const t=usual(A,B),x=conv(a,t,tok),y=conv(b,t,tok);if(cmp){if(A.k==='i'&&B.k==='i'&&A.sg!==B.sg&&!t.sg&&a.k===undefined&&b.k===undefined)warn('Comparas un número con signo y otro sin signo: el negativo se convierte en uno enorme',tok.ln);return fold(E1(`+(${x}${op==='=='?'===':op==='!='?'!==':op}${y})`,TY.int),a,b)}
    if(t.k==='f'){if(!'+-*/'.includes(op))E(`El operador ${op} solo funciona con enteros${op==='%'?'. Para decimales usa fmod':''}`,tok);const c=`(${x}${op}${y})`;return fold(E1(t.size===4?`Math.fround${c}`:c,t),a,b)}
    if('/%'.includes(op)&&b.k!==undefined&&b.k==0)warn('División entre cero',tok.ln);const f={'+':'add','-':'sub','*':'mul','/':'div','%':'mod'}[op];let c;
    if(is64(t)){c=op==='/'||op==='%'?`R.b${f}(${x},${y})`:`(${x}${op}${y})`;if(op!=='/'&&op!=='%'&&!'&|^'.includes(op))c=t.sg?`R.i64${c}`:`BigInt.asUintN(64,${c})`}
    else if('&|^'.includes(op))c=t.sg?`(${x}${op}${y})`:`((${x}${op}${y})>>>0)`;else if(op==='/'||op==='%')c=`R.${f}(${x},${y})`;else c=t.sg?`R.${f}(${x},${y})`:op==='*'?`(Math.imul(${x},${y})>>>0)`:`(${x}${op}${y}>>>0)`;
    return b.k!==undefined&&b.k==0&&'/%'.includes(op)?E1(c,t):fold(E1(c,t),a,b)};
  const szOf=(t,tok)=>{if(t.k==='s'&&!t.ok)E(`Falta la definición de ${tname(t)}`,tok);return t.size||1};
  const okAssign=(e,t,tok,w='asignar')=>{const a=e.t;if(t.k==='p'&&a.k==='p'){if(t.to.k!=='v'&&a.to.k!=='v'&&!sameT(t.to,a.to)&&!(t.to.size===1&&a.to.size===1&&isInt(t.to)&&isInt(a.to)))warn(`Mezclas punteros de tipos distintos: ${tname(a)} en ${tname(t)}`,tok.ln)}else if(t.k==='p'&&a.k==='i'&&e.k===undefined)warn(`Guardas un entero en un puntero (${tname(t)})`,tok.ln);else if(t.k==='p'&&a.k==='i'&&e.k!=0)warn(`Guardas un entero en un puntero (${tname(t)})`,tok.ln);else if(t.k==='i'&&a.k==='p'&&!t.bool)warn(`Guardas un puntero en un ${tname(t)}${t.size===1?': un texto no cabe en un char':''}`,tok.ln)};
  const lval=(e,tok,w)=>{if(!e.lv)E(`No se puede ${w}: hace falta una variable, no un valor`,tok);if(e.t.k==='a')E('Un array no se puede asignar entero: copia elemento a elemento o usa strcpy / memcpy',tok);if(e.cn)E(`${e.nm?'«'+e.nm+'» es':'Es'} constante (const) y no se puede modificar`,tok);return e};
  const assign=(e,r,tok)=>{const t=e.t;if(t.k==='s'){return E1(`R.cp(${e.c},${conv(r,t,tok)},${t.size})`,t)}okAssign(r,t,tok);const v=conv(r,t,tok);if(e.loc)return E1(`(${store(e.c,v,t)})`,t.at?{...t,at:0}:t);const a=tmp(),b=tmp();return E1(`(${a}=${e.c},${b}=${v},R.mt&&(yield R.pend(${a},${b})),${store(a,b,t)})`,t.at?{...t,at:0}:t)};
  const opAssign=(e,op,r,tok,post)=>{lval(e,tok,'modificar');const t=e.t,a=tmp(),o=tmp(),n=tmp();const cur={c:o,t:t.at?{...t,at:0}:t};const res=bin(op,cur,r,tok);const v=conv(res,t,tok);const y=e.loc||t.at?'':`R.mt&&(yield R.pend(${a},${n})),`;return E1(`(${a}=${e.c},${o}=${load(a,t).replace(/^R\.sync\([^)]*\),/,'')},${t.at?`R.sync(${a}),`:''}${n}=${v},${y}${store(a,n,t).replace(/^R\.sync\([^)]*\),/,'')},${post?o:n})`,cur.t)};
  // expresiones
  const expr=()=>{let e=asg();while(is(',')){p++;const b=rv(asg());e=E1(`(${rv(e).c},${b.c})`,b.t)}return e};
  const constE=()=>{const t=tk[p],e=rv(cond_());if(e.k===undefined)E('Aquí hace falta un valor constante',t);return e.k};
  const OPS={'=':1,'+=':'+','-=':'-','*=':'*','/=':'/','%=':'%','&=':'&','|=':'|','^=':'^','<<=':'<<','>>=':'>>'};
  const asg=()=>{const e=cond_(),t=tk[p];if(t.t==='p'&&t.v in OPS){p++;const r=rv(asg());if(t.v==='='){lval(e,t,'asignar');return{...assign(e,r,t),asg:1}}return opAssign(e,OPS[t.v],r,t)}return e};
  const cond_=()=>{const c=lor(0);if(!is('?'))return c;const tok=tk[p++];const a=rv(expr());need(':','en el operador ?:');const b=rv(cond_());const q=truth(rv(c),tok);let t;if(isNum(a.t)&&isNum(b.t))t=sameT(a.t,b.t)?promo(a).t:usual(promo(a).t,promo(b).t);else if(a.t.k==='p'&&b.t.k==='i')t=a.t;else if(b.t.k==='p'&&a.t.k==='i')t=b.t;else if(a.t.k==='p'&&b.t.k==='p')t=a.t.to.k==='v'?b.t:a.t;else t=a.t;
    if(rv(c).k!==undefined&&a.k!==undefined&&b.k!==undefined){const w=rv(c).k!=0?a:b;return K(is64(t)?BigInt(w.k):Number(w.k),t)}return E1(`(${q}?${conv(a,t,tok)}:${conv(b,t,tok)})`,t)};
  const PR=[['||'],['&&'],['|'],['^'],['&'],['==','!='],['<','>','<=','>='],['<<','>>'],['+','-'],['*','/','%']];
  const truth=(e,tok)=>{if(e.t.k==='s'||e.t.k==='v')E('Una condición necesita un número o un puntero',tok);return `(${e.c})!=0`};
  const lor=l=>{if(l===PR.length)return unary();let a=lor(l+1);while(tk[p].t==='p'&&PR[l].includes(tk[p].v)){const t=tk[p++];const b=lor(l+1);if(l<2){const x=rv(a),y=rv(b);a=fold(E1(`+(${truth(x,t)}${t.v}${truth(y,t)})`,TY.int),x,y)}else{if(l===6&&a.cmp)warn('a < b < c no significa «b está entre a y c»: escribe a < b && b < c',t.ln);if((t.v==='&'||t.v==='|')&&(a.cmp||b.cmp))warn(`Cuidado: ${t.v} es un operador de bits y se evalúa después que la comparación. Pon paréntesis o usa ${t.v}${t.v}`,t.ln);a=bin(t.v,a,b,t);if(l===5||l===6)a.cmp=1}}return a};
  const unary=()=>{const t=tk[p];if(t.t==='p'){
      if(t.v==='++'||t.v==='--'){p++;return opAssign(unary(),t.v[0],K(1,TY.int),t)}
      if(t.v==='&'){p++;const e=unary();if(e.t.k==='fn')return E1(e.c,ptrT(e.t));if(!e.lv)E('& necesita una variable: un valor suelto no tiene dirección',t);return E1(e.c,ptrT(e.t),{of:e.nm})}
      if(t.v==='*'){p++;const e=rv(unary());if(e.t.k!=='p')E(`* necesita un puntero y esto es ${tname(e.t)}`,t);if(e.t.to.k==='v')E('Un void* no se puede desreferenciar: conviértelo antes a su tipo real, por ejemplo *(int*)p',t);if(e.t.to.k==='fn')return E1(e.c,e.t.to);return E1(e.c,e.t.to,{lv:1})}
      if(t.v==='-'||t.v==='+'){p++;const e=promo(rv(unary()));if(!isNum(e.t))E(`El signo ${t.v} necesita un número`,t);if(t.v==='+')return e;return e.t.k==='f'?fold(E1(`(-${e.c})`,e.t),e):bin('-',K(is64(e.t)?0n:0,e.t),e,t)}
      if(t.v==='!'){p++;const e=rv(unary());return fold(E1(`+!(${truth(e,t)})`,TY.int),e)}
      if(t.v==='~'){p++;const e=promo(rv(unary()));if(!isInt(e.t))E('~ solo funciona con enteros',t);return fold(E1(is64(e.t)?(e.t.sg?`(~${e.c})`:`BigInt.asUintN(64,~${e.c})`):e.t.sg?`(~${e.c})`:`(~${e.c}>>>0)`,e.t),e)}
      if(t.v==='('&&isType(tk[p+1])){p++;const ty=typeName();need(')');if(is('{'))return postfix(compound(ty,t));const e=rv(unary());if(ty.k==='v')return E1(`(${e.c})`,ty);if(ty.k==='s')E('No se puede convertir a una estructura',t);return fold(E1(conv(e,ty,t),ty,{lit:0}),e)}}
    if(t.v==='sizeof'&&t.t==='id'){p++;let ty;if(is('(')&&isType(tk[p+1])){p++;ty=typeName();need(')');if(is('{')){ty=compound(ty,t).t}}else{const e=unary();ty=e.t}if(ty.k==='a'&&ty.nv)return E1(`BigInt(${ty.nv}*${ty.of.size})`,TY.ulong);complete(ty.k==='v'?TY.char:ty,t);return K(BigInt(ty.size),TY.ulong)}
    if(t.v==='_Alignof'){p++;need('(');const ty=typeName();need(')');return K(BigInt(ty.al),TY.ulong)}
    return postfix(prim())};
  const compound=(ty,t)=>{if(!fn)E('Literal compuesto fuera de función: no soportado en el simulador',t);if(ty.k==='a'&&ty.n==null)ty=arrT(ty.of,countInit(ty));const o=slot(ty.size,ty.al);const a=`(b+${o})`;const code=initTo(ty,a).join(',');return E1(`(R.decl(${a},${ty.size},1),${code?code+',':''}${a})`,ty,{lv:1})};
  const prim=()=>{const t=tk[p++];if(t.t==='num')return K(t.v,t.ty);if(t.t==='chr')return K(t.v,TY.int);
    if(t.t==='str'){let b=t.v;while(tk[p].t==='str')b=[...b,...tk[p++].v];return E1(String(strLit(b)),arrT(TY.char,b.length+1),{lv:1,lit:1,sv:b})}
    if(t.v==='('&&t.t==='p'){const e=expr();need(')','para cerrar el paréntesis');return{...e,asg:0,cmp:0}}
    if(t.t==='id'){if(t.v==='__func__'){const b=[...u8enc.encode(fn?.name||'')];return E1(String(strLit(b)),arrT(TY.char,b.length+1),{lv:1})}
      if(['stdin','stdout','stderr'].includes(t.v)){hdr('stdio.h',t.v,t);return E1(String({stdin:0x201,stdout:0x202,stderr:0x203}[t.v]),T_FILE)}
      if(t.v==='errno')return E1('R.errno',TY.int);
      const v=look(t.v);if(v){if(v.kind==='en')return K(v.v,TY.int);if(v.kind==='td')E(`«${t.v}» es un tipo, no una variable`,t);if(v.kind==='fn')return E1(`R.fp(${JSON.stringify(t.v)})`,v.ty,{fn:t.v});return E1(v.c,v.ty,{lv:1,loc:v.loc,nm:t.v,cn:v.cn})}
      const L=LIBSIG[t.v];if(L)return E1('0',TY.int,{lib:t.v,L,tok:t});if(KW.has(t.v))E(`No esperaba «${t.v}» aquí`,t);if(is('('))E(`No existe la función «${t.v}». Escribe su prototipo antes de usarla${UNSUP.has(t.v)?': esta función existe en C, pero el simulador no la incluye':''}`,t);E(`«${t.v}» no está declarada`,t)}
    E(`No esperaba ${sh(t)} aquí`,t)};
  const HD={'stdint.h':['inttypes.h'],'unistd.h':['sys/types.h']};const hdr=(h,n,t)=>{if(!inc.has(h)&&!(HD[h]||[]).some(x=>inc.has(x)))E(`Para usar ${n} falta #include <${h}>`,t)};
  const postfix=e=>{for(;;){const t=tk[p];if(t.t!=='p')break;
      if(t.v==='('){p++;const as=[];while(!is(')')){as.push([rv(asg()),tk[p-1]]);if(!eat(','))break}need(')','al cerrar la llamada');e=call(e,as,t);continue}
      if(e.lib)break;
      if(t.v==='['){p++;const i=expr();need(']');const s=bin('+',e,i,t);if(s.t.k!=='p')E('Los corchetes necesitan un array o un puntero',t);if(s.t.to.k==='v')E('No se puede indexar un void*',t);if(e.lv&&e.t.k==='a'&&e.t.n!=null){const k=rv(i).k;if(k!==undefined&&(k<0||k>=e.t.n))warn(`El índice ${k} se sale: ${e.nm||'el array'} va de 0 a ${e.t.n-1}`,t.ln)}e=E1(s.c,s.t.to,{lv:1,loc:e.loc&&e.t.k==='a',nm:e.nm,cn:e.cn});continue}
      if(t.v==='.'||t.v==='->'){p++;const id=tk[p++];let b=e;if(t.v==='->'){b=rv(e);if(b.t.k!=='p'||b.t.to.k!=='s')E(b.t.k==='s'?'Con una estructura se usa . y no ->':'-> necesita un puntero a estructura',t);b={c:b.c,t:b.t.to}}else if(e.t.k==='p')E('Es un puntero: usa -> en lugar de .',t);if(b.t.k!=='s')E(`${tname(b.t)} no tiene campos`,t);if(!b.t.ok)E(`Falta la definición de ${tname(b.t)}`,t);const f=b.t.f.find(f=>f.name===id.v);if(!f)E(`${tname(b.t)} no tiene ningún campo «${id.v}»`,id);e=E1(`(${b.c}+${f.off})`,f.ty,{lv:1,loc:t.v==='.'&&e.loc,nm:id.v,cn:t.v==='.'&&e.cn});continue}
      if(t.v==='++'||t.v==='--'){p++;e=opAssign(e,t.v[0],K(1,TY.int),t,true);continue}break}
    if(e.lib){hdr(e.L.h,e.lib,e.tok);if(e.L.ps&&!e.L.va){const ty=fnT(e.L.ret,e.L.ps.map(t=>({ty:t})));return E1(`R.fp(${JSON.stringify(e.lib)})`,ty)}E(`${e.lib} es una función: faltan los paréntesis`,e.tok)}return e};
  const chk=(name,n,m,va,t)=>{if(va?m<n:m!==n)E(`${name} espera ${n}${va?' o más':''} argumento${n===1?'':'s'} y recibe ${m}`,t)};
  const call=(f,as,t)=>{if(f.lib){const L=f.L;hdr(L.h,f.lib,f.tok);chk(f.lib,L.ps.length,as.length,L.va,t);if(L.x){return L.x(as.map(a=>a[0]),t,{E,E1,conv,load,store,tmp,usual,bin})}const xs=L.ps.map((ty,i)=>{if(ty.k==='p'&&as[i][0].t.k!=='p')okAssign(as[i][0],ty,t);if(ty.k!=='p'&&as[i][0].t.k==='p')okAssign(as[i][0],ty,t);return conv(as[i][0],ty,t)});
      if(L.va){const r=as.slice(L.ps.length).map(a=>{let e=promo(a[0]);if(e.t.k==='f'&&e.t.size===4)e={...e,t:TY.double};if(e.t.k==='s'||e.t.k==='v')E('A printf no se le puede pasar una estructura entera ni un void',t);return[e.c,e.t.k==='p'?(e.t.to.size===1&&isInt(e.t.to)?'s':'p'):e.t.k==='f'?'d':e.t.size===8?(e.t.sg?'l':'U'):e.t.sg?'i':'u',e.t]});fmtCheck(f.lib,as[L.ps.length-1],r,t);xs.push('['+r.map(x=>x[0]).join()+']',JSON.stringify(r.map(x=>x[1]).join('')))}
      const c=`R.lib.${f.lib}.call(R${xs.map(x=>','+x).join('')})`;return E1(L.g?`(yield* ${c})`:c,L.ret)}
    let ty=f.t;if(ty.k==='p')ty=ty.to;if(ty.k!=='fn')E(`${f.nm?'«'+f.nm+'»':'Esto'} no es una función`,t);const nm=f.fn||'la función';if(!(ty.ps.length===0&&!f.fn))chk(nm,ty.ps.length,as.length,ty.va,t);if(ty.va)E('Las funciones propias con ... no están en el simulador',t);
    const xs=ty.ps.map((q,i)=>{if(q.ty.k==='p'||as[i][0].t.k==='p')okAssign(as[i][0],q.ty,t);return conv(as[i][0],q.ty,t)});if(f.fn)fns.get(f.fn).used=t;return E1(f.fn?`(yield* f_${f.fn}(${xs.join()}))`:`(yield* R.callp(${rv(f).c},[${xs.join()}]))`,ty.ret)};
  const fmtCheck=(n,fa,r,t)=>{const lit=data.find(d=>String(d[0])===fa?.[0]?.c);if(!lit){if(fa&&/printf/.test(n)&&!r.length)warn('Nunca uses un texto variable como formato: escribe printf("%s", texto)',t.ln);return}const s=u8dec.decode(new Uint8Array(lit[1].slice(0,-1)));const scan=/scanf/.test(n);let i=0;
    for(const m of s.matchAll(/%([-+ 0#]*)(\*|\d*)(?:\.(\*|\d*))?(hh|h|ll|l|z|t|j|L)?([a-zA-Z%\[])/g)){if(m[5]==='%')continue;if(scan&&m[2]==='*')continue;if(!scan){if(m[2]==='*')i++;if(m[3]==='*')i++}const a=r[i++];if(!a){warn(`${n}: el formato pide más valores de los que pasas`,t.ln);return}const c=m[5],l=m[4]||'',k=a[1];
      if(scan){if(!'sp'.includes(k)){warn(`${n}: a %${l}${c} le falta el & delante de la variable`,t.ln);continue}const to=a[2].to;if(to&&to.k!=='v'){const okk='di'.includes(c)||'uxo'.includes(c)?to.k==='i'&&to.size===({hh:1,h:2,'':4}[l]??8):'feg'.includes(c)?to.k==='f'&&to.size===(l==='l'?8:4):to.size===1||to.k==='a';if(!okk)warn(`${n}: %${l}${c} no encaja con ${tname(a[2])}`,t.ln)}continue}
      const want='di'.includes(c)?(['l','ll','z','t','j'].includes(l)?'lU':'iu'):'uxXo'.includes(c)?(['l','ll','z','t','j'].includes(l)?'lU':'iu'):c==='c'?'iu':'fFeEgGa'.includes(c)?'d':c==='s'?'s':c==='p'?'ps':'';if(!want)warn(`${n}: no existe el formato %${c}`,t.ln);else if(!want.includes(k))warn(`${n}: %${l}${c} no encaja con ${tname(a[2])}. Usa ${k==='d'?'%f':k==='l'?'%ld':k==='U'?'%zu o %lu':k==='p'?'%p':k==='s'?'%s':k==='u'?'%u':'%d'}`,t.ln)}
    if(i<r.length)warn(`${n}: pasas más valores de los que usa el formato`,t.ln)};
  // inicializadores
  const countInit=ty=>{const s=p;const save=[tmpN,fn&&fn.size];let n;if(tk[p].t==='str'&&ty.of.size===1){n=prim().sv.length+1}else{const o={max:0};initTo({...ty,n:1/0},'0',o);n=o.max}p=s;if(fn)fn.size=save[1];return n};
  const initTo=(t,a,o)=>{const tok=tk[p];
    if(t.k==='a'){if(t.of.size===1&&(tk[p].t==='str'||(is('{')&&tk[p+1].t==='str'))){const br=eat('{');const s=prim();if(br)need('}');const n=s.sv.length+1;if(t.n<s.sv.length)E(`El texto ocupa ${n} bytes (con el \\0) y el array solo tiene ${t.n}`,tok);if(t.n===s.sv.length)warn('El texto cabe justo pero sin el \\0 final: no es una cadena válida',tok.ln);return[`R.stri(${a},${s.c},${Math.min(n,t.n)})`]}
      const out=[];const br=eat('{');let i=0,mx=0;while(br?!is('}'):i<t.n){if(is('[')){p++;i=Number(constE());need(']');need('=')}if(i>=t.n)E(`Sobran valores: el array solo tiene ${t.n}`,tk[p]);out.push(...initTo(t.of,`(${a}+${i*t.of.size})`));i++;mx=Math.max(mx,i);if(is(',')&&!(!br&&i>=t.n)){p++;continue}break}if(br)need('}','para cerrar los valores');if(o)o.max=mx;return out}
    if(t.k==='s'){if(!is('{')){const s=p,z=fn&&fn.size;const e=rv(asg());if(e.t.k==='s')return[`R.cp(${a},${conv(e,t,tok)},${t.size})`];p=s;if(fn)fn.size=z;const out=[];const fs=t.un?t.f.slice(0,1):t.f;fs.forEach((f,i)=>{if(i&&!eat(','))return;out.push(...initTo(f.ty,`(${a}+${f.off})`))});return out}
      p++;if(t.opaque){while(!is('}'))p++;p++;return[]}const out=[];let i=0;while(!is('}')){if(is('.')){p++;const id=tk[p++];i=t.f.findIndex(f=>f.name===id.v);if(i<0)E(`${tname(t)} no tiene ningún campo «${id.v}»`,id);need('=')}const f=t.f[i++];if(!f)E('Sobran valores para la estructura',tk[p]);out.push(...initTo(f.ty,`(${a}+${f.off})`));if(!eat(','))break}need('}','para cerrar los valores');return out}
    const br=eat('{');const e=rv(asg());if(br){eat(',');need('}')}okAssign(e,t,tok);return[`(${store(a,conv(e,t,tok),t)})`]};
  // declaraciones
  const localDecl=out=>{const ln=tk[p].ln;const s=spec();if(eat(';'))return;do{const d=declr(s.ty);if(!d.name)E('Falta el nombre de la variable');if(KW.has(d.name))E(`«${d.name}» es una palabra reservada`,d.tok);let ty=d.ty;if(s.typedef){scopes.at(-1).set(d.name,{kind:'td',ty});continue}
      if(ty.k==='fn'){if(!fns.has(d.name))fns.set(d.name,{ty});scopes.at(-1).set(d.name,{kind:'fn',ty});continue}
      if(s.extern)continue;if(scopes.at(-1).has(d.name)&&scopes.at(-1).get(d.name).kind==='var')E(`«${d.name}» ya está declarada en este bloque`,d.tok);
      const hasI=eat('=');if(ty.k==='a'&&ty.n==null&&!ty.vla){if(!hasI)E(`Falta el tamaño del array «${d.name}»`,d.tok);ty=arrT(ty.of,countInit(ty))}if(!ty.vla)complete(ty,d.tok);
      if(s.static){const a=alloc(ty.size,ty.al);globals.push({name:d.name+' (static)',ty,a});scopes.at(-1).set(d.name,{kind:'var',c:String(a),ty,cn:s.const&&ty.k!=='p'});if(hasI)inits.push(...initTo(ty,String(a)));continue}
      if(ty.vla){const v=tmp(),n=tmp();ty.nv=n;out.push(`${n}=${ty.vla};${v}=R.vla(${n}*${ty.of.size},F,${JSON.stringify(d.name)});`);const vr={name:d.name,ty,off:0,from:ln,dyn:1};fn.vars.push(vr);fn.open.at(-1).push(vr);scopes.at(-1).set(d.name,{kind:'var',c:v,ty,loc:1});if(hasI)E('Un array de tamaño variable no admite valores iniciales',d.tok);continue}
      const o=slot(ty.size,ty.al),a=`(b+${o})`;const vr={name:d.name,ty,off:o,from:ln};fn.vars.push(vr);fn.open.at(-1).push(vr);scopes.at(-1).set(d.name,{kind:'var',c:a,ty,loc:1,cn:s.const&&ty.k!=='p'});
      const br=is('{')||tk[p].t==='str';out.push(`R.decl(${a},${ty.size},${hasI&&br&&(ty.k==='a'||ty.k==='s')?1:0});`);if(hasI)out.push(...initTo(ty,a).map(x=>x+';'))}while(eat(','));need(';')};
  const block=()=>{scopes.push(new Map());tags.push(new Map());fn.open.push([]);let out=[];while(!is('}')){if(tk[p].t==='eof')E('Falta una } para cerrar el bloque');
      if(tk[p].t==='id'&&tk[p+1].v===':'&&tk[p+1].t==='p'&&tk[p].v!=='default'){const n=tk[p].v;p+=2;out=[`${n}:{${out.join('')}}`];fn.gotos=fn.gotos.filter(g=>g.n!==n);continue}
      if(isType()&&!(tk[p+1].v===':')){out.push(`F.l=${tk[p].ln};yield 0;`);localDecl(out)}else out.push(stmt())}
    const e=tk[p++].ln;fn.open.pop().forEach(v=>v.to=e);scopes.pop();tags.pop();return out.join('')};
  const paren=w=>{need('(',`después de ${w}`);const t=tk[p];const e0=expr(),e=rv(e0);if(e0.asg&&w!=='switch')warn('Hay un = (asignar) donde quizá querías == (comparar)',t.ln);need(')',`para cerrar la condición de ${w}`);return[e,t]};
  const body=w=>{if(is(';')&&tk[p].ln===tk[p-1].ln&&w!=='for')warn(`Hay un ; justo después de ${w}(...): el cuerpo queda vacío`,tk[p].ln);if(isType())E(`Una declaración suelta no puede ser el cuerpo de ${w}: pon llaves { }`);return stmt()};
  const stmt=()=>{const t=tk[p],L=`F.l=${t.ln};yield 0;`;if(t.t==='p'){if(t.v==='{'){p++;return `{${block()}}`}if(t.v===';'){p++;return L}}
    if(t.t==='id')switch(t.v){
      case 'if':{p++;const[c,q]=paren('if');const a=body('if');const el=eat('else')?`else{${stmt()}}`:'';return `${L}if(${truth(c,q)}){${a}}${el}`}
      case 'while':{p++;const[c,q]=paren('while');return `while((F.l=${t.ln},(yield 0),${truth(c,q)})){${body('while')}}`}
      case 'do':{p++;const b=stmt();const w=tk[p];if(!eat('while'))E('Un do necesita su while (...); al final');const[c,q]=paren('while');need(';');return `do{${b}}while((F.l=${w.ln},(yield 0),${truth(c,q)}));`}
      case 'for':{p++;need('(','después de for');scopes.push(new Map());tags.push(new Map());fn.open.push([]);const i=[];if(isType())localDecl(i);else if(!eat(';')){i.push(rv(expr()).c+';');need(';','en el for')}let c='';if(!is(';')){const e=rv(expr());c=truth(e,t)}need(';','en el for');let s='';if(!is(')'))s=rv(expr()).c;need(')','para cerrar el for');if(is(';')&&tk[p].ln===tk[p-1].ln)warn('Hay un ; justo después del for(...): el cuerpo queda vacío',tk[p].ln);const b=stmt();const e=tk[p-1].ln;fn.open.pop().forEach(v=>v.to=e);scopes.pop();tags.pop();return `${L}${i.join('')}for(;(F.l=${t.ln},(yield 0),${c||'true'});${s}){${b}}`}
      case 'switch':{p++;const[c,q]=paren('switch');if(c.t.k!=='i')E('switch necesita un entero o un char',q);fn.sw=(fn.sw||0)+1;const b=stmt();fn.sw--;return `${L}switch(Number(${c.c}))${b}`}
      case 'case':case 'default':{if(!fn.sw)E(`${t.v} solo puede ir dentro de un switch`);p++;const k=t.v==='case'?`case ${Number(constE())}`:'default';need(':',`después de ${t.v}`);if(isType())E('Después de case pon llaves { } si vas a declarar variables');return `${k}:`+(is('}')?'':stmt())}
      case 'break':p++;need(';');return L+'break;';case 'continue':p++;need(';');return L+'continue;';
      case 'return':{p++;if(eat(';')){if(fn.ty.ret.k!=='v'&&fn.name!=='main')warn(`${fn.name} debería devolver un ${tname(fn.ty.ret)}`,t.ln);return L+'return 0;'}const e=rv(expr());need(';');if(fn.ty.ret.k==='v')E(`${fn.name} es void: no puede devolver un valor`,t);fn.ret=1;okAssign(e,fn.ty.ret,t);const o=e.t.k==='p'&&fn.vars.find(v=>v.ty.k==='a'&&!v.dyn&&e.c===`(b+${v.off})`);if(o||(e.of&&fn.vars.some(v=>e.c===`(b+${v.off})`)))warn('Devuelves la dirección de una variable local: morirá al salir de la función',t.ln);const v=conv(e,fn.ty.ret,t);return `${L}return ${fn.ty.ret.k==='s'?`R.tmp(${v},${fn.ty.ret.size})`:v};`}
      case 'goto':{p++;const n=tk[p++];need(';');fn.gotos.push({n:n.v,t});return `${L}break ${n.v};`}
      case 'else':E('else sin su if: revisa las llaves o un ; de más antes');}
    if(isType())E('Aquí no puede ir una declaración');const e=rv(expr());need(';');return `${L}${e.c};`};
  const code=[];
  while(tk[p].t!=='eof'){if(eat(';'))continue;if(is('_Static_assert')||is('static_assert')){const t=tk[p++];need('(');const v=constE();let m='';if(eat(','))m=u8dec.decode(new Uint8Array(tk[p++].v));need(')');need(';');if(v==0)E('static_assert falla: '+m,t);continue}
    const t0=tk[p];const s=spec();if(eat(';'))continue;let first=true;do{const d=declr(s.ty);if(!d.name)E('Falta un nombre en la declaración',tk[p]);let ty=d.ty;if(s.typedef){scopes[0].set(d.name,{kind:'td',ty});first=false;continue}
      if(ty.k==='fn'){if(LIBSIG[d.name]&&d.name!=='main'&&is('{'))warn(`«${d.name}» ya existe en la biblioteca estándar`,d.tok.ln);const old=fns.get(d.name);if(old&&(old.ty.ps.length!==ty.ps.length&&old.ty.ps.length||!sameT(old.ty.ret,ty.ret)&&old.ty.ret.k!=='s'))E(`${d.name} no coincide con su prototipo`,d.tok);const rec=old||{};rec.ty=ty;fns.set(d.name,rec);scopes[0].set(d.name,{kind:'fn',ty});
        if(first&&is('{')){if(rec.def)E(`La función ${d.name} está definida dos veces`,d.tok);rec.def=1;p++;fn={name:d.name,ty,size:0,vars:[],open:[[]],tmps:[],gotos:[],ln:d.tok.ln};scopes.push(new Map());tags.push(new Map());let pre='';(d.ps||ty.ps).forEach((q,i)=>{if(!q.name)E('Falta el nombre de un parámetro',d.tok);const o=slot(q.ty.size,q.ty.al),a=`(b+${o})`;const v={name:q.name,ty:q.ty,off:o,from:0,par:1};fn.vars.push(v);fn.open[0].push(v);scopes.at(-1).set(q.name,{kind:'var',c:a,ty:q.ty,loc:1});pre+=`R.decl(${a},${q.ty.size},0);${q.ty.k==='s'?`R.cp(${a},a${i},${q.ty.size})`:store(a,'a'+i,q.ty)};`});
          const b=block();const endLn=tk[p-1].ln;fn.open[0].forEach(v=>v.to=endLn);if(fn.gotos.length)E('El simulador solo admite goto hacia delante y hacia un bloque exterior',fn.gotos[0].t);if(ty.ret.k!=='v'&&!fn.ret&&d.name!=='main')warn(`${d.name} promete un ${tname(ty.ret)} y no devuelve nada`,d.tok.ln);scopes.pop();tags.pop();
          const mi=metas.length;metas.push({name:d.name,vars:fn.vars,size:Math.ceil((fn.size+16)/16)*16,ln:d.tok.ln});code.push(`function* f_${d.name}(${ty.ps.map((_,i)=>'a'+i).join()}){let ${['_0',...fn.tmps].join()};const F=R.enter(M[${mi}]),b=F.b;try{${pre}${b}F.l=${endLn};yield 0;return 0;}finally{R.leave(F)}}`);fn=null;break}
        first=false;continue}
      first=false;if(s.extern&&!is('='))continue;const hasI=eat('=');if(ty.k==='a'&&ty.n==null){if(!hasI)E(`Falta el tamaño del array «${d.name}»`,d.tok);ty=arrT(ty.of,countInit(ty))}complete(ty,d.tok);const a=alloc(ty.size,ty.al);globals.push({name:d.name,ty,a,tl:s._Thread_local});scopes[0].set(d.name,{kind:'var',c:s._Thread_local?`R.tl(${a},${ty.size})`:String(a),ty,cn:s.const&&ty.k!=='p'});if(hasI)inits.push(...initTo(ty,String(a)))}while(eat(','));
    if(tk[p-1].v!=='}'||tk[p-1].ln<t0.ln||(tk[p].v===';'))need(';')}
  const main=fns.get('main');if(!main?.def)throw new CError('Falta la función main: es por donde empieza todo programa en C',1);for(const[n,f]of fns)if(!f.def&&f.used&&!LIBSIG[n])throw new CError(`${n} tiene prototipo pero nadie ha escrito su cuerpo`,f.used.ln,'enlace');
  const defs=[...fns].filter(([,f])=>f.def).map(([n])=>n);
  let make;const js=`${code.join('\n')}\nfunction* G(){let ${['_0',...gt].join()};${inits.map(x=>x+';').join('')}}return{G,f:{${defs.map(n=>`${n}:f_${n}`).join()}}}`;
  try{make=new Function('R','M',js)}catch(e){throw new CError('El simulador no sabe ejecutar esto: '+e.message,1)}
  return{make,js,data,globals,metas,fns:defs,warns,top:addr,mainArgs:main.ty.ps.length,forks:/\bfork\s*\(/.test(src),src}}
