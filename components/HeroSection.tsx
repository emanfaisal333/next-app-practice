import styles from "../styles/HeroSection.module.css";
import Image from "next/image";

const HeroSection: React.FC = () => {
  return (
  
    <div className={styles.heroContainer} id='home'>
      <Image
       src="/heroImage.png"
        alt="Hero"
        width={450}
        height={350}
        className={styles.heroImage} />
      <div className={styles.heroText}>
        <h1 className={styles.title}>the autumn equinox</h1>
        <p className={styles.subtitle}>
          When the leaves begin to fall, so do our new releases for the season.
        </p>
        <button className={styles.shopButton} >SHOP NOW</button>
      </div>
    </div>
  );
};

export default HeroSection;
 
 
 
 