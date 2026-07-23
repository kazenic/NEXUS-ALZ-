/* ==========================
   NEXUS ALZ LOGIN V0.8
========================== */

window.onload = () => {

    document.body.animate(
        [
            {
                opacity:0
            },
            {
                opacity:1
            }
        ],
        {
            duration:700,
            fill:"forwards"
        }
    );

};

function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // ADMIN
    if (username === "K4C1W OWNER" &&
        password === "OWNER NEXUS ALZ_11") {

        localStorage.setItem("username", username);
        localStorage.setItem("role", "ADMIN");
        localStorage.setItem("permission", "ADMIN");

        window.location.href = "beta.html";
        return;
    }

    // MEMBER
    if (username === "member_demo" &&
        password === "Member123!") {

        localStorage.setItem("username", username);
        localStorage.setItem("role", "MEMBER");

        window.location.href = "beta.html";
        return;
    }

    // VIP
    if (username === "vip_demo" &&
        password === "Vip123!") {

        localStorage.setItem("username", username);
        localStorage.setItem("role", "VIP");

        window.location.href = "beta.html";
        return;
    }

    // OWNER
    if (username === "owner_demo" &&
        password === "Owner123!") {

        localStorage.setItem("username", username);
        localStorage.setItem("role", "OWNER");

        window.location.href = "beta.html";
        return;
    }

    alert("Username atau Password salah.");

}

function freeLogin() {

    localStorage.setItem("username", "FREE USER");
    localStorage.setItem("role", "FREE");

    window.location.href = "beta.html";

}
