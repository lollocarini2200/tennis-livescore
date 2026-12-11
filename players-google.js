
const PLAYERS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vS1SDFlUsD-Qbj9uy1UVKoW2RCsaPMQE5h2F7Kj6VeIuo6kqb-8PIpfw6ildZ0LLUsqWdC5NjqSAvbV/pub?gid=742363139&single=true&output=csv";

const LISTS = [
    { id: "boys-md", category: "BOYS MD", title: "MAIN DRAW", slots: 22 },
    { id: "boys-q", category: "BOYS Q", title: "QUALIFYING", slots: 16 },
    { id: "boys-alt", category: "BOYS ALT", title: "ALTERNATES", slots: 5 },
    { id: "girls-md", category: "GIRLS MD", title: "MAIN DRAW", slots: 22 },
    { id: "girls-q", category: "GIRLS Q", title: "QUALIFYING", slots: 16 },
    { id: "girls-alt", category: "GIRLS ALT", title: "ALTERNATES", slots: 5 }
];

fetch(PLAYERS_URL)
.then(response => {
    if (!response.ok) throw new Error("Errore nel caricamento del foglio");
    return response.text();
})
.then(csv => {
    const rows = csv.trim().split(/\r?\n/);
    const headers = rows[0].split(",").map(h => h.trim());

    const players = rows.slice(1).map(row => {
        const values = row.split(",");
        const player = {};

        headers.forEach((header, index) => {
            player[header] = values[index]?.trim() || "";
        });

        return player;
    });

    renderEntryLists(players);
})
.catch(error => {
    console.error("ERRORE ENTRY LIST:", error);
});

function renderEntryLists(players) {
    LISTS.forEach(list => {
        const container = document.getElementById(list.id);

        const section = document.createElement("section");
        section.className = "entry-list " + list.category.toLowerCase().replace(" ", "-");

        section.innerHTML = `
            <h3>${list.title}</h3>
            <div class="entry-list-rows"></div>
        `;

        const rowsContainer = section.querySelector(".entry-list-rows");

        for (let position = 1; position <= list.slots; position++) {
            const player = players.find(p =>
                p.Category === list.category &&
                Number(p.Position) === position
            );

            const row = document.createElement("div");
            row.className = "entry-player";

            if (player) {
                row.innerHTML = `
                    <span class="entry-position">${position}</span>
                    <span class="entry-flag">${countryFlag(player.Country)}</span>
                    <span class="entry-name">${player.Name}</span>
                    <span class="entry-ranking">${player.Ranking || "-"}</span>
                `;
            } else {
                row.innerHTML = `
                    <span class="entry-position">${position}</span>
                    <span class="entry-flag"></span>
                    <span class="entry-name"></span>
                    <span class="entry-ranking"></span>
                `;
            }

            rowsContainer.appendChild(row);
        }

        container.replaceChildren(section);
    });
}

function countryFlag(code) {
    if (!code || code.length !== 3) return "";

    const countries = {
        
function countryFlag(code) {
    const countries = {
        ITA: "🇮🇹",
        ESP: "🇪🇸",
        FRA: "🇫🇷",
        GER: "🇩🇪",
        USA: "🇺🇸",
        GBR: "🇬🇧",
        AUT: "🇦🇹",
        SUI: "🇨🇭",
        CZE: "🇨🇿",
        POL: "🇵🇱",
        CRO: "🇭🇷",
        SRB: "🇷🇸",
        ROU: "🇷🇴",
        SWE: "🇸🇪",
        NOR: "🇳🇴",
        BEL: "🇧🇪",
        NED: "🇳🇱",
        ARG: "🇦🇷",
        BRA: "🇧🇷",
        JPN: "🇯🇵",
        CHN: "🇨🇳",
        AUS: "🇦🇺",
        CAN: "🇨🇦",
        UKR: "🇺🇦",
        SVK: "🇸🇰",
        SLO: "🇸🇮",
        HUN: "🇭🇺",
        GRE: "🇬🇷",
        TUR: "🇹🇷"
    };

    return countries[(code || "").trim().toUpperCase()] || "";
}

    };

    return countries[code.toUpperCase()] || "🏳️";
}
