import React, { useState, useEffect } from 'react'

function App() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/pc')
      .then((res) => res.json())
      .then((data) => setData(data))
  }, [])

  return (
    <div className='grid grid-cols-3 gap-10 place-items-center my-12 mx-10'>
      {
        data.map((item) => (
          <div key={item.id} className='w-[400px] bg-[#203354] rounded-xl shadow-sm'>
            <img src={item.avatar} className='rounded-t-xl w-full h-[250px] object-cover' alt="" />
            <div className='pl-3 py-4'>
              <p className='text-2xl text-white font-semibold'>{item.name}</p>
              <div className='text-gray-300 mt-4'>
                <p>Inch: {item.inch}</p>
                <p>Memory: {item.memory}</p>
                <p>SSD: {item.ssd}</p>
                <p>GPU: {item.gpu}</p>
                <p>Cycle: {item.cylce}</p>
                <p>Price: ${item.price}</p>
              </div>
            </div>
            <div className='flex justify-center mx-2 my-4'>
              <button className='bg-[#e5ebfb] rounded-3xl w-full py-2 cursor-pointer text-[#192841] font-semibold text-xl'>Buy</button>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default App