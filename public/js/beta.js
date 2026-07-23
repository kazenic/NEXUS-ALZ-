/* ==========================
   NEXUS ALZ
   BETA V0.8
========================== */

function joinChannel(){

    window.open(
        "https://whatsapp.com/channel/0029Vb8TcFP0QeaoPA3UEo1e",
        "_blank"
    );

}

function continueDashboard(){

    document.body.style.pointerEvents = "none";

    document.body.animate(
        [
            { opacity:1 },
            { opacity:0 }
        ],
        {
            duration:700,
            fill:"forwards"
        }
    );

    setTimeout(()=>{

        window.location.href="dashboard.html";

    },700);

}
