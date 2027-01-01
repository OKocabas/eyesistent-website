"use strict";
// German is in the page itself; the other languages replace it.
const TEXTS = {
  en: {
    v2: "In the app you swipe through all the photos and see who took them, when and where.",
    vVault: "Recording from the app: the photos of all guests in the Family Vault, then each photo full screen to swipe, with name, date and place.",
    title: "Eyesistent Photobooks – photos in, finished book out",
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
    storyH: "A picture book your family plays in",
    storyP: "Write a wish or add people, and the page changes. Plus four drawing styles to swipe through.",
    st1: "Illustrated story books",
    da1: "Christmas book",
    da1p: "From the start of Advent to the unwrapping.",
    da2: "Valentine's book",
    da2p: "The story of you two.",
    da3: "Mother's Day book",
    da3p: "Mum and you, with flowers.",
    da4: "Father's Day book",
    da4p: "Dad and you, in a shirt and bow tie.",
    da5: "Birthday book",
    da5p: "With name and age on the cover.",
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
    endP: "Eyesistent Photobooks is coming to iPhone and iPad, in 32 languages. Be one of the first: sign up and you get an email as soon as we launch.",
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
    p5: "AI captions are optional and switched off at first. Only if you switch them on and agree to use the server does a small copy of your photos go to an AI service. We don't store it.",
    p6: "Photos in the Family Vault are kept in the EU and deleted when the vault ends at the latest.",
    endH: "Coming soon to the App Store",
    imprint: "Legal notice",
    policy: "Privacy policy",
    early: "Get early access",
    b2p: "With a trip map, routes and stamps.",
    b4p: "Your day, with your guests’ photos too.",
    c1p: "Only one photo per person and style goes to the AI service. The next book uses the same character again. The service doesn’t train with the photo and deletes it after 30 days at most.",
    f0: "A map of your trip",
    f0p: "With places, countries and routes, read from your photos.",
    prev: "Back",
    next: "Next",
    li1: "Swipe on the page and add grandma, siblings or friends. You can change the words and the font too.",
    vStory: "Example from the app: after the wish “red scarf for dad, chocolate cake” the page changes. Then Grandma and Lena are added under the characters and join the family at the table.",
    stCap: "The pictures come from the app’s own templates; the changed pages in the clip are examples. In your book, it draws your family in their place.",
    earlyN: "Enter your email address. We write to you as soon as the app is here.",
    usMail: "Write a message",
    fMail: "Your email address",
    fName: "Your name (optional)",
    fText: "Your message",
    fClose: "Close",
    fSending: "Sending …",
    fEarlyH: "Get early access",
    fEarlyP: "We send you an email as soon as the app is available.",
    fEarlySend: "Sign me up",
    fEarlyNote: "We use your address only for this. You can sign off at any time.",
    fEarlyDoneH: "You're on the list",
    fEarlyDoneP: "We write to you as soon as the app is here. Thank you!",
    fMsgH: "Write to us",
    fMsgP: "A question or an idea? We answer by email.",
    fMsgSend: "Send message",
    fMsgNote: "We use your details only to answer you.",
    fMsgDoneH: "Your message has been sent",
    fMsgDoneP: "Thank you! We will answer you by email.",
    fBadMail: "Please check your email address.",
    fNoText: "Please write a message.",
    fMany: "Too many attempts right now. Please try again in an hour.",
    fFail: "That didn't work. Please try again or write to ozan.kocabas@eyesistent.com.",
  },
  pl: {
    v2: "W aplikacji przeglądasz wszystkie zdjęcia i widzisz, kto je zrobił, kiedy i gdzie.",
    vVault: "Nagranie z aplikacji: zdjęcia wszystkich gości w rodzinnym sejfie, potem każde zdjęcie na pełnym ekranie, z imieniem, datą i miejscem.",
    title: "Eyesistent Photobooks – wkładasz zdjęcia, wychodzi gotowa książka",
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
    storyH: "Książka z obrazkami, w której gra Twoja rodzina",
    storyP: "Napisz życzenie lub dodaj osoby, a strona się zmieni. Do tego cztery style rysunku do przesuwania.",
    st1: "Ilustrowane książki z bajkami",
    da1: "Książka świąteczna",
    da1p: "Od początku adwentu do rozpakowywania prezentów.",
    da2: "Książka walentynkowa",
    da2p: "Wasza wspólna historia.",
    da3: "Książka na Dzień Matki",
    da3p: "Mama i Ty, z kwiatami.",
    da4: "Książka na Dzień Ojca",
    da4p: "Tata i Ty, w koszuli z muchą.",
    da5: "Książka urodzinowa",
    da5p: "Z imieniem i wiekiem na okładce.",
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
    endP: "Eyesistent Photobooks ukaże się na iPhone'a i iPada, w 32 językach. Bądź wśród pierwszych: zapisz się, a dostaniesz e-mail, gdy tylko ruszymy.",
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
    p5: "Podpisy AI są opcjonalne i na początku wyłączone. Tylko jeśli je włączysz i zgodzisz się na użycie serwera, mała kopia Twoich zdjęć trafia do usługi AI. My jej nie przechowujemy.",
    p6: "Zdjęcia w Rodzinnym sejfie są przechowywane w UE i usuwane najpóźniej, gdy sejf się kończy.",
    endH: "Wkrótce w App Store",
    imprint: "Informacje prawne",
    policy: "Polityka prywatności",
    early: "Zapisz się na wczesny dostęp",
    b2p: "Z mapą podróży, trasami i pieczątkami.",
    b4p: "Wasz dzień, także ze zdjęciami gości.",
    c1p: "Do usługi AI trafia tylko jedno zdjęcie na osobę i styl. Następna książka użyje tej samej postaci. Usługa nie trenuje na zdjęciu i usuwa je najpóźniej po 30 dniach.",
    f0: "Mapa Twojej podróży",
    f0p: "Z miejscami, krajami i trasami, odczytanymi z Twoich zdjęć.",
    prev: "Wstecz",
    next: "Dalej",
    li1: "Przesuń stronę i dodaj babcię, rodzeństwo lub przyjaciół. Możesz też zmienić tekst i czcionkę.",
    vStory: "Przykład z aplikacji: po życzeniu „czerwony szalik dla taty, tort czekoladowy” strona się zmienia. Potem babcia i Lena zostają dodane wśród postaci i dołączają do rodziny przy stole.",
    stCap: "Obrazki pochodzą z szablonów aplikacji, a zmienione strony w klipie to przykłady. W Twojej książce narysuje ona zamiast nich Twoją rodzinę.",
    earlyN: "Wpisz swój adres e-mail. Napiszemy do Ciebie, gdy tylko aplikacja się pojawi.",
    usMail: "Napisz wiadomość",
    fMail: "Twój adres e-mail",
    fName: "Twoje imię (opcjonalnie)",
    fText: "Twoja wiadomość",
    fClose: "Zamknij",
    fSending: "Wysyłanie …",
    fEarlyH: "Zapisz się na wczesny dostęp",
    fEarlyP: "Wyślemy Ci e-mail, gdy tylko aplikacja będzie dostępna.",
    fEarlySend: "Zapisz mnie",
    fEarlyNote: "Używamy Twojego adresu tylko do tego celu. W każdej chwili możesz się wypisać.",
    fEarlyDoneH: "Jesteś na liście",
    fEarlyDoneP: "Napiszemy do Ciebie, gdy tylko aplikacja się pojawi. Dziękujemy!",
    fMsgH: "Napisz do nas",
    fMsgP: "Masz pytanie albo pomysł? Odpowiemy e-mailem.",
    fMsgSend: "Wyślij wiadomość",
    fMsgNote: "Używamy Twoich danych tylko po to, aby Ci odpowiedzieć.",
    fMsgDoneH: "Wiadomość została wysłana",
    fMsgDoneP: "Dziękujemy! Odpowiemy Ci e-mailem.",
    fBadMail: "Sprawdź swój adres e-mail.",
    fNoText: "Napisz wiadomość.",
    fMany: "Za dużo prób. Spróbuj ponownie za godzinę.",
    fFail: "Nie udało się. Spróbuj ponownie lub napisz na ozan.kocabas@eyesistent.com.",
  },
};
const parts = [...document.querySelectorAll("[data-t]")];
TEXTS.de = Object.fromEntries(parts.map(e => [e.dataset.t, e.textContent])); TEXTS.de.title = document.title;
Object.assign(TEXTS.de, {
    prev: "Zurück",
    next: "Weiter",
    fClose: "Schließen",
    fSending: "Wird gesendet …",
    fEarlyH: "Early Access sichern",
    fEarlyP: "Wir schicken dir eine E-Mail, sobald die App verfügbar ist.",
    fEarlySend: "Eintragen",
    fEarlyNote: "Wir nutzen deine Adresse nur dafür. Du kannst dich jederzeit abmelden.",
    fEarlyDoneH: "Du stehst auf der Liste",
    fEarlyDoneP: "Wir schreiben dir, sobald die App da ist. Danke!",
    fMsgH: "Schreib uns",
    fMsgP: "Eine Frage oder eine Idee? Wir antworten dir per E-Mail.",
    fMsgSend: "Nachricht senden",
    fMsgNote: "Wir nutzen deine Angaben nur, um dir zu antworten.",
    fMsgDoneH: "Deine Nachricht ist verschickt",
    fMsgDoneP: "Danke! Wir antworten dir per E-Mail.",
    fBadMail: "Bitte prüfe deine E-Mail-Adresse.",
    fNoText: "Bitte schreib eine Nachricht.",
    fMany: "Gerade zu viele Versuche. Bitte probiere es in einer Stunde noch einmal.",
    fFail: "Das hat nicht geklappt. Bitte probiere es noch einmal oder schreib an ozan.kocabas@eyesistent.com.",
});
const alts = [...document.querySelectorAll("[data-alt]")]; for (const e of alts) TEXTS.de[e.dataset.alt] = e.alt;
const picker = document.getElementById("lang");
function show(lang) {
  document.documentElement.lang = lang; document.title = TEXTS[lang].title; picker.value = lang;
  for (const e of parts) e.textContent = TEXTS[lang][e.dataset.t] ?? TEXTS.de[e.dataset.t];
  for (const e of alts) e.alt = TEXTS[lang][e.dataset.alt];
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

const faces = document.getElementById("faces"); faces.classList.add("wait");
new IntersectionObserver(([e]) => faces.classList.toggle("wait", !e.isIntersecting), { threshold: .5 }).observe(faces);

// Early Access and messages: a form, because many people have no mail app. Without JavaScript the buttons open an email.
const FORM = "https://qreleyrivnxajrcozvla.supabase.co/functions/v1/website-form";
const box = document.getElementById("form"), form = box.querySelector("form"), at = id => document.getElementById(id);
const say = key => TEXTS[document.documentElement.lang][key];
let kind = "Early", busy = false;
function fill(done) {
  at("formTitle").textContent = say(`f${kind}${done ? "Done" : ""}H`); at("formLead").textContent = say(`f${kind}${done ? "Done" : ""}P`);
  at("formSend").textContent = say(`f${kind}Send`); at("formNote").textContent = say(`f${kind}Note`);
  at("formClose").ariaLabel = say("fClose"); at("formWrong").textContent = "";
  at("formFields").hidden = done; at("fTextRow").hidden = kind === "Early";
  for (const e of form.elements) e.removeAttribute("aria-invalid");
}
function wrong(key, field) {
  at("formWrong").textContent = say(key);
  if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
}
for (const e of document.querySelectorAll("[data-form]")) e.onclick = event => {
  event.preventDefault();
  kind = e.dataset.form === "early" ? "Early" : "Msg"; fill(false); box.showModal(); form.email.focus();
};
at("formClose").onclick = () => box.close();
box.onmousedown = event => { if (event.target === box) box.close(); };
form.onsubmit = async event => {
  event.preventDefault();
  if (busy) return;
  fill(false);
  if (!form.email.value.trim() || !form.email.validity.valid) return wrong("fBadMail", form.email);
  if (kind === "Msg" && !form.message.value.trim()) return wrong("fNoText", form.message);
  const sent = kind; busy = true; at("formSend").disabled = true; at("formSend").textContent = say("fSending");
  let problem = "fFail";
  try {
    const answer = await fetch(FORM, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000), body: JSON.stringify({
      kind: kind === "Early" ? "early" : "message", email: form.email.value.trim(), name: form.elements.name.value, message: kind === "Msg" ? form.message.value : "",
      extra: form.extra.value, language: document.documentElement.lang }) });
    problem = answer.ok ? "" : answer.status === 429 ? "fMany" : (await answer.json()).error === "email" ? "fBadMail" : "fFail";
  } catch { /* offline or blocked: fFail */ }
  busy = false; at("formSend").disabled = false; at("formSend").textContent = say(`f${kind}Send`);
  if (!problem) form.reset();
  if (sent !== kind) return; // closed and the other form opened meanwhile
  if (problem) return wrong(problem, problem === "fBadMail" ? form.email : null);
  fill(true); at("formTitle").focus();
};
