import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import axios from "axios";

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [id, setId] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const API = "http://localhost:5144/api/Task";

  // GET ALL TASKS
  const loadTasks = async () => {
    try {
      const res = await axios.get(API);
      setTasks(res.data);
    } catch (err) {
      console.log("Error loading tasks", err);
    }
  };

  // CREATE / UPDATE
  const handleSubmit = async () => {
    try {
      if (id === 0) {
        await axios.post(API, {
          title,
          description,
          completed: false,
        });
      } else {
        await axios.put(`${API}/${id}`, {
          title,
          description,
        });
      }

      clearForm();
      loadTasks();
    } catch (err) {
      console.log("Submit error", err);
    }
  };

  // DELETE
  const deleteTask = async (taskId: number) => {
    try {
      await axios.delete(`${API}/${taskId}`);
      loadTasks();
    } catch (err) {
      console.log("Delete error", err);
    }
  };

  // PATCH COMPLETE
  const toggleCompleted = async (task: Task) => {
    try {
      await axios.patch(`${API}/${task.id}`, !task.completed);
      loadTasks();
    } catch (err) {
      console.log("Patch error", err);
    }
  };

  // EDIT
  const editTask = (task: Task) => {
    setId(task.id);
    setTitle(task.title);
    setDescription(task.description);
  };

  // CLEAR FORM
  const clearForm = () => {
    setId(0);
    setTitle("");
    setDescription("");
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task CRUD</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <Button
        title={id === 0 ? "Add Task" : "Update Task"}
        onPress={handleSubmit}
      />

      <View style={{ marginVertical: 10 }}>
        <Button title="Clear" onPress={clearForm} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>
              {item.title} - {item.description}
            </Text>

            <Text>
              Status: {item.completed ? "Done" : "Not Done"}
            </Text>

            <View style={styles.row}>
              <TouchableOpacity onPress={() => editTask(item)}>
                <Text style={styles.edit}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => toggleCompleted(item)}>
                <Text style={styles.complete}>
                  {item.completed ? "Undo" : "Complete"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  edit: {
    color: "blue",
    fontWeight: "bold",
  },
  complete: {
    color: "green",
    fontWeight: "bold",
  },
  delete: {
    color: "red",
    fontWeight: "bold",
  },
});