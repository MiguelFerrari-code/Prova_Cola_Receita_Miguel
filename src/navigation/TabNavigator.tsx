// src/navigation/TabNavigator.tsx
// Configuração da Navegação por Abas (Bottom Tab Navigation)

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { RootTabParamList } from './types';

// Importa as telas corretas
import RecipeFormScreen from '../screens/RecipeFormScreen';
import RecipeGalleryScreen from '../screens/RecipeGalleryScreen';

// Cria uma instância do navegador de abas.
const Tab = createBottomTabNavigator<RootTabParamList>();

/**
 * Componente que define a estrutura da Bottom Tab Navigation.
 * Cada <Tab.Screen> representa uma aba na parte inferior.
 */
export function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="RecipeForm"
      screenOptions={{
        // Oculta o cabeçalho do Tab Navigator, pois o Drawer (pai) cuidará disso
        headerShown: false, 
        tabBarActiveTintColor: '#1E90FF', // Cor para a aba ativa
        tabBarInactiveTintColor: 'gray', // Cor para as abas inativas
      }}
    >
      {/* 
        1. Aba para o Formulário de Receita (Nova Receita)
      */}
      <Tab.Screen
        name="RecipeForm"
        component={RecipeFormScreen}
        options={{
          title: 'Nova Receita',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />
      
      {/* 
        2. Aba para a Galeria de Receitas
      */}
      <Tab.Screen
        name="RecipeGallery"
        component={RecipeGalleryScreen}
        options={{
          title: 'Galeria',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
