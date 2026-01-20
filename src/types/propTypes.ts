import { promises } from "dns";

export interface IProductDetailPageProps {
    params: Promise <{ productID: string }>;
}