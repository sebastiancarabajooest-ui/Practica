import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Bienvenidos a mi app</Text>
      <Text>Estoy aprendiendo React Native</Text>
      <Text>EDUAP</Text>
      <Text>MI PERFIL</Text>
        <Text>Nombre: Sebastian Carabajo</Text>
        <Text>Curso: Segundo BGU</Text>
        <Text>Especialidad: Desarrollo de Software</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}
