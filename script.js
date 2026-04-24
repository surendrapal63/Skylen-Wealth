function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function submitForm(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  document.getElementById("msg").innerText =
    "Thank you " + name + "! We will contact you soon.";

  e.target.reset();
}