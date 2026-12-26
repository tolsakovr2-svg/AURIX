import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import Glass from '../components/Glass';
import {colors} from '../theme';
export default function ProfileScreen(){return <View style={s.root}><Text style={s.title}>Профиль</Text><Glass><Text style={s.head}>Добро пожаловать в AURIX</Text><Text style={s.copy}>Подключение Google и Spotify настраивается через OAuth-клиенты и backend. Не вставляй секретные ключи в мобильный код.</Text></Glass></View>}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.bg,padding:22,paddingTop:34},title:{fontSize:30,fontWeight:'800',color:colors.text,marginBottom:22},head:{color:colors.text,fontWeight:'800',fontSize:18},copy:{color:colors.muted,lineHeight:21,marginTop:10}});
