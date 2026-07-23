/* ==========================
   NEXUS ALZ
   ANNOUNCEMENT
========================== */

// ==========================
// CHECK ROLE
// ==========================

const role = localStorage.getItem("role");

if(role !== "ADMIN"){

    alert("Access Denied!");

    window.location.href = "dashboard.html";

}

// ==========================
// SEND ANNOUNCEMENT
// ==========================

async function sendAnnouncement(){

    const title =
        document.getElementById("title").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if(title === ""){

        alert("Please fill title.");

        return;

    }

    if(message === ""){

        alert("Please fill announcement.");

        return;

    }

    const body = {

        title:title,

        message:message,

        priority:
        document.getElementById("priority").value,

        author:"ADMIN",

        time:new Date().toLocaleString("id-ID")

    };

    const res = await fetch("/api/announcement",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(body)

    });

    const data = await res.json();

    if(data.success){

        alert("Announcement sent successfully.");

        window.location.href = "dashboard.html";

    }

}
