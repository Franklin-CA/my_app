import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'
import React from 'react'

const RootLayout = () => {
  return (

    <Stack screenOptions={{
      headerStyle:{backgroundColor:'lightblue'},
      headerTintColor:{color:'lightblue'},
      headerTitleStyle:{fontWeight:'bold', fontSize:20}
    }}>
      <Stack.Screen name='index' options={{ title: 'Home', headerBackVisible: false}} />
      <Stack.Screen name='about' options={{ title: 'About' }} />
      <Stack.Screen name='contact' options={{ title: 'Contact', headerShown: false }} />
    </Stack>

  )
}

export default RootLayout

const styles = StyleSheet.create({})