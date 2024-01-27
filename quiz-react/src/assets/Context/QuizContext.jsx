import { createContext, useEffect, useState } from "react"

export const QuizInformation = createContext()

export const QuizInformationProvider = ({ children }) => {
  const [quizInfo, setQuizInfo] = useState({
    type: ``,
    limit: ``,
    dificulty: ``,
  })

  useEffect(_=>{
    if(quizInfo.type === ``){
      return
    }
    console.log(quizInfo)
  }, [quizInfo])

  return(
    <QuizInformation.Provider value={{quizInfo, setQuizInfo}}>
        {children}
    </QuizInformation.Provider>
  )
}
