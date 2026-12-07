import React from "react";
import { useSelector } from "react-redux";
import {useEffect} from "react";
import {FaTimes} from "react-icons/fa";
import Auth from "../pages/Auth";

function AuthModel({onClose}){
    const {userData} = useSelector((state)=>state.user);

    useEffect(()=>{
        if(userData)
        {
            onClose();
        }
    }, [userData, onClose]);

    return(
        <div className="fixed inset-0 bg-black/10 backdrop-blur-sm px-4 flex items-center justify-center z-[999] px-4">   
         
         <div className="relative w-full max-w-md"> 
            <button className="absolute top-8 right-5 text-gray-800 hover:text-black text-xl">
                <FaTimes size={19} onClick={onClose}/>
            </button>
            <Auth isModel={true}/>
         </div>

        </div>
    )
}

export default AuthModel