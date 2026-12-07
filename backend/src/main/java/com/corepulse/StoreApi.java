package com.corepulse;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class StoreApi {
  private final ProductRepository products;
  private final UserRepository users;
  private final OrderRepository orders;
  private final NewsletterRepository newsletters;
  private final ContactRepository contacts;
  private final PasswordEncoder encoder;

  public StoreApi(ProductRepository products, UserRepository users, OrderRepository orders,
                  NewsletterRepository newsletters, ContactRepository contacts, PasswordEncoder encoder) {
    this.products = products;
    this.users = users;
    this.orders = orders;
    this.newsletters = newsletters;
    this.contacts = contacts;
    this.encoder = encoder;
  }

  @GetMapping("/api/health")
  Map<String, String> health() { return Map.of("status", "UP"); }

  @GetMapping("/api/products")
  List<Map<String, Object>> list(@RequestParam(required = false) String category,
                                 @RequestParam(required = false) String q,
                                 @RequestParam(required = false) Boolean bestseller,
                                 @RequestParam(required = false) Boolean offer) {
    return products.findAll(Sort.by(Sort.Direction.ASC, "id")).stream()
        .filter(p -> category == null || category.isBlank() || p.getCategory().equalsIgnoreCase(category))
        .filter(p -> q == null || q.isBlank() || matches(p, q))
        .filter(p -> bestseller == null || p.isBestSeller() == bestseller)
        .filter(p -> offer == null || p.isOffer() == offer)
        .map(this::view)
        .toList();
  }

  @GetMapping("/api/products/{slug}")
  Map<String, Object> one(@PathVariable String slug) {
    return products.findBySlug(slug).map(this::view)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
  }

  @GetMapping("/api/categories")
  List<Map<String, Object>> categories() {
    long all = products.count();
    return List.of(
        cat("protein", "Protein", 0),
        cat("creatine", "Creatine", all),
        cat("offers", "Offers", products.countByOfferTrue()),
        cat("gainers", "Gainers", 0),
        cat("amino-acids", "Amino Acids", 0),
        cat("pre-workout", "Pre Workout", 0),
        cat("wellness", "Wellness", 0),
        cat("best-sellers", "Best Sellers", products.countByBestSellerTrue())
    );
  }

  @PostMapping("/api/auth/register")
  ResponseEntity<Map<String, Object>> register(@Valid @RequestBody AuthRequest body) {
    String email = body.email().trim().toLowerCase(Locale.ROOT);
    if (body.name() == null || body.name().isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name is required");
    }
    if (users.findByEmailIgnoreCase(email).isPresent()) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
    }
    UserAccount user = new UserAccount();
    user.setName(body.name().trim());
    user.setEmail(email);
    user.setPasswordHash(encoder.encode(body.password()));
    UserAccount saved = users.save(user);
    return ResponseEntity.status(HttpStatus.CREATED).body(userView(saved));
  }

  @PostMapping("/api/auth/login")
  Map<String, Object> login(@Valid @RequestBody AuthRequest body) {
    UserAccount user = users.findByEmailIgnoreCase(body.email().trim())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
    if (!encoder.matches(body.password(), user.getPasswordHash())) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
    }
    return userView(user);
  }

  @PostMapping("/api/newsletter")
  Map<String, Object> newsletter(@Valid @RequestBody EmailRequest body) {
    String email = body.email().trim().toLowerCase(Locale.ROOT);
    if (!newsletters.existsByEmailIgnoreCase(email)) {
      NewsletterSignup row = new NewsletterSignup();
      row.setEmail(email);
      newsletters.save(row);
    }
    return Map.of("ok", true);
  }

  @PostMapping("/api/contact")
  ResponseEntity<Map<String, Object>> contact(@Valid @RequestBody ContactRequest body) {
    ContactMessage msg = new ContactMessage();
    msg.setName(body.name());
    msg.setEmail(body.email());
    msg.setMessage(body.message());
    contacts.save(msg);
    return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("ok", true));
  }

  @PostMapping("/api/orders")
  @Transactional
  public ResponseEntity<Map<String, Object>> order(@Valid @RequestBody OrderRequest body) {
    CustomerOrder order = new CustomerOrder();
    order.setOrderNumber(nextNumber());
    order.setStatus("PLACED");
    order.setEmail(body.email().trim().toLowerCase(Locale.ROOT));
    order.setName(body.name());
    order.setPhone(body.phone());
    order.setAddress(body.address());
    order.setCity(body.city());
    order.setPincode(body.pincode());
    int total = 0;
    for (ItemRequest item : body.items()) {
      Product product = products.findBySlug(item.slug()).orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown product " + item.slug()));
      OrderItem line = new OrderItem();
      line.setOrder(order);
      line.setProductSlug(product.getSlug());
      line.setProductName(product.getName());
      line.setUnitPrice(product.getPrice());
      line.setQty(item.qty());
      line.setImageUrl(product.getImageUrl());
      order.getItems().add(line);
      total += product.getPrice() * item.qty();
    }
    order.setTotal(total);
    CustomerOrder saved = orders.saveAndFlush(order);
    return ResponseEntity.status(HttpStatus.CREATED).body(orderView(saved));
  }

  @GetMapping("/api/orders/track")
  @Transactional(readOnly = true)
  public Map<String, Object> track(@RequestParam String number, @RequestParam String email) {
    return orders.findByOrderNumberIgnoreCaseAndEmailIgnoreCase(number.trim(), email.trim())
        .map(this::orderView)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
  }

  private String nextNumber() {
    String number;
    do {
      number = "CP" + String.format("%06d", ThreadLocalRandom.current().nextInt(1_000_000));
    } while (orders.existsByOrderNumber(number));
    return number;
  }

  private Map<String, Object> view(Product p) {
    Map<String, Object> map = new LinkedHashMap<>();
    map.put("id", p.getId());
    map.put("slug", p.getSlug());
    map.put("name", p.getName());
    map.put("price", p.getPrice());
    map.put("compareAt", p.getCompareAt());
    map.put("rating", p.getRating());
    map.put("reviewCount", p.getReviewCount());
    map.put("badge", p.getBadge());
    map.put("blurb", p.getBlurb());
    map.put("description", p.getDescription());
    map.put("category", p.getCategory());
    map.put("tags", split(p.getTags()));
    map.put("bestSeller", p.isBestSeller());
    map.put("offer", p.isOffer());
    map.put("servings", p.getServings());
    map.put("imageUrl", p.getImageUrl());
    map.put("gallery", split(p.getGallery()));
    return map;
  }

  private List<String> split(String raw) {
    if (raw == null || raw.isBlank()) return List.of();
    return Arrays.stream(raw.split("[|,]")).map(String::trim).filter(s -> !s.isEmpty()).toList();
  }

  private Map<String, Object> userView(UserAccount user) {
    return Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail());
  }

  private boolean matches(Product product, String q) {
    String needle = q.toLowerCase(Locale.ROOT);
    return contains(product.getName(), needle)
        || contains(product.getSlug(), needle)
        || contains(product.getBlurb(), needle)
        || contains(product.getDescription(), needle)
        || contains(product.getTags(), needle);
  }

  private boolean contains(String value, String needle) {
    return value != null && value.toLowerCase(Locale.ROOT).contains(needle);
  }

  private Map<String, Object> orderView(CustomerOrder order) {
    Map<String, Object> map = new LinkedHashMap<>();
    map.put("id", order.getId());
    map.put("orderNumber", order.getOrderNumber());
    map.put("email", order.getEmail());
    map.put("name", order.getName());
    map.put("phone", order.getPhone());
    map.put("address", order.getAddress());
    map.put("city", order.getCity());
    map.put("pincode", order.getPincode());
    map.put("total", order.getTotal());
    map.put("status", order.getStatus());
    map.put("createdAt", order.getCreatedAt());
    map.put("items", order.getItems().stream().map(item -> {
      Map<String, Object> line = new LinkedHashMap<>();
      line.put("id", item.getId());
      line.put("productSlug", item.getProductSlug());
      line.put("productName", item.getProductName());
      line.put("unitPrice", item.getUnitPrice());
      line.put("qty", item.getQty());
      line.put("imageUrl", item.getImageUrl());
      return line;
    }).toList());
    return map;
  }

  private Map<String, Object> cat(String slug, String name, long count) {
    return Map.of("slug", slug, "name", name, "count", count);
  }

  public record AuthRequest(String name, @Email @NotBlank String email, @NotBlank String password) {}
  public record EmailRequest(@Email @NotBlank String email) {}
  public record ContactRequest(@NotBlank String name, @Email @NotBlank String email, @NotBlank String message) {}
  public record ItemRequest(@NotBlank String slug, @Min(1) int qty) {}
  public record OrderRequest(@Email @NotBlank String email, @NotBlank String name, @NotBlank String phone,
                             @NotBlank String address, @NotBlank String city, @NotBlank String pincode,
                             @NotEmpty @Valid List<ItemRequest> items) {}
}
