import React,{useState} from 'react'
import Navbar from './components/Navbar'
import UserForm from './components/UserForm'
import Usercard from './components/Usercard';
import { nanoid } from 'nanoid';


const App = () => {
  const [user,setUser]=useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const [toggle,setToggle]=useState(true);



  // This function is for deletion
  const deleteCard=(id)=>{
     let leftCards= user.filter((elem)=>{
            return elem.id!=id;
      })
      setUser(leftCards);
      localStorage.setItem("users",JSON.stringify(leftCards));
  }

  return (
    <div>
    <Navbar setToggle={setToggle}/>
      {
      toggle?
      <>
      <div className='flex gap-[20px] m-[14px] rounded'>
      {user.map((elem)=>{
        return <Usercard key={user.id} user={elem} deleteCard={deleteCard}/>
      })}
      </div>
      </>
      : <div className='h-screen flex items-center justify-center'>
              <UserForm setUser={setUser} setToggle={setToggle} user={user}/>
     
          </div>
      }
      
    </div>
  )
}

export default App
