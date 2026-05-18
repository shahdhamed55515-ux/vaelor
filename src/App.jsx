import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const products = [
  { id: 1, name: "VOID HOODIE", price: 120 },
  { id: 2, name: "NEON TEE", price: 80 },
  { id: 3, name: "SHADOW JACKET", price: 150 },
];

const page = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 1.5, ease: "easeOut", staggerChildren: 0.3 },
  },
};

const section = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function App() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  const add = (p) => setCart([...cart, p]);
  const remove = (i) => {
    const copy = [...cart];
    copy.splice(i, 1);
    setCart(copy);
  };

  const total = cart.reduce((a, b) => a + b.price, 0);

  return (
    <motion.div
      variants={page}
      initial="hidden"
      animate="show"
      style={styles.page}
    >

      {/* NAV */}
      <header style={styles.navbar}>
        <h2 style={styles.logo}>VAELOR</h2>

        <nav style={styles.nav}>
          {["Home", "Shop", "About", "Contact"].map((i) => (
            <motion.a
              key={i}
              href={"#" + i.toLowerCase()}
              whileHover={{ scale: 1.1, color: "#00f5ff" }}
              style={styles.link}
            >
              {i}
            </motion.a>
          ))}
        </nav>

        <motion.div
          whileTap={{ scale: 0.8 }}
          onClick={() => setOpen(!open)}
          style={styles.cartIcon}
        >
          🛒 {cart.length}
        </motion.div>
      </header>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          style={styles.title}
        >
          VAELOR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={styles.sub}
        >
          Luxury Streetwear • Future Identity
        </motion.p>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          style={styles.button}
        >
          Explore Drop
        </motion.button>
      </section>

      {/* SHOP */}
      <motion.section
        id="shop"
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        style={styles.section}
      >
        <h2>Shop</h2>

        <div style={styles.grid}>
          {products.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              style={styles.card}
            >
              <h3>{p.name}</h3>
              <p>${p.price}</p>

              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => add(p)}
                style={styles.btn}
              >
                Add +
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        id="about"
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        style={styles.about}
      >
        <h2>About</h2>
        <p>
          VAELOR is a futuristic luxury brand built on neon identity and minimal darkness.
        </p>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        style={styles.section}
      >
        <h2>Contact</h2>
        <p>contact@vaelor.com</p>
      </motion.section>

      {/* CART */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={styles.cart}
          >
            <h3>Cart</h3>

            {cart.length === 0 && <p>Empty</p>}

            {cart.map((p, i) => (
              <div key={i} style={styles.item}>
                <span>{p.name}</span>
                <span>${p.price}</span>

                <button onClick={() => remove(i)} style={styles.rm}>
                  x
                </button>
              </div>
            ))}

            <hr />
            <h4>Total: ${total}</h4>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}

/* ===== STYLE ===== */
const styles = {
  page: {
    fontFamily: "Arial",
    background: "radial-gradient(circle at top, #1a1a2e, #050510)",
    color: "white",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 50px",
    position: "sticky",
    top: 0,
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
  },

  logo: {
    color: "#00f5ff",
    textShadow: "0 0 20px #00f5ff",
  },

  nav: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
  },

  cartIcon: {
    cursor: "pointer",
  },

  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: "100px",
    textShadow: "0 0 40px #00f5ff",
  },

  sub: {
    opacity: 0.7,
  },

  button: {
    marginTop: "20px",
    padding: "14px 30px",
    borderRadius: "30px",
    border: "none",
    background: "linear-gradient(90deg,#00f5ff,#8a2be2)",
    color: "white",
    cursor: "pointer",
  },

  section: {
    padding: "100px 50px",
  },

  about: {
    padding: "100px 50px",
    background: "rgba(255,255,255,0.03)",
  },

  grid: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    flex: 1,
    padding: "40px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "15px",
  },

  btn: {
    marginTop: "10px",
    padding: "8px 15px",
    background: "#00f5ff",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
  },

  cart: {
    position: "fixed",
    top: "80px",
    right: "20px",
    width: "280px",
    background: "rgba(0,0,0,0.9)",
    padding: "15px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  rm: {
    background: "red",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
};