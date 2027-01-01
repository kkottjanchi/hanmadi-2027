// 모은 기록을 엑셀에서 열리는 표(CSV)로 내려받기. 주소 끝의 열쇠가 맞아야 한다.
const { list } = require('@vercel/blob');
module.exports = async (req, res) => {
  if (!process.env.EXPORT_KEY || req.query.key !== process.env.EXPORT_KEY) return res.status(404).end();
  const 줄들 = []; let cursor, 더 = true;
  while (더) { const p = await list({ prefix: 'log/', limit: 1000, cursor }); cursor = p.cursor; 더 = p.hasMore;
    for (const b of p.blobs) { const 끝 = b.pathname.split('/').pop().replace(/\.json$/, '').replace(/-[A-Za-z0-9]{10,}$/, '');
      try { 줄들.push(끝.split('~').map(decodeURIComponent)); } catch (e) {} } }
  줄들.sort((a, b) => a[0] < b[0] ? -1 : 1);
  const 칸 = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const 머리 = ['시각(한국)', '사람번호', '한 일', '길', '문장 창고', '문장 번호', '출처', '재료', '낮밤', '기기', '앱', '나라'];
  const 시트용 = req.query.sheet === '1'; // 구글 시트가 읽어 갈 때는 맨 앞 표시 글자와 내려받기 머리말을 뺀다
  const csv = (시트용 ? '' : '\ufeff') + [머리].concat(줄들).map(r => r.map(칸).join(',')).join('\r\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  if (!시트용) res.setHeader('Content-Disposition', "attachment; filename*=UTF-8''" + encodeURIComponent('올해의한마디_사용기록.csv'));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(csv);
};
