import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { api } from "./api";
import { inr, logo } from "./catalog";
import Home from "./Home";
import { CartIcon, MenuIcon, UserIcon } from "./icons";
import { BestSellersPage, CartPage, CheckoutPage, ContactPage, LoginPage, OffersPage, ShopPage, TrackPage } from "./Pages";
import ProductPage from "./ProductPage";
import { useStore } from "./store";

const links = [
  ["/", "Home"],
  ["/collections/creatine-monohydrate", "Shop All"],
  ["/pages/best-sellers", "Best Sellers"],
  ["/pages/offers", "Offers"],
  ["/pages/contact", "Contact"],
];

function Announcement() {
  const [parts, setParts] = useState(["0d", "00h", "00m", "00s"]);
  const [expired, setExpired] = useState(true);
  useEffect(() => {
    const end = new Date("2026-11-10T00:00:20+05:30").getTime();
    const tick = () => {
      const left = end - Date.now();
      if (left <= 0) {
        setExpired(true);
        setParts(["0d", "00h", "00m", "00s"]);
        return;
      }
      setExpired(false);
      const d = Math.floor(left / 86400000);
      const h = Math.floor((left % 86400000) / 3600000);
      const m = Math.floor((left % 3600000) / 60000);
      const s = Math.floor((left % 60000) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      setParts([`${d}d`, `${pad(h)}h`, `${pad(m)}m`, `${pad(s)}s`]);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ls-announce">
      <div className="ls-announce__inner">
        <p className="ls-announce__promo">⚡ COREPULSE Creatine — Limited stock</p>
        <p className="ls-announce__countdown">
          <span className="ls-announce__countdown-label">Sales Ends in</span>
          <span className="ls-announce__timer">{parts.map((p) => <span key={p}>{p}</span>)}</span>
        </p>
        {expired ? <p className="ls-announce__expired">Offer extended — shop now</p> : null}
      </div>
    </div>
  );
}

function Drawers() {
  const { cartOpen, setCartOpen, menuOpen, setMenuOpen, cart, setQty, total, count } = useStore();
  const location = useLocation();
  useEffect(() => { setCartOpen(false); setMenuOpen(false); }, [location.pathname, setCartOpen, setMenuOpen]);
  return (
    <>
      {menuOpen ? (
        <div className="smd">
          <div className="smd__overlay" onClick={() => setMenuOpen(false)} />
          <aside className="smd__panel">
            <div className="smd__head"><p className="smd__title">Menu</p><button className="smd__x" type="button" onClick={() => setMenuOpen(false)} aria-label="Close">×</button></div>
            <div className="smd__body">
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} className={({ isActive }) => `smd__link${label === "Offers" ? " smd__link--offers" : ""}${label === "Best Sellers" ? " smd__link--bestsellers" : ""}${isActive ? " is-active" : ""}`}>
                  <span className="smd__ltxt">{label}</span><span className="smd__chev">›</span>
                </NavLink>
              ))}
              <NavLink to="/pages/track-order" className="smd__link"><span className="smd__ltxt">Track Order</span><span className="smd__chev">›</span></NavLink>
            </div>
          </aside>
        </div>
      ) : null}
      <div className={`scd scd--flytek${cartOpen ? " is-open" : ""}`} aria-hidden={!cartOpen}>
        <div className="scd__overlay" onClick={() => setCartOpen(false)} />
        <aside className="scd__panel" role="dialog" aria-label="Cart">
          <div className="scd__head">
            <p className="scd__title">Cart <b>({count})</b></p>
            <button className="scd__x" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}>×</button>
          </div>
          <div className="scd__ship"><p className="scd__ship-msg">{total >= 1499 ? <b>Free Pan-India delivery unlocked</b> : <>Add <b>{inr(Math.max(0, 1499 - total))}</b> more for free delivery</>}</p></div>
          <div className="scd__body">
            {cart.length === 0 ? <div className="scd__empty"><h3>Your cart is empty</h3><p>Grab a 249g tub and start the next session.</p></div> : cart.map((line) => (
              <div className="scd__it" key={line.slug}>
                <img src={line.imageUrl} alt="" />
                <div>
                  <p className="scd__it-t">{line.name}</p>
                  <p className="scd__it-pr"><span className="now">{inr(line.price)}</span></p>
                  <div className="scd__qty">
                    <button type="button" onClick={() => setQty(line.slug, line.qty - 1)}>-</button>
                    <span>{line.qty}</span>
                    <button type="button" onClick={() => setQty(line.slug, line.qty + 1)}>+</button>
                  </div>
                </div>
                <button className="scd__it-rm" type="button" onClick={() => setQty(line.slug, 0)}>Remove</button>
              </div>
            ))}
          </div>
          <div className="scd__foot">
            <div className="scd__total"><span>Subtotal</span><span>{inr(total)}</span></div>
            <Link className="scd__checkout" to="/checkout" onClick={() => setCartOpen(false)}>Checkout</Link>
            <Link className="scd__cont" to="/cart" onClick={() => setCartOpen(false)}>View cart</Link>
          </div>
        </aside>
      </div>
    </>
  );
}

function Footer() {
  const { notify } = useStore();
  const [email, setEmail] = useState("");
  async function submit(e) {
    e.preventDefault();
    try {
      await api.newsletter(email);
      notify("You are on the list");
      setEmail("");
    } catch {
      notify("Saved locally — start the API to store signups");
      setEmail("");
    }
  }
  return (
    <>
      <section className="ls-safe-checkout">
        <div className="ls-safe-checkout__wrap">
          <div className="ls-safe-checkout__card">
            <div className="ls-safe-checkout__main">
              <div className="ls-safe-checkout__head">
                <span className="ls-safe-checkout__mark" />
                <div>
                  <h2 className="ls-safe-checkout__title">Guaranteed Safe Checkout</h2>
                  <p className="ls-safe-checkout__lead">Your payment information is secure and protected.</p>
                </div>
              </div>
              <ul className="ls-safe-checkout__features">
                {[["Secure Payments", "Encrypted checkout"], ["7-Day Replacement", "Damaged or faulty items"], ["Pan-India Delivery", "Free over ₹1,499"], ["Quality Checked", "Tested before dispatch"]].map(([t, s]) => (
                  <li key={t}><span className="ls-safe-checkout__feat-icon" /><p className="ls-safe-checkout__feat-title">{t}</p><p className="ls-safe-checkout__feat-text">{s}</p></li>
                ))}
              </ul>
            </div>
            <aside className="ls-safe-checkout__pay">
              <p className="ls-safe-checkout__pay-label">We accept</p>
              <div className="pay-pills">{["UPI", "Visa", "Mastercard", "RuPay", "PayPal", "Amex"].map((p) => <span key={p}>{p}</span>)}</div>
              <p className="ls-safe-checkout__pay-note">Pay securely by UPI, credit card, debit card or net banking.</p>
              <p className="ls-safe-checkout__pay-secure"><span>Payments are processed on a secure gateway. We never store your card details.</span></p>
            </aside>
          </div>
        </div>
      </section>
      <footer className="ls-footer ls-footer--schicht ls-footer--flytek">
        <div className="ls-footer__top ls-wrap">
          <div className="ls-footer__cols">
            <nav aria-label="Quick links">
              <h3 className="ls-footer__heading">Quick links</h3>
              <ul className="ls-footer__links">
                {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
                <li><Link to="/pages/track-order">Track Order</Link></li>
              </ul>
            </nav>
            <div>
              <h3 className="ls-footer__heading ls-footer__heading--subscribe">Subscribe to our emails</h3>
              <form className="ls-footer__form" onSubmit={submit}>
                <label className="ls-footer__field"><span className="visually-hidden">Email</span><input className="ls-footer__input" type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                <button className="ls-footer__signup" type="submit">Sign up</button>
              </form>
            </div>
          </div>
        </div>
        <div className="ls-footer__bar"><p className="ls-footer__copy">© 2026, COREPULSE™</p></div>
      </footer>
    </>
  );
}

export default function App() {
  const { count, setCartOpen, setMenuOpen, toast } = useStore();
  return (
    <>
      <header className="site-header">
        <Announcement />
        <div className="ls-hdr ls-hdr--split ls-hdr--logo-left">
          <div className="ls-hdr__bar">
            <button className="ls-hdr__burger" type="button" aria-label="Menu" onClick={() => setMenuOpen(true)}><MenuIcon /></button>
            <Link className="ls-hdr__logo" to="/" aria-label="COREPULSE"><img className="ls-hdr__logo-img ls-hdr__logo-img--flytek" src={logo} alt="COREPULSE" /></Link>
            <nav className="ls-hdr__left ls-hdr__nav-center" aria-label="Primary">
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `ls-nav-pill${label === "Best Sellers" ? " ls-nav-pill--bestsellers" : ""}${label === "Offers" ? " ls-nav-pill--offers" : ""}${isActive ? " is-active" : ""}`}>{label}</NavLink>
              ))}
            </nav>
            <div className="ls-hdr__right">
              <Link className="ls-hdr__icon ls-hdr__icon--track" to="/pages/track-order" aria-label="Track order">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="7" cy="17.5" r="1.4" fill="currentColor" /><circle cx="17" cy="17.5" r="1.4" fill="currentColor" /></svg>
              </Link>
              <Link className="ls-hdr__icon" to="/account/login" aria-label="Log in"><UserIcon /></Link>
              <button className="ls-hdr__icon ls-hdr__icon--cart" type="button" aria-label="Cart" onClick={() => setCartOpen(true)}>
                <CartIcon />
                <span className={`ss-hdr__count${count ? " is-on" : ""}`}>{count}</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <Drawers />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections/creatine-monohydrate" element={<ShopPage />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/pages/best-sellers" element={<BestSellersPage />} />
          <Route path="/pages/offers" element={<OffersPage />} />
          <Route path="/pages/contact" element={<ContactPage />} />
          <Route path="/pages/track-order" element={<TrackPage />} />
          <Route path="/account/login" element={<LoginPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
      <Footer />
      {toast ? <div className="toast">{toast}</div> : null}
    </>
  );
}
