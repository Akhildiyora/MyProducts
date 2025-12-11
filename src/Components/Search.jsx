import { useEffect, useCallback } from 'react'
import { BiFileFind } from "react-icons/bi";
import { useDebounce } from './useDebounce';
import { useProducts } from './DataContext';

const Search = () => {
    const { sarch, setSarch } = useProducts();
    const debounceSearch = useDebounce(sarch, 500);

    const handleChange = useCallback((e) => {
        setSarch(e.target.value);
    }, [sarch]);

    useEffect(() => {
        if (debounceSearch) {
            console.log('debounceSearch', debounceSearch)
        }
        else {
            console.log('find', sarch)
        }
    }, [debounceSearch])


    return (
        <div>
            <div className='fixed mt-14 mx-10 w-200 h-15 flex justify-self-end border border-purple-300 bg-purple-200 px-2 p-2 rounded-xl items-center gap-2 bg-opacity-75 z-20'>
                <input id="search" type="text" placeholder="Search..." value={sarch} onChange={handleChange} className="text-purple-900 bg-purple-100 rounded-xl px-2 text-xl focus:outline-purple-300 bg-opacity-75" />
                <button className={`("bg-transprent" + sarch) ? "block" : "hidden"` } onClick={()=>setSarch('')}>X</button>
                <BiFileFind className='size-9 text-purple-500 bg-transparent' />
            </div>
        </div>
    )
}

export default Search;
