document.addEventListener("DOMContentLoaded", function () {
  var crElement = document.getElementById("copyright");
  if (crElement) {
    var year = new Date().getFullYear();
    crElement.innerHTML = `Copyright ${year}`;
  }

  var toggleButton = document.getElementById("toggle_theme");

  if (localStorage.getItem("mode") === "dark") {
    document.body.classList.add("dark");
    if (toggleButton) {
      toggleButton.textContent = "Light Mode";
    }
  }

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      if (document.body.classList.contains("dark")) {
        toggleButton.textContent = "Light Mode";
        localStorage.setItem("mode", "dark");
      } else {
        toggleButton.textContent = "Dark Mode";
        localStorage.setItem("mode", "light");
      }
    });
  }

  var form = document.getElementById("contact_form");
  if (form) {
    var message = document.getElementById("message");
    var nameInfo = document.getElementById("user_name");
    var emailInfo = document.getElementById("user_email");
    var user_returned = localStorage.getItem("user_info");

    if (user_returned) {
      message.textContent = `Welcome ${user_returned}!`;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameRegex = /^[a-zA-Z\s]+$/; // Regex to allow only letters and spaces
      var cleanName = nameInfo.value.trim();
      var cleanEmail = emailInfo.value.trim();
      if (!nameRegex.test(cleanName)) {
        message.textContent =
          "Invalid name. Please try again. (Letters and spaces only)";
        return;
      }
      localStorage.setItem("user_info", nameInfo.value.trim());
      message.textContent = `Thanks you for your interest, ${nameInfo.value.trim()}!`;

      // Original code below to send email using mailto link,
      // but wanted to learn and and try to integrate JSON and AJAX
      /*
      var emailTo = "info@personalwebsite.com";
      var subject = "Personal Website Contact Form Submission";
      var body = `I have a question. Please contact me.\nName: ${cleanName}\nEmail: ${cleanEmail}`;
      window.location.href = `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      */
      var obj = {
        name: cleanName,
        email: cleanEmail,
      };

      message.textContent = "Sending your information to the server...";

      //Old style using XMLHttpRequest below
      function displayResponse(data) {
        console.log(data); // Log the data from the server to ensure it sent correctly
        setTimeout(() => {
          // Wait a second so the user can see the prior message before it changes
          message.textContent = "Your information has been sent successfully!";
        }, 1000);
      }
      function useXHR() {
        const xhr = new XMLHttpRequest();
        xhr.addEventListener("load", () => {
          displayResponse(JSON.parse(xhr.responseText));
        });
        const url = "https://jsonplaceholder.typicode.com/posts";
        xhr.open("POST", url);
        xhr.setRequestHeader("Content-Type", "application/json; charset=UTF-8");
        xhr.send(JSON.stringify(obj));
      }
      useXHR();

      // Newer style using fetch below
      /*
      fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(obj),
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data); // Log the data from the server to ensure it sent correctly
          setTimeout(() => {
            // Wait a second so the user can see the prior message before it changes
            message.textContent =
              "Your information has been sent successfully!";
          }, 1000);
        });
        */
    });
  }

  var side3Input = document.getElementById("side3");
  var results345 = document.getElementById("results_345");

  if (side3Input && results345) {
    side3Input.addEventListener("input", () => {
      var side3 = parseFloat(side3Input.value);
      if (side3 > 0) {
        var side4 = (side3 * 4) / 3;
        var side5 = (side3 * 5) / 3;
        results345.innerHTML = `<p>Side 3: ${side3.toFixed(2)}</p><p>Side 4: ${side4.toFixed(2)}</p><p>Side 5: ${side5.toFixed(2)}</p>`;
      } else {
        results345.innerHTML = "";
      }
      //reset the triangle using js
      document.getElementById("triangle_container").innerHTML = "";
      document.getElementById("toggle_triangle").textContent =
        "Show 345 Triangle";
    });

    // Toggle triangle button functionality with jQuery
    $("#toggle_triangle").on("click", function () {
      if ($("#triangle_container").is(":empty")) {
        var side3 = parseFloat(side3Input.value);
        if (side3 > 0) {
          var side4 = (side3 * 4) / 3;
          var side5 = (side3 * 5) / 3;
          var svgTriangle = `
          <svg viewBox="0 0 260 200" width="260" height="200" aria-label="Triangle with sides 3, 4, and 5">
            <polygon points="50,30 50,150 210,150" fill="none" stroke="#0056ba" stroke-width="2"/>
            <text x="5" y="95" fill="currentColor">${side3.toFixed(2)}</text>
            <text x="120" y="175" fill="currentColor">${side4.toFixed(2)}</text>
            <text x="140" y="80" fill="currentColor">${side5.toFixed(2)}</text>
          </svg>
        `;
          $("#triangle_container").html(svgTriangle);
          $("#toggle_triangle").text("Hide 345 Triangle");
        }
      } else {
        //reset the triangle using jQuery
        $("#triangle_container").empty();
        $("#toggle_triangle").text("Show 345 Triangle");
      }
    });
  }
});
