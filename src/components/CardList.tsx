import { getProductsDB } from "@/service/productService";
import Card from "./Card";
import Link from "next/link";

const CardList = async () => {
    const productsDB = await getProductsDB();
    
    return ( 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header Section */}
            <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Nuestros Productos
                </h2>
                <p className="text-gray-600">
                    Descubre nuestra colección de productos premium
                </p>
            </div>

            {/* Grid de productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {productsDB.map((product) => {
                    return (
                        <Link 
                            href={`/product/${product.id}`} 
                            key={product.id}
                            className="group transition-transform duration-300 hover:scale-105"
                        >
                            <Card {...product} />
                        </Link>
                    )
                })}
            </div>

            {/* Empty State */}
            {productsDB.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                        No hay productos disponibles en este momento
                    </p>
                </div>
            )}
        </div>
    )
}

export default CardList;