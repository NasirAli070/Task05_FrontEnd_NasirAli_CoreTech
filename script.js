function showAlert() {
    alert("Welcome to CoreTech Solutions!");
  }
  
  function toggleMenu() {
    document.getElementById("nav").classList.toggle("show");
  }
  
  function validateForm(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
  
    if (name === "" || email === "" || message === "") {
      alert("Please fill all fields");
    } else {
      alert("Message sent successfully!");
    }
  }
  
  let slides = document.querySelectorAll(".slide");
  let index = 0;
  
  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3000);
  