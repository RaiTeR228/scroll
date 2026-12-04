import { useState } from 'react'
// import { Route, Routes } from 'react-router'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <nav>
          <a href="#start">стартт</a>
          <a href="#galary">галерея</a>
          <a href="#contact">Контакты</a>
        </nav>
      </header>
      <main>

        <section>
          <a href="/main">Сайт</a>
          {/* <Route path="/about" element={<main />} /> */}
        </section>

        <section id='start'>
          <h1>Заголовок сайта</h1>
        </section>
        <section id='galary'>
          <h2>галерея</h2>
          <button>кнопка</button>
        </section>
        <section id='contact'>
          <h2>галерея</h2>
        </section>
      </main>

      <footer>

      </footer>
    </>
  )
}

export default App
