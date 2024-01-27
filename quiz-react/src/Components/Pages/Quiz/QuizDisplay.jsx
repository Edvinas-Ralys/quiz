import React, { useContext, useState } from "react"
import { QuizInformation } from "../../../assets/Context/QuizContext"

function QuizDisplay() {
  const { quizToDisplay } = useContext(QuizInformation)
  const [questionNumber, setQuestionNumber] = useState(1)

  return (
    <>
      {quizToDisplay === null ? (
        <div>Loading...</div>
      ) : (
        <div className="quiz-display">
          {questionNumber}/{quizToDisplay.length}
          <div className="question">{quizToDisplay[questionNumber - 1].question}</div>
          {questionNumber > 1 && (
            <button onClick={_ => setQuestionNumber(prev => --prev)}>Prev</button>
          )}
          <button onClick={_ => setQuestionNumber(prev => ++prev)}>
            {questionNumber === quizToDisplay.length ? `Submit` : `Next`}
          </button>
        </div>
      )}
    </>
  )
}

export default QuizDisplay
