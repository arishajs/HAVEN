import {
    createContext,
    useContext,
    useEffect,
    useState
  } from "react";
  
  const StoreContext = createContext();
  
  export const useStore = () => useContext(StoreContext);
  
  export const StoreProvider = ({ children }) => {
  
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
  
    const [cart, setCart] = useState(() => {
      return JSON.parse(localStorage.getItem("haven-cart") || "[]");
    });
  
    const [wishlist, setWishlist] = useState(() => {
      return JSON.parse(localStorage.getItem("haven-wishlist") || "[]");
    });
  
    // Fetch products from API
    useEffect(() => {
      const fetchProducts = async () => {
        try {
          setLoading(true);
  
          const response = await fetch(
            "https://dummyjson.com/products/category/furniture?limit=100"
          );
  
          if (!response.ok) {
            throw new Error("Unable to load products");
          }
  
          const data = await response.json();
          setProducts(data.products || []);
  
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
  
      fetchProducts();
    }, []);
  
    // Save cart
    useEffect(() => {
      localStorage.setItem("haven-cart", JSON.stringify(cart));
    }, [cart]);
  
    // Save wishlist
    useEffect(() => {
      localStorage.setItem("haven-wishlist", JSON.stringify(wishlist));
    }, [wishlist]);
  
    // Add product to cart
    const addToCart = (product) => {
      setCart(prev => {
        const existing = prev.find(item => item.id === product.id);
  
        if (existing) {
          return prev.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
  
        return [...prev, { ...product, quantity: 1 }];
      });
    };
  
    // Remove product
    const removeFromCart = (id) => {
      setCart(prev => prev.filter(item => item.id !== id));
    };
  
    // Update quantity
    const updateQuantity = (id, amount) => {
      setCart(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + amount) }
            : item
        )
      );
    };
  
    // Wishlist
    const toggleWishlist = (product) => {
      setWishlist(prev => {
        const exists = prev.some(item => item.id === product.id);
  
        return exists
          ? prev.filter(item => item.id !== product.id)
          : [...prev, product];
      });
    };
  
    const isWishlisted = (id) =>
      wishlist.some(item => item.id === id);
  
    const cartCount = cart.reduce(
      (total, item) => total + item.quantity, 0
    );
  
    const cartTotal = cart.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );
  
    return (
      <StoreContext.Provider value={{
        products,
        loading,
        error,
        cart,
        wishlist,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        isWishlisted
      }}>
        {children}
      </StoreContext.Provider>
    );
  };