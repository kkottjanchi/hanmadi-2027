// 소장 카드 그림을 잠깐 맡아 두었다가 진짜 주소(https)로 돌려준다.
// 카카오톡·인스타그램 같은 앱 속 화면은 화면 안에서 만든 그림(blob)을 저장하지 못하고, 진짜 주소의 그림만 저장할 수 있기 때문이다.
// 그림에는 한마디와 출처만 들어 있다. 이름·연락처는 없다.
const { put, list } = require('@vercel/blob');
const crypto = require('crypto');
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Headers', 'content-type'); res.setHeader('Access-Control-Allow-Methods', 'POST, GET'); return res.status(204).end(); }
  if (req.method === 'POST') {
    let b = req.body;
    if (!Buffer.isBuffer(b)) { const 조각 = []; for await (const c of req) 조각.push(c); b = Buffer.concat(조각); }
    if (!b || b.length < 1000 || b.length > 3500000 || b[0] !== 0xFF || b[1] !== 0xD8) return res.status(400).end();
    const id = crypto.randomBytes(12).toString('hex');
    try { await put('card/' + id + '.jpg', b, { access: 'private', addRandomSuffix: false, contentType: 'image/jpeg' }); }
    catch (e) { console.error('카드 저장 실패', e && e.message); return res.status(500).end(); }
    return res.status(200).json({ id });
  }
  if (req.method !== 'GET') return res.status(405).end();
  const id = String(req.query.id || '');
  if (!/^[a-f0-9]{24}$/.test(id)) return res.status(404).end();
  try {
    const p = await list({ prefix: 'card/' + id + '.jpg', limit: 1 });
    if (!p.blobs.length) return res.status(404).end();
    const r = await fetch(p.blobs[0].url, { headers: { authorization: 'Bearer ' + process.env.BLOB_READ_WRITE_TOKEN } });
    if (!r.ok) { console.error('카드 읽기 실패', r.status); return res.status(502).end(); }
    const 그림 = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Content-Disposition', (req.query.dl ? 'attachment' : 'inline') + "; filename=\"olhae_2027.jpg\"; filename*=UTF-8''" + encodeURIComponent('2027_올해의한마디.jpg'));
    return res.status(200).send(그림);
  } catch (e) { console.error('카드 보내기 실패', e && e.message); return res.status(500).end(); }
};
module.exports.config = { api: { bodyParser: false } };
