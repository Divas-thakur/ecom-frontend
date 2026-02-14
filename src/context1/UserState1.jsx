import React, { useState } from 'react'
import UserContext from './UserContext'
import { toast } from 'react-toastify';

const UserState1 = (props) => {
  
    const [cartItem, setcartItem] = useState([]);
    console.log(cartItem);
    
    function getData(obj){
      // console.log(obj)
      obj.quantity=1
      // setcartItem([...cartItem,obj])
      let find=cartItem.find((ele)=>ele.id==obj.id)
      if(find){
        toast.error("item alreday exist",{position:"top-center"})
        return
      }
      else{
        toast.success("item added", {position:"top-center"})
      setcartItem([...cartItem,obj])
      }
    }
  

     function handleIncrement(obj,i){
        console.log(obj)
        console.log(i)
        obj.price = obj.price + (obj.price/obj.quantity);
        obj.quantity = obj.quantity +1
        let copyArr = [...cartItem]  
        copyArr[i] = obj;
        setcartItem(copyArr)
    }
    
    function handleDecrement(obj,i){
        console.log(obj)
        console.log(i)
        if(obj.quantity > 1){
             obj.price = obj.price - (obj.price/obj.quantity);
        obj.quantity = obj.quantity -1
        let copyArr = [...cartItem]  
        copyArr[i] = obj;
        setcartItem(copyArr)
        }
    }
  return (
 <UserContext.Provider value={{cartItem,setcartItem,handleIncrement,handleDecrement,getData}}>
    {props.children}
 </UserContext.Provider>
   
  )
}

export default UserState1




