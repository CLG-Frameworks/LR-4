import {useState} from "react";
import "./App.css"

import questionsSet from "./data/data"
import Question from "./components/Question.jsx";


function App() {

    const [questions, setQuestions] = useState(questionsSet);

    return (
        <main>
            <div className="container">
                <h3>
                    Questions and answers
                </h3>
                <section className="info">
                    {questions.map((question) => {
                        return <Question key={question.id} {...question} />
                    })}
                </section>
            </div>
        </main>
    )
}

export default App
