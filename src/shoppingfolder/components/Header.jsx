import React from 'react'

const Header = () => {
  return (
    <div className="headerSection">
     <div className="left">
        <div className="title">Shopping Mall</div>
     </div>
     <div className="center">
        <ul>
            <li>Women</li>
            <li>Men</li>
            <li>Children</li>
            <li>Beauty</li>    
        </ul>
       <div className="search">
            <input type="text" placeholder="Search products..." />
            <button>Search</button>
       </div>

     </div>
     <div className="right">
        <div className="signin">
            Sign In / Sign Up

        </div>
        <div className="cart">
            Cart (0)    
        </div>

     </div>

    </div>
  )
}

export default Header
