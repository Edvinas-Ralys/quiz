import React, { useContext, useEffect, useState } from "react"
import { QuizInformation } from "../../../assets/Context/QuizContext"

function QuizDisplay() {
  const { quizToDisplay, setCurrentQuiz, currentQuiz } = useContext(QuizInformation)
  const [questionNumber, setQuestionNumber] = useState(1)

  const cycleQuestions = _ => {
    if (questionNumber !== quizToDisplay.length) {
      setQuestionNumber(prev => ++prev)
    } else {
      console.log(`Finish`)
    }
  }
  const handleRadioButton = key => {
    console.log(key)
    currentQuiz.filter(item =>
      item.id === quizToDisplay[questionNumber - 1].id
    ).length === 0 && setCurrentQuiz(`lol`)
  }

  useEffect(_=>{
    console.log(quizToDisplay)
  }, [quizToDisplay])

  return (
    <>
      {quizToDisplay === null ? (
        <div>Loading...</div>
      ) : (
        <div className="quiz-display">
          {questionNumber}/{quizToDisplay.length}
          <div className="question">{quizToDisplay[questionNumber - 1].question}</div>
          <div className="answers">
            {Object.keys(quizToDisplay[questionNumber - 1].answers).map(
              (key, i) =>
                quizToDisplay[questionNumber - 1].answers[key] !== null && (
                  <label key={i} htmlFor="answer-opt">
                    <input
                      type="radio"
                      value={key}
                      name="answer-opt"
                      onClick={_ => handleRadioButton(key)}
                    />
                    {quizToDisplay[questionNumber - 1].answers[key]}
                  </label>
                )
            )}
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
