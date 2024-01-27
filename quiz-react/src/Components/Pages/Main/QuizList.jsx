import React from "react"
import { categories } from "../../Categories/categories"
import QuizCard from "./QuizCard"

function QuizList() {
  return (
    <div className="quiz-list">
      {categories.map((item, i) => (
        <QuizCard key={i} quiz={item} />
      ))}
    </div>
  )
}

export default QuizList
