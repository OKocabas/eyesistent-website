"use strict";
// German is in the page itself; the other languages replace it.
const TEXTS = {
  en: {
    title: "Eyesistent Photobooks – photos in, finished book out",
    myCap: "Examples, drawn with AI.",
    phH: "And this is how you become the characters",
    vSort: "Animation: blurry and duplicate pictures fade from a wall of photos, faces are framed, and the best pictures land in an open photo book.",
    howP: "You don't have to search or sort anything first.",
    navFeat: "Features",
    h1: "Photos in. Finished book out.",
    lead: "Give Eyesistent hundreds of photos at once. The app recognises your family, sorts them, picks out the good pictures and designs the whole book on your iPhone.",
    see: "See the books",
    soon: "Coming soon for iPhone and iPad",
    autoCap: "31 photos, 20 pages, under a minute. That is how this recording went; it is shortened here. More photos take longer.",
    howH: "Hundreds of photos in. The app finds the best ones.",
    h1a: "Add everything",
    h1b: "Hundreds of photos in a few taps, also from the Family Vault.",
    h2a: "The app sorts and chooses",
    h2b: "It recognises your family and leaves out blurry and duplicate shots.",
    h3a: "Look at the finished book",
    h3b: "Cover and pages are already filled. You can change everything.",
    plan: "Automatic design is part of Eyesistent Basic and Premium. You can design books by hand and create stories without a subscription.",
    booksH: "The right book for every memory",
    booksP: "Ten books, each with its own covers and pages.",
    b2: "Travel book",
    b4: "Wedding book",
    ba1: "Monthly book",
    ba1p: "One book for one month with your baby.",
    ba2: "Yearly book",
    ba2p: "A whole year with your family.",
    ba3: "12-month bundle",
    ba3p: "Twelve small books for the first year.",
    storyH: "A picture book your family plays in",
    storyP: "Pick a story and swipe left or right: the same page, with different characters each time.",
    wiH: "A wish for every page",
    wi1: "Dad wears a red scarf, and there is a chocolate cake on the table.",
    wi2: "Grandma and the big sister are there too.",
    fiH: "More characters, more family",
    st1: "Our first year",
    st2: "Christmas, ages 1–3",
    st3: "Christmas, ages 3–12",
    da1: "Christmas book",
    da1p: "From the start of Advent to the unwrapping.",
    da2: "Valentine's book",
    da2p: "The story of you two.",
    da3: "Mother's Day book",
    da3p: "Mum and you, with flowers.",
    da4: "Father's Day book",
    da4p: "Dad and you, in a shirt and bow tie.",
    da5: "Birthday book",
    da5p: "With the name on the cover.",
    bdCover: "Mia turns one",
    feH: "What's inside the app",
    f1: "It recognises who is in the photo",
    f1p: "Name a face once. After that Eyesistent finds the person in your photos, in the next book too.",
    f1n: "This happens only on your iPhone. Face data is never uploaded.",
    faAlt: "Example family in a park, the three faces are framed and carry names",
    f2: "Map stamps for every place",
    f2p: "A small map of where the photo was taken. It covers no face.",
    f3: "A cover that exists only once",
    f3p: "Describe it in your own words and AI draws it.",
    f4: "One tap on “Shuffle”, a new page",
    f4p: "The editor shows the next fitting layout at once.",
    f5: "Tell AIsistent what you want",
    f5p: "The chat doesn’t just answer, it changes your book.",
    ai: "The family in the example photos does not exist. The pictures were made with AI; the recordings from the app are real and shortened.",
    endP: "Eyesistent Photobooks is coming to iPhone and iPad, in 32 languages. Be one of the first: write to ozan.kocabas@eyesistent.com and you get an email as soon as we launch.",
    vAuto: "Recording from the app: 31 travel photos are selected and become a book with a cover, a trip map and pages.",
    vMaps: "Recording from the app: trip map with France and Italy, pages with maps of Paris and Rome, then the same trip map as satellite and classic.",
    vStamp: "Recording from the app: a map stamp of Venice is placed on a page, becomes a Polaroid and changes to satellite.",
    vCover: "Recording from the app: the AI draws a watercolour of Positano, the boat turns red on request, then the picture becomes the cover.",
    vShuffle: "Recording from the app: the Shuffle button changes the layout of a page with Venice photos several times.",
    vChat: "Recording from the app: a new title and classic maps are requested in the chat, then the cover and the trip map show both.",
    qrN: "For weddings, birthdays, christenings and every family party.",
    qrAlt: "A set table in a garden with a printed card showing a QR code. Guests are sitting in the background.",
    navBooks: "Books",
    navStory: "Stories",
    navVault: "Family Vault",
    navPrivacy: "Privacy",
    s1: "Cartoon",
    s2: "Animated Film",
    s3: "Pencil Sketch",
    s4: "Block World",
    usH: "Eyesistent is the two of us",
    usP: "We are the owners of Eyesistent. Do you have a question or an idea for a book? Write to us, we would love to hear it.",
    usMail: "Write an email",
    usAlt: "The owners of Eyesistent",
    vaultH: "Everybody took photos. Here they come together.",
    vaultP: "Share a link or put the QR code on every table as a card. All guests upload their photos in the browser, without an app or an account.",
    v1: "Guests can't see each other's photos.",
    v3: "The vault is open for 14 days and can be extended once. Then all photos in it are deleted.",
    privH: "What stays on your iPhone and what doesn't",
    stay: "Stays on your device",
    p1: "Sorting the photos and designing the pages.",
    p2: "Recognising faces. Face data is never uploaded.",
    p3: "Your books and what you enter about your family.",
    leave: "Is only sent if you use it",
    p4: "For illustrated stories and AI covers, the photos you choose for them go to an AI service in the USA. The app asks you first. The service doesn't train with them and deletes them after 30 days at most.",
    p5: "For better captions, a small copy of the photos goes to an AI service. We don't store it.",
    p6: "Photos in the Family Vault are kept in the EU and deleted when the vault ends at the latest.",
    endH: "Coming soon to the App Store",
    imprint: "Legal notice",
    policy: "Privacy policy",
    early: "Get early access",
    earlyN: "Just send us the ready-made email. We write to you as soon as the app is here.",
    mailS: "Early Access",
    mailB: "Hello Eyesistent,\n\nI would like early access. Please email me at this address as soon as the app is available.\n\nBest wishes",
    b2p: "With a trip map, routes and stamps.",
    b4p: "Your day, with your guests’ photos too.",
    c1h: "One photo is enough",
    c1p: "Only one photo per person and style goes to the AI service. The character stays saved with the family member, so the next book in the same style needs no new photo. The service doesn’t train with it and deletes it after 30 days at most.",
    c2p: "Write what should be different, and the app draws the page again.",
    c3p: "Bring brothers and sisters, grandparents or friends into the story.",
    f0: "A map of your trip",
    f0p: "With places, countries and routes, read from your photos.",
    prev: "Back",
    next: "Next",
  },
  pl: {
    title: "Eyesistent Photobooks – wkładasz zdjęcia, wychodzi gotowa książka",
    myCap: "Przykłady narysowane przez AI.",
    phH: "A tak stajecie się postaciami",
    vSort: "Animacja: spośród wielu zdjęć znikają nieostre i podwójne, twarze dostają ramki, a najlepsze zdjęcia trafiają do otwartej książki.",
    howP: "Nie musisz niczego szukać ani wcześniej sortować.",
    navFeat: "Funkcje",
    h1: "Dajesz zdjęcia. Dostajesz książkę.",
    lead: "Daj Eyesistent setki zdjęć naraz. Aplikacja rozpoznaje Twoją rodzinę, sortuje zdjęcia, wybiera te udane i projektuje całą książkę na Twoim iPhonie.",
    see: "Zobacz książki",
    soon: "Wkrótce na iPhone'a i iPada",
    autoCap: "31 zdjęć, 20 stron, niecała minuta. Tak było na tym nagraniu, które tu skróciliśmy. Przy większej liczbie zdjęć trwa to dłużej.",
    howH: "Dodajesz setki zdjęć. Aplikacja znajduje najlepsze.",
    h1a: "Dodaj wszystko",
    h1b: "Setki zdjęć kilkoma dotknięciami, także z Rodzinnego sejfu.",
    h2a: "Aplikacja sortuje i wybiera",
    h2b: "Rozpoznaje Twoją rodzinę i pomija zdjęcia nieostre i podwójne.",
    h3a: "Obejrzyj gotową książkę",
    h3b: "Okładka i strony są już wypełnione. Wszystko możesz zmienić.",
    plan: "Automatyczne projektowanie jest częścią Eyesistent Basic i Premium. Książki możesz projektować ręcznie i tworzyć bajki także bez abonamentu.",
    booksH: "Książka na każde wspomnienie",
    booksP: "Dziesięć książek, każda z własnymi okładkami i stronami.",
    b2: "Książka z podróży",
    b4: "Książka ślubna",
    ba1: "Książka miesiąca",
    ba1p: "Jedna książka na jeden miesiąc z Twoim dzieckiem.",
    ba2: "Książka roku",
    ba2p: "Cały rok z Twoją rodziną.",
    ba3: "Pakiet 12 miesięcy",
    ba3p: "Dwanaście małych książek na pierwszy rok.",
    storyH: "Książka z obrazkami, w której gra Twoja rodzina",
    storyP: "Wybierz historię i przesuwaj w lewo lub w prawo: ta sama strona, za każdym razem z innymi postaciami.",
    wiH: "Życzenie do każdej strony",
    wi1: "Tata ma czerwony szalik, a na stole stoi tort czekoladowy.",
    wi2: "Babcia i starsza siostra też są z nami.",
    fiH: "Więcej postaci, więcej rodziny",
    st1: "Nasz pierwszy rok",
    st2: "Boże Narodzenie, 1–3 lata",
    st3: "Boże Narodzenie, 3–12 lat",
    da1: "Książka świąteczna",
    da1p: "Od początku adwentu do rozpakowywania prezentów.",
    da2: "Książka walentynkowa",
    da2p: "Wasza wspólna historia.",
    da3: "Książka na Dzień Matki",
    da3p: "Mama i Ty, z kwiatami.",
    da4: "Książka na Dzień Ojca",
    da4p: "Tata i Ty, w koszuli z muchą.",
    da5: "Książka urodzinowa",
    da5p: "Z imieniem na okładce.",
    bdCover: "Mia ma roczek",
    feH: "Co potrafi aplikacja",
    f1: "Rozpoznaje, kto jest na zdjęciu",
    f1p: "Raz nadajesz twarzy imię. Potem Eyesistent znajduje tę osobę na Twoich zdjęciach, także w następnej książce.",
    f1n: "Dzieje się to tylko na Twoim iPhonie. Dane twarzy nigdy nie są wysyłane.",
    faAlt: "Przykładowa rodzina w parku, trzy twarze mają ramki i imiona",
    f2: "Pieczątki z mapą dla każdego miejsca",
    f2p: "Mała mapa miejsca, w którym powstało zdjęcie. Nie zasłania twarzy.",
    f3: "Okładka, jakiej nie ma nikt inny",
    f3p: "Opisz ją własnymi słowami, a AI ją narysuje.",
    f4: "Jedno dotknięcie „Wymieszaj” i nowa strona",
    f4p: "Edytor od razu pokazuje kolejny pasujący układ.",
    f5: "Powiedz AIsistentowi, czego chcesz",
    f5p: "Czat nie tylko odpowiada, ale zmienia Twoją książkę.",
    ai: "Rodzina z przykładowych zdjęć nie istnieje. Zdjęcia powstały z pomocą AI, a nagrania z aplikacji są prawdziwe i skrócone.",
    endP: "Eyesistent Photobooks ukaże się na iPhone'a i iPada, w 32 językach. Bądź wśród pierwszych: napisz na ozan.kocabas@eyesistent.com, a dostaniesz e-mail, gdy tylko ruszymy.",
    vAuto: "Nagranie z aplikacji: wybór 31 zdjęć z podróży, z których powstaje książka z okładką, mapą i stronami.",
    vMaps: "Nagranie z aplikacji: mapa podróży z Francją i Włochami, strony z mapami Paryża i Rzymu, potem ta sama mapa w wersji satelitarnej i klasycznej.",
    vStamp: "Nagranie z aplikacji: pieczątka z mapą Wenecji trafia na stronę, zmienia się w polaroid i w widok satelitarny.",
    vCover: "Nagranie z aplikacji: AI rysuje akwarelę Positano, na życzenie łódka staje się czerwona, a obraz trafia na okładkę.",
    vShuffle: "Nagranie z aplikacji: przycisk Wymieszaj kilka razy zmienia układ strony ze zdjęciami z Wenecji.",
    vChat: "Nagranie z aplikacji: na czacie pada prośba o nowy tytuł i klasyczne mapy, potem okładka i mapa podróży pokazują jedno i drugie.",
    qrN: "Na wesela, urodziny, chrzciny i każde rodzinne święto.",
    qrAlt: "Nakryty stół w ogrodzie, a na nim wydrukowana karta z kodem QR. W tle siedzą goście.",
    navBooks: "Książki",
    navStory: "Bajki",
    navVault: "Rodzinny sejf",
    navPrivacy: "Prywatność",
    s1: "Kreskówka",
    s2: "Film animowany",
    s3: "Szkic ołówkiem",
    s4: "Świat z klocków",
    usH: "Eyesistent to my dwoje",
    usP: "Jesteśmy właścicielami Eyesistent. Masz pytanie albo pomysł na książkę? Napisz do nas, chętnie odpowiemy.",
    usMail: "Napisz e-mail",
    usAlt: "Właściciele Eyesistent",
    vaultH: "Wszyscy robili zdjęcia. Tu są razem.",
    vaultP: "Udostępnij link albo postaw kod QR jako kartę na każdym stole. Wszyscy goście dodają zdjęcia w przeglądarce, bez aplikacji i bez konta.",
    v1: "Goście nie widzą zdjęć innych osób.",
    v3: "Sejf jest otwarty 14 dni i można go raz przedłużyć. Potem wszystkie zdjęcia w nim są usuwane.",
    privH: "Co zostaje na iPhonie, a co nie",
    stay: "Zostaje na Twoim urządzeniu",
    p1: "Porządkowanie zdjęć i projektowanie stron.",
    p2: "Rozpoznawanie twarzy. Dane twarzy nigdy nie są wysyłane.",
    p3: "Twoje książki i informacje o rodzinie.",
    leave: "Jest wysyłane tylko, gdy z tego korzystasz",
    p4: "Do rysowanych bajek i okładek AI wybrane przez Ciebie zdjęcia trafiają do usługi AI w USA. Aplikacja najpierw pyta o zgodę. Usługa nie trenuje na nich i usuwa je najpóźniej po 30 dniach.",
    p5: "Do lepszych podpisów mała kopia zdjęć trafia do usługi AI. My jej nie przechowujemy.",
    p6: "Zdjęcia w Rodzinnym sejfie są przechowywane w UE i usuwane najpóźniej, gdy sejf się kończy.",
    endH: "Wkrótce w App Store",
    imprint: "Informacje prawne",
    policy: "Polityka prywatności",
    early: "Zapisz się na wczesny dostęp",
    earlyN: "Wyślij nam gotowy e-mail. Napiszemy do Ciebie, gdy tylko aplikacja się pojawi.",
    mailS: "Early Access",
    mailB: "Dzień dobry,\n\nproszę o wczesny dostęp. Napiszcie na ten adres e-mail, gdy aplikacja będzie dostępna.\n\nPozdrawiam",
    b2p: "Z mapą podróży, trasami i pieczątkami.",
    b4p: "Wasz dzień, także ze zdjęciami gości.",
    c1h: "Wystarczy jedno zdjęcie",
    c1p: "Do usługi AI trafia tylko jedno zdjęcie na osobę i styl. Postać zostaje zapisana przy członku rodziny, więc następna książka w tym samym stylu nie wymaga nowego zdjęcia. Usługa nie trenuje na nim i usuwa je najpóźniej po 30 dniach.",
    c2p: "Napisz, co ma być inaczej, a aplikacja narysuje stronę na nowo.",
    c3p: "Dodaj do historii rodzeństwo, dziadków lub przyjaciół.",
    f0: "Mapa Twojej podróży",
    f0p: "Z miejscami, krajami i trasami, odczytanymi z Twoich zdjęć.",
    prev: "Wstecz",
    next: "Dalej",
  },
};
const parts = [...document.querySelectorAll("[data-t]")];
TEXTS.de = Object.fromEntries(parts.map(e => [e.dataset.t, e.textContent])); TEXTS.de.title = document.title;
Object.assign(TEXTS.de, {"mailS": "Early Access", "mailB": "Hallo Eyesistent,\n\nich möchte Early Access. Bitte schreibt mir an diese E-Mail-Adresse, sobald die App verfügbar ist.\n\nViele Grüße", "prev": "Zurück", "next": "Weiter"});
const alts = [...document.querySelectorAll("[data-alt]")]; for (const e of alts) TEXTS.de[e.dataset.alt] = e.alt;
const picker = document.getElementById("lang");
function show(lang) {
  document.documentElement.lang = lang; document.title = TEXTS[lang].title; picker.value = lang;
  for (const e of parts) e.textContent = TEXTS[lang][e.dataset.t] ?? TEXTS.de[e.dataset.t];
  for (const e of alts) e.alt = TEXTS[lang][e.dataset.alt];
  const mail = "mailto:ozan.kocabas@eyesistent.com?subject=" + encodeURIComponent(TEXTS[lang].mailS) + "&body=" + encodeURIComponent(TEXTS[lang].mailB.replaceAll("\n", "\r\n"));
  for (const e of document.querySelectorAll(".early")) e.href = mail;
  for (const e of document.querySelectorAll(".arrow")) e.ariaLabel = TEXTS[lang][e.dataset.by < 0 ? "prev" : "next"];
}
// Nothing is stored: the chosen language only stands in the address.
const asked = new URLSearchParams(location.search).get("lang");
show(TEXTS[asked] ? asked : (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => TEXTS[l]) || "en");
picker.onchange = () => { show(picker.value); history.replaceState(null, "", "?lang=" + picker.value + location.hash); };

// Rows to swipe: the arrows move one step.
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth";
for (const arrow of document.querySelectorAll(".arrow")) arrow.onclick = () => {
  const row = arrow.closest(".stage, .wrap").querySelector(".looks") || arrow.closest(".head").nextElementSibling;
  const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
  row.scrollBy({ left: arrow.dataset.by * step, behavior: calm });
};

// The story: pick a tale and a page, swipe through the four drawing styles.
const LOOKS = ["cartoon", "film", "blocks", "sketch"], MINE = ["painted", "film", "blocks", "pencil"];
const TALES = { year: ["p24", "p07", "p13", "p16"], toddler: ["c09", "c08", "c05", "c12"], kid: ["k21", "k19", "k08", "k15"] };
const looks = document.getElementById("looks"), slides = [...looks.children], pages = document.getElementById("pages"), mine = document.getElementById("mine");
let tale = "year", page = "p24", look = 0;
const art = (p, l, small) => `assets/tales/${tale}-${p}-${LOOKS[l]}${small ? "-s" : ""}.jpg`;
function draw() {
  slides.forEach((s, i) => { s.classList.toggle("on", i === look); const img = s.firstElementChild; if (img.getAttribute("src") !== art(page, i)) img.src = art(page, i); });
  pages.replaceChildren(...TALES[tale].map((p, i) => {
    const b = document.createElement("button"), img = new Image(180, 180);
    b.type = "button"; b.ariaLabel = String(i + 1); b.ariaPressed = String(p === page); img.src = art(p, look, true); img.alt = ""; b.append(img);
    b.onclick = () => { page = p; draw(); pages.children[i].focus({ preventScroll: true }); };
    return b;
  }));
  mine.src = `assets/mine-${MINE[look]}.jpg`;
}
looks.addEventListener("scroll", () => {
  const middle = looks.scrollLeft + looks.clientWidth / 2;
  const near = slides.map(s => Math.abs(s.offsetLeft + s.offsetWidth / 2 - middle)), i = near.indexOf(Math.min(...near));
  if (i !== look) { look = i; draw(); }
}, { passive: true });
slides.forEach((s, i) => { s.onclick = () => { if (i !== look) looks.scrollTo({ left: s.offsetLeft + s.offsetWidth / 2 - looks.clientWidth / 2, behavior: calm }); }; });
for (const b of document.querySelectorAll("#tales button")) b.onclick = () => {
  tale = b.dataset.tale; page = TALES[tale][0];
  for (const o of document.querySelectorAll("#tales button")) o.ariaPressed = String(o === b);
  draw();
};
draw();

const faces = document.getElementById("faces"); faces.classList.add("wait");
new IntersectionObserver(([e]) => faces.classList.toggle("wait", !e.isIntersecting), { threshold: .5 }).observe(faces);
