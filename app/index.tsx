import { FlatList, Pressable, Text, View } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign'
import { router } from "expo-router";
import { storage } from "./new";
import { Item } from "@/types";
import { Image } from "expo-image";
import EvilIcons from "@expo/vector-icons/EvilIcons";

export default function () {
  const data: Item[] = JSON.parse(storage.getString('data') || '[]');
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return (
    <View style={{ flex: 1 }}>
      {
        !data.length ? 
        <Text style={{ fontSize: 12, color: '#777', alignSelf: 'center' }}>List is empty</Text> : 
        <FlatList
          data={data}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item: { name, image, price } }) => (
            <View style={{ borderColor: '#eee', borderWidth: 2, padding: 8, flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 4 }}>
              <View style={{ width: 50, height: 50, borderRadius: 4, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', borderColor: '#eee', borderWidth: 1 }}>
                {
                  image ? 
                  <Image source={{ uri: image }} style={{ width: '100%', height: '100%' }} /> : 
                  <EvilIcons name="image" size={40} />
                }
              </View>
              <Text style={{ textTransform: 'capitalize', flex: 1 }} numberOfLines={1}>{name}</Text>
              <Text style={{ marginLeft: 'auto', fontSize: 12 }}>{formatter.format(price || 0)}</Text>
            </View>
          )}
        />
      }
      <Pressable onPress={() => data.length >= 5 ? alert('Max products reached') : router.navigate('/new')} style={{ height: 50, width: 50, backgroundColor: 'black', borderRadius: 999, alignItems: 'center', justifyContent: 'center', position: 'absolute', bottom: 24, transform: "translateX(150%)" }}>
        <AntDesign name="plus" color='white' size={25} />
      </Pressable>
    </View>
  )
}