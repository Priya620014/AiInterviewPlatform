import Payment from "../models/payment.model.js"; 
import crypto from "crypto"
import User from "../models/userModels.js";
import Razorpay from "razorpay";


// export const createOrder = async(req ,res) =>{
//     try{
//         const {planId,amount,credits} = req.body;
//         if(!amount || !credits)
//         {
//             return res.status(400).json({message:"Invalid plan data"});

//         }
//         const options = {
//             amount: amount * 100,
//             currency: "INR",
//             receipt: `receipt_${Date.now()}`,
    
//         };
//         const order = await razorpay.orders.create(options)

//         await Payment.create({
//             userId: req.userId,
//             planId,
//             amount,
//             credits,
//             razorpayOrderId: order.id,
//             status:"created",
//         });
//         res.json(order);
//     }
//     catch(error)
//     {
//        return res.status(500).json({message:'failed to create Razzorpay order ${error}'})
//     }
// }



export const createOrder = async (req, res) => {
    try {
        const { planId, amount, credits } = req.body;

        if (!amount || !credits || !planId) {
            return res.status(400).json({
                message: "Invalid plan data"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        // Initialize Razorpay
        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        // Create Razorpay order
        const order = await razorpay.orders.create(options);

        // Save payment in MongoDB
        await Payment.create({
            userId: req.userId,
            planId,
            amount,
            credits,
            razorpayOrderId: order.id,
            status: "created"
        });

        return res.status(200).json(order);

    } catch (error) {
        console.error("CREATE ORDER ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


export const verifyPayment = async(req,res) =>{
    try{
        const {razorpay_order_id, razorpay_payment_id, razorpay_signature}  = req.body

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body)
        .digest("hex");

        if(expectedSignature !== razorpay_signature)
        {
            return res.status(400).json({message: "Invalid payment signature"})
        }

        const payment = await Payment.findOne({
            razorpayOrderId: razorpay_order_id,
        });

        if(!payment)
        {
            return res.status(400).json({message:"Payment not found"});
        }

        if(payment.status === "paid")
        {
            return res.json({message: "Already processes"});
        }

        payment.status="paid";
        payment.razorpayPaymentId = razorpay_payment_id;
        await payment.save();

        const updatedUser = await User.findByIdAndUpdate(payment.userId, {
            $inc:{credit :payment.credits}
        },{new:true});

        res.json({
            success:true,
            message:"Payment verified and credits added",
            user:updatedUser,
        });

    }
    catch(error)
    {
       return res.status(500).json({message:`failed to verify Razorpay order ${error}`})
    }
}