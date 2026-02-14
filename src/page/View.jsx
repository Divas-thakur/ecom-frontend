import React from 'react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const View = () => {
  let location = useLocation()
  let data = location.state
  

  // iske liye hmm use sate bna liya 
  const [selectedImage, setselectedImage] = useState('');
  console.log(selectedImage);
  //  ''  string ye return karta hai false
  
  function handleImage(src){
    console.log(src); 
    // src function ke se bahar  use nhi kar sakte 
    setselectedImage(src)
    
  }
  // handleImage()

  return (
    <div className='p-6 mt-20'>

      {/* <h1 className='text-3xl font-bold mb-5 text-center'>This is my view page</h1> */}

      <div className='w-[80%] m-auto bg-white shadow-lg p-10 rounded-lg flex gap-6 md:flex-row flex-col'>

        {/* ye hmara left ka hai  */}
        <div className='flex flex-col gap-2 items-center  w-[60%]'>

          {/* thumbanail ke ander img thi  */}
          {/* <img src={data.thumbnail} alt="" className='w-[350px] h-[300px] object-cover rounded-md'/>  */}

          <img src={ setselectedImage? selectedImage : data.thumbnail} alt="" />

           {/* image ke ander 3 image aor tha arr ke ander map lga diya  */}
          <div className='flex gap-3'>
            {
              data.images.map((img, i) => {
                return (
                  <img onClick={()=>handleImage(img)} key={i} src={img} alt=""
                    className=' w-[60%] h-[50%] border cursor-pointer  object-cover rounded-md'
                  />
                )
              })
            }
          </div>

        </div>

        {/* ye mera hai right side wala  */}
        <div className='flex flex-col justify-start mt-10'>
          
          <h2 className='text-2xl font-bold'>Title: {data.title}</h2>

          <p className='text-gray-600 mt-3 w-[90%]'>
            <b className='text-3xl'>Description: </b> {data.description}
          </p>

          <h3 className='text-2xl mt-4 font-semibold text-green-600'>
            Price: {data.price}
          </h3>

          <h1><b className='text-3xl'>Rating: </b>{data.rating}</h1>

          <h1 className='text-3xl'>
            <b>Minimum Order Quantity: </b> {data.minimumOrderQuantity}
          </h1>

        </div>

      </div>
<div>

</div>
<h1 className="text-3xl font-bold mt-10 mb-5 text-center text-pink-400 hover:text-pink-950">Reviews</h1>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {
    data.reviews.map((ele, i) => {
      return (
        <div
          key={i}
          className="bg-gray-100 p-5 rounded-xl shadow-md border border-gray-200"
        >
          <h3 className="text-xl font-semibold text-gray-800">
            Reviewer: <span className="font-normal">{ele.reviewerName}</span>
          </h3>

          <h3 className="text-lg text-gray-700 mt-2">
            <b className="font-semibold">Comment:</b> {ele.comment}
          </h3>

          <h3 className="text-lg text-yellow-600 mt-2">
             Rating: <b>{ele.rating}</b>
          </h3>

          <h3 className="text-sm text-gray-500 mt-2 italic">
            Date: {ele.date}
          </h3>
        </div>

      );
    })
    
  }
</div>


       

    </div>
  )
}

export default View

