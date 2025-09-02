import { Pressable, StyleSheet, Text, View, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ImageSourcePropType } from "react-native";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { useState } from "react";
import { launchImageLibraryAsync } from 'expo-image-picker';
import CurrencyInput from 'react-native-currency-input';
import { Image } from "expo-image";
import { MMKV } from 'react-native-mmkv';
import { Item } from "@/types";
import { router } from "expo-router";

export const storage = new MMKV();

export default function () {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | null>(0);
  const [image, setImage] = useState('');

  const handleImagePicker = async () => {
    const result = await launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleAdd = () => {
    const data = storage.getString('data');

    if (!data) storage.set('data', JSON.stringify([{ name, price, image }]));
    else {
      const _data: Item[] = JSON.parse(data);
      storage.set('data', JSON.stringify(_data.concat({ name, price, image })));
    }

    alert(name + ' added');
    router.back();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={80}>
        <View style={{ top: 40, flex: 1 }}>
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <Pressable onPress={handleImagePicker} style={{ borderColor: '#eee', borderWidth: 2, width: 150, height: 150, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
              {image ? <Image source={{ uri: image }} style={{ height: '100%', width: '100%' }} /> : <EvilIcons name="image" size={40} />}
            </Pressable>
            <View style={{ gap: 16, flex: 1 }}>
              <View style={{ gap: 8 }}>
                <Text style={{ fontSize: 14 }}>Name</Text>
                <TextInput 
                  value={name}
                  onChangeText={setName}
                  style={{ borderWidth: 1, borderColor: '#333', borderRadius: 4, padding: 8, width: '100%' }}
                />
              </View>
              <View style={{ gap: 8 }}>
                <Text style={{ fontSize: 14 }}>Price</Text>
                <CurrencyInput
                  value={price}
                  onChangeValue={setPrice}
                  prefix='$'
                  separator="."
                  delimiter=","
                  style={{ borderWidth: 1, borderColor: '#333', borderRadius: 4, padding: 8, width: 100 }}
                />
              </View>
            </View>
          </View>
        </View>
        <Pressable onPress={handleAdd} style={{ backgroundColor: 'black', justifyContent: 'center', alignItems: 'center', paddingVertical: 20, borderRadius: 8, bottom: 24 }}>
          <Text style={{ color: 'white' }}>Add</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}