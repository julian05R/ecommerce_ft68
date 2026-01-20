
export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

export interface IloginProps {
  email: string;
  password: string;
}

export interface ILoginErrors {
  email?: string;
  password?: string;
}

export interface IRegisterProps{
  email:string
  password:string
  name:string
  address:string
  phone:string
}

export interface IRegisterErrors{
  email?:string
  password?:string
  name?:string
  address?:string
  phone?:string
}

export interface IUserSession {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    address: string;
    phone: string;
    orders:[];
  };
} 

export interface IOrder {
  date: Date;
  id: number;
  status: string;
  products: IProduct[];
  total: number;
}