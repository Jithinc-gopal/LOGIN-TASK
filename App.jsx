import './App.css'
import { Routes,Route } from 'react-router-dom'
import Login from './Login'
import Register from './Registration'
import Home from './Homepage'


function App() {


  return (
    <Routes>
      <Route path='/' element={<Register/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/Home' element={<Home/>}></Route>
    </Routes>
  )
}

export default App
