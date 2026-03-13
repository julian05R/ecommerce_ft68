    "use client"
    import { IProduct } from "@/types/types";
    import { useAuth } from "@/context/AuthContext";
    import { useRouter } from "next/navigation";
    import Link from "next/link";

    const CardWithButton: React.FC<IProduct> = ({name, id, image, description, stock, price}) => {
        const router = useRouter();
        const {userData} = useAuth();
        
        const handleAddToCart = (e: React.MouseEvent) => {
            e.preventDefault(); 
            
            if(userData?.token){
                const cart = JSON.parse(localStorage.getItem("cart") || "[]");
                const productExists = cart.find((item: IProduct) => item.id === id);
                
                if (productExists) {
                    alert("El producto ya está en el carrito");
                } else {
                    cart.push({ id, name, image, description, stock, price });
                    localStorage.setItem("cart", JSON.stringify(cart));
                    alert("Producto añadido al carrito");
                }
            } else {
                alert("Inicia sesión para añadir productos al carrito");
                router.push('/login');
            }
        }

        return (
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Link href={`/product/${id}`}>
                    <div className="relative h-48 bg-gray-100">
                        <img 
                            src={image} 
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-4">
                        <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
                            {name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {description}
                        </p>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl font-bold text-blue-600">
                                ${price}
                            </span>
                            <span className="text-sm text-gray-500">
                                Stock: {stock}
                            </span>
                        </div>
                    </div>
                </Link>
                
                <div className="px-4 pb-4">
                    <button
                        onClick={handleAddToCart}
                        disabled={stock === 0}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {stock === 0 ? 'Agotado' : '🛒 Agregar'}
                    </button>
                </div>
            </div>
        )
    }

    export default CardWithButton;