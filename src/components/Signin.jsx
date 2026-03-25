import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
  // declare the states here 
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  // define 3 states of hosting data 
  const [loading,setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error,setError] = useState("")
  // function to sign in the user 
  const handlesubmit = async (e)=>{
   e.preventDefault()
   setLoading("Please wait...")
  //  create a digital envelope to store user inputs 
  const formdata = new FormData()
  formdata.append("email",email)
  formdata.append("password",password)
  try {
    const response = await axios.post("http://calebmbuni.alwaysdata.net/api/signin" , formdata)
    setSuccess(response.data.message)
    setLoading("")
  } catch (error) {
     setError(error.message)
     setLoading("")
  }
  }
  return (
    <div className='justify-content-center row mt-1'>
      <div className='col-md-6 card shadow p-3'>
        <h2>Sign In</h2>
        {/* bind the two steps  */}
        <h2 className='text-warning'> {loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        <form action="" onSubmit={handlesubmit}>

        <input type="email" placeholder='Email'className='form-control' onChange={(e)=>setEmail(e.target.value)}/> <br />
        <input type="password" placeholder='Password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/> <br />
        <button type='submit' className='btn btn-primary w-100'>Sign In</button> 
        <p>Don't have an account? <Link to="/signup">Sign Up</Link> </p>
        
        </form>

      </div>
    </div>
  )
}

export default Signin