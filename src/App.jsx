import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductList from './ProductList'
import Header from './component/Header'
import Home from './component/Home'
import { Route, Routes } from 'react-router-dom'
import { ModelContext } from './Context/ContextData'


function App() {
  const [count, setCount] = useState(0)
  const [firstName,setFirstName] = useState(""); 
  const [secondname, setSecondName] = useState("");
  const [phone, setPhone] = useState("");
 const increment=()=>{
  console.log("sadf")
    setCount(count +1)
  }

  const saveData = (e) =>{
      e.preventDefault(); // Prevent default form submission
    if(!firstName){
     alert("Please Enter fist name")
     return
    }
    if(!secondname){
     alert("Please Enter second nffame")
     return
    }
    if(!phone){
     alert("Please Enter phone")
     return
    }

    console.log({firstName, secondname, phone})
  }

  return (
  
     <div className='max-w-7xl mx-auto bg-gray-100 font-sans'>
         <Home/>      
    </div>
 
  )
}

export default App
