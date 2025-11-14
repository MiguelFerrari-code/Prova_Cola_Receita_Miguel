// src/screens/RecipeFormScreen.tsx
// Tela de Cadastro/Edição de Receita: Permite inserir nome e tirar/selecionar foto.

import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Button, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  TextInput, 
  Image,
  ScrollView // Adicionado para evitar problemas de layout em telas menores
} from 'react-native';
// Importa componentes de câmera e galeria
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker'; 
import { Ionicons } from '@expo/vector-icons'; 

// Importa tipagem e repositório
import { TabProps } from '../navigation/types'; 
import { InMemoryRecipeRepository } from '../repositories/InMemoryRecipeRepository';

const recipeRepository = InMemoryRecipeRepository.getInstance();

// Tipagem da tela: Recebe parâmetros opcionais para edição
type Props = TabProps<'RecipeForm'>; 

/**
 * Componente da tela de Cadastro/Edição de Receita.
 * @param {Props} { navigation, route } - Props de navegação.
 */
export default function RecipeFormScreen({ navigation, route }: Props) {
  // Parâmetros de rota para o caso de Edição (se vierem da Galeria)
  const { recipeId, initialName, initialPhotoUri } = route.params || {};
  const isEditing = !!recipeId; // Flag para saber se estamos editando

  // --- ESTADOS ---
  const [name, setName] = useState(initialName || ''); // Nome da receita
  const [photoUri, setPhotoUri] = useState(initialPhotoUri || ''); // URI da foto
  const [isCameraActive, setIsCameraActive] = useState(false); // Controla se a câmera está aberta
  const [facing, setFacing] = useState<'front' | 'back'>('back'); // Câmera frontal/traseira
  const [flash, setFlash] = useState<'off' | 'on' | 'auto'>('off'); // Flash
  
  // Permissões
  const [permission, requestPermission] = useCameraPermissions();
  const [galleryPermission, requestGalleryPermission] = ImagePicker.useMediaLibraryPermissions();
  const cameraRef = useRef<CameraView>(null);

  // --- LÓGICA DE PERMISSÃO ---
  useEffect(() => {
    // Solicita permissão da galeria ao montar
    if (!galleryPermission?.granted) {
      requestGalleryPermission();
    }
  }, [galleryPermission, requestGalleryPermission]);

  // --- FUNÇÕES DE CÂMERA ---

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        // Tira a foto
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.5, shutterSound:false });
        if (photo) {
          setPhotoUri(photo.uri); // Define a URI da foto no estado do formulário
          setIsCameraActive(false); // Volta para o formulário
        }
      } catch (e) {
        console.error(e);
        Alert.alert('Erro', 'Não foi possível tirar a foto.');
      }
    }
  };

  const onFlipCamera = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const onToggleFlash = () => {
    if (flash === 'off') setFlash('on');
    else if (flash === 'on') setFlash('auto');
    else setFlash('off');
  };

  // --- FUNÇÕES DE GALERIA ---

  const pickImage = async () => {
    if (!galleryPermission?.granted) {
      Alert.alert('Permissão Necessária', 'Precisamos de permissão para acessar a galeria.');
      return;
    }
    
    // Abre a galeria para seleção de imagem
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  // --- FUNÇÃO CRUD (CREATE/UPDATE) ---

  const handleSaveRecipe = async () => {
    // Validação básica
    if (!name.trim()) {
      Alert.alert('Erro', 'O nome da receita é obrigatório.');
      return;
    }
    if (!photoUri) {
      Alert.alert('Erro', 'A foto da receita é obrigatória.');
      return;
    }

    try {
      if (isEditing && recipeId) {
        // UPDATE: Atualiza a receita existente
        await recipeRepository.updateRecipe(recipeId, { name, photoUri });
        Alert.alert('Sucesso', 'Receita atualizada com sucesso!');
      } else {
        // CREATE: Cria uma nova receita
        await recipeRepository.addRecipe(name, photoUri);
        Alert.alert('Sucesso', 'Receita cadastrada com sucesso!');
      }
      
      // Volta para a galeria após salvar
      // Agora, navegamos para a rota 'RecipeGallery' que está no Tab Navigator.
      // O DrawerNavigator (pai) irá manter o Tab Navigator visível.
      navigation.navigate('RecipeGallery'); 
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar a receita.');
    }
  };

  // --- RENDERIZAÇÃO ---

  if (isCameraActive) {
    // Renderiza a Câmera
    if (!permission?.granted) {
      // Tela de permissão da câmera
      return (
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Precisamos de permissão para usar a câmera.</Text>
          <Button onPress={requestPermission} title="Conceder Permissão" color="#1E90FF" />
          <Button onPress={() => setIsCameraActive(false)} title="Voltar ao Formulário" color="#FF3B30" />
        </View>
      );
    }

    // Tela da Câmera
    return (
      <View style={styles.cameraContainer}>
        <CameraView 
          style={styles.camera} 
          ref={cameraRef}
          facing={facing} 
          flash={flash}   
        />
        {/* Controles do Topo (Flash e Virar Câmera) */}
        <View style={styles.topOverlayContainer}>
          <TouchableOpacity style={styles.iconButtonTop} onPress={onToggleFlash}>
            <Ionicons 
              name={flash === 'on' ? 'flash' : (flash === 'auto' ? 'flash-outline' : 'flash-off')} 
              size={28} 
              color="white" 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButtonTop} onPress={onFlipCamera}>
            <Ionicons name="camera-reverse" size={28} color="white" />
          </TouchableOpacity>
        </View>
        {/* Controles da Base (Disparo e Voltar) */}
        <View style={styles.bottomOverlayContainer}>
          <TouchableOpacity style={styles.shutterButton} onPress={takePicture}>
            <View style={styles.shutterInnerCircle} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.backButton} onPress={() => setIsCameraActive(false)}>
            <Ionicons name="close-circle" size={40} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Renderiza o Formulário de Receita
  return (
    <ScrollView contentContainerStyle={styles.formContainer}>
      <Text style={styles.title}>{isEditing ? 'Editar Receita' : 'Nova Receita'}</Text>
      
      {/* Campo de Nome da Receita */}
      <TextInput
        style={styles.input}
        placeholder="Nome da Receita"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.photoSection}>
        <Text style={styles.subtitle}>Foto da Receita:</Text>
        {/* Pré-visualização da Foto */}
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photoPreview} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.placeholderText}>Nenhuma foto selecionada</Text>
          </View>
        )}
        
        {/* Botões de Ação para Foto */}
        <View style={styles.photoButtons}>
          <TouchableOpacity style={styles.photoButton} onPress={() => setIsCameraActive(true)}>
            <Ionicons name="camera" size={24} color="white" />
            <Text style={styles.buttonText}>Tirar Foto</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
            <Ionicons name="images" size={24} color="white" />
            <Text style={styles.buttonText}>Galeria</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Botão de Salvar (CREATE/UPDATE) */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSaveRecipe}>
        <Text style={styles.saveButtonText}>{isEditing ? 'Salvar Alterações' : 'Cadastrar Receita'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// --- ESTILOS ---

const styles = StyleSheet.create({
  // Estilos do Formulário
  formContainer: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#555',
  },
  photoPreview: {
    width: 250,
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#1E90FF',
  },
  photoPlaceholder: {
    width: 250,
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#aaa',
  },
  placeholderText: {
    color: '#888',
    fontStyle: 'italic',
  },
  photoButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  photoButton: {
    flexDirection: 'row',
    backgroundColor: '#1E90FF',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: '45%',
  },
  buttonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#3CB371',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Estilos da Câmera
  cameraContainer: { 
    flex: 1, 
    justifyContent: 'center',
    backgroundColor: 'black', 
  },
  camera: {
    flex: 1, 
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  permissionText: {
    marginBottom: 10,
    fontSize: 16,
  },
  topOverlayContainer: {
    position: 'absolute',
    top: 40, 
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10, 
  },
  bottomOverlayContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  iconButtonTop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
  },
  shutterButton: {
    width: 80,
    height: 80,
    borderRadius: 40, 
    backgroundColor: 'transparent',
    borderWidth: 5,
    borderColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
  },
  shutterInnerCircle: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: 'white',
  },
  backButton: {
    position: 'absolute',
    left: 30,
  }
});
