import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = '$';
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

    const [showSearch, setShowSearch] = useState(false);
    const [search, setSearch] = useState('');
    const [cartItems, setCartItems] = useState({});
    const [orders, setOrders] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    // ─── Fetch Products from Backend ─────────────────────────────
    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/product/list`);
            if (response.data.success) {
                setProducts(response.data.products);
            } else {
                toast.error('Failed to load products');
            }
        } catch (error) {
            toast.error('Could not connect to server. Make sure backend is running.');
            console.error('Product fetch error:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // ─── Auth ────────────────────────────────────────────────────
    const logout = () => {
        localStorage.removeItem('token');
        setToken('');
        setCartItems({});
        navigate('/login');
    };

    // ─── Cart ────────────────────────────────────────────────────
    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.error('Select Product Size');
            return;
        }

        // Update local state first (instant UI feedback)
        let cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

        // Sync to backend if logged in
        if (token) {
            try {
                await axios.post(
                    `${backendUrl}/api/cart/add`,
                    { itemId, size },
                    { headers: { token } }
                );
            } catch (error) {
                console.error('Cart sync error:', error);
                // Don't show toast for cart sync errors — local state is already updated
            }
        }
    };

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];
                    }
                } catch (error) { }
            }
        }
        return totalCount;
    };

    const updateQuantity = async (itemId, size, quantity) => {
        // Update local state
        let cartData = structuredClone(cartItems);
        cartData[itemId][size] = quantity;
        setCartItems(cartData);

        // Sync to backend if logged in
        if (token) {
            try {
                await axios.post(
                    `${backendUrl}/api/cart/update`,
                    { itemId, size, quantity },
                    { headers: { token } }
                );
            } catch (error) {
                console.error('Cart update error:', error);
            }
        }
    };

    const getUserCart = async (userToken) => {
        try {
            const response = await axios.post(
                `${backendUrl}/api/cart/get`,
                {},
                { headers: { token: userToken } }
            );
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            console.error('Get cart error:', error);
        }
    };

    // Load cart from backend when token is available
    useEffect(() => {
        if (token) {
            getUserCart(token);
        }
    }, [token]);

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0 && itemInfo) {
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) { }
            }
        }
        return totalAmount;
    };

    // ─── Place Order ─────────────────────────────────────────────
    const placeOrder = async (deliveryInfo, paymentMethod) => {
        // Build order items array from cart
        let orderItems = [];
        for (const itemId in cartItems) {
            for (const size in cartItems[itemId]) {
                if (cartItems[itemId][size] > 0) {
                    const product = products.find(p => p._id === itemId);
                    if (product) {
                        orderItems.push({
                            _id: product._id,
                            name: product.name,
                            image: product.image,
                            price: product.price,
                            size: size,
                            quantity: cartItems[itemId][size]
                        });
                    }
                }
            }
        }

        const orderData = {
            address: deliveryInfo,
            items: orderItems,
            amount: getCartAmount() + delivery_fee,
        };

        if (token) {
            try {
                const response = await axios.post(
                    `${backendUrl}/api/order/place`,
                    orderData,
                    { headers: { token } }
                );

                if (response.data.success) {
                    setCartItems({});
                    toast.success('Order placed successfully!');
                    navigate('/orders');
                    return true;
                } else {
                    toast.error(response.data.message || 'Could not place order');
                    return false;
                }
            } catch (error) {
                const msg = error.response?.data?.message || 'Order failed. Try again.';
                toast.error(msg);
                return false;
            }
        } else {
            // Not logged in — save locally and redirect to login
            toast.error('Please login to place an order');
            navigate('/login');
            return false;
        }
    };

    const value = {
        products, currency, delivery_fee,
        showSearch, setShowSearch,
        search, setSearch,
        cartItems, addToCart, getCartCount, updateQuantity, getCartAmount,
        orders, placeOrder,
        navigate,
        backendUrl,
        token, setToken, logout,
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;