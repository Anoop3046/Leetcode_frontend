import {Routes, Route, Navigate} from "react-router"
import Homepage from "./pages/Homepage"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import {checkAuth} from './authSlice.js'
import {useSelector, useDispatch} from 'react-redux'
import {useEffect} from 'react'

function App(){

  const {isAuthenticated} = useSelector((state)=>state.auth);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(checkAuth())
  },[dispatch])


   return (
    <>
    <Routes>
      <Route path='/' element={isAuthenticated?<Homepage></Homepage>:<Navigate to='/signup'></Navigate>}></Route>
      <Route path='/login' element={isAuthenticated?<Navigate to='/'/>:<Login></Login>}></Route>
      <Route path='/signup' element={isAuthenticated?<Navigate to='/'/>:<Signup></Signup>}></Route>
    </Routes>
    
    </>
   )
  }

export default App;
