import { useContext, createContext, useState } from "react";

const kartContext = createContext();

const KartProvider = ({ children }) => {
    const [kartItems, setKartItems] = useState([])
    const totalQty = kartItems.reduce((total, item) => total + item.quantity, 0);
    const sum = kartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const kartValue = sum.toFixed(2)


    const updateQuantity = (id, change) => {
        setKartItems(prevKart => {
            return prevKart.map(product => {
                if (product.id === id) {
                    const newQuantity = product.quantity + change;
                    return { ...product, quantity: Math.max(1, newQuantity) };
                }
                return product;
            });
        });
    }

    const AddKart = (product) => {
        if (kartItems.some(item => item.id === product.id)) {
            console.log('Product already in kart');
            updateQuantity(product.id, 1);
        } else {
            setKartItems([...kartItems, {...product , quantity : 1}]);
            console.log('product :>> ', product);
        }
    }

    const RemoveKart = (index) => {
        let Kart = [...kartItems]
        Kart.splice(index, 1);
        setKartItems(Kart);
        console.log('kart.index',index);
    }
    return (
        <kartContext.Provider value={{ kartItems, AddKart, setKartItems, RemoveKart, updateQuantity, totalQty, kartValue }}>
            {children}
        </kartContext.Provider>
    )
}

export const useKart = () => {
    return useContext(kartContext)
};
export default KartProvider;