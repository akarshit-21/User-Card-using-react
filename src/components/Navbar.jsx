import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className="flex justify-between bg-black text-white items-center">
      
      <div>
        <img className="w-[70px] rounded-full display-cover" src="https://images.unsplash.com/photo-1762324858841-3ab8c2c1f383?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"></img></div>
     <div className="flex justify-between gap-[10px] items-center">
      <p>Home</p>
      <p>About Us</p>
      <p>About Us</p>
     </div>
    
    <div onClick={()=>setToggle(prev=>!prev)}>Create User</div>
    </div>
  )
}

export default Navbar
