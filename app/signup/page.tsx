
"use client"

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function Signup(){
    const router = useRouter()
    const [username, setUsername] = useState(" ");
    const [password, setPassword] = useState(" ");
    return <div>
        <div className="w-screen h-screen flex flex-col justify-center items-center">
                <input className="border-1 p-2 bg-white text-black" type="text" placeholder="username" onChange={(e)=>{
                    setUsername(e.target.value);
                }}/>
                
                <input className="border-1 p-2 bg-white text-black" type="password" placeholder="password" onChange={(e)=>{
                    setPassword(e.target.value)
                }}/>
                
                <button className="border-1 p-2" onClick={ async ()=>{
                    // await fetch('http://localhost:3000/api/v1/user',{
                    //     method:'POST',
                    //     body:JSON.stringify({
                    //         username,
                    //         password
                    //     })
                    // })
                    // router.push("/signin")
                    await axios.post('http://localhost:3000/api/v1/user',{
                        username,
                        password
                    })
                    router.push("/signin");
                }}>Signup</button>
        </div>
    </div>
}