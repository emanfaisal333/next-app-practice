import styles from "../../styles/ProductDetails.module.css";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import axios from "axios";

interface Product {
   productId : string, 
  name: string;
  price: number;
  description: string;
  image: string;
  material: string;
}
const ProductDetails: React.FC = () =>{

    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const {productId} = router.query;

    // const product: Product = {
    //     name: "Elegant Necklace",
    //     price: 12000,
    //     description: "A beautiful necklace crafted for special occasions.",
    //     image: "/necklace.png",
    //     material: "Gold-plated metal",
    // };

    useEffect(() => {
        if (productId) {
        axios
            .get(`/api/productDetails/${productId}`)
            .then((res) => setProduct(res.data))
            .catch((err) => console.error("Error fetching product:", err));

            console.log("Product on frontend: ", product);
        }
    }, [productId]);

  if (!product) return <p>Loading...</p>;

    return(

        <div className={styles.productPage}>
            <div className={styles.backRow}>
                <div className={styles.backLink} style={{ cursor: "pointer" }}>
                ← BACK TO SELECTION
                </div>
            </div>

            <div className={styles.mainContent}>
                {/* Image Section */}
                <div className={styles.imageSection}>
                {/* <img
                    src={product.image}
                    alt={product.name}
                    className={styles.productImage}
                /> */}
                </div>

                {/* Details Section */}
                <div className={styles.detailsSection}>
                <div className={styles.topRow}>
                    <h1 className={styles.productTitle}>{product.name}</h1>
                </div>

                <p className={styles.productPrice}>{product.price} PKR</p>
                <p className={styles.productDescription}>{product.description}</p>

                <button className={styles.buyButton}>BUY NOW</button>
                <button className={styles.addedButton}>ADD TO CART</button>

                <p style={{ color: "orange", marginTop: "0.5rem" }}>
                    Hurry! Only 5 left in stock.
                </p>

                {/* Accordion (static content) */}
                <div className={styles.accordionItem}>
                    <div className={styles.accordionHeader}>
                    <span>MATERIAL</span>
                    <span className={styles.icon}>&#x2304;</span>
                    </div>
                    <div className={`${styles.accordionContent} ${styles.open}`}>
                    <p>This product is crafted using {product.material}.</p>
                    </div>
                </div>
                </div>
            </div>
            </div>
                
    )

}

export default ProductDetails