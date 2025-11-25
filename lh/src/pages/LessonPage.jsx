import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {useDispatch} from "react-redux";
import { recordProgress } from "../redux/userSlice";
import { markLessonComplete } from "../redux/courseSlice";
import { api } from "../api/mockApi";
import VideoPlayer from "../components/VideoPlayer";
import NotesPanel from"../components/NotesPanel";

export default function LessonPage(){
    const {id:courseId,lessonId}= useParams();
    const [lesson,setLesson]= useState(null);
    const [loading,setLoading]=useState(true);
    const dispatch = useDispatch();


    useEffect(()=>{
        setLoading(true);
        api.fetchLesson(courseId,lessonId).then(l=>{setLesson(l);
             setLoading(false);}).catch(()=> setLoading(false));
    },[courseId,lessonId]);


    const onProgress = (time,duration)=>{
        // 70% completed
        if(duration && time / duration > 0.7){
            dispatch(recordProgress({courseId,lessonId}));
            dispatch(markLessonComplete({courseId,lessonId}));
        }
    }

    if(loading) return <div className="container"> Loading lesson...</div>
    if(!lesson) return <div className="container">lesson not found</div>

    return(
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
            <div className="lg:col-span-2 space-y-4">
                <VideoPlayer src={lesson.videoUrl} title={lesson.title} onProgress={onProgress}/>
                <div className="p-3 bg-white rounded shadow">
                    <h3 className="font-semibold">lesson content</h3>
                    <p className="mt-2 text-gray-700">{lesson.content}</p>
                </div>
            </div>

            <aside className="space-y-4">
                <NotesPanel courseId={courseId} lessonId={lessonId} notes={[]}/>
                <div className="p-2 bg-white rounded shadow">
                    <h4 className="font-semibold">Resources</h4>
                    <ul className="mt-2 text-sm text-gray-600">
                        <li>Download</li>
                        <li>Exercise</li>
                    </ul>
                </div>
            </aside>
        </div>
    )
}