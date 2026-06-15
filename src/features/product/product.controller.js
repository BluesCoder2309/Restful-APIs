import ProductModel from "./product.model.js";

export default class ProductController {
   getAllProduct(req, res) {
      const products = ProductModel.getAll();
      res.status(200).send(products);
   }

   addProduct(req, res) {
      const { name, price, sizes, category, desc } = req.body;
      const newProduct = {
         name,
         desc: desc || "",
         price: parseFloat(price),
         sizes: sizes ? sizes.split(",") : [],
         imageUrl: req.file.filename,
         category: category || "",
      };
      const createdRecord = ProductModel.add(newProduct);
      res.status(201).send(createdRecord);
   }

   getOneProduct(req, res) {
      const id = req.params.id;
      const product = ProductModel.get(id);
      if (!product) {
         res.status(404).send("Product not found");
      } else {
         return res.status(200).send(product);
      }
   }

   rateProduct(req, res) {}

   filterProducts(req, res) {
      // Extract values from query parameters
      const minPrice = parseFloat(req.query.minPrice);
      const maxPrice = parseFloat(req.query.maxPrice);
      const category = req.query.category;

      const result = ProductModel.filter(minPrice, maxPrice, category);
      return res.status(200).send(result);
   }
}
