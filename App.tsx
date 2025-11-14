// App.tsx
// Este é o ponto de entrada principal do seu aplicativo React Native.

// Importa a biblioteca necessária para lidar com gestos, essencial para o React Navigation.
import 'react-native-gesture-handler'; 
import React from 'react';
// NavigationContainer é o componente raiz que gerencia o estado da navegação.
import { NavigationContainer } from '@react-navigation/native';

// --- ESCOLHA SEU NAVEGADOR AQUI ---
// Para a prova, você pode descomentar e comentar as linhas abaixo para testar diferentes navegações.

// 1. Stack Navigation (Navegação em Pilha)
import { StackNavigator } from './src/navigation/StackNavigator';

// 2. Tab Navigation (Navegação por Abas)
//import { TabNavigator } from './src/navigation/TabNavigator';

// 3. Drawer Navigation (Navegação por Menu Lateral)
import { DrawerNavigator } from './src/navigation/DrawerNavigator';

export default function App() {
  return (
    // O NavigationContainer deve envolver toda a estrutura de navegação.
    <NavigationContainer>
      {/* 
        Para o cenário atual (Drawer com opções de menu), o DrawerNavigator é o principal.
        
        Na prova, se for pedido **apenas Stack**, comente a linha abaixo e descomente a linha do StackNavigator.
        Se for pedido **Drawer**, use a linha abaixo.
      */}
      <DrawerNavigator /> 
      {/* <StackNavigator /> */}
    </NavigationContainer>
  );
}
