import "../styles/Header.css";

function Header({ cartCount, setIsCartOpen}) {
  return (
    <header className="header">
      <h1>QuickCart 🛒</h1>
      <p>Cart: {cartCount}</p>
      <button onClick={() => setIsCartOpen(true)}>
  Open Cart
</button>
    </header>
  );
}

export default Header;