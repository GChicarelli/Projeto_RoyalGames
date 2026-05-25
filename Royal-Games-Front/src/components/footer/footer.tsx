import Link from "next/link"
import styles from "./footer.module.css"

const Footer = () => {
  return (
    <footer id={styles.footer}>
      <img id={styles.LogoFooter} src="../imgs/logo.png" alt="" />
      <nav id={styles.links}>
        <a href="">royalgames@email.com</a>
        <a href="">(11)99999-9999</a>
        <a href="">@RoyalGames</a>
        <Link href="">
        </Link>
      </nav>
    </footer>
  )
}

export default Footer;