import { Router } from 'express';
import axios from 'axios';
const router = Router();

router.get('/search', async (req,res) => {
  const term = String(req.query.q || '').trim().slice(0,100);
  if (!term) return res.status(400).json({error:'Добавь поисковый запрос'});
  try {
    const { data } = await axios.get('https://itunes.apple.com/search', {
      params:{ term, entity:'song', limit:Math.min(50, Math.max(1, Number(req.query.limit)||25)) },
      timeout:10000
    });
    const tracks = (data.results || []).map(x => ({
      id:String(x.trackId), provider:'itunes', title:x.trackName,
      artist:x.artistName, album:x.collectionName || '',
      artworkUrl:x.artworkUrl100?.replace('100x100','600x600') || null,
      previewUrl:x.previewUrl || null, durationMs:x.trackTimeMillis || 0,
      externalUrl:x.trackViewUrl || null
    }));
    res.json({ query:term, count:tracks.length, tracks });
  } catch (e) { console.error('[catalog]',e.message); res.status(502).json({error:'Каталог временно недоступен'}); }
});
export default router;
