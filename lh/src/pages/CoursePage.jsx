import { Link, useParams } from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import { useEffect } from "react";
import { fetchCourse } from "../redux/courseSlice";
import { enrollCourse } from "../redux/userSlice";

export default function CoursePage(){
    const {id} =useParams();
    const dispatch=useDispatch();
    const {selected,status}=useSelector(s=>s.courses);
    const user =useSelector(s=>s.user.profile);

    useEffect(()=>{
        dispatch(fetchCourse(id));
    },[id,dispatch]);

    if(status === "loading" || !selected) return <div className="container">
        Loading Course...
    </div>

    const enrolled = user.enrolled.includes(selected.id)

    return(
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
            <div className="flex items-start gap-6">
                <img src={selected.thumbnail} alt="" className="w-96 h-48 object-cover rounded"/>
                <div>
                    <h2 className="text-2xl font-semibold">{selected.title}</h2>
                    <p className="mt-2 text-gray-600">{selected.description}</p>
                    <div className="mt-4 flex gap-2">
                        <button onClick={()=> dispatch(enrollCourse(selected.id))}
                        className="px-3 py-1 bg-indigo-600 text-white rounded">
                            {enrolled?"Enrolled":"Enroll"}
                        </button>
                        <Link to={`/course/${selected.id}/lesson/${selected.lessons[0].id}`}>
                        Start Lesson
                        </Link>
                        <Link to={`/course/${selected.id}/quiz/`} className="px-3 py-1 bg-gray-200 rounded">
                        Take Quiz
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold">Lessons</h3>
                    <ul className="mt-2 space-y-2">
                        {selected.lessons.map(l=>(
                            <li key={l.id}
                            className="p-3 bg-white rounded shadow flex justify-between items-center">
                                <div>
                                    <Link to={`course/${selected.id}/lesson/${l.id}`}
                                    className="font-medium">{l.title}</Link>
                                    <div className="text-sm text-gray-500">{l.duration}</div>
                                </div>
                                <div>
                                    <Link to={`/course/${selected.id}/lesson/${l.id}`}
                                    className="px-2 py-1 bg-indigo text-white rounded">Open</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <aside className="p-3 bg-white rounded shadow">
                    <h4 className="font-semibold">Course stats</h4>
                    <div className="mt-2 text-sm text-gray-600">Lessons:{selected.lessons.length}</div>
                </aside>
            </div>
        </div>
    )
}