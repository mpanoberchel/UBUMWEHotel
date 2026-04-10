<script setup>
import { ref } from "vue"

const name = ref("")
const email = ref("")
const phone = ref("")
const checkin = ref("")
const checkout = ref("")

function registerGuest() {
  alert(`Thank you ${name.value}, your reservation request has been received!`)

  name.value = ""
  email.value = ""
  phone.value = ""
  checkin.value = ""
  checkout.value = ""
}
</script>

<template>
  <section class="registration">
    <h2>Hotel Registration</h2>

    <form @submit.prevent="registerGuest">
      <div class="form-group">
        <label>Full Name:</label>
        <input v-model="name" type="text" required />
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input v-model="email" type="email" required />
      </div>

      <div class="form-group">
        <label>Phone Number:</label>
        <input v-model="phone" type="tel" required />
      </div>

      <div class="form-group">
        <label>Check-in Date:</label>
        <input v-model="checkin" type="date" required />
      </div>

      <div class="form-group">
        <label>Check-out Date:</label>
        <input v-model="checkout" type="date" required />
      </div>

      <button type="submit">Register</button>
    </form>
  </section>
</template>

<style scoped>
.registration {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

h2 {
  text-align: center;
}

.form-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
}

button {
  padding: 10px 15px;
  background-color: #28a745;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #1e7e34;
}
</style>