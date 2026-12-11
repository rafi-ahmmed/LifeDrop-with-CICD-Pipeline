import { ofetch } from "ofetch";
import { toast } from "@/components/ui/toast";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const apiClient = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",
  async onResponseError({ response }) {
    if (response.status === 0 || !response._data) {
      toast.add({
        title: "Server Connection Error",
        description: "The backend server is currently offline.",
        type: "error",
      });
    }
  },
});

export default apiClient;
