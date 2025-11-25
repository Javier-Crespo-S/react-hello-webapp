import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

export const Layout = () => {
  return (
    <div style={styles.app}>
      <Header />

      <main style={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f5f6fa",
  },
  main: {
    width: "100vh",
    margin: "0 auto",
    padding: "2rem",
    flex: 1,
    boxSizing: "border-box",
    
  },
};