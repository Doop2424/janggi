// Fairy-Stockfish(GPLv3)를 스레드 하나로 빌드한 eng.wasm을 돌리는 Worker
let X,mem,inp=new Uint8Array(0),ip=0,line="";
const enc=new TextEncoder,dec=new TextDecoder,DV=()=>new DataView(mem.buffer);
const wasi={
fd_write(fd,iov,n,out){const d=DV();let t=0;for(let i=0;i<n;i++){const p=d.getUint32(iov+i*8,true),l=d.getUint32(iov+i*8+4,true);line+=dec.decode(new Uint8Array(mem.buffer,p,l));t+=l}
d.setUint32(out,t,true);let k;while((k=line.indexOf("\n"))>=0){postMessage({line:line.slice(0,k)});line=line.slice(k+1)}return 0},
fd_read(fd,iov,n,out){const d=DV();let t=0;for(let i=0;i<n;i++){const p=d.getUint32(iov+i*8,true),l=Math.min(d.getUint32(iov+i*8+4,true),inp.length-ip);new Uint8Array(mem.buffer,p,l).set(inp.subarray(ip,ip+l));ip+=l;t+=l}d.setUint32(out,t,true);return 0},
clock_time_get(id,pr,out){DV().setBigUint64(out,BigInt(Math.round((id?performance.now():Date.now())*1e6)),true);return 0},
clock_res_get(id,out){DV().setBigUint64(out,1000000n,true);return 0},
random_get(p,l){crypto.getRandomValues(new Uint8Array(mem.buffer,p,l));return 0},
environ_sizes_get(a,b){const d=DV();d.setUint32(a,0,true);d.setUint32(b,0,true);return 0},environ_get(){return 0},
args_sizes_get(a,b){const d=DV();d.setUint32(a,0,true);d.setUint32(b,0,true);return 0},args_get(){return 0},
fd_fdstat_get(fd,p){new Uint8Array(mem.buffer,p,24).fill(0);DV().setUint8(p,2);return 0},
fd_prestat_get(){return 8},sched_yield(){return 0},proc_exit(c){throw Error("engine exit "+c)}};
const imp=new Proxy(wasi,{get:(t,k)=>t[k]||(()=>52)});
onmessage=async e=>{const m=e.data;try{
if(m.wasm){const md=await WebAssembly.compile(m.wasm),im={};for(const i of WebAssembly.Module.imports(md))(im[i.module]||={})[i.name]=imp[i.name];
X=(await WebAssembly.instantiate(md,im)).exports;mem=X.memory;X._initialize&&X._initialize();
const n=new Uint8Array(m.net),p=X.alloc(n.length);new Uint8Array(mem.buffer,p,n.length).set(n);X.setup(p,n.length);postMessage({ready:1})}
if(m.cmd){inp=enc.encode(m.cmd);ip=0;X.run();postMessage({done:m.id})}
}catch(x){postMessage({error:String(x&&x.stack||x)})}};
