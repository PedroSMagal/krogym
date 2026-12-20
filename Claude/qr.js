// QR Code gerado localmente, sem biblioteca externa.
// Implementação própria: modo byte (UTF-8), correção de erro nível M,
// versões 1–20, escolha automática da menor versão e da melhor máscara.
// Expõe window.qrMatrix(texto) -> matriz de booleanos (true = módulo escuro).
(function(){
'use strict';
// Tabelas do padrão QR (nível M)
const ECC_PER_BLOCK=[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26];
const NUM_BLOCKS=[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16];
const ALIGN=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],
 [6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],
 [6,30,56,82],[6,30,58,86],[6,34,62,90]];
const REMAINDER=[0,7,7,7,7,7,0,0,0,0,0,0,0,3,3,3,3,3,3,3];

// GF(256) com polinômio primitivo 0x11D
const EXP=new Uint8Array(512),LOG=new Uint8Array(256);
for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11D;}
for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
const gmul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;

function rsDivisor(deg){
  const r=new Array(deg).fill(0);r[deg-1]=1;
  let root=1;
  for(let i=0;i<deg;i++){
    for(let j=0;j<r.length;j++){
      r[j]=gmul(r[j],root);
      if(j+1<r.length)r[j]^=r[j+1];
    }
    root=gmul(root,2);
  }
  return r;
}
function rsRemainder(data,div){
  const r=new Array(div.length).fill(0);
  for(const b of data){
    const f=b^r.shift();r.push(0);
    div.forEach((c,i)=>{r[i]^=gmul(c,f);});
  }
  return r;
}
function totalCodewords(v){
  let r=(16*v+128)*v+64;
  if(v>=2){
    const na=Math.floor(v/7)+2;
    r-=(25*na-10)*na-55;
    if(v>=7)r-=36;
  }
  return Math.floor(r/8);
}
function dataCapacity(v){return totalCodewords(v)-ECC_PER_BLOCK[v-1]*NUM_BLOCKS[v-1];}

function encodeData(bytes,v){
  const cap=dataCapacity(v)*8,bits=[];
  const push=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1);};
  push(0b0100,4);                       // modo byte
  push(bytes.length,v<=9?8:16);         // contador
  bytes.forEach(b=>push(b,8));
  push(0,Math.min(4,cap-bits.length));  // terminador
  while(bits.length%8)bits.push(0);
  for(let pad=0xEC;bits.length<cap;pad^=0xEC^0x11)push(pad,8);
  const out=[];
  for(let i=0;i<bits.length;i+=8)out.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
  return out;
}
function addEccInterleave(data,v){
  const nb=NUM_BLOCKS[v-1],ecc=ECC_PER_BLOCK[v-1],total=totalCodewords(v);
  const shortLen=Math.floor(total/nb),longCount=total%nb;
  const div=rsDivisor(ecc),blocks=[];let k=0;
  for(let i=0;i<nb;i++){
    const datLen=shortLen-ecc+(i>=nb-longCount?1:0);
    const block=data.slice(k,k+datLen);k+=datLen;
    blocks.push({data:block,ecc:rsRemainder(block,div)});
  }
  const out=[];
  const maxDat=Math.max(...blocks.map(b=>b.data.length));
  for(let i=0;i<maxDat;i++)for(const b of blocks)if(i<b.data.length)out.push(b.data[i]);
  for(let i=0;i<ecc;i++)for(const b of blocks)out.push(b.ecc[i]);
  return out;
}

function baseMatrix(v){
  const n=v*4+17;
  const m=Array.from({length:n},()=>new Array(n).fill(false));
  const fn=Array.from({length:n},()=>new Array(n).fill(false));
  const set=(x,y,dark)=>{if(x>=0&&x<n&&y>=0&&y<n){m[y][x]=!!dark;fn[y][x]=true;}};
  // padrões de temporização
  for(let i=0;i<n;i++){set(i,6,i%2===0);set(6,i,i%2===0);}
  // localizadores + separadores
  const finder=(cx,cy)=>{
    for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
      const d=Math.max(Math.abs(dx),Math.abs(dy));
      set(cx+dx,cy+dy,d!==2&&d!==4);
    }
  };
  finder(3,3);finder(n-4,3);finder(3,n-4);
  // alinhamento
  const pos=ALIGN[v-1];
  for(const y of pos)for(const x of pos){
    if((x===pos[0]&&y===pos[0])||(x===pos[0]&&y===pos[pos.length-1])||(x===pos[pos.length-1]&&y===pos[0]))continue;
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
      set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  }
  // reserva de formato (preenchida depois) + módulo escuro
  for(let i=0;i<6;i++){set(8,i,false);set(i,8,false);}
  set(8,7,false);set(8,8,false);set(7,8,false);
  for(let i=0;i<8;i++)set(n-1-i,8,false);
  for(let i=0;i<7;i++)set(8,n-1-i,false);
  set(8,n-8,true);
  // informação de versão
  if(v>=7){
    let rem=v;
    for(let i=0;i<12;i++)rem=(rem<<1)^(((rem>>>11)&1)*0x1F25);
    const bits=(v<<12)|rem;
    for(let i=0;i<18;i++){
      const dark=((bits>>>i)&1)===1;
      set(n-11+i%3,Math.floor(i/3),dark);
      set(Math.floor(i/3),n-11+i%3,dark);
    }
  }
  return{m,fn,n};
}
function drawFormat(m,n,mask){
  const data=(0b00<<3)|mask; // nível M = 00
  let rem=data;
  for(let i=0;i<10;i++)rem=(rem<<1)^(((rem>>>9)&1)*0x537);
  const bits=((data<<10)|rem)^0x5412;
  const get=i=>((bits>>>i)&1)===1;
  for(let i=0;i<=5;i++)m[i][8]=get(i);
  m[7][8]=get(6);m[8][8]=get(7);m[8][7]=get(8);
  for(let i=9;i<15;i++)m[8][14-i]=get(i);
  for(let i=0;i<8;i++)m[8][n-1-i]=get(i);
  for(let i=8;i<15;i++)m[n-15+i][8]=get(i);
  m[n-8][8]=true;
}
const MASKS=[
  (x,y)=>(x+y)%2===0,
  (x,y)=>y%2===0,
  (x,y)=>x%3===0,
  (x,y)=>(x+y)%3===0,
  (x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,
  (x,y)=>{const p=x*y;return p%2+p%3===0;},
  (x,y)=>{const p=x*y;return (p%2+p%3)%2===0;},
  (x,y)=>((x+y)%2+(x*y)%3)%2===0
];
function penalty(m,n){
  let score=0;
  const runs=line=>{
    let s=0,run=1;
    for(let i=1;i<=n;i++){
      if(i<n&&line[i]===line[i-1])run++;
      else{if(run>=5)s+=run-2;run=1;}
    }
    return s;
  };
  for(let y=0;y<n;y++){score+=runs(m[y]);score+=runs(m.map(r=>r[y]));}
  for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++)
    if(m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])score+=3;
  const pat=[true,false,true,true,true,false,true,false,false,false,false];
  const patR=[...pat].reverse();
  const hasPat=line=>{
    let s=0;
    for(let i=0;i+11<=n;i++){
      const w=line.slice(i,i+11);
      if(pat.every((b,j)=>w[j]===b)||patR.every((b,j)=>w[j]===b))s+=40;
    }
    return s;
  };
  for(let y=0;y<n;y++){score+=hasPat(m[y]);score+=hasPat(m.map(r=>r[y]));}
  const dark=m.flat().filter(Boolean).length,total=n*n;
  const k=Math.ceil(Math.abs(dark*20-total*10)/total)-1;
  score+=Math.max(0,k)*10;
  return score;
}

function qrMatrix(text){
  const bytes=[...new TextEncoder().encode(text)];
  let v=0;
  for(let cand=1;cand<=20;cand++){
    const need=4+(cand<=9?8:16)+bytes.length*8;
    if(need<=dataCapacity(cand)*8){v=cand;break;}
  }
  if(!v)throw new Error('texto longo demais para QR nível M (versão 20)');
  const codewords=addEccInterleave(encodeData(bytes,v),v);
  const bits=[];
  codewords.forEach(b=>{for(let i=7;i>=0;i--)bits.push((b>>>i)&1);});
  for(let i=0;i<REMAINDER[v-1];i++)bits.push(0);

  let best=null,bestScore=Infinity;
  for(let mask=0;mask<8;mask++){
    const{m,fn,n}=baseMatrix(v);
    let i=0;
    for(let right=n-1;right>=1;right-=2){
      if(right===6)right=5;
      for(let vert=0;vert<n;vert++){
        for(let j=0;j<2;j++){
          const x=right-j;
          const upward=((right+1)&2)===0;
          const y=upward?n-1-vert:vert;
          if(!fn[y][x]){
            let dark=i<bits.length&&bits[i]===1;i++;
            if(MASKS[mask](x,y))dark=!dark;
            m[y][x]=dark;
          }
        }
      }
    }
    drawFormat(m,n,mask);
    const s=penalty(m,n);
    if(s<bestScore){bestScore=s;best=m;}
  }
  return best;
}
if(typeof window!=='undefined')window.qrMatrix=qrMatrix;
if(typeof module!=='undefined')module.exports={qrMatrix,totalCodewords,dataCapacity};
})();
