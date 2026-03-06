import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

    const [method, setMethod] = useState('cod');
    const { navigate, placeOrder, cartItems, backendUrl, token, getCartAmount, delivery_fee, products } = useContext(ShopContext);

    // Delivery form state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zipcode: '',
        country: '',
        phone: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePlaceOrder = async () => {
        // Validate form
        const requiredFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipcode', 'country', 'phone'];
        const emptyFields = requiredFields.filter(field => !formData[field]);

        if (emptyFields.length > 0) {
            toast.error('Please fill in all delivery information fields');
            return;
        }

        // Check if cart is empty
        if (Object.keys(cartItems).length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        // Place order
        if (method === 'cod') {
            const success = placeOrder(formData, method);
            if (success) {
                navigate('/orders');
            }
        } else if (method === 'stripe') {
            try {
                let orderItems = [];
                for (const itemId in cartItems) {
                    for (const size in cartItems[itemId]) {
                        if (cartItems[itemId][size] > 0) {
                            const product = products.find(p => p._id === itemId);
                            if (product) {
                                orderItems.push({
                                    ...product,
                                    size: size,
                                    quantity: cartItems[itemId][size]
                                });
                            }
                        }
                    }
                }

                const orderData = {
                    address: formData,
                    items: orderItems,
                    amount: getCartAmount() + delivery_fee,
                };

                const response = await axios.post(
                    `${backendUrl}/api/order/stripe`,
                    orderData,
                    { headers: { token } }
                );

                if (response.data.success) {
                    const { session_url } = response.data;
                    window.location.replace(session_url);
                } else {
                    toast.error(response.data.message);
                }
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        } else if (method === 'razorpay') {
            try {
                let orderItems = [];
                for (const itemId in cartItems) {
                    for (const size in cartItems[itemId]) {
                        if (cartItems[itemId][size] > 0) {
                            const product = products.find(p => p._id === itemId);
                            if (product) {
                                orderItems.push({
                                    ...product,
                                    size: size,
                                    quantity: cartItems[itemId][size]
                                });
                            }
                        }
                    }
                }

                const orderData = {
                    address: formData,
                    items: orderItems,
                    amount: getCartAmount() + delivery_fee,
                };

                const response = await axios.post(
                    `${backendUrl}/api/order/razorpay`,
                    orderData,
                    { headers: { token } }
                );

                if (response.data.success) {
                    const orderId = response.data.order.receipt; // Using receipt which is the MongoDB _id string
                    toast.info("Processing Mock Payment...", { autoClose: 2000 });

                    // Simulate 2-second payment gateway delay
                    setTimeout(async () => {
                        try {
                            const verifyRes = await axios.post(
                                `${backendUrl}/api/order/verifyMockPayment`,
                                { orderId, success: "true", userId: token }, // Pass token as userId equivalent for backend extraction
                                { headers: { token } }
                            );

                            if (verifyRes.data.success) {
                                toast.success("Mock Payment Successful!");
                                navigate('/orders');
                            } else {
                                toast.error(verifyRes.data.message);
                            }
                        } catch (error) {
                            console.log(error);
                            toast.error('Mock Verification Failed');
                        }
                    }, 2000);

                } else {
                    toast.error(response.data.message);
                }
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    };


    return (
        <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>

            {/* ------------- Left Side ---------------- */}
            <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>

                <div className='text-xl sm:text-2xl my-3'>
                    <Title text1={'DELIVERY'} text2={'INFORMATION'} />
                </div>

                <div className='flex gap-3'>
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='First name' name='firstName' value={formData.firstName} onChange={handleInputChange} />
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Last name' name='lastName' value={formData.lastName} onChange={handleInputChange} />
                </div>
                <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="email" placeholder='Email address' name='email' value={formData.email} onChange={handleInputChange} />
                <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street' name='street' value={formData.street} onChange={handleInputChange} />
                <div className='flex gap-3'>
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' name='city' value={formData.city} onChange={handleInputChange} />
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='State' name='state' value={formData.state} onChange={handleInputChange} />
                </div>
                <div className='flex gap-3'>
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Zipcode' name='zipcode' value={formData.zipcode} onChange={handleInputChange} />
                    <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' name='country' value={formData.country} onChange={handleInputChange} />
                </div>
                <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Phone' name='phone' value={formData.phone} onChange={handleInputChange} />

            </div>

            {/* ------------- Right Side ------------------ */}
            <div className='mt-8'>

                <div className='mt-8 min-w-80'>
                    <CartTotal />
                </div>

                <div className='mt-12'>
                    <Title text1={'PAYMENT'} text2={'METHOD'} />
                    {/* --------------- Payment Method Selection ------------- */}
                    <div className='flex gap-3 flex-col lg:flex-row'>
                        <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
                            <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
                        </div>
                        <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
                            <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
                        </div>
                        <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
                            <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
                        </div>
                    </div>

                    <div className='w-full text-end mt-8'>
                        <button onClick={handlePlaceOrder} className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default PlaceOrder