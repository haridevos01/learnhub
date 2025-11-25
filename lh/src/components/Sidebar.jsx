import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="w-64 p-4 hidden md:block bg-blue-600">
            <nav className="space-y-2">
                <Link 
                    to="/" 
                    className="block p-3 rounded hover:bg-blue-500 text-white"
                >
                    Home
                </Link>

                <Link 
                    to="/profile" 
                    className="block p-3 rounded hover:bg-blue-500 text-white"
                >
                    Profile
                </Link>

                <Link 
                    to="/settings" 
                    className="block p-3 rounded hover:bg-blue-500 text-white"
                >
                    Settings
                </Link>
            </nav>
        </aside>
    );
}
