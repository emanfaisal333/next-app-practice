import styles from "../styles/AboutUs.module.css";
import Image from "next/image";

const AboutUs: React.FC = () => {
  return (
  
      <div className={styles.container} id="aboutus">
      <div className={styles.imageContainer}>

        <Image
          src='/aboutus.png'
          alt="About Us"
          width={400}
          height={200}
          className={styles.image}

        />
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.textContainer}>
          <h1 className={styles.heading}>
            About Us
          </h1>
          <p className={styles.paragraph}>
            At Aurelia, we celebrate timeless elegance and exquisite craftsmanship. Every piece of jewellery we create tells a story of passion, beauty, and individuality.
          </p>
          <p className={styles.paragraph}>
            Our mission is to bring you jewellery that not only complements your style but also becomes a cherished part of your story. We blend artistry and precision to craft pieces that are truly unforgettable.”
          </p>
          <p className={styles.paragraph}>
            To be recognized as a brand synonymous with luxury, authenticity, and exceptional customer experience, inspiring confidence and joy in every wearer.
          </p>
         
        </div>
      </div>
      
    </div>
   
  );
};

export default AboutUs;
