import axios from 'axios';
import { API_URL } from './config';
export const api=axios.create({baseURL:API_URL,timeout:12000});
export async function searchCatalog(q){
  const {data}=await api.get('/catalog/search',{params:{q}});
  return data.tracks||[];
}
