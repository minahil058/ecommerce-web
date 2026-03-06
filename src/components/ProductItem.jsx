import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'
import { localImages } from '../assets/assets'

const ProductItem = ({ id, image, name, price }) => {

    const { currency } = useContext(ShopContext);

    // Image source logic: Use Cloudinary URL if it starts with http, otherwise map to local assets
    const imageSrc = image[0] && image[0].startsWith('http')
        ? image[0]
        : (localImages[image[0]] || image[0]);

    return (
        <Link className='text-gray-700 cursor-pointer' to={`/product/${id}`}>
            <div className=' overflow-hidden'>
                <img className='hover:scale-110 transition ease-in-out' src={imageSrc} alt={name} />
            </div>
            <p className='pt-3 pb-1 text-sm'>{name}</p>
            <p className='text-sm font-medium'>{currency}{price}</p>
        </Link>
    )
}

export default ProductItem