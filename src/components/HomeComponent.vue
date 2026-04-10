<template>
  <div class="home">

    <!-- Hero Section -->
    <section class="hero">
      <h1>Welcome to Bumwe Hotel</h1>
      <p>Experience comfort, luxury and excellent hospitality</p>
      <button>Book Now</button>
    </section>

    <!-- About Section -->
    <section class="about">
      <h2>About Bumwe Hotel</h2>
      <p>
        Bumwe Hotel offers comfortable rooms, delicious meals, and excellent
        services to make your stay enjoyable and memorable.
      </p>
    </section>

    <!-- Rooms Section -->
    <section class="rooms">
      <h2>Our Rooms</h2>

      <div class="room-container">
        <div class="room-card">
          <h3>Standard Room</h3>
          <p>Affordable and comfortable room for guests.</p>
        </div>

        <div class="room-card">
          <h3>Deluxe Room</h3>
          <p>Spacious room with premium comfort.</p>
        </div>

        <div class="room-card">
          <h3>Executive Suite</h3>
          <p>Luxury suite with modern facilities.</p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2026 Bumwe Hotel. All rights reserved.</p>
    </footer>

  </div>
</template>

<script>
export default {
  name: "HomeComponent"
}
</script>

<style scoped>

.hero {
  background: url('https://images.unsplash.com/photo-1566073771259-6a8506099945') center/cover;
  color: white;
  text-align: center;
  padding: 120px 20px;
}

.hero h1 {
  font-size: 45px;
}

.hero button {
  margin-top: 20px;
  padding: 10px 25px;
  border: none;
  background: #ff9800;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.about {
  padding: 50px;
  text-align: center;
}

.rooms {
  padding: 50px;
  text-align: center;
  background: #f4f4f4;
}

.room-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

.room-card {
  background: white;
  padding: 20px;
  width: 220px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 20px;
}

</style>