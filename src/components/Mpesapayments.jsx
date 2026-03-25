import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesapayments = () => {
  const {singleproduct} = useLocation().state || {}
  const imagepath="http://calebmbuni.alwaysdata.net/static/images/"
  // declare the states 
  const [phone,setPhone] = useState("")
  // 3 states of posting data 
  const [loading,setLoading] = useState("")
  const [success,setSuccess] = useState("")
  const [error,setError] = useState("")

  // function to make payment 
  const handlesubmit = async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    // create a digital envelope 
    const formdata = new FormData()
    formdata.append("phone",phone)
    formdata.append("amount",singleproduct.product_cost)
    try {
      const response = await axios.post("http://calebmbuni.alwaysdata.net/api/mpesa_payment",formdata)
      setSuccess(response.data.message)
      setLoading("")
    } catch (error) {
      setError(error.message)
      setLoading("")
      
    }
  }

  
  return (
    <div>
      <div className="row justify-content-center">
        <h1 className='text-primary'>Make Payments - Lipa Na Mpesa</h1>
        {/* bind the states here  */}
        <h2 className='text-warning'> {loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        <div className="card shadow col-md-8 p-4">
          {/* image goes here  */}
            <img src={imagepath + singleproduct.product_photo} alt="" style={{height:"300px",objectFit:"contain"}}/>

          <h5 className='text-start text-secondary'>{singleproduct.product_name} </h5>
          <p className='text-start'>{singleproduct.product_description} </p>
          <b className='text-warning text-start'>{singleproduct.product_cost} </b> <br />
          <form action="" onClick={handlesubmit}>
            <input type="number" className='form-control' placeholder='Enter phone 254####' onChange={(e)=>setPhone(e.target.value)}/> <br />
            <button type='submit' className="btn btn-primary w-100">Make Payment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Mpesapayments