
export async function onGetProductInfo(req, res)   {
  
  // Request params
  const productId = req.params.id || "default-id"; 
  
  // Sample product information
  const productInfo = {
    id: productId,
    name: "Manufacture sand",
    company: "Ramchandra pvt.Ltp",
    gstn: '99ABCDE1234F1Z9',
    price: 4200,
    currency: "INR",
    rating: 4.5,
    gst: 5,
    availability: "In Stock",
    verified: true,
    note:'This is a sample product used for demonstration purposes only.',
    termsAndConditions: 'All sales are final. No returns or exchanges accepted.',
    media: [
      {
        type: 'image',
        url: "",
      },
      {
        type: 'image',
        url: "",
      },
      {
        type: 'image',
        url: "",
      },
    ],
  };

  res.json({
    code: 200,
    data: productInfo,
    message: "Product information retrieved successfully",
  })
}