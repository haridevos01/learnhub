import { useEffect, useState } from "react";


export default function useDarkMode(initial = false){
    const [isDark,setIsDark]=useState(()=>{
        const saved = localStorage.getItem("prolearn_theme");
        if(saved) return saved === "dark";
        return initial;
    });

    useEffect(()=>{
        localStorage.setItem("prolearn_theme",isDark?"dark":"light");
    },[isDark])


const toggle = () => setIsDark(d=>!d);
return [isDark,toggle,setIsDark];

}