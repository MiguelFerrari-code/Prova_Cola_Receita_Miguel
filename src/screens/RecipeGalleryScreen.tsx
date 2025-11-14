// src/screens/RecipeGalleryScreen.tsx
// Tela de Galeria de Receitas: Exibe todas as receitas cadastradas (READ) e permite Edição/Exclusão (UPDATE/DELETE).

// Importa o repositório e a interface de Receita
import { InMemoryRecipeRepository } from '../repositories/InMemoryRecipeRepository'; 
import { Recipe } from '../repositories/IRecipeRepository';
const recipeRepository = InMemoryRecipeRepository.getInstance();

import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  Alert, 
  FlatList, 
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';



// Define o tipo de Props que esta tela receberá.
// Usamos a tipagem do Tab Navigator, pois agora ele é o pai direto.
import { TabProps } from '../navigation/types';
type Props = TabProps<'RecipeGallery'>;

// Calcula o tamanho das colunas para um layout responsivo de 2 colunas
const { width } = Dimensions.get('window');
const numColumns = 2;
const tileSize = width / numColumns - 20; // 20 de padding total

/**
 * Componente da tela de Galeria de Receitas.
 * @param {Props} { navigation } - Props de navegação do React Navigation.
 */
export default function RecipeGalleryScreen({ navigation }: Props) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  // Função para carregar as receitas do repositório (READ).
  const loadRecipes = useCallback(async () => {
    try {
      const allRecipes = await recipeRepository.getAllRecipes();
      setRecipes(allRecipes);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível carregar as receitas.');
    }
  }, []);

  // useEffect para carregar as receitas sempre que a tela focar (útil após salvar/editar/excluir).
  useEffect(() => {
    // Adiciona um listener para recarregar as receitas ao focar na tela
    const unsubscribe = navigation.addListener('focus', loadRecipes);
    loadRecipes();
    return unsubscribe; // Limpa o listener ao desmontar.
  }, [loadRecipes, navigation]);

  // --- FUNÇÕES CRUD ---

  // UPDATE: Navega para a tela de formulário com os dados da receita para edição.
  const handleEditRecipe = (recipe: Recipe) => {
    // Navega para a rota 'RecipeForm' (que é a tela de cadastro/edição)
    // O navigate precisa ser forçado para a tipagem correta, pois estamos em um Tab Navigator
    // que está dentro de um Drawer Navigator.
    (navigation as any).navigate('RecipeForm', {
      recipeId: recipe.id,
      initialName: recipe.name,
      initialPhotoUri: recipe.photoUri,
    });
  };

  // DELETE: Remove uma receita do repositório.
  const handleDeleteRecipe = (recipeId: string, recipeName: string) => {
    Alert.alert(
      "Excluir Receita",
      `Tem certeza que deseja remover a receita "${recipeName}" permanentemente?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: async () => {
            try {
              await recipeRepository.deleteRecipe(recipeId);
              // Recarrega a lista após a exclusão.
              loadRecipes();
              Alert.alert('Sucesso', 'Receita removida.');
            } catch (error) {
              console.error(error);
              Alert.alert('Erro', 'Não foi possível remover a receita.');
            }
          }
        }
      ]
    );
  };

  // Renderiza um item da lista (Receita).
  const renderRecipeItem = ({ item }: { item: Recipe }) => (
    <View style={styles.recipeTile}>
      {/* Imagem da Receita */}
      <Image source={{ uri: item.photoUri }} style={styles.recipeImage} />
      {/* Nome da Receita */}
      <Text style={styles.recipeName} numberOfLines={1}>{item.name}</Text>
      
      {/* Botões de Ação */}
      <View style={styles.actionsContainer}>
        {/* Botão de Edição (UPDATE) */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#FFC107' }]}
          onPress={() => handleEditRecipe(item)}
        >
          <Ionicons name="create-outline" size={20} color="white" />
        </TouchableOpacity>
        
        {/* Botão de Exclusão (DELETE) */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#DC3545' }]}
          onPress={() => handleDeleteRecipe(item.id, item.name)}
        >
          <Ionicons name="trash-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // --- RENDERIZAÇÃO ---
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Receitas Cadastradas</Text>
      
      {recipes.length > 0 ? (
        // Lista de Receitas
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          renderItem={renderRecipeItem}
          numColumns={numColumns} // Exibe em 2 colunas
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        // Mensagem de lista vazia
        <View style={styles.emptyContainer}>
          <Ionicons name="book-outline" size={50} color="#ccc" />
          <Text style={styles.emptyText}>Nenhuma receita cadastrada ainda.</Text>
          <Text style={styles.emptyText}>Use o menu para ir para a tela de Cadastro.</Text>
        </View>
      )}
    </View>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 10,
    backgroundColor: '#f0f0f0' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    color: '#333',
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  recipeTile: {
    width: tileSize,
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recipeImage: {
    width: '100%',
    height: tileSize * 0.8, // Proporção para a imagem
    resizeMode: 'cover',
  },
  recipeName: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 8,
    textAlign: 'center',
    color: '#333',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  actionButton: {
    padding: 5,
    borderRadius: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    marginTop: 10,
    textAlign: 'center',
  }
});
