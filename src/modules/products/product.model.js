import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: {type:String, required:true, trim:true},
        description: {type:String, required:true, trim:true},
        price: {
            type: Number,
            required: true,
            min:1,
            validate: {validator: Number.isInteger, message: "El precio debe ser un entero "}
        },
        stock: {
            type: Number,
            required: true,
            min: 0,
            validate:{validator: Number.isInteger, message: "El stock debe ser un entero"},
        },
        category: {
            type: String,
            enum: ["electronics","clothing", "home", "other"], // enun es para decidir que valores se pueden ingresar, valores ya conocidos
            required: true
        },
        images: [String],
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User", 
            required: true
        },
        status: {
            type: String, 
            enum:["active", "paused", "deleted"], 
            default: "active"
        },
    }, 
    { timestamps: true }
);

export default mongoose.model("Product", productSchema);