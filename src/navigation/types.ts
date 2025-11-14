// src/navigation/types.ts
// Define as tipagens para as rotas e props de navegação.

import { StackScreenProps } from '@react-navigation/stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useNavigation as useDefaultNavigation } from '@react-navigation/native';

// Parâmetros comuns para as telas (Receita)
type CommonScreenParams = {
  // Rota para o formulário de cadastro/edição de receita
  RecipeForm: { 
    recipeId?: string; 
    initialName?: string; 
    initialPhotoUri?: string; 
  } | undefined;
  // Rota para a galeria de receitas
  RecipeGallery: undefined;
};

// Tipagem para o Stack Navigator
export type RootStackParamList = CommonScreenParams;

export type StackProps<T extends keyof RootStackParamList> = StackScreenProps<
  RootStackParamList,
  T
>;

// Tipagem para o Tab Navigator
export type RootTabParamList = {
  RecipeForm: { 
    recipeId?: string; 
    initialName?: string; 
    initialPhotoUri?: string; 
  } | undefined;
  RecipeGallery: undefined;
};

export type TabProps<T extends keyof RootTabParamList> = BottomTabScreenProps<
  RootTabParamList,
  T
>;

// Tipagem para o Drawer Navigator
export type RootDrawerParamList = {
  // Rota principal que aninha o Tab Navigator
  MainTabs: undefined; 
  // Rotas diretas que podem ser acessadas pelo Drawer (opcional, mas mantidas para o requisito)
  RecipeForm: { 
    recipeId?: string; 
    initialName?: string; 
    initialPhotoUri?: string; 
  } | undefined;
  RecipeGallery: undefined;
};

export type DrawerProps<T extends keyof RootDrawerParamList> = DrawerScreenProps<
  RootDrawerParamList,
  T
>;

// Hook de navegação customizado (mantido para compatibilidade)
export const useNavigation = () => {
  return useDefaultNavigation<StackScreenProps<RootStackParamList>['navigation']>();
};
