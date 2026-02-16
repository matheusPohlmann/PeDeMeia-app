export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterRequest {
  email: string;
  senha: string;
  nomeCompleto: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  nomeCompleto: string;
  tutorialConcluido: boolean;
}
