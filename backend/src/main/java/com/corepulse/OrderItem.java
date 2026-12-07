package com.corepulse;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class OrderItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(optional = false)
  @JoinColumn(name = "order_id")
  @JsonIgnore
  private CustomerOrder order;
  private String productSlug;
  private String productName;
  private int unitPrice;
  private int qty;
  private String imageUrl;

  public Long getId() { return id; }
  public CustomerOrder getOrder() { return order; }
  public void setOrder(CustomerOrder order) { this.order = order; }
  public String getProductSlug() { return productSlug; }
  public void setProductSlug(String productSlug) { this.productSlug = productSlug; }
  public String getProductName() { return productName; }
  public void setProductName(String productName) { this.productName = productName; }
  public int getUnitPrice() { return unitPrice; }
  public void setUnitPrice(int unitPrice) { this.unitPrice = unitPrice; }
  public int getQty() { return qty; }
  public void setQty(int qty) { this.qty = qty; }
  public String getImageUrl() { return imageUrl; }
  public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
