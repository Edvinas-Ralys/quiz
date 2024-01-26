import "./Style/App.scss"
import "./Style/button.scss"
import axios from "axios"
import Top from "./Components/Top"
import QuizList from "./Components/QuizList"

function App() {




  const token = `DHR25ydrTbGGGxwWNC4IujZgEVNrNDsNKk5Ba2HB`
  const reqCategory = category => {
    axios
      .get(`https://quizapi.io/api/v1/questions`, {
        params: {
          apiKey: `DHR25ydrTbGGGxwWNC4IujZgEVNrNDsNKk5Ba2HB`,
          // category: `Linux`,
          tags:`JavaScript`
        },
      })
      .then(res => {
        console.log(res.data)
      })
  }


  return (
    <div className="main">
      <Top />
      <QuizList />
      <button onClick={reqCategory}>Require</button>
    </div>
  )
}

export default App
