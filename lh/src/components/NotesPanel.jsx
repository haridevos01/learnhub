import { useState } from "react";
import {useDispatch} from "react-redux" ;
import {addNote} from "../redux/userSlice";

export default function NotesPanel({courseId,lessonId,notes=[]} ){
    const dispatch = useDispatch();
    const [text,setText]=useState("");

    const save = () => {
        if(!text.trim()) return;
        dispatch(addNote({courseId,lessonId,text}));
        setText("");

    };

    return(
        <div className="p-2 border rounded bg-white">
            <div className="font-semibold mb-2">Notes</div>
            <textarea value={text} onChange={e=>setText(e.target.value)} 
            className="w-full p-2 border rounded" rows={4}/>
        <div className="mt-2 flex justify-between items-center">
            <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">
                Save note</button>
            <div className="text-sm text-gray-500">{notes.length}saved</div>

        </div>
        
        </div>
    )
}