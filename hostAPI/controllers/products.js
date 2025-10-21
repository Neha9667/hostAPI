const Product = require("../models/product");

const getAllProducts = async (req, res) => {
  const { company, name, featured, sort, select } = req.query;
  const queryObject = {};

  console.log("Received Query Parameters:", req.query);

  if (company) {
    queryObject.company = company;
  }

  if (featured) {
    queryObject.featured = featured;
  }
  if (name) {
    queryObject.name = { $regex: name, $options: "i" };
  }

  let apiData = Product.find(queryObject);

  if (sort) {
    let sortFix = sort.replace(",", " ");
    // queryObject.sort = sortFix;

    apiData = apiData.sort(sortFix);
  }

  if (select) {
    // let selectFix = select.replace(",", " ");
    let selectFix = select.split(",").join(" ");

    apiData = apiData.select(selectFix);
  }
  // pagination

  // it is a string value we want this to convert in number
  let page = Number(req.query.page) || 1;
  let limit = Number(req.query.limit) || 10;

  let skip = (page - 1) * limit;

  // page=2;
  // limit=3;
  // skip=1*3=3;

  apiData = apiData.skip(skip).limit(limit);
  console.log(queryObject);
  // console.log(req.query); it gives an empty string

  // const Products = await Product.find({});

  // const Products = await Product.find({ name: "iphone" });

  // const Products = await Product.find(req.query);

  // const Products = await Product.find(queryObject).sort(sort);

  const Products = await apiData;

  // res.status(200).json({ msg: "I am getAllProducts" });
  // res.status(200).json({ Products });

  res.status(200).json({ Products, nbHits: Products.length });
};

const getAllProductsTesting = async (req, res) => {
  console.log(req.query);

  // const Products = await Product.find({});

  // but it does not work in postman
  // const Products = await Product.find({ company: "apple" });

  // const Products = await Product.find(req.query).sort("price");

  // const Products = await Product.find(req.query).sort("name -price");

  // Now using select() method

  // const Products = await Product.find(req.query).select("name company");

  const Products = await Product.find(req.query).skip(2);

  // res.status(200).json({ msg: "I am getAllProductsTesting" });
  res.status(200).json({ Products });
};

module.exports = { getAllProducts, getAllProductsTesting };
