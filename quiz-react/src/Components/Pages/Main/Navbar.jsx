import { Link, Route, Routes } from "react-router-dom"
import App from "../../../App"
import QuizList from "./QuizList"
import { useContext } from 'react'
import { QuizInformation } from '../../../assets/Context/QuizContext'


function Navbar() {

  const {setQuizToDisplay} = useContext(QuizInformation)

  return (
    <div className="nav-bar">
      <div className="nav-content">
        <Link to="/" element={<QuizList />}>
          <div className="title" onClick={_=>setQuizToDisplay(null)}>Quiz Time</div>
        </Link>

        <div className="navigation">
          <div className="nav-item about">About</div>
          <div className="nav-item log-in">Login</div>
          <div className="nav-item sign-up">Sign-up</div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
