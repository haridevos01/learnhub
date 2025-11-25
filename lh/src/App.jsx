
import Sidebar from "./components/Sidebar"
import './App.css'
import { useTheme } from './context/ThemeContext'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import CoursePage from "./pages/CoursePage"
import LessonPage from './pages/LessonPage';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import QuizPage from './pages/QuizPage';
function App() {

  const {state} = useTheme();

  return(
    <Router>
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
        <Sidebar/>
        <main className='container'>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/course/:id" element={<CoursePage/>}/>
            <Route path="/course/:id/lesson/:lessonId" element={<LessonPage/>}/>
            <Route path="/course/:id/quiz" element={<QuizPage/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/settings" element={<Settings/>}/>
            <Route path="*" element={<div>Not found</div>}/>
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
