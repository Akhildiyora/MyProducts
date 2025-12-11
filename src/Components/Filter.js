import { useDebounce } from './useDebounce';
import { useProducts } from './DataContext';
import { useMemo, useState } from 'react';
import { useEffect } from 'react';

const Filter = () => {
  const { sarch, product } = useProducts();
  const debounceSearch = useDebounce(sarch, 500);
  const [filteredProducts, setFilteredProducts] = useState([])

  // console.log('sarch', sarch)

  useEffect(() => {
    if (!product) return;

    const text = debounceSearch.toLowerCase();

    // console.log('text', text)

    const filtered = product.filter(item =>
      item.title.toLowerCase().includes(text)
    );

    setFilteredProducts(filtered);

  }, [product, debounceSearch]);

  return { filteredProducts }
}

export default Filter
