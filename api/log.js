// 익명 사용 기록 받기. 이름·연락처·IP는 저장하지 않는다. 기록 한 건이 파일 하나이고, 내용은 파일 이름에도 담는다.
const { put } = require('@vercel/blob');
const 한일 = ['들어옴', '길고름', '뽑음', '재료고름', '소장누름'];
const 짧게 = (v, n) => String(v == null ? '' : v).replace(/[\r\n~]/g, ' ').slice(0, n);
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Headers', 'content-type'); return res.status(204).end(); }
  if (req.method !== 'POST') return res.status(405).end();
  let b = req.body;
  if (Buffer.isBuffer(b)) b = b.toString('utf8');
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || !/^[A-Za-z0-9]{6,32}$/.test(b.id || '') || !한일.includes(b.ev)) return res.status(400).end();
  const 지금 = new Date(), 한국 = new Date(지금.getTime() + 9 * 3600e3).toISOString().replace('T', ' ').slice(0, 19);
  const ua = String(req.headers['user-agent'] || '');
  const 기기 = /iPhone|iPad/.test(ua) ? '아이폰' : /Android/.test(ua) ? '안드로이드' : '컴퓨터';
  const 앱 = /KAKAOTALK/i.test(ua) ? '카카오톡' : /Instagram/i.test(ua) ? '인스타그램' : /NAVER/i.test(ua) ? '네이버' : '';
  const 줄 = [한국, b.id, b.ev, 짧게(b.길, 10), 짧게(b.창, 10), 짧게(b.번, 4), 짧게(b.출처, 60), 짧게(b.재료, 6), 짧게(b.낮, 2), 기기, 앱, 짧게(req.headers['x-vercel-ip-country'], 4)];
  const 이름 = 'log/' + 한국.slice(0, 10) + '/' + 줄.map(encodeURIComponent).join('~') + '.json';
  try { await put(이름, JSON.stringify(줄), { access: 'private', addRandomSuffix: true, contentType: 'application/json' }); }
  catch (e) { console.error('기록 저장 실패', e && e.message); return res.status(500).end(); }
  res.status(204).end();
};
