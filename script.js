const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const today = new Date();
const currentDay = today.getDate();
const currentMonth = today.getMonth();

const dateElement = document.getElementById("date");

dateElement.textContent = today.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric"
});

// Meglepetések
const surprises = [
    "Anya, köszönöm, hogy vagy nekem. Lehet, hogy nem mondom minden nap, de nagyon szerencsés vagyok, hogy te vagy az anyukám. Szeretlek!❤️",
    "Legyen szép napod! Alig várom, hogy hazaérj❤️",
    "Te vagy a legjobb anyuka a világon! Ezt ne felejtsd el! ❤️",
    "Köszönöm a rengeteg áldozatot, amit értem hoztál, még akkor is, amikor én észre sem vettem. Soha nem fogom elfelejteni.❤️",
    "Köszönöm, hogy mindig támogatsz a jövőmben, és miattad bízhatok magamban.❤️",
    "Ma azt kívánom neked, hogy legalább annyi boldogságot kapj az élettől, amennyit te adtál nekem.❤️",
    "Köszönöm, hogy te vagy az anyukám!❤️",
    "Bármekkora is leszek, mindig a te gyermeked maradok. És mindig szükségem lesz az ölelésedre.❤️",
    "Köszönöm, hogy ennyire figyelmes vagy a mindennapokban! Szeretlek❤️",
    "Te vagy az én biztos pontom az életben. ❤️",
    "Köszönöm, hogy mindig hiszel bennem! Nagyon szeretlek anyu❤️",
    "Sajnálom, ha néha nem mutatom ki eléggé, mennyire fontos vagy nekem. Többet jelentesz, mint azt szavakkal el tudnám mondani.❤️",
    "Soha ne felejtsd el, mennyire szeretlek!❤️",
    "Te és Dani vagytok a legfontosabb emberek az életemben!❤️",
    "Nagyon szerencsés vagyok, hogy te vagy az anyukám!❤️",
    "Egyetlen ölelésed néha többet ér ezer szónál. Köszönöm, hogy mindig tudod, mikor van rá szükségem.❤️",
    "Imádom amikor hallgatod ahogy zongorázok!❤️",
    "Legyen szép napod anyu! Ne felejtsd el mennyire szeretlek❤️",
    "Remélem, egyszer vissza tudok adni neked valamennyit abból a sok jóból, amit egész életemben kaptam tőled❤️.",
    "Köszönöm, hogy vagy nekem! Szeretlek❤️",
    "Nemsokára karácsony! Készen állsz a kacsasütésre?❤️",
    "Nagyon szeretem amikor együtt főzünk vagy sütünk bármit!❤️",
    "Mindennél fontosabb vagy nekem, és mindennél jobban szeretlek❤️",
    "Anya, elérkeztünk az utolsó ablakhoz. Köszönöm, hogy te vagy az anyukám, hogy felneveltél, szerettél, támogattál. Te vagy az egyik legnagyobb ajándék az életemben. Boldog karácsonyt! Nagyon-nagyon szeretlek! ❤️"
];

// Megnyitott ablakok betöltése
let openedDays = JSON.parse(
    localStorage.getItem("openedDays") || "[]"
);

// Naptár létrehozása
for (let i = 1; i <= 24; i++) {

    const day = document.createElement("button");
    day.classList.add("day");
    day.textContent = i;

    const isOpened = openedDays.includes(i);

    // Csak decemberben lehessen nyitni
    const canOpen = currentMonth === 11 && i <= currentDay;

    if (isOpened) {
        day.classList.add("opened");
    }

    if (!canOpen && !isOpened) {
        day.classList.add("locked");
        day.textContent = "🔒";
    }

    day.addEventListener("click", () => {

        if (!canOpen && !isOpened) {
            return;
        }

        // Ha már ki van nyitva, újra megtekinthető
        if (!isOpened) {
            openedDays.push(i);

            localStorage.setItem(
                "openedDays",
                JSON.stringify(openedDays)
            );

            day.classList.add("opened");
        }

        modalTitle.textContent = `December ${i}. 🎄`;
        modalText.textContent = surprises[i - 1];

        modal.classList.add("active");

    });

    calendar.appendChild(day);
}

// Modal bezárása
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("active");
});

// Háttérre kattintva bezárás
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});