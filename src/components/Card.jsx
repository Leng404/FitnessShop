import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Card = () => {
    const [item, SetItem] = useState([])
    useEffect( ()=> {
        axios('https://leng404.github.io/fitness-gym-api/data.json')
        .then(respone=>SetItem(respone.data))
        .catch((err)=>console.log(err))
    },[])
    function shortenText(text, maxLength) {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  }

  return (
    <div className='w-full h-auto px-4 md:px-16 py-8 mt-16'>
        <h1 className=' text-xl sm:text-xl lg:text-3xl font-bold'>Shopping Our popular Product.</h1>

        <div className=' w-full h-auto grid sm-grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10'>
          {item.map(i=>(
            <div key={i.id} className='relative w-full h-full sm:w-full shadow-lg rounded-lg pb-4'>
              <img className=' w-full h-[290px] object-fit-cover rounded-t-lg overflow-hidden hover:shadow-xl duration-300' src={i.image} alt="No photo" />
              <div className=' w-full h-auto px-2.5 py-1.5 ms-2 '>
                <h3 className=' text-2xl font-medium pb-2'>{i.name}</h3>

                <p className=' text-1xl text-gray-600 pb-3.5'>{shortenText(i.description, 30)}</p>
                <p className=' text-2xl font-medium w-[70px] text-red-600 mb-3'>{i.price}$</p>
                <button className=' py-3 roundeg w-full bg-green-500 text-white rounded-lg hover:bg-green-600 transition'>Add to Card</button>
              </div>
              
            </div>
          ))}

        </div>
      
    </div>
  )
}

export default Card
