function loginUser() {

    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    var correctUser = "admin";
    var correctPass = "12345";

    if (user === "" || pass === "") {
        document.getElementById("message").innerHTML = "Username dan Password wajib diisi!";
        document.getElementById("message").className = "error";
    }
    else if (user === correctUser && pass === correctPass) {

        localStorage.setItem("login", true);

        window.location.href = "dashboard.html";

    }
    else {
        document.getElementById("message").innerHTML = "Username atau Password salah!";
        document.getElementById("message").className = "error";
    }

    return false;
}