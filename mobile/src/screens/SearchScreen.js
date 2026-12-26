import React,{useState} from 'react';
import {View,Text,TextInput,FlatList,Image,Pressable,ActivityIndicator,StyleSheet,Alert} from 'react-native';
import Glass from '../components/Glass';
import {searchCatalog} from '../api';
import {playPreview} from '../player';
import {colors} from '../theme';
export default function SearchScreen(){
 const [q,setQ]=useState(''); const [items,setItems]=useState([]); const [busy,setBusy]=useState(false);
 async function search(){if(!q.trim())return;setBusy(true);try{setItems(await searchCatalog(q.trim()));}catch(e){Alert.alert('Поиск недоступен',e.response?.data?.error||e.message);}finally{setBusy(false);}}
 async function play(item){try{await playPreview(item);}catch(e){Alert.alert('Не удалось воспроизвести',e.message);}}
 return <View style={s.root}><Text style={s.title}>Поиск</Text><Glass style={s.search}><TextInput value={q} onChangeText={setQ} onSubmitEditing={search} placeholder="Трек, исполнитель или альбом" placeholderTextColor={colors.muted} returnKeyType="search" style={s.input}/><Pressable onPress={search}><Text style={s.go}>НАЙТИ</Text></Pressable></Glass>
 {busy?<ActivityIndicator color={colors.accent} style={{marginTop:30}}/>:<FlatList data={items} keyExtractor={x=>x.id} contentContainerStyle={{paddingBottom:30}} ListEmptyComponent={<Text style={s.empty}>Введи запрос, чтобы найти музыку.</Text>} renderItem={({item})=><Pressable onPress={()=>play(item)}><View style={s.row}>{item.artworkUrl?<Image source={{uri:item.artworkUrl}} style={s.art}/>:<View style={s.art}/>}<View style={{flex:1}}><Text numberOfLines={1} style={s.track}>{item.title}</Text><Text numberOfLines={1} style={s.artist}>{item.artist} · {item.album}</Text></View><Text style={s.play}>▶</Text></View></Pressable>}/>}
 </View>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.bg,padding:20,paddingTop:34},title:{fontSize:30,fontWeight:'800',color:colors.text,marginBottom:20},search:{flexDirection:'row',alignItems:'center',paddingVertical:7},input:{flex:1,color:colors.text,paddingHorizontal:8},go:{color:colors.accent,fontWeight:'800',padding:8},empty:{color:colors.muted,textAlign:'center',marginTop:45},row:{flexDirection:'row',alignItems:'center',paddingVertical:10,gap:12},art:{width:54,height:54,borderRadius:12,backgroundColor:colors.panel2},track:{color:colors.text,fontWeight:'700'},artist:{color:colors.muted,fontSize:12,marginTop:4},play:{color:colors.accent,fontSize:19,padding:8}});
