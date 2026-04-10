<template>
  <footer class="footer">

    <div class="footer-container">

      <!-- Hotel Info -->
      <div class="footer-section">
        <h2>Bumwe Hotel</h2>
        <p>Experience comfort, luxury, and exceptional hospitality.</p>
      </div>

      <!-- Contact -->
      <div class="footer-section">
        <h3>Contact Us</h3>
        <p>Email: bumwehotel@gmail.com</p>
        <p>Phone: +250 356 678</p>
        <p>Kigali, Rwanda</p>
      </div>

      <!-- Social Media -->
      <div class="footer-section">
        <h3>Follow Us</h3>
        <div class="social-links">
          <a href="https://instagram.com" target="_blank">Instagram</a>
          <a href="https://facebook.com" target="_blank">Facebook</a>
          <a href="https://twitter.com" target="_blank">X</a>
          <a href="https://linkedin.com" target="_blank">LinkedIn</a>
        </div>
      </div>

    </div>

  </footer>
</template>

<script>
export default {
  name: "FooterComponent"
}
</script>

<style scoped>

.footer{
  background:#1f1f1f;
  color:white;
  padding:40px 20px;
}

.footer-container{
  display:flex;
  justify-content:space-around;
  flex-wrap:wrap;
  gap:30px;
}

.footer-section{
  max-width:250px;
}

.footer-section h2,
.footer-section h3{
  color:#ff9800;
}

.social-links{
  display:flex;
  flex-direction:column;
  gap:8px;
}

.social-links a{
  color:white;
  text-decoration:none;
}

.social-links a:hover{
  color:#ff9800;
}

.footer-bottom{
  text-align:center;
  margin-top:30px;
  border-top:1px solid #444;
  padding-top:15px;
}

</style>