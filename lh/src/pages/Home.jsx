import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CourseCard from "../components/CourseCard/CourseCard";
import { fetchCourses } from "../redux/courseSlice";

export default function Home() {
    const dispatch = useDispatch();
    const { list, status } = useSelector(s => s.courses);

    useEffect(() => {
        dispatch(fetchCourses());
    }, [dispatch]);

    return (
        <div className=" bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold mb-6 text-gray-800">
                    Courses
                </h1>

                {status === "loading" && (
                    <div className="text-gray-600 text-lg mb-4">
                        Loading...
                    </div>
                )}

                <div className="
                    grid 
                    grid-cols-1 
                    sm:grid-cols-2 
                    lg:grid-cols-3 
                    gap-6
                ">
                    {list.map(c => (
                        <CourseCard key={c.id} course={c} />
                    ))}
                </div>

            </div>
        </div>
    );
}
