import cartModel from "../model/cart.model.js";
import productModel from "../model/product.model.js";
import { stockOfVariant } from "../dao/product.dao.js";

export const addToCart = async (req, res) => {
    const { productId, varientId } = req.params;
    const { quantity=1 } = req.body;
    const product=await productModel.findByOne({
        _id: productId,
        "varient._id": varientId
    });
    if(!product){
        return res.status(404).json({message:"Product or variant not found",success:false});
    }
    // Continue with adding to cart logic

    const cart=(await cartModel.findOne({user:req.user._id})) || new cartModel({user:req.user._id });

    const isProductAlreadyInCart=cart.items.some(item=>item.product.toString()===productId && item.variant.toString()===varientId);

    const stock=await stockOfVariant(productId,varientId);
    if(isProductAlreadyInCart){
        const quantityIncart=cart.items.find(item=>item.product.toString()===productId && item.variant.toString()===varientId).quantity;
        if(quantityIncart + quantity > stock){
            return res.status(400).json({message:"Not enough stock available",success:false});
        }

        await cartModel.findOneAndUpdate(
            {user:req.user._id,"items.product":productId,"items.variant":varientId},
            {$inc:{"items.$.quantity":quantity}},
            {new:true}
        );

        return res.status(200).json({message:"Cart updated successfully",success:true});
    }

    if(quantity>stock){
        return res.status(400).json({message:"Not enough stock available",success:false});
    }
    
    cart.items.push({
        product: productId,
        variant: varientId,
        quantity: quantity,
        price:product.price
    });

    await cart.save();

    return res.status(200).json({message:"Product added to cart successfully",success:true});

}

export const getCart = async (req,res)=>{
    let cart=await cartModel.findOne({user:req.user._id}).populate("items.product");
    if(!cart){
        cart=new cartModel({user:req.user._id,items:[]});
    }
    res.status(200).json({message:"Cart retrieved successfully",success:true,data:cart});

}