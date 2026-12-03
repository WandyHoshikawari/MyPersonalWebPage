import { BrowserRouter, Route, Routes } from 'react-router'
import Index from './views/index'
import AboutMe from './views/aboutme'
import Links from './views/links'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />}/>
          <Route path="/aboutme" element={<AboutMe />}/>
          <Route path="/links" element={<Links />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
