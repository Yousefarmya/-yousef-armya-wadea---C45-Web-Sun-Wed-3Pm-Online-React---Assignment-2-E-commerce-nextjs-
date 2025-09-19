"use client";

import React, { useState, useEffect, useContext, createContext } from 'react';

const mockData = {
    products: [
        { id: 1, name: 'Men\'s T-Shirt', price: 250, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80', category: 'Men', brand: 'Nike', description: 'A comfortable and stylish t-shirt made from 100% premium cotton. Perfect for casual wear.' },
        { id: 2, name: 'Women\'s Dress', price: 750, image: 'https://images.unsplash.com/photo-1567683572583-f87c53d56e24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80', category: 'Women', brand: 'Zara', description: 'Elegant floral print dress, ideal for summer days and special occasions. Made from lightweight viscose fabric.' },
        { id: 3, name: 'Kids Shoes', price: 400, image: 'https://images.unsplash.com/photo-1605343519159-455a4d1f2732?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80', category: 'Kids', brand: 'Adidas', description: 'Durable and comfortable shoes for active kids. Features a non-slip sole and breathable materials.' },
        { id: 4, name: 'Classic Watch', price: 1200, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80', category: 'Accessories', brand: 'Rolex', description: 'A timeless piece with a stainless steel strap and sapphire crystal glass. Water-resistant up to 50 meters.' },
        { id: 5, name: 'Laptop Backpack', price: 550, image: 'https://images.unsplash.com/photo-1577733966930-d922316e828a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=782&q=80', category: 'Accessories', brand: 'Dell', description: 'A spacious and protective backpack for laptops up to 15.6 inches. Multiple compartments for all your essentials.' },
        { id: 6, name: 'Women\'s Handbag', price: 900, image: 'https://images.unsplash.com/photo-1620921443209-20f96bd3a418?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80', category: 'Women', brand: 'Gucci', description: 'A luxurious handbag crafted from genuine leather. Features a classic design with a modern twist.' },
        { id: 7, name: 'Running Shoes', price: 850, image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80', category: 'Men', brand: 'Adidas', description: 'Lightweight running shoes designed for maximum performance and comfort. Features responsive cushioning.' },
        { id: 8, name: 'Summer Hat', price: 150, image: 'https://images.unsplash.com/photo-1533050487297-09b450131914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80', category: 'Accessories', brand: 'Zara', description: 'A stylish straw hat to protect you from the sun. Perfect for the beach or a day out in the city.' },
    ],
    categories: [
        { id: 1, name: 'Men', image: 'https://images.unsplash.com/photo-1603581578160-593b4a696323?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' },
        { id: 2, name: 'Women', image: 'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' },
        { id: 3, name: 'Kids', image: 'https://images.unsplash.com/photo-1503944583220-79d6f823f85a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80' },
        { id: 4, name: 'Accessories', image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' },
        { id: 5, name: 'Electronics', image: 'https://images.unsplash.com/photo-1587831990711-23d284c6453b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80' },
    ],
    brands: [
        { id: 1, name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
        { id: 2, name: 'Adidas', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg' },
        { id: 3, name: 'Zara', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg' },
        { id: 4, name: 'Gucci', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Gucci_Logo.svg' },
        { id: 5, name: 'Rolex', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Rolex_logo.svg' },
        { id: 6, name: 'Dell', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg' },
    ]
};

// --- Context for State Management ---
const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [page, setPage] = useState('home');
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [notification, setNotification] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    const viewProduct = (product) => {
        setSelectedProduct(product);
        setPage('productDetail');
    };

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingProduct = prevCart.find(item => item.id === product.id);
            if (existingProduct) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        showNotification(`${product.name} added to cart!`);
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, amount) => {
        setCart(prevCart => prevCart.map(item =>
            item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
        ));
    };

    const toggleWishlist = (product) => {
        setWishlist(prevWishlist => {
            const isInWishlist = prevWishlist.some(item => item.id === product.id);
            if (isInWishlist) {
                showNotification(`${product.name} removed from wishlist!`);
                return prevWishlist.filter(item => item.id !== product.id);
            } else {
                showNotification(`${product.name} added to wishlist!`);
                return [...prevWishlist, product];
            }
        });
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.id === productId);
    };

    const login = () => {
        setIsLoggedIn(true);
        setPage('home');
        showNotification('Successfully logged in!');
    };

    const logout = () => {
        setIsLoggedIn(false);
        setPage('login');
        showNotification('Successfully logged out!');
    };
    
    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <AppContext.Provider value={{
            page, setPage, cart, setCart, addToCart, removeFromCart, updateQuantity, cartTotal,
            wishlist, toggleWishlist, isInWishlist,
            isLoggedIn, login, logout,
            notification, showNotification,
            selectedProduct, viewProduct
        }}>
            {children}
        </AppContext.Provider>
    );
};

// --- Reusable Components ---

const Notification = () => {
    const { notification } = useContext(AppContext);
    if (!notification) return null;
    return (
        <div className="fixed top-20 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-fade-in-out">
            {notification}
        </div>
    );
};

const ProductCard = ({ product }) => {
    const { addToCart, toggleWishlist, isInWishlist, viewProduct } = useContext(AppContext);
    const inWishlist = isInWishlist(product.id);

    return (
        <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col">
             <div className="relative cursor-pointer" onClick={() => viewProduct(product)}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
             </div>
             <div className="p-4 flex flex-col flex-grow">
                 <h3 className="text-lg font-semibold text-gray-800 cursor-pointer flex-grow" onClick={() => viewProduct(product)}>{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category} - {product.brand}</p>
                <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-green-600">{product.price} EGP</p>
                    <div className="flex items-center gap-2">
                         <button onClick={() => toggleWishlist(product)} className="bg-gray-200 p-2 rounded-full text-gray-700 hover:text-red-500 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${inWishlist ? 'text-red-500 fill-current' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                            </svg>
                        </button>
                        <button onClick={() => addToCart(product)} className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                           Add
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Page Components ---

const HomePage = () => (
    <div>
        <header className="bg-gray-100 p-8 rounded-lg mb-8 text-center">
            <h1 className="text-4xl font-bold text-green-700">Welcome to JS Shop</h1>
            <p className="text-gray-600 mt-2">Your one-stop shop for everything you need.</p>
        </header>
        <ProductsPage />
    </div>
);

const ProductsPage = () => (
    <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockData.products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </section>
);

const ProductDetailPage = () => {
    const { selectedProduct, setPage, addToCart, toggleWishlist, isInWishlist } = useContext(AppContext);

    if (!selectedProduct) {
        return (
            <div className="text-center p-8">
                <h2 className="text-2xl font-semibold">Product not found!</h2>
                <button onClick={() => setPage('products')} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg">
                    Back to Products
                </button>
            </div>
        );
    }
    
    const inWishlist = isInWishlist(selectedProduct.id);

    return (
        <section className="bg-white p-6 rounded-lg shadow-lg">
            <button onClick={() => setPage('products')} className="text-green-600 mb-6 flex items-center gap-2 hover:underline">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Back to Products
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-auto rounded-lg shadow-md object-cover" />
                </div>
                <div>
                    <h2 className="text-4xl font-bold text-gray-800">{selectedProduct.name}</h2>
                    <p className="text-lg text-gray-500 mt-2">{selectedProduct.category} - <span className="font-semibold">{selectedProduct.brand}</span></p>
                    <p className="text-gray-700 my-4 text-base leading-relaxed">{selectedProduct.description}</p>
                    <p className="text-4xl font-bold text-green-600 my-6">{selectedProduct.price} EGP</p>
                    <div className="flex items-center gap-4">
                        <button onClick={() => addToCart(selectedProduct)} className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-transform hover:scale-105 flex-grow">
                            Add to Cart
                        </button>
                        <button onClick={() => toggleWishlist(selectedProduct)} className="border-2 p-3 rounded-lg hover:border-red-500 transition-colors">
                             <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors ${inWishlist ? 'text-red-500 fill-current' : 'text-gray-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};


const CategoriesPage = () => (
    <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {mockData.categories.map(category => (
                <div key={category.id} className="border rounded-lg overflow-hidden shadow-sm text-center p-4 hover:shadow-lg transition-shadow cursor-pointer">
                    <img src={category.image} alt={category.name} className="w-full h-32 object-cover mb-4 rounded"/>
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                </div>
            ))}
        </div>
    </section>
);

const BrandsPage = () => (
     <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Shop by Brand</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {mockData.brands.map(brand => (
                <div key={brand.id} className="border rounded-lg flex items-center justify-center p-4 shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
                    <img src={brand.logo} alt={brand.name} className="h-10 sm:h-12 md:h-16 object-contain"/>
                </div>
            ))}
        </div>
    </section>
);

const WishlistPage = () => {
    const { wishlist, toggleWishlist, addToCart } = useContext(AppContext);

    if (wishlist.length === 0) {
        return <div className="text-center p-8">
            <h2 className="text-2xl font-semibold">Your Wishlist is Empty</h2>
            <p className="text-gray-500 mt-2">Add items you love to your wishlist!</p>
        </div>
    }

    return (
        <section>
            <h2 className="text-3xl font-bold mb-6">Your Wishlist</h2>
            <div className="space-y-4">
                {wishlist.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg shadow-sm">
                        <div className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded"/>
                            <div>
                                <h3 className="font-semibold text-lg">{item.name}</h3>
                                <p className="text-green-600 font-bold">{item.price} EGP</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                             <button onClick={() => addToCart(item)} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                                Add to Cart
                            </button>
                            <button onClick={() => toggleWishlist(item)} className="text-red-500 hover:text-red-700">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, setPage } = useContext(AppContext);
    
    if (cart.length === 0) {
        return <div className="text-center p-8">
            <h2 className="text-2xl font-semibold">Your Cart is Empty</h2>
            <p className="text-gray-500 mt-2">Looks like you haven't added anything to your cart yet.</p>
        </div>
    }

    return (
        <section className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-3xl font-bold mb-6">Your Shopping Cart</h2>
            <div className="space-y-4">
                {cart.map(item => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between p-4 border rounded-lg shadow-sm bg-white">
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded"/>
                            <div>
                                <h3 className="font-semibold text-lg">{item.name}</h3>
                                <p className="text-green-600 font-bold">{item.price} EGP</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center border rounded">
                                <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 text-lg">-</button>
                                <span className="px-4 py-1">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 text-lg">+</button>
                            </div>
                            <p className="font-bold w-24 text-center">{(item.price * item.quantity).toFixed(2)} EGP</p>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-gray-800">Total: <span className="text-green-600">{cartTotal.toFixed(2)} EGP</span></h3>
                <button onClick={() => setPage('payment')} className="mt-4 sm:mt-0 bg-green-600 text-white w-full sm:w-auto px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-transform hover:scale-105">
                    Proceed to Checkout
                </button>
            </div>
        </section>
    );
};

const AuthForm = ({ isLogin = true }) => {
    const { login, setPage, showNotification } = useContext(AppContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(isLogin) {
            login();
        } else {
            setPage('login');
            showNotification('Registration successful! Please log in.');
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10">
            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
                <h2 className="text-2xl font-bold text-center mb-6">{isLogin ? 'Login' : 'Create Account'}</h2>
                {!isLogin && (
                     <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Name</label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name" type="text" placeholder="Your Name" required/>
                    </div>
                )}
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="email@example.com" required/>
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" required/>
                    {isLogin && <a onClick={() => setPage('forgot-password')} className="inline-block align-baseline font-bold text-sm text-green-600 hover:text-green-800 cursor-pointer">Forgot Password?</a>}
                </div>
                <div className="flex items-center justify-between">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                    <a onClick={() => setPage(isLogin ? 'register' : 'login')} className="inline-block align-baseline font-bold text-sm text-green-600 hover:text-green-800 cursor-pointer">
                        {isLogin ? 'Create an Account' : 'Already have an account?'}
                    </a>
                </div>
            </form>
        </div>
    );
};

const ForgotPasswordPage = () => {
    const { setPage, showNotification } = useContext(AppContext);
    const handleSubmit = (e) => {
        e.preventDefault();
        showNotification('If an account exists, a reset link has been sent.');
        setPage('login');
    }
    return (
        <div className="max-w-md mx-auto mt-10">
            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
                <h2 className="text-2xl font-bold text-center mb-2">Forgot Password</h2>
                <p className="text-center text-gray-600 mb-6">Enter your email to receive a reset link.</p>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="email@example.com" required/>
                </div>
                <div className="flex items-center justify-between">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                        Send Reset Link
                    </button>
                     <a onClick={() => setPage('login')} className="inline-block align-baseline font-bold text-sm text-gray-600 hover:text-gray-800 cursor-pointer">
                        Back to Login
                    </a>
                </div>
            </form>
        </div>
    )
}

const PaymentPage = () => {
    const { setCart, setPage, showNotification, cartTotal } = useContext(AppContext);
    
    const handlePayment = (e) => {
        e.preventDefault();
        showNotification('Payment Successful! Thank you for your order.');
        setCart([]);
        setPage('home');
    }

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <form onSubmit={handlePayment} className="bg-white shadow-lg rounded-lg p-8">
                <h2 className="text-3xl font-bold text-center mb-6">Checkout</h2>
                
                <div className="border p-4 rounded-lg mb-6">
                    <h3 className="text-xl font-semibold mb-2">Order Summary</h3>
                    <div className="flex justify-between text-gray-700">
                        <span>Subtotal</span>
                        <span>{cartTotal.toFixed(2)} EGP</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                        <span>Shipping</span>
                        <span>50.00 EGP</span>
                    </div>
                    <hr className="my-2"/>
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>{(cartTotal + 50).toFixed(2)} EGP</span>
                    </div>
                </div>

                <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <input className="form-input" type="text" placeholder="Full Name" required />
                    <input className="form-input" type="email" placeholder="Email" required />
                    <input className="form-input md:col-span-2" type="text" placeholder="Address" required />
                    <input className="form-input" type="text" placeholder="City" required />
                    <input className="form-input" type="text" placeholder="Phone Number" required />
                </div>

                 <h3 className="text-xl font-semibold mb-4">Payment Details</h3>
                 <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Card Number</label>
                    <input className="form-input" type="text" placeholder="**** **** **** ****" required />
                 </div>
                 <div className="grid grid-cols-2 gap-4 mb-6">
                    <input className="form-input" type="text" placeholder="MM / YY" required />
                    <input className="form-input" type="text" placeholder="CVC" required />
                 </div>
                
                <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all">
                    Pay Now
                </button>
            </form>
            <style>{`
                .form-input {
                    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
                    appearance: none;
                    border-radius: 0.375rem;
                    border: 1px solid #D1D5DB;
                    width: 100%;
                    padding: 0.75rem 1rem;
                    color: #374151;
                    line-height: 1.25;
                }
                .form-input:focus {
                    outline: none;
                    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.3);
                    border-color: #10B981;
                }
            `}</style>
        </div>
    )
}


// --- Layout Components ---

const Navbar = () => {
    const { setPage, cart, wishlist, isLoggedIn, logout } = useContext(AppContext);
    return (
        <nav className="bg-white shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <a onClick={() => setPage('home')} className="text-2xl font-bold text-green-600 cursor-pointer">JS Shop</a>
                
                {isLoggedIn &&
                    <div className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
                        <a onClick={() => setPage('home')} className="hover:text-green-600 cursor-pointer">Home</a>
                        <a onClick={() => setPage('products')} className="hover:text-green-600 cursor-pointer">Products</a>
                        <a onClick={() => setPage('categories')} className="hover:text-green-600 cursor-pointer">Categories</a>
                        <a onClick={() => setPage('brands')} className="hover:text-green-600 cursor-pointer">Brands</a>
                    </div>
                }

                <div className="flex items-center gap-4">
                    {isLoggedIn ? (
                        <>
                            <a onClick={() => setPage('wishlist')} className="relative text-gray-600 hover:text-green-600 cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>
                                {wishlist.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{wishlist.length}</span>}
                            </a>
                             <a onClick={() => setPage('cart')} className="relative text-gray-600 hover:text-green-600 cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cart.reduce((a,c) => a + c.quantity, 0)}</span>}
                            </a>
                            <button onClick={logout} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm font-semibold">Logout</button>
                        </>
                    ) : (
                         <>
                            <a onClick={() => setPage('login')} className="text-gray-600 hover:text-green-600 cursor-pointer font-medium">Login</a>
                            <a onClick={() => setPage('register')} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold cursor-pointer">Register</a>
                         </>
                    )}
                </div>
            </div>
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-gray-800 text-white mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
            <p>&copy; {new Date().getFullYear()} JS Shop. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-1">Created for Route Academy Assignment</p>
        </div>
    </footer>
);


// --- Main App Component ---

function App() {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
}

const AppContent = () => {
    const { page, isLoggedIn } = useContext(AppContext);

    const renderPage = () => {
        if (!isLoggedIn) {
            switch (page) {
                case 'register':
                    return <AuthForm isLogin={false} />;
                case 'forgot-password':
                    return <ForgotPasswordPage />;
                default:
                    return <AuthForm isLogin={true} />;
            }
        }
        
        switch (page) {
            case 'home':
                return <HomePage />;
            case 'products':
                return <ProductsPage />;
            case 'productDetail':
                return <ProductDetailPage />;
            case 'categories':
                return <CategoriesPage />;
            case 'brands':
                return <BrandsPage />;
            case 'wishlist':
                return <WishlistPage />;
            case 'cart':
                return <CartPage />;
            case 'payment':
                return <PaymentPage />;
            default:
                return <HomePage />;
        }
    };
    
    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Notification />
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                {renderPage()}
            </main>
            <Footer />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap');
                body {
                    font-family: 'Cairo', sans-serif;
                }
                .animate-fade-in-out {
                    animation: fadeInOut 3s ease-in-out forwards;
                }
                @keyframes fadeInOut {
                    0%, 100% { opacity: 0; transform: translateY(-20px); }
                    10%, 90% { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default App;




