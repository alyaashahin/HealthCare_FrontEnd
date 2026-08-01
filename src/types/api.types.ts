export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
}
export interface StructuredApiError {
  success: false;
  error: { code?: string; message: string };
}
export interface SimpleApiError {
  success: false;
  message: string;
}
export type ApiError = StructuredApiError | SimpleApiError;
