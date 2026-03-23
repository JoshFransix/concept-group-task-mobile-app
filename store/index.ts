import { create } from "zustand";
import { TaskProps } from "../components/Task";

export interface Store {
  tasks: TaskProps[];
  isLoading: boolean;
  setTasks: (tasks: TaskProps[]) => void;
}

const useStore = create<Store>((set) => ({
  tasks: [],
  isLoading: false,
  setTasks: (tasks: TaskProps[]) => set({ tasks }),
}));

export default useStore;
