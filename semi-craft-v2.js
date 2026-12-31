/* 2027 올해의 한마디 — material artwork and collectible, original canvas design */
(()=>{'use strict';
const palettes={
 '자개':{base:['#202650','#4c5092','#6e85b2'],ink:'#fffbef',line:'#b8c9d5',petal:['#f1cfec','#9fd7dc','#f2dcaa','#c3b8f3'],leaf:['#b2cbda','#9ea5e0'],stem:'#b5b0d7'},
 '자수':{base:['#faf2dc','#eee1ce','#eadbc7'],ink:'#3f3543',line:'#ad8f82',petal:['#c95d75','#efad9f','#f2c974','#9e7fbe'],leaf:['#43867e','#7a9b78'],stem:'#846a58'},
 '칠보':{base:['#dceae6','#afcfc7','#76adab'],ink:'#183d44',line:'#9a7842',petal:['#a94a58','#eaa486','#f0d38d','#717cac'],leaf:['#297b79','#589a9e'],stem:'#a17a40'}
};
const mats=Object.keys(palettes),mat=m=>mats.includes(m)?m:'자개';
// 실제 공예 그림(그림/4_한마디_<재료>.jpg)이 있으면 임시 캔버스 그림보다 먼저 쓴다. 없으면 아래 캔버스 그림 그대로.
const real={},realInk='#fff9ea';
for(const m of mats){const im=new Image();im.onload=()=>{real[m]=im;const el=document.querySelector('[data-craft="'+m+'"]');if(el)showResult(el,m);document.querySelectorAll('.재료들 button[data-m="'+m+'"] canvas').forEach(c=>{c.width=270;c.height=480;c.style.aspectRatio='9/16';draw(c,m)})};im.src='그림/4_한마디_'+m+'.jpg'}
function cover(x,im,W,H){const k=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;x.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
const random=()=>{let s=8313;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)};
const latin=q=>/호라티우스|베르길리우스|세네카/.test(q[1]||'')&&!!q[2];
function words(q){return latin(q)?[q[2],q[1],q[0]]:[q[0],q[1],q[2]||'']}
function wrap(x,t,w){return SEMI2027.wrap(x,t,w)}
function petal(x,m,p,cx,cy,a,s,k){
 x.save();x.translate(cx,cy);x.rotate(a);x.scale(s,s);
 const fill=p.petal[k%p.petal.length],g=x.createLinearGradient(-18,-8,25,-50);
 if(m==='자개'){g.addColorStop(0,'#f5f1d8');g.addColorStop(.32,fill);g.addColorStop(.65,p.petal[(k+1)%4]);g.addColorStop(1,'#fff9e9')}
 else if(m==='칠보'){g.addColorStop(0,'#fff1bc');g.addColorStop(.22,fill);g.addColorStop(.65,fill);g.addColorStop(1,p.petal[(k+2)%4])}
 else{g.addColorStop(0,fill);g.addColorStop(1,fill)}
 x.beginPath();x.moveTo(0,4);x.bezierCurveTo(-35,-13,-24,-55,1,-54);x.bezierCurveTo(28,-54,35,-12,0,4);x.closePath();x.fillStyle=g;x.fill();
 if(m==='자개'){
   x.save();x.clip();x.lineWidth=.9;x.strokeStyle='#ebfbf3ba';
   for(let j=0;j<5;j++){x.beginPath();x.moveTo(-30+j*14,-65);x.lineTo(-10+j*10,-30);x.lineTo(-31+j*15,6);x.stroke()}x.restore();x.strokeStyle='#d8e7e577';x.lineWidth=.8;x.stroke();
 }else if(m==='자수'){
   x.save();x.clip();x.lineCap='round';for(let j=-27;j<=27;j+=3){x.strokeStyle=j%9===0?'#fff2cf9c':'#6a354551';x.lineWidth=1.15;x.beginPath();x.moveTo(j,-51);x.quadraticCurveTo(j*.55,-20,j*.18,3);x.stroke()}x.restore();
   x.setLineDash([3,2]);x.strokeStyle='#7d53586d';x.lineWidth=1.3;x.stroke();
 }else{x.strokeStyle='#b58f45';x.lineWidth=3;x.stroke();x.strokeStyle='#fff0afaa';x.lineWidth=.9;x.stroke();x.beginPath();x.ellipse(-7,-33,6,13,.4,0,Math.PI*2);x.fillStyle='#fff8e648';x.fill()}
 x.restore()
}
function leaf(x,m,p,cx,cy,a,s,k){x.save();x.translate(cx,cy);x.rotate(a);x.scale(s,s);
 x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-35,-22,0,-60);x.quadraticCurveTo(35,-22,0,0);x.closePath();const g=x.createLinearGradient(-20,0,20,-60);g.addColorStop(0,p.leaf[k%2]);g.addColorStop(1,m==='자개'?'#f0e5f1':p.leaf[(k+1)%2]);x.fillStyle=g;x.fill();x.strokeStyle=m==='칠보'?'#bf9b53':p.line;x.lineWidth=m==='칠보'?2.5:1;x.stroke();
 x.beginPath();x.moveTo(0,0);x.lineTo(0,-52);x.stroke();if(m==='자수'){for(let z=6;z<48;z+=4){x.beginPath();x.moveTo(0,-z);x.lineTo(-12,-z-6);x.moveTo(0,-z);x.lineTo(12,-z-6);x.strokeStyle='#ecdfb499';x.stroke()}}x.restore()
}
function blossom(x,m,p,cx,cy,s,k,progress){const n=Math.max(0,Math.min(5,Math.ceil(progress*5)));for(let i=0;i<n;i++)petal(x,m,p,cx,cy,i*Math.PI*2/5+k*.19,s,k+i);if(n){x.fillStyle=m==='자수'?'#d8af58':'#e4c372';x.beginPath();x.arc(cx,cy,6*s,0,Math.PI*2);x.fill();x.fillStyle=m==='칠보'?'#faf2cc':'#fff1b1';for(let j=0;j<4;j++){x.beginPath();x.arc(cx+Math.cos(j*1.57)*3*s,cy+Math.sin(j*1.57)*3*s,1.2*s,0,6.29);x.fill()}}}
function draw(c,m,progress=1){
 m=mat(m);const p=palettes[m],x=c.getContext('2d'),W=c.width,H=c.height;const rand=random();
 if(real[m]&&progress>=1){x.clearRect(0,0,W,H);cover(x,real[m],W,H);return}
 x.clearRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,H);p.base.forEach((v,i)=>g.addColorStop(i*.5,v));x.fillStyle=g;x.fillRect(0,0,W,H);
 // Cloth warp/weft or subtle polished mineral grain. No distracting central ornament.
 if(m==='자수'){for(let i=0;i<W;i+=4){x.fillStyle=i%8===0?'#fff9ef50':'#8a72571b';x.fillRect(i,0,1,H)}for(let j=0;j<H;j+=4){x.fillStyle=j%8===0?'#fffdf446':'#90775a1c';x.fillRect(0,j,W,1)}}
 else{for(let i=0;i<1800;i++){const a=rand()*W,b=rand()*H;x.fillStyle=m==='자개'?'#d4d7fc18':'#fffad91c';x.fillRect(a,b,1+rand()*3,1+rand()*3)}}
 // A reserved quiet field lets the quotation remain the work's centre.
 const scale=W/600; x.save();x.scale(scale,scale);const h=H/scale;
 if(m==='자개'){const moon=x.createRadialGradient(488,92,8,495,102,67);moon.addColorStop(0,'#fffce7');moon.addColorStop(.75,'#d8c9eb');moon.addColorStop(1,'#b6c7de');x.fillStyle=moon;x.beginPath();x.arc(495,102,48,0,6.29);x.fill()}
 if(m==='칠보'){
   const grd=x.createRadialGradient(480,88,0,480,88,53);grd.addColorStop(0,'#fff5bf');grd.addColorStop(.75,'#eaa36f');grd.addColorStop(1,'#cd775c');x.fillStyle=grd;x.beginPath();x.arc(480,88,36,0,6.29);x.fill();x.strokeStyle='#bf9b57';x.lineWidth=3;x.stroke();
 }
 const curves=[[[0,h*.84],[160,h*.68],[300,h*.98],[600,h*.83]],[[0,h*.92],[210,h*.79],[390,h*.98],[600,h*.9]]];
 for(let i=0;i<curves.length;i++){const a=curves[i];x.beginPath();x.moveTo(...a[0]);x.bezierCurveTo(...a[1],...a[2],...a[3]);x.lineTo(600,h);x.lineTo(0,h);x.closePath();const v=x.createLinearGradient(0,h*.7,600,h);v.addColorStop(0,p.leaf[(i+1)%2]);v.addColorStop(1,p.base[i+1]);x.globalAlpha=.28+i*.12;x.fillStyle=v;x.fill();x.globalAlpha=1;x.strokeStyle=m==='칠보'?'#b89a61':p.line;x.lineWidth=m==='칠보'?1.4:1;x.stroke()}
 const branches=[
  {base:[-14, h*.97],ctl:[75,h*.68,100,h*.77,153,h*.64],nodes:[[36,h*.86,.8],[60,h*.79,.7],[106,h*.77,.8],[142,h*.69,.84],[95,h*.68,.52]],leaves:[[49,h*.87,-.9,.6],[87,h*.81,1.1,.56],[109,h*.74,-.65,.48]]},
  {base:[610,h*.99],ctl:[568,h*.76,515,h*.84,469,h*.73],nodes:[[565,h*.91,.88],[544,h*.85,.7],[511,h*.81,.83],[469,h*.74,.72],[548,h*.75,.5]],leaves:[[561,h*.94,-1.3,.6],[528,h*.84,.9,.64],[491,h*.77,-.5,.49]]},
  {base:[-10,30],ctl:[34,72,52,89,98,132],nodes:[[34,73,.55],[59,99,.5],[95,132,.51]],leaves:[[56,100,-1.0,.45]]}
 ];
 const stemProgress=Math.min(1,progress*2.4);x.strokeStyle=p.stem;x.lineWidth=m==='chilbo'?3:4;
 if(m==='자수'){x.setLineDash([3,2]);x.lineWidth=3}
 for(const b of branches){x.save();x.globalAlpha=stemProgress;x.beginPath();x.moveTo(...b.base);x.bezierCurveTo(...b.ctl);x.stroke();for(const [cx,cy,s] of b.nodes){x.beginPath();x.moveTo(b.base[0]*.28+cx*.72,b.base[1]*.28+cy*.72);x.lineTo(cx,cy);x.stroke()}x.restore()}
 x.setLineDash([]);
 const pieces=branches.flatMap(b=>b.leaves.map(a=>['leaf',...a]).concat(b.nodes.map(a=>['flower',...a])));
 for(let i=0;i<pieces.length;i++){const z=pieces[i],q=Math.max(0,Math.min(1,(progress-.13-i*.022)*3.8));if(!q)continue;if(z[0]==='leaf'){x.save();x.globalAlpha=q;leaf(x,m,p,z[1],z[2],z[3],z[4],i);x.restore()}else blossom(x,m,p,z[1],z[2],z[3],i,q)}
 x.restore();
 // 조립이 끝나갈 때 실제 공예 그림으로 스며든다
 if(real[m]&&progress>.7){x.save();x.globalAlpha=(progress-.7)/.3;cover(x,real[m],W,H);x.restore()}
}
function render(c,m,q,name='',progress=1){
 draw(c,m,progress);if(!q)return c;
 const p=palettes[mat(m)],x=c.getContext('2d'),W=c.width,H=c.height,ratio=W/1080;
 const t=words(q),isLatin=latin(q),onReal=!!real[mat(m)]&&progress>.85;x.textAlign='center';x.textBaseline='top';x.fillStyle=onReal?realInk:p.ink;
 x.shadowColor=onReal?'#0b0d22':(m==='자개'?'#20203c':'#fff6');x.shadowBlur=(onReal?14:6)*ratio;
 const ff=isLatin?'Georgia, serif':'"Malgun Gothic","Apple SD Gothic Neo",sans-serif';
 let s=64*ratio,lines,small,source,total;
 for(;s>=30*ratio;s-=2*ratio){x.font=(isLatin?'500 ':'600 ')+s+'px '+ff;lines=wrap(x,t[0],W*.83);
   x.font='400 '+Math.max(25*ratio,s*.53)+'px "Malgun Gothic",sans-serif';small=t[2]?wrap(x,t[2],W*.81):[];x.font='400 '+30*ratio+'px "Malgun Gothic",sans-serif';source=wrap(x,t[1]||'',W*.81);
   total=lines.length*s*1.47+(small.length?26*ratio+small.length*Math.max(36*ratio,s*.68):0)+34*ratio+source.length*41*ratio;if(total<H*.42)break;
 }
 let y=Math.max(H*.23,H*.43-total/2);x.font=(isLatin?'500 ':'600 ')+s+'px '+ff;for(const l of lines){x.fillText(l,W/2,y);y+=s*1.47}
 if(small.length){y+=26*ratio;x.font='400 '+Math.max(25*ratio,s*.53)+'px "Malgun Gothic",sans-serif';for(const l of small){x.fillText(l,W/2,y);y+=Math.max(36*ratio,s*.68)}}
 y+=34*ratio;x.font='400 '+30*ratio+'px "Malgun Gothic",sans-serif';for(const l of source){x.fillText(l,W/2,y);y+=41*ratio}
 if(name){x.font='500 '+30*ratio+'px "Malgun Gothic",sans-serif';x.fillText(name.slice(0,12)+'에게',W/2,H*.18)}
 x.font='400 '+26*ratio+'px "Malgun Gothic",sans-serif';x.fillText('2027 올해의 한마디',W/2,H*.94);return c;
}
function background(m){const c=document.createElement('canvas');c.width=720;c.height=1560;draw(c,m);return c.toDataURL('image/jpeg',.91)}
function preview(m){const c=document.createElement('canvas');c.width=270;c.height=real[mat(m)]?480:360;if(real[mat(m)])c.style.aspectRatio='9/16';draw(c,m);return c}
function showResult(el,m){m=mat(m);el.dataset.craft=m;el.style.setProperty('--craft-bg','url("'+(real[m]?real[m].src:background(m))+'")');el.style.setProperty('--craft-ink',real[m]?realInk:palettes[m].ink);el.style.setProperty('--craft-shadow',real[m]?'0 2px 12px #0b0d22':'none')}
function animation(canvas,m,q,p){render(canvas,m,p>.48?q:null,'',Math.min(1,p))}
function collectible(m,q,name='',wall=false){const c=document.createElement('canvas');c.width=1080;c.height=wall?2340:1350;return render(c,m,q,name)}
async function save(m,q,name='',wall=false){if(document.fonts?.ready)await document.fonts.ready;const c=collectible(m,q,name,wall);const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('저장 실패');
 const filename='2027_올해의한마디_'+mat(m)+(wall?'_배경화면':'_소장카드')+'.png';
 const file=new File([blob],filename,{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();
 // 카카오톡·인스타그램 같은 앱 속 화면은 내려받기가 막혀 있다. 그림을 띄워 길게 눌러 저장하게 한다.
 let box=document.getElementById('저장창');if(box)box.remove();
 box=document.createElement('div');box.id='저장창';box.style.cssText='position:fixed;inset:0;z-index:20;background:rgba(8,8,30,.96);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;text-align:center';
 const im=new Image();im.src=url;im.alt='2027 올해의 한마디';im.style.cssText='max-width:78%;max-height:64dvh;border-radius:6px;box-shadow:0 12px 36px #0008;-webkit-touch-callout:default;user-select:auto';
 const msg=document.createElement('p');msg.style.cssText='margin:0;font-size:15px;line-height:1.6';msg.textContent='저장이 안 되면 그림을 길게 눌러 "이미지 저장"을 고르세요.';
 const again=document.createElement('a');again.href=url;again.download=filename;again.textContent='다시 내려받기';again.style.cssText='color:#fff;font-size:14px;text-decoration:underline';
 const close=document.createElement('button');close.textContent='닫기';close.style.cssText='font:inherit;padding:10px 28px;border-radius:999px;border:1.5px solid #fff;background:transparent;color:#fff';close.onclick=()=>{box.remove();URL.revokeObjectURL(url)};
 box.append(im,msg,again,close);document.body.append(box)
}
window.SemiCraft={draw,words,latin,preview,showResult,animation,collectible,save,mat};
})();