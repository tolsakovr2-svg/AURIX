import { Router } from 'express';
import { query } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
router.use(requireAuth);

router.get('/', async (req,res) => {
  const r = await query(`SELECT p.*, COUNT(t.provider_track_id)::int AS track_count
    FROM playlists p LEFT JOIN playlist_tracks t ON t.playlist_id=p.id
    WHERE p.user_id=$1 GROUP BY p.id ORDER BY p.updated_at DESC`,[req.user.id]);
  res.json({playlists:r.rows});
});
router.post('/', async (req,res) => {
  const title = String(req.body?.title || '').trim().slice(0,100);
  if (!title) return res.status(400).json({error:'Название обязательно'});
  const r = await query('INSERT INTO playlists(user_id,title,description) VALUES($1,$2,$3) RETURNING *',
    [req.user.id,title,String(req.body?.description||'').slice(0,500)]);
  res.status(201).json({playlist:r.rows[0]});
});
router.delete('/:id', async (req,res) => {
  const r = await query('DELETE FROM playlists WHERE id=$1 AND user_id=$2 RETURNING id',[req.params.id,req.user.id]);
  if (!r.rowCount) return res.status(404).json({error:'Плейлист не найден'});
  res.json({deleted:true});
});
router.post('/:id/tracks', async (req,res) => {
  const t=req.body?.track;
  if (!t?.id || !t?.title || !t?.artist) return res.status(400).json({error:'Некорректный трек'});
  const own=await query('SELECT id FROM playlists WHERE id=$1 AND user_id=$2',[req.params.id,req.user.id]);
  if (!own.rowCount) return res.status(404).json({error:'Плейлист не найден'});
  await query(`INSERT INTO playlist_tracks(playlist_id,provider,provider_track_id,title,artist,artwork_url,preview_url)
    VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING`,
    [req.params.id,t.provider||'itunes',String(t.id),t.title,t.artist,t.artworkUrl||null,t.previewUrl||null]);
  await query('UPDATE playlists SET updated_at=NOW() WHERE id=$1',[req.params.id]);
  res.status(201).json({added:true});
});
router.get('/:id/tracks', async (req,res) => {
  const own=await query('SELECT id FROM playlists WHERE id=$1 AND user_id=$2',[req.params.id,req.user.id]);
  if (!own.rowCount) return res.status(404).json({error:'Плейлист не найден'});
  const r=await query('SELECT * FROM playlist_tracks WHERE playlist_id=$1 ORDER BY position,added_at',[req.params.id]);
  res.json({tracks:r.rows});
});
export default router;
