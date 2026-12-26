import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';
import { query } from '../db.js';
import { createToken, requireAuth } from '../middleware/auth.js';

const router = Router();
const google = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/register', async (req, res) => {
  try {
    const { email, password, displayName } = req.body || {};
    if (!email || typeof email !== 'string' || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
      return res.status(400).json({ error: 'Укажи корректную почту' });
    if (typeof password !== 'string' || password.length < 10)
      return res.status(400).json({ error: 'Пароль должен содержать минимум 10 символов' });
    const hash = await bcrypt.hash(password, 12);
    const result = await query(
      `INSERT INTO users(email,password_hash,display_name) VALUES($1,$2,$3)
       RETURNING id,email,display_name,avatar_url`,
      [email.toLowerCase(), hash, String(displayName || email.split('@')[0]).slice(0, 80)]
    );
    res.status(201).json({ user: result.rows[0], token: createToken(result.rows[0]) });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Этот email уже зарегистрирован' });
    console.error(e); res.status(500).json({ error: 'Не удалось создать аккаунт' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const result = await query('SELECT * FROM users WHERE email=$1', [String(email || '').toLowerCase()]);
    const user = result.rows[0];
    if (!user || !user.password_hash || !(await bcrypt.compare(String(password || ''), user.password_hash)))
      return res.status(401).json({ error: 'Неверная почта или пароль' });
    const safeUser = { id:user.id, email:user.email, display_name:user.display_name, avatar_url:user.avatar_url };
    res.json({ user:safeUser, token:createToken(safeUser) });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка входа' }); }
});

router.post('/google', async (req, res) => {
  try {
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Google OAuth не настроен на сервере' });
    const { idToken } = req.body || {};
    const ticket = await google.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
    const p = ticket.getPayload();
    if (!p?.email || !p.email_verified) return res.status(401).json({ error: 'Google email не подтверждён' });
    const result = await query(
      `INSERT INTO users(email,display_name,avatar_url,auth_provider,provider_id)
       VALUES($1,$2,$3,'google',$4)
       ON CONFLICT(email) DO UPDATE SET avatar_url=EXCLUDED.avatar_url
       RETURNING id,email,display_name,avatar_url`,
      [p.email.toLowerCase(), p.name || p.email.split('@')[0], p.picture || null, p.sub]
    );
    res.json({ user: result.rows[0], token: createToken(result.rows[0]) });
  } catch (e) { console.error('[google oauth]', e.message); res.status(401).json({ error: 'Не удалось проверить Google ID token' }); }
});

router.post('/spotify/token', requireAuth, async (req, res) => {
  try {
    const { code, codeVerifier, redirectUri } = req.body || {};
    if (!process.env.SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET)
      return res.status(503).json({ error: 'Spotify OAuth не настроен' });
    if (!code || !codeVerifier || !redirectUri) return res.status(400).json({ error: 'Недостаточно параметров PKCE' });
    const body = new URLSearchParams({
      grant_type: 'authorization_code', code, redirect_uri: redirectUri,
      client_id: process.env.SPOTIFY_CLIENT_ID, code_verifier: codeVerifier
    });
    const { data } = await axios.post('https://accounts.spotify.com/api/token', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 10000
    });
    // Tokens are returned to the authenticated app; store them securely on-device.
    res.json({ connected: true, expires_in: data.expires_in, access_token: data.access_token, refresh_token: data.refresh_token });
  } catch (e) { console.error('[spotify oauth]', e.response?.data || e.message); res.status(400).json({ error: 'Spotify OAuth не завершён' }); }
});
router.get('/me', requireAuth, async (req,res) => {
  const r = await query('SELECT id,email,display_name,avatar_url FROM users WHERE id=$1',[req.user.id]);
  if (!r.rows[0]) return res.status(404).json({error:'Пользователь не найден'});
  res.json({user:r.rows[0]});
});
export default router;
