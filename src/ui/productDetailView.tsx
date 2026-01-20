"use client"
import { IProduct } from "@/types/types";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const ProductDetailView: React.FC<IProduct> = ({name, id, image, description, stock, price}) => {
    const router = useRouter ()
    const {userData} = useAuth();
    const handleAddToCart = () => {
        if(userData?.token){
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const productExists = cart.find((item: IProduct) => item.id === id);
        if (productExists) {
            alert("El producto ya está en el carrito");
            
        }else{
            cart.push({
            id, name, image, description, stock, price
        });
        localStorage.setItem("cart", JSON.stringify(cart));
            alert("producto añadido al carrito");

            }
        } else {
            alert("incia sesion para añadir productos al carrito");
            router.push('/login');
        }
    }

return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="flex items-center justify-center">
                    <div className="relative w-full h-96 lg:h-150 bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
                        <img 
                            src={image} 
                            alt={name} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-6">
                    <h1 className="text-4xl font-bold text-gray-900">
                        {name}
                    </h1>
                    <div className="flex items-center space-x-3">
                        <span className="text-4xl font-bold text-blue-600">
                            ${price}
                        </span>
                        <span className="text-sm text-gray-500">
                            USD
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {stock > 0 ? (
                            <>
                                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                                <span className="text-sm font-medium text-gray-700">
                                    En stock ({stock} disponibles)
                                </span>
                            </>
                        ) : (
                            <>
                                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                <span className="text-sm font-medium text-gray-700">
                                    Agotado
                                </span>
                            </>
                        )}
                    </div>
                    <div className="border-t border-gray-200 my-6"></div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-3">
                            Descripción
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            {description}
                        </p>
                    </div>
                    <div className="pt-6">
                        <button 
                            onClick={handleAddToCart}
                            disabled={stock === 0}
                            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 flex items-center justify-center space-x-2"
                        >
                            <span>🛒</span>
                            <span>Añadir al carrito</span>
                        </button>

                        {!userData?.token && (
                            <p className="text-sm text-gray-500 text-center mt-3">
                                Debes <span className="text-blue-600 font-medium">iniciar sesión</span> para comprar
                            </p>
                        )}
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                        <div className="text-center">
                            <div className="text-2xl mb-1">🚚</div>
                            <p className="text-xs text-gray-600">Envío gratis</p>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl mb-1">↩️</div>
                            <p className="text-xs text-gray-600">Devolución 30 días</p>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl mb-1">✅</div>
                            <p className="text-xs text-gray-600">Garantía oficial</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetailView;