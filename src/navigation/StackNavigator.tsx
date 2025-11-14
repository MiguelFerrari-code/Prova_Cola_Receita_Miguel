// src/navigation/StackNavigator.tsx
// Configuração da Navegação em Pilha (Stack Navigation)

import React from 'react';
// createStackNavigator é a função para criar o navegador de pilha.
import { createStackNavigator } from '@react-navigation/stack';
// Importa a tipagem das rotas para garantir segurança de tipo.
import { RootStackParamList } from './types';
// Importa o hook useNavigation para acessar a navegação em componentes fora da tela.
import { useNavigation } from '@react-navigation/native';
// Importa ícones para o botão de menu.
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

// Importa as novas telas.
import RecipeFormScreen from '../screens/RecipeFormScreen';
import RecipeGalleryScreen from '../screens/RecipeGalleryScreen';

// Cria uma instância do navegador de pilha, tipada com RootStackParamList.
const Stack = createStackNavigator<RootStackParamList>();

/**
 * Componente que define a estrutura da Stack Navigation.
 * Cada <Stack.Screen> representa uma tela na pilha.
 */
export function StackNavigator() {
  // Componente de botão para abrir o Drawer (Menu Sanduíche)
  const MenuButton = () => {
    // useNavigation é usado para acessar a navegação (incluindo o drawer)
    const navigation = useNavigation();
    return (
      <TouchableOpacity 
        // navigation.openDrawer() só funciona se este StackNavigator estiver aninhado dentro de um DrawerNavigator.
        onPress={() => navigation.openDrawer()} 
        style={{ marginLeft: 15 }}
      >
        <Ionicons name="menu" size={30} color="white" />
      </TouchableOpacity>
    );
  };

  return (
    <Stack.Navigator 
      // A tela inicial será a Galeria, para que o usuário veja as receitas cadastradas.
      initialRouteName="RecipeGallery"
      // Configurações globais para todas as telas (opcional)
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E90FF', // Cor de fundo do cabeçalho
        },
        headerTintColor: '#fff', // Cor do texto e ícones do cabeçalho
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* 
        Tela de Cadastro/Edição de Receita (Formulário)
        - É a tela onde o usuário insere o nome e a foto.
      */}
      <Stack.Screen
        name="RecipeForm"
        component={RecipeFormScreen}
        options={({ route }) => ({
          // Define o título dinamicamente (Cadastro ou Edição)
          title: route.params?.recipeId ? 'Editar Receita' : 'Nova Receita',
          // O botão de voltar padrão do Stack é usado para retornar à Galeria.
        })}
      />
      
      {/* 
        Tela de Galeria de Receitas (Principal)
        - É a tela onde o usuário visualiza, edita e apaga as receitas (CRUD).
      */}
      <Stack.Screen
        name="RecipeGallery"
        component={RecipeGalleryScreen}
        options={{
          title: 'Galeria de Receitas',
          // Adiciona o botão de menu sanduíche na tela principal do Stack.
          headerLeft: () => <MenuButton />,
        }}
      />
    </Stack.Navigator>
  );
}
