import { Link, useNavigate } from 'react-router-dom';
import { useKart } from './KartContext.jsx';
import { BsCartDash } from "react-icons/bs";

const Kart = () => {

  const { kartItems, RemoveKart, updateQuantity, kartValue } = useKart();
  const Navigate = useNavigate();


  if (kartItems.length === 0) {
    return (
      <div className='p-4 mt-20 mx-auto '>
        <p className='text-xl text-red-900'>No items in the kart.</p>
        <button onClick={() => Navigate('/')} className='mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg'>Add items from Here</button>
      </div>
    )
  }

  return (
    <div className='relative p-4 mt-20 mx-auto '>
      <div className='absolute -top-2 right-10 text-lg font-bold'>Total Kart Value : {kartValue}</div>

      {kartItems.map((item, index) => (
        <Link key={index} className="border-2 border-purple-900 bg-purple-200 rounded-xl p-4 mb-4 flex gap-4 items-center justify-between" to={`/${index}`}>
          <div className='shrink-0'>
            <img src={item.thumbnail || item.image}
              alt={item.title}
              className="rounded-lg w-[160px] object-contain bg-gray-300 dark:bg-gray-900 p-2" />
          </div>
          <div className='justify-items-start w-full'>
            <h2 className='text-2xl font-bold mb-2'>{item.title}</h2>
            <p className='mb-2'>{item.category}</p>
            <p className='font-semibold'>Price: ${item.price}</p>
          </div>
          <div className="flex flex-col gap-2" onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}>
            <button className='shrink-0 w-[100px] flex flex-col justify-center bg-red-400 rounded-xl p-2 text-xl text-white' onClick={RemoveKart}>
              <div className="" >Remove </div>
              <div className='text-2xl mx-auto'><BsCartDash /></div>
            </button>
            <div className='shrink-0 w-[100px] flex flex-col justify-center bg-green-400 rounded-xl p-1 px-1 text-xl text-white' >
              <div className="mx-auto">Quntity</div>
              <div className="flex gap-1 items-center justify-center mt-1 px-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-2 bg-green-700 text-black rounded-full">
                  -
                </button>
                <span className="text-lg ">{item.quantity}</span>
                <button
                  onClick={() => {updateQuantity(item.id, 1); console.log('increased ');}}
                  className="px-2 bg-green-700 text-black rounded-full">
                  +
                </button>
              </div>
            </div>
          </div>
        </Link>
      )
      )
      }

    </div>
  )
}


export default Kart
