import {useSelector} from "react-redux";
import ClassAnalytics from "../components/ClassAnalytics"
export default function Profile(){
    const user = useSelector(s=>s.user);


    return(
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
            <h1 className="text-2xl font-semibold">Profile</h1>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-white rounded shadow">
                    <h3 className="font-semibold">User</h3> 
                    <div className="mt-2">Name: {user.profile.name}</div>
                    <div>Enrolled : {user.profile.enrolled.join(", ") || "None" }</div>
                </div>

                <div className="p-3 bg-white rounded shadow">
                    <h3 className="font-semibold">Progress</h3>
                    <div className="mt-2 text-sm">{JSON.stringify(user.progress)}</div>
                </div>


            </div>
            <ClassAnalytics/>
        </div>
    )
}

