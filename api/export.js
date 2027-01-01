// 모은 기록을 엑셀에서 열리는 표(CSV)로 내려받기. 주소 끝의 열쇠가 맞아야 한다.
const { list } = require('@vercel/blob');
module.exports = async (req, res) => {
  if (!process.env.EXPORT_KEY || req.query.key !== process.env.EXPORT_KEY) return res.status(404).end();
  const 줄들 = []; let cursor, 더 = true;
  while (더) { const p = await list({ prefix: 'log/', limit: 1000, cursor }); cursor = p.cursor; 더 = p.hasMore;
    for (const b of p.blobs) { const 끝 = b.pathname.split('/').pop().replace(/\.json$/, '').replace(/-[A-Za-z0-9]{10,}$/, '');
      try { 줄들.push(끝.split('~').map(decodeURIComponent)); } catch (e) {} } }
  줄들.sort((a, b) => a[0] < b[0] ? -1 : 1);
  if (req.query.view === 'summary') { // 구글 시트 요약 칸용: 시험 기록(claudetest)은 뺀다
    const 진짜 = 줄들.filter(r => !String(r[1]).startsWith('claudetest'));
    const 사람 = ev => new Set(진짜.filter(r => r[2] === ev).map(r => r[1])).size;
    const 횟수 = (ev, i, v) => 진짜.filter(r => r[2] === ev && (i == null || r[i] === v)).length;
    const 사람중 = (i, v) => new Set(진짜.filter(r => r[2] === '들어옴' && r[i] === v).map(r => r[1])).size; // 같은 사람이 여러 번 열어도 한 명으로
    const 표 = [['요약', '값'], ['들어온 사람', 사람('들어옴')], ['뽑은 사람', 사람('뽑음')], ['재료를 고른 사람', 사람('재료고름')], ['소장하기를 누른 사람', 사람('소장누름')],
      ['(아래부터는 횟수)', ''], ['뽑은 횟수', 횟수('뽑음')], ['소장하기 누른 횟수', 횟수('소장누름')],
      ['뽑은 횟수 — 길: 성경', 횟수('뽑음', 3, '성경')], ['뽑은 횟수 — 길: 불경', 횟수('뽑음', 3, '불경')], ['뽑은 횟수 — 길: 시·철학', 횟수('뽑음', 3, '시철학')], ['뽑은 횟수 — 길: 모두', 횟수('뽑음', 3, '모두')],
      ['고른 횟수 — 재료: 자개', 횟수('재료고름', 7, '자개')], ['고른 횟수 — 재료: 자수', 횟수('재료고름', 7, '자수')], ['고른 횟수 — 재료: 칠보', 횟수('재료고름', 7, '칠보')],
      ['들어온 사람 중 아이폰', 사람중(9, '아이폰')], ['들어온 사람 중 안드로이드', 사람중(9, '안드로이드')], ['들어온 사람 중 컴퓨터', 사람중(9, '컴퓨터')],
      ['들어온 사람 중 카카오톡으로 연 사람', 사람중(10, '카카오톡')], ['페이지를 연 횟수(한 사람이 여러 번 열면 여러 번)', 횟수('들어옴')], ['그중 카카오톡 안에서 연 횟수', 횟수('들어옴', 10, '카카오톡')],
      ['첫 기록', 진짜.length ? 진짜[0][0] : ''], ['마지막 기록', 진짜.length ? 진짜[진짜.length - 1][0] : '']];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(표.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n'));
  }
  const 칸 = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const 머리 = ['시각(한국)', '사람번호', '한 일', '길', '문장 창고', '문장 번호', '출처', '재료', '낮밤', '기기', '앱', '나라'];
  const 시트용 = req.query.sheet === '1'; // 구글 시트가 읽어 갈 때는 맨 앞 표시 글자와 내려받기 머리말을 뺀다
  const csv = (시트용 ? '' : '\ufeff') + [머리].concat(줄들).map(r => r.map(칸).join(',')).join('\r\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  if (!시트용) res.setHeader('Content-Disposition', "attachment; filename*=UTF-8''" + encodeURIComponent('올해의한마디_사용기록.csv'));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(csv);
};
