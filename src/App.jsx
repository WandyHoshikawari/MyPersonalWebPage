import { BrowserRouter, Route, Routes } from 'react-router'
import Index from './views/Index/index'
import AboutMe from './views/AboutMe/aboutme'
import ArtWork from './views/ArtWork/artwork'
import Links from './views/Links/links'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />}/>
          <Route path="/aboutme" element={<AboutMe />}/>
          <Route path="/artwork" element={<ArtWork />}/>
          <Route path="/links" element={<Links />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
