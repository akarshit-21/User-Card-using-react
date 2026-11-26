import { nanoid } from 'nanoid';
import React from 'react'
import { useForm } from 'react-hook-form';


const UserForm = ({setUser,setToggle,user}) => {
const{
    register,
    reset,
    handleSubmit,
    formState:{errors}
    
}=useForm({
    mode:"onChange"
});

// console.log(errors);

const submit=(data)=>{
    console.log(data);
    let ids=nanoid();
    let temp=[...user,{...data,id:ids}]
    setUser(temp);
    localStorage.setItem("users",JSON.stringify(temp))
    setToggle(prev=>!prev)
}

  return (
    <div className="w-[450px] ">
        <form className="flex flex-col text-white border border-solid border-red-300 rounded-lg gap-[20px] p-[20px]"
            onSubmit={handleSubmit(submit)}
        >
      
      <input {...register('name',{
        required:"Name is required"
      })}
      placeholder='Name'></input>

       {errors.name && <p>{errors.name.message}</p> }
      
      
      <input {...register('email',{
        required:"Email is required",
        pattern:{
            value: /^\S+@\S+\.\S+$/,
            message:"Invalid Email"
        }
      })}
      placeholder='Email'></input>

      {errors.email && <p>{errors.email.message}</p> }


      <input {...register('password',{
        required:"Password is required",
        pattern:{
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
             message: "Password must contain uppercase, lowercase and a number"
            }

      })} type="password" placeholder='Password'></input>

      {errors.password && <p>{errors.password.message}</p> }

      <input {...register("image",{
        required:"Image url is rquired"
        // pattern:{
        //   value:/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i,
        //   message:"Enter valid image url"
        // }
      })} placeholder="Image url" type="url"></input>

      {errors.image &&<p>{errors.image.message}</p>}

      <button>Submit</button>
      </form>
    </div>
  )
}

export default UserForm
