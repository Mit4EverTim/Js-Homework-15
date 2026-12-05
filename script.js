function registerEvent() {
 
      let form = document.getElementById("eventForm");
      let feedback = document.getElementById("feedback");
 
      try {
 
        // Constraint Val idation API
        if (!form.checkValidity()) {
          throw form.reportValidity();
        }
 
        // Accessing Form Data
        let studentName = document.getElementById("studentName").value;
        let email = document.getElementById("email").value;
        let age = Number(document.getElementById("age").value);
        let eventName = document.getElementById("eventName").value;
 
        if (age < 8 || age > 18) {
          throw "Age must be between 8 and 18.";
        }
 
        if (eventName === "") {
          throw "Please select an event.";
        }
 
        // DOM Feedback before timer
        feedback.className = "";
        feedback.innerHTML = "Checking your registration details...";
 
        // Timers and Random Numbers
        setTimeout(function() {
          let passNumber = Math.floor(Math.random() * 9000) + 1000;
 
          feedback.className = "success";
          feedback.innerHTML =
            "Registration Successful!<br>" +
            "Student Name: " + studentName + "<br>" +
            "Email: " + email + "<br>" +
            "Age: " + age + "<br>" +
            "Event: " + eventName + "<br>" +
            "Your Event Pass Number: EVT-" + passNumber;
        }, 2000);
 
      } catch (error) {
 
        // DOM Feedback for errors
        feedback.className = "error";
 
        if (error !== undefined) {
          feedback.innerHTML = "Registration failed: " + error;
        } else {
          feedback.innerHTML = "Please complete all required fields correctly.";
        }
      }
    }