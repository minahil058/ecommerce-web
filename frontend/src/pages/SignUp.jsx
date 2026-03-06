import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const SignUp = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const { backendUrl, setToken, navigate } = useContext(ShopContext);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(`${backendUrl}/api/user/register`, {
                name,
                email,
                password
            });

            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                setToken(response.data.token);
                toast.success('Account created successfully!');
                navigate('/');
            } else {
                toast.error(response.data.message || 'Registration failed');
            }
        } catch (error) {
            const msg = error.response?.data?.message || 'Registration failed. Please try again.';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
            <div className='inline-flex items-center gap-2 mb-2 mt-10'>
                <p className='prata-regular text-3xl'>Sign Up</p>
                <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
            </div>

            <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                className='w-full px-3 py-2 border border-gray-800'
                placeholder='Name'
                required
            />
            <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className='w-full px-3 py-2 border border-gray-800'
                placeholder='Email'
                required
            />
            <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                className='w-full px-3 py-2 border border-gray-800'
                placeholder='Password'
                required
            />

            <div className='w-full flex justify-between text-sm mt-[-8px]'>
                <p></p>
                <Link to='/login'>
                    <p className='cursor-pointer'>Login Here</p>
                </Link>
            </div>

            <button
                disabled={loading}
                className='bg-black text-white font-light px-8 py-2 mt-4 disabled:opacity-60'
            >
                {loading ? 'Creating account...' : 'Sign Up'}
            </button>
        </form>
    );
};

export default SignUp;
