import { IProduct } from "@/types/types"

const Card: React.FC<IProduct> =({name, price, image}) =>{
    return(
        <div className="flex-col min-w-75 min-h-75 flex items-center justify-center p-4">
            <h2>{name}</h2>
            <img className="h-auto w-full max-w-40" src={image} alt="Imagen del producto" />
            <p>precio :${price}</p>
        </div>
    )
}

export default Card;