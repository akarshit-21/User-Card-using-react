import React from 'react'

const Usercard = ({user,deleteCard}) => {
  
  return (
    <div className="flex flex-col gap-[10px] text-[15px] text-white">
      <div>
        <img className="w-[180px] rounded-2xl" src={user.image}/>
        </div>
        <div>
          <p>Name-{user.name}</p>
          <p>Email-{user.email}</p>
        </div>
        <div className="flex justify-between">
          <button className='bg-yellow-400 px-[18px] py-[6px] rounded-3xl'>Update</button>
          <button className='bg-red-500 px-[18px] py-[6px] rounded-3xl'
            onClick={()=>{
              deleteCard(user.id);
            }}
          >Delete</button>
        </div>
    </div>
  )
}

export default Usercard
