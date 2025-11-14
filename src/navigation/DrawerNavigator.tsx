// src/navigation/DrawerNavigator.tsx
// Configuração da Navegação por Gaveta (Drawer Navigation)

import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { RootDrawerParamList } from './types';

// Importa o Tab Navigator que será aninhado
import { TabNavigator } from './TabNavigator';

// Importa as telas para rotas diretas do Drawer (opcional, mas solicitado)
import RecipeFormScreen from '../screens/RecipeFormScreen';
import RecipeGalleryScreen from '../screens/RecipeGalleryScreen';

// Cria uma instância do navegador de gaveta.
const Drawer = createDrawerNavigator<RootDrawerParamList>();

/**
 * Componente que define a estrutura da Drawer Navigation.
 * Cada <Drawer.Screen> representa uma opção no menu lateral.
 */
export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      // A tela inicial será o Tab Navigator, que contém as duas telas principais.
      initialRouteName="MainTabs" 
      screenOptions={{
        // Oculta o cabeçalho do Drawer, pois as telas internas (Tabs) terão o seu.
        headerShown: false, 
        drawerActiveTintColor: '#1E90FF', // Cor do item ativo no menu
      }}
    >
      {/* 
        1. Rota Principal: Aninha o Tab Navigator.
        - Isso garante que as abas inferiores apareçam em todas as telas dentro do TabNavigator.
      */}
      <Drawer.Screen
        name="MainTabs" 
        component={TabNavigator} 
        options={{
          title: 'Principal (Tabs)', // Título que aparece no menu lateral
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          // O cabeçalho do Drawer deve aparecer aqui para mostrar o menu sanduíche
          headerShown: true,
          headerTitle: 'Receitas App',
        }}
      />
      
      {/* 
        2. Rota Direta: Nova Receita (para acesso rápido pelo Drawer)
        - O requisito pede para ter a navegação para Galeria e Tela Principal no menu sanduíche.
        - A rota "MainTabs" já faz isso, mas podemos adicionar as rotas diretas se for o caso.
        - Vamos manter a estrutura mais limpa e usar o TabNavigator para as duas telas principais.
        - **ATENÇÃO:** O requisito 1a pede "navegando para galeria e tela principal" no menu sanduíche. O "MainTabs" já faz isso, mas vamos adicionar as rotas diretas para garantir que o menu sanduíche tenha as opções explícitas.
      */}
      <Drawer.Screen
        name="RecipeForm" 
        component={RecipeFormScreen} 
        options={{
          title: 'Nova Receita (Direto)', // Título que aparece no menu lateral
          drawerIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
          headerShown: true,
        }}
      />
      
      <Drawer.Screen
        name="RecipeGallery"
        component={RecipeGalleryScreen}
        options={{
          title: 'Galeria (Direto)',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list-circle-outline" size={size} color={color} />
          ),
          headerShown: true,
        }}
      />
    </Drawer.Navigator>
  );
}
