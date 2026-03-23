import axios from "axios";
import useStore from "../store";

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchTasks = async () => {
  try {
    useStore.setState({ isLoading: true });
    const { data } = await axiosInstance.get("/todos");
    useStore.setState({ tasks: data, isLoading: false });
  } catch (error) {
    console.error("Failed to fetch tasks:", error);
    useStore.setState({ isLoading: false });
  }
};

export default axiosInstance;
