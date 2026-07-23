/* ==========================
   NEXUS ALZ DASHBOARD V0.8
========================== */

window.onload = function(){

    document.body.animate(
        [
            {opacity:0},
            {opacity:1}
        ],
        {
            duration:700,
            fill:"forwards"
        }
    );

    loadUser();

    updateClock();

    loadAnnouncement();

    setInterval(updateClock,1000);

};

function loadUser(){

    const username =
        localStorage.getItem("username") || "UNKNOWN";

    const role =
        localStorage.getItem("role") || "FREE";

    document.getElementById("username").textContent = username;

    document.getElementById("role").textContent =
        "ROLE : " + role;

     if(role === "ADMIN"){

    document.getElementById("admin-panel").style.display = "block";

}

}

function updateClock(){

    const now = new Date();

    document.getElementById("time").textContent =
        now.toLocaleTimeString("id-ID");

    document.getElementById("date").textContent =
        now.toLocaleDateString("id-ID",{
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
        });

}

async function loadAnnouncement(){

    try{

        const res =
            await fetch("/api/announcement");

        const data =
            await res.json();

        document.getElementById("announcement-title").textContent =
            data.title;

        document.getElementById("announcement-message").textContent =
            data.message;

        document.getElementById("announcement-author").textContent =
            "By : " + data.author;

        document.getElementById("announcement-time").textContent =
            data.time;

    }catch(e){

        console.log(e);

    }

}
