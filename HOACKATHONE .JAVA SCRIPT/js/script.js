function updateClock() {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      let ampm = hours >= 12 ? 'PM' : 'AM';

      hours = hours % 12;
      hours = hours ? hours : 12; 

      let h = hours.toString().padStart(2, '0');
      let m = minutes.toString().padStart(2, '0');
      let s = seconds.toString().padStart(2, '0');

      const timefunction = `${h}:${m}:${s} ${ampm}`;
      document.getElementById('clock').innerHTML = timefunction;
    }

    updateClock(); // Run immediately
    setInterval(updateClock, 1000);
     function validateForm() {
      // clear old errors
      var name = document.getElementById("name").value.trim();
      var phone = document.getElementById("phone").value.trim();
      var occupation = document.getElementById("occupation").value;
      var education = document.getElementById("education").value;
      var policy = document.getElementById("policy").checked;
      var isValid = true;

      if (name === "") {
        document.getElementById("nameError").innerText = "Name is required.";
        isValid = false;
      }
      if (phone === "" || isNaN(phone) || phone.length !== 10 || phone[0] < '6') {
        document.getElementById("phoneError").innerText = "Enter valid 10-digit Indian number.";
        isValid = false;
      }
      if (occupation === "") {
        document.getElementById("occupationError").innerText = "Please select occupation.";
        isValid = false;
      }

      if (education === "") {
        document.getElementById("educationError").innerText = "Please select education.";
        isValid = false;
      }

      if (!policy) {
        document.getElementById("policyError").innerText = "You must agree to policy.";
        isValid = false;
      }

      if (isValid) {
        alert("Form submitted successfully!");
        document.getElementById("myForm").reset();
      }

      return false; 
    }

/ about/
 let images = document.getElementsByClassName("item");
        let pos = 0;

        function nextSlide() {
            if (images.length - 1 <= pos) return;
            pos++;
            for (image of images) {


                image.style.transform = `translatex(-${pos * 100}%)`;

            }

        }
        function backSlide() {
            if (pos == 0) return;
            pos--;
            for (image of images) {


                image.style.transform = `translatex(-${pos * 100}%)`;

            }

        }
// 
 var content = document.querySelectorAll(".content");
        var items = document.querySelectorAll(".accordion-items");
        var buttons = document.querySelectorAll(".button");
        var icon1 = document.querySelectorAll(".fa-plus");
        var icon2 = document.querySelectorAll(".fa-minus");
        buttons.forEach(
            function (btn, index) {
                btn.addEventListener(
                    "click", function () {
                        content.forEach(
                            function (data, i) {
                                if (index == i) {
                                    content[i].classList.toggle("show");
                                    items[i].style.backgroundColor = "rgb(243, 244, 249)";
                                    icon1[i].classList.toggle("hide");
                                    icon2[i].classList.toggle("display");
                                } else {
                                    content[i].classList.remove("show");
                                    icon1[i].classList.remove("hide");
                                    icon2[i].classList.remove("display");


                                }
                            }
                        )
                    }
                )
            }
        )