// No arquivo UserContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import auth from '@react-native-firebase/auth';
import { Image, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { themeColors } from '../theme';
import firestore from '@react-native-firebase/firestore';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);
  const [logoUrl, setLogoUrl] = useState('');
  const [fraseLogin, setFraseLogin] = useState('');
  const [boasVindas, setBoasVindas] = useState('');


  useEffect(() => {
    const docRef = firestore()
      .collection('admin')
      .doc('carol');
    const unsubscribe = docRef.onSnapshot(doc => {
      if (doc.exists) {
        const data = doc.data();
        setLogoUrl(data.urlLogo);
        setFraseLogin(data.fraseLogin);
        setBoasVindas(data.boasVindas);
      } else {
        console.log('Documento não encontrado');
      }
    }, error => {
      console.error('Erro ao obter as cidades:', error);
    });

    return () => unsubscribe();
  }, []);


  // Handle user state changes
  function onAuthStateChanged(user) {
    if (user) {
      setUser({
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      });
      const photoURL = user.photoURL;

      if (photoURL) {
        // Aqui você tem a URL da foto de perfil
        console.log("Foto de Perfil:", photoURL);
      }
    } else {
      setUser(null);
    }
    if (initializing) setInitializing(false);

    console.log("Dados do usuário:", user?.uid, user?.displayName);
  }


  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber; // Desinscreve-se ao desmontar
  }, []);


  const onDemoLogin = async () => {
    try {
      await auth().signInAnonymously();
    } catch (error) {
      console.error('Erro no login local:', error);
    }
  };

  const signOut = async () => {
    try {
      await auth().signOut();
      console.log('Usuário deslogado com sucesso');
    } catch (error) {
      console.error('Erro ao deslogar:', error);
    }
  };

  if (initializing) return null;

  return !user ? (
    <View
      className="h-full flex-1 items-center justify-center"
      style={{ backgroundColor: themeColors.bgColor(0.5) }}>
         <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <View className=""
      >

        {!logoUrl ? (
          <Text></Text>
        ) : (
          <Image className="h-[400px] w-[400px]"
            source={{ uri: logoUrl }}
          />
        )
        }
      </View>
      <View className="mb-11">
        <Text className="text-white text-center">
          {fraseLogin}
        </Text>
        <Text className="text-center text-white">
        {boasVindas}
        </Text>
      </View>
      <View className="border-t-2 border-white px-11 pt-5">
        <Text className="text-white mb-4">
          Entre com um usuário fictício no emulador local.
        </Text>
      </View>
      <TouchableOpacity
        onPress={onDemoLogin}
        style={{ backgroundColor: themeColors.bgColor(1) }}
        className="p-3 rounded-full flex flex-row justify-center items-center"
      >
        <Image
          source={require('../assets/images/logoGoogle.png')}
          className="h-10 w-10 mr-2" />
        <Text className="text-white text-center font-bold text-lg"

        >
          Entrar na demonstração
        </Text>
      </TouchableOpacity>
    </View>
  ) : (
    <UserContext.Provider value={{ user, setUser, signOut }}>
      {children}
    </UserContext.Provider>
  );
};