import React from "react";
import styles from "../../styles/Products.module.css";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import axios from "axios";

interface Product {
  productId: string;
  name: string;
  price: number;
  image: string;
}

const Products: React.FC = () => {

  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const { category } = router.query; // e.g. /products?category=Necklace

  useEffect(() => {
    if (!category) return;

    const fetchProducts = async () => {
      try {
        const res = await axios.get(`/api/products/${category}`);
        setProducts(res.data);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, [category]);

  
//   const products: Product[] = [
//     { productId: 1, name: "Necklace 1", price: 5000, image: "/n1.png" },
//     { productId: 2, name: "Earrings 1", price: 2500, image: "/n2.png" },
//     { productId: 3, name: "Bracelet 1", price: 3000, image: "/n3.png" },
//     { productId: 4, name: "Charm 1", price: 1500, image: "/n4.png" },
//   ];

    const handleProduct = (productId: string) => {
        router.push(`/productDetails/${productId}`);
    } 

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Products</h2>
        <p className={styles.subtitle}>Explore our collection.</p>
      </div>

      <div className={styles.grid}>
        {products.length > 0 ?(

      
        products.map((product) => (
          <div key={product.productId} className={styles.card} onClick={() => handleProduct(product.productId)}>
            {/* <Image
              src={product.image}
              alt={product.name}
              width={200}
              height={200}
              className={styles.image}
            /> */}
            <p className={styles.productName}>{product.name}</p>
            <p className={styles.price}>PKR {product.price}</p>
          </div>
        ))

          ) : (
            <h3>No products</h3>
          )}
      </div>
    </section>
  );
};

export default Products;
