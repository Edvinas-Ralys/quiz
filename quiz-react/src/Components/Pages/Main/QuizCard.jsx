import { useContext } from "react"
import { Link, Route, Routes} from "react-router-dom"
import { QuizInformation } from "../../../assets/Context/QuizContext"
import QuizDisplay from "../Quiz/QuizDisplay"


function QuizCard({ quiz }) {
  const { setQuizInfo, quizInfo } = useContext(QuizInformation)

  return (

    <>
        <div className="quiz-card">
      <div className="content">
        <div className="main-cont">
          <div className="quiz-logo">{quiz.logo}</div>
          <div className="title">{quiz.type}</div>
          <div className="questions">Total questions: {quiz.number}</div>
          <button
            className="small"
            onClick={_ => setQuizInfo(prev => ({ ...prev, type: quiz.type }))}
          >
            Select
          </button>
        </div>
        {quizInfo.type === quiz.type && (
          <div className="second-cont">
            <div className="inputs dif">
              <label htmlFor="difuculty">Dificulty:</label>
              <select
                name=""
                id="difuculty"
                onChange={e => setQuizInfo(prev => ({ ...prev, dificulty: e.target.value }))}
              >
                <option value="">Random</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div className="inputs limit">
              <label htmlFor="questions">Questions:</label>
              <input
                type="number"
                value={quizInfo.limit}
                onChange={e => setQuizInfo(prev => ({ ...prev, limit: e.target.value }))}
              />
            </div>
            <div className="buttons">
              <button
                onClick={_ =>
                  setQuizInfo(prev => ({ ...prev, type: ``, dificulty: ``, limit: `` }))
                }
              >
                Cancel
              </button>
              <Link to="/quiz"><button>Start</button></Link>


            </div>
          </div>
        )}
      </div>
    </div>


    </>

  )
}

export default QuizCard
