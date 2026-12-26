import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme';
export default function Glass({children,style}) {
  return <View style={[s.card,style]}>{children}</View>;
}
const s=StyleSheet.create({card:{backgroundColor:colors.panel,borderWidth:1,borderColor:colors.border,borderRadius:24,padding:16,overflow:'hidden'}});
