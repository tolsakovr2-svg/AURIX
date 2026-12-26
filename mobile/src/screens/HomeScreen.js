import React from 'react';
import {ScrollView,Text,StyleSheet,View} from 'react-native';
import Glass from '../components/Glass';
import {colors} from '../theme';
export default function HomeScreen(){
 return <ScrollView style={s.root} contentContainerStyle={s.content}>
  <Text style={s.brand}>AURIX</Text><Text style={s.kicker}>YOUR SOUND. YOUR WORLD.</Text>
  <Text style={s.title}>Музыка, которая{'\n'}чувствует момент.</Text>
  <Glass style={s.hero}><Text style={s.eyebrow}>AURIX DISCOVER</Text><Text style={s.heroTitle}>Открой своё звучание</Text><Text style={s.copy}>Ищи музыку, сохраняй любимое и создавай собственные коллекции.</Text></Glass>
  <Text style={s.section}>Твоя музыкальная вселенная</Text>
  <View style={s.grid}><Glass style={s.tile}><Text style={s.tileIcon}>✦</Text><Text style={s.tileText}>Найди новые треки в поиске</Text></Glass><Glass style={s.tile}><Text style={s.tileIcon}>♫</Text><Text style={s.tileText}>Собери свою медиатеку</Text></Glass></View>
  <Text style={s.note}>Каталог и воспроизведение зависят от доступности треков и лицензий музыкальных провайдеров.</Text>
 </ScrollView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.bg},content:{padding:22,paddingTop:34,paddingBottom:40},brand:{color:'#F4DFFF',fontSize:28,fontWeight:'900',letterSpacing:5},kicker:{color:colors.muted,fontSize:10,letterSpacing:3,marginTop:5},title:{color:colors.text,fontSize:32,fontWeight:'800',marginTop:34,marginBottom:24,lineHeight:39},hero:{padding:22,backgroundColor:'rgba(106,69,139,0.35)'},eyebrow:{color:colors.pink,fontSize:10,letterSpacing:2,fontWeight:'800'},heroTitle:{color:colors.text,fontSize:23,fontWeight:'800',marginTop:12},copy:{color:colors.muted,lineHeight:21,marginTop:8},section:{color:colors.text,fontSize:19,fontWeight:'700',marginTop:28,marginBottom:14},grid:{flexDirection:'row',gap:12},tile:{flex:1,minHeight:125},tileIcon:{color:colors.accent,fontSize:27},tileText:{color:colors.text,fontWeight:'600',marginTop:12},note:{color:colors.muted,fontSize:11,lineHeight:17,marginTop:26}});
