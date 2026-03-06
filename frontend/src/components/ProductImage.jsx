import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'

const ProductImage = ({ src, className, alt = "" }) => {
    const { backendUrl } = useContext(ShopContext);

    // Image logic: 
    // 1. If it's a full URL (Cloudinary), use it directly.
    // 2. If it's a relative path (starts with /src or /assets or /static), it's already a local variable, use it.
    // 3. If it's a filename found in the local assets mapping (p_img1.png), map it to the import.
    // 4. Otherwise, assume it's a backend upload and fetch from /uploads.
    let imageSrc = src;

    if (imageSrc && typeof imageSrc === 'string') {
        if (imageSrc.startsWith('http')) {
            // It's a Cloudinary URL - already perfect
        } else if (imageSrc.startsWith('/') || imageSrc.includes('static/media') || imageSrc.startsWith('data:')) {
            // It's already a resolved local path (e.g. from a build or dev server)
        } else if (assets[imageSrc]) {
            // It's a key in our fallback mapping (e.g., "p_img1.png")
            imageSrc = assets[imageSrc];
        } else {
            // It's a backend upload filename (e.g., "1723723_1.jpg")
            imageSrc = `${backendUrl}/uploads/${imageSrc}`;
        }
    }

    // DEBUG: console.log(`Rendering image: alt="${alt}" | input="${src}" | resolved="${imageSrc}"`);

    return <img className={className} src={imageSrc} alt={alt} />;
}

export default ProductImage
