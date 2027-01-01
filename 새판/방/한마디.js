// 한마디 방: 문장 한 장을 뽑는다. 문장은 공개판과 같은 것.
(()=>{let 실린;
const 싣기=()=>실린||(실린=new Promise((됨,안됨)=>{if(window.한마디문장)return 됨(); const s=document.createElement('script'); s.src='방/'+encodeURIComponent('한마디-문장')+'.js'; s.onload=됨; s.onerror=()=>안됨(new Error('문장을 못 불러옴')); document.head.append(s)}));
let 앞='';
새판.방등록('한마디',{async 뽑기(){await 싣기(); const 칸=window.한마디문장, 모두=[]; for(const 창 in 칸)칸[창].forEach((q,번)=>모두.push([창,번,q]));
  let 고름; do{고름=모두[Math.floor(Math.random()*모두.length)]}while(모두.length>1&&고름[0]+고름[1]===앞); 앞=고름[0]+고름[1];
  const q=고름[2]; return {말:q[0],곁:q[1]+(q[2]?'\n'+q[2]:''),창:고름[0],번:고름[1]}}});
})();
