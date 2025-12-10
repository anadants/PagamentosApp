import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Entrada from './components/Entrada';
import Login from './components/Login';
import Cadastro from './components/Cadastro';
import Sucesso from './components/Sucesso';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Entrada">
        <Stack.Screen name="Entrada" component={Entrada} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Sucesso" component={Sucesso} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
