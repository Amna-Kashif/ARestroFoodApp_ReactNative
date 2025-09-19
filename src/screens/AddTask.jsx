import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';

const AddTaskScreen = ({ route, navigation }) => {
  const [task, setTask] = useState('');

  const addTask = () => {
    if (task.trim()) {
      const { onAddTask } = route.params;
      onAddTask?.(task); 

      Alert.alert('Success', 'Task added successfully!');
      setTask('');
      navigation.goBack();
    } else {
      Alert.alert('Error', 'Please enter a task!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Task</Text>

      <TextInput
        placeholder="Type your task here"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />

      <View style={styles.button}>
        <Button title="Add Task" color="purple" onPress={addTask} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: 'purple', textAlign: 'center' },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 15,
    borderRadius: 6,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    marginTop: 10,
  },
});

export default AddTaskScreen;
