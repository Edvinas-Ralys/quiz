import React, { useContext, useState } from "react"
import { QuizInformation } from "../../../assets/Context/QuizContext"

function QuizDisplay() {
  const { quizToDisplay } = useContext(QuizInformation)
  const [questionNumber, setQuestionNumber] = useState(1)
  const cycleQuestions = _ => {
    if (questionNumber !== quizToDisplay.length) {
      setQuestionNumber(prev => ++prev)
    } else {
      console.log(`Finish`)
    }
  }

  return (
    <>
      {quizToDisplay === null ? (
        <div>Loading...</div>
      ) : (
        <div className="quiz-display">
          {questionNumber}/{quizToDisplay.length}
          <div className="question">{quizToDisplay[questionNumber - 1].question}</div>
          <div className="answers">
            {Object.keys(quizToDisplay[questionNumber - 1].answers).map((key, i) => (
              <div key={i}>{quizToDisplay[questionNumber - 1].answers[key]}</div>
            ))}
          </div>
          {questionNumber > 1 && (
            <button onClick={_ => setQuestionNumber(prev => --prev)}>Prev</button>
          )}
          <button onClick={cycleQuestions}>
            {questionNumber === quizToDisplay.length ? `Submit` : `Next`}
          </button>
        </div>
      )}
    </>
  )
}

export default QuizDisplay
