import { useState, useMemo } from 'react'

export default function useCategory(sortedProducts) {
  const [category, setCategory] = useState("");

  const MyProducts = useMemo(() => {
    return sortedProducts.filter((item) => {
    if (!category) return true;
    return item.category === category;
  })
}, [sortedProducts, category]);

  return { MyProducts, setCategory }
}