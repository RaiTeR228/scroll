import { useState } from 'react'
import './Main.css'

function Main() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <nav>
        

          <a href="#start">Price</a>
          <a href="#galary">Blog</a>
          <a href="#contact">Discord</a>
          <a href="#contact">Login</a>
        </nav>
      </header>
      <main>
        <section id='start' className='head_word'>
          <h1>AI Anime Art & Stories</h1>
        </section>
      </main>

      <footer>

      </footer>
    </>
  )
}
