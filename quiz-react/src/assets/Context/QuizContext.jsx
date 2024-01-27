import { createContext, useEffect, useState } from "react"
import axios from "axios"

export const QuizInformation = createContext()

export const QuizInformationProvider = ({ children }) => {
  const token = `C8UiogfYl5uaGlHYiCpQkgmD8ljoGET5Df2bFPoa`
  const [quizInfo, setQuizInfo] = useState({
    type: ``,
    limit: ``,
    dificulty: ``,
  })
  const [quizToDisplay, setQuizToDisplay] = useState(null)
  const [currentQuiz, setCurrentQuiz] = useState([])

  const startQuiz = _ => {
    axios
      .get("https://quizapi.io/api/v1/questions", {
        params: {
          apiKey: token,
          limit: quizInfo.limit,
          tags: quizInfo.type,
          difficulty: quizInfo.dificulty,
        },
      })
      .then(res => {
        console.log(res.data)
        setQuizToDisplay(res.data)
      })
  }

  useEffect(
    _ => {
      if (quizInfo.type === ``) {
        return
      }
      console.log(quizInfo)
    },
    [quizInfo]
  )

  return (
    <QuizInformation.Provider
      value={{ quizInfo, setQuizInfo, startQuiz, quizToDisplay, setQuizToDisplay, currentQuiz, setCurrentQuiz }}
    >
      {children}
    </QuizInformation.Provider>
  )
}
