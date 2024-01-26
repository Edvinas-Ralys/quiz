import React from "react"

function QuizCard({ quiz }) {
  return (
    <div className="quiz-card">
      <div className="content">
        <div className="quiz-logo">{quiz.logo}</div>
        <div className="title">{quiz.type}</div>
        <div className="questions">Total questions: {quiz.number}</div>
        <button>Take quiz</button>
      </div>
    </div>
  )
}

export default QuizCard
