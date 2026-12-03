import { addItem,getCart } from "../service/cart.api";
import { useDispatch } from "react-redux";
import {  addItem as addItemToCart,setItems} from "../state/cart.slice.js";

export const useCart = () => {  
    const dispatch=useDispatch(); 

    async function handleAddItem({productId,varientId}){
        try {
            const response=await addItem({productId,varientId});
            dispatch(addItemToCart(response));
        } catch (error) {
            console.log(error);
        }
    }

    async function handleGetCart(){
        const data=await getCart();
        dispatch(setItems(data.cart.item));
    }

    return {handleAddItem, handleGetCart}
}