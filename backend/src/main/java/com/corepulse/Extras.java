package com.corepulse;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import java.time.Instant;

@Entity
class NewsletterSignup {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(unique = true, nullable = false)
  private String email;
  private Instant createdAt;
  @PrePersist void stamp() { createdAt = Instant.now(); }
  public void setEmail(String email) { this.email = email; }
}

@Entity
class ContactMessage {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String name;
  private String email;
  @Column(length = 4000)
  private String message;
  private Instant createdAt;
  @PrePersist void stamp() { createdAt = Instant.now(); }
  public void setName(String name) { this.name = name; }
  public void setEmail(String email) { this.email = email; }
  public void setMessage(String message) { this.message = message; }
}
