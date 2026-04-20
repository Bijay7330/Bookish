import React from 'react'
import Home from './Pages/Home'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Course from './Pages/Course'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import About from './Pages/About'
import Cart from './Pages/Cart'
import { useAuth } from './context/authProvider'
import PublicRoute from './route/PublicRoute'
import ProtectedRoute from './route/ProtectedRoute' 



const App = () => {
  const { authUser, setAuthUser } = useAuth();

  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to={authUser ? "/Home" : "/Login"} />} />
        <Route path='/Home' element={authUser ? <Home /> : <Navigate to='/Login' />} />
        <Route path='/Course' element={authUser ? <Course /> : <Navigate to='/Login' />} />
        <Route path='/Contact' element={authUser ? <Contact /> : <Navigate to='/Login' />} />
        <Route path='/Cart' element={authUser ? <Cart /> : <Navigate to='/Login' />} />
        {/* <Route path='/Login' element={<Login />} />
        <Route path='/SignUp' element={<SignUp />} /> */}
        <Route path='/About' element={authUser ? <About /> : <Navigate to='/Login' />} />

        <Route path='/Login' element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path='/SignUp' element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        } />
      </Routes>
    </div>
  )
}

export default App

