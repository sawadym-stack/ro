import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Navbar from './components/Navbar'
import OrderSummary from './components/OrderSummary'
import "./App.css"
import NoMatch from './components/NoMatch'
import Products from './components/Products'
import FeaturedProducts from './components/FeaturedProducts'
import NewProducts from './components/NewProducts'
import Users from './components/Users'
import UserDetails from './components/UserDetails'
import Admin from './components/Admin'
import Profile from './components/Profile'
import Login from './components/Login'
import { AuthProvider } from './components/auth'
import RequireAuth from './components/RequireAuth'

function App() {
  return (
    <div>
      <AuthProvider>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}> </Route>
        <Route path='about' element={<About/>}> </Route>
        <Route path='order-summary' element={<OrderSummary/>}></Route>
        <Route path='*' element={<NoMatch/>}></Route>
        <Route path='products' element={<Products/>}>
           <Route index element={<FeaturedProducts/>}/>
           <Route path='featured'element={<FeaturedProducts/>}></Route>
           <Route path='new' element={<NewProducts/>}></Route>
        </Route>
        <Route path='users' element={<Users/>}>
           <Route path=':userId' element={<UserDetails/>}></Route>
           <Route path='admin' element={<Admin/>}></Route>
        </Route>
        <Route path='profile' element={<RequireAuth><Profile/></RequireAuth>}></Route>
        <Route path='login' element={<Login/>}></Route>
      </Routes>
      </AuthProvider>
    </div>
    
  )
}

export default App
