import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cartItem, setCartItem] = useState([]);

    // ✅ Add to cart with quantity handling
    const addToCart = (product) => {
        const itemInCart = cartItem.find((item) => item.id === product.id);
        const quantityToAdd = product.quantity || 1;

        if (itemInCart) {
            // Update quantity if product already exists
            const updatedCart = cartItem.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantityToAdd }
                    : item
            );
            setCartItem(updatedCart);
            toast.success("Product quantity increased!");
        } else {
            // Add new product with passed quantity
            setCartItem([...cartItem, { ...product, quantity: quantityToAdd }]);
            toast.success("Product is added to cart!");
        }
    };

    // ✅ Update quantity based on action
    const updateQuantity = (cartItem, productId, action) => {
        setCartItem(
            cartItem
                .map((item) => {
                    if (item.id === productId) {
                        let newQuantity = item.quantity;
                        if (action === "increase") {
                            newQuantity += 1;
                            toast.success("Quantity increased!");
                        } else if (action === "decrease") {
                            newQuantity -= 1;
                            toast.success("Quantity decreased!");
                        }
                        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
                    }
                    return item;
                })
                .filter((item) => item !== null) // Remove if quantity is 0
        );
    };

    // ✅ Remove item from cart
    const deleteItem = (productId) => {
        setCartItem(cartItem.filter((item) => item.id !== productId));
        toast.success("Product removed from cart!");
    };

    return (
        <CartContext.Provider
            value={{ cartItem, setCartItem, addToCart, updateQuantity, deleteItem }}
        >
            {children}
        </CartContext.Provider>
    );
};

// ✅ Hook for using cart context
export const useCart = () => useContext(CartContext);
