/* 2027 올해의 한마디 — ChatGPT × Claude 협업 모듈
   별도 라이브러리 없이 동작. 9:19.5 휴대폰 배경화면 / 시간대별 그림. */
(() => {
  'use strict';
  const W=1080,H=2340;
  const names=['1_입장','2_갈림길','3_뽑기','4_한마디'];
  const pending=new Map();
  const font='"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  const style=document.createElement('style');
  style.textContent=`
    body.semi-day section.semi-painted {color:#24203f;text-shadow:0 1px 9px #fff8}
    body.semi-night section.semi-painted {color:#fff9ed;text-shadow:0 2px 12px #16233d}
    section.semi-painted {background-color:#b8a8ce}
    body.semi-night section.semi-painted {background-color:#242342}
    section.semi-painted .주 {color:#251f40;background:#fff9e8;border-color:#fff9e8;text-shadow:none;box-shadow:0 3px 20px #3a21552a}
    body.semi-day section.semi-painted .표지판 {background:#fffcf6d9;border-color:#fff7;color:#2c2447;text-shadow:none}
    body.semi-night section.semi-painted .표지판 {background:#211d42b0;border-color:#eeeafa90;color:#fff8e9;text-shadow:none}
    #장4.semi-painted #말 {line-height:1.75;font-weight:600;max-width:100%}
    #장4.semi-painted #원문,#장4.semi-painted #출처 {max-width:100%;overflow-wrap:anywhere}
  `;
  document.head.append(style);
  function clockMode(now=new Date()){if(decodeURIComponent(location.hash).includes('낮'))return 'day';const h=now.getHours();return h>=7&&h<18?'day':'night'}
  function load(src){
    if(!pending.has(src))pending.set(src,new Promise(resolve=>{
      const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=src;
    }));
    return pending.get(src);
  }
  async function backdrop(n,mode=clockMode()){
    const base='그림/'+names[n-1], suffix=mode==='day'?'_낮':'_밤';
    for(const src of [...(mode==='day'?[base+'_햇살.png']:[]),base+suffix+'.jpg',base+'.jpg',base+(mode==='day'?'_밤':'_낮')+'.jpg']){
      const im=await load(src);
      if(im)return {im,src,isDay:src.endsWith('_낮.jpg')||src.endsWith('_햇살.png')};
    }
    return null;
  }
  let seq=0;
  async function setTheme(mode=clockMode()){
    const my=++seq;
    const arr=await Promise.all(names.map((_,i)=>backdrop(i+1,mode)));
    if(my!==seq)return;
    document.body.classList.toggle('semi-day',mode==='day'&&arr.some(a=>a?.isDay));
    document.body.classList.toggle('semi-night',mode!=='day'||!arr.some(a=>a?.isDay));
    arr.forEach((a,i)=>{
      const s=document.getElementById('장'+(i+1));if(!s)return;
      s.classList.toggle('semi-painted',!!a);
      if(a)s.style.backgroundImage='url("'+a.src+'")';
      else s.style.removeProperty('background-image');
      // 화면마다 이미지가 있는 경우만 색 변경. 낮 이미지 없으면 밤 이미지의 명암 유지.
      if(a&&!a.isDay&&mode==='day'){s.style.color='#fff9ed';s.style.textShadow='0 2px 12px #16233d'}
      else{s.style.removeProperty('color');s.style.removeProperty('text-shadow')}
    });
    document.body.classList.toggle('그림있음',arr.some(Boolean));
  }
  function wrap(ctx,txt,max){
    const lines=[];
    for(const para of String(txt??'').split('\n')){
      let line='';
      for(const token of para.split(/(\s+)/u)){
        if(!token)continue;
        if(ctx.measureText(line+token).width<=max){line+=token;continue}
        if(line.trim()){lines.push(line.trim());line=''}
        if(!token.trim())continue;
        if(ctx.measureText(token).width<=max){line=token;continue}
        for(const ch of Array.from(token)){
          if(line&&ctx.measureText(line+ch).width>max){lines.push(line);line=''}
          line+=ch;
        }
      }
      lines.push(line.trim());
    }
    return lines;
  }
  function cover(ctx,img){
    const scale=Math.max(W/img.naturalWidth,H/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;
    ctx.drawImage(img,(W-w)/2,(H-h)/2,w,h);
  }
  async function wallpaper(quote,mode=clockMode()){
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
    const bg=await backdrop(4,mode),light=bg?bg.isDay:mode==='day';
    if(bg)cover(x,bg.im);
    else{
      const g=x.createLinearGradient(0,0,W,H);
      for(const [pos,color] of (light?[[0,'#eee1ef'],[.48,'#c5dfdc'],[1,'#f5d7c6']]:[[0,'#211f42'],[.55,'#56547c'],[1,'#327e7f']]))g.addColorStop(pos,color);
      x.fillStyle=g;x.fillRect(0,0,W,H);
    }
    // 제목 및 문장을 시계·알림 영역보다 아래로, 시스템 하단 버튼보다 위로.
    // 명도가 복잡한 자개 배경에는 중앙만 부드럽게 음영을 주며 테두리는 두지 않는다.
    const veil=x.createLinearGradient(0,H*.25,0,H*.83);
    veil.addColorStop(0,'transparent');veil.addColorStop(.22,light?'#f9f3f4b0':'#17173099');veil.addColorStop(.78,light?'#f9f3f4b0':'#17173099');veil.addColorStop(1,'transparent');
    x.fillStyle=veil;x.fillRect(0,H*.25,W,H*.58);
    if(document.fonts?.ready)await document.fonts.ready;
    const main=String(quote[0]),source=String(quote[1]??''),original=String(quote[2]??'');
    x.textAlign='center';x.textBaseline='top';
    x.fillStyle=light?'#29243f':'#fff8e9';x.shadowColor=light?'#fff7':'#12172e';x.shadowBlur=12;
    let size=68,lines=[],orig=[],src=[],total;
    for(;size>=32;size-=2){
      x.font='600 '+size+'px '+font;lines=wrap(x,main,872);
      x.font='400 '+Math.max(24,Math.round(size*.48))+'px '+font;orig=original?wrap(x,original,850):[];
      x.font='400 30px '+font;src=source?wrap(x,source,850):[];
      total=lines.length*size*1.48+(orig.length?30+orig.length*Math.max(34,size*.65):0)+(src.length?35+src.length*42:0);
      if(total<=H*.43)break;
    }
    let y=H*.5-total/2;
    // 최소 여유 영역: 시계 아래 28%, 하단 알림/카메라 영역 위 78%.
    y=Math.max(H*.29,y);
    x.font='600 '+size+'px '+font;
    for(const s of lines){x.fillText(s,W/2,y);y+=size*1.48}
    if(orig.length){y+=30;x.font='400 '+Math.max(24,Math.round(size*.48))+'px '+font;for(const s of orig){x.fillText(s,W/2,y);y+=Math.max(34,size*.65)}}
    if(src.length){y+=35;x.font='400 30px '+font;for(const s of src){x.fillText(s,W/2,y);y+=42}}
    x.shadowBlur=6;x.font='500 28px '+font;x.fillText('2027 올해의 한마디',W/2,H*.87);
    return c;
  }
  async function downloadWallpaper(quote,mode=clockMode()){
    const c=await wallpaper(quote,mode);
    const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));
    if(!blob)throw new Error('배경화면 제작 실패');
    const file=new File([blob],'2027_올해의한마디_배경화면.png',{type:'image/png'});
    if(navigator.canShare?.({files:[file]})){
      try{await navigator.share({files:[file],title:'2027 올해의 한마디'});return}
      catch(e){if(e.name==='AbortError')return}
    }
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function attach(){
    setTheme();let prior=clockMode();
    setInterval(()=>{const m=clockMode();if(m!==prior){prior=m;setTheme(m)}},60000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){prior=clockMode();setTheme(prior)}});
  }
  window.SEMI2027={W,H,clockMode,backdrop,setTheme,wallpaper,downloadWallpaper,attach,wrap};
})();
