import { AuthContext } from '@/context/AuthContext'
import React, { useContext, useEffect} from 'react'
import { useRouter } from 'next/navigation'

function PerfilView() {
    const {userData} = useContext (AuthContext)
    const router = useRouter ()
    useEffect(()=>{
        if(!userData){
        router.push("/Login")

        };
    },[router, userData])
return (
    <div>
        <p>Name {userData?.user.name}</p>
        <p>email{userData?.user.name}</p>
    </div>
    
)
}

export default PerfilView