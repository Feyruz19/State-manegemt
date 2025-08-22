import React from 'react'

const Card = ({item}) => {
  return (
    <div className='w-full h-full border-[1px] border-gray-400 rounded-lg p-5 shadow-lg shadow-black'>
        <img className='w-full h-48 objet-cover mb-3 rounded-md' src={item.image} alt={item.title} />
        <h3 className='text-2xl font-bold mb-2'>{item.category}</h3>
        <h2 className='text-2xl font-bold mb-2'>{item.title}</h2>
        <p>{item.author}</p>
        <p>{item.date}</p>
    </div>
  )
}

export default Card