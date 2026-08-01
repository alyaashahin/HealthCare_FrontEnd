import axios from "axios";
import type { ApiError } from "../types/api.types";
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<ApiError>(error)) {
    const data = error.response?.data;
    if (data && "error" in data) return data.error.message;
    if (data && "message" in data) return data.message;
    return error.message || "Request failed";
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong";
};
