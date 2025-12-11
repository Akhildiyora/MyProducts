import { useState, useMemo } from 'react'
import Filter from './Filter';

const useSorting = () => {
  const [sortBy, setSortBy] = useState("");
  const { filteredProducts } = Filter();

const sortedProducts = useMemo(() => {
    if (!sortBy) return filteredProducts;

    const sorted = [...filteredProducts];

    switch (sortBy) {
        case "title-asc":
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            console.log('A to Z :>>');
            break;     

        case "title-desc":
            sorted.sort((a, b) => b.title.localeCompare(a.title));
            break;

        case "price-asc":
            sorted.sort((a, b) => a.price - b.price);
            break;

        case "price-desc":
            sorted.sort((a, b) => b.price - a.price);
            break;

        case "rating-asc":
            sorted.sort(
                (a, b) => (a.rating?.rate || a.rating) - (b.rating?.rate || b.rating)
            );
            break;

        case "rating-desc":
            sorted.sort(
                (a, b) => (b.rating?.rate || b.rating) - (a.rating?.rate || a.rating)
            );
            break;
    }

    return sorted;
}, [filteredProducts, sortBy]);



return { sortedProducts, setSortBy };
 
}
  export default useSorting
