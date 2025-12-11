import React from 'react'

const Images = ({produ}) => {

    const AllImages = (produ.image || produ.images)?.map((imgUrl, idx) => (
        <img
            key={idx}
            src={imgUrl}
            alt={`${produ.title} - ${idx + 1}`}
            className="snap-center snap-always max-h-[300px] object-contain m-1 "
        />
    ));

    return (
        <div className=' flex items-center overflow-x-auto gap-4 p-2 '>
            <div className='snap-x snap-mandatory gap-[600px] flex items-center justify-evenly'>
                {AllImages}
            </div>
            
            {/* <div className='snap-center snap-always scroll-mx-10 flex flex-col items-center'>

                <img
                    src={produ.meta.qrCode || []}
                    alt={`${produ.title} QR Code`}
                    className="max-h-[280px] object-contain m-1 ml-1000px]"
                />
                <div>{produ.meta.barcode}</div>
            </div> */}
        </div>
    )
}

export default Images
