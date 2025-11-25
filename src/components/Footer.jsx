
export const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p> Agenda de contactos digital realizada con: React <img style={{width: "25px", height: "25px"}} src="src/assets/imagen react.png" alt="logo" /> </p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: "center",
    padding: "1rem",
    marginTop: "2rem",
    backgroundColor: "#dcdde1",
    color: "#333",
    fontSize: "0.9rem",
  },
};