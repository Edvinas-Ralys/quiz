import React from 'react'

function Navbar() {
  return (
    <div className='nav-bar'>
        <div className="nav-content">
            <div className="title">Quiz Time</div>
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
