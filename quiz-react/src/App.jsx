import "./Style/App.scss"
import "./Style/button.scss"
import axios from "axios"
import Top from "./Components/Pages/Main/Top"
import QuizList from "./Components/Pages/Main/QuizList"
import { QuizInformationProvider } from "./assets/Context/QuizContext"
import { Route, Routes } from "react-router-dom"
import QuizDisplay from "./Components/Pages/Quiz/QuizDisplay"

function App() {
  const token = `DHR25ydrTbGGGxwWNC4IujZgEVNrNDsNKk5Ba2HB`

  return (
    <div className="main">
      <QuizInformationProvider>
        <Top />
        <Routes>
          <Route path="/" element={<QuizList />} />
          <Route path="quiz" element={<QuizDisplay />} />
        </Routes>
      </QuizInformationProvider>
    </div>
  )
}

export default App
