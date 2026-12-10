// ======================================
// GUSMAN.ID FIFA WORLD CUP BRACKET
// JSON VERSION (NO CORS)
// ======================================

// ======================================
// CARD GENERATOR
// ======================================
// ======================================
// FLAG HELPER
// ======================================

function getFlagCode(country){

    const flags = {

        "Argentina":"ar",
        "Australia":"au",
        "Brazil":"br",
        "France":"fr",
        "Germany":"de",
        "Spain":"es",
        "England":"gb",
        "United States":"us",
        "Mexico":"mx",
        "Canada":"ca",
        "Japan":"jp",
        "South Korea":"kr",
        "Netherlands":"nl",
        "Belgium":"be",
        "Portugal":"pt",
        "Italy":"it",
        "Croatia":"hr",
        "Uruguay":"uy",
        "Morocco":"ma",
        "Switzerland":"ch",
        "Denmark":"dk",
        "Sweden":"se",
        "Poland":"pl",
        "Serbia":"rs",
        "Turkey":"tr",
        "Nigeria":"ng",
        "Cameroon":"cm",
        "Senegal":"sn",
        "Egypt":"eg",
        "Saudi Arabia":"sa",
        "Qatar":"qa",
        "Iran":"ir",
        "Tunisia":"tn",
        "Algeria":"dz",
        "China":"cn",
        "New Zealand":"nz"

    };

    return flags[country] || "un";

}
function createMatch(
    home,
    away,
    homeScore = "-",
    awayScore = "-"
){

    const homeFlag =
    getFlagCode(home);

    const awayFlag =
    getFlagCode(away);

    return `

    <div class="match">

        <div class="team">

            <div class="team-left">

                <img
                class="flag"
                src="https://flagcdn.com/w40/${homeFlag}.png"
                alt="${home}">

                <span>${home}</span>

            </div>

            <span class="score">
                ${homeScore}
            </span>

        </div>

        <div class="team">

            <div class="team-left">

                <img
                class="flag"
                src="https://flagcdn.com/w40/${awayFlag}.png"
                alt="${away}">

                <span>${away}</span>

            </div>

            <span class="score">
                ${awayScore}
            </span>

        </div>

    </div>

    `;

} 

// ======================================
// LOAD JSON
// ======================================

async function loadWorldCupData() {

    try {

        const response =
        await fetch("./data/worldcup.json");

        const data =
        await response.json();

        console.log("WORLD CUP DATA", data);

        renderBracket(
            data.matches || []
        );

        const updateTime =
        document.getElementById(
            "updateTime"
        );

        if(updateTime){

            updateTime.innerText =
            data.updated ||
            "Belum ada update";

        }

    }

    catch(error){

        console.error(
            "Gagal membaca worldcup.json",
            error
        );

    }

}

// ======================================
// RENDER BRACKET
// ======================================

function renderBracket(matches){

    const left32 =
    document.getElementById("left32");

    const right32 =
    document.getElementById("right32");

    const left16 =
    document.getElementById("left16");

    const right16 =
    document.getElementById("right16");

    const left8 =
    document.getElementById("left8");

    const right8 =
    document.getElementById("right8");

    const left4 =
    document.getElementById("left4");

    const right4 =
    document.getElementById("right4");

    const finalMatch =
    document.getElementById("finalMatch");

    if(left32) left32.innerHTML = "";
    if(right32) right32.innerHTML = "";

    if(left16) left16.innerHTML = "";
    if(right16) right16.innerHTML = "";

    if(left8) left8.innerHTML = "";
    if(right8) right8.innerHTML = "";

    if(left4) left4.innerHTML = "";
    if(right4) right4.innerHTML = "";

    if(finalMatch) finalMatch.innerHTML = "";

    setTimeout(
    drawLines,
    100
    );

    // ==================================
    // GROUP BY STAGE
    // ==================================

    const round32 =
    matches.filter(
        m => m.stage === "LAST_32"
    );

    const round16 =
    matches.filter(
        m => m.stage === "LAST_16"
    );

    const quarter =
    matches.filter(
        m => m.stage === "QUARTER_FINALS"
    );

    const semi =
    matches.filter(
        m => m.stage === "SEMI_FINALS"
    );

    const finals =
    matches.filter(
        m => m.stage === "FINAL"
    );

    // ==================================
    // ROUND OF 32
    // ==================================

    round32.forEach((match,index)=>{

        const card =
        createMatch(

            match.homeTeam?.name || "TBD",

            match.awayTeam?.name || "TBD",

            match.score?.fullTime?.home ?? "-",

            match.score?.fullTime?.away ?? "-"

        );

        if(index < round32.length/2){

            if(left32)
                left32.innerHTML += card;

        }else{

            if(right32)
                right32.innerHTML += card;

        }

    });

    // ==================================
    // ROUND OF 16
    // ==================================

    round16.forEach((match,index)=>{

        const card =
        createMatch(

            match.homeTeam?.name || "TBD",

            match.awayTeam?.name || "TBD",

            match.score?.fullTime?.home ?? "-",

            match.score?.fullTime?.away ?? "-"

        );

        if(index < round16.length/2){

            if(left16)
                left16.innerHTML += card;

        }else{

            if(right16)
                right16.innerHTML += card;

        }

    });

    // ==================================
    // QUARTER FINAL
    // ==================================

    quarter.forEach((match,index)=>{

        const card =
        createMatch(

            match.homeTeam?.name || "TBD",

            match.awayTeam?.name || "TBD",

            match.score?.fullTime?.home ?? "-",

            match.score?.fullTime?.away ?? "-"

        );

        if(index < quarter.length/2){

            if(left8)
                left8.innerHTML += card;

        }else{

            if(right8)
                right8.innerHTML += card;

        }

    });

    // ==================================
    // SEMI FINAL
    // ==================================

    semi.forEach((match,index)=>{

        const card =
        createMatch(

            match.homeTeam?.name || "TBD",

            match.awayTeam?.name || "TBD",

            match.score?.fullTime?.home ?? "-",

            match.score?.fullTime?.away ?? "-"

        );

        if(index < semi.length/2){

            if(left4)
                left4.innerHTML += card;

        }else{

            if(right4)
                right4.innerHTML += card;

        }

    });

    // ==================================
    // FINAL
    // ==================================

    finals.forEach(match=>{

        if(finalMatch){

            finalMatch.innerHTML +=
            createMatch(

                match.homeTeam?.name || "TBD",

                match.awayTeam?.name || "TBD",

                match.score?.fullTime?.home ?? "-",

                match.score?.fullTime?.away ?? "-"

            );

        }

    });

}

// ======================================
// SVG CONNECTOR
// ======================================

function drawLines(){

    const svg =
    document.getElementById("svg-lines");

    if(!svg) return;

    svg.innerHTML = "";

    const container =
    document.querySelector(".bracket-container");

    const containerRect =
    container.getBoundingClientRect();

    svg.setAttribute(
        "viewBox",
        `0 0 ${containerRect.width} ${containerRect.height}`
    );

    svg.setAttribute(
        "width",
        containerRect.width
    );

    svg.setAttribute(
        "height",
        containerRect.height
    );

    const rounds = [

        ["left32","left16"],
        ["left16","left8"],
        ["left8","left4"],
        ["left4","finalMatch"],

        ["right32","right16"],
        ["right16","right8"],
        ["right8","right4"],
        ["right4","finalMatch"]

    ];

    rounds.forEach(pair=>{

        const from =
        document.getElementById(pair[0]);

        const to =
        document.getElementById(pair[1]);

        if(!from || !to) return;

        const fromMatches =
        from.querySelectorAll(".match");

        const toMatches =
        to.querySelectorAll(".match");

        fromMatches.forEach((match,index)=>{

            const target =
            toMatches[
                Math.floor(index/2)
            ];

            if(!target) return;

            const r1 =
            match.getBoundingClientRect();

            const r2 =
            target.getBoundingClientRect();

            const x1 =
            r1.right -
            containerRect.left;

            const y1 =
            r1.top +
            r1.height/2 -
            containerRect.top;

            const x2 =
            r2.left -
            containerRect.left;

            const y2 =
            r2.top +
            r2.height/2 -
            containerRect.top;

            const mid =
            (x1+x2)/2;

            const path =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "path"
            );

            path.setAttribute(
                "d",
                `
                M ${x1} ${y1}
                L ${mid} ${y1}
                L ${mid} ${y2}
                L ${x2} ${y2}
                `
            );

            path.setAttribute(
                "fill",
                "none"
            );

            path.setAttribute(
                "stroke",
                "#FFD700"
            );

            path.setAttribute(
                "stroke-width",
                "2"
            );

            svg.appendChild(path);

        });

    });

}

// ======================================
// START
// ======================================

loadWorldCupData();