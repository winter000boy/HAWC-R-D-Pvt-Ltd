export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    createdAt: string;
    updatedAt: string;
}

export interface Teacher {
    id: number;
    user: User;
    universityName: string;
    gender: string;
    yearJoined: number;
    createdAt: string;
    updatedAt: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    universityName: string;
    gender: string;
    yearJoined: number;
}

export interface AuthResponse {
    token: string;
    email: string;
}
