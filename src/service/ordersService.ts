import { IProduct } from "@/types/types";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function createOrder(token:string, products:number[]) {
    try {
    const response = await fetch (`${API_URL}/orders` ,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: token

        },
        body: JSON.stringify({products})
    })
        alert("orden creada con exito");
        return response.json();
    }  catch (error: any) {
        alert("error al crear la orden");
        throw new Error(error);
    }
};

export async function getOrders(token:string) {
    try {
    const response = await fetch (`${API_URL}/user/orders` ,{
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: token

        },
        
    })
        return response.json();
    }  catch (error: any) {
        alert("fallo al obtener las ordenes");
        throw new Error(error);
    }
};
