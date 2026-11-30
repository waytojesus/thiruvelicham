
// All 25 Malayalam Advent prayers

const prayers = [
    "ഉണ്ണീശോയെ, എന്റെ ഹൃദയം ഞാൻ അങ്ങേയ്ക്കായി നൽകുന്നു.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ മേൽ അലിവായിരിക്കണമേ.",
    "ഉണ്ണീശോയെ, എന്റെ ഹൃദയം പരിശുദ്ധമാക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ ഹൃദയത്തെ നിന്റെ സ്നേഹം കൊണ്ട് നിറയ്ക്കണമേ.",
    "ഉണ്ണീശോയെ, നിന്റെ സ്വന്തമായി എന്നെ കാത്തുകൊള്ളണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ ഹൃദയത്തെ നിന്റെ സമാധാനം കൊണ്ട് നിറയ്ക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, എന്നെ മുഴുവൻ നിന്റേതാക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, നിന്റെ പ്രസാദവരം കൊണ്ട് എന്നെ നിറയ്ക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, നിന്റെ നിഷ്കളങ്കത എനിക്ക് നൽകണമേ.",
    "ഉണ്ണീശോയെ, നിന്നെ ഞാൻ സ്തുതിക്കുന്നു, ആരാധിക്കുന്നു, നന്ദി പറയുന്നു.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ സംരക്ഷകനായിരിക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, എനിക്ക് നീ മാത്രം മതി.",
    "ഉണ്ണീശോയെ, എന്റെ മേൽ കരുണയായിരിക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, മറ്റുള്ളവരെ സ്നേഹിക്കാൻ എന്നെ പഠിപ്പിക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, നിന്നെ ഞാൻ സ്നേഹിക്കുന്നു.",
    "എന്റെ ഉണ്ണീശോയെ, വിശുദ്ധ ജീവിതം നയിക്കാൻ എന്നെ അനുഗ്രഹിക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, നിന്റെ ലാളിത്യം എനിക്ക് നൽകണമേ.",
    "ഉണ്ണീശോയെ, എല്ലാവരോടും ക്ഷമിക്കാൻ എന്നെ പഠിപ്പിക്കണമേ.",
    "ഉണ്ണീശോയെ, നിന്റെ മാധുര്യം എനിക്ക് തരണമേ.",
    "ഉണ്ണീശോയെ, എന്നെ നന്മയിൽ വളർത്തണമേ.",
    "ഉണ്ണീശോയെ, എന്റെ ഹൃദയം മഞ്ഞുപോലെ വെണ്മയുള്ളതാക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ ഹൃദയത്തെ അങ്ങേയ്ക്ക് യോഗ്യമായ ആലയമാക്കണമേ.",
    "എന്റെ ഉണ്ണീശോയെ, നിന്നെയല്ലാതെ മറ്റൊന്നും ഞാൻ ആഗ്രഹിക്കാതിരിക്കട്ടെ.",
    "എന്റെ ഉണ്ണീശോയെ, എന്റെ സമസ്തവുമേ!",
    "ഉണ്ണീശോയെ, എന്റെ ഹൃദയത്തിൽ വന്നു പിറക്കണമേ."
];

// Daily gifts

const gifts = [
    "പുൽക്കൂട്",
    "മെഴുകുതിരി",
    "ക്രിസ്മസ് റീത്ത്",
    "ക്രിസ്തുമസ് ട്രീ",
    "അലങ്കാര വിളക്കുകൾ",
    "സ്വർണ്ണനിറത്തിലുള്ള അലങ്കാരപ്പന്തുകൾ",
    "സ്വർണ്ണമണികൾ",
    "തൂക്കുനക്ഷത്രങ്ങൾ",
    "ബലൂണുകൾ",
    "ചുവന്ന റിബണുകൾ",
    "വെള്ളിനിറത്തിലുള്ള അലങ്കാരപ്പന്തുകൾ",
    "സമ്മാനപ്പൊതികൾ",
    "വെള്ളിനിറത്തിലുള്ള റിബണുകൾ",
    "ചുവന്ന അലങ്കാരപ്പന്തുകൾ",
    "മൃദുവായ പുതപ്പ്",
    "കുന്തിരിക്കം, മീറ, സുഗന്ധലേപനങ്ങൾ",
    "സ്വർണ്ണമാല",
    "കുഞ്ഞിക്കാലുറകൾ",
    "കുഞ്ഞിക്കയ്യുറകൾ",
    "ഉണ്ണിയുടുപ്പ്",
    "സ്വർണ്ണനിറത്തിലുള്ള പൂക്കൾ",
    "തലയണ",
    "പുതപ്പ്",
    "സ്വർണ്ണകിരീടം",
    "ഉണ്ണീശോ"
];

// Temporary testing mode
// Change to false before publishing

const TEST_MODE = false;

function getCurrentDate() {
    if (TEST_MODE) {
        return new Date(2026, 11, 25, 10, 0);
    }

    return new Date();
}

// Check whether a day is unlocked

function isUnlocked(day) {
    const now = getCurrentDate();

    if (day === 25) {
        const profile = getActiveProfile();
        const unlockDate = new Date(2026, 11, 24, 12, 0);

        const allDaysCompleted = profile &&
            Array.from({ length: 24 }, (_, i) => i + 1)
                .every(d => profile.completedDays.includes(d));

        return now >= unlockDate && Boolean(allDaysCompleted);
    }

    const unlockDate = new Date(2026, 11, day, 0, 0);

    return now >= unlockDate;
}

// Create the Advent calendar

function createCalendar() {
    lastUnlockState = getUnlockState();
    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    let latestDay = 0;

    for (let day = 1; day <= 25; day++) {
        const button = document.createElement("button");

        button.className = "day";
        button.textContent = day;

        if (isUnlocked(day)) {
            latestDay = day;

            button.addEventListener("click", () => {
                openPrayer(day);
            });

        } else {
            button.classList.add("locked");
            button.textContent = day + " 🔒";
            button.disabled = true;
            button.style.fontSize = "16px";
        }

const activeProfile = getActiveProfile();

if (
    activeProfile &&
    activeProfile.completedDays.includes(day)
) {
    button.textContent = "★";
    button.classList.add("completed");

    button.setAttribute(
        "aria-label",
        "ഡിസംബർ " + day + " പൂർത്തിയായി"
    );
}

// Malayalam weekday names

const weekdays = [
    "ഞായർ",
    "തിങ്കൾ",
    "ചൊവ്വ",
    "ബുധൻ",
    "വ്യാഴം",
    "വെള്ളി",
    "ശനി"
];

const calendarDate = new Date(2026, 11, day);

const weekdayLabel = document.createElement("span");

weekdayLabel.className = "weekday-label";

weekdayLabel.textContent =
    weekdays[calendarDate.getDay()];

const dateLabel = document.createElement("span");

dateLabel.className = "date-label";
dateLabel.textContent = button.textContent;

button.textContent = "";

button.appendChild(dateLabel);
button.appendChild(weekdayLabel);



        calendar.appendChild(button);
    }

    const dailyPrayer = document.getElementById("daily-prayer");
    const dailyAudioButton = document.getElementById("daily-audio-button");

    if (latestDay > 0) {
    dailyPrayer.textContent = prayers[latestDay - 1];

    dailyAudioButton.hidden = false;

    dailyAudioButton.onclick = () => {
        playPrayerAudio(latestDay);
    };

    } else {
    dailyPrayer.textContent =
        "ഡിസംബർ ഒന്നിന് നമ്മുടെ സ്നേഹയാത്ര ആരംഭിക്കാം.";

    dailyAudioButton.hidden = true;
    dailyAudioButton.onclick = null;
    }
}

// Temporary prayer preview
// We will replace this with our beautiful prayer page

// Animated snowfall

function createSnowfall() {
    if (document.querySelector(".snowflake")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 55; i++) {
        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";

        snowflake.style.fontSize =
            Math.random() * 15 + 10 + "px";

        snowflake.style.opacity =
            Math.random() * 0.6 + 0.3;

        snowflake.style.animationDuration =
            Math.random() * 8 + 6 + "s";

        snowflake.style.animationDelay =
            -Math.random() * 14 + "s";

        document.body.appendChild(snowflake);
    }
}

// Start the application

createSnowfall();

// Refresh calendar unlocking every 30 seconds

// Only rebuild when the unlocked day changes.
let lastUnlockState = "";
setInterval(() => {
    if (!homePage.hidden && getUnlockState() !== lastUnlockState) createCalendar();
}, 30000);

function getUnlockState() {
    return Array.from({length: 25}, (_, i) => isUnlocked(i + 1)).join(",");
}

// Family profile system

let profiles = JSON.parse(
    localStorage.getItem("thiruvelicham_profiles") || "[]"
);

let activeProfileId = localStorage.getItem(
    "thiruvelicham_active_profile"
);

const profileSetup = document.getElementById("profile-setup");
const homePage = document.getElementById("home-page");
const profileForm = document.getElementById("profile-form");
const profileName = document.getElementById("profile-name");
const profileSelect = document.getElementById("profile-select");

function saveProfiles() {
    localStorage.setItem(
        "thiruvelicham_profiles",
        JSON.stringify(profiles)
    );

    localStorage.setItem(
        "thiruvelicham_active_profile",
        activeProfileId
    );
}

function getActiveProfile() {
    return profiles.find(
        profile => profile.id === activeProfileId
    );
}

function showHomePage() {
    stopPrayerAudio();
    profileSetup.hidden = true;
    homePage.hidden = false;

    profileSelect.innerHTML = "";

    profiles.forEach(profile => {
        const option = document.createElement("option");

        option.value = profile.id;
        option.textContent = profile.name;

        profileSelect.appendChild(option);
    });

    profileSelect.value = activeProfileId;

    createCalendar();
    updateNativity();
    updateChristmasCelebration();
}

function showProfileSetup() {
    stopPrayerAudio();
    homePage.hidden = true;
    profileSetup.hidden = false;
    profileName.value = "";

    document.getElementById("cancel-profile").hidden =
        profiles.length === 0;

    profileName.focus();
}

function addProfile(name) {
    name = name.trim();

    if (!name) return;

// Prevent duplicate names

    const existingProfile = profiles.find(
        profile =>
            profile.name.trim().toLowerCase() ===
            name.toLowerCase()
    );

    if (existingProfile) {
        alert("ഈ പേര് ഇതിനകം ചേർത്തിട്ടുണ്ട്.");
        profileName.focus();
        return;
    }


    const newProfile = {
        id: Date.now().toString() +
            Math.random().toString(36).slice(2),
        name: name,
        completedDays: [],
        roseProgress: {}
    };

    profiles.push(newProfile);
    activeProfileId = newProfile.id;

    saveProfiles();
    showHomePage();
}

profileForm.addEventListener("submit", event => {
    event.preventDefault();
    addProfile(profileName.value);
});

profileSelect.addEventListener("change", () => {
    activeProfileId = profileSelect.value;

    saveProfiles();
    showHomePage();
});

document.getElementById("add-profile")
    .addEventListener("click", showProfileSetup);

// Remember the last-used profile

if (profiles.length === 0) {
    showProfileSetup();
} else {
    if (!getActiveProfile()) {
        activeProfileId = profiles[0].id;
    }

    saveProfiles();
    showHomePage();
}

// Interactive prayer and rose system

const prayerPage = document.getElementById("prayer-page");
const giftPage = document.getElementById("gift-page");

let selectedPrayerDay = null;
let completionTimer = null;

function openPrayer(day) {

    if (!isUnlocked(day)) return;

    const profile = getActiveProfile();

    if (!profile) return;

    selectedPrayerDay = day;

    homePage.hidden = true;
    profileSetup.hidden = true;
    giftPage.hidden = true;
    prayerPage.hidden = false;

    document.getElementById("prayer-date").textContent =
        "ഡിസംബർ " + day;

    document.getElementById("prayer-text").textContent =
        prayers[day - 1];

    createRoses();

    window.scrollTo(0, 0);
}

// Keep the original first-round progress and store extra rounds separately.
function getRoseOffering() {
    const profile = getActiveProfile();
    const day = selectedPrayerDay;
    profile.roseProgress[day] ||= [];
    profile.extraRoseRounds ||= {};
    const first = profile.roseProgress[day];
    if (profile.completedDays.includes(day)) {
        for (let i = 0; i < 10; i++) {
            if (!first.includes(i)) first.push(i);
        }
    }
    const rounds = profile.extraRoseRounds[day] ||= [];
    return { first, rounds, current: rounds.length ? rounds[rounds.length - 1] : first };
}

function updateRoseCount() {
    const { first, rounds, current } = getRoseOffering();
    const total = first.length + rounds.reduce((sum, round) => sum + round.length, 0);
    document.getElementById("rose-count").textContent = "🌹 " + total;
    document.getElementById("more-roses").hidden =
        selectedPrayerDay === 25 || current.length !== 10;
}

function createRoses() {

    const profile = getActiveProfile();
    const day = selectedPrayerDay;
    const { current } = getRoseOffering();
    const roseContainer = document.getElementById("roses");

    roseContainer.innerHTML = "";

    // Start from the bottom and move clockwise
    const roseOrder = [5, 6, 7, 8, 9, 0, 1, 2, 3, 4];

    const nextRose = roseOrder.find(
        i => !current.includes(i)
    );

    for (let i = 0; i < 10; i++) {

        const rose = document.createElement("button");

        rose.className = "rose";
        rose.type = "button";
        rose.textContent = "🌹";

        rose.setAttribute(
            "aria-label", "റോസാപ്പൂവ് " + (i + 1)
        );

        const angle = (i * 36 - 90) * Math.PI / 180;

        rose.style.left =
            (50 + 44 * Math.cos(angle)) + "%";

        rose.style.top =
            (50 + 44 * Math.sin(angle)) + "%";

        if (current.includes(i)) {

            rose.classList.add("offered");
            rose.disabled = true;

        } else if (i === nextRose) {

            rose.classList.add("next-rose");

        } else {

            rose.disabled = true;

        }

        rose.addEventListener("click", () => {

            if (current.includes(i) || i !== nextRose) return;

            current.push(i);

            saveProfiles();

            createRoses();

            if (
                current.length === 10 &&
                !profile.completedDays.includes(day)
            ) {

                document.getElementById("more-roses").hidden = true;

                completePrayer();
            }
        });

        roseContainer.appendChild(rose);
    }

    updateRoseCount();
}

document.getElementById("more-roses").addEventListener("click", () => {
    const profile = getActiveProfile();
    if (!profile || !profile.completedDays.includes(selectedPrayerDay)) return;
    const { rounds, current } = getRoseOffering();
    if (current.length !== 10) return;
    rounds.push([]);
    saveProfiles();
    createRoses();
});

function completePrayer() {

    const profile = getActiveProfile();
    const day = selectedPrayerDay;

    if (profile.completedDays.includes(day)) return;

    profile.completedDays.push(day);

    saveProfiles();

    createCalendar();

    completionTimer = setTimeout(() => {
        stopPrayerAudio();

        if (day === 25) {

            stopPrayerAudio();

            returnToCalendar();

            return;
        }

        prayerPage.hidden = true;
        giftPage.hidden = false;

        const giftImage = document.getElementById("gift-image");

        giftImage.src = "images/nativity/gifts/day-" +
            String(day).padStart(2, "0") +
            ".webp";

        giftImage.alt = gifts[day - 1];

        document.getElementById("gift-name").textContent =
            gifts[day - 1];

        window.scrollTo(0, 0);

    }, 250);
}

function returnToCalendar() {

    clearTimeout(completionTimer);

    prayerPage.hidden = true;
    giftPage.hidden = true;

    showHomePage();

    window.scrollTo(0, 0);
}

document.getElementById("back-home")
    .addEventListener("click", returnToCalendar);

document.getElementById("gift-continue")
    .addEventListener("click", returnToCalendar);

document.getElementById("cancel-profile")
    .addEventListener("click", () => {

        if (getActiveProfile()) {
            showHomePage();
            window.scrollTo(0, 0);
        }

    });
// Update the Nativity for the selected profile

function updateNativity() {

    const profile = getActiveProfile();

    for (let day = 1; day <= 25; day++) {

        const giftId =
            "gift-day-" + String(day).padStart(2, "0");

        const giftLayer =
            document.getElementById(giftId);

        if (!giftLayer) continue;

        giftLayer.hidden = !(
            profile &&
            profile.completedDays.includes(day)
        );
    }
}
// Final Christmas celebration

function getTotalRoses(profile) {

    let total = 0;

    for (let day = 1; day <= 25; day++) {

        const firstRound =
            profile.roseProgress?.[day] || [];

        total += profile.completedDays.includes(day)
            ? 10
            : firstRound.length;

        const extraRounds =
            profile.extraRoseRounds?.[day] || [];

        extraRounds.forEach(round => {
            total += round.length;
        });
    }

    return total;
}

function updateChristmasCelebration(
    showCalendar = false
) {

    const profile = getActiveProfile();

    const celebrate = Boolean(
        profile &&
        profile.completedDays.includes(25) &&
        !showCalendar
    );

    document.getElementById(
        "christmas-celebration"
    ).hidden = !celebrate;

    document.getElementById(
        "nativity-header"
    ).hidden = celebrate;

    document.getElementById(
        "calendar"
    ).hidden = celebrate;

    document.getElementById(
        "daily-prayer"
    ).hidden = celebrate;

    if (celebrate) {

        document.getElementById(
            "christmas-name"
        ).textContent =
            "പ്രിയ " +
            profile.name.charAt(0).toUpperCase() +
            profile.name.slice(1) + ",";

        document.getElementById(
            "christmas-rose-total"
        ).textContent =
            String(getTotalRoses(profile));

    }
}

document.getElementById("christmas-back")
    .addEventListener("click", () => {
        updateChristmasCelebration(true);
        window.scrollTo(0, 0);
    });
// Play daily prayer audio

function playPrayerAudio(day) {
    if (window.currentPrayerAudio) {
        window.currentPrayerAudio.pause();
        window.currentPrayerAudio.currentTime = 0;
    }

    const fileName =
        "audio/prayer-" +
        String(day).padStart(2, "0") +
        ".mp3";

    window.currentPrayerAudio = new Audio(fileName);

    window.currentPrayerAudio.play().catch(error => {
        console.error("Prayer audio error:", error);
    });
}
// Play audio on the Infant Jesus prayer page

document.getElementById("prayer-audio-button")
    .addEventListener("click", () => {
        if (selectedPrayerDay) {
            playPrayerAudio(selectedPrayerDay);
        }
    });
    // Stop prayer audio when navigating

function stopPrayerAudio() {
    if (window.currentPrayerAudio) {
        window.currentPrayerAudio.pause();
        window.currentPrayerAudio.currentTime = 0;
    }
}

document.getElementById("back-home")
    .addEventListener("click", stopPrayerAudio);

document.getElementById("calendar")
    .addEventListener("click", stopPrayerAudio, true);

document.getElementById("gift-continue")
    .addEventListener("click", stopPrayerAudio);
// Christmas background music

function updateChristmasMusic() {

    const music = document.getElementById("christmas-music");
    const button = document.getElementById("christmas-music-button");
    const celebration = document.getElementById("christmas-celebration");

    if (!music || !button || !celebration) return;

    music.volume = 0.4;

    if (!celebration.hidden &&
        !document.getElementById("home-page").hidden) {

        music.play().catch(() => {
            button.textContent = "🔇";
        });

    } else {

        music.pause();
        music.currentTime = 0;
    }
}

document.getElementById("christmas-music-button")
    .addEventListener("click", () => {

        const music = document.getElementById("christmas-music");

        if (music.paused) {
            music.play().catch(console.error);
        } else {
            music.pause();
        }
    });

document.getElementById("christmas-music")
    .addEventListener("play", () => {

        document.getElementById("christmas-music-button")
            .textContent = "🔊";
    });

document.getElementById("christmas-music")
    .addEventListener("pause", () => {

        document.getElementById("christmas-music-button")
            .textContent = "🔇";
    });

// Detect when the Christmas page opens or closes

const christmasMusicObserver = new MutationObserver(
    updateChristmasMusic
);

christmasMusicObserver.observe(
    document.getElementById("christmas-celebration"),
    { attributes: true, attributeFilter: ["hidden"] }
);

christmasMusicObserver.observe(
    document.getElementById("home-page"),
    { attributes: true, attributeFilter: ["hidden"] }
);

updateChristmasMusic();

/* App installation */
let deferredInstallPrompt = null;

const installAppButton =
    document.getElementById("install-app-button");

function updateInstallButton() {
    const isInstalled =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;

    installAppButton.hidden = isInstalled;
}

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updateInstallButton();
});

installAppButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
        await deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        updateInstallButton();
        return;
    }

    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" &&
         navigator.maxTouchPoints > 1);

    if (isIOS) {
        alert(
            "Safari-യിൽ ആപ്പ് തുറക്കുക.\n" +
            "Share → Add to Home Screen → Add\n\n" +
            "Open in Safari and select Add to Home Screen."
        );
    } else {
        alert(
            "Chrome-ൽ ആപ്പ് തുറക്കുക.\n" +
            "⋮ → Install App / Add to Home Screen\n\n" +
            "Open in Chrome and select Install App or Add to Home Screen."
        );
    }
});

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installAppButton.hidden = true;
});

updateInstallButton();
/* Register offline service worker */
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(registration => {
                console.log("Service worker registered successfully");
            })
            .catch(error => {
                console.error("Service worker registration failed:", error);
            });
    });
}