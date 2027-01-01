/* SEMI — actual craft text and mobile-safe collectible saving */
(()=>{
'use strict';
const mats=['자개','자수','칠보'];
const old=window.SemiCraft;
const art={},ready={};
const material=m=>mats.includes(m)?m:'자개';
function ensure(m){m=material(m);if(!ready[m])ready[m]=new Promise((resolve,reject)=>{
 const i=new Image();i.onload=()=>{art[m]=i;resolve(i)};i.onerror=()=>reject(new Error('소재 이미지를 불러오지 못했습니다'));i.src=m==='자개'?'그림/자개_꿈길.png?v=nacreJade2027':m==='자수'?'그림/자수_꿈길.png?v=embroidery2027':'그림/칠보_최종유선.png?v=enamelFinal2027';
 });return ready[m]}
for(const m of mats)ensure(m).catch(()=>{});
function surface(x,im,w,h){
 const iw=im.naturalWidth,ih=im.naturalHeight;
 const top=Math.round(ih*.205),bottom=Math.round(ih*.24),k=w/iw;
 const th=Math.round(top*k),bh=Math.round(bottom*k),mh=h-th-bh;
 if(mh<100){x.drawImage(im,0,0,w,h);return}
 x.drawImage(im,0,0,iw,top,0,0,w,th);
 x.drawImage(im,0,top,iw,ih-top-bottom,0,th,w,mh);
 x.drawImage(im,0,ih-bottom,iw,bottom,0,h-bh,w,bh);
}
function lightField(ctx,w,h){
 const x=Math.round(w*.33),y=Math.round(h*.33),cw=Math.round(w*.34),ch=Math.round(h*.24);
 try{const d=ctx.getImageData(x,y,cw,ch).data;let sum=0,n=0;for(let i=0;i<d.length;i+=64){sum+=(d[i]*.2126+d[i+1]*.7152+d[i+2]*.0722);n++}return sum/n>139}catch(e){return false}
}
const fonts={ko:'"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif',latin:'Georgia,"Times New Roman",serif'};
function layout(ctx,q,w,h){
 const vals=old.words(q),latin=old.latin(q),ratio=w/1080;let s=70*ratio,ls,subs,src,total;
 for(;s>=31*ratio;s-=2*ratio){
  ctx.font=(latin?'600 ':'700 ')+s+'px '+(latin?fonts.latin:fonts.ko);
  ls=SEMI2027.wrap(ctx,vals[0],w*.76);
  ctx.font='400 '+Math.max(26*ratio,s*.49)+'px '+fonts.ko;
  subs=vals[2]?SEMI2027.wrap(ctx,vals[2],w*.76):[];
  ctx.font='400 '+29*ratio+'px '+fonts.ko;src=SEMI2027.wrap(ctx,vals[1]||'',w*.76);
  total=ls.length*s*1.37+(subs.length?27*ratio+subs.length*36*ratio:0)+30*ratio+src.length*38*ratio;
  if(total<h*.36)break;
 }
 return {vals,latin,s,ls,subs,src,total,ratio,mainFont:(latin?'600 ':'700 ')+s+'px '+(latin?fonts.latin:fonts.ko)}
}
function glyphTexture(ctx,m,w,h,lay,y,bright,progress){
 const {ls,s,mainFont,ratio}=lay,mainH=ls.length*s*1.37;
 const layer=document.createElement('canvas');layer.width=w;layer.height=Math.max(1,Math.ceil(mainH+24*ratio));const x=layer.getContext('2d'),lh=layer.height;
 const fill=x.createLinearGradient(0,0,w,lh);
 const colors=m==='자개'?(bright?['#20474b','#3d7477','#244d59','#39717b','#204c50']:['#fff4d0','#d9e6f1','#eec8ef','#a9f5ed','#fff7e4']):m==='자수'?(bright?['#6b3c35','#795143','#885344','#68433a','#664437']:['#f6e8ca','#f4d4ba','#e2bfc6','#fff3d7']):(bright?['#2f5264','#345f72','#51466a','#1d4f65']:['#fff1cb','#e8cb7d','#d6efe5','#f8df9d','#fff2c2']);
 colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v));x.fillStyle=fill;x.fillRect(0,0,w,lh);
 if(m==='자개'){
   let seed=19;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
   const step=22*ratio;for(let yy=-step;yy<lh+step;yy+=step){for(let xx=-step;xx<w+step;xx+=step){const off=(Math.round(yy/step)%2)*step*.43;const px=xx+off;const k=rnd();x.beginPath();x.moveTo(px,yy);x.lineTo(px+step*(.7+k*.3),yy-step*.2);x.lineTo(px+step*1.15,yy+step*.88);x.lineTo(px+step*.2,yy+step*1.09);x.closePath();x.fillStyle=bright?(['rgba(198,245,229,','rgba(220,238,251,','rgba(243,213,198,'][Math.floor(k*3)]+(k*.24)+')'):('rgba(255,255,255,'+(k*.32)+')');x.fill();x.strokeStyle=bright?'#e2faf346':'#6b7cad52';x.lineWidth=.8*ratio;x.stroke()}}
 }else if(m==='자수'){
   for(let i=-lh;i<w+lh;i+=2.8*ratio){x.beginPath();x.moveTo(i,0);x.lineTo(i+lh*.36,lh);x.strokeStyle=i%(8.4*ratio)<3*ratio?(bright?'#ffe2ca80':'#fff7e8b0'):(bright?'#492c2555':'#7c4c5646');x.lineWidth=.8*ratio;x.stroke()}
 }else{
   const spec=x.createLinearGradient(0,0,0,lh);spec.addColorStop(0,'#fff7dca0');spec.addColorStop(.33,'#fff7e82d');spec.addColorStop(.58,'#19334728');spec.addColorStop(.8,'#fff5d245');spec.addColorStop(1,'#17232955');x.fillStyle=spec;x.fillRect(0,0,w,lh);
 }
 const mask=document.createElement('canvas');mask.width=w;mask.height=lh;const g=mask.getContext('2d');g.font=mainFont;g.textAlign='center';g.textBaseline='top';g.fillStyle='#fff';let sy=7*ratio;
 for(const line of ls){g.fillText(line,w/2,sy);sy+=s*1.37}
 x.globalCompositeOperation='destination-in';x.drawImage(mask,0,0);x.globalCompositeOperation='source-over';
 ctx.save();ctx.font=mainFont;ctx.textAlign='center';ctx.textBaseline='top';ctx.shadowColor=bright?'#38263e36':'#0009';ctx.shadowBlur=3*ratio;ctx.shadowOffsetY=2*ratio;
 if(m==='칠보'){ctx.lineJoin='round';ctx.strokeStyle=bright?'#8e592e':'#e4c16e';ctx.lineWidth=3.4*ratio;let oy=y+7*ratio;for(const line of ls){ctx.strokeText(line,w/2,oy);oy+=s*1.37}}
 else if(m==='자개'&&bright){ctx.strokeStyle='#173e4080';ctx.lineWidth=1.2*ratio;let oy=y+7*ratio;for(const line of ls){ctx.strokeText(line,w/2,oy);oy+=s*1.37}}else if(m==='자수'){ctx.strokeStyle=bright?'#663c2d88':'#cfaa8066';ctx.lineWidth=1.8*ratio;let oy=y+7*ratio;for(const line of ls){ctx.strokeText(line,w/2,oy);oy+=s*1.37}}
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 const reveal=Math.max(0,Math.min(1,progress));if(reveal<1){ctx.save();ctx.beginPath();ctx.rect(0,y,w*reveal,lh);ctx.clip();ctx.drawImage(layer,0,y);ctx.restore()}else ctx.drawImage(layer,0,y);
 ctx.restore();return y+mainH+12*ratio;
}

/* Approved vitreous cloisonne: preserve the original artwork and the approved, readable ivory typography. */
function enamelRender(c,q,name='',progress=1){
 const x=c.getContext('2d'),w=c.width,h=c.height,r=w/1080,im=art['칠보'];
 if(im){
  const k=Math.max(w/im.naturalWidth,h/im.naturalHeight);
  const dw=im.naturalWidth*k,dh=im.naturalHeight*k;
  x.drawImage(im,(w-dw)/2,0,dw,dh);
 }else{x.fillStyle='#073747';x.fillRect(0,0,w,h)}
 if(!q)return c;
 const vals=old.words(q),latin=old.latin(q),ko='"Malgun Gothic","Apple SD Gothic Neo",sans-serif';
 const font=latin?fonts.latin:ko,weight=latin?'600 ':'700 ';
 let size=72.36*r,lines=[],sub=[],src=[],lineH=0,subSize=0,srcSize=0,total=0;
 const exact=vals[0].trim()==='마음이 모든 것에 앞선다. 마음이 주인이고, 모든 것은 마음에서 만들어진다.';
 for(;size>=27*r;size-=2*r){
  x.font=weight+size+'px '+font;
  if('letterSpacing' in x)x.letterSpacing=(-.045*size)+'px';
  lines=exact?['마음이 모든 것에 앞선다.','마음이 주인이고,','모든 것은 마음에서','만들어진다.']:SEMI2027.wrap(x,vals[0],w*.84);
  const widest=Math.max(...lines.map(l=>x.measureText(l).width));
  lineH=size*1.43;subSize=Math.max(22*r,size*.47);srcSize=34*r;
  if('letterSpacing' in x)x.letterSpacing='0px';
  x.font='400 '+subSize+'px '+ko;sub=vals[2]?SEMI2027.wrap(x,vals[2],w*.84):[];
  x.font='400 '+srcSize+'px '+ko;src=SEMI2027.wrap(x,vals[1]||'',w*.82);
  total=lines.length*lineH+(sub.length?20*r+sub.length*subSize*1.4:0)+64*r+src.length*srcSize*1.3;
  if(widest<=w*.85 && total<=h*.28)break;
 }
 const start=h*.24, reveal=Math.max(0,Math.min(1,progress));
 x.save();x.textAlign='center';x.textBaseline='top';x.font=weight+size+'px '+font;
 if('letterSpacing' in x)x.letterSpacing=(-.045*size)+'px';
 x.fillStyle='#fff1cd';x.shadowColor='#06232c80';x.shadowBlur=12*r;x.shadowOffsetY=3*r;
 if(reveal<1){x.beginPath();x.rect(0,start,w*reveal,lineH*lines.length);x.clip()}
 let y=start;for(const line of lines){x.fillText(line,w/2,y);y+=lineH}x.restore();
 if(reveal<.7)return c;
 x.save();x.textAlign='center';x.textBaseline='top';x.shadowColor='#07333c';x.shadowBlur=7*r;
 x.fillStyle='#f4e6c3';y=start+lines.length*lineH;
 if(sub.length){y+=20*r;x.font='400 '+subSize+'px '+ko;for(const line of sub){x.fillText(line,w/2,y);y+=subSize*1.4}}
 y+=64*r;x.font='400 '+srcSize+'px '+ko;
 if('letterSpacing' in x)x.letterSpacing=(.045*srcSize)+'px';
 for(const line of src){x.fillText(line,w/2,y);y+=srcSize*1.3}
 if(name){x.font='500 '+28*r+'px '+ko;x.fillText(name.slice(0,12)+'에게',w/2,h*.19)}
 x.fillStyle='#fff3d2';x.font='400 '+29*r+'px '+ko;
 if('letterSpacing' in x)x.letterSpacing=(3*r)+'px';
 x.fillText('2027 올해의 한마디',w/2,h*.88);x.restore();return c;
}

function render(c,m,q,name='',progress=1){
 if(material(m)==='칠보')return enamelRender(c,q,name,progress);
 m=material(m);const x=c.getContext('2d'),w=c.width,h=c.height;const im=art[m];
 if(!im){if(old?.draw)old.draw(c,m,1);else {x.fillStyle='#282344';x.fillRect(0,0,w,h)}}
 else surface(x,im,w,h);
 if(!q)return c;
 const bright=lightField(x,w,h),lay=layout(x,q,w,h),r=lay.ratio;
 const start=Math.max(h*.25,h*.40-lay.total*.5);
 let y=glyphTexture(x,m,w,h,lay,start,bright,progress);
 if(progress<.7)return c;
 x.textAlign='center';x.textBaseline='top';x.fillStyle=bright?(m==='자개'?'#285559':m==='자수'?'#70493d':'#322b42'):(m==='칠보'?'#fff0ca':'#fff9eb');x.shadowColor=bright?'#faf4de88':'#0b072b99';x.shadowBlur=3*r;
 if(lay.subs.length){y+=19*r;x.font='400 '+Math.max(26*r,lay.s*.49)+'px '+fonts.ko;for(const s of lay.subs){x.fillText(s,w/2,y);y+=36*r}}
 y+=24*r;x.font='400 '+29*r+'px '+fonts.ko;for(const s of lay.src){x.fillText(s,w/2,y);y+=38*r}
 if(name){x.font='500 '+28*r+'px '+fonts.ko;x.fillText(name.slice(0,12)+'에게',w/2,h*.22)}
 x.shadowBlur=2*r;x.font='500 '+25*r+'px '+fonts.ko;x.fillText('2027 올해의 한마디',w/2,h*.88);return c;
}
function collectible(m,q,name='',wall=false){const c=document.createElement('canvas');c.width=1080;c.height=wall?2340:1350;return render(c,m,q,name)}
function fitted(m,q,displayW,displayH){const c=document.createElement('canvas');c.width=1080;c.height=Math.max(1,Math.round(c.width*displayH/displayW));return render(c,m,q)}
function screen(el,m,q){return ensure(m).then(()=>{const c=document.createElement('canvas');c.width=720;c.height=1560;render(c,m,q);el.style.setProperty('--craft-bg','url("'+c.toDataURL('image/jpeg',.94)+'")');el.style.setProperty('--craft-ink','#fff9eb');el.dataset.craft=material(m);return c})}
function preview(m){const c=document.createElement('canvas');c.width=320;c.height=560;ensure(m).then(()=>render(c,m,null)).catch(()=>{});return c}
function anim(c,m,q,p){if(!art[material(m)])return;render(c,m,q,'',Math.max(0,Math.min(1,(p-.08)/.8)))}
function createModal(data,filename){
 let d=document.getElementById('semi-save-preview');if(!d){d=document.createElement('div');d.id='semi-save-preview';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','소장 이미지');
 d.style.cssText='position:fixed;inset:0;z-index:100;background:#151327ed;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;gap:12px;color:#fff;overflow:auto;font-family:"Malgun Gothic",sans-serif;text-shadow:none';
 const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','닫기');close.style.cssText='position:absolute;top:9px;right:12px;font-size:29px;line-height:1;padding:6px 11px;background:#211d39;border:1px solid #fff7;border-radius:50%;color:#fff;z-index:2';close.onclick=()=>{const old=d.querySelector('#semi-save-image')?.src;if(old?.startsWith('blob:'))URL.revokeObjectURL(old);d.remove()};d.append(close);
 const image=document.createElement('img');image.id='semi-save-image';image.alt='완성된 올해의 한마디';image.style.cssText='display:block;width:auto;max-width:96%;height:auto;max-height:76dvh;object-fit:contain;border-radius:6px;box-shadow:0 4px 26px #0008;-webkit-touch-callout:default;user-select:auto';d.append(image);
 const controls=document.createElement('div');controls.style.cssText='display:flex;gap:10px;align-items:center;justify-content:center';const a=document.createElement('a');a.id='semi-save-link';a.textContent='이미지 저장';a.style.cssText='text-decoration:none;background:#fff9e8;color:#27213e;padding:10px 26px;border-radius:32px;font-weight:700';controls.append(a);d.append(controls);
 const tip=document.createElement('small');tip.textContent=matchMedia('(pointer:coarse)').matches?'이미지를 길게 눌러 저장할 수도 있어요.':'저장이 안 되면 이미지를 우클릭해 저장하세요.';tip.style.cssText='opacity:.76;font-size:12px;text-align:center';d.append(tip);document.body.append(d);
 }
 const image=d.querySelector('#semi-save-image');if(image.src?.startsWith('blob:'))URL.revokeObjectURL(image.src);image.src=data;const a=d.querySelector('#semi-save-link');a.href=data;a.download=filename;
 return a;
}
function deliver(c,m,wall){
 const filename='2027_올해의한마디_'+material(m)+(wall?'_배경화면':'_소장카드');
 const fail=()=>alert('카드를 만들지 못했어요. 다시 눌러 주세요.');
 // 컴퓨터: 원래대로 바로 내려받기
 const local=()=>new Promise(done=>c.toBlob(blob=>{if(!blob){fail();return done()}const url=URL.createObjectURL(blob);createModal(url,filename+'.png');done()},'image/png'));
 if(!matchMedia('(pointer:coarse)').matches&&!/KAKAOTALK|Instagram|NAVER|FBAN|FBAV| Line\//i.test(navigator.userAgent))return local();
 // 휴대폰(카카오톡 안 포함): 화면 안에서 만든 그림은 사진첩에 저장이 안 되므로, 서버에 잠깐 맡겨 진짜 주소의 그림으로 보여 준다(운영 수정).
 // 그러면 "이미지 저장" 단추와 길게 눌러 저장이 둘 다 된다.
 return new Promise(done=>c.toBlob(async blob=>{if(!blob){fail();return done()}
  try{const r=await fetch('https://olhae.vercel.app/api/card',{method:'POST',headers:{'content-type':'image/jpeg'},body:blob});if(!r.ok)throw 0;const id=(await r.json()).id;
   const url='https://olhae.vercel.app/api/card?id='+id;await new Promise(ok=>{const pre=new Image();pre.onload=pre.onerror=ok;setTimeout(ok,8000);pre.src=url});const link=createModal(url,filename+'.jpg');link.href=url+'&dl=1';
   link.onclick=ev=>{try{const f=new File([blob],filename+'.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){ev.preventDefault();navigator.share({files:[f]}).catch(e=>{if(e&&e.name!=='AbortError')location.href=url+'&dl=1'})}}catch(e){}};
   done();
  }catch(e){local().then(done)}
 },'image/jpeg',0.9));
}
function save(m,q,name='',wall=false){
 m=material(m);
 if(art[m]){deliver(collectible(m,q,name,wall),m,wall);return Promise.resolve()}
 return ensure(m).then(()=>deliver(collectible(m,q,name,wall),m,wall));
}
window.SemiArtwork={ensure,render,screen,fitted,preview,animation:anim,collectible,save,deliver,material};
})();