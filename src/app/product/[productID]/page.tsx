import { getProductByID } from "@/service/productService";
import { IProductDetailPageProps } from "@/types/propTypes";
import ProductDetailView from "@/ui/productDetailView";



const productDetailPage: React.FC<IProductDetailPageProps> = async ({params}) => {
    const {productID} =  await params;
    const productDetail = await getProductByID(productID);

    return (
        <ProductDetailView {...productDetail}/>
    )
}

    export default productDetailPage;