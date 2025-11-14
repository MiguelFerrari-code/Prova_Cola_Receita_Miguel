// src/repositories/InMemoryRecipeRepository.ts
// Implementação do Repositório de Receitas usando armazenamento em memória (simulação de banco de dados).

import { IRecipeRepository, Recipe } from './IRecipeRepository';

/**
 * Repositório em memória para gerenciar dados de Receitas.
 * Usa o padrão Singleton para garantir uma única instância.
 */
export class InMemoryRecipeRepository implements IRecipeRepository {
  // Simula o armazenamento de dados.
  private recipes: Recipe[] = [];
  private static instance: InMemoryRecipeRepository;

  // Construtor privado para o padrão Singleton.
  private constructor() {
    // Adiciona algumas receitas de exemplo para facilitar o teste.
    this.recipes.push({
      id: '1',
      name: 'Bolo de Cenoura',
      photoUri: 'https://via.placeholder.com/150/FF8C00/FFFFFF?text=Bolo+Cenoura',
    });
    this.recipes.push({
      id: '2',
      name: 'Feijoada Completa',
      photoUri: 'https://via.placeholder.com/150/000000/FFFFFF?text=Feijoada',
    });
  }

  /**
   * Obtém a única instância do repositório.
   */
  public static getInstance(): InMemoryRecipeRepository {
    if (!InMemoryRecipeRepository.instance) {
      InMemoryRecipeRepository.instance = new InMemoryRecipeRepository();
    }
    return InMemoryRecipeRepository.instance;
  }

  /**
   * Gera um ID simples para a nova receita.
   */
  private generateId(): string {
    return Date.now().toString();
  }

  // --- MÉTODOS CRUD ---

  /**
   * CREATE: Adiciona uma nova receita.
   */
  async addRecipe(name: string, photoUri: string): Promise<Recipe> {
    const newRecipe: Recipe = {
      id: this.generateId(),
      name,
      photoUri,
    };
    this.recipes.push(newRecipe);
    return newRecipe;
  }

  /**
   * READ: Obtém todas as receitas.
   */
  async getAllRecipes(): Promise<Recipe[]> {
    // Retorna uma cópia para evitar modificações externas diretas.
    return [...this.recipes];
  }

  /**
   * READ: Obtém uma receita pelo ID.
   */
  async getRecipeById(id: string): Promise<Recipe | undefined> {
    return this.recipes.find(recipe => recipe.id === id);
  }

  /**
   * UPDATE: Atualiza o nome e/ou a foto de uma receita.
   */
  async updateRecipe(id: string, updates: Partial<Omit<Recipe, 'id'>>): Promise<Recipe> {
    const index = this.recipes.findIndex(recipe => recipe.id === id);
    if (index === -1) {
      throw new Error(`Receita com ID ${id} não encontrada.`);
    }

    // Aplica as atualizações.
    this.recipes[index] = {
      ...this.recipes[index],
      ...updates,
    };

    return this.recipes[index];
  }

  /**
   * DELETE: Remove uma receita pelo ID.
   */
  async deleteRecipe(id: string): Promise<void> {
    const initialLength = this.recipes.length;
    this.recipes = this.recipes.filter(recipe => recipe.id !== id);
    if (this.recipes.length === initialLength) {
      throw new Error(`Receita com ID ${id} não encontrada para exclusão.`);
    }
  }
}
