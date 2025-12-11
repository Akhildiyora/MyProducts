// import Sorting from './Sorting';

const SelectSort = ({setSortBy}) => {

// const { setSortBy } = Sorting();

    return(
    <select
        className="p-2 border rounded-lg bg-purple-300 -mt-50 opacity-60 "
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option className='bg-purple-500 rounded-lg' value="">Sort By</option>

        <option className='bg-purple-500 rounded-lg' value="title-asc">Title A → Z</option>
        <option className='bg-purple-500 rounded-lg' value="title-desc">Title Z → A</option>

        <option className='bg-purple-500 rounded-lg' value="price-asc">Price Low → High</option>
        <option className='bg-purple-500 rounded-lg' value="price-desc">Price High → Low</option>

        <option className='bg-purple-500 rounded-lg' value="rating-asc">Rating Low → High</option>
        <option className='bg-purple-500 rounded-lg' value="rating-desc">Rating High → Low</option>
      </select>
)
}

export default SelectSort;