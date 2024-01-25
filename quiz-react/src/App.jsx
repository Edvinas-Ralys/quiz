import "./Style/App.css"
import axios from "axios"

function App() {
  const token = `DHR25ydrTbGGGxwWNC4IujZgEVNrNDsNKk5Ba2HB`
  const config = {
    header: {
      Authorization: `${token}`,
    },
  }

  const request = _ => {
    axios
      .get(`https://quizapi.io/api/v1/questions`, {
        params: {
          apiKey: `DHR25ydrTbGGGxwWNC4IujZgEVNrNDsNKk5Ba2HB`,
          limit: `10`,
        },
      })
      .then(res => console.log(res))
  }

  return <div className="main"></div>
}

export default App
