import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import catalogRoutes from './routes/catalog.js';
import playlistRoutes from './routes/playlists.js';
import { pool } from './db.js';

const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CORS_ORIGIN==='*'?'*':(process.env.CORS_ORIGIN||'http://localhost:8081')}));
app.use(express.json({limit:'1mb'}));
app.use('/api',rateLimit({windowMs:60_000,limit:120,standardHeaders:true,legacyHeaders:false}));
app.get('/health',async(_req,res)=>{
  try { await pool.query('SELECT 1'); res.json({ok:true,service:'AURIX API',database:'connected'}); }
  catch { res.status(503).json({ok:false,database:'unavailable'}); }
});
app.use('/api/auth',authRoutes);
app.use('/api/catalog',catalogRoutes);
app.use('/api/playlists',playlistRoutes);
app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({error:'Внутренняя ошибка сервера'}); });
const port=Number(process.env.PORT)||4000;
app.listen(port,'0.0.0.0',()=>console.log(`AURIX API listening on ${port}`));
