import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { FaStar } from "react-icons/fa";
import { useProducts } from './DataContext'
import { useDebounce } from './useDebounce';
import useSorting from './useSorting';
import SelectSort from './SelectSort';
import useCategory from './useCategory';
import SelectCategory from './SelectCategory';
import { BsCartCheck, BsCartPlus } from "react-icons/bs";
import { useKart } from './KartContext'

const Products = () => {
  const { sarch, loadData, loding, setLoding } = useProducts();
  const debounceSearch = useDebounce(sarch, 500);
  const { sortedProducts, setSortBy } = useSorting();
  const { MyProducts, setCategory } = useCategory(sortedProducts);
  const { AddKart, kartItems } = useKart();
  const [limit, setLimit] = useState(5);
  const [myLimit, setMyLimit] = useState(5);

  useEffect(() => {
    setLoding(true);
    loadData();
  }, []);


  const DisplayProducts = MyProducts.slice(0, limit)

  const Hide = (limit === MyProducts.length) ? true : false
  const isSarched = (!sarch===true) ? true : false;

  const handleClick = () => {
    setLimit(MyProducts.length)
  }

  const RevhandleClick = () => {
    setLimit(myLimit)
  }

  return (
    <div className='max-w-[1450px] mx-auto p-4'>

      <SelectSort className='justify-self-center' setSortBy={setSortBy} />

      <SelectCategory setCategory={setCategory} />

      {loding === true ? (
        <p className='text-5xl text-gray-500'>loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4  mt-10">

          {DisplayProducts.map((produ, index) => {
            const itemKart = kartItems.find(item => item.id === produ.id);
            const isAdded = itemKart ? true : false;
            const qty = itemKart?.quantity;

            return (

              <Link
                className={`relative h-[350px] w-[270px] flex flex-col p-2 rounded-xl
                  ${isAdded ?
                    "border-4 border-yellow-700 bg-yellow-200"
                    : "border-2 border-purple-900 bg-purple-200"}`}
                key={index} to={`/${produ.id}`}
              >
                <button onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  AddKart(produ)
                }}
                  className='absolute -top-2 -right-2 size-16 text-4xl rounded-full bg-orange-300 border border-black flex justify-center items-center z-10'>{isAdded ? <><BsCartCheck /><div className='absolute z-30 top-2 right-2 rounded-full size-[17px] bg-yellow-200 border text-black text-xs'>{qty}</div></> : <BsCartPlus />}

                </button>
                <div className="h-[75%] w-[250px] bg-gray-300 dark:bg-[#2c002c] rounded-xl flex
                flex-col justify-center items-center">
                  <img
                    className='h-full p-2 object-contain'
                    src={produ.thumbnail || produ.image}
                    alt="MyProduct image"
                  />
                  {/* <p>{produ.category}</p> */}
                </div>

                <div className='flex justify-between mt-1 px-2 rounded-xl'>
                  <div className="font-bold text-xl text-emerald-500">${produ.price}</div>
                  <div className='flex items-center text-yellow-600'>
                    <FaStar />{produ.rating?.rate || produ.rating}/5
                  </div>
                </div>

                <div
                  className="text-lg line-clamp-2 my-auto bg-transparent"
                >{produ.title}</div>

              </Link>
            )
          }
          )}
          <div className={`${isSarched ? 'block' : 'hidden'} flex items-center justify-center h-[350px] w-[270px] p-2 rounded-xl border-2 border-purple-900 bg-purple-200`}>
            <button className={`${Hide ? 'hidden' : 'block'} `} onClick={handleClick}>Load More</button>
            <div className={`${Hide ? 'block' : 'hidden'} `}>
              <button className='border-2 border-black bg-gray-200' onClick={(RevhandleClick)}>Load Less up to :
              </button>
              <input type="text" onChange={(e)=>setMyLimit(e.target.value)} />
            </div>
          </div>

        </div>)}


    </div>
  )
}

export default Products
