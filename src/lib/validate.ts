import {ILoginErrors, IloginProps, IRegisterErrors, IRegisterProps } from "@/types/types";

export const validateFormLogin = (values: IloginProps) =>{
    const erros: ILoginErrors = {};
        if(!values.email){
            erros.email = "Required email";

        }else if
        (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)){
            erros.email = "Invalid email address";
        } else if(!values.password){
            erros.password = "Required password";
        } else if(values.password.length < 6){
            erros.password = "Password must be at least 6 characters";
        }


        return erros;
};


export const validateFormRegister = (values: IRegisterProps) =>{
    const erros: IRegisterErrors= {};
        if(!values.email){
            erros.email = "Required email";

        }else if
        (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)){
            erros.email = "Invalid email address";
        } else if(!values.password){
            erros.password = "Required password";
        } else if(values.password.length < 6){
            erros.password = "Password must be at least 6 characters";
        }else if(!values.name){
            erros.name = "Required name";
        } else if(!values.address){
            erros.address = "Required address";
        } else if(!values.phone){
            erros.phone = "Required phone";
        }


        return erros;
};