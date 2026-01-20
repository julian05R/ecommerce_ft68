import { IloginProps, IRegisterProps } from "@/types/types";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function register (userData: IRegisterProps) {
    try{
        const response = await fetch(`${API_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
    }); 
    alert("usuario registrado con exito");
} catch(error: any){
        alert("fallo al registrar el usuario");
        throw new Error (error);
    }
};

export async function Login (userData: IloginProps) {
    try{
        const response = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
    });
    if (!response.ok) {
        throw new Error('Error en la autenticación');
    }else{
        const parsedResponse = await response.json();
        alert("usuario logueado con exito");
        return parsedResponse;
    }

    
} catch(error: any){
        alert("fallo al loguear el usuario");
        throw new Error (error);
    }
};


