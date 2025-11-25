import { useEffect, useState,useRef } from "react";

export default function VideoPlayer({src,title,onProgress}){
    const VideoRef =useRef();
    const [playing,setPlaying]=useState(false);

    useEffect(()=>{
        if(!VideoRef.current) return;
        const v =VideoRef.current;
        const handler = () =>{
            onProgress && onProgress(v.currentTime,v.duration);

        }
        v.addEventListener("timeupdate",handler);
        return () => v.removeEventListener("timeupdate",handler);

    },[onProgress]);

    const toggle =()=>{
        if(!VideoRef.current) return;
        if(VideoRef.current.paused){
            VideoRef.current.play();
            setPlaying(true);
        }else{
            VideoRef.current.pause();
            setPlaying(false)
        }
    }

    return(
        <div>
            <div className="mb-3 text-sm text-gray-500">{title}

            </div>
            <video ref={VideoRef} controls width="100%" src={src}/>
            <div className="mt-2">
                <button onClick={toggle} className="px-3 py-1 bg-indigo-600 text-white-rounde">
                    {playing?"pause":"play"}
                </button>
            </div>
        </div>
    )
}