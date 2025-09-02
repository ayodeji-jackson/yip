import { Stack } from "expo-router";

export default function () {

  return (
    <Stack screenOptions={{ 
      title: '', 
      contentStyle: { 
        backgroundColor: 'white', 
        paddingHorizontal: 16 
      }, 
      headerShadowVisible: false, 
    }}>
      <Stack.Screen name='index' />
      <Stack.Screen name='new' />
    </Stack>
  )
}