<template>
  <footer class="footer-container">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand/Newsletter Section -->
        <div class="footer-main">
          <h2 class="footer-logo">BRAND<span>.</span></h2>
          <p class="footer-desc">
            Subscribe to our newsletter for a weekly dose of news, updates, helpful tips, and exclusive offers.
          </p>
          <form class="newsletter-form" @submit.prevent>
            <input type="email" placeholder="Your email address" required>
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <!-- Links Sections -->
        <div class="footer-links-group">
          <div class="link-column">
            <h4>Info</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Compressions</a></li>
              <li><a href="#">Customers</a></li>
              <li><a href="#">Service</a></li>
            </ul>
          </div>

          <div class="link-column">
            <h4>Explore</h4>
            <ul>
              <li><a href="#">Free Designs</a></li>
              <li><a href="#">Latest Designs</a></li>
              <li><a href="#">Themes</a></li>
              <li><a href="#">Popular</a></li>
            </ul>
          </div>

          <div class="link-column">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">GDPR</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>

      <hr class="footer-divider" />

      <div class="footer-bottom">
        <p>&copy; 2024 YourBrand. All rights reserved.</p>
        <div class="social-icons">
          <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i class="fa-brands fa-twitter"></i></a>
          <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#"><i class="fa-brands fa-github"></i></a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Reset & Base Variables */
.footer-container {
  --bg-color: #0f172a;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --accent-color: #38bdf8;
  
  background-color: var(--bg-color);
  color: var(--text-main);
  padding: 80px 20px 30px;
  font-family: 'Inter', sans-serif;
  margin-top: 100px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Grid Layout */
.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 2fr;
  gap: 4rem;
  margin-bottom: 50px;
}

.footer-links-group {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

/* Typography & Content */
.footer-logo {
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  letter-spacing: -1px;
}
.footer-logo span { color: var(--accent-color); }

.footer-desc {
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  max-width: 400px;
}

h4 {
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 1.5rem;
}

/* Links */
ul { list-style: none; padding: 0; }
ul li { margin-bottom: 0.8rem; }
ul li a {
  text-decoration: none;
  color: var(--text-muted);
  transition: all 0.3s ease;
  font-size: 0.95rem;
}
ul li a:hover {
  color: var(--accent-color);
  padding-left: 5px;
}

/* Newsletter Form */
.newsletter-form {
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  padding: 5px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.newsletter-form input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 12px 15px;
  color: white;
  outline: none;
}

.newsletter-form button {
  background: var(--accent-color);
  color: #000;
  border: none;
  padding: 10px 25px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s;
}

.newsletter-form button:hover {
  transform: translateY(-2px);
  filter: brightness(1.1);
}

/* Bottom Section */
.footer-divider {
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 30px;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.social-icons {
  display: flex;
  gap: 20px;
}

.social-icons a {
  color: var(--text-muted);
  font-size: 1.2rem;
  transition: color 0.3s;
}

.social-icons a:hover {
  color: var(--accent-color);
}

/* Responsive Design */
@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

@media (max-width: 600px) {
  .footer-links-group {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .footer-bottom {
    flex-direction: column-reverse;
    gap: 20px;
    text-align: center;
  }
  
  .newsletter-form {
    flex-direction: column;
    background: transparent;
    border: none;
    padding: 0;
    gap: 10px;
  }
  
  .newsletter-form input {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
}
</style>