import { useEffect, useState } from 'react'
import { Outlet, useParams } from "react-router-dom";
import { useProducts } from './DataContext';
import { useKart } from './KartContext';
import { BsCartPlus, BsCartCheck } from "react-icons/bs";
import Images from './images.jsx';

const MyProduct = () => {
    const { product } = useProducts();
    const { Id } = useParams();
    const { AddKart, updateQuantity, kartItems } = useKart();
    const [produ, setProdu] = useState(null);



    useEffect(() => {

        if (!product || product.length === 0) return;

        const index = Number(Id);

        if (!isNaN(index) && product[index]) {
            setProdu(product[index]);
        } else {
            setProdu(null);
        }
    }, [Id, product]);

    if (!produ) {
        return <p className='text-white text-xl p-4 mt-16'>Product not found...</p>;
    }

    const item = kartItems.find(kart => produ.id === kart.id);
    const qty = item ? item.quantity : 1;

    return (
        <div className="max-w-4xl mx-auto p-6 text-black dark:text-white">

            <Outlet />

            <h1 className="text-3xl font-bold mb-4 mt-16">{produ.title}</h1>

            <div className='max-h-[300px] bg-gray-300 dark:bg-gray-900 rounded-lg flex justify-center items-center'>
                <Images produ={produ} />
            </div>
            {/* <img
                src={produ.thumbnail || produ.image}
                alt={produ.title}
                className="rounded-lg w-full max-h-[300px] object-contain bg-gray-300 dark:bg-gray-900 p-2"
            /> */}

            <p className="mt-12 text-lg">{produ.description}</p>

            <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-2 bg-purple-400 rounded-xl">
                    <h2 className="text-xl font-semibold">Price</h2>
                    <p className="text-2xl font-bold">${produ.price}</p>
                </div>

                <div className="p-2 bg-purple-400 rounded-xl">
                    <h2 className="text-xl font-semibold">Rating</h2>
                    <p className="text-xl">
                        {produ.rating?.rate || produ.rating}/5
                    </p>
                </div>
            </div>

            <div className="flex mt-6 items-center gap-4">
                <button className='rounded-xl bg-purple-400 border border-yellow-300 basis-1/2 flex gap-4 items-center justify-center p-2 px-4 font-bold text-4xl' onClick={() => AddKart(produ)}>
                    <h2 className=' p-2 '>Add to Kart</h2>
                    {item? <BsCartCheck /> : <BsCartPlus />}
                </button>
                <div className="basis-1/2 flex bg-purple-400 border border-yellow-300 rounded-xl py-2 justify-center items-center gap-3">
                    <button onClick={() => updateQuantity(produ.id, -1)} className="bg-red-400 text-white p-3 rounded-full text-2xl">−</button>
                    <span className="text-3xl font-bold">{qty}</span>

                    <button onClick={() => updateQuantity(produ.id, 1)} className="bg-green-400 text-white p-3 rounded-full text-2xl">+</button>
                </div>
            </div>

            {produ.brand && (
                <div className="p-2 bg-purple-400 mt-6 rounded-xl ">
                    <h2 className="text-xl font-semibold rounded-t-xl">Brand</h2>
                    <p className='rounded-b-xl'>{produ.brand}</p>

                    <h2 className="text-xl font-semibold mt-4 rounded-t-xl">Category</h2>
                    <p className='rounded-b-xl'>{produ.category}</p>

                    <h2 className="text-xl font-semibold mt-4 rounded-t-xl">Stock</h2>
                    <p className='rounded-b-xl'>{produ.stock}</p>

                    {produ.tags && (
                        <>
                            <h2 className="text-xl font-semibold mt-4 rounded-t-xl">Tags</h2>
                            <p className='rounded-b-xl'>{produ.tags.join(", ")}</p>
                        </>
                    )}
                </div>
            )}

            {produ.rating?.count && (
                <div className="p-2 bg-purple-700 mt-6 rounded-xl">
                    <h2 className="text-xl font-semibold">Total Reviews</h2>
                    <p>{produ.rating.count}</p>
                </div>
            )}

            {produ.reviews && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Reviews</h2>

                    {produ.reviews.map((r, idx) => (
                        <div key={idx} className="p-2 mb-3 bg-gray-500 rounded-xl">
                            <p className="text-yellow-400">Rating: {r.rating}/5</p>
                            <p className="font-semibold">{r.reviewerName}</p>
                            <p>{r.comment}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default MyProduct;
