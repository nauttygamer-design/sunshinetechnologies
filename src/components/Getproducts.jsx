import axios from 'axios'
import React,{useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel'
const Getproducts = () => {
  const  navigate = useNavigate()
  // declare the states here 
  const [loading,setLoading] = useState("")
  const [products,setProducts] = useState([])
  const [error,setError] = useState("")
  // Function to get products 
  const getproducts = async ()=>{
    setLoading("Please wait...")
    try {
      const response = await axios.get("http://calebmbuni.alwaysdata.net/api/getproducts")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
     setError("Something went wrong") 
     setLoading("")
    }
  }
  // call the function 
  useEffect(()=>{
    getproducts()
  },[])
  const imagepath="http://calebmbuni.alwaysdata.net/static/images/"
  return (
    <div className="row">
      {/* carousel goes here  */}
      <Carousel />
      {/* navbar goes here  */}
      <h1 className='text-primary'>Available Products</h1>
      {/* bind the states  */}
      <h2 className="text-warning">{loading} </h2>
      <h2 className='text-danger'>{error}</h2>
      {/* map the products  */}
      {products.map(singleproduct=>( 
        <div className="col-md-3 mb-4 ">
          <div className="card shadow h-100 ">
            <img src={imagepath + singleproduct.product_photo} alt="" style={{height:"200px"}}/>
            <div className="card-body">
              <h1 className='text-primary'>{singleproduct.product_name} 🧑🏼</h1>
              <p>{singleproduct.product_description}</p>
              <b>Ksh {singleproduct.product_cost} </b> <br />
              <button className='btn btn-outline-primary w-100 'onClick={()=>navigate("/makepayment",{state : {singleproduct}})}>Purchase Now</button>
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}

export default Getproducts