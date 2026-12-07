package com.corepulse;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

interface ProductRepository extends JpaRepository<Product, Long> {
  Optional<Product> findBySlug(String slug);
  List<Product> findByNameContainingIgnoreCase(String name);
  long countByOfferTrue();
  long countByBestSellerTrue();
}

interface UserRepository extends JpaRepository<UserAccount, Long> {
  Optional<UserAccount> findByEmailIgnoreCase(String email);
}

interface OrderRepository extends JpaRepository<CustomerOrder, Long> {
  @EntityGraph(attributePaths = "items")
  Optional<CustomerOrder> findByOrderNumberIgnoreCaseAndEmailIgnoreCase(String orderNumber, String email);
  boolean existsByOrderNumber(String orderNumber);
}

interface NewsletterRepository extends JpaRepository<NewsletterSignup, Long> {
  boolean existsByEmailIgnoreCase(String email);
}

interface ContactRepository extends JpaRepository<ContactMessage, Long> {}
