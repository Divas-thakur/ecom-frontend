import React, { useState, useEffect, useContext } from 'react'

import { Link } from 'react-router-dom'
import Slider from '../component/Slider'
import UserContext from '../context1/UserContext'

const Home = () => {
  const [allproduct, setallproduct] = useState([])

  // use contxet ke dyara obj ko get kiya usecontxet hook

  let ctx=useContext(UserContext)
  console.log(ctx);  
  // ctx ne diya {CanvasCaptureMediaStreamTrack,setcartitem,getdat}
  
  
  async function getData() {
    let res = await fetch('https://dummyjson.com/products?skip=0&limit=0')
    let data = await res.json()
    console.log(data);
    
    setallproduct(data.products)
  }

  useEffect(() => {
    getData();
  }, [])

 let SmartPhone=allproduct.filter((ele)=>ele.category==='smartphones')
let laptop=allproduct.filter((ele)=>ele.category==='laptops')


  console.log(SmartPhone)
  console.log(laptop);
  

  // pagination part 
  const [currentPage, setcurrentPage] = useState(5);
 let itemperPage=10
 let lastIndex=itemperPage*currentPage 
 let firstIndex=lastIndex-itemperPage
 let sliceArr=allproduct.slice(firstIndex,lastIndex)
 console.log(sliceArr);
 let totalBtn=Math.ceil(allproduct.length/itemperPage)
 console.log(totalBtn);

 let btnArr=[]
 for(let i=0; i<totalBtn; i++){
    btnArr.push(i)
 }
 console.log(btnArr);
 
 function handleNext(){
  if(currentPage<totalBtn){
  setcurrentPage(currentPage+1)
  }

 }

 function handleCurrent(){
     if(currentPage>1){
      setcurrentPage(currentPage-1)
     }
 }
  
 

 function handleAddToCart(obj){
  // props.reciveItem(obj)


  ctx.getData(obj)



 }

  return (
    <div className='py-6'>

      {/* slider ko dikhanyenge  */}
      <div className='bg-black p-4 text-white my-[10px] w-[95%] mx-auto rounded-2xl mt-20'>
        <h1 className='font-arial text-5xl'>Smart phone</h1>
        <Slider arr={SmartPhone}/>
      </div>

        <div className='bg-black text-white w-[95%] my-[10px]  mx-auto rounded-2xl'>
        <h1 className='font-arial text-5xl'>Laptop</h1>
        <Slider arr={laptop}/>
      </div>


      <h1 className='text-3xl font-bold text-center mb-6'>This is my home page</h1>

      <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 px-8'>
          {/* {allproduct.map((ele, index) => {  */}
        {sliceArr.map((ele, index) => {
          return (
            <div
              key={index}
              className='bg-white rounded-xl p-4 border border-gray-400 h-[300px] flex flex-col justify-between'
            >
              
              
              <img
                src={ele.thumbnail}
                alt=""
                className='h-[150px] w-full object-cover rounded-lg'
              />

              
              <h1 className='font-semibold text-lg mt-2 text-center'>
                {ele.title}
              </h1>

              
              <Link  
                to={'/view'}  state={ele}
                className='bg-red-300 text-center py-2 rounded-md mt-2'
              >
                View Details
              </Link>
              <button onClick={()=>handleAddToCart(ele)} className=' hover:bg-pink-400 bg-amber-600 h-[30px] p-4 rounded-2xl flex items-center justify-center mt-2'>Add To Cart</button>

      
            </div>
          )
        })}

      </div>
      <div className='flex flex-wrap justify-center gap-1 my-5'>
        <button onClick={handleCurrent} className='px-2 py-1 rounded cursor-pointer bg-green-950 text-white hover:bg-green-700'>Prev</button>
        {
          btnArr.map((item, i)=>{
            return <button onClick={()=>setcurrentPage(item)} key={i} className={`px-2 py-1 rounded cursor-pointer ${currentPage==item?'bg-pink-950':'bg-amber-600'} text-white hover:bg-green-700`}>{item}</button>
          })
        }

        <button onClick={handleNext} className='px-2 py-1 rounded cursor-pointer bg-green-950 text-white hover:bg-green-700'>Next</button>
      </div>
    </div>
  )
}

export default Home

