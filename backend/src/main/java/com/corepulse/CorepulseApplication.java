package com.corepulse;

import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CorepulseApplication {
  public static void main(String[] args) {
    SpringApplication.run(CorepulseApplication.class, args);
  }

  @Bean
  CommandLineRunner seed(ProductRepository products) {
    return args -> {
      if (products.count() > 0) return;
      String tub = "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-shop-249-unflavoured.jpg?v=160366189637144343671792733969";
      String slides = String.join(",",
          tub,
          "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-racing-drift-hero.jpg?v=165028407894540646751792649312",
          "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-hero-slide-02.jpg?v=77847264140845866951792665865",
          "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-hero-slide-03.jpg?v=75247301931791750181792665865",
          "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-hero-slide-04.jpg?v=98139254660675716401792665865");
      products.saveAll(List.of(
          product("super-micronized-creatine-monohydrate", "Super Micronized Creatine Monohydrate 249g", 649, 1499, 4.7, 128, null, "Perfect To Start Training", "Daily,Unflavoured,Strength", true, true, "83", tub, slides, "Super micronized creatine monohydrate — 249g, 83 unflavoured servings, NABL lab tested for strength, power and recovery. Mix 1 scoop (3g) in 200–300ml water. No loading required."),
          product("gold-creatine-combo", "Gold Creatine Combo", 1298, 2998, 4.8, 53, "FREE MINI", "Bulk unflavoured train", "Bulk,Unflavoured,Train", true, true, "166", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-shop-p02-gold-combo.jpg?v=65680973809507379391792738932", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-shop-p02-gold-combo.jpg?v=65680973809507379391792738932", "Gold creatine combo with a free mini."),
          product("2-tubs-bundle", "2 Tubs Bundle", 1298, 2998, 4.8, 104, "COMBO", "One For Gym And Home", "Bulk,Unflavoured,Train", true, true, "166", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-arrivals-2tubs.jpg?v=101235010924830758891792737094", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-arrivals-2tubs.jpg?v=101235010924830758891792737094", "Two tubs — one for the gym, one for home."),
          product("creatine-shaker", "Creatine + Shaker Bottle", 649, 1499, 4.8, 34, null, "Daily unflavoured strength", "Daily,Unflavoured,Strength", false, true, "83", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-shop-p26-shaker-combo.jpg?v=78264079613445323021792738933", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/flytek-shop-p26-shaker-combo.jpg?v=78264079613445323021792738933", "Creatine tub plus shaker bottle."),
          product("3-tubs-bundle", "3 Tubs Bundle", 1947, 4497, 4.8, 18, "Best Value", "Best Value For Training Partners", "Bulk,Unflavoured,Train", true, true, "249", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-arrivals-3tubs.jpg?v=112793150993418277841792737094", "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets/corepulse-arrivals-3tubs.jpg?v=112793150993418277841792737094", "Three tubs — best value for training partners."),
          product("unflavoured-creatine-249g", "Unflavoured Creatine 249g", 649, 1499, 4.9, 28, null, "83 Servings · Nabl Tested", "Daily,Unflavoured,Strength", true, false, "83", tub, slides, "Unflavoured creatine monohydrate, 83 servings, NABL tested.")
      ));
    };
  }

  private static Product product(String slug, String name, int price, int compareAt, double rating, int reviews, String badge, String blurb, String tags, boolean best, boolean offer, String servings, String image, String gallery, String description) {
    Product p = new Product();
    p.setSlug(slug);
    p.setName(name);
    p.setPrice(price);
    p.setCompareAt(compareAt);
    p.setRating(rating);
    p.setReviewCount(reviews);
    p.setBadge(badge);
    p.setBlurb(blurb);
    p.setTags(tags);
    p.setBestSeller(best);
    p.setOffer(offer);
    p.setServings(servings);
    p.setImageUrl(image);
    p.setGallery(gallery);
    p.setDescription(description);
    p.setCategory("creatine");
    return p;
  }
}
