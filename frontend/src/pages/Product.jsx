import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import ProductImage from '../components/ProductImage';

const Product = () => {

    const { productId } = useParams();
    const { products, currency, addToCart } = useContext(ShopContext);
    const [productData, setProductData] = useState(false);
    const [image, setImage] = useState('')
    const [size, setSize] = useState('')

    const fetchProductData = async () => {

        products.map((item) => {
            if (item._id === productId) {
                setProductData(item)
                setImage(item.image[0])
                return null;
            }
        })

    }

    useEffect(() => {
        fetchProductData();
        // Hide footer for this specific page
        const footer = document.querySelector('footer');
        if (footer) footer.style.display = 'none';

        return () => {
            if (footer) footer.style.display = 'block';
        }
    }, [productId, products])

    return productData ? (
        <div className='flex flex-col'>
            <div className='flex flex-col sm:flex-row gap-8 items-center justify-center px-4 py-8'>

                {/*---------- Product Images------------- */}
                <div className='flex-1 flex gap-3 h-full max-h-[400px] sm:max-h-[500px] items-center'>
                    <div className='flex flex-col overflow-y-auto no-scrollbar justify-between w-[20%] h-full py-1'>
                        {
                            productData.image.map((item, index) => (
                                <div onClick={() => setImage(item)} key={index} className='w-full aspect-[3/4] cursor-pointer flex-shrink-0 mb-2'>
                                    <ProductImage src={item} className='w-full h-full object-cover' alt="" />
                                </div>
                            ))
                        }
                    </div>
                    <div className='w-[80%] h-full'>
                        <ProductImage className='w-full h-full object-cover aspect-[3/4]' src={image} alt="" />
                    </div>
                </div>

                {/* -------- Product Info ---------- */}
                <div className='flex-1 flex flex-col justify-center h-full max-w-lg'>
                    <h1 className='text-3xl lg:text-4xl prata-regular mb-2 leading-tight text-black tracking-tight'>{productData.name}</h1>

                    <div className='flex items-center gap-1 mb-3'>
                        <img src={assets.star_icon} alt="" className="w-3.5" />
                        <img src={assets.star_icon} alt="" className="w-3.5" />
                        <img src={assets.star_icon} alt="" className="w-3.5" />
                        <img src={assets.star_icon} alt="" className="w-3.5" />
                        <img src={assets.star_dull_icon} alt="" className="w-3.5" />
                        <p className='pl-2 text-sm text-gray-500'>(122)</p>
                    </div>

                    <p className='text-4xl font-medium prata-regular mb-5 text-black'>{currency}{productData.price}</p>

                    <p className='text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3'>
                        {productData.description}
                    </p>

                    <div className='flex flex-col gap-3 mb-5'>
                        <p className='text-sm font-medium text-gray-700'>Select Size</p>
                        <div className='flex gap-2'>
                            {productData.sizes.map((item, index) => (
                                <button onClick={() => setSize(item)} className={`w-11 h-11 border bg-gray-50 flex items-center justify-center transition-all text-sm font-medium ${item === size ? 'border-orange-500 bg-orange-50' : 'hover:border-gray-400'}`} key={index}>{item}</button>
                            ))}
                        </div>
                    </div>

                    <button onClick={() => addToCart(productData._id, size)} className='bg-black text-white px-10 py-3.5 text-sm font-bold active:bg-gray-800 transition-all w-fit uppercase tracking-wide'>ADD TO CART</button>

                    <hr className='mt-6 mb-4 sm:w-4/5 border-gray-200' />

                    <div className='text-xs text-gray-500 flex flex-col gap-1 leading-relaxed'>
                        <p>100% Original product.</p>
                        <p>Cash on delivery is available on this product.</p>
                        <p>Easy return and exchange policy within 7 days.</p>
                    </div>
                </div>

            </div>

            {/* ---------- Description & Review Section ------------- */}
            <div className='mt-20 px-4'>
                <div className='flex'>
                    <b className='border px-5 py-3 text-sm'>Description</b>
                    <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
                </div>
                <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
                    <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
                    <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
                </div>
            </div>

            {/* --------- display related products ---------- */}
            <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
        </div>
    ) : <div className='opacity-0'></div>
}

export default Product