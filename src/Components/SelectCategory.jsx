const SelectCategory = ({setCategory}) => {

    return(
    <select
        className="p-2 border rounded-lg bg-purple-300 -mt-50 opacity-60 "
        onChange={(e) => setCategory(e.target.value)}
      >
        <option className='bg-purple-500 rounded-lg' value="">Select Category</option>
        <option className='bg-purple-500 rounded-lg' value="jewelery">Jewelery</option>
        <option className='bg-purple-500 rounded-lg' value="electronics">Electronics</option>
        <option className='bg-purple-500 rounded-lg' value="women's clothing">Women's Clothing</option>
        <option className='bg-purple-500 rounded-lg' value="men's clothing">Men's Clothing</option>
        <option className='bg-purple-500 rounded-lg' value="fragrances">Fragrances</option>
        <option className='bg-purple-500 rounded-lg' value="beauty">Beauty</option>
        <option className='bg-purple-500 rounded-lg' value="groceries">Groceries</option>
        <option className='bg-purple-500 rounded-lg' value="furniture">Home Decoration</option>
        </select>
)
}

export default SelectCategory;