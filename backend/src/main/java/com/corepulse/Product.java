package com.corepulse;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Product {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(unique = true, nullable = false)
  private String slug;
  private String name;
  private int price;
  private int compareAt;
  private double rating;
  private int reviewCount;
  private String badge;
  private String blurb;
  @Column(columnDefinition = "TEXT")
  private String description;
  private String category;
  private String tags;
  private boolean bestSeller;
  private boolean offer;
  private String servings;
  @Column(length = 1000)
  private String imageUrl;
  @Column(columnDefinition = "TEXT")
  private String gallery;

  public Long getId() { return id; }
  public String getSlug() { return slug; }
  public void setSlug(String slug) { this.slug = slug; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public int getPrice() { return price; }
  public void setPrice(int price) { this.price = price; }
  public int getCompareAt() { return compareAt; }
  public void setCompareAt(int compareAt) { this.compareAt = compareAt; }
  public double getRating() { return rating; }
  public void setRating(double rating) { this.rating = rating; }
  public int getReviewCount() { return reviewCount; }
  public void setReviewCount(int reviewCount) { this.reviewCount = reviewCount; }
  public String getBadge() { return badge; }
  public void setBadge(String badge) { this.badge = badge; }
  public String getBlurb() { return blurb; }
  public void setBlurb(String blurb) { this.blurb = blurb; }
  public String getDescription() { return description; }
  public void setDescription(String description) { this.description = description; }
  public String getCategory() { return category; }
  public void setCategory(String category) { this.category = category; }
  public String getTags() { return tags; }
  public void setTags(String tags) { this.tags = tags; }
  public boolean isBestSeller() { return bestSeller; }
  public void setBestSeller(boolean bestSeller) { this.bestSeller = bestSeller; }
  public boolean isOffer() { return offer; }
  public void setOffer(boolean offer) { this.offer = offer; }
  public String getServings() { return servings; }
  public void setServings(String servings) { this.servings = servings; }
  public String getImageUrl() { return imageUrl; }
  public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
  public String getGallery() { return gallery; }
  public void setGallery(String gallery) { this.gallery = gallery; }
}
