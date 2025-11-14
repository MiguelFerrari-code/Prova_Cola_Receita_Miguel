// src/repositories/IRecipeRepository.ts
// Define a estrutura de dados para uma Receita e a interface do Repositório.

/**
 * Interface que representa uma Receita.
 * @property {string} id - Identificador único da receita.
 * @property {string} name - Nome da receita.
 * @property {string} photoUri - URI da foto da receita.
 */
export interface Recipe {
  id: string;
  name: string;
  photoUri: string;
}

/**
 * Interface para o Repositório de Receitas (CRUD).
 * Define os métodos que a implementação do repositório deve ter.
 */
export interface IRecipeRepository {
  /**
   * CREATE: Adiciona uma nova receita.
   * @param {string} name - Nome da receita.
   * @param {string} photoUri - URI da foto.
   * @returns {Promise<Recipe>} - A receita criada.
   */
  addRecipe(name: string, photoUri: string): Promise<Recipe>;

  /**
   * READ: Obtém todas as receitas.
   * @returns {Promise<Recipe[]>} - Lista de todas as receitas.
   */
  getAllRecipes(): Promise<Recipe[]>;

  /**
   * READ: Obtém uma receita pelo ID.
   * @param {string} id - ID da receita.
   * @returns {Promise<Recipe | undefined>} - A receita ou undefined se não encontrada.
   */
  getRecipeById(id: string): Promise<Recipe | undefined>;

  /**
   * UPDATE: Atualiza o nome e/ou a foto de uma receita.
   * @param {string} id - ID da receita a ser atualizada.
   * @param {Partial<Omit<Recipe, 'id'>>} updates - Objeto com as propriedades a serem atualizadas.
   * @returns {Promise<Recipe>} - A receita atualizada.
   */
  updateRecipe(id: string, updates: Partial<Omit<Recipe, 'id'>>): Promise<Recipe>;

  /**
   * DELETE: Remove uma receita pelo ID.
   * @param {string} id - ID da receita a ser removida.
   * @returns {Promise<void>}
   */
  deleteRecipe(id: string): Promise<void>;
}
