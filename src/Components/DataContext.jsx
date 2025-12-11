import React, { createContext, useContext, useState } from 'react';

export const ProductContext = createContext()

const DataContext = ({ children }) => {
    const [product, setProduct] = useState([]);
    const [sarch, setSarch] = useState("")
    const [loding, setLoding] = useState(true)

    const loadData = async()=>{
        const data1 = await fetch('https://dummyjson.com/products' , {method : 'GET' })
        const data2 = await fetch('https://fakestoreapi.com/products' , {method : 'GET' })

        const res1 = await data1.json()
        const res2 = await data2.json()

        // const allRes = [...res1.products, ...res2]
        const newRes = [...res1.products, ...res2].map( (item,index) => ({
          ...item,
          id : index,
          quantity : 1
        }))
        setProduct(newRes)
        setLoding(false)

    };
    console.log('product.category', product.category)
  return (
    <ProductContext.Provider value={{product, loadData, sarch, setSarch, loding, setLoding}} >
        { children }
    </ProductContext.Provider>
  )
}

export const useProducts = () => useContext(ProductContext);
export default DataContext;
