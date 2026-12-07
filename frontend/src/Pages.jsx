import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "./api";
import { inr } from "./catalog";
import { useStore } from "./store";

function Grid({ title, lead, items }) {
  const { add } = useStore();
  return (
    <section className="ft-shop">
      <h1 className="ft-shop__title">{title}</h1>
      <p className="ft-shop__lead">{lead}</p>
      <ul className="ft-shop__grid">
        {items.map((p) => (
          <li key={p.slug}>
            <article className="ft-shop__card">
              <Link className="ft-shop__media" to={`/products/${p.slug}`}><img src={p.imageUrl} alt={p.name} /></Link>
              <div className="ft-shop__body">
                <p style={{ margin: 0, color: "#f0c56e" }}>★★★★★ {p.rating} | {p.reviewCount} Reviews</p>
                <h3 className="ft-shop__name"><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
                <p className="ft-shop__price">{inr(p.price)} <s>{inr(p.compareAt)}</s></p>
                <button className="ft-shop__atc" type="button" onClick={() => add(p)}>ADD TO CART</button>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ShopPage() {
  const { products } = useStore();
  return <Grid title="Shop All" lead="COREPULSE creatine monohydrate — micronized powder in unflavoured tubs and bundles." items={products} />;
}

export function BestSellersPage() {
  const { products } = useStore();
  return <Grid title="Best Sellers" lead="The tubs athletes keep reordering." items={products.filter((p) => p.bestSeller)} />;
}

export function OffersPage() {
  const { products } = useStore();
  return <Grid title="Offers" lead="Limited stock. Up to 60% off COREPULSE creatine." items={products.filter((p) => p.offer)} />;
}

export function LoginPage() {
  const { user, setUser, notify } = useStore();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const next = mode === "login"
        ? await api.login({ email: form.email, password: form.password })
        : await api.register(form);
      setUser(next);
      notify(mode === "login" ? "Logged in" : "Account created");
    } catch {
      setError(mode === "login" ? "Email or password is incorrect. If the API is off, start the Spring Boot server." : "Could not create the account. The email may already be registered.");
    }
  }

  if (user) {
    return (
      <div className="page-form">
        <h1>Hello, {user.name}</h1>
        <p>{user.email}</p>
        <button type="button" onClick={() => setUser(null)}>Log out</button>
      </div>
    );
  }

  return (
    <form className="page-form" onSubmit={submit}>
      <h1>{mode === "login" ? "Log in" : "Create account"}</h1>
      <p>COREPULSE account for orders and tracking.</p>
      {mode === "register" ? <label>Name<input name="name" value={form.name} onChange={onChange} required /></label> : null}
      <label>Email<input type="email" name="email" value={form.email} onChange={onChange} required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={onChange} required minLength={4} /></label>
      {error ? <p className="err">{error}</p> : null}
      <button type="submit">{mode === "login" ? "Log in" : "Sign up"}</button>
      <p><button type="button" style={{ background: "transparent", letterSpacing: 0, textTransform: "none" }} onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Need an account? Sign up" : "Already registered? Log in"}</button></p>
    </form>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await api.contact(form);
      setDone(true);
    } catch {
      setError("Message could not be sent. Start the backend on port 8080 and try again.");
    }
  }
  return (
    <form className="page-form" id="ls-contact" onSubmit={submit}>
      <p className="ls-kicker">Contact</p>
      <h1 className="ls-h2">Talk to COREPULSE</h1>
      <p>Questions about creatine, an order, or a replacement — send a note.</p>
      {done ? <p className="ok">Message received. We will reply by email.</p> : null}
      <label>Name<input className="ls-contact__input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
      <label>Email<input className="ls-contact__input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
      <label>Message<textarea className="ls-contact__textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></label>
      {error ? <p className="err">{error}</p> : null}
      <button className="ls-contact__submit" type="submit">Send</button>
    </form>
  );
}

export function TrackPage() {
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    setError("");
    setOrder(null);
    try {
      setOrder(await api.track(number, email));
    } catch {
      setError("No order matched that number and email.");
    }
  }
  return (
    <form className="page-form" onSubmit={submit}>
      <h1>Track Order</h1>
      <label>Order number<input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="CP123456" required /></label>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <button type="submit">Track</button>
      {error ? <p className="err">{error}</p> : null}
      {order ? (
        <div className="ok" style={{ marginTop: 16 }}>
          <strong>{order.orderNumber}</strong> · {order.status}<br />
          Total {inr(order.total)} · {order.items?.map((i) => `${i.productName} × ${i.qty}`).join(", ")}
        </div>
      ) : null}
    </form>
  );
}

export function CartPage() {
  const { cart, setQty, total, clear } = useStore();
  const navigate = useNavigate();
  if (!cart.length) {
    return <div className="page-form"><h1>Your cart is empty</h1><Link className="gold-btn" to="/collections/creatine-monohydrate">Shop creatine</Link></div>;
  }
  return (
    <section className="cart-page">
      <h1 className="ft-shop__title">Cart</h1>
      {cart.map((line) => (
        <div className="cart-line" key={line.slug}>
          <img src={line.imageUrl} alt="" />
          <div>
            <Link to={`/products/${line.slug}`}><strong>{line.name}</strong></Link>
            <p>{inr(line.price)}</p>
            <div className="scd__qty">
              <button type="button" onClick={() => setQty(line.slug, line.qty - 1)}>-</button>
              <span>{line.qty}</span>
              <button type="button" onClick={() => setQty(line.slug, line.qty + 1)}>+</button>
            </div>
          </div>
          <strong>{inr(line.price * line.qty)}</strong>
        </div>
      ))}
      <p className="scd__total"><span>Total</span><span>{inr(total)}</span></p>
      <p>Free delivery over Rs. 1,499.</p>
      <button className="gold-btn" type="button" onClick={() => navigate("/checkout")}>Checkout</button>
      <button type="button" style={{ marginLeft: 12, background: "transparent" }} onClick={clear}>Clear</button>
    </section>
  );
}

export function CheckoutPage() {
  const { cart, total, clear, user } = useStore();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", address: "", city: "", pincode: "" });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const items = useMemo(() => cart.map((l) => ({ slug: l.slug, qty: l.qty })), [cart]);
  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const placed = await api.placeOrder({ ...form, items });
      setOrder(placed);
      clear();
    } catch {
      setError("Checkout needs the Spring Boot API on port 8080.");
    }
  }
  if (order) {
    return (
      <div className="page-form">
        <h1>Order placed</h1>
        <p className="ok">{order.orderNumber} · {inr(order.total)} · {order.status}</p>
        <p>Track it with the same email.</p>
        <Link to="/pages/track-order">Track order</Link>
      </div>
    );
  }
  if (!cart.length) return <div className="page-form"><h1>Nothing to check out</h1><Link to="/">Home</Link></div>;
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form className="page-form" onSubmit={submit}>
      <h1>Checkout</h1>
      <p>Total {inr(total)}. Pay on delivery for this demo — no card is stored.</p>
      <label>Name<input name="name" value={form.name} onChange={set} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={set} required /></label>
      <label>Phone<input name="phone" value={form.phone} onChange={set} required /></label>
      <label>Address<textarea name="address" value={form.address} onChange={set} required /></label>
      <div className="form-row">
        <label>City<input name="city" value={form.city} onChange={set} required /></label>
        <label>Pincode<input name="pincode" value={form.pincode} onChange={set} required /></label>
      </div>
      {error ? <p className="err">{error}</p> : null}
      <button type="submit">Place order</button>
    </form>
  );
}
