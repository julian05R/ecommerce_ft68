"use client"
import { IProduct } from "@/types/types";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/service/ordersService";
import Link from "next/link";

const CartView = () => {
    const {userData} = useAuth();
    const [cart, setCart ] = useState<IProduct[]>([]);
    const [totalCart, setTotalCart] = useState<number>(0);
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart") || "[]")
        if(storedCart) {
            let totalPrice = 0;
            storedCart.map((item: IProduct) => {
                totalPrice = totalPrice + item.price;
            })
            setTotalCart (totalPrice);
            setCart(storedCart);
        }
    }, [])

    const handleCheckout = async () => {
        if(userData?.token){
            const idProducts = cart?.map((product) => product.id) ?? [];
            await createOrder(userData.token, idProducts)
            localStorage.setItem ("cart","[]");
            setCart ([]);
            setTotalCart (0);

        }

        const handleRemoveItem = (productId: number) => {
            const updatedCart = cart.filter((item) => item.id !== productId);
            localStorage.setItem("cart", JSON.stringify (updatedCart));
            setCart (updatedCart);
            
            const newTotal = updatedCart.reduce((total, item) => total + item.price, 0);
            setTotalCart (newTotal);
        }
    }
    const handleRemoveItem = (productId: number) => {
        const updatedCart = cart.filter((item) => item.id !== productId);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        setCart(updatedCart);
        
        const newTotal = updatedCart.reduce((total, item) => total + item.price, 0);
        setTotalCart(newTotal);
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Carrito de compras
                </h1>
                <p className="text-gray-600 mt-2">
                    {cart.length > 0 ? `${cart.length} producto${cart.length > 1 ? 's' : ''} en tu carrito` : 'Tu carrito está vacío'}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <div className="lg:col-span-2">
                    {cart?.length ? (
                        <div className="space-y-4">
                            {cart.map((product) => (
                                <div 
                                    key={product.id}
                                    className="bg-white rounded-xl shadow-md p-6 flex items-center gap-6 hover:shadow-lg transition-shadow duration-200"
                                >
                                    <Link href={`/product/${product.id}`}>
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                            <img 
                                                src={product.image} 
                                                alt={product.name}
                                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                            />
                                        </div>
                                    </Link>
                                    <div className="flex-1">
                                        <Link href={`/product/${product.id}`}>
                                            <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600 transition-colors">
                                                {product.name}
                                            </h3>
                                        </Link>
                                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <p className="text-blue-600 font-bold text-xl mt-2">
                                            ${product.price}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveItem(product.id)}
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors duration-200"
                                        title="Eliminar del carrito"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow-md p-12 text-center">
                            <div className="text-6xl mb-4">🛒</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Tu carrito está vacío
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Agrega productos para comenzar tu compra
                            </p>
                            <Link 
                                href="/"
                                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                            >
                                Ir a la tienda
                            </Link>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">
                            Resumen de compra
                        </h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span className="font-medium">${totalCart.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Envío</span>
                                <span className="font-medium text-green-600">Gratis</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4">
                                <div className="flex justify-between text-lg font-bold text-gray-900">
                                    <span>Total</span>
                                    <span className="text-blue-600">${totalCart.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleCheckout}
                            disabled={cart.length === 0 || !userData?.token}
                            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400"
                        >
                            {!userData?.token ? 'Inicia sesión para comprar' : 'Finalizar compra'}
                        </button>

                        {!userData?.token && (
                            <p className="text-sm text-gray-500 text-center mt-4">
                                <Link href="/login" className="text-blue-600 font-medium hover:underline">
                                    Inicia sesión
                                </Link>
                                {' '}para continuar
                            </p>
                        )}

                        <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                            <div className="flex items-center text-sm text-gray-600">
                                <span className="mr-2">✅</span>
                                <span>Envío gratis en todos los pedidos</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <span className="mr-2">🔒</span>
                                <span>Pago 100% seguro</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <span className="mr-2">↩️</span>
                                <span>Devolución en 30 días</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartView;