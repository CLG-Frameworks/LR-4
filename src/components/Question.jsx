import {useState} from "react";
import {AiOutlineMinus, AiOutlinePlus} from "react-icons/ai";


const Question = ({title, info}) => {

    const [showInfo, setShowInfo] = useState(false);

    return (
        <article className="question">
            <header>
                <h4>{title}</h4>
                <button className="btn" onClick={()=>setShowInfo(!showInfo)}>
                    {showInfo ? <AiOutlineMinus /> : <AiOutlinePlus />}
                </button>
            </header>
            <div className={`answer ${showInfo ? "open" : ""}`}>
                <div className="answer-inner">
                    <p>{info}</p>
                </div>
            </div>
        </article>
    )
}

export default Question;