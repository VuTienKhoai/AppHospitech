export interface BaseResponse {
  err: number;
  mess: string;
}
// export interface ApiResponse<T> extends BaseResponse {
//   user: T; // Dữ liệu có thể thay đổi dựa trên Generics
// }

export interface ApiResponse<T> extends BaseResponse {
  data: T;
}
export interface ResponseLoginDTO extends BaseResponse {
  access_token: string;
}
