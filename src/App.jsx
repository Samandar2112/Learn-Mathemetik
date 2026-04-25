
import React from 'react'
import bgImage from './images/tail.jpg'
import Top from './components/Top'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Algebra from './components/Algebra'
import Geometry from './components/Geometry'
import Search from './components/Search'
import Home from './components/Home'
import KvadratTenglama from './pages/KvadratTenglama'
import ChiziqliTenglama from './pages/ChiziqliTenglama'
import IrratsionalTenglama from './pages/IrratsionalTenglama'
import Funksiyalar from './pages/Funksiyalar'
import ArifmetikProgressiya from './pages/ArifmetikProgressiya'
import GeometrikProgressiya from './pages/GeometrikProgressiya'
import Hosila from './pages/Hosila'
import Integral from './pages/Integral'
import Logarifm from './pages/Logarifm'
import Trigonometriya from './pages/Trigonometriya'
import Angles from './auth2/Angles'
import Cone from './auth2/Cone'
import Cylinder from './auth2/Cylinder'
import Parallelpiped from './auth2/Parallelpiped'
import Parelelogram from './auth2/Parelelogram'
import Pyramid from './auth2/Pyramid'
import Quadrilaterals from './auth2/Quadrilaterals'
import Rhombus from './auth2/Rhombus'
import Trapezoid from './auth2/Trapezoid'
import Triangles from './auth2/Triangles'
import ScrollToTop from './components/ScrollToTop'
function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Top />
      <Navbar />

      

      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path="/algebra" element={<Algebra />} />
        <Route path="/geometry" element={<Geometry />} />
        <Route path="/search" element={<Search />} />
        <Route path='/kvadratTenglama' element={<KvadratTenglama />}></Route>
        <Route path='/chiziqliTenglama' element={ <ChiziqliTenglama />}></Route>
        <Route path='/irratsionalTenglama' element={<IrratsionalTenglama />}></Route>
        <Route path='/funksiyalar' element={ <Funksiyalar />}></Route>
        <Route path='/arifmetikProgressiya' element={ <ArifmetikProgressiya />}></Route>
        <Route path='/geometrikProgressiya' element={<GeometrikProgressiya />}></Route>
        <Route path='/hosila' element={<Hosila />}></Route>
        <Route path='/integral' element={<Integral />}></Route>
        <Route path='/logarifm' element={ <Logarifm />}></Route>
        <Route path='/trigonometriya' element={ <Trigonometriya />}></Route>
        <Route path='/angles' element={<Angles />}></Route>
        <Route path='/cone' element={<Cone />}></Route>
        <Route path='/cylinder' element={<Cylinder />}></Route>
        <Route path='/parallelpiped' element={   <Parallelpiped  />}></Route>
        <Route path='/parelelogram' element={<Parelelogram />}></Route>
        <Route path='/pyramid' element={ <Pyramid />}></Route>
        <Route path='/quadrilaterals' element={<Quadrilaterals />}></Route>
        <Route path='/rhombus' element={<Rhombus />}></Route>
        <Route path='/trapezoid' element={<Trapezoid />}></Route>
        <Route path='/triangles' element={<Triangles />}></Route>
      </Routes>
     
     <ScrollToTop />
    </div>
  )
}

export default App


