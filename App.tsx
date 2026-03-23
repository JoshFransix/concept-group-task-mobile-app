import "./global.css";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import Task from "./components/Task";
import useStore from "./store";
import { fetchTasks } from "./utils/axios";

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [currentPage] = useState(1);
  const storeTasks = useStore((state) => state.tasks);
  const isLoading = useStore((state) => state.isLoading);

  const filteredTasks = storeTasks.filter((task) =>
    task.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  const tasksPerPage = 15;
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;
  const currentTasks = filteredTasks.slice(startIndex, endIndex);

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />

      <View className="bg-white py-5 px-5 border-b border-gray-200">
        <Text className="text-2xl font-semibold text-gray-900">Task Manager</Text>
      </View>

      <View className="flex-1 px-4">
        <TextInput
          className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-base mt-4 mb-4"
          placeholder="Search tasks..."
          value={searchText}
          onChangeText={setSearchText}
        />

        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#3b82f6" />
          </View>
        ) : (
          <>
            <FlatList
              data={currentTasks}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <Task {...item} />}
              contentContainerStyle={{ paddingBottom: 20 }}
              ListEmptyComponent={
                <Text className="text-center text-gray-500 text-base mt-10">
                  No tasks found
                </Text>
              }
            />

            {totalPages > 1 && (
              <View className="bg-white py-3 px-4 border-t border-gray-200">
                <Text className="text-center text-gray-500 text-sm">
                  Page {currentPage} of {totalPages} • Showing {startIndex + 1}-
                  {Math.min(endIndex, filteredTasks.length)} of{" "}
                  {filteredTasks.length}
                </Text>
              </View>
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 16,
    marginTop: 40,
  },
  pagination: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  pageInfo: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 14,
  },
});
