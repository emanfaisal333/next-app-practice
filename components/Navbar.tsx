import React from "react";
import styles from "../styles/Navbar.module.css";
import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbar}>
      {/* Left side links */}
      <div className={styles.navbarLeft}>
        <Link href="#home">HOME</Link>
        <Link href="#products">CATEGORIES</Link>
        <Link href="#aboutus">ABOUT US</Link>
        <Link href="#gifts">GIFTS</Link>
        <Link href="#info">AUTUMN</Link>
        <Link href="/orderhistory">ORDER HISTORY</Link>
      </div>

      {/* Center logo */}
      <div className={styles.navbarLogo}>AURELIA</div>

      {/* Right side: login + cart */}
      <div className={styles.navbarRight}>
        <button className={styles.loginButton}>Login</button>
        <div className={styles.cartIcon}>
          <FiShoppingCart size={20} />
          <span className={styles.cartCount}>0</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
