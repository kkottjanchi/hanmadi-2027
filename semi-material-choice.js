/* Only the material choice panel; does not change the four approved scenes. */
(()=>{
'use strict';
const root=document.getElementById('재료고름');
if(!root)return;
const stage=document.getElementById('과정');
const rule=document.createElement('style');
rule.textContent=`
#과정.semi-selecting{background:rgba(22,29,30,.28);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);padding:18px;justify-content:center}
#재료고름.semi-material-panel{box-sizing:border-box;width:min(100%,440px);padding:28px 16px 24px;background:#fcf6ecf5;border:1px solid #fffbf1;border-radius:18px;box-shadow:0 12px 40px #2225;color:#302d2c;text-shadow:none}
#재료고름.semi-material-panel h2{margin:0 0 24px;font-size:clamp(17px,5vw,21px);font-weight:600;letter-spacing:-.035em}
#재료고름.semi-material-panel .재료들{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;width:100%;margin:0}
#재료고름.semi-material-panel .재료들 button{min-width:0;padding:5px 5px 10px;display:flex;flex-direction:column;align-items:center;gap:9px;border:1px solid #c4b7a9;border-radius:7px;background:#fffaf2;color:#36302a;font-size:15px;font-weight:600;box-shadow:0 2px 5px #473b2a14;transition:transform .18s,box-shadow .18s}
#재료고름.semi-material-panel .재료들 button:active{transform:scale(.96);box-shadow:none}
#재료고름.semi-material-panel .재료들 button:focus-visible{outline:2px solid #a66d40;outline-offset:2px}
#재료고름.semi-material-panel .semi-sample{display:block;width:100%;aspect-ratio:4/5;height:auto;border-radius:3px;background:#ede5db;object-fit:cover}
#재료고름.semi-material-panel [data-m="자개"] .semi-sample{background:#a5c4c2}
#재료고름.semi-material-panel [data-m="자수"] .semi-sample{background:#e6b8ba}
#재료고름.semi-material-panel [data-m="칠보"] .semi-sample{background:#215452}
`;
document.head.appendChild(rule);
root.classList.add('semi-material-panel');
// Actual materials from existing artwork. Use close crops, not three little purple full-frame posters.
const crops={
 '자개':{x:.26,y:.66,w:.435,h:.25}, // close-up of the actual pearl path from the new artwork
 '자수':{x:.04,y:.015,w:.40,h:.23}, // real embroidered coral blossoms and thread detail
 '칠보':{x:.035,y:.39,w:.38,h:.22} // approved coral glazed flowers, fine wire and jade enamel
};
function install(){
 for(const button of root.querySelectorAll('button[data-m]')){
  const m=button.dataset.m, crop=crops[m];
  if(!crop||button.querySelector('.semi-sample'))continue;
  button.querySelectorAll('canvas, img').forEach(v=>v.remove());
  const canvas=document.createElement('canvas');
  canvas.className='semi-sample';canvas.width=360;canvas.height=450;
  canvas.setAttribute('aria-hidden','true');
  button.prepend(canvas);
  const g=canvas.getContext('2d'), im=new Image();
  im.onload=()=>{
   const iw=im.naturalWidth,ih=im.naturalHeight,box={x:crop.x*iw,y:crop.y*ih,w:crop.w*iw,h:crop.h*ih};
   const ratio=canvas.width/canvas.height;
   let sw=box.w,sh=box.h;if(sw/sh>ratio)sw=sh*ratio;else sh=sw/ratio;
   g.drawImage(im,box.x+(box.w-sw)/2,box.y+(box.h-sh)/2,sw,sh,0,0,canvas.width,canvas.height);
  };
  im.src=m==='자개'?'그림/자개_꿈길.png?v=nacreJade2027':m==='자수'?'그림/자수_꿈길.png?v=embroidery2027':'그림/칠보_최종유선.png?v=enamelFinal2027';
 }
}
install();
function sync(){stage.classList.toggle('semi-selecting',stage.classList.contains('켬')&&getComputedStyle(root).display!=='none')}
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['style','class']});
new MutationObserver(sync).observe(stage,{attributes:true,attributeFilter:['class']});
sync();
})();
