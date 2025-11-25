import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/mockApi";


export default function QuizPage(){
    const {id} =useParams();
    const [quiz,setQuiz]=useState(null);
    const [answers,setAnswers]=useState({});
    const [score,setScore]=useState(null);


    useEffect(()=>{
        api.fetchQuiz(id).then(q=>setQuiz(q)).catch(()=>{});
    },[id]);

    if(!quiz) return <div className="container">Loading quiz...</div>
    if(!quiz.questions.length) return <div className="container">No quiz available</div>


    const submit = () => {
        let s=0;
        quiz.questions.forEach(q=>{
            if(answers[q.id]==q.answer) s++;
        });
        setScore(s);
    };


    return(
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-4">Quiz</h2>
            {quiz.questions.map(q=>(
                <div key={q.id} className="p-3 mb-3 bg-white rounded shadow">
                    <div className="font-medium">{q.question}</div>
                    <div className="mt-2 space-y-2">
                        {q.options.map((opt,i)=>(
                            <label key={i} className="block">
                                <input type="radio" name={q.id} checked={answers[q.id]==i}
                                onChange={()=> setAnswers(a=>({...a,[q.id]:i}))}/>{""}
                                {opt}
                            </label>
                        ))}
                    </div>
                    </div>
            ))}
            <div className="felx gap-2 items-center">
                <button onClick={submit} className="px-3 py-1 bg-indigo-600 text-white rounded">
                    Submit
                </button>
                {score !==null && <div className="text-sm">score: {score}/{quiz.questions.length}</div>}
            </div>
        </div>
    )
}