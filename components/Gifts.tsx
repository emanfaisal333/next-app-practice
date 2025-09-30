import styles from "../styles/Gifts.module.css";
import Image from "next/image";

const Gifts: React.FC = () => {
  return (
  
      <section className={styles.giftSection} id="gifts">
      <div className={styles.textContainer}>
        <h2>Gifts of the season</h2>
        <p>
          Discover timeless jewelry pieces crafted to perfection. Our collection
          blends elegance and style, making it the perfect gift for your loved
          ones this season. Explore unique designs that sparkle with beauty and
          meaning.
        </p>
        <button className={styles.shopButton} >SHOP GIFTS</button>
      </div>
      <div className={styles.imageContainer}>
        <Image
          src="/gifts.png" 
          alt="Jewellery gift collection"
          width={350}
          height={150}
          className={styles.img}
        />
      </div>
    </section>
   
  );
};

export default Gifts;
