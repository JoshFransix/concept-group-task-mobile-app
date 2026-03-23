import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import useStore from "../store";

export interface TaskProps {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export default function Task({ userId, id, title, completed }: TaskProps) {
  const toggleComplete = () => {
    useStore.setState({
      tasks: useStore
        .getState()
        .tasks.map((t) => (t.id === id ? { ...t, completed: !completed } : t)),
    });
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-3 flex-row items-start border border-gray-200"
      onPress={toggleComplete}
      activeOpacity={0.7}
    >
      <View className="w-6 h-6 rounded border-2 border-gray-300 mr-3 mt-0.5 justify-center items-center">
        {completed && <View className="w-3.5 h-3.5 rounded-sm bg-green-500" />}
      </View>

      <View className="flex-1">
        <Text
          className={`text-base font-semibold mb-2 ${
            completed ? "line-through text-gray-400" : "text-gray-900"
          }`}
          numberOfLines={2}
        >
          {title}
        </Text>

        <View className="flex-row items-center justify-between">
          <Text className="text-sm text-gray-500">User: {userId}</Text>
          <View
            className={`px-2 py-1 rounded ${
              completed ? "bg-green-100" : "bg-gray-100"
            }`}
          >
            <Text
              className={`text-xs font-medium ${
                completed ? "text-green-700" : "text-gray-600"
              }`}
            >
              {completed ? "Completed" : "Pending"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
