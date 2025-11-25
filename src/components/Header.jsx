import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/" style={styles.logo}><h1>Tu agenda favorita</h1></Link>

        <div style={styles.links}>
          <Link to="/" style={styles.button}>Inicio</Link>
          <Link to="/create" style={styles.button}>Agregar Contacto</Link>
        </div>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#2f3640",
    padding: "1rem",
    color: "white",
  },
  nav: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "white",
    textDecoration: "none",
    fontSize: "1.3rem",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "1rem",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "1rem",
  },
  button: {
    padding: "0.5rem 1rem",
    backgroundColor: "#00a8ff",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};