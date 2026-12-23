const Product = require('../models/Product')

// add products
exports.addProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, stock } = req.body
        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock
        });
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        })
    } catch (error) {
        next(error);
    }
}

// get all products with pagination

const getAllProducts = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const products = await Product.find().skip(skip).limit(limit);
        const totalProducts = await Product.countDocuments();
        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalProducts / limit),
                totalProducts: totalProducts,
                limit: limit
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getAllProducts = getAllProducts;

//update product
exports.updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
                data: null
            })
        }
        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        });
    } catch (error) {
        next(error);
    }
}

// delete product
exports.deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
                data: null
            })
        }
        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct
        })
    } catch (error) {
        next(error);
    }
}