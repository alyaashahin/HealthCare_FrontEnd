import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type {
  LoginDto,
  LoginResponseDto,
  RegisterDto,
  RegisterResponseDto,
} from "../types/auth.types";
export const login = async (input: LoginDto) => {
  const { data } = await apiClient.post<ApiResponse<LoginResponseDto>>(
    endpoints.auth.login,
    input,
  );
  return data.data;
};
export const register = async (input: RegisterDto) => {
  const { data } = await apiClient.post<ApiResponse<RegisterResponseDto>>(
    endpoints.auth.register,
    input,
  );
  return data.data;
};
