"use client"

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext"
import { getOrders } from "@/service/ordersService";
import { IOrder } from "@/types/types";


const  OrdersView = () => {
    const {userData} = useAuth();
    const [orders, setOrders] = useState<IOrder[]> ();
    const handleGetOrders = async () => {
        if(userData?.token){
            const orders = await getOrders (userData.token);
            setOrders(orders);
        }
    }
    useEffect (() => {
        handleGetOrders();
    }, [userData]);


    return(
        <div>
            {
                orders ?.length ?
                orders.map ((order) => {
                    return (
                        <div key={order.id}>
                            <p>Orden : N° {order.id}</p>
                            <p>Estado {order.status === "approved" ? "Aprobado" : "Rechazado" }</p>
                            <p>Fecha: {new Date (order.date).toLocaleDateString()}</p>
                            <p>Productos :</p>
                            {
                                order.products.map ((product) => {
                                    return (
                                        <div key={product.id}>
                                            <p>{product.name} - ${product.price}</p>
                                        </div>
                                    )
                                })
                            }
                        </div>   
                    )
                }) : (
                    <div> No tienes ordenes creadas</div>
                )
            }
        </div>
    )
}
    
export default OrdersView