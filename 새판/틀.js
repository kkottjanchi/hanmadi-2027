// 새판 뼈대: 기계 하나가 입구이고 계산대다. 동전을 넣어야 손잡이가 돈다.
// 방(한마디·타로·사주)은 각자 파일이고, 그 방을 골랐을 때만 내려받는다.
// 지금은 손님 명부·장부·결제가 없어서 동전과 보관함을 이 휴대폰 안(localStorage)에만 둔다. 나중에 이 파일의 "장부" 부분만 서버로 바꾼다.
(()=>{
const $=id=>document.getElementById(id);

// ── 값표(임시): 방마다 한 번 뽑는 데 드는 동전 수. SEMI가 정하면 여기 숫자만 바꾼다.
const 값표={한마디:1,타로:1,사주:3};
const 방목록=[['한마디','한마디'],['타로','타로'],['사주','사주']];
const 날마다_무료동전=1, 시험용_묶음=5;

// ── 장부(지금은 휴대폰 안). 서버로 옮길 때 이 네 함수만 바꾸면 된다.
const 열쇠='올해의한마디_새판_장부';
const 장부={
  읽기(){try{return Object.assign({동전:0,무료받은날:'',보관:[],내역:[]},JSON.parse(localStorage.getItem(열쇠)||'{}'))}catch(e){return {동전:0,무료받은날:'',보관:[],내역:[]}}},
  쓰기(j){try{localStorage.setItem(열쇠,JSON.stringify(j))}catch(e){}},
  동전바꾸기(몇,까닭){const j=this.읽기(); if(j.동전+몇<0)return false; j.동전+=몇; j.내역.push([new Date().toISOString(),몇,까닭]); j.내역=j.내역.slice(-200); this.쓰기(j); return true},
  보관하기(것){const j=this.읽기(); j.보관.unshift(Object.assign({때:new Date().toISOString()},것)); j.보관=j.보관.slice(0,300); this.쓰기(j)}
};
const 오늘=()=>{const d=new Date(Date.now()+9*3600e3);return d.toISOString().slice(0,10)}; // 한국 날짜

// ── 방 등록: 각 방 파일이 새판.방등록('이름',{뽑기(){...}}) 을 부른다
const 방들={}; let 지금방='', 넣은동전=0;
function 방부르기(이름){ if(방들[이름])return Promise.resolve(방들[이름]);
  return new Promise((됨,안됨)=>{const s=document.createElement('script'); s.src='방/'+encodeURIComponent(이름)+'.js'; s.onload=()=>방들[이름]?됨(방들[이름]):안됨(new Error('방 없음')); s.onerror=()=>안됨(new Error('방을 못 불러옴')); document.head.append(s)})}
window.새판={방등록(이름,방){방들[이름]=방}, 장부, 값표, 오늘};

// ── 화면
function 그리기(){const j=장부.읽기(), 값=값표[지금방]||0, 방=방들[지금방];
  $('지갑').textContent='동전 '+j.동전+'개';
  document.querySelectorAll('#방줄 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.방===지금방));
  const 잠김=방&&방.준비중;
  $('넣기').textContent=넣은동전>=값?'동전이 들어갔어요':'동전 넣기 ('+넣은동전+'/'+값+')';
  $('넣기').disabled=!방||잠김||넣은동전>=값||j.동전<1;
  $('손잡이').disabled=!방||잠김||넣은동전<값;
  $('오늘동전').disabled=j.무료받은날===오늘();
  $('오늘동전').textContent=j.무료받은날===오늘()?'오늘의 동전은 받았어요':'오늘의 동전 받기';
  $('안내').textContent=!방?'방을 불러오는 중…':잠김?방.준비중:넣은동전>=값?'손잡이를 눌러 돌려 주세요':j.동전<1?'동전이 없어요. 오늘의 동전을 받거나 동전을 사 주세요':'동전 '+값+'개를 넣으면 손잡이가 돌아요';
}
async function 방고르기(이름){ if(넣은동전>0){장부.동전바꾸기(넣은동전,'방을 바꿔서 돌려줌');넣은동전=0} 지금방=이름; 그리기(); try{await 방부르기(이름)}catch(e){$('안내').textContent='방을 불러오지 못했어요.';return} 그리기() }
방목록.forEach(([이름,글])=>{const b=document.createElement('button'); b.dataset.방=이름; b.textContent=글+' · 동전 '+값표[이름]; b.onclick=()=>방고르기(이름); $('방줄').append(b)});

$('넣기').onclick=()=>{ if(장부.동전바꾸기(-1,지금방+' 기계에 넣음')){넣은동전++} 그리기() };
$('오늘동전').onclick=()=>{const j=장부.읽기(); if(j.무료받은날===오늘())return; j.무료받은날=오늘(); 장부.쓰기(j); 장부.동전바꾸기(날마다_무료동전,'오늘의 동전'); 그리기()};
$('사기').onclick=()=>{장부.동전바꾸기(시험용_묶음,'시험용 가짜 구매'); 그리기()}; // 진짜 결제가 붙으면 이 줄이 결제 창 열기로 바뀐다
$('손잡이').onclick=async()=>{const 방=방들[지금방], 값=값표[지금방]; if(!방||넣은동전<값)return; $('손잡이').disabled=true; 넣은동전=0; // 손잡이를 돌린 순간 동전은 쓴 것
  $('기계').classList.add('돎'); let 것; try{것=await 방.뽑기()}catch(e){장부.동전바꾸기(값,'뽑기 실패로 돌려줌'); $('기계').classList.remove('돎'); $('안내').textContent='뽑지 못했어요. 동전은 돌려드렸어요.'; 그리기(); return}
  장부.보관하기(Object.assign({방:지금방},것));
  setTimeout(()=>{$('기계').classList.remove('돎'); $('결과말').textContent=것.말; $('결과곁').textContent=것.곁||''; $('결과').classList.add('켬'); 그리기()},1000)};
$('결과닫기').onclick=()=>$('결과').classList.remove('켬');
$('보관열기').onclick=()=>{const 목=$('보관목록'); 목.textContent=''; const 보=장부.읽기().보관; if(!보.length)목.textContent='아직 뽑은 것이 없어요.';
  보.forEach(것=>{const d=document.createElement('div'); d.textContent='['+것.방+'] '+것.말.replace(/\n/g,' ')+(것.곁?' — '+것.곁.replace(/\n/g,' '):''); 목.append(d)}); $('보관함').classList.add('켬')};
$('보관닫기').onclick=()=>$('보관함').classList.remove('켬');

// ── 자동 시험: 주소 끝에 #시험
async function 시험(){const 줄=[]; const 확인=(이름,참)=>줄.push((참?'통과: ':'실패: ')+이름);
  localStorage.removeItem(열쇠); await 방고르기('한마디');
  확인('처음엔 동전 0개, 손잡이 잠김',장부.읽기().동전===0&&$('손잡이').disabled&&$('넣기').disabled);
  $('오늘동전').click(); 확인('오늘의 동전 1개',장부.읽기().동전===1); $('오늘동전').click(); 확인('오늘의 동전은 하루 한 번',장부.읽기().동전===1);
  $('넣기').click(); 확인('동전을 넣으면 손잡이가 열림',장부.읽기().동전===0&&!$('손잡이').disabled);
  $('손잡이').click(); await new Promise(r=>setTimeout(r,1300));
  확인('뽑으면 결과가 뜸',$('결과').classList.contains('켬')&&$('결과말').textContent.length>3); 확인('보관함에 1건',장부.읽기().보관.length===1);
  확인('동전 없이는 다시 못 돌림',$('손잡이').disabled); $('결과닫기').click();
  $('사기').click(); 확인('시험용 구매 5개',장부.읽기().동전===5);
  await 방고르기('타로'); $('넣기').click(); $('손잡이').click(); await new Promise(r=>setTimeout(r,1300)); 확인('타로 방에서 뽑힘',장부.읽기().보관[0].방==='타로'); $('결과닫기').click();
  await 방고르기('사주'); 확인('사주 방은 준비 중으로 잠김',$('넣기').disabled&&$('손잡이').disabled);
  await 방고르기('한마디'); $('넣기').click(); await 방고르기('타로'); 확인('넣고 방을 바꾸면 동전을 돌려줌',장부.읽기().동전===4);
  const p=document.createElement('pre'); p.id='시험결과'; p.textContent=줄.join('\n'); document.body.append(p)}
if(decodeURIComponent(location.hash)==='#시험')시험(); else 방고르기('한마디');
})();
