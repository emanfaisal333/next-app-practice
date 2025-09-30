import styles from "../styles/CategorySection.module.css";
import Image from "next/image";
import { useRouter } from "next/router";

const CategorySection: React.FC = () => {

   const router = useRouter();
   const categories = [
    { name: "Necklace", image: "/necklace.png" },
    { name: "Earrings", image: "/earings.png" },
    { name: "Bracelet", image: "/bracelets.png" },
    { name: "Charm", image: "/charm.png" },
  ];

//   const handleCategory = (categoryName: string) => {
//     router.push(`/products?category=${categoryName}`);
//   }

const handleCategory = (category: string) => {
    router.push(`/products/${category}`);
  }


  return (

    
    <section className={styles.container} id="products">
      <h2 className={styles.title}>Shop by category</h2>
      <p className={styles.subtitle}>Indulge in what we offer.</p>

      <div className={styles.grid}>
        {categories.map((cat, index) => (
          <div key={index} className={styles.card} onClick={()=> handleCategory(cat.name)}  style={{ cursor: "pointer" }}>
            <Image
              src={cat.image}
              alt={cat.name}
              width={300}
              height={300}
              className={styles.image}
            />
            {/* <img src={cat.image} alt={cat.name} className={styles.image} /> */}
            <p className={styles.label}>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  
      
  );
};

export default CategorySection;


