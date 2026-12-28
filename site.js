"use strict";
// German is in the page itself; the other languages replace it.
const TEXTS = {
  en: { title: "Eyesistent Photobooks – photo books that almost design themselves", navBooks: "Books", navStory: "Stories", navVault: "Family Vault", navPrivacy: "Privacy",
    h1: "Your photos want to be a book.", lead: "Eyesistent sorts the pictures on your iPhone, picks fitting pages and designs a photo book from them. You change whatever you like.", see: "See the books", soon: "Coming soon for iPhone and iPad",
    booksH: "The right book for every memory", booksP: "Each kind of book has its own covers and pages to suit the occasion.",
    b1: "Baby books", b1p: "The first year, month by month.", b2: "Travel books", b2p: "With a map of your route, made from the places in your photos.", b3: "Stories", b3p: "Illustrated books with your family in the leading roles.", b4: "Wedding books", b4p: "Your names on the cover, the whole day inside.", b5: "Special days", b5p: "Christmas, birthdays, Mother's Day and Father's Day.",
    storyH: "One story, four drawing styles", storyP: "You give the app photos of your family. It draws them as characters and tells a story with them, page by page.", pick: "Choose a style", s1: "Hand-painted", s2: "Animated film", s3: "Pencil", s4: "Block world", cap: "Three pages from our Christmas book with an example family.", tale: "Whoosh! A snowball flew through the air. “Got you!” shouted Emil, and the great snowball fight began.",
    usH: "Eyesistent is the two of us", usP: "We are the owners of Eyesistent. Do you have a question or an idea for a book? Write to us, we would love to hear it.", usMail: "Write an email", usAlt: "The owners of Eyesistent",
    howH: "Three steps to your book", h1a: "Choose photos", h1b: "From your iPhone, from albums and files, or from the Family Vault.", h2a: "Let it be designed", h2b: "The app sorts by date, place and people and arranges the pictures on the pages.", h3a: "Make it yours", h3b: "Swap pictures, change texts and choose the cover.",
    vaultH: "Everybody took photos. Here they come together.", vaultP: "With the Family Vault you send one link to family and guests. They add their photos in the browser, without the app and without an account. You pick the best ones for your book.", v1: "Guests can't see each other's photos.", v2: "You can see who sent which photo.", v3: "The vault is open for 14 days and can be extended once. Then all photos in it are deleted.",
    cName: "Grandma's 80th birthday", cUntil: "Open for 9 more days", cE: "Aunt Ewa", cO: "Grandma", c1: "26 photos", c2: "18 photos", c3: "11 photos", c4: "4 photos",
    privH: "What stays on your iPhone and what doesn't", stay: "Stays on your device", p1: "Sorting the photos and designing the pages.", p2: "Recognising faces. Face data is never uploaded.", p3: "Your books and what you enter about your family.", leave: "Is only sent if you use it", p4: "For illustrated stories and AI covers, the photos you choose for them go to an AI service in the USA. The app asks you first.", p5: "For better captions, a small copy of the photos goes to an AI service. We don't store it.", p6: "Photos in the Family Vault are kept in the EU and deleted when the vault ends at the latest.",
    endH: "Coming soon to the App Store", endP: "Eyesistent Photobooks is coming to iPhone and iPad, in English, German and Polish.", imprint: "Legal notice", policy: "Privacy policy" },
  pl: { title: "Eyesistent Photobooks – fotoksiążki, które prawie projektują się same", navBooks: "Książki", navStory: "Bajki", navVault: "Rodzinny sejf", navPrivacy: "Prywatność",
    h1: "Twoje zdjęcia chcą zostać książką.", lead: "Eyesistent porządkuje zdjęcia na Twoim iPhonie, dobiera strony i projektuje z nich fotoksiążkę. Zmieniasz, co chcesz.", see: "Zobacz książki", soon: "Wkrótce na iPhone'a i iPada",
    booksH: "Książka na każde wspomnienie", booksP: "Każdy rodzaj książki ma własne okładki i strony pasujące do okazji.",
    b1: "Książki o dziecku", b1p: "Pierwszy rok, miesiąc po miesiącu.", b2: "Książki z podróży", b2p: "Z mapą trasy utworzoną na podstawie miejsc ze zdjęć.", b3: "Bajki", b3p: "Rysowane książki, w których główne role gra Twoja rodzina.", b4: "Książki ślubne", b4p: "Wasze imiona na okładce, cały dzień w środku.", b5: "Wyjątkowe dni", b5p: "Boże Narodzenie, urodziny, Dzień Matki i Dzień Ojca.",
    storyH: "Jedna historia, cztery style rysunku", storyP: "Dajesz aplikacji zdjęcia rodziny. Ona rysuje z nich postacie i opowiada z nimi historię, strona po stronie.", pick: "Wybierz styl", s1: "Ręcznie malowany", s2: "Film animowany", s3: "Ołówek", s4: "Świat z klocków", cap: "Trzy strony z naszej świątecznej książki z przykładową rodziną.", tale: "Świst! W powietrzu poleciała śnieżka. „Mam cię!” – zawołał Emil i zaczęła się wielka bitwa na śnieżki.",
    usH: "Eyesistent to my dwoje", usP: "Jesteśmy właścicielami Eyesistent. Masz pytanie albo pomysł na książkę? Napisz do nas, chętnie odpowiemy.", usMail: "Napisz e-mail", usAlt: "Właściciele Eyesistent",
    howH: "Trzy kroki do książki", h1a: "Wybierz zdjęcia", h1b: "Z iPhone'a, z albumów i plików albo z Rodzinnego sejfu.", h2a: "Pozwól zaprojektować", h2b: "Aplikacja porządkuje zdjęcia według daty, miejsca i osób i rozmieszcza je na stronach.", h3a: "Dopasuj po swojemu", h3b: "Zamień zdjęcia, zmień teksty i wybierz okładkę.",
    vaultH: "Wszyscy robili zdjęcia. Tu są razem.", vaultP: "Dzięki Rodzinnemu sejfowi wysyłasz jeden link rodzinie i gościom. Dodają zdjęcia w przeglądarce, bez aplikacji i bez konta. Ty wybierasz najładniejsze do książki.", v1: "Goście nie widzą zdjęć innych osób.", v2: "Widzisz, kto przysłał które zdjęcie.", v3: "Sejf jest otwarty 14 dni i można go raz przedłużyć. Potem wszystkie zdjęcia w nim są usuwane.",
    cName: "80. urodziny babci", cUntil: "Otwarty jeszcze 9 dni", cE: "Ciocia Ewa", cO: "Babcia", c1: "26 zdjęć", c2: "18 zdjęć", c3: "11 zdjęć", c4: "4 zdjęcia",
    privH: "Co zostaje na iPhonie, a co nie", stay: "Zostaje na Twoim urządzeniu", p1: "Porządkowanie zdjęć i projektowanie stron.", p2: "Rozpoznawanie twarzy. Dane twarzy nigdy nie są wysyłane.", p3: "Twoje książki i informacje o rodzinie.", leave: "Jest wysyłane tylko, gdy z tego korzystasz", p4: "Do rysowanych bajek i okładek AI wybrane przez Ciebie zdjęcia trafiają do usługi AI w USA. Aplikacja najpierw pyta o zgodę.", p5: "Do lepszych podpisów mała kopia zdjęć trafia do usługi AI. My jej nie przechowujemy.", p6: "Zdjęcia w Rodzinnym sejfie są przechowywane w UE i usuwane najpóźniej, gdy sejf się kończy.",
    endH: "Wkrótce w App Store", endP: "Eyesistent Photobooks ukaże się na iPhone'a i iPada, po polsku, niemiecku i angielsku.", imprint: "Informacje prawne", policy: "Polityka prywatności" },
};
const parts = [...document.querySelectorAll("[data-t]")];
TEXTS.de = Object.fromEntries(parts.map(e => [e.dataset.t, e.textContent])); TEXTS.de.title = document.title;
const alts = [...document.querySelectorAll("[data-alt]")]; for (const e of alts) TEXTS.de[e.dataset.alt] = e.alt;
const picker = document.getElementById("lang");
function show(lang) {
  document.documentElement.lang = lang; document.title = TEXTS[lang].title; picker.value = lang;
  for (const e of parts) e.textContent = TEXTS[lang][e.dataset.t] ?? TEXTS.de[e.dataset.t];
  for (const e of alts) e.alt = TEXTS[lang][e.dataset.alt];
}
// Nothing is stored: the chosen language only stands in the address.
const asked = new URLSearchParams(location.search).get("lang");
show(TEXTS[asked] ? asked : (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => TEXTS[l]) || "en");
picker.onchange = () => { show(picker.value); history.replaceState(null, "", "?lang=" + picker.value + location.hash); };

const scene = document.getElementById("scene");
document.querySelectorAll("input[name=style]").forEach(i => { i.onchange = () => scene.querySelectorAll(".look").forEach(p => p.classList.toggle("on", p.dataset.style === i.value)); });
