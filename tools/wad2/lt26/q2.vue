<!--
Name: <your name>
Email: <your email>
-->
<script setup>
import './q2_readonly.css'
</script>

<template>
  <div class="q2-page">

    <nav class="navbar navbar-expand-md fairhub-navbar">
      <div class="container-fluid px-4">
        <a class="navbar-brand col-lg-3" href="#">FairHub</a>

        <!-- Q2C a) yellow title only from lg up -->
        <span class="navbar-title d-none d-lg-block">
          Registration
        </span>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#q2Navbar" aria-controls="q2Navbar" aria-expanded="false"
          aria-label="Toggle navigation">
          <span class="hamburger-lines"><span></span><span></span><span></span></span>
        </button>

        <!-- Q2A b) navbar-expand-md above: collapsed into a hamburger below md -->
        <div id="q2Navbar" class="justify-content-end collapse navbar-collapse">
          <ul class="navbar-nav mb-2 mb-lg-0 ms-lg-4">
            <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Workshops</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Schedule</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Register</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Q2A a) purple title visible below lg; Q2C a) hidden from lg up -->
    <h1 class="page-title text-center d-lg-none">
      Registration
    </h1>

    <main class="container-fluid registration-area">
      <form>
        <div class="row g-4">

          <!-- Q2A c) full row on phone; Q2B b) full row on md; Q2C b) 3 cols on lg -->
          <div class="col-12 col-lg-3">
            <label for="workshop" class="form-label">Workshop:</label>
            <select id="workshop" class="form-select">
              <option selected>Figma for Beginners</option>
              <option>Intro to Web Development</option>
              <option>JavaScript Fundamentals</option>
              <option>Python for Data Analysis</option>
              <option>Machine Learning Intro</option>
              <option>Intro to AWS</option>
            </select>
          </div>

          <!-- Q2A d) 12; Q2B c) 5 on md; Q2C c) 3 on lg -->
          <div class="col-12 col-md-5 col-lg-3">
            <div class="mb-3">
              <label for="name" class="form-label">Name:</label>
              <input id="name" type="text" class="form-control" value="Monkey D. Luffy">
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email:</label>
              <input id="email" type="email" class="form-control" value="luffy@strawhat.com">
            </div>
            <div>
              <label for="institution" class="form-label">Institution:</label>
              <input id="institution" type="text" class="form-control" value="Pirates Academy">
            </div>
          </div>

          <!-- Q2A e) 12; Q2B d) 5 on md; Q2C d) 4 on lg -->
          <div id="personalInfo" class="col-12 col-md-5 col-lg-4">
            <div class="row g-3">

              <!-- Title: 5 cols, 2nd on phone -->
              <div class="col-5 order-2">
                <label for="title" class="form-label">Title:</label>
                <select id="title" class="form-select">
                  <option>Mr.</option>
                  <option>Ms.</option>
                  <option>Dr.</option>
                  <option>Prof.</option>
                  <option selected>No title</option>
                </select>
              </div>

              <!-- Do NOT remove the offset-1 class. Age: 4 cols, 3rd -->
              <div class="offset-1 col-4 order-3">
                <label for="age" class="form-label">Age:</label>
                <input id="age" type="number" class="form-control" value="21">
              </div>

              <!-- Dietary: first (on top) on phone, last (own row, 8 cols) from md up -->
              <div class="col-12 col-md-8 order-1 order-md-4">
                <label for="dietary" class="form-label">Dietary Preference:</label>
                <select id="dietary" class="form-select">
                  <option selected>No preference</option>
                  <option>Halal</option>
                  <option>Vegetarian</option>
                </select>
              </div>

            </div>
          </div>

          <!-- Q2A h) full width; Q2B g) / Q2C f) 2 cols -->
          <div class="d-flex register-column col-12 col-md-2">
            <button type="button" class="btn btn-primary register-btn">
              Register
            </button>
          </div>

        </div>
      </form>
    </main>

  </div>
</template>
