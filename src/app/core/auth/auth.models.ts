export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

/** Respuesta esperada de POST {apiUrl}/auth/login. Ajustar al contrato del backend. */
export interface LoginResponse {
  access: string;
  user: User;
}

export interface Session {
  token: string;
  user: User;
}
