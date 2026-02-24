
import { useState } from 'react'
import './App.css'

function App() {
  const [mode, setMode] = useState("light")
  const [modal,setModal] = useState(false)
  return (
    <div className={mode == "dark" ? "app active" : "app"}>
      <header>
        <nav>
          <div className="container">
            <div className="logo">
              LaptopShop
            </div>
            <ul>
              <li><a href="">home</a></li>
              <li><a href="">home</a></li>
              <li><a href="">home</a></li>
              <li><a href="">home</a></li>
            </ul>
            <div className="btns">
              <button onClick={() => {
                if(mode == "dark") {
                  setMode("light")
                } else{
                  setMode("dark")
                }
              }}>darkMode</button>
              <button onClick={() => {
                setModal(true)
              }}>login</button>
            </div>
          </div>
        </nav>
        <div className="hero">
          <div className="container">
            <div className="info">
              <h1>Lorem, ipsum dolor.</h1>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sunt architecto distinctio nihil labore est aliquid aut voluptates optio rem atque eum a ullam, sit corporis alias molestias libero odio quam.</p>
              <h5>2121$</h5>
              <button>sotib olish</button>
            </div><div className="imgs">
              <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha" alt="" />
            </div>
          </div>
        </div>
      </header>
      {
        modal? <div className="modal">
        <div className="modalInfo">
          <h1>modal</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur harum beatae nulla aliquam non error dolor iusto voluptas omnis dolore asperiores optio sapiente nam, cumque voluptatibus corporis perferendis, corrupti eaque.</p>
          <button onClick={ () => {
              setModal(false)
          }}>exit</button>
        </div>
      </div>:""
      }
     
   
    </div>
     
  )
}

export default App

