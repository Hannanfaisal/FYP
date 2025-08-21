

import React, { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import ClipLoader from "react-spinners/ClipLoader";

const Registeration = () => {

    // update the comments again for testing commits
    //Update the comments in new branch 
    const [name,setName] = useState("")
    const [cnic, setCNIC] = useState("")
    const [gender, setGender ] = useState("")
    const [age,setAge] = useState("")
    const [city, setCity] = useState("")
    const [photo, setPhoto] = useState("")

    const [loader, setLoader] = useState(false)


    const notifySuccess = (message) =>{
        toast.success(message)
    }

    const notifyError = (message) =>{
        toast.error(message);
    }

   

    const uploadPhoto = (e) =>{
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
          setPhoto(reader.result);
        };
    }



    const register = async () => {

        setLoader(true)
        try {
            if(!name || !cnic || !gender || !age || !city || !photo){
                notifyError("Enter all fields")
                setLoader(false)
                return;
            }

            if(cnic.includes('-')){
                notifyError("Enter without dashes")
                setLoader(false);
                return;
            }

       

            let response = await axios.post("http://localhost:5000/register",{
                'name': name,
                'cnic': cnic,
                'photo': photo,
                'gender': gender,
                'age': age,
                'city': city
            })
            

            console.log(response.status)
            if(response.status == 201){
                notifySuccess("Registered")
                setLoader(false)

                document.getElementById('name').value = ''
                 document.getElementById('cnic').value = ''
                   document.getElementById('age').value = ''
                    document.getElementById('city').value = ''
                   document.getElementById('photo').value = ''
                    document.getElementById('gender').value = ''
            

                setName('')
                setCNIC('')
                setAge('')
                setCity('')
                setGender('')
                setPhoto('')
            }
         
            else{

                notifyError("Something went wrong")
                setLoader(false)
                console.log(response.status)
            }
        } catch (error) {
            if (error.response.status === 409) {
                notifyError("CNIC already registered");
                setLoader(false)
            } else {
                notifyError(error.message);
                setLoader(false)
            }
           
        }
    }

    

  return (
    <div className='bg-green-700 h-[100vh] p-6  '>
        <div className='header flex  items-center gap-1'>
            <img width={50} src='logo.png'/>
            <h1 className='font-bold text-xl text-white'>DIGIVOTE HUB</h1>
        </div>

        <div className='w-full flex justify-center'>
            <div className='bg-slate-100 shadow-md shadow-green-900 w-1/2  mt-5 rounded-md p-5 flex flex-col justify-center items-center  '>
            <div className=''>
                <h2 className='text-xl font-bold'>REGISTRATION PORTAL</h2>
            </div>
            <div className='w-full mt-5 '>
                <div className='flex w-full gap-2'>

                <div className='mb-3 w-full'>
                    <input type='text' id='name' className='p-2 border rounded-md shadow-md w-full focus:outline-green-600 focus:shadow-none placeholder:text-slate-500' placeholder='Enter name' value={name} onChange={(e)=>setName(e.target.value)}/>   
                </div>
                <div className='mb-3 w-full'>
                    <input type='text' id='cnic' className='p-2 border rounded-md shadow-md w-full focus:outline-green-600 focus:shadow-none placeholder:text-slate-500' placeholder='Enter CNIC' value={cnic} onChange={(e)=>setCNIC(e.target.value)}/>   
                </div>
                </div>

                <div className='flex w-full gap-2'>
                
                <div className='mb-3 w-full'>
                    <input type='number' id='age' className='p-2 border rounded-md shadow-md w-full focus:outline-green-600 focus:shadow-none placeholder:text-slate-500' placeholder='Enter age' value={age} onChange={(e)=>setAge(e.target.value)}/>   
                </div>

                <div className='mb-3 w-full'>
                    <input type='text' id='city' className='p-2 border rounded-md shadow-md w-full focus:outline-green-600 focus:shadow-none placeholder:text-slate-500' placeholder='Enter city' value={city} onChange={(e)=>setCity(e.target.value)}/>   
                </div>

                </div>

                <div className='mb-3 w-full'>
                    <select id='gender' className='border shadow-md p-2 w-full rounded-md  focus:outline-green-600 focus:shadow-none' onChange={(e)=>setGender(e.target.value)}>
                        <option >Select Gender</option>
                        <option value='male'>Male</option>
                        <option value='female'>Female</option>    
                    </select>   
                </div>

              

                <div className='mb-3 flex items-center gap-5'>
                    <div className='w-[100px] h-[100px]  bg-white border-2 p-1'>
                        <img className='h-full w-full object-scale-down' src={photo != '' ? photo : 'user.png'} />
                    </div>
                    <input type='file' id='photo' className='border-2 bg-white border-slate-300 border-dashed rounded-md p-2 file:rounded-md file:border-none file:bg-slate-200 file:p-1.5 file:text-green-700' accept="image/png, image/jpeg" onChange={uploadPhoto}/>
                </div>


                <div className='mb-3 flex justify-center w-full '>
                    <button className='bg-green-700 rounded-md text-white p-2 w-1/3 font-semibold hover:bg-green-600 text-center flex justify-center' onClick={  register }> 
                    { loader ?  
                                    <ClipLoader
                                      color='white'
                                      loading={loader}
                                      cssOverride={{
                                        display: "block",
                                        margin: "0 auto",
                                        borderColor: "white",
                                      }}
                                      size={30}
                                      aria-label="Loading Spinner"
                                      data-testid="loader"
                                    /> : 'REGISTER' }</button>
                </div>
                
            </div>
        </div> 
        </div>

        <ToastContainer autoClose={1000} hideProgressBar={true} position='top-center' />
    </div>
  )
}

export default Registeration