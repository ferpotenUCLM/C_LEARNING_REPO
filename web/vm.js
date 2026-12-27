// ───────── Biblioteca estándar, planificador, procesos y vigilancia de memoria para la CVM ─────────
const MEM=0x400000,HEAP0=0x40000,STK0=0x200000,TSTK=0x8000,FP0=0x400;
class Trap extends Error{constructor(m,ln){super(m);this.ln=ln}}
class Halt{constructor(code){this.code=code}}
const LIBSIG={},LIB={};const UNSUP=new Set('system execvp execlp execv execve mmap socket kill signal sigaction vprintf getopt select poll'.split(' '));
{const L={v:TY.void,i:TY.int,u:TY.uint,c:TY.int,l:TY.long,U:TY.ulong,d:TY.double,f:TY.float,p:ptrT(TY.void),s:ptrT(TY.char),F:T_FILE,I:ptrT(TY.int),t:ptrT(TY.ulong),q:ptrT(TY.long)};
 const def=(h,sig,fn)=>{const m=/^(\w+) (\w+)\(([^)]*?)(\.?)\)$/.exec(sig);LIBSIG[m[2]]={h,ret:L[m[1]],ps:[...m[3]].map(c=>L[c]),va:!!m[4],g:fn.constructor.name==='GeneratorFunction'};LIB[m[2]]=fn};
 const N=Number,B=BigInt;
 // stdio
 def('stdio.h','i printf(s.)',function(f,a,k){return this.out(1,this.fmt(f,a,k))});
 def('stdio.h','i fprintf(Fs.)',function(F,f,a,k){return this.fw(F,this.fmt(f,a,k))});
 def('stdio.h','i sprintf(ss.)',function(d,f,a,k){const b=this.fmt(f,a,k);b.push(0);this.wb(d,b);return b.length-1});
 def('stdio.h','i snprintf(sUs.)',function(d,n,f,a,k){const b=this.fmt(f,a,k);n=N(n);if(n>0)this.wb(d,[...b.slice(0,n-1),0]);return b.length});
 def('stdio.h','i puts(s)',function(s){this.out(1,[...this.cs(s),10]);return 1});
 def('stdio.h','i putchar(i)',function(c){this.out(1,[c&255]);return c&255});
 for(const n of['fputc','putc'])def('stdio.h',`i ${n}(iF)`,function(c,F){this.fw(F,[c&255]);return c&255});
 def('stdio.h','i fputs(sF)',function(s,F){return this.fw(F,this.cs(s))});
 def('stdio.h','i getchar()',function*(){yield*this.need(1);return this.gc()});
 for(const n of['fgetc','getc'])def('stdio.h',`i ${n}(F)`,function*(F){if(F===0x201){yield*this.need(1);return this.gc()}const f=this.file(F);if(f.un!=null){const c=f.un;f.un=null;return c}if(f.pos>=f.d.n){f.eof=1;return -1}return f.d.b[f.pos++]});
 def('stdio.h','i ungetc(iF)',function(c,F){if(c===-1)return -1;if(F===0x201)this.k.inPos--;else this.file(F).pos--;return c});
 def('stdio.h','s fgets(siF)',function*(d,n,F){const o=[];while(o.length<n-1){let c;if(F===0x201){yield*this.need(1);c=this.gc()}else{const f=this.file(F);if(f.pos>=f.d.n){f.eof=1;c=-1}else c=f.d.b[f.pos++]}if(c===-1)break;o.push(c);if(c===10)break}if(!o.length)return 0;this.wb(d,[...o,0]);return d});
 def('stdio.h','s gets(s)',function*(){throw new Trap('gets se eliminó de C en 2011: no sabe cuánto cabe y desborda el búfer. Usa fgets(texto, sizeof texto, stdin)')});
 def('stdio.h','i scanf(s.)',function*(f,a,k){return yield*this.scanIn(f,a)});
 def('stdio.h','i sscanf(ss.)',function(s,f,a){return this.scan(this.cs(s),0,true,this.cs(f),a).n});
 def('stdio.h','i fscanf(Fs.)',function*(F,f,a){if(F===0x201)return yield*this.scanIn(f,a);const o=this.file(F),r=this.scan(o.d.b.subarray(0,o.d.n),o.pos,true,this.cs(f),a);o.pos=r.pos;if(r.n<0)o.eof=1;return r.n});
 def('stdio.h','F fopen(ss)',function(n,m){n=this.str(n);m=this.str(m).replace('b','');const fs=this.k.fs;let d=fs.get(n);if(m[0]==='r'){if(!d){this.errno=2;return 0}}else if(m[0]==='w'||!d){d=new VFile();if(!this.rep)fs.set(n,d)}const a=0x210+this.files.size*4;this.files.set(a,{d,n,pos:0,app:m[0]==='a',r:m[0]==='r'||m.includes('+'),w:m!=='r',eof:0});return a});
 def('stdio.h','i fclose(F)',function(F){this.file(F);this.files.set(F,{closed:1});return 0});
 def('stdio.h','U fread(pUUF)',function(d,s,n,F){const f=this.file(F),z=N(s);const c=Math.min(N(n),Math.floor((f.d.n-f.pos)/z)),w=Math.min(N(n)*z,f.d.n-f.pos);if(c<N(n))f.eof=1;if(w>0)this.wb(d,f.d.b.subarray(f.pos,f.pos+w));f.pos+=Math.max(0,w);return B(Math.max(0,c))});
 def('stdio.h','U fwrite(pUUF)',function(s,z,n,F){this.fw(F,this.rb(s,N(z)*N(n)));return n});
 def('stdio.h','i fseek(Fli)',function(F,o,w){const f=this.file(F);const p=N(o)+(w===1?f.pos:w===2?f.d.n:0);if(p<0)return -1;f.pos=p;f.eof=0;f.un=null;return 0});
 def('stdio.h','l ftell(F)',function(F){return B(this.file(F).pos)});def('stdio.h','v rewind(F)',function(F){const f=this.file(F);f.pos=0;f.eof=0});
 def('stdio.h','i feof(F)',function(F){return F===0x201?+(this.k.inEof||0):this.file(F).eof});def('stdio.h','i ferror(F)',function(){return 0});
 def('stdio.h','i fflush(F)',function(F){if(F===0x201)throw new Trap('fflush(stdin) es comportamiento indefinido: fflush solo vale para salida. Para vaciar la entrada lee hasta el \\n con getchar');if(F===0x202||F===0)this.flush();return 0});
 def('stdio.h','i setvbuf(FsiU)',function(F,b,m){if(F===0x202)this.unbuf=m===2;return 0});
 def('stdio.h','v perror(s)',function(s){this.fw(0x203,[...this.cs(s),...u8enc.encode(': '+ERR(this.errno)+'\n')])});
 def('stdio.h','i remove(s)',function(s){return this.k.fs.delete(this.str(s))?0:-1});
 // stdlib
 const MA='stdlib.h';def(MA,'p malloc(U)',function(n){return this.malloc(N(n))});
 def(MA,'p calloc(UU)',function(n,s){const t=N(n)*N(s),a=this.malloc(t);if(a)this.fill(a,t,0);return a});
 def(MA,'p realloc(pU)',function(p,n){n=N(n);if(!p)return this.malloc(n);const b=this.blk(p,'realloc');const a=this.malloc(n);if(!a)return 0;const m=Math.min(n,b.size);this.u8.copyWithin(a,p,p+m);this.st.copyWithin(a,p,p+m);this.free(p);return a});
 def(MA,'v free(p)',function(p){this.free(p)});def(MA,'v exit(i)',function(c){throw new Halt(c&255)});def(MA,'v abort()',function(){throw new Trap('abort(): el programa se ha detenido a sí mismo')});
 def(MA,'i atoi(s)',function(s){return parseInt(this.str(s))|0});def(MA,'l atol(s)',function(s){return B(parseInt(this.str(s))||0)});def(MA,'d atof(s)',function(s){return parseFloat(this.str(s))||0});
 const stol=function(s,e,b,sg){const t=this.str(s);let i=/^\s*/.exec(t)[0].length;const i0=i;let neg=false;if(t[i]==='-'||t[i]==='+')neg=t[i++]==='-';if((b===0||b===16)&&/^0x[0-9a-f]/i.test(t.slice(i))){i+=2;b=16}else if(b===0)b=t[i]==='0'?8:10;let v=0n,any=false;for(;i<t.length;i++){const d=parseInt(t[i],36);if(isNaN(d)||d>=b)break;v=v*B(b)+B(d);any=true}if(neg)v=-v;if(sg){const mx=0x7fffffffffffffffn;if(v>mx){v=mx;this.errno=34}if(v<-mx-1n){v=-mx-1n;this.errno=34}}else v=B.asUintN(64,v);if(e)this.wp(e,s+(any?u8enc.encode(t.slice(0,i)).length:0*i0));return any?v:0n};
 def(MA,'l strtol(ssi)',function(s,e,b){return stol.call(this,s,e,b,true)});def(MA,'U strtoul(ssi)',function(s,e,b){return stol.call(this,s,e,b,false)});def(MA,'U strtoull(ssi)',function(s,e,b){return stol.call(this,s,e,b,false)});
 LIBSIG.strtol.ps[1]=LIBSIG.strtoul.ps[1]=LIBSIG.strtoull.ps[1]=ptrT(ptrT(TY.char));
 def(MA,'d strtod(ss)',function(s,e){const t=this.str(s);const m=/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(t);if(e)this.wp(e,s+(m?m[0].length:0));return m?+m[0]:0});LIBSIG.strtod.ps[1]=ptrT(ptrT(TY.char));
 def(MA,'v srand(u)',function(s){this.srand(s)});def(MA,'i rand()',function(){return this.rand()});
 def(MA,'i abs(i)',Math.abs);def(MA,'l labs(l)',function(x){return x<0n?-x:x});def(MA,'s getenv(s)',function(){return 0});
 def(MA,'v qsort(pUUp)',function*(b,n,z,f){n=N(n);z=N(z);const T=this.scratch(z*n),idx=Array.from({length:n},(_,i)=>i);this.u8.copyWithin(T,b,b+n*z);this.st.copyWithin(T,b,b+n*z);const ms=function*(a){if(a.length<2)return a;const m=a.length>>1,l=yield*ms.call(this,a.slice(0,m)),r=yield*ms.call(this,a.slice(m)),o=[];let i=0,j=0;while(i<l.length&&j<r.length)o.push((yield*this.callp(f,[T+l[i]*z,T+r[j]*z]))<=0?l[i++]:r[j++]);return[...o,...l.slice(i),...r.slice(j)]};const s=yield*ms.call(this,idx);s.forEach((k,i)=>{this.u8.copyWithin(b+i*z,T+k*z,T+k*z+z);this.st.copyWithin(b+i*z,T+k*z,T+k*z+z)})});
 def(MA,'p bsearch(ppUUp)',function*(k,b,n,z,f){let l=0,h=N(n);z=N(z);while(l<h){const m=(l+h)>>1,c=yield*this.callp(f,[k,b+m*z]);if(!c)return b+m*z;if(c<0)h=m;else l=m+1}return 0});
 const cmpT=ptrT(fnT(TY.int,[{ty:ptrT(TY.void)},{ty:ptrT(TY.void)}]));LIBSIG.qsort.ps[3]=LIBSIG.bsearch.ps[4]=cmpT;
 // string
 const ST='string.h';def(ST,'U strlen(s)',function(s){return B(this.cs(s).length)});
 def(ST,'s strcpy(ss)',function(d,s){this.wb(d,[...this.cs(s),0],'strcpy');return d});def(ST,'s strncpy(ssU)',function(d,s,n){n=N(n);const b=this.cs(s,n);while(b.length<n)b.push(0);this.wb(d,b,'strncpy');return d});
 def(ST,'s strcat(ss)',function(d,s){this.wb(d+this.cs(d).length,[...this.cs(s),0],'strcat');return d});def(ST,'s strncat(ssU)',function(d,s,n){this.wb(d+this.cs(d).length,[...this.cs(s,N(n)),0],'strncat');return d});
 const cmp=(a,b)=>{for(let i=0;;i++){const x=a[i]||0,y=b[i]||0;if(x!==y)return x<y?-1:1;if(!x)return 0}};
 def(ST,'i strcmp(ss)',function(a,b){return cmp(this.cs(a),this.cs(b))});def(ST,'i strncmp(ssU)',function(a,b,n){return cmp(this.cs(a,N(n)),this.cs(b,N(n)))});
 def('strings.h','i strcasecmp(ss)',function(a,b){const l=x=>this.cs(x).map(c=>c>64&&c<91?c+32:c);return cmp(l(a),l(b))});
 def(ST,'s strchr(si)',function(s,c){const b=[...this.cs(s),0],i=b.indexOf(c&255);return i<0?0:s+i});def(ST,'s strrchr(si)',function(s,c){const i=[...this.cs(s),0].lastIndexOf(c&255);return i<0?0:s+i});
 def(ST,'s strstr(ss)',function(a,b){const i=lat(this.cs(a)).indexOf(lat(this.cs(b)));return i<0?0:a+i});
 def(ST,'U strspn(ss)',function(a,b){const x=this.cs(a),y=this.cs(b);let i=0;while(i<x.length&&y.includes(x[i]))i++;return B(i)});def(ST,'U strcspn(ss)',function(a,b){const x=this.cs(a),y=this.cs(b);let i=0;while(i<x.length&&!y.includes(x[i]))i++;return B(i)});
 const tok=function(s,d,get,set){let p=s||get();if(!p)return 0;const ds=this.cs(d),b=this.cs(p);let i=0;while(i<b.length&&ds.includes(b[i]))i++;if(i>=b.length){set(0);return 0}let j=i;while(j<b.length&&!ds.includes(b[j]))j++;if(j<b.length){this.wb(p+j,[0]);set(p+j+1)}else set(0);return p+i};
 def(ST,'s strtok(ss)',function(s,d){return tok.call(this,s,d,()=>this.tokp,v=>this.tokp=v)});def(ST,'s strtok_r(sss)',function(s,d,a){return tok.call(this,s,d,()=>this.rp(a),v=>this.wp(a,v))});LIBSIG.strtok_r.ps[2]=ptrT(ptrT(TY.char));
 def(ST,'s strdup(s)',function(s){const b=[...this.cs(s),0],a=this.malloc(b.length);this.wb(a,b);return a});
 const mc=function(d,s,n){n=N(n);this.span(s,n,0,'memcpy');this.span(d,n,1,'memcpy');this.u8.copyWithin(d,s,s+n);this.st.copyWithin(d,s,s+n);for(let i=0;i<n;i++)if(this.st[d+i]===4)this.st[d+i]=2;return d};def(ST,'p memcpy(ppU)',mc);def(ST,'p memmove(ppU)',mc);
 def(ST,'p memset(piU)',function(d,c,n){n=N(n);this.span(d,n,1,'memset');this.fill(d,n,c&255);return d});
 def(ST,'i memcmp(ppU)',function(a,b,n){const x=this.rb(a,N(n)),y=this.rb(b,N(n));for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]<y[i]?-1:1;return 0});
 def(ST,'p memchr(piU)',function(a,c,n){const i=[...this.rb(a,N(n))].indexOf(c&255);return i<0?0:a+i});def(ST,'s strerror(i)',function(e){const b=[...u8enc.encode(ERR(e)),0],a=this.scratch(b.length);this.wb(a,b);return a});
 // ctype y math
 const ct=(n,f)=>def('ctype.h',`i ${n}(i)`,c=>+f(c));ct('isdigit',c=>c>47&&c<58);ct('isalpha',c=>c>64&&c<91||c>96&&c<123);ct('isalnum',c=>c>47&&c<58||c>64&&c<91||c>96&&c<123);ct('isspace',c=>c===32||c>8&&c<14);ct('isupper',c=>c>64&&c<91);ct('islower',c=>c>96&&c<123);ct('ispunct',c=>c>32&&c<48||c>57&&c<65||c>90&&c<97||c>122&&c<127);ct('isprint',c=>c>31&&c<127);ct('isxdigit',c=>c>47&&c<58||c>64&&c<71||c>96&&c<103);ct('iscntrl',c=>c<32||c===127);ct('toupper',c=>c>96&&c<123?c-32:c);ct('tolower',c=>c>64&&c<91?c+32:c);
 for(const n of['sqrt','sin','cos','tan','asin','acos','atan','exp','log','log2','log10','floor','ceil','cbrt','trunc'])def('math.h',`d ${n}(d)`,Math[n]);def('math.h','d fabs(d)',Math.abs);def('math.h','f sqrtf(f)',x=>Math.fround(Math.sqrt(x)));def('math.h','f fabsf(f)',Math.abs);def('math.h','d pow(dd)',Math.pow);def('math.h','d atan2(dd)',Math.atan2);def('math.h','d hypot(dd)',Math.hypot);def('math.h','d fmod(dd)',(a,b)=>a%b);def('math.h','d fmax(dd)',Math.max);def('math.h','d fmin(dd)',Math.min);def('math.h','d round(d)',x=>Math.sign(x)*Math.round(Math.abs(x)));def('math.h','l lround(d)',x=>B(Math.sign(x)*Math.round(Math.abs(x))));
 // tiempo
 def('time.h','l time(q)',function(p){const t=B(this.sys(()=>1798394400+Math.floor(this.k.time/1000)));if(p)this.w8(p,t);return t});def('time.h','l clock()',function(){return B(this.k.steps)});
 def('time.h','i clock_gettime(ip)',function(c,p){const t=this.k.time+this.k.steps/1000;this.w8(p,B(Math.floor(t/1000)));this.w8(p+8,B(Math.floor(t%1000*1e6)));return 0});
 const slp=function*(ms){if(this.rep)return;const k=this.k,t=k.time+ms;yield{f:()=>k.time>=t,why:'dormido',until:t}};
 def('unistd.h','u sleep(u)',function*(s){yield*slp.call(this,s*1000);return 0});def('unistd.h','i usleep(u)',function*(s){yield*slp.call(this,s/1000);return 0});def('time.h','i nanosleep(pp)',function*(p){yield*slp.call(this,N(this.ri8(p))*1000+N(this.ri8(p+8))/1e6);return 0});
 // hilos
 const PT='pthread.h';def(PT,'i pthread_create(tppp)',function*(t,_,f,a){const k=this.k;if(this.threads.length>60)return 11;const c=k.spawn(this,f,a,this.T);this.w8(t,B(c.id));this.mt=true;yield 0;return 0});LIBSIG.pthread_create.ps[2]=ptrT(fnT(ptrT(TY.void),[{ty:ptrT(TY.void)}]));
 def(PT,'i pthread_join(Up)',function*(id,p){const c=this.threads.find(t=>t.id===N(id));if(!c)throw new Trap('pthread_join con un identificador de hilo que no existe');if(c.joined)throw new Trap('pthread_join dos veces sobre el mismo hilo');while(!c.done)yield{f:()=>c.done,why:'join',th:c};c.joined=true;this.vjoin(this.T,c.vc);if(p)this.wp(p,c.ret||0);this.mt=this.threads.some(t=>t!==this.T&&!t.done);if(!this.mt)this.shadow.clear();return 0});LIBSIG.pthread_join.ps[1]=ptrT(ptrT(TY.void));
 def(PT,'v pthread_exit(p)',function(p){throw{texit:p}});def(PT,'U pthread_self()',function(){return B(this.T.id)});def(PT,'i pthread_detach(U)',function(id){const c=this.threads.find(t=>t.id===N(id));if(c)c.det=1;return 0});
 const mx=(R,a)=>{let m=R.mx.get(a);if(!m)R.mx.set(a,m={o:null,name:R.nameOf(a),a,q:[]});return m};
 const lock=function*(a){this.span(a,1,0,'pthread_mutex_lock');const m=mx(this,a),T=this.T;if(m.o===T){yield{f:()=>false,why:'mutex',m}}while(m.o)yield{f:()=>!m.o,why:'mutex',m};m.o=T;this.acq(a)};
 const unlock=function(a,w){const m=mx(this,a);if(!m.o)throw new Trap(`pthread_mutex_unlock de «${m.name}», que no estaba bloqueado`);if(m.o!==this.T)throw new Trap(`El hilo ${this.T.name} intenta liberar «${m.name}», pero lo tiene ${m.o.name}`);this.rel(a);m.o=null};
 def(PT,'i pthread_mutex_init(pp)',function(a){this.fill(a,40,0);this.mx.delete(a);mx(this,a);return 0});def(PT,'i pthread_mutex_destroy(p)',function(a){if(this.mx.get(a)?.o)throw new Trap('Destruyes un mutex que sigue bloqueado');return 0});
 def(PT,'i pthread_mutex_lock(p)',function*(a){yield 0;yield*lock.call(this,a);return 0});def(PT,'i pthread_mutex_trylock(p)',function*(a){yield 0;const m=mx(this,a);if(m.o)return 16;m.o=this.T;this.acq(a);return 0});def(PT,'i pthread_mutex_unlock(p)',function*(a){unlock.call(this,a);yield 0;return 0});
 const cv=(R,a)=>{let c=R.cv.get(a);if(!c)R.cv.set(a,c={q:[],name:R.nameOf(a)});return c};
 def(PT,'i pthread_cond_init(pp)',function(a){this.fill(a,48,0);this.cv.delete(a);return 0});def(PT,'i pthread_cond_destroy(p)',function(){return 0});
 def(PT,'i pthread_cond_wait(pp)',function*(c,m){const M=mx(this,m);if(M.o!==this.T)throw new Trap('pthread_cond_wait exige tener el mutex bloqueado');const C=cv(this,c),w={go:false,t:this.T};C.q.push(w);unlock.call(this,m);yield{f:()=>w.go,why:'condición',c:C};this.acq(c);yield*lock.call(this,m);return 0});
 def(PT,'i pthread_cond_signal(p)',function*(c){const C=cv(this,c);this.rel(c);if(C.q.length)C.q.shift().go=true;yield 0;return 0});def(PT,'i pthread_cond_broadcast(p)',function*(c){const C=cv(this,c);this.rel(c);for(const w of C.q)w.go=true;C.q=[];yield 0;return 0});
 const rw=(R,a)=>{let c=R.rw.get(a);if(!c)R.rw.set(a,c={r:new Set(),w:null,name:R.nameOf(a)});return c};
 def(PT,'i pthread_rwlock_init(pp)',function(a){this.fill(a,56,0);this.rw.delete(a);return 0});def(PT,'i pthread_rwlock_destroy(p)',function(){return 0});
 def(PT,'i pthread_rwlock_rdlock(p)',function*(a){yield 0;const m=rw(this,a);while(m.w)yield{f:()=>!m.w,why:'rwlock',m};m.r.add(this.T);this.acq(a);return 0});def(PT,'i pthread_rwlock_wrlock(p)',function*(a){yield 0;const m=rw(this,a);while(m.w||m.r.size)yield{f:()=>!m.w&&!m.r.size,why:'rwlock',m};m.w=this.T;this.acq(a);this.acq(a+1);return 0});
 def(PT,'i pthread_rwlock_unlock(p)',function*(a){const m=rw(this,a);if(m.w===this.T){m.w=null;this.rel(a)}else{if(!m.r.delete(this.T))throw new Trap('Liberas un rwlock que no tienes');this.rel(a+1)}yield 0;return 0});
 def(PT,'i pthread_barrier_init(ppu)',function(a,_,n){this.fill(a,32,0);this.br.set(a,{n,q:[]});return 0});def(PT,'i pthread_barrier_destroy(p)',function(){return 0});
 def(PT,'i pthread_barrier_wait(p)',function*(a){yield 0;const b=this.br.get(a);if(!b)throw new Trap('La barrera no está inicializada: falta pthread_barrier_init');this.rel(a);const w={go:false};b.q.push(w);if(b.q.length===b.n){for(const x of b.q)x.go=true;b.q=[];this.acq(a);yield 0;return -1}yield{f:()=>w.go,why:'barrera'};this.acq(a);return 0});
 def(PT,'i pthread_once(Ip)',function*(a,f){this.sync(a);if(this.ri4(a)===0){this.w4(a,1);yield*this.callp(f,[]);this.rel(a)}else this.acq(a);return 0});LIBSIG.pthread_once.ps[1]=ptrT(fnT(TY.void,[]));
 const SE='semaphore.h';const se=(R,a)=>{const s=R.sem.get(a);if(!s)throw new Trap('El semáforo no está inicializado: falta sem_init');return s};
 def(SE,'i sem_init(piu)',function(a,p,n){this.fill(a,32,0);this.sem.set(a,{v:n,name:this.nameOf(a)});return 0});def(SE,'i sem_destroy(p)',function(){return 0});def(SE,'i sem_getvalue(pI)',function(a,p){this.w4(p,se(this,a).v);return 0});
 def(SE,'i sem_wait(p)',function*(a){yield 0;const s=se(this,a);while(s.v<=0)yield{f:()=>s.v>0,why:'semáforo',s};s.v--;this.acq(a);return 0});def(SE,'i sem_trywait(p)',function*(a){yield 0;const s=se(this,a);if(s.v<=0){this.errno=11;return -1}s.v--;this.acq(a);return 0});def(SE,'i sem_post(p)',function*(a){const s=se(this,a);this.rel(a);s.v++;yield 0;return 0});
 def('sched.h','i sched_yield()',function*(){yield 0;return 0});
 // atómicos: el tipo sale del puntero
 const at=(name,n,g)=>{LIBSIG[name]={h:'stdatomic.h',ret:TY.int,ps:Array(n),x:(as,t,o)=>{const e=as[0];if(e.t.k!=='p'||!isInt(e.t.to))o.E(`${name} necesita la dirección de una variable atómica: &x`,t);const ty={...e.t.to,at:0},a=o.tmp();return g(as,t,o,ty,a,`(R.mt&&(yield 0)),${a}=${e.c},R.sync(${a})`)}}};
 at('atomic_load',1,(as,t,o,ty,a,pre)=>o.E1(`(${pre},${o.load(a,ty)})`,ty));at('atomic_store',2,(as,t,o,ty,a,pre)=>o.E1(`(${pre},${o.store(a,o.conv(as[1],ty,t),ty)})`,TY.void));at('atomic_init',2,(as,t,o,ty,a,pre)=>o.E1(`(${pre},${o.store(a,o.conv(as[1],ty,t),ty)})`,TY.void));
 at('atomic_exchange',2,(as,t,o,ty,a,pre)=>{const v=o.tmp();return o.E1(`(${pre},${v}=${o.load(a,ty)},${o.store(a,o.conv(as[1],ty,t),ty)},${v})`,ty)});
 for(const[n,op]of[['add','+'],['sub','-'],['or','|'],['and','&'],['xor','^']])at('atomic_fetch_'+n,2,(as,t,o,ty,a,pre)=>{const v=o.tmp();return o.E1(`(${pre},${v}=${o.load(a,ty)},${o.store(a,o.conv(o.bin(op,{c:v,t:ty},as[1],t),ty,t),ty)},${v})`,ty)});
 for(const n of['atomic_compare_exchange_strong','atomic_compare_exchange_weak'])at(n,3,(as,t,o,ty,a,pre)=>{const v=o.tmp(),e=o.tmp();return o.E1(`(${pre},${e}=${as[1].c},${v}=${o.load(a,ty)},${v}===${o.load(e,ty)}?(${o.store(a,o.conv(as[2],ty,t),ty)},1):(${o.store(e,v,ty)},0))`,TY.int)});
 at('atomic_flag_test_and_set',1,(as,t,o,ty,a,pre)=>{const v=o.tmp();return o.E1(`(${pre},${v}=${o.load(a,ty)},${o.store(a,'1',ty)},${v})`,TY.int)});at('atomic_flag_clear',1,(as,t,o,ty,a,pre)=>o.E1(`(${pre},${o.store(a,'0',ty)})`,TY.void));
 // las variantes _explicit se simulan con el orden más estricto
 for(const n of Object.keys(LIBSIG).filter(n=>/^atomic_(?!init)/.test(n))){const L=LIBSIG[n],k=/compare/.test(n)?2:1;LIBSIG[n+'_explicit']={...L,ps:Array(L.ps.length+k)}}
 // procesos y descriptores
 const U='unistd.h';def(U,'i getpid()',function(){return this.pid});def(U,'i getppid()',function(){return this.sys(()=>{const p=this.k.procs.find(p=>p.pid===this.ppid);return p&&p.alive?this.ppid:1})});
 def(U,'i fork()',function*(){if(this.rep){const v=this.sys();return v}if(this.mt)throw new Trap('El simulador no copia procesos que ya tienen varios hilos');if(this.k.procs.length>=40){this.errno=11;return -1}yield 0;const pid=this.k.fork(this);this.log.push(pid);yield 0;return pid});
 def('sys/wait.h','i wait(I)',function*(p){return yield*wait.call(this,-1,p,0)});def('sys/wait.h','i waitpid(iIi)',function*(w,p,o){return yield*wait.call(this,w,p,o)});
 const wait=function*(w,p,o){let r;if(this.rep)r=this.sys();else{const kids=()=>this.k.procs.filter(q=>q.ppid===this.pid&&!q.reaped&&(w<=0||q.pid===w));if(!kids().length)r=[-1,0];else{const rd=()=>kids().find(q=>!q.alive);if(!rd()&&o&1)r=[0,0];else{while(!rd())yield{f:rd,why:'wait'};const q=rd();q.reaped=true;r=[q.pid,(q.sig||0)|(q.xcode&255)<<8]}}this.log.push(r)}if(r[0]<0)this.errno=10;if(p&&r[0]>0)this.w4(p,r[1]);return r[0]};
 def(U,'v _exit(i)',function(c){this.obuf=[];throw new Halt(c&255)});
 def(U,'i pipe(I)',function(a){const r=this.sys(()=>{const P={buf:[],w:1,r:1,pipe:1};return[this.nfd({t:'r',p:P}),this.nfd({t:'w',p:P})]});this.w4(a,r[0]);this.w4(a+4,r[1]);return 0});
 def(U,'i close(i)',function(n){return this.sys(()=>{const f=this.fds[n];if(!f)return -1;this.cfd(n);return 0})});
 def(U,'i dup2(ii)',function(a,b){if(b===1){this.flush()}return this.sys(()=>{const f=this.fds[a];if(!f)return -1;if(this.fds[b])this.cfd(b);this.fds[b]={...f};this.ref(f,1);return b})});
 def('fcntl.h','i open(si.)',function(n,fl){n=this.str(n);return this.sys(()=>{let d=this.k.fs.get(n);if(!d){if(!(fl&64)){this.errno=2;return -1}this.k.fs.set(n,d=new VFile())}if(fl&512)d.n=0;return this.nfd({t:'f',o:{d,pos:fl&1024?d.n:0}})})});
 def(U,'l lseek(ili)',function(n,o,w){const f=this.fds[n]?.o;if(!f)return -1n;f.pos=N(o)+(w===1?f.pos:w===2?f.d.n:0);return B(f.pos)});
 def(U,'l read(ipU)',function*(n,p,z){z=N(z);let b;if(this.rep)b=this.sys();else{const f=this.fds[n];if(!f)b=null;else if(f.t==='tty'){if(n===0||f.i){yield*this.need(1);b=[];while(b.length<z&&this.k.inPos<this.k.in.length){const c=this.gc0();b.push(c);if(c===10)break}}else b=null}else if(f.t==='f'){b=[...f.o.d.b.subarray(f.o.pos,Math.min(f.o.d.n,f.o.pos+z))];f.o.pos+=b.length}else if(f.t==='r'){while(!f.p.buf.length&&f.p.w>0)yield{f:()=>f.p.buf.length||!f.p.w,why:'tubería vacía'};b=f.p.buf.splice(0,z)}else b=null;this.log.push(b)}if(!b){this.errno=9;return -1n}if(b.length)this.wb(p,b);return B(b.length)});
 def(U,'l write(ipU)',function*(n,p,z){const b=[...this.rb(p,N(z))];if(this.rep){this.sys();return z}yield*this.wfd(n,b);this.log.push(0);return B(b.length)});
 def('assert.h','v __assert_fail(si)',function(s,l){throw new Trap(`assert falla: ${this.str(s)}`,l)});}
const ERR=e=>({0:'Success',2:'No such file or directory',9:'Bad file descriptor',10:'No child processes',11:'Resource temporarily unavailable',12:'Cannot allocate memory',22:'Invalid argument',34:'Numerical result out of range'}[e]||'Error '+e);
const lat=b=>{let s='';for(const c of b)s+=String.fromCharCode(c);return s};
class VFile{constructor(b){this.b=b?Uint8Array.from(b):new Uint8Array(256);this.n=b?b.length:0}
  write(pos,d){const e=pos+d.length;if(e>this.b.length){const n=new Uint8Array(Math.max(e,this.b.length*2));n.set(this.b.subarray(0,this.n));this.b=n}this.b.set(d,pos);this.n=Math.max(this.n,e)}bytes(){return this.b.slice(0,this.n)}}
const ADJ=['main','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q'];
/** Un proceso: memoria propia, hilos y biblioteca */
class Proc{
  constructor(k,prog,pid,ppid){Object.assign(this,{k,prog,pid,ppid,lib:LIB,threads:[],mt:false,alive:true,errno:0,files:new Map(),blocks:[],heap:HEAP0,log:[],obuf:[],mx:new Map(),cv:new Map(),rw:new Map(),br:new Map(),sem:new Map(),shadow:new Map(),rel_:new Map(),atom:new Set(),races:new Set(),tokp:0,tmpP:0,used:0,peak:0,mainStk:null});
    this.buf=new ArrayBuffer(MEM);this.u8=new Uint8Array(this.buf);this.dv=new DataView(this.buf);this.st=new Uint8Array(MEM);
    for(const[a,b]of prog.data){this.u8.set(b,a);this.st.fill(4,a,a+b.length)}for(const g of prog.globals)this.st.fill(2,g.a,g.a+g.ty.size);
    this.fds=[{t:'tty',i:1},{t:'tty'},{t:'tty'}];this.js=prog.make(this,prog.metas);this.fnames=Object.keys(this.js.f);this.lfn=[];this.srand(1)}
  // funciones y marcos
  fp(n){let i=this.fnames.indexOf(n);if(i<0){this.fnames.push(n);i=this.fnames.length-1}return FP0+i*16}
  fnName(a){return a>=FP0&&a<0x1000&&(a-FP0)%16===0?this.fnames[(a-FP0)/16]:null}
  *callp(a,args){const n=this.fnName(a);if(!n)this.trap(a===0?'Llamas a un puntero a función que vale NULL':'Llamas a una dirección que no es una función');const f=this.js.f[n];if(f)return yield*f(...args);const r=LIB[n].call(this,...args);return r&&r.next?yield*r:r}
  enter(m){const T=this.T,b=T.sp-m.size;if(b<T.lim)this.trap('Desbordamiento de pila (stack overflow): demasiadas llamadas anidadas. ¿La recursión tiene caso base?');const F={m,b,sp:T.sp,l:m.ln};T.sp=b;T.frames.push(F);return F}
  leave(F){if(this.dead)return;const T=this.T;this.st.fill(5,T.sp,F.sp);T.sp=F.sp;T.frames.pop()}
  vla(n,F,name){if(!(n>0))this.trap('Un array de tamaño variable necesita al menos un elemento');const T=this.T;T.sp=Math.floor((T.sp-n-16)/16)*16;if(T.sp<T.lim)this.trap('Array demasiado grande para la pila: usa malloc');this.st.fill(1,T.sp,T.sp+n);(F.dyn=F.dyn||{})[name]=T.sp;return T.sp}
  tl(a,n){const T=this.T;if(T.id===1)return a;T.tl=T.tl||{};if(!T.tl[a]){this.tl0=this.tl0||{};const t=this.scratch(n);T.tl[a]=t;this.u8.fill(0,t,t+n)}return T.tl[a]}
  scratch(n){n=Math.ceil(n/16)*16+16;if(this.tmpP+n>0x20000)this.tmpP=0;const a=0x1e0000+this.tmpP;this.tmpP+=n;this.st.fill(2,a,a+n);return a}
  tmp(a,n){const t=this.scratch(n);this.u8.copyWithin(t,a,a+n);this.st.copyWithin(t,a,a+n);return t}
  trap(m){const e=new Trap(m.replace(/\bde el /g,'del '));e.at=this.line();this.dead=true;throw e}
  // escrituras y lecturas vigiladas
  decl(a,n,z){if(z){this.u8.fill(0,a,a+n);this.st.fill(2,a,a+n)}else this.st.fill(1,a,a+n)}
  fill(a,n,v){this.u8.fill(v,a,a+n);this.st.fill(2,a,a+n)}
  nameOf(a){const g=this.prog.globals.find(g=>a>=g.a&&a<g.a+g.ty.size);if(g)return g.name+sub(g.ty,a-g.a);for(const T of this.threads)for(const F of T.frames)for(const v of F.m.vars){const b=v.dyn?F.dyn?.[v.name]:F.b+v.off;if(b!=null&&a>=b&&a<b+v.ty.size)return v.name+sub(v.ty,a-b)}const b=this.blocks.find(b=>a>=b.a&&a<b.a+b.size);if(b)return `memoria reservada en la línea ${b.ln}`+(a-b.a?` (byte ${a-b.a})`:'');return hx(a)}
  bad(a,n,w,who){const pre=who?who+': ':'';if(a>=0&&a<FP0)this.trap(pre+(a===0?`${w?'Escribes en':'Lees de'} NULL (violación de segmento)`:`Acceso a la dirección ${a}, casi NULL: el puntero base era NULL`));if(!(a>=0&&a<MEM-8))this.trap(pre+'Dirección imposible (violación de segmento): el puntero contiene basura');const s=this.st;let i=a;while(i<a+n&&(s[i]===1||s[i]===2||(s[i]===4&&!w)))i++;const c=s[i];
    if(c===3){const b=this.blocks.find(b=>i>=b.a&&i<b.a+Math.max(b.size,1));this.trap(pre+`${w?'Escribes en':'Lees'} memoria ya liberada (use after free). Se reservó en la línea ${b?.ln} y se liberó en la ${b?.fl}`)}
    if(c===5)this.trap(pre+'El puntero apunta a una variable local de una función que ya terminó (puntero colgante)');if(c===4)this.trap(pre+'Intentas modificar un texto literal, que es de solo lectura. Usa char t[] = "..." en vez de char *t = "..."');
    let best=null;const cand=(x,z,nm)=>{const d=i>=x+z?i-(x+z):x-i;if(d>=0&&d<4096&&(!best||d<best.d))best={d,nm,z,after:i>=x+z}};for(const b of this.blocks)cand(b.a,b.size,`el bloque de ${b.size} bytes reservado en la línea ${b.ln}`);for(const g of this.prog.globals)cand(g.a,g.ty.size,`«${g.name}» (${g.ty.size} bytes)`);for(const F of this.T?.frames||[])for(const v of F.m.vars)cand(v.dyn?F.dyn?.[v.name]??-1e9:F.b+v.off,v.ty.size,`«${v.name}» (${v.ty.size} bytes)`);
    this.trap(pre+(best?`${w?'Escribes':'Lees'} fuera de los límites: ${best.after?'te pasas del final':'te quedas antes del principio'} de ${best.nm}`:'Acceso a memoria que no es tuya (violación de segmento)'))}
  uninit(a){const nm=this.nameOf(a);this.k.warn(`Lees ${nm} sin haberle dado valor: contiene basura`,this)}
  rd_(a,n){const s=this.st;if(!((s[a]===2||s[a]===4)&&(s[a+n-1]===2||s[a+n-1]===4))){if(!(a>0)||a>=MEM-8)this.bad(a,n,0);let u=false;for(let i=a;i<a+n;i++){if(s[i]===1)u=true;else if(s[i]!==2&&s[i]!==4)this.bad(a,n,0)}if(u)this.uninit(a)}if(this.mt)this.race(a,0)}
  wr_(a,n){const s=this.st;const x=s[a],y=s[a+n-1];if(!((x===2||x===1)&&(y===2||y===1)))this.bad(a,n,1);if(n===1)s[a]=2;else s.fill(2,a,a+n);if(this.mt)this.race(a,1);if(this.k.watch)this.lastW=a}
  ri1(a){this.rd_(a,1);return this.dv.getInt8(a)}ru1(a){this.rd_(a,1);return this.u8[a]}ri2(a){this.rd_(a,2);return this.dv.getInt16(a,true)}ru2(a){this.rd_(a,2);return this.dv.getUint16(a,true)}ri4(a){this.rd_(a,4);return this.dv.getInt32(a,true)}ru4(a){this.rd_(a,4);return this.dv.getUint32(a,true)}ri8(a){this.rd_(a,8);return this.dv.getBigInt64(a,true)}ru8(a){this.rd_(a,8);return this.dv.getBigUint64(a,true)}rp(a){this.rd_(a,8);return Number(this.dv.getBigUint64(a,true))}rf(a){this.rd_(a,4);return this.dv.getFloat32(a,true)}rd(a){this.rd_(a,8);return this.dv.getFloat64(a,true)}
  w1(a,v){this.wr_(a,1);this.u8[a]=v;return v}w2(a,v){this.wr_(a,2);this.dv.setInt16(a,v,true);return v}w4(a,v){this.wr_(a,4);this.dv.setInt32(a,v,true);return v}w8(a,v){this.wr_(a,8);this.dv.setBigInt64(a,v,true);return v}wp(a,v){this.wr_(a,8);this.dv.setBigUint64(a,BigInt.asUintN(64,BigInt(Math.trunc(v)||0)),true);return v}wf(a,v){this.wr_(a,4);this.dv.setFloat32(a,v,true);return v}wd(a,v){this.wr_(a,8);this.dv.setFloat64(a,v,true);return v}
  span(a,n,w,who){for(let i=a;i<a+n;i++){const s=this.st[i];if(!(s===2||s===1||(s===4&&!w)))this.bad(i,1,w,who)}if(this.mt&&n)this.race(a,w)}
  rb(a,n){this.span(a,n,0);return this.u8.slice(a,a+n)}wb(a,b,who){this.span(a,b.length,1,who);this.u8.set(b,a);this.st.fill(2,a,a+b.length)}
  cs(a,max=1/0){const o=[];for(let i=a;o.length<max;i++){const s=this.st[i];if(s!==2&&s!==4){if(s===1){this.uninit(i);if(!this.u8[i])break}else this.bad(i,1,0,a?'Texto sin \\0 final':'')}const c=this.u8[i];if(!c)break;o.push(c)}if(this.mt)this.race(a,0);return o}
  str(a){return u8dec.decode(new Uint8Array(this.cs(a)))}
  cp(d,s,n){this.span(s,n,0);this.span(d,n,1);this.u8.copyWithin(d,s,s+n);this.st.copyWithin(d,s,s+n);return d}
  stri(a,s,n){this.u8.copyWithin(a,s,s+n);this.st.fill(2,a,a+n)}
  // aritmética con avisos
  ov(t){this.k.warn(`Desbordamiento de ${t}: el resultado no cabe y en C es comportamiento indefinido`,this)}
  add(a,b){const r=a+b;if(r!==(r|0)){this.ov('int');return r|0}return r}sub(a,b){const r=a-b;if(r!==(r|0)){this.ov('int');return r|0}return r}mul(a,b){const r=a*b;if(r!==(r|0)){if(r===0)return 0;this.ov('int');return Math.imul(a,b)}return r}
  div(a,b){if(b===0)this.trap('División entera entre cero (SIGFPE)');return Math.trunc(a/b)+0}mod(a,b){if(b===0)this.trap('Módulo entre cero (SIGFPE)');return a%b+0}bdiv(a,b){if(b===0n)this.trap('División entera entre cero (SIGFPE)');return a/b}bmod(a,b){if(b===0n)this.trap('Módulo entre cero (SIGFPE)');return a%b}
  i64(v){const r=BigInt.asIntN(64,v);if(r!==v)this.ov('long');return r}shn(n,w){if(n<0||n>=w){this.k.warn(`Desplazas ${n} posiciones un número de ${w} bits: comportamiento indefinido`,this);return n&(w-1)}return n}
  f2i(x){const t=Math.trunc(x);if(!(t>=-2147483648&&t<=4294967295)){this.k.warn('El decimal no cabe en el entero: resultado indefinido',this);return -2147483648}return t}f2l(x,sg){return isFinite(x)?(sg?BigInt.asIntN:BigInt.asUintN)(64,BigInt(Math.trunc(x))):-(1n<<63n)}
  // montón
  malloc(n){if(n<0||this.heap+n+32>0x1e0000){this.errno=12;return 0}const a=this.heap;this.heap=Math.ceil((a+n+16)/16)*16+16;this.st.fill(1,a,a+n);this.blocks.push({a,size:n,ln:this.line(),live:true});this.used+=n;this.peak=Math.max(this.peak,this.used);return a}
  blk(p,w){const b=this.blocks.find(b=>b.a===p);if(!b)this.trap(`${w} necesita la dirección exacta que devolvió malloc${this.blocks.some(b=>p>b.a&&p<b.a+b.size)?': esta apunta al interior del bloque':', y esta no lo es'}`);if(!b.live)this.trap(`Doble free: este bloque ya se liberó en la línea ${b.fl}`);return b}
  free(p){if(!p)return;const b=this.blk(p,'free');b.live=false;b.fl=this.line();this.used-=b.size;this.st.fill(3,b.a,b.a+b.size);if(!b.size)this.st[b.a]=3}
  line(){return this.T?.frames.at(-1)?.l||0}
  // sincronización y detector de carreras (relojes vectoriales)
  pend(a,v){if(!this.k.quiet)this.T.pend={a,v,name:this.nameOf(a)};return 0}
  vjoin(T,v){for(const i in v)T.vc[i]=Math.max(T.vc[i]||0,v[i])}
  acq(a){const v=this.rel_.get(a);if(v)this.vjoin(this.T,v)}rel(a){const T=this.T,v=this.rel_.get(a)||{};for(const i in T.vc)v[i]=Math.max(v[i]||0,T.vc[i]);this.rel_.set(a,v);T.vc[T.id]++}
  sync(a){this.atom.add(a);this.acq(a);this.rel(a)}
  race(a,w){const T=this.T;if(this.atom.has(a))return;let s=this.shadow.get(a);if(!s)this.shadow.set(a,s={r:{}});const hit=(id,c,l,k)=>{if(id!==T.id&&(T.vc[id]||0)<c&&!this.races.has(a)){this.races.add(a);const o=this.threads.find(t=>t.id===id);this.k.race({name:this.nameOf(a),a,l1:l,l2:this.line(),t1:o?.name,t2:T.name,k1:k,k2:w?'escribe':'lee'})}};
    if(s.w)hit(s.w[0],s.w[1],s.w[2],'escribe');if(w){for(const i in s.r)hit(+i,s.r[i][0],s.r[i][1],'lee');s.w=[T.id,T.vc[T.id],this.line()];s.r={}}else s.r[T.id]=[T.vc[T.id],this.line()]}
  // núcleo: en una repetición (fork) se devuelven los resultados guardados
  sys(f){if(this.rep){return this.rep.shift()}const v=f();if(this.prog.forks)this.log.push(v);return v}
  nfd(f){let i=0;while(this.fds[i])i++;this.fds[i]=f;return i}ref(f,d){if(f.t==='r')f.p.r+=d;if(f.t==='w')f.p.w+=d}cfd(n){this.ref(this.fds[n],-1);this.fds[n]=null}
  *wfd(n,b){const f=this.fds[n];if(!f)this.trap(`write en el descriptor ${n}, que no está abierto`);if(f.t==='tty')this.k.emit(b,this,n);else if(f.t==='f'){f.o.d.write(f.o.pos,b);f.o.pos+=b.length}else if(f.t==='w'){if(f.p.r<=0){this.sig=13;throw new Halt(0)}while(f.p.buf.length>=4096)yield{f:()=>f.p.buf.length<4096||!f.p.r,why:'tubería llena'};for(const x of b)f.p.buf.push(x)}}
  out(fd,b){for(const c of b)this.obuf.push(c);if(this.fds[1]?.t==='tty'&&(this.unbuf||!this.prog.forks||b.includes(10)||this.obuf.length>4096)){if(this.prog.forks&&!this.unbuf){const i=this.obuf.lastIndexOf(10)+1;const x=this.obuf.splice(0,i);this.sink(x)}else this.flush()}return b.length}
  sink(b){if(!b.length||this.rep)return;const f=this.fds[1];if(!f)return;if(f.t==='tty')this.k.emit(b,this,1);else if(f.t==='f'){f.o.d.write(f.o.pos,b);f.o.pos+=b.length}else if(f.t==='w')for(const x of b)f.p.buf.push(x)}
  flush(){this.sink(this.obuf);this.obuf=[]}
  fw(F,b){if(F===0x202)return this.out(1,b);if(F===0x203){if(!this.rep)this.k.emit([...b],this,2);return b.length}const f=this.file(F);if(!f.w){this.errno=9;return -1}if(f.app)f.pos=f.d.n;if(!this.rep)f.d.write(f.pos,b);f.pos+=b.length;return b.length}
  file(F){if(F===0)this.trap('El FILE* es NULL: fopen falló y no lo comprobaste');const f=this.files.get(F);if(!f)this.trap('Ese FILE* no corresponde a ningún archivo abierto');if(f.closed)this.trap('Usas un archivo después de cerrarlo con fclose');return f}
  *need(){if(this.rep)return;const k=this.k;if(this.prog.forks)this.flush();while(k.inPos>=k.in.length&&!k.inClosed)yield{f:()=>k.inPos<k.in.length||k.inClosed,why:'teclado'}}
  gc(){if(this.rep)return this.rep.shift();const c=this.gc0();if(this.prog.forks)this.log.push(c);return c}
  gc0(){const k=this.k;if(k.inPos<k.in.length)return k.in[k.inPos++];k.inEof=1;return -1}
  *scanIn(f,a){const k=this.k,fm=this.cs(f);if(this.rep){const[p,l]=this.rep.shift();return this.scan(k.in.slice(0,l),p,true,fm,a).n}if(this.prog.forks)this.flush();for(;;){const r=this.scan(k.in,k.inPos,k.inClosed,fm,a);if(r.need){const n=k.in.length;yield{f:()=>k.in.length>n||k.inClosed,why:'teclado'};continue}if(this.prog.forks)this.log.push([k.inPos,k.in.length]);k.inPos=r.pos;if(r.n<0)k.inEof=1;return r.n}}
  scan(b,p,eof,f,a){let n=0,ai=0;const L=b.length,ws=c=>c===32||c>8&&c<14;const skip=()=>{while(p<L&&ws(b[p]))p++};const wr=[];const done=()=>{wr.forEach(w=>w());return{n,pos:p}};
    for(let i=0;i<f.length;i++){const c=f[i];if(ws(c)){skip();if(p>=L&&!eof&&i<f.length-1)return{need:1};continue}
      if(c!==37){if(p>=L){if(!eof)return{need:1};if(!n)n=-1;return done()}if(b[p]!==c)return done();p++;continue}
      let s='';i++;let sup=false,w=0,l='';if(f[i]===42){sup=true;i++}while(f[i]>47&&f[i]<58)w=w*10+f[i++]-48;while('hlzjtL'.includes(String.fromCharCode(f[i])))l+=String.fromCharCode(f[i++]);const k=String.fromCharCode(f[i]);w=w||1/0;
      if(k!=='c'&&k!=='['&&k!=='n')skip();if(k==='n'){const q=p,A=a[ai++];wr.push(()=>this.w4(A,q));continue}if(p>=L){if(!eof)return{need:1};if(!n)n=-1;return done()}
      const T=sup?null:a[ai++];if(k==='%'){if(b[p]!==37)return done();p++;continue}
      if(k==='c'){const q=Math.min(w===1/0?1:w);if(p+q>L&&!eof)return{need:1};const v=[...b.slice(p,p+q)];p+=q;if(!sup){wr.push(()=>this.wb(T,v,'scanf'));n++}continue}
      let ok;if(k==='s')ok=c=>!ws(c);else if(k==='['){i++;let neg=false;if(f[i]===94){neg=true;i++}const S=new Set();let first=true;while(i<f.length&&(f[i]!==93||first)){first=false;if(f[i+1]===45&&f[i+2]!==93&&f[i+2]!=null){for(let x=f[i];x<=f[i+2];x++)S.add(x);i+=3}else S.add(f[i++])}ok=c=>S.has(c)!==neg}
      if(ok){const q=[];while(p<L&&q.length<w&&ok(b[p]))q.push(b[p++]);if(p>=L&&!eof&&q.length<w)return{need:1};if(!q.length)return done();if(!sup){wr.push(()=>this.wb(T,[...q,0],'scanf'));n++}continue}
      const p0=p;const re='di'.includes(k)?/^[+-]?\d+/:k==='u'?/^[+-]?\d+/:k==='x'||k==='X'?/^[+-]?(0[xX])?[0-9a-fA-F]+/:k==='o'?/^[+-]?[0-7]+/:/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/;const tx=lat(b.slice(p,p+Math.min(w,64)));const m=re.exec(k==='i'&&/^[+-]?0x/i.test(tx)?tx:tx);if(!m){if(/^[+-]$/.test(tx)&&!eof)return{need:1};return done()}p+=m[0].length;if(p>=L&&!eof&&p-p0<w)return{need:1};if(sup)continue;n++;
      if('feg'.includes(k)){const v=+m[0];wr.push(()=>l==='l'?this.wd(T,v):this.wf(T,Math.fround(v)))}else{let v=BigInt(0);const neg=m[0][0]==='-',d=m[0].replace(/^[+-]/,'');v='xX'.includes(k)?BigInt('0x'+d.replace(/^0x/i,'')):k==='o'?BigInt('0o'+d):BigInt(d);if(neg)v=-v;const nn=Number(BigInt.asIntN(32,v));wr.push(()=>l==='hh'?this.w1(T,nn&255):l==='h'?this.w2(T,nn):l?this.w8(T,BigInt.asIntN(64,v)):this.w4(T,nn))}}
    return done()}
  fmt(f,a,kinds){const s=this.cs(f),o=[];let ai=0;const pushS=x=>{for(let i=0;i<x.length;i++)o.push(x.charCodeAt(i))};
    for(let i=0;i<s.length;i++){if(s[i]!==37){o.push(s[i]);continue}let fl='',w='',pr=null,l='';const ch=()=>String.fromCharCode(s[i]);i++;while('-+ 0#'.includes(ch()))fl+=ch(),i++;const take=()=>{if(ai>=a.length)this.trap('printf: faltan valores para el formato');return a[ai++]};
      if(ch()==='*'){w=take();if(w<0){fl+='-';w=-w}i++}else while(s[i]>47&&s[i]<58)w+=ch(),i++;if(ch()==='.'){i++;pr='';if(ch()==='*'){pr=take();i++}else while(s[i]>47&&s[i]<58)pr+=ch(),i++;pr=+pr}while('hlzjtL'.includes(ch()))l+=ch(),i++;const c=ch();if(c==='%'){o.push(37);continue}
      let x,sg='',raw=null;const kd=kinds[ai];const v=take();
      if('diuxXo'.includes(c)){let n=typeof v==='bigint'?v:kd==='d'?0n:BigInt(Math.trunc(v));const bits=l==='hh'?8:l==='h'?16:l.includes('l')||'zjt'.includes(l||'?')?64:32;n='di'.includes(c)?BigInt.asIntN(bits,n):BigInt.asUintN(bits,n);if(n<0n){sg='-';n=-n}else if('di'.includes(c)&&fl.includes('+'))sg='+';else if('di'.includes(c)&&fl.includes(' '))sg=' ';x=n.toString(c==='x'||c==='X'?16:c==='o'?8:10);if(pr!=null){x=x.padStart(pr,'0');if(pr===0&&n===0n)x='';fl=fl.replace('0','')}if(fl.includes('#')&&n!==0n)sg=c==='o'?'0':'0x';if(c==='X'){x=x.toUpperCase();sg=sg.toUpperCase()}}
      else if(c==='c')raw=[Number(v)&255];else if(c==='s'){if(kd!=='s'&&kd!=='p')this.trap('printf: %s necesita un texto (char *), y le has pasado un número');raw=v===0?[...u8enc.encode('(null)')]:this.cs(v,pr??1/0)}
      else if(c==='p')x=v?'0x'+Number(v).toString(16):'(nil)';
      else if('fFeEgG'.includes(c)){let n=kd==='d'?v:0;if(n<0||Object.is(n,-0)){sg='-';n=-n}else if(fl.includes('+'))sg='+';else if(fl.includes(' '))sg=' ';if(!isFinite(n)){x=isNaN(n)?'nan':'inf';fl=fl.replace('0','')}else{const ex=t=>t.replace(/e([+-])(\d)$/,'e$10$2');if(pr==null)pr=6;if(c==='f'||c==='F')x=fixed(n,pr);else if(c==='e'||c==='E')x=ex(n.toExponential(pr));else{const P=pr||1,e=n===0?0:+n.toExponential(P-1).split('e')[1];x=e<-4||e>=P?ex(n.toExponential(P-1)):fixed(n,Math.max(0,P-1-e));if(!fl.includes('#')&&x.includes('.'))x=x.replace(/\.?0+(e|$)/,'$1')}if(c==='E'||c==='G')x=x.toUpperCase()}}
      else this.trap('printf: formato desconocido %'+c);
      if(raw){const u=raw.length,pad=Array(Math.max(0,(+w||0)-u)).fill(32);const r=fl.includes('-')?[...raw,...pad]:[...pad,...raw];for(const q of r)o.push(q)}else{const len=sg.length+x.length,d=(+w||0)-len;pushS(d<=0?sg+x:fl.includes('-')?sg+x+' '.repeat(d):fl.includes('0')?sg+'0'.repeat(d)+x:' '.repeat(d)+sg+x)}}
    return o}
  // rand de glibc: la misma secuencia que verás en Linux
  srand(s){const r=[s||1];for(let i=1;i<31;i++){r[i]=Number((16807n*BigInt(r[i-1]|0))%2147483647n);if(r[i]<0)r[i]+=2147483647}for(let i=31;i<34;i++)r[i]=r[i-31];for(let i=34;i<344;i++)r[i]=(r[i-31]+r[i-3])|0;this.rs=r.slice(-31)}
  rand(){const r=this.rs,v=(r[0]+r[28])|0;r.push(v);r.shift();return v>>>1}
}
const fixed=(n,p)=>{if(n>=1e21)return BigInt(n).toString()+(p?'.'+'0'.repeat(p):'');let s=n.toFixed(Math.min(p,100));/* empates exactos: C redondea al par */if(p<15&&n<1e15){const m=n*10**p;if(m%1===.5&&(m/10**p)===n&&Number.isInteger(n*2**20)){const f=Math.floor(m);s=((f%2?f+1:f)/10**p).toFixed(p)}}return s};
const hx=a=>'0x'+a.toString(16);
const sub=(t,o)=>{if(t.k==='a'){const i=Math.floor(o/t.of.size);return `[${i}]`+sub(t.of,o-i*t.of.size)}if(t.k==='s'&&t.f.length){const f=[...t.f].reverse().find(f=>o>=f.off&&o<f.off+f.ty.size);return f?'.'+f.name+sub(f.ty,o-f.off):''}return ''};
/** Máquina: planifica hilos y procesos. opts:{stdin,closed,files,seed,mode:'rr'|'azar'|'manual',q} */
class Machine{
  constructor(prog,o={}){Object.assign(this,{prog,procs:[],fs:new Map(),in:[...u8enc.encode(o.stdin||'')],inPos:0,inClosed:o.closed!==false,outb:[],seg:[],time:0,steps:0,warns:[],races:[],mode:o.mode||'rr',q:o.q||7,quiet:!!o.quiet,trace:[],end:null,nid:1,npid:4100});this.rng=RNGc(o.seed||1);for(const n in o.files||{})this.fs.set(n,new VFile(typeof o.files[n]==='string'?u8enc.encode(o.files[n]):o.files[n]));
    const p=this.boot(o.args||['./programa']);this.cur=p.threads[0];this.left=this.q}
  boot(args,pid=this.npid++,ppid=4000){const P=new Proc(this,this.prog,pid,ppid);this.args=args;this.procs.push(P);const T={id:1,name:'main',proc:P,frames:[],sp:MEM-64,lim:MEM-0x40000,vc:{1:1},done:false};P.T=T;P.threads.push(T);const mk=()=>{const ps=args.map(s=>{const b=[...u8enc.encode(s),0],a=P.scratch(b.length);P.tmpP+=16;P.u8.set(b,a);return a});const v=P.scratch((ps.length+1)*8);ps.forEach((a,i)=>P.wp(v+i*8,a));P.wp(v+ps.length*8,0);return v};const n=this.prog.mainArgs,av=n?mk():0;T.gen=(function*(){yield*P.js.G();return yield*P.js.f.main(...[args.length,av].slice(0,n))})();return P}
  spawn(P,f,a,by){const id=P.threads.length+1,top=STK0+(id-1)*TSTK;const T={id,name:ADJ[id-1]||'H'+id,proc:P,frames:[],sp:top+TSTK-64,lim:top,vc:{...by.vc,[id]:1},done:false,fn:P.fnName(f)};by.vc[by.id]++;T.gen=P.callp(f,[a]);P.threads.push(T);return T}
  // copia un proceso repitiendo su historia hasta este fork
  fork(P){const pid=this.npid++;const n=this.procs.length;const C=this.boot(this.args,pid,P.pid);C.rep=[...P.log,'@fork'];C.log=[...P.log,0];const T=C.threads[0];const q=this.warns,st=this.steps;this.warns=[];let g=0;const sys=C.sys;C.sys=function(f){if(this.rep){const v=this.rep.shift();if(!this.rep.length){this.rep=null;return 0}return v}return sys.call(this,f)};
    while(C.rep){if(++g>5e6)throw new Trap('fork: historia demasiado larga para el simulador');const r=T.gen.next();if(r.done)throw new Trap('fork: no he podido copiar el proceso')}
    this.warns=q;this.steps=st;C.fds=P.fds.map(f=>{if(f)C.ref(f,1);return f&&{...f}});C.obuf=[...P.obuf];T.born=1;this.procs.splice(n,1);this.procs.push(C);return pid}
  emit(b,P,fd){const T=P.T;const s=this.seg.at(-1);if(s&&s.pid===P.pid&&s.t===T.id&&s.fd===fd)for(const c of b)s.b.push(c);else this.seg.push({pid:P.pid,t:T.id,tn:T.name,fd,b:[...b]});if(fd!==2)for(const c of b)this.outb.push(c)}
  warn(m,P){const ln=P.line();if(this.warns.length<40&&!this.warns.some(w=>w.m===m&&w.ln===ln))this.warns.push({m,ln})}
  race(r){this.races.push(r)}
  out(){return u8dec.decode(new Uint8Array(this.outb))}
  threads(){return this.procs.flatMap(p=>p.threads)}
  ready(T){return !T.done&&T.proc.alive&&(!T.wait||T.wait.f())}
  runnable(){return this.threads().filter(T=>this.ready(T))}
  pick(){let r=this.runnable();if(!r.length){const s=this.threads().filter(T=>!T.done&&T.proc.alive&&T.wait?.until);if(s.length){this.time=Math.min(...s.map(T=>T.wait.until));r=this.runnable()}}if(!r.length)return null;
    if(this.mode==='azar'){if(r.length>1||r[0]!==this.cur)this.cur=r.includes(this.cur)&&this.rng()<.55?this.cur:r[Math.floor(this.rng()*r.length)]}
    else if(r.includes(this.cur)&&this.left-->0);else{const all=this.threads(),i=all.indexOf(this.cur);this.cur=r.find(T=>all.indexOf(T)>i)||r[0];this.left=this.q}return this.cur}
  /** Avanza un paso. Con T se fuerza el hilo. Devuelve false al terminar */
  step(T){if(this.end)return false;T=T||this.pick();if(!T){const w=this.threads().filter(T=>!T.done&&T.proc.alive);if(w.some(T=>T.wait.why==='teclado')){this.end=null;this.waiting=true;return false}this.stuck(w);return false}
    this.waiting=false;this.cur=T;const P=T.proc;P.T=T;T.wait=null;T.pend=null;this.steps++;
    try{const r=T.gen.next();if(r.done){T.done=true;T.ret=r.value;if(T.id===1)this.exit(P,Number(r.value)&255);else this.tend(T)}else if(r.value&&r.value.f)T.wait=r.value}
    catch(e){if(e instanceof Halt)this.exit(P,e.code);else if(e&&'texit'in e){T.done=true;T.ret=e.texit;T.frames=[];if(P.threads.every(t=>t.done))this.exit(P,0);else P.mt=P.threads.filter(t=>!t.done).length>1}else{const ln=e.ln||e.at||P.line();P.flush();this.crash={m:e instanceof Trap?e.message:e instanceof RangeError?'Demasiadas llamadas anidadas: la pila se ha agotado':'Fallo interno del simulador: '+e.message,ln,T,int:!(e instanceof Trap)&&!(e instanceof RangeError)?e:null};this.end={kind:'trap',...this.crash}}}
    return !this.end}
  tend(T){const P=T.proc;const h=[...P.mx.values()].find(m=>m.o===T);if(h)this.warn(`El hilo ${T.name} termina sin liberar «${h.name}»`,P);if(P.threads.every(t=>t.done))this.exit(P,0)}
  exit(P,code){P.flush();P.alive=false;P.xcode=code;P.fds.forEach((f,i)=>f&&P.cfd(i));P.leaks=P.blocks.filter(b=>b.live);if(this.procs.every(p=>!p.alive))this.end={kind:'ok',code:this.procs[0].xcode}}
  stuck(w){const d=w.map(T=>`${this.procs.length>1?T.proc.pid+' ':''}${T.name} espera ${T.wait.why==='mutex'?`«${T.wait.m.name}», que tiene ${T.wait.m.o===T?'él mismo':T.wait.m.o?.name}`:T.wait.why==='join'?`a que termine ${T.wait.th.name}`:T.wait.why==='condición'?`una señal en «${T.wait.c.name}»`:T.wait.why==='semáforo'?`el semáforo «${T.wait.s.name}»`:T.wait.why}`);this.procs.forEach(p=>p.alive&&p.flush());this.end={kind:'dead',m:'Interbloqueo (deadlock): nadie puede avanzar. '+d.join('; ')+'.',ln:w[0]?.frames.at(-1)?.l,T:w[0]}}
  run(max=2e7){let n=0;while(n++<max&&this.step());if(n>max&&!this.end){this.procs.forEach(p=>p.alive&&p.flush());this.end={kind:'limit',m:'He parado el programa: demasiados pasos. ¿Hay un bucle infinito?',ln:this.cur.frames.at(-1)?.l}}return this}
}
function RNGc(a){a=a>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/** Compila y ejecuta de una vez */
function runC(src,o={}){let prog;try{prog=compile(src)}catch(e){if(!(e instanceof CError))throw e;return{ok:false,err:e,out:'',warns:[]}}const m=new Machine(prog,{quiet:true,...o}).run(o.max||4e6);return{ok:m.end?.kind==='ok',out:m.out(),end:m.end,code:m.end?.code,warns:[...prog.warns,...m.warns],races:m.races,m,leaks:m.procs[0].leaks||[]}}
