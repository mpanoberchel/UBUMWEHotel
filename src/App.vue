<script setup>
import FooterComponent from "./components/FooterComponent.vue"
</script>

<template>
  <div id="app">

    <header class="navbar">
      <h1>Bumwe Hotel</h1>

      <nav>
        <router-link to="/home">Home</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/registration">Registration</router-link>
        <router-link to="/contact">Contact</router-link>
      </nav>
    </header>

    <main class="content">
      <router-view />
    </main>

    <FooterComponent />

  </div>
</template>

<style>
body{
  margin:0;
  font-family: Arial, Helvetica, sans-serif;
}

.navbar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:20px;
  background:#2c3e50;
  color:white;
}

nav a{
  margin:0 10px;
  color:white;
  text-decoration:none;
  font-weight:bold;
}

nav a:hover{
  color:#f39c12;
}

.content{
  padding:40px;
  min-height:70vh;
}
</style>