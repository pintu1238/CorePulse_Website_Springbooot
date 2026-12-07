import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { arrivalsPromo, categories, features, goals, heroBgs, heroSlides, inr, popularCats, reels, saleCards, storyVideo } from "./catalog";
import { Arrow, Heart, IconBag, IconShield, IconTruck } from "./icons";
import { useStore } from "./store";

function useCarousel(ref) {
  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const item = el.querySelector("li, article");
    const width = item ? item.getBoundingClientRect().width + 16 : 280;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  };
  return scroll;
}

function Wish({ slug, className }) {
  const { wish, toggleWish } = useStore();
  const on = wish.includes(slug);
  return (
    <button type="button" className={`${className}${on ? " is-on" : ""}`} aria-pressed={on} aria-label={`Save ${slug}`} onClick={() => toggleWish(slug)}>
      <Heart on={on} />
    </button>
  );
}

export default function Home() {
  const { products, add } = useStore();
  const find = (slug) => products.find((p) => p.slug === slug);
  const deals = ["super-micronized-creatine-monohydrate", "gold-creatine-combo", "2-tubs-bundle", "creatine-shaker", "3-tubs-bundle"].map(find).filter(Boolean);
  const popular = ["super-micronized-creatine-monohydrate", "2-tubs-bundle", "3-tubs-bundle", "creatine-shaker", "gold-creatine-combo"].map(find).filter(Boolean);
  const arrivals = [
    ["super-micronized-creatine-monohydrate", "Creatine Monohydrate 249g", "4.9 (34 Reviews)", null],
    ["2-tubs-bundle", "2 Tubs Bundle", "4.8 (20 Reviews)", "Most Popular"],
    ["3-tubs-bundle", "3 Tubs Bundle", "4.8 (18 Reviews)", "Best Value"],
    ["unflavoured-creatine-249g", "Unflavoured Creatine 249g", "4.9 (28 Reviews)", null],
  ]
    .map(([slug, name, rate, ribbon]) => ({ product: find(slug), name, rate, ribbon }))
    .filter((row) => row.product);

  const [slide, setSlide] = useState(1);
  const [tab, setTab] = useState("sellers");
  const dealsRef = useRef(null);
  const popRef = useRef(null);
  const watchRef = useRef(null);
  const scrollDeals = useCarousel(dealsRef);
  const scrollPop = useCarousel(popRef);
  const scrollWatch = useCarousel(watchRef);

  useEffect(() => {
    const id = setInterval(() => setSlide((n) => (n + 1) % 5), 4800);
    return () => clearInterval(id);
  }, []);

  const copies = [
    <div key="sale" className={`ft-hero-copy-slide ft-hero-copy-slide--sale${slide === 0 ? " is-active" : ""}`}>
      <p className="ft-eyebrow">Premium sports nutrition</p>
      <p className="ft-hero__kicker">Creatine Monohydrate</p>
      <h1 className="ft-hero__offer"><span>Up to</span><span className="ft-hero__offer-accent">60%</span><span>Off</span></h1>
      <p className="ft-hero__sub">Super micronized creatine monohydrate — 249g, 83 unflavoured servings, NABL lab tested for strength, power and recovery.</p>
    </div>,
    <div key="edit" className={`ft-hero-copy-slide ft-hero-copy-slide--editorial${slide === 1 ? " is-active" : ""}`}>
      <p className="ft-hero-copy__tag">NABL lab tested</p>
      <p className="ft-hero-copy__serif">More reps.<br />Cleaner mix.</p>
      <p className="ft-hero-copy__line">3g daily. Unflavoured. No loading required.</p>
    </div>,
    <div key="stack" className={`ft-hero-copy-slide ft-hero-copy-slide--stack${slide === 2 ? " is-active" : ""}`}>
      <p className="ft-hero-copy__stack"><span>Pure</span><span className="is-gold">Creatine</span><span>Power</span></p>
      <p className="ft-hero__sub">83 servings in one 249g tub — mix, lift, recover.</p>
    </div>,
    <div key="dose" className={`ft-hero-copy-slide ft-hero-copy-slide--dose${slide === 3 ? " is-active" : ""}`}>
      <p className="ft-hero-copy__dose-kicker">Every session</p>
      <p className="ft-hero-copy__dose"><b>3G</b> daily</p>
      <p className="ft-hero__sub">One scoop in 200ml water. Fuel ATP and extra reps.</p>
    </div>,
    <div key="flash" className={`ft-hero-copy-slide ft-hero-copy-slide--flash${slide === 4 ? " is-active" : ""}`}>
      <p className="ft-hero-copy__pill">Limited stock</p>
      <p className="ft-hero-copy__flash">Creatine 249g</p>
      <p className="ft-hero-copy__save">Save 56%</p>
      <p className="ft-hero__sub">One tub for the gym. One tub for home.</p>
    </div>,
  ];

  return (
    <div className="flytek-home">
      <section className="ft-hero">
        <div className="ft-hero__bg" aria-hidden="true">
          {heroBgs.map((src, i) => <img key={src} className={i === slide ? "is-active" : ""} src={src} alt="" />)}
        </div>
        <div className="ft-wrap ft-hero__grid">
          <div className="ft-hero__copy">
            <div className="ft-hero-copy-slides">{copies}</div>
            <div className="ft-actions">
              <Link className="ft-btn ft-btn--sale" to="/products/super-micronized-creatine-monohydrate">
                Shop now
                <svg className="ft-btn__arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </Link>
            </div>
            <ul className="ft-hero__trust">
              <li><IconTruck /> Pan India Delivery</li>
              <li><IconShield /> NABL Lab Tested</li>
              <li><IconBag /> 83 servings Unflavoured</li>
            </ul>
          </div>
          <div className="ft-hero__card">
            <span className="ft-hero__badge">249g Creatine</span>
            <div className="ft-hero__slides">
              {heroSlides.map((src, i) => (
                <figure key={src} className={`ft-hero__slide${i === slide ? " is-active" : ""}`}>
                  <img className="ft-hero__product-img" src={src} alt={`COREPULSE creatine monohydrate 249g tub, view ${i + 1}`} />
                </figure>
              ))}
            </div>
            <div className="ft-hero__pager">
              <button type="button" className="ft-hero__pager-btn" aria-label="Previous product image" onClick={() => setSlide((n) => (n + 4) % 5)}><Arrow dir="left" /></button>
              <div className="ft-hero__dots" role="tablist">
                {heroSlides.map((_, i) => (
                  <button key={i} type="button" className={`ft-hero__dot${i === slide ? " is-active" : ""}`} aria-label={`Show image ${i + 1}`} onClick={() => setSlide(i)} />
                ))}
              </div>
              <button type="button" className="ft-hero__pager-btn" aria-label="Next product image" onClick={() => setSlide((n) => (n + 1) % 5)}><Arrow /></button>
            </div>
          </div>
        </div>
      </section>

      <nav className="ft-cats" aria-label="Shop categories">
        <ul className="ft-cats__row">
          {categories.map((cat) => (
            <li key={cat.label}>
              <Link className="ft-cats__item" to={cat.href}>
                <span className="ft-cats__icon"><img src={cat.icon} alt="" /></span>
                <span className="ft-cats__label">{cat.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="ft-deals" aria-label="Deals Of The Day">
        <h2 className="ft-deals__title">Deals Of The Day</h2>
        <div className="ft-deals__stage">
          <button type="button" className="ft-deals__btn" aria-label="Previous deals" onClick={() => scrollDeals(-1)}><Arrow dir="left" /></button>
          <ul className="ft-deals__track" ref={dealsRef}>
            {deals.map((p) => (
              <li className="ft-deals__item" key={p.slug}>
                <article className="ft-deals__card">
                  <div className="ft-deals__media">
                    <Wish slug={p.slug} className="ft-deals__wish" />
                    {p.badge ? <span className="ft-deals__badge">{p.badge}</span> : null}
                    <Link to={`/products/${p.slug}`}><img src={p.imageUrl} alt={p.name} /></Link>
                  </div>
                  <div className="ft-deals__body">
                    <p className="ft-deals__rate"><span className="ft-deals__stars">★★★★★</span><span className="ft-deals__reviews">{p.rating} | {p.reviewCount} Reviews</span></p>
                    <div className="ft-deals__name-price">
                      <h3 className="ft-deals__name"><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
                      <p className="ft-deals__price"><span className="ft-deals__now">{inr(p.price)}</span><s className="ft-deals__was">{inr(p.compareAt)}</s></p>
                    </div>
                    <ul className="ft-deals__tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <button className="ft-deals__atc" type="button" onClick={() => add(p)}>ADD TO CART</button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <button type="button" className="ft-deals__btn" aria-label="Next deals" onClick={() => scrollDeals(1)}><Arrow /></button>
        </div>
      </section>

      <section className="ft-section ft-section--features">
        <div className="ft-wrap">
          <header className="ft-head ft-head--features">
            <p className="ft-head__eyebrow">Why Corepulse</p>
            <h2>Built for serious training</h2>
            <p className="ft-head__lead">Ultra-fine micronized creatine for faster absorption, ATP energy, and daily performance — mix one scoop and go.</p>
          </header>
          <div className="ft-features">
            {features.map(([title, copy]) => (
              <article className="ft-feature" key={title}>
                <h3 className="ft-feature__title">{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ft-popular" aria-label="Popular">
        <div className="ft-popular__wrap">
          <h2 className="ft-popular__title">Popular</h2>
          <div className="ft-popular__tabs" role="tablist">
            <button type="button" className="ft-popular__tab" role="tab" aria-selected={tab === "sellers"} onClick={() => setTab("sellers")}>Best Sellers</button>
            <button type="button" className="ft-popular__tab" role="tab" aria-selected={tab === "cats"} onClick={() => setTab("cats")}>Categories</button>
          </div>
          {tab === "sellers" ? (
            <div className="ft-popular__stage">
              <button type="button" className="ft-popular__nav" aria-label="Previous products" onClick={() => scrollPop(-1)}><Arrow dir="left" /></button>
              <ul className="ft-popular__track" ref={popRef}>
                {popular.map((p) => (
                  <li className="ft-popular__item" key={p.slug}>
                    <article className="ft-popular__card">
                      <div className="ft-popular__media">
                        <Wish slug={p.slug} className="ft-popular__wish" />
                        <Link to={`/products/${p.slug}`}><img src={p.imageUrl} alt={p.name} /></Link>
                      </div>
                      <div className="ft-popular__body">
                        <p className="ft-popular__rate"><span className="ft-popular__stars">★★★★★</span><span className="ft-popular__reviews">{p.rating} | {p.reviewCount} Reviews</span></p>
                        <div className="ft-popular__name-price">
                          <h3 className="ft-popular__name"><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
                          <p className="ft-popular__price"><span className="ft-popular__now">{inr(p.price)}</span><s className="ft-popular__was">{inr(p.compareAt)}</s></p>
                        </div>
                        <ul className="ft-popular__tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                        <button className="ft-popular__atc" type="button" onClick={() => add(p)}>ADD TO CART</button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              <button type="button" className="ft-popular__nav" aria-label="Next products" onClick={() => scrollPop(1)}><Arrow /></button>
            </div>
          ) : (
            <ul className="ft-popular__cats">
              {popularCats.map(([label, src]) => (
                <li key={label}>
                  <Link className="ft-popular__cat" to="/collections/creatine-monohydrate">
                    <img src={src} alt={label} />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="ft-popular__all"><Link to="/collections/creatine-monohydrate">See All Products ›</Link></p>
        </div>
      </section>

      <section className="ft-section ft-section--story">
        <div className="ft-story">
          <video className="ft-story__video" src={storyVideo} autoPlay muted loop playsInline />
          <div className="ft-story__head">
            <p className="ft-story__eyebrow">Train with COREPULSE</p>
            <h2 className="ft-story__title">Fuel every set</h2>
            <p className="ft-story__sub">Super Micronized Creatine For Strength, Power And Recovery — Mix One Scoop, Then Grab Your 249g Tub.</p>
            <Link className="ft-btn ft-btn--sale ft-story__cta" to="/products/super-micronized-creatine-monohydrate">Shop now</Link>
          </div>
        </div>
      </section>

      <section className="ls-shop-goal" aria-label="Shop by Goal">
        <div className="ls-shop-goal__wrap">
          <h2 className="ls-shop-goal__title">Shop by Goal</h2>
          <ul className="ls-shop-goal__grid">
            {goals.map(([label, src]) => (
              <li key={label}>
                <Link className="ls-shop-goal__card" to="/collections/creatine-monohydrate">
                  <img src={src} alt={label} />
                  <span className="ls-shop-goal__label">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-arrivals" aria-label="New Arrivals">
        <div className="ft-arrivals__promo">
          <img className="ft-arrivals__promo-img" src={arrivalsPromo} alt="COREPULSE creatine athlete" />
          <span className="ft-arrivals__badge"><b>249g</b><small>Creatine</small></span>
        </div>
        <div className="ft-arrivals__main">
          <header className="ft-arrivals__head"><h2 className="ft-arrivals__title">New Arrivals</h2></header>
          <ul className="ft-arrivals__track">
            {arrivals.map(({ product, name, rate, ribbon }) => (
              <li className="ft-arrivals__item" key={product.slug + name}>
                <article className="ft-arrivals__card">
                  <Link className="ft-arrivals__media" to={`/products/${product.slug}`}>
                    {ribbon ? <span className="ft-arrivals__ribbon">{ribbon}</span> : null}
                    <img src={product.imageUrl} alt={name} />
                  </Link>
                  <div className="ft-arrivals__body">
                    <p className="ft-arrivals__rate"><span className="ft-arrivals__stars">★★★★★</span><span className="ft-arrivals__reviews">{rate}</span></p>
                    <div className="ft-arrivals__name-price">
                      <h3 className="ft-arrivals__name"><Link to={`/products/${product.slug}`}>{name}</Link></h3>
                      <p className="ft-arrivals__price"><span className="ft-arrivals__now">{inr(product.price)}</span><s className="ft-arrivals__was">{inr(product.compareAt)}</s></p>
                    </div>
                    <p className="ft-arrivals__sub">{product.blurb}</p>
                    <button className="ft-arrivals__atc" type="button" onClick={() => add(product)}>Add to cart</button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-cta ft-cta--sale" aria-label="Ready to train harder?">
        <div className="ft-cta__inner">
          <header className="ft-cta__head">
            <h2>Ready to train harder?</h2>
            <p className="ft-cta__lead">Grab COREPULSE Super Micronized Creatine Monohydrate 249g — 83 servings, unflavoured, lab tested.</p>
          </header>
          <div className="ft-cta__panel">
            <ul className="ft-cta__cards">
              {saleCards.map(([label, src]) => (
                <li className="ft-cta__card" key={label}>
                  <Link className="ft-cta__card-link" to="/products/super-micronized-creatine-monohydrate">
                    <span className="ft-cta__card-media"><img src={src} alt={label} /></span>
                    <span className="ft-cta__card-label">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="ft-cta__timer-eyebrow">Sale ends in</p>
            <div className="ft-cta__timer">
              {["00", "00", "00", "00"].map((v, i) => (
                <span key={i} style={{ display: "contents" }}>
                  {i > 0 ? <span className="ft-cta__timer-sep">:</span> : null}
                  <span className="ft-cta__timer-unit"><span className="ft-cta__timer-value">{v}</span><span className="ft-cta__timer-name">{["Days", "Hours", "Minutes", "Seconds"][i]}</span></span>
                </span>
              ))}
            </div>
            <p className="ft-cta__expired">Offer extended — shop now</p>
            <Link className="ft-btn ft-cta__shop" to="/products/super-micronized-creatine-monohydrate">Shop creatine</Link>
          </div>
        </div>
      </section>

      <section className="ft-watch" aria-label="See creatine in training">
        <div className="ft-wrap ft-watch__inner">
          <header className="ft-watch__head">
            <p className="ft-watch__eyebrow">Watch & shop</p>
            <h2 className="ft-watch__title">See creatine in training</h2>
            <p className="ft-watch__sub">See How Athletes Mix, Scoop And Use Corepulse Creatine Around Training — Then Grab Your 249g Tub.</p>
            <Link className="ft-btn ft-btn--sale ft-watch__cta" to="/products/super-micronized-creatine-monohydrate">Shop creatine</Link>
          </header>
          <div className="ft-watch__carousel">
            <button type="button" className="ft-watch__nav" aria-label="Previous videos" onClick={() => scrollWatch(-1)}><Arrow dir="left" /></button>
            <div className="ft-watch__track" ref={watchRef}>
              {reels.map((src) => (
                <article className="ft-watch__card" key={src}>
                  <video className="ft-watch__video" src={src} muted loop playsInline autoPlay />
                </article>
              ))}
            </div>
            <button type="button" className="ft-watch__nav" aria-label="Next videos" onClick={() => scrollWatch(1)}><Arrow /></button>
          </div>
        </div>
      </section>
    </div>
  );
}
