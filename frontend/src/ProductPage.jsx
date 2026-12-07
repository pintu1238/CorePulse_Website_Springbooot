import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { loadProduct } from "./api";
import { inr, reviews, savePercent } from "./catalog";
import { useStore } from "./store";

const faqs = [
  ["How It Works", "Mix 1 scoop (3g) of COREPULSE Super Micronized Creatine in 200–300ml water, juice or a smoothie. Take it daily — after training or any time on rest days. No loading or cycling required."],
  ["Features & Formula", "249g tub with 83 unflavoured servings. Super micronized creatine monohydrate for faster mix and absorption. NABL lab tested, vegan formula, no fillers."],
  ["What is in the box?", "Creatine Monohydrate 249g tub, 3g serving scoop, 83 unflavoured servings, NABL lab-tested powder, and a serving guide on the label."],
  ["Serving & Use", "One 3g scoop per day. Mix in water or stack with your protein shake. Use it consistently for 1–2 weeks to feel extra strength and training energy."],
  ["Shipping & Returns", "Pan-India delivery with dispatch usually within 24 hours on business days. If your tub arrives damaged, contact us within 7 days with photos and we will arrange a replacement."],
  ["Does creatine need a loading phase?", "No. Take 3g daily. No loading or cycling is required."],
];

export default function ProductPage() {
  const { slug } = useParams();
  const { add, products } = useStore();
  const [product, setProduct] = useState(null);
  const [photo, setPhoto] = useState(0);
  const [bundle, setBundle] = useState(slug);

  useEffect(() => {
    setBundle(slug);
    setPhoto(0);
    loadProduct(slug).then(setProduct);
  }, [slug]);

  if (!product) return <div className="page-form"><h1>Product not found</h1><Link to="/collections/creatine-monohydrate">Back to shop</Link></div>;

  const gallery = product.gallery?.length ? product.gallery : [product.imageUrl];
  const bundles = ["super-micronized-creatine-monohydrate", "2-tubs-bundle", "3-tubs-bundle"]
    .map((id) => products.find((p) => p.slug === id))
    .filter(Boolean);
  const showBundles = ["super-micronized-creatine-monohydrate", "unflavoured-creatine-249g", "2-tubs-bundle", "3-tubs-bundle"].includes(product.slug);
  const chosen = products.find((p) => p.slug === bundle) || product;
  const save = savePercent(chosen.price, chosen.compareAt);

  return (
    <>
      <article className="pdp ft-pdp-stage">
        <div>
          <div className="pdp__stage"><img src={gallery[photo] || product.imageUrl} alt={product.name} /></div>
          <div className="pdp__thumbs">
            {gallery.map((src, i) => (
              <button key={src + i} type="button" className={`pdp__thumb${i === photo ? " is-active" : ""}`} onClick={() => setPhoto(i)}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="pdp__kicker">COREPULSE · Creatine</p>
          <h1 className="pdp__title">{product.name}</h1>
          <p className="pdp__rate">★★★★★ <span>{product.rating} · {product.reviewCount} reviews</span></p>
          <p className="pdp__price">
            <span className="pdp__now">{inr(chosen.price)}</span>
            <s className="pdp__was">{inr(chosen.compareAt)}</s>
            {save ? <span className="pdp__save">SAVE {save}%</span> : null}
          </p>
          <ul className="pdp__bullets">
            <li>Super micronized — faster mix and absorption</li>
            <li>Boosts ATP energy — train harder, recover faster</li>
            <li>NABL lab tested · {product.servings || "83"} servings · unflavoured</li>
          </ul>
          {showBundles ? (
            <div className="pdp__bundles">
              <p style={{ margin: "0 0 8px", fontWeight: 700 }}>Choose your bundle</p>
              {bundles.map((b, i) => (
                <button key={b.slug} type="button" className={`pdp__bundle${bundle === b.slug ? " is-on" : ""}`} onClick={() => setBundle(b.slug)}>
                  <span>
                    <b>{["1 Tub", "2 Tubs", "3 Tubs"][i]}{i === 1 ? <span className="pdp__ribbon">Most Popular</span> : null}{i === 2 ? <span className="pdp__ribbon">Best Value</span> : null}</b>
                    <small>{["Perfect to start training", "One for the gym, one for home", "Best value for training partners"][i]}</small>
                  </span>
                  <strong>{inr(b.price)}</strong>
                </button>
              ))}
            </div>
          ) : null}
          <button className="pdp__atc" type="button" onClick={() => add(chosen)}>Add to cart — {inr(chosen.price)}</button>
          <p className="pdp__note">Secure Checkout · 7-Day Replacement</p>
          <div className="pdp__acc">
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </article>
      <section className="pdp-reviews">
        <h2>What athletes are saying</h2>
        <div className="pdp-reviews__grid">
          {reviews.map(([quote, who]) => (
            <article key={who}>
              <div style={{ color: "#f0c56e" }}>★★★★★</div>
              <p>“{quote}”</p>
              <footer>{who} · Verified buyer</footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
