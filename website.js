let  signedup = false;

document.getElementById("signupbutton").addEventListener("click", function() {
    signedup = true;
    alert ("Sign Up successfully");
});

document.querySelectorAll("navlinks a").forEach(link => {
    link.addEventListener("click",function (event) {
        if (!signedup) {
            event.preventDefault();
            alert("Please Sign Up First");
        }
    })
})

document.getElementById("contacts").addEventListener("submit",function(event){
    event.preventDefault();

let name = document.getElementById("name").value;
let address = document.getElementById("address").value;
let message = document.getElementById("message").value;

if(name ==="" && adress ===""){
    alert("Please fillout");
    return;
}

    alert("Message Sent!\n\nName:"+ name + "\nAddress:" + address + "\nMessage:" + message);

document.getElementById("contacts").requestFullscreen();
});