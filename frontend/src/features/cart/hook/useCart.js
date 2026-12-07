import { addItem,getCart } from "../service/cart.api";
import { useDispatch } from "react-redux";
import {  addItems,setItems} from "../state/cart.slice";

export const useCart = () => {  
    const dispatch=useDispatch(); 

    async function handleAddItem({productId,varientId}){
        try {
            const response=await addItem({productId,varientId});
            dispatch(addItems(response));
        } catch (error) {
            console.log(error);
        }
    }

    async function handleGetCart() {
    try {
        const response = await getCart();
        dispatch(setItems(response.data.items));
    } catch (error) {
        console.log(error);
    }
}

    return {handleAddItem, handleGetCart}
}