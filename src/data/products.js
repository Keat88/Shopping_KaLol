import women1 from "../assets/women/women.png";
import women2 from "../assets/women/women2.jpg";
import women3 from "../assets/women/women3.jpg";
import women4 from "../assets/women/women4.jpg";
import shirt1 from "../assets/shirt/shirt.png";
import shirt2 from "../assets/shirt/shirt2.png";
import shirt3 from "../assets/shirt/shirt3.png";
import heroWomen from "../assets/hero/women.png";
import heroShop from "../assets/hero/shopping.png";
import heroSale from "../assets/hero/sale.png";

export const categories = [
  { id: "women", name: "Women", slug: "women", description: "Modern silhouettes, elevated essentials, and everyday statement pieces.", image: women1 },
  { id: "men", name: "Men", slug: "men", description: "Refined casualwear and smart staples built for comfort and confidence.", image: shirt1 },
  { id: "kids", name: "Kids", slug: "kids", description: "Play-ready styles made with soft fabrics and durable finishes.", image: women3 },
  { id: "accessories", name: "Accessories", slug: "accessories", description: "Complete every look with curated accessories and finishing touches.", image: women4 },
  { id: "electronics", name: "Electronics", slug: "electronics", description: "Smart lifestyle picks and daily tech essentials for modern living.", image: heroShop },
];

export const brands = ["Keat", "Northlane", "Urban Loom", "Pulse", "Aura"];

export const products = [
  { id: "p1", name: "Aurora Linen Shirt", slug:"aurora-linen-shirt", category:"women", brand:"Aura", price:49, originalPrice:69, rating:4.8, reviews:124, stock:18, badge:"Best Seller", image:women1, images:[women1,women2,women3], description:"A breathable linen blend shirt with a relaxed drape, designed for polished everyday wear.", specs:{Material:"Linen blend",Fit:"Relaxed",Care:"Machine wash cold"}, tags:["new","featured","women"] },
  { id: "p2", name: "Mesa Printed Dress", slug:"mesa-printed-dress", category:"women", brand:"Keat", price:59, originalPrice:79, rating:4.6, reviews:88, stock:12, badge:"New", image:women2, images:[women2,women1,women4], description:"A lightweight printed dress with fluid movement and an easy silhouette for day-to-night styling.", specs:{Material:"Viscose",Fit:"Regular",Care:"Hand wash"}, tags:["new","trending","women"] },
  { id: "p3", name: "Sable Everyday Tote", slug:"sable-everyday-tote", category:"accessories", brand:"Urban Loom", price:39, originalPrice:55, rating:4.5, reviews:64, stock:25, badge:"Sale", image:women4, images:[women4,heroShop], description:"A structured everyday tote with roomy compartments and a clean premium finish.", specs:{Material:"Vegan leather",Fit:"One size",Care:"Wipe clean"}, tags:["featured","accessories"] },
  { id: "p4", name: "Marin Casual Shirt", slug:"marin-casual-shirt", category:"men", brand:"Northlane", price:42, originalPrice:60, rating:4.7, reviews:142, stock:20, badge:"Trending", image:shirt1, images:[shirt1,shirt2,shirt3], description:"A crisp casual shirt tailored for comfort, with a versatile look that works from office to weekend.", specs:{Material:"Cotton",Fit:"Slim",Care:"Machine wash"}, tags:["featured","men","trending"] },
  { id: "p5", name: "Atlas Printed Shirt", slug:"atlas-printed-shirt", category:"men", brand:"Pulse", price:45, originalPrice:45, rating:4.4, reviews:53, stock:15, badge:"Popular", image:shirt2, images:[shirt2,shirt1], description:"A bold printed shirt made from soft cotton for breathable all-day comfort.", specs:{Material:"Cotton",Fit:"Regular",Care:"Machine wash"}, tags:["men"] },
  { id: "p6", name: "Vista Comfort Tee", slug:"vista-comfort-tee", category:"men", brand:"Keat", price:28, originalPrice:35, rating:4.3, reviews:39, stock:30, badge:"Deal", image:shirt3, images:[shirt3,shirt1], description:"An ultra-soft tee with a clean neckline and durable fabric for everyday rotation.", specs:{Material:"Cotton jersey",Fit:"Regular",Care:"Machine wash"}, tags:["men","new"] },
  { id: "p7", name: "Luna Sunglasses", slug:"luna-sunglasses", category:"accessories", brand:"Aura", price:34, originalPrice:50, rating:4.6, reviews:77, stock:22, badge:"Hot", image:women3, images:[women3,women4], description:"Statement sunglasses with UV protection and a lightweight frame for daily wear.", specs:{Material:"Acetate",Fit:"One size",Care:"Use case"}, tags:["accessories","trending"] },
  { id: "p8", name: "Harbor Kids Set", slug:"harbor-kids-set", category:"kids", brand:"Keat", price:36, originalPrice:48, rating:4.7, reviews:41, stock:16, badge:"Kids Pick", image:women3, images:[women3,women2], description:"A playful, comfortable outfit set designed for movement and easy care.", specs:{Material:"Cotton blend",Fit:"Regular",Care:"Machine wash"}, tags:["kids","featured"] },
  { id: "p9", name: "Pulse Wireless Buds", slug:"pulse-wireless-buds", category:"electronics", brand:"Pulse", price:79, originalPrice:99, rating:4.5, reviews:210, stock:14, badge:"Tech", image:heroShop, images:[heroShop,heroSale], description:"Compact wireless earbuds with clear sound, long battery life, and fast pairing.", specs:{Material:"Matte plastic",Fit:"In-ear",Care:"Keep dry"}, tags:["electronics","featured"] },
  { id: "p10", name: "Northlane Smart Watch", slug:"northlane-smart-watch", category:"electronics", brand:"Northlane", price:129, originalPrice:159, rating:4.6, reviews:156, stock:10, badge:"New", image:heroSale, images:[heroSale,heroShop], description:"A sleek smart watch with fitness tracking, notifications, and all-day battery performance.", specs:{Material:"Aluminum",Fit:"Adjustable",Care:"Wipe clean"}, tags:["electronics","new","trending"] },
  { id: "p11", name: "Urban Crossbody Bag", slug:"urban-crossbody-bag", category:"accessories", brand:"Urban Loom", price:44, originalPrice:58, rating:4.4, reviews:59, stock:19, badge:"Style", image:heroWomen, images:[heroWomen,women4], description:"A compact crossbody bag with premium hardware and smart storage for essentials.", specs:{Material:"Vegan leather",Fit:"Adjustable strap",Care:"Wipe clean"}, tags:["accessories","new"] },
  { id: "p12", name: "Keat Kids Hoodie", slug:"keat-kids-hoodie", category:"kids", brand:"Keat", price:32, originalPrice:40, rating:4.8, reviews:33, stock:21, badge:"Comfort", image:shirt3, images:[shirt3,shirt2], description:"A cozy hoodie for kids with soft fleece lining and durable everyday construction.", specs:{Material:"Fleece",Fit:"Regular",Care:"Machine wash"}, tags:["kids","new"] },
];

products.forEach((product) => { product.inStock = product.stock > 0; });

export const testimonials = [
  { id:1, name:"Maya Chen", role:"Verified Buyer", rating:5, text:"The shopping experience feels polished from start to finish. Checkout was smooth and the product quality exceeded expectations.", avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face" },
  { id:2, name:"Jordan Patel", role:"Frequent Shopper", rating:5, text:"I love the clean design and fast navigation. Filtering products is easy, and the mobile layout feels premium.", avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face" },
  { id:3, name:"Sophia Nguyen", role:"Style Enthusiast", rating:4, text:"Beautiful product cards and great attention to detail. The wishlist and cart experience make browsing genuinely enjoyable.", avatar:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face" },
];
