<script setup>
import { ref } from "vue"

const name = ref("")
const email = ref("")
const message = ref("")

function sendMessage() {
  alert(`Thank you ${name.value}, your message has been sent!`)
  
  name.value = ""
  email.value = ""
  message.value = ""
}
</script>

<template>
  <section class="contact">
    <h2>Contact Bumwe Hotel</h2>

    <form @submit.prevent="sendMessage">
      <div class="form-group">
        <label>Name:</label>
        <input v-model="name" type="text" required />
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input v-model="email" type="email" required />
      </div>

      <div class="form-group">
        <label>Message:</label>
        <textarea v-model="message" rows="4" required></textarea>
      </div>

      <button type="submit">Send Message</button>
    </form>
  </section>
</template>

<style scoped>
.contact {
  padding: 20px;
  max-width: 500px;
  margin: auto;
}

h2 {
  text-align: center;
}

.form-group {
  margin-bottom: 15px;
}

input, textarea {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
}

button {
  padding: 10px 15px;
  background-color: #2c7be5;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #1a5edb;
}
</style>