import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar, Text } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { colors } from './src/theme';

const Tab=createBottomTabNavigator();
export default function App(){
  return <NavigationContainer theme={{...DarkTheme,colors:{...DarkTheme.colors,background:colors.bg,card:'#171522',text:'#fff',border:'#393348',primary:'#D8A5FF'}}}>
    <StatusBar barStyle="light-content" backgroundColor={colors.bg}/>
    <Tab.Navigator screenOptions={({route})=>({
      headerShown:false,tabBarStyle:{backgroundColor:'rgba(27,23,42,0.96)',borderTopColor:'#514866',height:64,paddingBottom:8,paddingTop:7},
      tabBarActiveTintColor:'#E7C5FF',tabBarInactiveTintColor:'#938BA5',
      tabBarLabelStyle:{fontSize:11},tabBarIcon:({color})=><Text style={{color,fontSize:19}}>{({Home:'⌂',Search:'⌕',Library:'♫',Profile:'◉'})[route.name]}</Text>
    })}>
      <Tab.Screen name="Home" component={HomeScreen} options={{title:'Главная'}}/>
      <Tab.Screen name="Search" component={SearchScreen} options={{title:'Поиск'}}/>
      <Tab.Screen name="Library" component={LibraryScreen} options={{title:'Медиатека'}}/>
      <Tab.Screen name="Profile" component={ProfileScreen} options={{title:'Профиль'}}/>
    </Tab.Navigator>
  </NavigationContainer>;
}
