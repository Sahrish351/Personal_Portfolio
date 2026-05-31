(function () {
  emailjs.init("9A9kYs-7-__Y3yT6X"); 
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_5vd5yni",
    "template_hvqa619",
    this
  ).then(function (response) {
    console.log("SUCCESS!", response.status, response.text);
    alert("Message sent successfully!");
    document.getElementById("contact-form").reset();
  }, function (error) {
    console.log("FAILED...", error);
    alert("Message failed! Check console.");
  });
});