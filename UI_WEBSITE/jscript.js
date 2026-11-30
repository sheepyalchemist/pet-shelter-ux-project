function resetMsg() {
    let message = document.createElement('p');
    message.innerHTML = "Form Reset";

    let resetBox = document.getElementById("resetMsg");
    resetBox.appendChild(message);

    setTimeout(() => {
    message.style.display = 'none';
    }, 5000);
}


document.getElementById("adoptionForm").addEventListener("submit", function(event) {
        event.preventDefault(); // stop page refresh

        // let name = document.getElementById("name").value;
        // let email = document.getElementById("email").value;
        // let phone = document.getElementById("phone").value;
        // let reason = document.getElementById("reason").value;

        // if (name == "" || email == "" || phone == "" || reason == "") {
        //    alert("Please fill in all required fields.");
        //     return;
        // }
        // else{
        //     alert("Application submitted successfully!");

        //     document.getElementById("adoptionForm").reset();

        // }

        

            let msg = document.createElement('p');
            msg.innerHTML = "Form Submitted Successfully!";
            msg.classList.add("success");

            let msgBox = document.getElementById("msgHolder");
            msgBox.appendChild(msg);

            setTimeout(() => {
                msg.style.display = 'none';
            }, 5000);
        

        
});





