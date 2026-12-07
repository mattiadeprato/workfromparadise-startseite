const LAENDER = [["Thailand", "Südostasien", 30, "Bis zu 30 Tage je Einreise, nur für Tourismus, einmal um bis zu 30 Tage verlängerbar, mit Rück- oder Weiterreiseticket", "https://www.auswaertiges-amt.de/de/service/laender/thailand-node/thailandsicherheit-201558", "26.10.2026"], ["Vietnam", "Südostasien", 45, "45 Tage je Einreise, ohne Arbeit, mit ausgedrucktem Rück- oder Weiterflugticket", "https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit-217274", "19.08.2026"], ["Indonesien", "Südostasien", 0, "Nein, Visum bei Ankunft oder online, 30 Tage, einmal um 30 verlängerbar", "https://www.auswaertiges-amt.de/de/service/laender/indonesien-node/indonesiensicherheit-212396", "10.11.2026"], ["Malaysia", "Südostasien", 90, "Bis 3 Monate je Einreise, ohne Arbeit", "https://www.auswaertiges-amt.de/de/service/laender/malaysia-node/malaysiasicherheit-223616", "26.11.2026"], ["Philippinen", "Südostasien", 30, "30 Tage je Einreise, nur für Besuche, mit Rück- oder Weiterflug in dieser Zeit", "https://www.auswaertiges-amt.de/de/service/laender/philippinen-node/philippinensicherheit-212492", "28.09.2026"], ["Kambodscha", "Südostasien", 0, "Nein, Visum bei Ankunft oder online, meist 1 Monat", "https://www.auswaertiges-amt.de/de/service/laender/kambodscha-node/kambodschasicherheit-220008", "18.08.2026"], ["Singapur", "Südostasien", 90, "Bis 90 Tage je Einreise, ohne Arbeit, Arrival Card vorher online", "https://www.auswaertiges-amt.de/de/service/laender/singapur-node/singapursicherheit-225412", "20.10.2026"], ["Brunei", "Südostasien", 90, "90 Tage für Reisen, e-Arrival-Card vorher online", "https://www.auswaertiges-amt.de/de/service/laender/bruneidarussalam-node/bruneidarussalamsicherheit-224526", "18.08.2026"], ["Laos", "Südostasien", 0, "Nein, Visum bei Ankunft oder online, 30 Tage, auf 60 verlängerbar", "https://www.auswaertiges-amt.de/de/service/laender/laos-node/laossicherheit-201048", "14.10.2026"], ["Timor-Leste", "Südostasien", 90, "90 Tage innerhalb von 180 Tagen, ohne Arbeit", "https://www.auswaertiges-amt.de/de/service/laender/timorleste-node/timorlestesicherheit-221388", "14.09.2026"], ["Japan", "Asien und Nahost", 90, "90 Tage je Aufenthalt", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032", "07.07.2026"], ["Georgien", "Asien und Nahost", 360, "Bis 360 Tage, also fast ein Jahr", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/georgiensicherheit-201918", "20.02.2026"], ["VAE", "Asien und Nahost", 90, "90 Tage innerhalb von 180 Tagen", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/vereinigtearabischeemiratesicherheit-202332", "29.10.2026"], ["Türkei", "Asien und Nahost", 90, "90 Tage innerhalb von 180 Tagen", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/tuerkeisicherheit-201962", "20.10.2026"], ["USA", "Amerika", 90, "90 Tage je Einreise", "https://www.auswaertiges-amt.de/de/service/laender/vereinigtestaaten-node/vereinigtestaatensicherheit-201382", "30.10.2026"], ["Kanada", "Amerika", 180, "Bis 6 Monate, die Dauer legt der Grenzbeamte fest", "https://www.auswaertiges-amt.de/de/service/laender/kanada-node/kanadasicherheit-204874", "01.09.2026"], ["Mexiko", "Amerika", 180, "Bis 180 Tage, die Dauer legt der Grenzbeamte fest", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/mexikosicherheit-213648", "19.10.2026"], ["Costa Rica", "Amerika", 180, "Bis 180 Tage, der Grenzbeamte legt die Dauer fest, oft kürzer", "https://www.auswaertiges-amt.de/de/service/laender/costarica-node/costaricasicherheit-224816", "14.08.2026"], ["Panama", "Amerika", 90, "Bis 90 Tage", "https://www.auswaertiges-amt.de/de/service/laender/panama-node/panamasicherheit-206378", "12.10.2026"], ["Paraguay", "Amerika", 90, "90 Tage, vor Ort einmal um 90 Tage verlängerbar", "https://www.auswaertiges-amt.de/de/service/laender/paraguay-node/paraguaysicherheit-224964", "07.07.2026"], ["Kolumbien", "Amerika", 90, "Bis 90 Tage, höchstens 180 Tage im Kalenderjahr", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/kolumbiensicherheit-201516", "12.10.2026"], ["Dominikanische Republik", "Amerika", 30, "30 Tage", "https://www.auswaertiges-amt.de/de/service/laender/dominikanischerepublik-node/dominikanischerepubliksicherheit-206146", "20.08.2026"], ["Brasilien", "Amerika", 90, "90 Tage innerhalb von 6 Monaten", "https://www.auswaertiges-amt.de/de/service/laender/brasilien-node/brasiliensicherheit-201092", "27.10.2026"], ["Australien", "Ozeanien", 0, "3 Monate je Einreise mit eVisitor", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/australiensicherheit-213920", "14.10.2026"], ["Neuseeland", "Ozeanien", 90, "3 Monate je Besuch, höchstens 6 Monate in 12 Monaten", "https://www.auswaertiges-amt.de/de/service/laender/neuseeland-node/neuseelandsicherheit-220146", "07.07.2026"], ["Südafrika", "Afrika", 90, "Bis 90 Tage, festgelegt bei der Einreise", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/suedafrikasicherheit-208400", "28.10.2026"], ["Mauritius", "Afrika", 180, "Kein Visum, die Dauer legt der Grenzbeamte fest, höchstens 6 Monate im Jahr", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/mauritiussicherheit-206994", "19.10.2026"], ["Großbritannien", "Europa", 180, "Bis 6 Monate je Besuch", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/grossbritanniensicherheit-206408", "03.07.2026"], ["Schweiz", "Europa", 90, "Bis 3 Monate ohne Bewilligung", "https://www.auswaertiges-amt.de/de/service/laender/schweiz-node/schweizsicherheit-206208", "25.06.2026"], ["Spanien", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://administracion.gob.es/en/tu-espacio-europeo/derechos-obligaciones/ciudadanos/residencia/obtencion-residencia/inscribirte-residente", "25.03.2026"], ["Portugal", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://www.gov.pt/guias/residir-em-portugal", "26.10.2026"], ["Italien", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://sdg.interno.gov.it/en/d1-residence-another-member-state-moving-temporarily-or-permanently-another-member-state", "26.06.2025"], ["Griechenland", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://en.mitos.gov.gr/index.php/%CE%94%CE%94:Certificate_of_registration_for_citizens_of_the_Union_residing_in_Greece_as_employees_or_non-employees", "31.07.2026"], ["Kroatien", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://mup.gov.hr/aliens-281621/stay-and-work/short-term-temporary-and-permanent-stay-of-eea-nationals/281689", "09.10.2025"], ["Zypern", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://www.gov.cy/mip-md/en/documents/e-u-e-e-a-citizens-and-family-members-2/e-u-e-e-a-citizens-family-member/registration-of-e-u-citizens-and-members-of-their-families-who-are-also-e-u-e-e-a-citizens-meu1/", ""], ["Malta", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://identita.gov.mt/expatriates-unit-main-page/eu-nationals/eresidence-document-application/", ""], ["Bulgarien", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://eures.europa.eu/living-and-working/living-and-working-conditions-europe/living-and-working-conditions-bulgaria_en", "05.03.2025"], ["Österreich", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://www.oesterreich.gv.at/de/lebenslagen/Ich-m%C3%B6chte-als-ausl%C3%A4ndischer-staatsb%C3%BCrger-in-%C3%B6sterreich-bleiben/EU-B%C3%BCrger_Angeh%C3%B6rige", "31.07.2026"], ["Schweden", "Europa", -1, "Wohnen und arbeiten ohne Visum (EU)", "https://www.migrationsverket.se/en/you-want-to-apply/citizens-of-the-eu-eea-or-nordic-countries/eu-eea-citizens.html", ""], ["Norwegen", "Europa", -1, "Wohnen und arbeiten ohne Visum (EWR, nicht EU)", "https://www.udi.no/en/want-to-apply/residence-under-the-eueeu-regulations/employee-who-is-an-eueea-national/?c=deu", ""]];
(function(){
"use strict";
var html = document.documentElement;
var SEITE_FEST = html.getAttribute("data-seite") || null, WURZEL = html.getAttribute("data-wurzel") || "";
var SEITEN_PFAD = {"start": "", "jobs": "jobs/", "paket": "beratung/", "karte": "einreise-ohne-visum/", "australien": "australien/", "erfahrungen": "erfahrungen/", "blog": "erfahrungen/", "fragen": "fragen/", "impressum": "impressum.html", "datenschutz": "datenschutz.html", "agb": "agb/", "widerruf": "widerruf/", "laender": "laender/", "thailand": "thailand/", "thailand-dtv-visum": "thailand/dtv-visum/", "thailand-arbeiten": "thailand/arbeiten/", "ueberwintern-thailand": "ueberwintern-thailand/", "malaysia": "malaysia/", "bali": "bali/", "vietnam": "vietnam/", "philippinen": "philippinen/", "australien-fifo": "australien/fifo/", "australien-work-and-travel": "australien/work-and-travel/", "deutschland-abmelden": "deutschland-abmelden/", "workation": "workation/", "digitaler-nomade": "digitaler-nomade/"};
function adresse(h){
if (!SEITE_FEST || h.charAt(0) !== "#") return h;
var t = h.slice(1).split("/"), pfad = SEITEN_PFAD[t[0]], ziel = t[1] || "";
if (pfad === undefined) return h;
if (t[0] === "karte" && /^\d+$/.test(ziel)) ziel = "tage-" + ziel;
return (WURZEL + pfad || "./") + (ziel ? "#" + ziel : "");
}
if (SEITE_FEST && !document.getElementById("start")) { var startPlatz = document.createElement("div"); startPlatz.id = "start"; startPlatz.hidden = true; document.body.appendChild(startPlatz); }
if (!SEITE_FEST) { try { history.scrollRestoration = "manual"; } catch (e) {} }
var systemRuhig = matchMedia("(prefers-reduced-motion: reduce)");
function ruhig(){ return systemRuhig.matches || html.classList.contains("ruhig-wahl"); }
function klemm(x,a,b){ return x < a ? a : x > b ? b : x; }
function abschnitt(p,a,b){ return klemm((p - a) / (b - a), 0, 1); }
function weich(t){ return (1 - Math.cos(Math.PI * t)) / 2; }
function $(s, w){ return (w || document).querySelector(s); }
function kurve(x1, y1, x2, y2){
function b(t, a1, a2){ return 3 * (1 - t) * (1 - t) * t * a1 + 3 * (1 - t) * t * t * a2 + t * t * t; }
function db(t, a1, a2){ return 3 * (1 - t) * (1 - t) * a1 + 6 * (1 - t) * t * (a2 - a1) + 3 * t * t * (1 - a2); }
return function(x){
if (x <= 0) return 0; if (x >= 1) return 1;
var t = x, i;
for (i = 0; i < 8; i++) { var f = b(t, x1, x2) - x, d = db(t, x1, x2); if (Math.abs(f) < 1e-5 || Math.abs(d) < 1e-6) break; t -= f / d; }
if (!(t >= 0 && t <= 1) || Math.abs(b(t, x1, x2) - x) > 1e-4) { var lo = 0, hi = 1; t = x; for (i = 0; i < 40; i++) { if (b(t, x1, x2) < x) lo = t; else hi = t; t = (lo + hi) / 2; } }
return b(t, y1, y2);
};
}
function imBild(el){ if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; }
function $$(s, w){ return Array.prototype.slice.call((w || document).querySelectorAll(s)); }
(function(){
var lader = $("#lader");
if (!lader || !html.classList.contains("lader-an")) return;
if (ruhig()) { html.classList.remove("lader-an"); return; }
var t0 = performance.now(), img = html.classList.contains("intro") ? $(".held-zu img") : $("#held-img"), kopfLogo = $(".kopf .marke .marke-bild"), laderLogo = $(".lader .marke-bild");
function fertig(){ html.classList.remove("lader-an"); if (kopfLogo) kopfLogo.style.opacity = ""; }
var bild = (img && img.decode) ? img.decode().catch(function(){}) : Promise.resolve();
var hoechstens = new Promise(function(r){ setTimeout(r, 200); });
Promise.race([bild, hoechstens]).then(function(){
if (performance.now() - t0 < 120 || !laderLogo || !kopfLogo || !laderLogo.animate) { fertig(); return; }
var a = laderLogo.getBoundingClientRect(), b = kopfLogo.getBoundingClientRect();
if (!a.width || !b.width) { fertig(); return; }
kopfLogo.style.opacity = "0";
laderLogo.style.transformOrigin = "0 0";
var flug = laderLogo.animate([{ transform: "none" }, { transform: "translate(" + (b.left - a.left).toFixed(1) + "px," + (b.top - a.top).toFixed(1) + "px) scale(" + (b.width / a.width).toFixed(4) + ")" }], { duration: 340, easing: "cubic-bezier(.77,0,.175,1)", fill: "forwards" });
$(".lader-name").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: "ease-out", fill: "forwards" });
$(".lader-grund").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 100, easing: "ease-out", fill: "forwards" });
flug.onfinish = fertig;
setTimeout(fertig, Math.max(0, 560 - (performance.now() - t0)));
});
})();
var heldDa = false;
(function(){
var img = $("#held-img");
function da(){ if (heldDa) return; heldDa = true; html.classList.remove("held-wartet"); if (aktiveSeite === "start") hgMessen(false); }
if (!img || (img.complete && img.naturalWidth) || !html.classList.contains("held-wartet")) { heldDa = true; html.classList.remove("held-wartet"); return; }
img.addEventListener("load", da); img.addEventListener("error", da);
setTimeout(da, 4000);
})();
(function(){
if (!html.classList.contains("intro")) return;
html.classList.add("intro-los");
var film = $("#held-film"), vorbei = false, gestartet = false, notbremse, obergrenze;
function aufraeumen(){
html.classList.remove("intro", "intro-los", "film-laeuft", "intro-aus", "intro-schnell");
if (film) { film.pause(); film.removeAttribute("src"); film.load(); }
}
function ende(schnell){
if (vorbei) return; vorbei = true;
removeEventListener("scroll", beiScroll);
clearTimeout(notbremse); clearTimeout(obergrenze);
if (schnell) html.classList.add("intro-schnell");
var img = $("#held-img");
var bereit = (!schnell && img && img.decode) ? Promise.race([img.decode().catch(function(){}), new Promise(function(r){ setTimeout(r, 300); })]) : Promise.resolve();
bereit.then(function(){ html.classList.add("intro-aus"); setTimeout(aufraeumen, schnell ? 260 : 1300); });
}
function beiScroll(){ if (scrollY > 8) ende(true); }
addEventListener("scroll", beiScroll, { passive: true });
document.addEventListener("visibilitychange", function(){ if (document.hidden) ende(true); });
try { [matchMedia("(prefers-reduced-motion: reduce)"), matchMedia("(max-aspect-ratio: 5/4)")].forEach(function(m){ m.addEventListener("change", function(){ ende(true); }); }); } catch (e) {}
if (ruhig() || !film || !film.canPlayType) { ende(true); return; }
var form = matchMedia("(max-aspect-ratio: 5/4)").matches ? "hoch" : "quer";
var webm = film.canPlayType('video/webm; codecs="vp9"');
film.src = "bilder/intro-" + form + (webm ? ".webm" : ".mp4");
film.preload = "auto";
notbremse = setTimeout(function(){ if (!gestartet) ende(false); }, 2500);
film.addEventListener("ended", function(){ ende(false); });
film.addEventListener("error", function(){ ende(false); });
film.addEventListener("playing", function(){
html.classList.add("film-laeuft");
obergrenze = setTimeout(function(){ ende(false); }, ((isFinite(film.duration) && film.duration > 0) ? film.duration : 4) * 1000 + 1500);
}, { once: true });
function los(){
if (gestartet || vorbei) return;
if (html.classList.contains("lader-an")) { setTimeout(los, 60); return; }
gestartet = true; clearTimeout(notbremse);
var p = film.play();
if (p && p.catch) p.catch(function(){ ende(false); });
}
film.addEventListener("canplaythrough", los, { once: true });
film.load();
})();
var seiten = $$(".seite");
var namen = seiten.map(function(s){ return s.id; });
var menu = $("#hauptmenue"), menuKnopf = $(".menu-knopf");
function zeige(){
var h = location.hash.replace(/^#/, "");
try { h = decodeURIComponent(h); } catch (e) {}
if (h === "inhalt") { if (!ersterAufruf) return; h = ""; }
var name, ziel, fensterDanach = false;
if (SEITE_FEST) {
if (h === "erstgespraech") { if (!ersterAufruf) { oeffne("f-erstgespraech"); return; } fensterDanach = true; h = ""; }
name = SEITE_FEST; ziel = h || undefined;
if (name === "karte" && /^tage-\d+$/.test(ziel || "")) ziel = ziel.slice(5);
} else {
if (h === "erstgespraech") { if (!$(".seite.aktiv")) { seiten.forEach(function(s){ s.classList.toggle("aktiv", s.id === "start"); }); html.classList.add("seite-da"); document.title = $("#start").dataset.titel; aktiveSeite = "start"; buehneMessen(); hgMessen(true); daumenSetzen(); } oeffne("f-erstgespraech"); return; }
var teile = h.split("/");
name = teile[0] || "start";
if (name === "blog") name = "erfahrungen";
ziel = teile[1];
if (namen.indexOf(name) < 0) {
var el = document.getElementById(name);
var s = el && el.closest(".seite");
if (s) { ziel = name; name = s.id; } else name = "nicht-gefunden";
}
}
$$("dialog[open]").forEach(function(d){ d.close(); });
if (aktiveSeite === "start" && name !== "start") { startScroll = scrollY; hgRegie.gewicht("tisch-oben-abend", 0); }
var zurueck = name === "start" && aktiveSeite !== null && aktiveSeite !== "start" && startScroll !== null && !nachOben;
seiten.forEach(function(s){ s.classList.toggle("aktiv", s.id === name); });
html.classList.add("seite-da");
$$(".nav a[data-ziel]").forEach(function(a){ if (a.dataset.ziel === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
var seite = document.getElementById(name);
if (!SEITE_FEST) document.title = seite.dataset.titel || "Work From Paradise";
menuZu();
var sprung = ziel ? document.getElementById(ziel) : null, fokusZiel = null;
if (name === "jobs") { if (JOB_BEREICHE.indexOf(ziel) > -1) jobsWaehlen(ziel, true); else segMarkeSetzen(true); }
if (name === "karte" && /^\d+$/.test(ziel || "")) { regler.value = klemm(+ziel, 7, 365); strahlZeichnen(); }
if (name === "paket" && (ziel === "wohnungen" || ziel === "club")) {
var ak = $('.aufklapper-knopf[aria-controls="' + ziel + '"]');
if (ak) { aufklappen(ak, true, true); sprung = ak.closest("li"); fokusZiel = ak; }
}
if (name === "blog") { blattRuhe(false); blattMessen(); }
letzterSprung = sprung;
if (sprung) sprung.scrollIntoView({ block: "start" });
else if (!zurueck && !(SEITE_FEST && ersterAufruf)) window.scrollTo(0, 0);
if (name === "start") {
if (aktiveSeite !== "start") tagModus();
buehneMessen();
if (zurueck) { window.scrollTo(0, startScroll); sprungJetzt = true; zeichnen(); }
markeSetzen(true); anfordern();
}
if (!ersterAufruf) {
var fokus = fokusZiel || sprung || (zurueck && rueckFokus && rueckFokus.isConnected && imBild(rueckFokus) ? rueckFokus : null) || seite.querySelector("h1");
if (fokus) { if (!fokus.hasAttribute("tabindex")) fokus.setAttribute("tabindex", "-1"); fokus.focus({ preventScroll: true }); }
}
nachOben = false; rueckFokus = null;
if (!ersterAufruf) html.classList.remove("erstmals");
aktiveSeite = name;
ersterAufruf = false;
hgMessen(true);
daumenSetzen();
if (fensterDanach) oeffne("f-erstgespraech");
}
setTimeout(function(){ html.classList.remove("erstmals"); }, 1500);
var ersterAufruf = true, aktiveSeite = null, startScroll = null, nachOben = false, letzterSprung = null, rueckFokus = null;
var vtJetzt = null, vtNamen = [], fensterHer = null;
function vtName(el){ if (el) { el.style.viewTransitionName = "fenster"; vtNamen.push(el); } }
function vtNamenWeg(){ vtNamen.forEach(function(el){ el.style.viewTransitionName = ""; }); vtNamen = []; }
function seitenWechsel(zeigen, art){
if (ersterAufruf || ruhig() || !document.startViewTransition) { vtNamenWeg(); zeigen(); return; }
html.classList.remove("vt-fenster", "vt-zurueck");
html.classList.add("vt-seite"); if (art !== "seite") html.classList.add("vt-" + art);
var vt = vtJetzt = document.startViewTransition(zeigen);
vt.ready.catch(function(){});
vt.finished.catch(function(){}).then(function(){ if (vtJetzt !== vt) return; vtJetzt = null; html.classList.remove("vt-seite", "vt-fenster", "vt-zurueck"); vtNamenWeg(); });
}
function fensterZiel(){ var z = letzterSprung || $(".seite.aktiv .seite-kopf"); return imBild(z) ? z : null; }
document.addEventListener("click", function(e){
var a = e.target.closest && e.target.closest("a[data-fenster-ziel]");
if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
var href = a.getAttribute("href");
if (SEITE_FEST || !href || href.charAt(0) !== "#") return;
e.preventDefault();
var quelle = a.closest(".posten") || a;
if (ersterAufruf || ruhig() || !document.startViewTransition) { fensterHer = null; location.hash = href; return; }
if (location.hash === href) return;
vtNamenWeg(); vtName(quelle);
seitenWechsel(function(){
vtNamenWeg();
history.pushState(null, "", href);
zeige();
var ziel = fensterZiel();
vtName(ziel);
fensterHer = { el: quelle, fokus: a, ziel: ziel };
}, "fenster");
});
window.addEventListener("hashchange", function(){
var h = location.hash.replace(/^#/, "");
if (SEITE_FEST || h === "inhalt" || h === "erstgespraech") { zeige(); return; }
var fh = fensterHer; fensterHer = null;
var zumStart = (h === "" || h === "start") && aktiveSeite !== "start";
if (zumStart && fh) {
rueckFokus = fh.fokus;
var alt = imBild(fh.ziel) ? fh.ziel : null;
vtNamenWeg(); vtName(alt);
seitenWechsel(function(){
vtNamenWeg();
zeige();
if (alt && imBild(fh.el)) vtName(fh.el);
}, alt ? "zurueck" : "seite");
return;
}
seitenWechsel(zeige, "seite");
});
document.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest('a[href="#start"]'); if (a) nachOben = aktiveSeite !== "start"; }, true);
$(".weiter").addEventListener("click", function(e){ e.preventDefault(); var h1 = $(".seite.aktiv h1") || $("h1"); h1.focus(); h1.scrollIntoView({ block: "center" }); });
$$(".nav a, .marke").forEach(function(a){ a.addEventListener("click", function(e){
menuZu();
if (SEITE_FEST) { if (a.pathname === location.pathname && !a.hash && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); window.scrollTo(0, 0); } return; }
if (a.getAttribute("href") === location.hash || (a.classList.contains("marke") && (location.hash === "" || location.hash === "#start"))) window.scrollTo(0, 0);
}); });
function menuZu(){ if (!menu) return; menu.classList.remove("offen"); if (menuKnopf) menuKnopf.setAttribute("aria-expanded", "false"); daumenSetzen(); }
if (menuKnopf) menuKnopf.addEventListener("click", function(){ var auf = !menu.classList.contains("offen"); menu.classList.toggle("offen", auf); menuKnopf.setAttribute("aria-expanded", String(auf)); daumenSetzen(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && menu.classList.contains("offen")) { menuZu(); menuKnopf.focus(); } });
var kopfWrap = $(".kopf .wrap"), kopfBild = 0;
function kopfPruefen(){
kopfBild = 0;
if (!kopfWrap) return;
var vorher = html.classList.contains("nav-eng");
if (innerWidth <= 1100) { if (vorher) html.classList.remove("nav-eng"); return; }
html.classList.remove("nav-eng");
var eng = kopfWrap.scrollWidth > kopfWrap.clientWidth + 1;
if (eng) html.classList.add("nav-eng"); else if (vorher) menuZu();
}
if ("ResizeObserver" in window) { var kopfRo = new ResizeObserver(function(){ if (!kopfBild) kopfBild = requestAnimationFrame(kopfPruefen); }); [$(".kopf .marke"), $(".kopf .wrap > .knopf"), kopfWrap].forEach(function(el){ if (el) kopfRo.observe(el); }); }
function oeffne(id){ var d = document.getElementById(id); if (d && !d.open) { menuZu(); d.style.transform = ""; d.style.transition = ""; d.showModal(); daumenSetzen(); } }
$$("[data-fenster]").forEach(function(el){
el.addEventListener("click", function(e){
e.preventDefault();
if (el.dataset.fenster === "f-bestellen") summe();
oeffne(el.dataset.fenster);
});
});
var bodenSchmal = matchMedia("(max-width: 600px)"), bodenGeschichte = matchMedia("(max-width: 699px)");
function istBodenblatt(d){ return bodenSchmal.matches || (d.id === "f-geschichte" && bodenGeschichte.matches); }
$$("dialog").forEach(function(d){
var zug = null, schlucken = false, federTimer;
d.addEventListener("click", function(e){ if (schlucken) { schlucken = false; return; } if (e.target === d) d.close(); });
$$("[data-zu]", d).forEach(function(b){ b.addEventListener("click", function(){ d.close(); }); });
$$("a[href^='#']", d).forEach(function(a){ a.addEventListener("click", function(){ d.close(); }); });
d.addEventListener("close", function(){ zug = null; daumenSetzen(); });
d.addEventListener("pointerdown", function(e){
if (!istBodenblatt(d) || e.button > 0 || zug || !e.target.closest(".griff, .fenster-kopf") || e.target.closest("button, a, input, label")) return;
zug = { id: e.pointerId, y: e.clientY, t: performance.now(), v: 0, dy: 0, h: d.getBoundingClientRect().height, zieht: false };
});
d.addEventListener("pointermove", function(e){
var z = zug; if (!z || e.pointerId !== z.id) return;
var dy = e.clientY - z.y;
if (!z.zieht) {
if (Math.abs(dy) < 4) return;
z.zieht = true; clearTimeout(federTimer);
try { d.setPointerCapture(e.pointerId); } catch (x) {}
d.style.transition = "none";
}
var jetzt = performance.now();
z.v = (dy - z.dy) / Math.max(1, jetzt - z.t); z.dy = dy; z.t = jetzt;
d.style.transform = "translateY(" + (dy > 0 ? dy : dy * .15).toFixed(1) + "px)";
});
function los(e){
var z = zug; if (!z || e.pointerId !== z.id) return; zug = null;
if (!z.zieht) return;
schlucken = true; setTimeout(function(){ schlucken = false; }, 350);
var v = performance.now() - z.t > 100 ? 0 : z.v;
if (z.dy > .25 * z.h || v > .11) {
d.style.transition = ""; d.style.transform = ""; d.close();
return;
}
if (ruhig()) { d.style.transition = ""; d.style.transform = ""; return; }
d.style.transition = "transform 380ms var(--ease-schub)"; d.style.transform = "";
federTimer = setTimeout(function(){ d.style.transition = ""; }, 400);
}
function abbruch(e){
var z = zug; if (!z || e.pointerId !== z.id) return; zug = null;
if (!z.zieht) return;
schlucken = true; setTimeout(function(){ schlucken = false; }, 350);
if (ruhig()) { d.style.transition = ""; d.style.transform = ""; return; }
d.style.transition = "transform 380ms var(--ease-schub)"; d.style.transform = "";
federTimer = setTimeout(function(){ d.style.transition = ""; }, 400);
}
d.addEventListener("pointerup", los); d.addEventListener("pointercancel", abbruch);
});
$("#f-erstgespraech").addEventListener("close", function(){ if (location.hash === "#erstgespraech") history.replaceState(null, "", location.pathname + location.search); });
function summe(){
var liste = [].slice.call(document.querySelectorAll("#f-bestellen .bedarf")).filter(function(x){ return x.checked; }).map(function(x){ return "- " + x.value; });
var st = STAEDTE[PLAN.wohin];
var text = "Ich möchte ein Angebot.\n\nWobei ihr mir helfen sollt:\n" + (liste.length ? liste.join("\n") : "- weiß ich noch nicht") + "\n\nWohin: " + (st ? st[0] : "noch offen") + "\nAb wann ungefähr: \nWie lange: " + tageText(PLAN.tage) + "\nWovon will ich leben: " + (WOVON[PLAN.wovon] || "noch offen") + "\n" + partnerZeile();
$("#vm-mail").setAttribute("href", "mailto:" + MAIL + "?subject=" + encodeURIComponent("Angebot anfragen") + "&body=" + encodeURIComponent(text));
}
[].slice.call(document.querySelectorAll("#f-bestellen .bedarf")).forEach(function(x){ x.addEventListener("change", summe); });
$$("dialog form").forEach(function(f){ f.addEventListener("submit", function(e){ e.preventDefault(); }); });
var daumen = $("#daumen"), fussEl = $(".fuss"), daumenBreit = matchMedia("(max-width: 1100px)"), RECHT_SEITEN = [];
var knopfImBild = [], bandImBild = [], fahrtVorbei = false, daumenUeber = 0;
function daumenSetzen(){
if (!daumen) return;
var an = daumenBreit.matches && aktiveSeite !== null && RECHT_SEITEN.indexOf(aktiveSeite) < 0 && !document.querySelector("dialog[open]") &&
!(menu && menu.classList.contains("offen")) && !knopfImBild.length && !bandImBild.length && (aktiveSeite !== "start" || fahrtVorbei);
if (an !== daumen.classList.contains("an")) daumen.classList.toggle("an", an);
}
function merken(liste, el, drin){ var i = liste.indexOf(el); if (drin && i < 0) liste.push(el); if (!drin && i > -1) liste.splice(i, 1); }
if ("IntersectionObserver" in window) {
var knopfBlick = new IntersectionObserver(function(es){ es.forEach(function(e){ merken(knopfImBild, e.target, e.isIntersecting && e.intersectionRatio > .98); }); daumenSetzen(); }, { rootMargin: "-64px 0px 0px 0px", threshold: [0, .5, .99, 1] });
$$("[data-daumen-aus]").forEach(function(el){ knopfBlick.observe(el); });
var bandBlick = new IntersectionObserver(function(es){ es.forEach(function(e){ merken(bandImBild, e.target, e.isIntersecting); }); daumenSetzen(); }, { rootMargin: "-85% 0px 80px 0px" });
[$(".buehne-recht")].forEach(function(el){ if (el) bandBlick.observe(el); });
}
if (daumenBreit.addEventListener) daumenBreit.addEventListener("change", daumenSetzen);
var schalter = $("#ruhig-schalter");
function schalterText(){
if (systemRuhig.matches) { schalter.hidden = true; return; }
schalter.hidden = false;
var an = html.classList.contains("ruhig-wahl"); schalter.setAttribute("aria-pressed", String(an)); schalter.textContent = an ? "Bewegung wieder einschalten" : "Bewegung reduzieren"; }
schalter.addEventListener("click", function(){
var an = !html.classList.contains("ruhig-wahl");
var vor = schalter.getBoundingClientRect().top;
html.classList.add("umschalten");
html.classList.toggle("ruhig-wahl", an);
try { if (an) localStorage.setItem("wfp-ruhig", "1"); else localStorage.removeItem("wfp-ruhig"); } catch (e) {}
schalterText(); buehneModus();
var dy = schalter.getBoundingClientRect().top - vor;
if (Math.abs(dy) > .5) { sprungJetzt = true; window.scrollBy(0, dy); anfordern(); }
void document.body.offsetHeight; html.classList.remove("umschalten");
});
schalterText();
if (systemRuhig.addEventListener) systemRuhig.addEventListener("change", function(){ schalterText(); buehneModus(); });
var weg = $("#held-weg"), buehne = $("#held"), bildBox = $("#held-bild"), licht = $("#schirm-licht"), desk = $("#desktop"), halt = $("#desk-halt"), rechtsLeiste = $(".buehne-recht");
function h3(w, h, q){
var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
var sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, n = dx1 * dy2 - dx2 * dy1;
var g = (sx * dy2 - dx2 * sy) / n, k = (dx1 * sy - sx * dy1) / n;
return [(x1 - x0 + g * x1) / w, (x3 - x0 + k * x3) / h, x0, (y1 - y0 + g * y1) / w, (y3 - y0 + k * y3) / h, y0, g / w, k / h, 1];
}
function css3(m){ return "matrix3d(" + [m[0], m[3], 0, m[6], m[1], m[4], 0, m[7], 0, 0, 1, 0, m[2], m[5], 0, m[8]].map(function(x){ return +x.toPrecision(9); }).join(",") + ")"; }
function inv3(m){
var a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5], g = m[6], h = m[7], i = m[8], A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = a * A + b * B + c * C;
return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map(function(x){ return x / D; });
}
function mul3(p, q){ var r = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r.push(p[3 * i] * q[j] + p[3 * i + 1] * q[3 + j] + p[3 * i + 2] * q[6 + j]); return r; }
var heroText = $("#held-text"), heldOben = $("#held-oben"), schleier = $("#held-schleier"), weichBild = $("#held-weich"), leisteKi = $("#leiste-ki");
var SCHIRM = {
quer: { r: 16 / 9, ecken: [[.52969, .47060], [.77656, .47060], [.77734, .74352], [.52891, .74352]], rund: .02, px: .5, py: .55 },
hoch: { r: 9 / 16, ecken: [[.24861, .64167], [.66019, .64219], [.66343, .79036], [.24306, .79089]], rund: .022, px: .5, py: .62 }
};
var hochFormat = matchMedia("(max-aspect-ratio: 5/4)");
var mass = null, angefordert = false, zuKlein = false;
var pGlatt = null, letzteZeit = 0, TAU = 45, sprungJetzt = false; // Glätter nur für die Kamerafahrt
var TEXT_ENDE = .22, ZOOM_VON = .08, ZOOM_BIS = .78;
function zoomBei(p){ return weich(abschnitt(p, ZOOM_VON, ZOOM_BIS)); }
function schirmImBild(){
var s = hochFormat.matches ? SCHIRM.hoch : SCHIRM.quer;
var bw = bildBox.clientWidth, bh = bildBox.clientHeight;
var rw, rh;
if (bw / bh > s.r) { rw = bw; rh = bw / s.r; } else { rh = bh; rw = bh * s.r; }
var ox = (bw - rw) * s.px, oy = (bh - rh) * s.py;
var xs = s.ecken.map(function(e){ return e[0]; }), ys = s.ecken.map(function(e){ return e[1]; });
var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
return {
x: ox + x0 * rw, y: oy + y0 * rh, w: (x1 - x0) * rw, h: (y1 - y0) * rh,
q: s.ecken.map(function(e){ return [(e[0] - x0) / (x1 - x0), (e[1] - y0) / (y1 - y0)]; }),
rund: s.rund
};
}
function vieleck(pts, r){
var aus = [];
for (var i = 0; i < 4; i++) {
var c = pts[i], a = pts[(i + 3) % 4], b = pts[(i + 1) % 4];
var la = Math.hypot(a[0] - c[0], a[1] - c[1]) || 1, lb = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1;
var ra = Math.min(r, la / 2), rb = Math.min(r, lb / 2);
var p0 = [c[0] + (a[0] - c[0]) * ra / la, c[1] + (a[1] - c[1]) * ra / la], p2 = [c[0] + (b[0] - c[0]) * rb / lb, c[1] + (b[1] - c[1]) * rb / lb];
for (var t = 0; t <= 1.001; t += .25) {
var u = 1 - t;
aus.push((u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0]).toFixed(1) + "px " + (u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]).toFixed(1) + "px");
}
}
return "polygon(" + aus.join(",") + ")";
}
function eckenAuf(q, links, oben, breite, hoehe, flach){
var ziel = [[0, 0], [1, 0], [1, 1], [0, 1]];
return q.map(function(e, i){
var fx = e[0] + (ziel[i][0] - e[0]) * flach, fy = e[1] + (ziel[i][1] - e[1]) * flach;
return [links + fx * breite, oben + fy * hoehe];
});
}
function buehneModus(){
var bewegt = !ruhig();
html.classList.toggle("bewegt", bewegt);
html.classList.toggle("zoom", bewegt && !zuKlein);
if (!html.classList.contains("zoom")) {
[bildBox, desk, halt, heroText, schleier, weichBild, leisteKi].filter(Boolean).forEach(function(el){ el.style.transform = ""; el.style.opacity = ""; el.style.clipPath = ""; el.style.visibility = ""; });
if (desk) {   // live gibt es Bildschirm und Planer nur auf der Startseite
licht.style.removeProperty("--wort-o"); desk.style.borderRadius = "";
desk.classList.remove("bereit");
desk.style.paddingTop = ""; $("#planer .koffer").style.minHeight = "";
buehne.classList.remove("durchsicht");
}
mass = null;
hgDurch = false;
}
if (!bewegt) passZuruecksetzen();
tagModus();
buehneMessen();
hgMessen(true);
markeSetzen(true);
anfordern();
}
function spalteSetzen(r){
if (hochFormat.matches) { buehne.style.removeProperty("--spalte"); buehne.style.removeProperty("--spalte-ende"); return; }
var rem = parseFloat(getComputedStyle(html).fontSize) || 16;
var links = Math.max(klemm(.04 * innerWidth, 16, 48), (innerWidth - 1180) / 2);   // wie --held-links im CSS (13.11.)
var spalte = klemm(r.x - links - 32, 18 * rem, 34 * rem);
buehne.style.setProperty("--spalte", spalte.toFixed(1) + "px");
buehne.style.setProperty("--spalte-ende", (links + spalte).toFixed(1) + "px");
}
function engPruefen(r){
buehne.classList.remove("eng", "enger");
var cs = getComputedStyle(heroText), platz = heroText.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
function zuGross(){
return hochFormat.matches ? heroText.offsetTop + heldOben.offsetTop + heldOben.offsetHeight > r.y - 12 : heldOben.offsetHeight > platz;
}
if (zuGross()) { buehne.classList.add("eng"); if (zuGross()) buehne.classList.add("enger"); }
}
function buehneMessen(){
if (!$("#start").classList.contains("aktiv")) return;
tagMessen();
passMessen();
var zoom = html.classList.contains("zoom");
bildBox.style.transform = "none";
var r = schirmImBild();
spalteSetzen(r);
engPruefen(r);
r = schirmImBild();
licht.style.left = r.x + "px"; licht.style.top = r.y + "px"; licht.style.width = r.w + "px"; licht.style.height = r.h + "px";
licht.style.clipPath = vieleck(eckenAuf(r.q, 0, 0, r.w, r.h, 0), r.rund * r.w);
if (!zoom) { mass = null; return; }
mass = { vw: buehne.clientWidth, vh: buehne.clientHeight, cx: r.x + r.w / 2, cy: r.y + r.h / 2, rx: r.x, ry: r.y, w: r.w, h: r.h, q: r.q, rund: r.rund, hoch: hochFormat.matches, strecke: weg.offsetHeight - buehne.offsetHeight };
mass.sEnde = Math.max(mass.vw / mass.w, mass.vh / mass.h) * 1.04;
desk.style.borderRadius = (mass.rund * mass.vw).toFixed(1) + "px";
pGlatt = null; // erste Messung: sofort setzen
var planerEl = $("#planer"); planerEl.classList.remove("ohne-extras");
var planerHoehe = planerReservieren();
if (planerHoehe > desk.clientHeight + 2) { planerEl.classList.add("ohne-extras"); planerHoehe = planerReservieren(); }
if (planerHoehe > desk.clientHeight + 2 || heldOben.scrollHeight > buehne.clientHeight + 2) { zuKlein = true; buehneModus(); return; }
zeichnen();
}
function zeichnen(){
angefordert = false;
var startAktiv = $("#start").classList.contains("aktiv");
var wegBox = startAktiv ? weg.getBoundingClientRect() : null;
var heldTop = (mass && startAktiv && html.classList.contains("zoom")) ? wegBox.top : null;
var passLage = passLesen(), tagLage = tagLesen(), kofferLage = streckeLesen(kofferAbschnitt, .85), clubLage = streckeLesen(clubAbschnitt, .9);
var jetzt = performance.now(), hoehe = innerHeight, fussOben = daumenBreit.matches ? fussEl.getBoundingClientRect().top : hoehe;
var hgY = scrollY, leisteBox = startAktiv ? rechtsLeiste.getBoundingClientRect() : null;
var leisteImBild = !!leisteBox && leisteBox.bottom > 0 && leisteBox.top < hoehe;
passZeichnen(passLage, jetzt);
tagZeichnen(tagLage, jetzt);
kofferZeichnen(kofferLage);
clubZeichnen(clubLage);
var vorbei = !!wegBox && wegBox.bottom < hoehe - 1;
if (vorbei !== fahrtVorbei) { fahrtVorbei = vorbei; daumenSetzen(); }
var ueber = Math.max(0, Math.round(hoehe - fussOben));
if (ueber !== daumenUeber) { daumenUeber = ueber; daumen.style.setProperty("--ueber-fuss", ueber + "px"); }
if (heldTop === null) { hgNachFahrt(null, false, hgY, jetzt, leisteImBild); return; }
var m = mass;
var pZiel = m.strecke > 0 ? klemm(-heldTop / m.strecke, 0, 1) : 0;
var dt = Math.min(100, jetzt - letzteZeit); letzteZeit = jetzt; // 13.11.: 100 statt 20 ms, sonst Zeitlupe bei langsamen Bildern
if (pGlatt === null || sprungJetzt) { pGlatt = pZiel; sprungJetzt = false; }
else { var grenze = Math.abs(pZiel - pGlatt) > .3 ? dt / 280 : Infinity; pGlatt += klemm((pZiel - pGlatt) * (1 - Math.exp(-dt / TAU)), -grenze, grenze); } // Höchsttempo nur bei echten Sprüngen
if (Math.abs(pZiel - pGlatt) > .0005) anfordern(); else pGlatt = pZiel;
var p = pGlatt;
var t = abschnitt(p, 0, TEXT_ENDE);
heroText.style.opacity = (1 - t).toFixed(3);
heroText.style.transform = t > 0 ? "translateY(" + (-24 * t).toFixed(1) + "px)" : "";
heroText.style.visibility = t >= 1 ? "hidden" : "";
schleier.style.opacity = (1 - t).toFixed(3);
var z = zoomBei(p);
var s = Math.pow(m.sEnde, z);
var cx = m.cx + (m.vw / 2 - m.cx) * z, cy = m.cy + (m.vh / 2 - m.cy) * z;
var tx = cx - s * m.cx, ty = cy - s * m.cy;
bildBox.style.transform = "translate(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
weichBild.style.opacity = abschnitt(z, .30, .70).toFixed(3);
var w = m.w * s, h = m.h * s, deckt;
if (!m.hoch) {
var k = Math.min(1, w / m.vw);
var li = tx + s * m.rx, ob = ty + s * m.ry, fl = abschnitt(z, .55, .97);
var Hm = h3(m.vw, m.vh, eckenAuf(m.q, li, ob, w, h, fl));
desk.style.transform = css3(Hm);
halt.style.transform = css3(mul3(inv3(Hm), [k, 0, cx - k * m.vw / 2, 0, k, cy - k * m.vh / 2, 0, 0, 1]));
var oben = Math.max(0, m.vh / 2 - h / (2 * k)), seite = Math.max(0, m.vw / 2 - w / (2 * k));
desk.style.opacity = "1";
deckt = k >= 1 && oben <= .5 && seite <= .5 && Math.abs(cx - m.vw / 2) < .5 && Math.abs(cy - m.vh / 2) < .5;
} else {
var li = tx + s * m.rx, ob = ty + s * m.ry;
var Hh = h3(m.vw, m.vh, eckenAuf(m.q, li, ob, w, h, abschnitt(z, .55, .97)));
desk.style.transform = css3(Hh);
halt.style.transform = css3(inv3(Hh));
desk.style.opacity = abschnitt(z, .78, .94).toFixed(3);
deckt = abschnitt(z, .78, .94) >= 1 && li <= 0 && ob <= 0 && li + w >= m.vw && ob + h >= m.vh;
licht.style.setProperty("--wort-o", (1 - abschnitt(z, .45, .74)).toFixed(3));
}
desk.classList.toggle("bereit", z > .97);
hgNachFahrt(z, deckt, hgY, jetzt, leisteImBild);
}
if (desk) desk.addEventListener("focusin", function(){
if (!html.classList.contains("zoom")) return;
setTimeout(function(){
var oben = weg.getBoundingClientRect().top + scrollY, strecke = weg.offsetHeight - buehne.offsetHeight;
var p = strecke > 0 ? (scrollY - oben) / strecke : 1;
if (zoomBei(p) < .97) { sprungJetzt = true; window.scrollTo(0, oben + .97 * strecke); anfordern(); }
}, 0);
});
document.addEventListener("keydown", function(e){
if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !mass || aktiveSeite !== "start" || !html.classList.contains("zoom")) return;
var vor = (e.key === " " && !e.shiftKey) || e.key === "PageDown", zurueck = (e.key === " " && e.shiftKey) || e.key === "PageUp";
if (!vor && !zurueck) return;
var t = e.target;
if ((t && t.closest && t.closest("input, textarea, select, button, summary, [contenteditable], [role=slider], [role=radio], [role=tab]")) || $("dialog[open]") || (menu && menu.classList.contains("offen"))) return;
var ende = Math.round(weg.getBoundingClientRect().top + scrollY + mass.strecke), y = scrollY;
if (vor && y < ende - 2) { e.preventDefault(); window.scrollTo({ top: ende, behavior: "smooth" }); }
else if (zurueck && y > ende + 2 && y < ende + .95 * innerHeight) { e.preventDefault(); window.scrollTo({ top: ende, behavior: "smooth" }); }
});
var PLAN = { wohin: "offen", tage: 90, wovon: "offen" };
var STAEDTE = { tha: ["Thailand", "Thailand"], vnm: ["Vietnam", "Vietnam"], idn: ["Indonesien", "Indonesien"], mys: ["Malaysia", "Malaysia"], phl: ["Philippinen", "Philippinen"], sgp: ["Singapur", "Singapur"] };
var WOVON = { angestellt: "Angestellt (remote)", freelancer: "Freelancer", vorort: "Vor Ort" };
var PARTNER = (function(){
var c = "";
try { var q = new URLSearchParams(location.search); c = (q.get("partner") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40); } catch (e) {}
if (c) document.addEventListener("click", function(e){
var a = e.target.closest && e.target.closest("a[href]");
if (!a || a.origin !== location.origin || a.pathname === location.pathname) return;
try { var u = new URL(a.href); u.searchParams.set("partner", c); a.href = u.href; } catch (e2) {}
}, true);
return c;
})();
function partnerZeile(){ return PARTNER ? "\nEmpfohlen von: " + PARTNER + "\n" : ""; }
var WOVON_WEG = ["angestellt", "freelancer", "vorort"];
var JOB = {
angestellt: ["Job", "#jobs/angestellt", "Stellen im Stellenpool. Das muss die Firma erlauben und auch das Land."],
freelancer: ["Aufträge", "#jobs/freelancer", "Aufträge für Freelancer im Stellenpool."],
vorort: ["Arbeit vor Ort", "#jobs/vorort", "Dafür brauchst du eine Arbeitserlaubnis des Landes."],
offen: ["Job", "#jobs", "Angestellt im Homeoffice, als Freelancer oder direkt vor Ort."]
};
var MAIL = "info@workfromparadise.de";
var KONTAKT = { whatsapp: "", termin: "https://cal.com/workfromparadise/erstgespraech" };
var egPlanText = "";
function posten(name){ return $('.posten[data-posten="' + name + '"]'); }
function einreise(){
var t = PLAN.tage, tt = tageText(t), stadt = STAEDTE[PLAN.wohin];
if (!stadt) {
var soa = LAENDER.filter(function(l){ return l[1] === "Südostasien"; });
var n = soa.filter(function(l){ return l[2] < 0 || l[2] >= t; }).length;
return { satz: n ? "Als Tourist bleibst du " + tt + " in " + n + " von " + soa.length + " Ländern Südostasiens ohne Visum. Für länger gibt es eigene Wege." : "So lange bleibst du mit einem eigenen Visum. Welche Wege es dafür gibt, zeigen wir dir in der Beratung.", land: null };
}
var l = LAENDER.filter(function(x){ return x[0] === stadt[1]; })[0], o = l[2];
var regel = l[3].replace(/^Nein,\s*/, ""); regel = regel.charAt(0).toUpperCase() + regel.slice(1);
var satz = o > 0 ? (t <= o ? "Für " + tt + " kommst du in " + l[0] + " ohne Visum aus. Regel: " + regel + "." : "Ohne Visum: " + regel + ". Für " + tt + " gibt es in " + l[0] + " eigene Wege, die zeigen wir dir in der Beratung.") : l[0] + ": mit Visum. " + regel + ".";
return { satz: satz, land: l };
}
function wechseln(el, inhalt, animiert){
if (el._inhalt === inhalt) return;
el._inhalt = inhalt;
var von = 1;
if (el._lauf) { von = +getComputedStyle(el).opacity; el._lauf.cancel(); el._lauf = null; }
if (!animiert || ruhig() || !el.animate) { el.innerHTML = inhalt; return; }
var aus = el._lauf = el.animate([{ opacity: von, filter: "blur(" + (2 * (1 - von)).toFixed(2) + "px)" }, { opacity: 0, filter: "blur(2px)" }], { duration: Math.max(40, Math.round(120 * von)), easing: "ease-out", fill: "forwards" });
aus.onfinish = function(){
if (el._lauf !== aus) return;
el.innerHTML = el._inhalt;
var ein = el._lauf = el.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: 200, easing: "ease-out" });
aus.cancel();
ein.onfinish = function(){ if (el._lauf === ein) el._lauf = null; };
};
}
var tafel = $(".koffer .tafel"), tafelLauf = 0, TAFEL_ABC = "ABCDEFGHIJKLMNOPRSTUVWXYZ";
function tafelSchreiben(text){
if (tafel.children.length !== 3) tafel.innerHTML = '<span class="zeichen"></span><span class="zeichen"></span><span class="zeichen"></span>';
for (var i = 0; i < 3; i++) tafel.children[i].textContent = text.charAt(i);
}
var tafelSchluss = 0;
function tafelSetzen(ziel, animiert){
cancelAnimationFrame(tafelLauf); tafelLauf = 0; clearTimeout(tafelSchluss);
if (!animiert || ruhig() || tafel.textContent === ziel) { tafelSchreiben(ziel); return; }
var t0 = performance.now();
tafelSchluss = setTimeout(function(){ cancelAnimationFrame(tafelLauf); tafelLauf = 0; tafelSchreiben(ziel); }, 270);
function schritt(){
var t = performance.now() - t0, text = "", fertig = true;
for (var i = 0; i < 3; i++) {
var k = Math.floor((t - 30 * i) / 45);
if (k >= 4) text += ziel.charAt(i);
else { fertig = false; text += k < 0 ? tafel.children[i].textContent : TAFEL_ABC.charAt((Math.random() * TAFEL_ABC.length) | 0); }
}
tafelSchreiben(text);
if (fertig) { tafelLauf = 0; clearTimeout(tafelSchluss); } else tafelLauf = requestAnimationFrame(schritt);
}
tafelLauf = requestAnimationFrame(schritt);
}
function planZeichnen(ansagen, vonWegen, animiert){
var e = einreise(), stadt = STAEDTE[PLAN.wohin], pe = posten("einreise");
if (pe) {
$(".posten-titel", pe).setAttribute("href", adresse("#karte/" + PLAN.tage));
wechseln($(".posten-satz", pe), esc(e.satz) + (e.land ? ' <a class="textlink quelle" href="' + esc(e.land[4]) + '" target="_blank" rel="noopener">Quelle: Auswärtiges Amt, Stand ' + esc(e.land[5]) + '</a>' : ""), animiert);
var job = JOB[PLAN.wovon], pj = posten("job"), tj = $(".posten-titel", pj);
wechseln(tj, esc(job[0]), animiert); tj.setAttribute("href", adresse(job[1])); wechseln($(".posten-satz", pj), esc(job[2]), animiert);
wechseln($(".posten-satz", posten("wohnung")), "Welche Viertel zu dir passen und wo du suchst. Wo wir einen Makler kennen, stellen wir den Kontakt her.", animiert);
posten("gruendung").classList.toggle("hervor", PLAN.wovon === "freelancer");
tafelSetzen(stadt ? PLAN.wohin.toUpperCase() : "SOA", animiert); // 13.11.: „SOA“ statt Platzhalter-Strichen
if (ansagen) $("#planer-ansage").textContent = e.satz;
if (!vonWegen && WOVON_WEG.indexOf(PLAN.wovon) > -1) wegSetzen(WOVON_WEG.indexOf(PLAN.wovon), "planer");
}
var teile = [];
if (stadt) teile.push(stadt[0]);
teile.push(tageText(PLAN.tage));
if (WOVON[PLAN.wovon]) teile.push(WOVON[PLAN.wovon]);
var dp = $("#dein-plan");
dp.hidden = !(stadt || WOVON[PLAN.wovon]);
dp.textContent = "Dein Plan: " + teile.join(" · ");
var text = "Wohin: " + (stadt ? stadt[0] : "noch offen") + "\nWie lange: " + tageText(PLAN.tage) + "\nWovon: " + (WOVON[PLAN.wovon] || "noch offen") + "\n" + partnerZeile();
egPlanText = text; egBauen();
}
function egWahl(id){ var b = $("#" + id + ' .wahl[aria-checked="true"]'); return b ? b.getAttribute("data-wert") : ""; }
function egBauen(){
var mail = $("#eg-mail"); if (!mail) return;
var tag = egWahl("eg-tag"), wunsch = [tag, egWahl("eg-zeit") + (tag === "an einem späteren Tag" ? "" : " (deutsche Zeit)"), egWahl("eg-weg")].filter(Boolean).join(", ");
var text = "Hallo, ich möchte ein kostenloses Erstgespräch.\nWunschtermin: " + wunsch + "\n" + (egPlanText ? "\n" + egPlanText : "");
mail.setAttribute("href", "mailto:" + MAIL + "?subject=" + encodeURIComponent("Erstgespräch: " + (tag || "Work From Paradise")) + "&body=" + encodeURIComponent(text));
var wa = $("#eg-wa");
if (wa && KONTAKT.whatsapp) { wa.hidden = false; wa.setAttribute("href", "https://wa.me/" + KONTAKT.whatsapp + "?text=" + encodeURIComponent(text)); mail.classList.add("zweit"); }
}
(function(){
var reihe = $("#eg-tag"), fenster = $("#f-erstgespraech"); if (!reihe || !fenster) return;
if (KONTAKT.termin) { var bu = $("#eg-buchen"); bu.hidden = false; bu.setAttribute("href", KONTAKT.termin); $("#eg-wunsch").hidden = true; $("#eg-mail").classList.add("zweit"); }
var WT = ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."], d = new Date(), n = 0;
function knopf(text, wert, an){ var b = document.createElement("button"); b.type = "button"; b.className = "wahl"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(an)); b.tabIndex = an ? 0 : -1; b.setAttribute("data-wert", wert); b.textContent = text; reihe.appendChild(b); }
while (n < 6) { d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue; var t = WT[d.getDay()] + " " + d.getDate() + "." + (d.getMonth() + 1) + "."; knopf(t, t, n === 0); n++; }
knopf("Später", "an einem späteren Tag", false);
fenster.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".eg-frage .wahl"); if (!b) return; gruppeWaehlen(b.parentNode, b); egBauen(); });
fenster.addEventListener("keydown", function(e){ var b = e.target.closest && e.target.closest(".eg-frage .wahl"); if (!b) return; var alle = [].slice.call(b.parentNode.querySelectorAll(".wahl")), j = pfeilZiel(e, alle.indexOf(b), alle.length); if (j < 0) return; e.preventDefault(); gruppeWaehlen(b.parentNode, alle[j]); alle[j].focus(); egBauen(); });
egBauen();
})();
function gruppeWaehlen(gruppe, b){ $$(".wahl", gruppe).forEach(function(x){ var an = x === b; x.setAttribute("aria-checked", String(an)); x.tabIndex = an ? 0 : -1; }); }
function pfeilZiel(e, i, n){ var j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1 + n, ArrowUp: i - 1 + n, Home: 0, End: n - 1 }[e.key]; return j === undefined ? -1 : j % n; }
$$(".planer .frage").forEach(function(gruppe){
var knoepfe = $$(".wahl", gruppe);
function waehle(b){
gruppeWaehlen(gruppe, b);
var d = b.dataset;
if (d.wohin) PLAN.wohin = d.wohin; else if (d.tage) PLAN.tage = +d.tage; else if (d.wovon) PLAN.wovon = d.wovon;
planZeichnen(true, false, true);
}
knoepfe.forEach(function(b, i){
b.addEventListener("click", function(){ waehle(b); });
b.addEventListener("keydown", function(e){
var j = pfeilZiel(e, i, knoepfe.length); if (j < 0) return;
e.preventDefault(); knoepfe[j].focus({ preventScroll: true }); waehle(knoepfe[j]);
if (gruppe.scrollWidth > gruppe.clientWidth + 1) {
var r = knoepfe[j].getBoundingClientRect(), g = gruppe.getBoundingClientRect(), rand = parseFloat(getComputedStyle(gruppe).scrollPaddingLeft) || 16, dx = 0;
if (r.left < g.left + rand) dx = r.left - g.left - rand; else if (r.right > g.right - rand) dx = r.right - g.right + rand;
if (dx) { gruppe.style.scrollSnapType = "none"; gruppe.scrollBy({ left: dx, behavior: "auto" }); requestAnimationFrame(function(){ gruppe.style.scrollSnapType = ""; }); }
}
});
});
});
function planerWovon(key){
var g = $('.planer .frage[aria-labelledby="fr-wovon"]'), b = g && $('[data-wovon="' + key + '"]', g);
if (!b || PLAN.wovon === key) return;
gruppeWaehlen(g, b); PLAN.wovon = key; planZeichnen(false, true, true);
}
(function(){
var knopf = $("#eg-kopieren"), adresse = $("#eg-adresse"), timer;
if (!knopf || !adresse) return;
function markieren(){ var r = document.createRange(); r.selectNodeContents(adresse); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
function kopiert(){ knopf.textContent = "Kopiert"; clearTimeout(timer); timer = setTimeout(function(){ knopf.textContent = "Adresse kopieren"; }, 2000); }
knopf.addEventListener("click", function(){
try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(adresse.textContent.trim()).then(kopiert, markieren); return; } } catch (e) {}
markieren();
});
})();
var wegeTabs = $$("#wege [role=tab]"), wegPanels = $$("#wege .weg-panel"), streifen = $$("#wege .streifen"), streifenBox = $("#wege .wege-streifen"), tabMarke = $("#wege .tab-marke");
if (streifenBox) {
streifenBox.setAttribute("role", "region"); streifenBox.setAttribute("aria-label", "Fotos zu den drei Wegen");
var streifenSchmal = matchMedia("(max-width: 899px)");
var streifenTab = function(){ streifenBox.tabIndex = streifenSchmal.matches ? 0 : -1; };
streifenTab(); if (streifenSchmal.addEventListener) streifenSchmal.addEventListener("change", streifenTab);
}
var aktiverWeg = 0, stempelAnim = null, hoverTimer = null, karussellZiel = -1, karussellTimer = null;
var schmal = matchMedia("(max-width: 899px)"), feinZeiger = matchMedia("(hover: hover) and (pointer: fine)");
function markeSetzen(sofort){
var t = wegeTabs[aktiverWeg];
if (!t || !tabMarke || !t.offsetWidth) return;
if (sofort) tabMarke.style.transition = "none";
tabMarke.style.width = t.offsetWidth + "px"; tabMarke.style.height = t.offsetHeight + "px";
tabMarke.style.transform = "translate(" + t.offsetLeft + "px," + t.offsetTop + "px)";
if (sofort) { void tabMarke.offsetWidth; tabMarke.style.transition = ""; }
}
function stempelLanden(i){
if (stempelAnim) { stempelAnim.cancel(); stempelAnim = null; }
var s = $(".weg-stempel", streifen[i]);
if (ruhig() || !s || !s.animate) return;
stempelAnim = s.animate([{ opacity: 0, scale: "1.14" }, { opacity: 1, scale: ".985", offset: .6 }, { opacity: 1, scale: "1" }], { duration: 240, delay: 120, easing: "ease-out", fill: "backwards" });
}
function karussellZu(i){
var s = streifen[i]; if (!s || !streifenBox) return;
karussellZiel = i; clearTimeout(karussellTimer); karussellTimer = setTimeout(function(){ karussellZiel = -1; }, 800);
streifenBox.scrollTo({ left: s.offsetLeft - (streifenBox.clientWidth - s.offsetWidth) / 2, behavior: ruhig() ? "auto" : "smooth" });
}
function wegSetzen(i, art){
var neu = i !== aktiverWeg;
aktiverWeg = i;
wegeTabs.forEach(function(t, j){ var an = j === i; t.setAttribute("aria-selected", String(an)); t.tabIndex = an ? 0 : -1; });
wegPanels.forEach(function(p, j){ var an = j === i; p.classList.toggle("aktiv", an); p.inert = !an; });
streifen.forEach(function(s, j){ s.classList.toggle("aktiv", j === i); streifenBox.style.setProperty("--s" + j, j === i ? "3fr" : "1fr"); });
markeSetzen(art === "start");
if (neu) stempelLanden(i);
if (typeof hgRegie !== "undefined") hgRegie.gruppe("wege", i);
if (schmal.matches && art !== "wisch" && art !== "start") karussellZu(i);
if (art === "tab" || art === "streifen" || art === "wisch") planerWovon(WOVON_WEG[i]);
}
wegeTabs.forEach(function(t, i){
t.addEventListener("click", function(){ wegSetzen(i, "tab"); });
t.addEventListener("keydown", function(e){ var j = pfeilZiel(e, i, wegeTabs.length); if (j < 0) return; e.preventDefault(); wegeTabs[j].focus(); wegSetzen(j, "tab"); });
});
streifen.forEach(function(s, i){
s.addEventListener("click", function(){ clearTimeout(hoverTimer); wegSetzen(i, "streifen"); });
s.addEventListener("pointerenter", function(e){
if (e.pointerType !== "mouse" || !feinZeiger.matches || schmal.matches) return;
clearTimeout(hoverTimer); hoverTimer = setTimeout(function(){ if (i !== aktiverWeg) wegSetzen(i, "hover"); }, 120);
});
s.addEventListener("pointerleave", function(){ clearTimeout(hoverTimer); });
});
if ("IntersectionObserver" in window && streifenBox) {
var anteile = streifen.map(function(){ return 0; });
var karussellBlick = new IntersectionObserver(function(eintraege){
eintraege.forEach(function(e){ anteile[+e.target.dataset.i] = e.intersectionRatio; });
if (!schmal.matches) return;
var best = 0; anteile.forEach(function(a, j){ if (a > anteile[best]) best = j; });
if (anteile[best] < .6) return;
if (karussellZiel > -1) { if (best === karussellZiel) karussellZiel = -1; return; }
if (best !== aktiverWeg) wegSetzen(best, "wisch");
}, { root: streifenBox, threshold: [0, .3, .6, .8, 1] });
streifen.forEach(function(s){ karussellBlick.observe(s); });
}
var PASS_3D = true;
if (!PASS_3D || /[?&]pass=flach\b/.test(location.search) || !(window.CSS && CSS.supports && CSS.supports("transform-style", "preserve-3d"))) html.classList.add("pass-flach");
var passAbschnitt = $("#stufen"), passSzene = $("#stufen .pass-szene"), passBuch = $("#pass-buch"), passRechts = $("#pass-buch .pass-rechts"), passDeckel = $("#pass-buch .pass-deckel");
var passLichtVorn = $("#pass-buch .deckel-vorn .deckel-licht"), passLichtInnen = $("#pass-buch .deckel-innen .deckel-licht"), passGlanz = $("#pass-buch .glanz");
var passSchatten = $("#pass-buch .deckel-schatten"), passWurf = $("#pass-buch .pass-wurf"), passKontaktL = $("#pass-buch .pass-kontakt-links");
var passReihe = $("#pass-buch .stempel-reihe"), passZeile = $("#pass-buch .pass-zeile"), passListeZiel = $("#stufen .pass-liste-ziel"), passSchmuck = null;
var passStempel = [], passGezeichnet = -1;
var breitPass = matchMedia("(min-width: 900px)");
function passStempelSetzen(){
passStempel = $$(passSchmuck ? ".stempel-schmuck .tinte" : ".stempel-reihe .tinte", passBuch);
passStempel.forEach(function(s){ s._r = parseFloat(s.style.getPropertyValue("--r")) || 0; });
passGezeichnet = -1;
}
passStempelSetzen();
function passLesen(){
if (!passBuch || !html.classList.contains("bewegt") || !$("#start").classList.contains("aktiv")) return null;
if (!passGeo) passMessen();
var a = passAbschnitt.getBoundingClientRect();
return { aTop: a.top, aBottom: a.bottom, vh: innerHeight, breit: breitPass.matches, nah: a.bottom > -innerHeight && a.top < 2 * innerHeight };
}
var PASS_KLEBEN = .13, passGeo = null, passGlatt = null, passZeit = 0, passRaster = $("#stufen .pass-raster");
function passMessen(){
passGeo = null;
if (!passBuch || !html.classList.contains("bewegt") || !$("#start").classList.contains("aktiv") || !passRechts.offsetHeight) { if (passAbschnitt) passAbschnitt.classList.remove("kleben"); return; }
var war = passAbschnitt.classList.contains("kleben");
if (war) passAbschnitt.classList.remove("kleben");
var a = passAbschnitt.getBoundingClientRect(), r = passRaster.getBoundingClientRect(), sz = passSzene.getBoundingClientRect();
var innen = sz.top + passBuch.offsetTop + passRechts.offsetTop, H = passRechts.offsetHeight;
var vh = (typeof hgGrob !== "undefined" && hgGrob) ? hgHoehe() : innerHeight, unten = daumenBreit.matches ? 76 : 0, sicht = vh - unten, kopfH = ($(".kopf") || {}).offsetHeight || 64;
var T0 = sicht - H - 24, Tk = kopfH + 16, frei = T0 - Tk;
var kleben = frei >= 0 && !passAbschnitt.classList.contains("pass-liste");
var S = kleben ? Math.round(PASS_KLEBEN * vh) : 0;
passGeo = { off: innen - a.top, H: H, T0: T0, Tk: Tk, S: S, alt: !kleben, sicht: sicht };
if (kleben) {
passAbschnitt.style.setProperty("--pass-oben", (Tk - (innen - r.top)).toFixed(1) + "px");
passAbschnitt.style.setProperty("--pass-kleben", S + "px");
passAbschnitt.classList.add("kleben");
}
passGlatt = null; passGezeichnet = -1;
}
function passFortschrittAlt(T, l){
var g = passGeo, sicht = g.sicht, T0 = sicht * .75;
var Tv = Math.min(sicht - .7 * g.H, T0 - .12 * l.vh);
var Te = Math.min(sicht - 24 - g.H, Tv - .25 * l.vh);
if (T >= T0) return 0;
if (T >= Tv) return .275 * (T0 - T) / (T0 - Tv);
if (T >= Te) return .275 + .605 * (Tv - T) / (Tv - Te);
return Math.min(1, .88 + .12 * (Te - T) / (.1 * l.vh));
}
function passFortschritt(l){
var g = passGeo, T = l.aTop + g.off;   // Oberkante der Passseite ohne Kleben
if (g.alt) return passFortschrittAlt(T, l);
return klemm((g.T0 - T) / Math.max(1, g.T0 - g.Tk + g.S), 0, 1);
}
function passZeichnen(l, jetzt){
if (!l || !passGeo) return;
if (passBuch.classList.contains("pass-offen") && (l.aBottom < 0 || l.aTop > l.vh)) passBuch.classList.remove("pass-offen");
var offen = passBuch.classList.contains("pass-offen"), pZiel = offen ? 1 : passFortschritt(l);
var dt = Math.min(100, jetzt - (passZeit || jetzt)); passZeit = jetzt;
if (passGlatt === null || offen || !l.nah) passGlatt = pZiel;
else { var gP = dt / (passGlatt < .58 ? 1000 : 1600); passGlatt += klemm((pZiel - passGlatt) * (1 - Math.exp(-dt / 90)), -gP, gP); }
if (Math.abs(pZiel - passGlatt) > .0005) anfordern(); else passGlatt = pZiel;
var pP = passGlatt;
var schluessel = pP + (l.breit ? 2 : 0);
if (schluessel === passGezeichnet) return;
passGezeichnet = schluessel;
var auf = weich(abschnitt(pP, 0, .55)), th = Math.PI * auf, sn = Math.sin(th);
var x = l.breit ? -25 * (1 - auf) : 0;
if (html.classList.contains("pass-flach")) {
passBuch.style.transform = x ? "translateX(" + x.toFixed(3) + "%) rotateZ(-2deg)" : "";
passDeckel.style.transform = "scaleX(" + Math.cos(th).toFixed(4) + ")";
} else {
var kipp = 8 * (1 - auf), dreh = -5 + 3 * auf;
passBuch.style.transform = (x ? "translateX(" + x.toFixed(3) + "%) " : "") + (kipp > .0005 ? "rotateX(" + kipp.toFixed(3) + "deg) " : "") + "rotateZ(" + dreh.toFixed(3) + "deg)";
passDeckel.style.transform = "translateZ(1px) rotateY(" + (-178 * auf).toFixed(3) + "deg)";
}
passDeckel.classList.toggle("deckel-hinten", auf > .5);
passLichtVorn.style.opacity = (.28 * sn).toFixed(3);
passLichtInnen.style.opacity = (.18 * sn).toFixed(3);
passSchatten.style.opacity = (.58 * Math.pow(sn, .8)).toFixed(3);
passWurf.style.opacity = (.30 * sn).toFixed(3);
passKontaktL.style.opacity = abschnitt(auf, .7, 1).toFixed(3);
passGlanz.style.transform = "translateX(" + (-60 + 140 * auf).toFixed(1) + "%)";
passDeckel.style.visibility = (!l.breit && auf >= 1) ? "hidden" : "";
var ruck = 0;
passStempel.forEach(function(s, i){
var si = abschnitt(pP, .60 + .11 * i, .66 + .11 * i), druck = abschnitt(si, .5, .62), satt = abschnitt(si, .62, 1);
var nah = si < .5 ? weich(si / .5) : 1 - druck;
s.style.opacity = si < .5 ? "0" : (.9 * druck + .08 * druck * (1 - satt)).toFixed(3);
s.style.transform = "rotate(" + (s._r + .6 * (1 - satt)).toFixed(3) + "deg)";
var li = s.parentNode;
if (li && li._nah !== nah) { li._nah = nah; li.style.setProperty("--nah", nah.toFixed(3)); }
if (si > .45 && si < .75) ruck = Math.max(ruck, Math.sin((si - .45) / .3 * Math.PI));
});
passRechts.style.translate = ruck ? "0 " + (1.5 * ruck).toFixed(2) + "px" : "";
}
function passListePruefen(){
if (!passReihe || !passListeZiel) return;
var war = !!passSchmuck;
if (passReihe.parentNode === passListeZiel) passRechts.insertBefore(passReihe, passZeile);
var zuViel = passReihe.scrollHeight > passReihe.clientHeight + 1 || passReihe.scrollWidth > passReihe.clientWidth + 1;
if (zuViel) {
passListeZiel.appendChild(passReihe);
if (!passSchmuck) {
passSchmuck = document.createElement("div"); passSchmuck.className = "stempel-schmuck"; passSchmuck.setAttribute("aria-hidden", "true");
$$(".tinte", passReihe).forEach(function(t){ passSchmuck.appendChild(t.cloneNode(true)); });
passRechts.insertBefore(passSchmuck, passZeile);
}
} else if (passSchmuck) { passSchmuck.remove(); passSchmuck = null; }
passListeZiel.hidden = !zuViel;
passAbschnitt.classList.toggle("pass-liste", zuViel);
if (war !== zuViel) { passStempelSetzen(); if (!html.classList.contains("bewegt")) passZuruecksetzen(); }
if (passGeo || war !== zuViel) passMessen();
}
if (passBuch && "ResizeObserver" in window) {
var passRoBild = 0;
var passRo = new ResizeObserver(function(){ if (!passRoBild) passRoBild = requestAnimationFrame(function(){ passRoBild = 0; passListePruefen(); anfordern(); }); });
passRo.observe(passRechts); passRo.observe($("#stufen .pass-text"));
}
var einspaltig = matchMedia("(max-width: 860px)");
function planerReservieren(){
var koffer = $("#planer .koffer"), innen = $("#planer");
desk.style.paddingTop = ""; koffer.style.minHeight = "";
var jetzt = { wohin: PLAN.wohin, tage: PLAN.tage, wovon: PLAN.wovon };
PLAN.wohin = "tha"; PLAN.tage = 180; PLAN.wovon = "freelancer"; planZeichnen(false, true);
var kofferMax = koffer.offsetHeight, innenMax = innen.offsetHeight;
PLAN.wohin = jetzt.wohin; PLAN.tage = jetzt.tage; PLAN.wovon = jetzt.wovon; planZeichnen(false, true);
if (einspaltig.matches) koffer.style.minHeight = kofferMax + "px";
var cs = getComputedStyle(desk), oben = parseFloat(cs.paddingTop), unten = parseFloat(cs.paddingBottom);
var frei = desk.clientHeight - oben - unten - innenMax;
if (frei > 0) desk.style.paddingTop = (oben + frei / 2).toFixed(1) + "px";
return oben + unten + innenMax;
}
function passZuruecksetzen(){
if (!passBuch) return;
passBuch.classList.remove("pass-offen");
passDeckel.classList.add("deckel-hinten");
[passBuch, passDeckel, passGlanz].forEach(function(el){ el.style.transform = ""; });
passDeckel.style.visibility = ""; passRechts.style.translate = "";
[passLichtVorn, passLichtInnen, passSchatten, passWurf, passKontaktL].forEach(function(el){ el.style.opacity = ""; });
passStempel.forEach(function(s){ s.style.transform = ""; s.style.opacity = ""; if (s.parentNode) { s.parentNode.style.removeProperty("--nah"); s.parentNode._nah = undefined; } });
passGezeichnet = -1; passGlatt = null;
if (passAbschnitt) passAbschnitt.classList.remove("kleben");
}
if (passAbschnitt) passAbschnitt.addEventListener("focusin", function(){ if (html.classList.contains("bewegt")) { passBuch.classList.add("pass-offen"); passGezeichnet = -1; anfordern(); } });
var tagAbschnitt = $("#arbeitstag"), tagBuehne = $("#tag-buehne"), tagStapel = $("#tag-stapel"), tagUhr = $("#tag-uhr");
var tagAbzuege = $$("#tag-stapel .abzug"), tagUnterschriften = tagAbzuege.map(function(a){ return $("figcaption", a); });
var TAG_SIZES_RASTER = "(max-width:899px) 44vw, 30vw", TAG_SIZES_ZUG = "(max-width:899px) 78vw, 30vw";
var TAG_MINUTEN = [450, 600, 750, 900, 1050, 1095];   // 07:30 · 10:00 · 12:30 · 15:00 · 17:30 · 18:15
var TAG_LAGE = [[-.035, .022], [.032, -.016], [-.02, .03], [.036, -.026], [-.03, .012], [.01, -.004]]; // Versatz auf dem Stapel (× Abzugbreite)
var tagHoch = matchMedia("(min-height: 520px)");
var tagMass = null, tagGlatt = null, tagZeit = 0, tagGezeichnet = -1, tagUhrText = "", tagGeladen = tagAbzuege.length, tagNah = false;
function tagQuellen(a, weg){
$$("source, img", a).forEach(function(q){
["srcset", "src"].forEach(function(n){
var k = "warte" + n;
if (weg && q.hasAttribute(n)) { q.dataset[k] = q.getAttribute(n); q.removeAttribute(n); }
else if (!weg && q.dataset[k]) { q.setAttribute(n, q.dataset[k]); delete q.dataset[k]; }
});
});
}
function tagZurueckhalten(){ for (var i = 2; i < tagAbzuege.length; i++) tagQuellen(tagAbzuege[i], true); tagGeladen = 2; }
function tagLaden(n){ n = Math.min(n, tagAbzuege.length); for (var i = tagGeladen; i < n; i++) tagQuellen(tagAbzuege[i], false); if (n > tagGeladen) tagGeladen = n; }
function tagModus(){
if (!tagAbschnitt) return;
var zug = html.classList.contains("bewegt") && tagHoch.matches;
tagAbschnitt.classList.toggle("zug", zug);
if (zug && $("#start").classList.contains("aktiv") && tagStapel.clientHeight < .38 * tagBuehne.clientHeight) { zug = false; tagAbschnitt.classList.remove("zug"); }
$$("source, img", tagStapel).forEach(function(q){ q.setAttribute("sizes", zug ? TAG_SIZES_ZUG : TAG_SIZES_RASTER); });
if (!zug) {
tagLaden(tagAbzuege.length);
tagAbzuege.forEach(function(a){ a.style.transform = ""; a.style.opacity = ""; a.style.removeProperty("--luft"); a._q = undefined; a._u = undefined; });
tagUnterschriften.forEach(function(c){ if (c) c.style.opacity = ""; });
tagStapel.style.opacity = ""; tagStapel._o = "";
if (typeof hgRegie !== "undefined") hgRegie.gewicht("tisch-oben-abend", 0);
tagAbschnitt.classList.remove("nah");
tagMass = null; tagGlatt = null; tagGezeichnet = -1;
return;
}
tagMessen();
}
function tagMessen(){
if (!tagAbschnitt || !tagAbschnitt.classList.contains("zug") || !$("#start").classList.contains("aktiv")) { tagMass = null; return; }
var a0 = tagAbzuege[0], st = tagStapel.getBoundingClientRect(), bu = tagBuehne.getBoundingClientRect();
var b = a0.offsetWidth, h = a0.offsetHeight, buH = tagBuehne.offsetHeight, cy = st.top - bu.top + st.height / 2;
var y0 = buH - cy + .62 * h + 12;
tagMass = { b: b, y0: y0, x0: .5 * y0, vor: .5 * innerHeight, strecke: Math.max(1, tagAbschnitt.offsetHeight - buH),
dreh: tagAbzuege.map(function(a){ return parseFloat(a.style.getPropertyValue("--r")) || 0; }) };
var vh = innerHeight, D = tagMass.vor + tagMass.strecke, oben65 = vh - cy - .25 * h;
tagA = klemm((tagMass.vor - oben65) / D - .063, .10, .30); tagS = (.985 - .105 - tagA) / 5;
tagGlatt = null; tagGezeichnet = -1;
tagAbzuege.forEach(function(a){ a._q = undefined; });
}
function tagLesen(){
if (!tagMass || !tagAbschnitt.classList.contains("zug") || !$("#start").classList.contains("aktiv")) return null;
var r = tagAbschnitt.getBoundingClientRect();
return { top: r.top, bottom: r.bottom, vh: innerHeight };
}
var tagA = .10, tagS = .145;
function tagFenster(i){ var a = tagA + i * tagS; return [a, a + .105]; }
function tagZweistellig(n){ return (n < 10 ? "0" : "") + n; }
function tagUhrSetzen(min){
var t = tagZweistellig(Math.floor(min / 60)) + ":" + tagZweistellig(min % 60);
if (t === tagUhrText) return;
tagUhrText = t;
tagUhr.textContent = t;
}
function tagZeichnen(l, jetzt){
if (!l) return;
var m = tagMass, D = m.vor + m.strecke;
var pZiel = klemm((m.vor - l.top) / D, 0, 1);
var dt = Math.min(100, jetzt - tagZeit); tagZeit = jetzt;
var nah = l.bottom > -l.vh && l.top < 2 * l.vh;
if (tagGlatt === null || !nah) tagGlatt = pZiel;
else { var gTag = dt / 600; /* 13.11.: 1/600 statt 1/2000, Abzüge hängen nicht mehr bis zu 2 s nach */ tagGlatt += klemm((pZiel - tagGlatt) * (1 - Math.exp(-dt / 90)), -gTag, gTag); }
if (Math.abs(pZiel - tagGlatt) > .0005) anfordern(); else tagGlatt = pZiel;
var weg2 = weich(klemm((l.vh - l.bottom) / (.38 * l.vh), 0, 1)), stapelO = weg2 > 0 ? (1 - weg2).toFixed(3) : "";
if (stapelO !== tagStapel._o) { tagStapel._o = stapelO; tagStapel.style.opacity = stapelO; }
if (nah !== tagNah) { tagNah = nah; tagAbschnitt.classList.toggle("nah", nah); }
if (nah && typeof HG !== "undefined" && HG["tisch-oben-abend"]) hgLaden(HG["tisch-oben-abend"], false);
if (tagGlatt === tagGezeichnet) return;
tagGezeichnet = tagGlatt;
var P = tagGlatt, unterwegs = 0, minuten = TAG_MINUTEN[0], qs = [];
tagAbzuege.forEach(function(a, i){
var f = tagFenster(i), q = abschnitt(P, f[0], f[1]);
qs[i] = q;
if (q > 0) unterwegs = i + 1;
if (i > 0 && q > 0) minuten = TAG_MINUTEN[i - 1] + (TAG_MINUTEN[i] - TAG_MINUTEN[i - 1]) * (1 - Math.pow(1 - abschnitt(q, 0, .5), 3));
if (q === a._q) return;
a._q = q;
if (q <= 0) { a.style.opacity = "0"; a.style.transform = "translate(" + m.x0.toFixed(1) + "px," + m.y0.toFixed(1) + "px) rotate(" + (m.dreh[i] + 14) + "deg)"; a.style.setProperty("--luft", "1"); return; }
var flug = abschnitt(q, 0, .8), u = 1 - Math.pow(1 - flug, 3), fed = weich(abschnitt(q, .8, 1));
var lage = TAG_LAGE[i], x = lage[0] * m.b + m.x0 * (1 - u), y = lage[1] * m.b + m.y0 * (1 - u);
var r = flug < 1 ? (m.dreh[i] - .9) + 14.9 * (1 - u) : m.dreh[i] - .9 * (1 - fed);
var s = flug < 1 ? .99 + .055 * (1 - u) : .99 + .01 * fed;
a.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg) scale(" + s.toFixed(4) + ")";
a.style.opacity = abschnitt(q, 0, .08).toFixed(3);
a.style.setProperty("--luft", (1 - abschnitt(q, .55, .8)).toFixed(3));
});
tagAbzuege.forEach(function(a, i){
var u = i + 1 < qs.length ? 1 - abschnitt(qs[i + 1], .3, .55) : 1;
if (u === a._u || !tagUnterschriften[i]) return;
a._u = u; tagUnterschriften[i].style.opacity = u === 1 ? "" : u.toFixed(3);
});
tagLaden(unterwegs + 2);
tagUhrSetzen(Math.floor(minuten / 5) * 5);
hgRegie.gewicht("tisch-oben-abend", abschnitt(P, tagFenster(3)[0], 1));
}
var kofferAbschnitt = $("#koffer"), kofferAnh = $$("#koffer .anhaenger"), clubAbschnitt = $("#club-abschnitt"), clubBlasen = $$("#club-abschnitt .blase");
var kofferGezeichnet = -1, clubGezeichnet = -1, kofferNah = false;
var clubFenster = $("#club-abschnitt .chat-fenster"), clubListe = $("#club-abschnitt .chat"), clubVersatz = null;
window.addEventListener("resize", function(){ clubVersatz = null; clubGezeichnet = -1; });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ clubVersatz = null; clubGezeichnet = -1; });
function streckeLesen(el, a){
if (!el || !html.classList.contains("bewegt") || !$("#paket").classList.contains("aktiv")) return null;
var r = el.getBoundingClientRect(), vh = innerHeight;
return { p: klemm((a * vh - r.top) / Math.max(1, r.height - (1 - a) * vh), 0, 1), nah: r.bottom > -vh && r.top < 2 * vh };
}
function kofferZeichnen(l){
if (!kofferAnh) return;
if (!l) {
if (kofferGezeichnet !== -1) { kofferAnh.forEach(function(a){ a.style.transform = ""; a.style.opacity = ""; a.style.removeProperty("--luft"); a._t = undefined; }); kofferGezeichnet = -1; }
if (kofferNah) { kofferNah = false; kofferAbschnitt.classList.remove("nah"); }
return;
}
if (l.nah !== kofferNah) { kofferNah = l.nah; kofferAbschnitt.classList.toggle("nah", l.nah); }
if (Math.abs(l.p - kofferGezeichnet) < .0005) return;
kofferGezeichnet = l.p;
var n = kofferAnh.length, schritt = n > 1 ? .63 / (n - 1) : 0;
kofferAnh.forEach(function(a, i){
var t = abschnitt(l.p, .05 + schritt * i, .20 + schritt * i);
if (t === a._t) return;
a._t = t;
if (t <= 0) { a.style.opacity = "0"; a.style.transform = ""; return; }
if (t >= 1) { a.style.opacity = ""; a.style.transform = ""; a.style.removeProperty("--luft"); return; }
var fall = abschnitt(t, 0, .82), hoch = 1 - fall * fall, setz = weich(abschnitt(t, .82, 1));
var d = (i % 2 ? 3.5 : -3.5) * (i % 3 === 2 ? .6 : 1) * hoch + (fall >= 1 ? .6 * (1 - setz) * (i % 2 ? 1 : -1) : 0);
var sc = 1 + .07 * hoch - (fall >= 1 ? .01 * Math.sin(Math.PI * setz) : 0);
a.style.transform = "translate(var(--dx, 0px), calc(var(--dy, 0px) - " + (4 * hoch).toFixed(1) + "px)) rotate(calc(var(--r, 0deg) + " + d.toFixed(2) + "deg)) scale(" + sc.toFixed(4) + ")";
a.style.opacity = abschnitt(t, 0, .18).toFixed(3);
a.style.setProperty("--luft", hoch.toFixed(3));
});
}
function clubZeichnen(l){
if (!clubBlasen || !clubListe) return;
if (!l) { if (clubGezeichnet !== -1) { clubListe.style.transform = ""; clubBlasen.forEach(function(b){ b.style.transform = ""; b.style.opacity = ""; }); clubGezeichnet = -1; } return; }
if (clubVersatz === null) { clubVersatz = Math.max(0, clubListe.offsetHeight - clubFenster.clientHeight); clubGezeichnet = -1; }
if (Math.abs(l.p - clubGezeichnet) < .0005) return;
clubGezeichnet = l.p;
var e = weich(abschnitt(l.p, .08, .8));
clubListe.style.transform = clubVersatz ? "translateY(" + (clubVersatz * (1 - e)).toFixed(1) + "px)" : "";
var n = clubBlasen.length;
clubBlasen.forEach(function(b, i){
var j = i - (n - 2);
if (j < 0) return;
var t = abschnitt(l.p, .6 + .14 * j, .76 + .14 * j), k = 1 - Math.pow(1 - t, 3);
b.style.transform = t >= 1 ? "" : "translateY(" + (8 * (1 - k)).toFixed(1) + "px) scale(" + (.96 + .04 * k).toFixed(4) + ")";
b.style.opacity = t >= 1 ? "" : abschnitt(t, 0, .6).toFixed(3);
});
}
function anfordern(){ if (!angefordert) { angefordert = true; requestAnimationFrame(zeichnen); } }
window.addEventListener("scroll", anfordern, { passive: true });
var groesseTimer;
var letzteBreite = innerWidth;
window.addEventListener("resize", function(){
if (innerWidth === letzteBreite) buehneMessen();
letzteBreite = innerWidth; anfordern();
clearTimeout(groesseTimer); groesseTimer = setTimeout(function(){ zuKlein = false; passListePruefen(); buehneModus(); }, 120);
});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ zuKlein = false; passListePruefen(); buehneModus(); });
var hgBox = $("#buehne-hg"), hgMarkeEl = $("#hg-marke"), hgGrund = $("#schirm-grund");
var HG = {}, hgFolge = [], hgStart = "papier", hgVh = innerHeight, hgSofort = true, hgZeit = 0, hgVerdeckt = false, hgDurch = false, hgMarkeAn = false;
var hgDollyAb = 0, hgEnde = 0, hgEigen = {}, hgGruppen = {}, hgSchicht = [], hgHalt = null, hgHaltNeu = false, hgSeiteAlt = null;
var easeAus = kurve(.23, 1, .32, 1);
var hgGrob = matchMedia("(pointer: coarse)"), HG_MAX = (matchMedia("(max-width: 899px)").matches || hgGrob.matches) ? 6 : 8;
var easeSchub = kurve(.32, .72, 0, 1);
$$(".hg", hgBox).forEach(function(el){
var e = { name: el.dataset.name, el: el, rahmen: $(".hg-rahmen", el), bild: $("picture", el), img: $("img", el), gruppe: el.dataset.gruppe || null, i: +(el.dataset.i || 0), ueber: el.dataset.ueber || null,
geladen: false, bereit: false, fehl: false, o: 0, z: 0, sc: 1, wy: null, sichtbar: false };
e.setze = function(o, f, z, wy){ hgSetze(e, o, f, z, wy); };
HG[e.name] = e;
});
var hgMassEl = document.createElement("div"), hgVhJe = {};
hgMassEl.setAttribute("aria-hidden", "true");
hgMassEl.style.cssText = "position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
document.body.appendChild(hgMassEl);
function hgHoehe(){
if (!hgGrob.matches) return innerHeight;
var o = innerWidth > innerHeight ? "quer" : "hoch";
if (!hgVhJe[o]) hgVhJe[o] = hgMassEl.offsetHeight || innerHeight;
return hgVhJe[o];
}
function hgMitglied(gruppe, i){ for (var n in HG) if (HG[n].gruppe === gruppe && HG[n].i === i) return HG[n]; return null; }
function hgEbene(name){
if (!name || name === "papier") return null;
if (HG[name]) return HG[name];
var g = hgGruppen[name] || (hgGruppen[name] = { i: 0, alt: -1, t0: 0 });
return hgMitglied(name, g.i);
}
function hgGeladenZahl(){ var n = 0; for (var k in HG) if (HG[k].geladen) n++; return n; }
function hgLaden(e, hoch){
if (!e || e.geladen || e.fehl) return;
if (!heldDa && aktiveSeite === "start" && e.name !== "strand-weich") return;
if (hgGeladenZahl() >= HG_MAX) {
var frei = null, weit = -1, y = scrollY;
hgFolge.forEach(function(a){ var x = hgEbene(a.name); if (x && x.geladen && !x.sichtbar && x.name !== "strand-weich") { var d = Math.abs(a.lage - y); if (d > weit) { weit = d; frei = x; } } });
for (var k in HG) if (!frei && HG[k].geladen && !HG[k].sichtbar && HG[k].name !== "strand-weich") frei = HG[k];
if (frei) hgFrei(frei); else return;
}
e.geladen = true; e.el.classList.add("geladen");
var img = e.img;
var fertig = function(){ if (e.geladen && img.naturalWidth && !e.bereit) { e.bereit = true; e.bereitAb = performance.now(); anfordern(); } };
if (!e.hoert) {
e.hoert = true;
img.addEventListener("load", fertig);
img.addEventListener("error", function(){ if (!e.geladen) return; e.fehl = true; e.bereit = false; anfordern(); });
}
if (hoch) img.setAttribute("fetchpriority", "high");
$$("source", e.bild).forEach(function(q){ if (q.dataset.srcset) q.setAttribute("srcset", q.dataset.srcset); });
if (img.dataset.srcset) img.setAttribute("srcset", img.dataset.srcset);
img.setAttribute("src", img.dataset.src);
if (img.decode) img.decode().then(fertig, function(){});
}
function hgFrei(e){
if (!e || !e.geladen || e.name === "strand-weich") return;
e.geladen = false; e.bereit = false; e.el.classList.remove("geladen");
hgSetze(e, 0, 0, 0, null);
$$("source", e.bild).forEach(function(q){ q.removeAttribute("srcset"); });
e.img.removeAttribute("srcset"); e.img.removeAttribute("src"); e.img.removeAttribute("fetchpriority");
}
function hgSetze(e, o, f, z, wy){
var an = o > .0005;
if (an !== e.sichtbar) { e.sichtbar = an; e.el.style.visibility = an ? "visible" : "hidden"; }
if (!an) { if (e.o !== 0) { e.o = 0; e.el.style.opacity = "0"; } return; }
if (o >= 1) o = 1;
if (Math.abs(o - e.o) > .001 || (o === 1 && e.o !== 1)) { e.o = o; e.el.style.opacity = o === 1 ? "1" : o.toFixed(3); }
if (z !== e.z) { e.z = z; e.el.style.zIndex = String(z); }
var sc = ruhig() ? 1 : 1 + .035 * Math.abs(klemm(f, -1, 1));
if (Math.abs(sc - e.sc) > .0004 || (sc === 1 && e.sc !== 1)) { e.sc = sc; e.el.style.transform = sc === 1 ? "" : "scale(" + sc.toFixed(4) + ")"; }
if (wy !== e.wy) {
if (wy === null) { e.el.classList.remove("wisch"); e.rahmen.style.transform = ""; e.bild.style.transform = ""; }
else {
if (e.wy === null) e.el.classList.add("wisch");
e.rahmen.style.transform = "translateY(" + wy.toFixed(1) + "px)"; e.bild.style.transform = "translateY(" + (-wy).toFixed(1) + "px)";
}
e.wy = wy;
}
}
function hgMessen(sofort){
if (!hgBox) return;
var seite = $(".seite.aktiv"), y = scrollY, vh = hgVh = hgHoehe(), quer = !hochFormat.matches;
var seiteId = seite ? seite.id : null;
if (seiteId !== hgSeiteAlt) {
if (hgSeiteAlt !== null && hgSchicht.length) { hgHalt = hgSchicht.map(function(s){ return { e: s.e, o: s.o, f: s.f, wy: s.wy }; }); hgHalt[0].o = 1; hgHaltNeu = true; }
hgSeiteAlt = seiteId;
}
hgStart = (seite && seite.dataset.hgStart) || "papier";
var folge = [{ name: hgStart, lage: -Infinity, art: "blende", t: 1, von: -Infinity }];
var anker = seite ? $$("[data-hg]", seite) : [];
if (seite && seite.hasAttribute("data-hg-fuss") && fussEl && fussEl.dataset.hg) anker.push(fussEl);
anker.forEach(function(a){
if (!a.getClientRects().length) return;
var zone = (a.dataset.hgZone || "85 25").split(/\s+/).map(Number), art = a.dataset.hgArt || "blende";
if (art === "wisch" && (hgGrob.matches || ruhig())) art = "blende";
var alt = null;
for (var j = 0; j < hgFolge.length; j++) if (hgFolge[j].el === a) alt = hgFolge[j];
folge.push({ name: a.dataset.hg, el: a, lage: a.getBoundingClientRect().top + y, A: (isNaN(zone[0]) ? 85 : zone[0]) / 100, B: (isNaN(zone[1]) ? 25 : zone[1]) / 100, art: art, t: alt ? alt.t : 0 });
});
for (var k = 1; k < folge.length; k++) {
var a = folge[k];
a.voll = a.art === "wisch" ? a.lage + .28 * vh : a.lage - a.B * vh;
a.von = a.lage - a.A * vh - 1.5 * vh;
}
for (k = 0; k < folge.length; k++) folge[k].bis = (k + 1 < folge.length ? folge[k + 1].voll : Infinity) + 1.5 * vh;
hgFolge = folge;
hgDollyAb = 0;
if (seite && seite.id === "start") hgDollyAb = (html.classList.contains("zoom") && mass) ? weg.getBoundingClientRect().top + y + mass.strecke : desk.getBoundingClientRect().top + y;
hgEnde = Math.max(1, document.documentElement.scrollHeight - innerHeight);
for (var n in HG) { var e = HG[n], pos = quer ? e.el.dataset.posQuer : e.el.dataset.posHoch; if (pos && e.pos !== pos) { e.pos = pos; e.el.style.setProperty("--pos", pos); } }
if (hgGrund && HG["strand-weich"]) hgGrund.style.setProperty("--pos", HG["strand-weich"].pos || "50% 50%");
var gebraucht = {};
hgFolge.forEach(function(f){ var x = hgEbene(f.name); if (x) gebraucht[x.name] = 1; if (!HG[f.name]) for (var m in HG) if (HG[m].gruppe === f.name) gebraucht[m] = 1; });
for (var m2 in hgEigen) if (hgEigen[m2] > 0) gebraucht[m2] = 1;
for (var m3 in HG) if (HG[m3].ueber && gebraucht[HG[m3].ueber]) gebraucht[m3] = 1;
if (hgHalt) hgHalt.forEach(function(s){ gebraucht[s.e.name] = 1; });
for (var q in HG) if (!gebraucht[q]) hgFrei(HG[q]);
hgFolge.forEach(function(f, k){
if (y < f.von || y > f.bis) return;
var ab = k === 0 ? -Infinity : f.lage - f.A * vh, bis2 = k + 1 < hgFolge.length ? hgFolge[k + 1].voll : Infinity;
hgLaden(hgEbene(f.name), !!sofort && y >= ab && y <= bis2);
});
if (sofort) hgSofort = true;
anfordern();
}
function hgNachFahrt(z, deckt, y, jetzt, leisteImBild){
var start = aktiveSeite === "start", fahrt = start && z !== null;
var e0 = hgEbene(hgStart), durch = fahrt && !!deckt && !!e0 && e0.bereit && hgEin(e0, jetzt) >= 1;
if (durch !== hgDurch) { hgDurch = durch; buehne.classList.toggle("durchsicht", durch); }
var verdeckt = fahrt && z <= .6; // 13.11.: früher vorbereiten, solange der Held noch alles deckt (kein Ruck bei .9)
if (verdeckt !== hgVerdeckt) { hgVerdeckt = verdeckt; hgBox.classList.toggle("verdeckt", verdeckt); }
hgZeichnen(y, jetzt);
var an = !verdeckt && hgSchicht.length > 0 && !(start && leisteImBild);
if (an !== hgMarkeAn) { hgMarkeAn = an; hgMarkeEl.classList.toggle("an", an); }
}
function hgEin(e, jetzt){ return e && e.bereitAb ? easeAus(klemm((jetzt - e.bereitAb) / 280, 0, 1)) : 1; }
function hgZeichnen(y, jetzt){
if (!hgFolge.length) return;
var dt = Math.min(100, jetzt - (hgZeit || jetzt)), vh = hgVh, n = hgFolge.length, weiter = false, k;
hgZeit = jetzt;
for (k = 1; k < n; k++) {
var a = hgFolge[k], oben = a.lage - y, ziel;
if (a.art === "wisch") ziel = klemm((vh - oben) / (1.28 * vh), 0, 1);
else ziel = weich(klemm((a.A * vh - oben) / Math.max(1, (a.A - a.B) * vh), 0, 1));
if (hgSofort || a.art === "wisch") a.t = ziel;
else {
var g = dt / 300;
a.t += klemm((ziel - a.t) * (1 - Math.exp(-dt / 90)), -g, g);
if (Math.abs(ziel - a.t) < .0005) a.t = ziel; else weiter = true;
}
a.oben = oben;
}
hgSofort = false;
for (k = 0; k < n; k++) if (y >= hgFolge[k].von && y <= hgFolge[k].bis) hgLaden(hgEbene(hgFolge[k].name), false);
var basis = 0;
for (k = 1; k < n; k++) if (hgFolge[k].t >= 1) basis = k;
var schicht = [];
function dazu(e, o, f, wy, gruppe){
if (!e || !e.bereit || o <= 0) return;
var gr = gruppe && hgGruppen[gruppe];
if (gr && gr.alt > -1) {
var u = ruhig() ? 1 : easeSchub(klemm((jetzt - gr.t0) / 450, 0, 1)), alt = hgMitglied(gruppe, gr.alt);
if (u < 1 && alt && alt.bereit) { schicht.push({ e: alt, o: o, f: f, wy: wy }); schicht.push({ e: e, o: o * u, f: f, wy: wy }); weiter = true; return; }
gr.alt = -1;
}
var ein = hgEin(e, jetzt);
if (ein < 1) weiter = true;
schicht.push({ e: e, o: o * ein, f: f, wy: wy });
}
var eb = hgEbene(hgFolge[basis].name);
if (hgHalt && hgHaltNeu && eb && eb.bereit) { hgHaltNeu = false; if (hgEin(eb, jetzt) >= 1 && hgHalt[hgHalt.length - 1].e !== eb) eb.bereitAb = jetzt; }
var ebEin = eb && eb.bereit ? hgEin(eb, jetzt) : 0;
if (eb && eb.bereit && ebEin < 1) weiter = true;
if (ebEin < 1) {
if (hgHalt) schicht = hgHalt.filter(function(s){ return s.e.bereit; }).map(function(s){ return { e: s.e, o: s.o, f: s.f, wy: s.wy }; });
if (schicht.length) schicht[0].o = 1;
else for (var j = basis - 1; j >= 0 && !schicht.length; j--) { var x = hgEbene(hgFolge[j].name); if (x && x.bereit && hgEin(x, jetzt) >= 1) schicht.push({ e: x, o: 1, f: 1, wy: null }); }
}
if (eb && eb.bereit) {
var v0 = basis === 0 ? hgDollyAb : hgFolge[basis].voll, v1 = basis + 1 < n ? hgFolge[basis + 1].voll : hgEnde;
dazu(eb, 1, klemm((y - v0) / Math.max(1, v1 - v0), 0, 1), null, HG[hgFolge[basis].name] ? null : hgFolge[basis].name);
}
if (hgHalt && eb && eb.bereit && ebEin >= 1) { hgHalt = null; setTimeout(function(){ hgMessen(false); }, 0); }
for (k = basis + 1; k < n; k++) {
var an = hgFolge[k];
if (an.t <= 0) break;
var ek = hgEbene(an.name);
if (!ek || !ek.bereit || (schicht.length && schicht[schicht.length - 1].e === ek)) continue;
if (an.art === "wisch") dazu(ek, 1, 0, Math.max(0, an.oben + .28 * vh), null);
else dazu(ek, an.t, an.t - 1, null, HG[an.name] ? null : an.name);
}
var mit = [];
schicht.forEach(function(s){
var x = null;
for (var nm in hgEigen) { var ex = HG[nm]; if (hgEigen[nm] > 0 && ex && ex.ueber === s.e.name && ex.bereit) x = ex; }
if (!x) { mit.push(s); return; }
var w = hgEigen[x.name];
if (w >= 1) mit.push({ e: x, o: s.o, f: s.f, wy: s.wy });
else { mit.push(s); mit.push({ e: x, o: s.o * w, f: s.f, wy: s.wy }); }
});
schicht = mit;
while (schicht.length > 3) schicht.shift();
if (schicht.length && !(schicht[0].e === eb && ebEin < 1)) schicht[0].o = 1;
var benutzt = {};
schicht.forEach(function(s, i){ benutzt[s.e.name] = 1; s.e.setze(s.o, s.f, i + 1, s.wy); });
for (var q in HG) if (!benutzt[q] && HG[q].sichtbar) HG[q].setze(0, 0, 0, null);
hgSchicht = schicht;
if (weiter) anfordern();
}
var hgRegie = {
gewicht: function(name, wert){ var w = klemm(+wert || 0, 0, 1); if (hgEigen[name] !== w) { hgEigen[name] = w; if (w > 0) hgLaden(HG[name], false); anfordern(); } },
gruppe: function(name, i){ var g = hgGruppen[name] || (hgGruppen[name] = { i: 0, alt: -1, t0: 0 }); if (g.i === i) return; var neu = hgMitglied(name, i); if (!neu) return; g.alt = g.i; g.i = i; g.t0 = performance.now(); hgLaden(neu, true); anfordern(); }
};
function hgNachLaden(){ if (aktiveSeite === "start") hgLaden(HG["strand-weich"], false); }
var hgVorgeholt = {};
function hgVorholen(a){
var h = (a.getAttribute("href") || "").replace(/^#/, "").split("/")[0], s = h && document.getElementById(h);
var name = s && s.classList.contains("seite") && s.dataset.hgStart, e = name && HG[name];
if (!e || e.geladen || hgVorgeholt[name]) return;
var c = e.bild.cloneNode(true), ci = $("img", c);
if (!ci) return;
$$("source", c).forEach(function(q){ if (q.dataset.srcset) q.setAttribute("srcset", q.dataset.srcset); });
if (ci.dataset.srcset) ci.setAttribute("srcset", ci.dataset.srcset);
ci.setAttribute("src", ci.dataset.src);
hgVorgeholt[name] = c;
}
["pointerover", "focusin", "touchstart"].forEach(function(art){
document.addEventListener(art, function(ev){ var a = ev.target.closest && ev.target.closest('a[href^="#"]'); if (a) hgVorholen(a); }, { passive: true });
});
if (document.readyState === "complete") setTimeout(hgNachLaden, 0); else window.addEventListener("load", hgNachLaden);
if ("ResizeObserver" in window) {
var hgRoBild = 0;
var hgRo = new ResizeObserver(function(){ if (!hgRoBild) hgRoBild = requestAnimationFrame(function(){ hgRoBild = 0; hgMessen(false); }); });
seiten.forEach(function(s){ hgRo.observe(s); });
}
var JOB_BEREICHE = ["angestellt", "freelancer", "vorort"];
var segment = $("#jobs .segment"), segMarke = $("#jobs .segment-marke"), segKnoepfe = $$("#jobs .segment .wahl"), jobsVt = null;
function segMarkeSetzen(sofort){
var b = segment && $('.wahl[aria-pressed="true"]', segment);
if (!b || !segMarke || !b.offsetWidth) return;
if (sofort) segMarke.style.transition = "none";
segMarke.style.width = b.offsetWidth + "px"; segMarke.style.height = b.offsetHeight + "px";
segMarke.style.transform = "translate(" + b.offsetLeft + "px," + b.offsetTop + "px)";
if (sofort) { void segMarke.offsetWidth; segMarke.style.transition = ""; }
}
function jobsFiltern(bereich){
segKnoepfe.forEach(function(x){ x.setAttribute("aria-pressed", String(x.dataset.bereich === bereich)); });
$$("#jobliste .job").forEach(function(j){ j.hidden = !(bereich === "alle" || j.dataset.bereich === bereich); });
var vorOrt = bereich === "alle" || bereich === "vorort";
["#auch-buero", "#vor-ort-hinweis"].forEach(function(sel){ var el = $(sel); if (el) el.hidden = !vorOrt; });
}
function jobsWaehlen(bereich, sofort){
function umschalten(){ jobsFiltern(bereich); segMarkeSetzen(sofort); }
if (sofort || ruhig() || !document.startViewTransition || $("#jobliste").hidden || !$("#jobs").classList.contains("aktiv")) { umschalten(); return; }
html.classList.add("vt-jobs");
var vt = jobsVt = document.startViewTransition(umschalten);
vt.ready.catch(function(){});
vt.finished.catch(function(){}).then(function(){ if (jobsVt === vt) { jobsVt = null; html.classList.remove("vt-jobs"); } });
}
segKnoepfe.forEach(function(b){ b.addEventListener("click", function(){ if (b.getAttribute("aria-pressed") !== "true") jobsWaehlen(b.dataset.bereich, false); }); });
var segTimer;
window.addEventListener("resize", function(){ clearTimeout(segTimer); segTimer = setTimeout(function(){ segMarkeSetzen(true); }, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ segMarkeSetzen(true); });
var stufenRand = $("#paket .stufen-rand");
function randOben(){
if (!stufenRand || !stufenRand.offsetHeight) return;
var kopfH = ($(".kopf") || {}).offsetHeight || 64, unten = daumenBreit.matches ? 76 : 0;
stufenRand.style.setProperty("--rand-oben", Math.round(Math.min(kopfH + 24, innerHeight - unten - stufenRand.offsetHeight - 24)) + "px");
}
if (stufenRand) {
if ("ResizeObserver" in window) new ResizeObserver(randOben).observe(stufenRand);
window.addEventListener("resize", randOben);
}
function aufklappen(knopf, auf, sofort){
var bereich = document.getElementById(knopf.getAttribute("aria-controls")), teile = bereich ? [bereich, bereich.firstElementChild] : [];
if (sofort) teile.forEach(function(el){ if (el) el.style.transition = "none"; });
knopf.setAttribute("aria-expanded", String(auf));
if (bereich) bereich.inert = !auf;
if (sofort && bereich) { void bereich.offsetHeight; teile.forEach(function(el){ if (el) el.style.transition = ""; }); }
}
$$(".aufklapper-knopf").forEach(function(k){
aufklappen(k, false);
k.addEventListener("click", function(){ aufklappen(k, k.getAttribute("aria-expanded") !== "true"); });
});
var regler = $("#tage"), dauerEl = $("#dauer"), strahl = $("#strahl"), ergebnis = $("#ergebnis");
var region = "Südostasien";
var MAX = 365;
function tageText(t){
if (t >= 365) return "1 Jahr";
if (t % 30 === 0 && t >= 60) return t + " Tage (" + (t / 30) + " Monate)";
if (t % 7 === 0 && t < 60) return t + " Tage (" + (t / 7) + (t === 7 ? " Woche)" : " Wochen)");
return t + " Tage";
}
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }
function strahlBauen(){
if (!strahl) return;   // live nur auf der Einreise-Seite
var liste = LAENDER.filter(function(l){ return region === "alle" || l[1] === region; });
var achse = '<div class="strahl-achse" aria-hidden="true"><span></span><div>' + [0, 90, 180, 270, 365].map(function(t){ return '<span' + (t === 90 || t === 270 ? ' class="zwischen"' : '') + ' style="left:' + (t / MAX * 100) + '%">' + (t === 365 ? "1 Jahr" : t + " T.") + '</span>'; }).join("") + '</div></div>';
var zeilen = liste.map(function(l, i){
var o = l[2], frei = o < 0, breite = frei ? 100 : Math.min(100, o / MAX * 100);
var wert = frei ? "ohne Grenze (EU/EWR)" : o === 0 ? "nur mit Visum" : "bis " + o + " Tage" + (/Grenzbeamt/.test(l[3]) ? "*" : "");
return '<button class="land" type="button" aria-expanded="false" aria-controls="li-' + i + '" data-tage="' + (frei ? 99999 : o) + '"><span class="name">' + esc(l[0]) + '</span><span class="bahn"><span class="balken" style="width:' + breite + '%;--i:' + i + '"></span><span class="wert' + (frei ? ' innen links' : breite > 62 ? ' innen' : '') + '" style="left:' + (frei ? 0 : breite) + '%">' + wert + '</span></span></button>' +
'<div class="land-info" id="li-' + i + '"><div><p class="glas-innen">' + esc(l[3]) + '. Quelle: <a class="textlink" href="' + esc(l[4]) + '" target="_blank" rel="noopener">' + (l[4].indexOf("auswaertiges-amt") > -1 ? "Auswärtiges Amt" : "Behörde des Landes") + '</a>' + (l[5] ? ", Stand " + esc(l[5]) : ", ohne Datum") + '.</p></div></div>';
}).join("");
strahl.innerHTML = achse + '<div class="strahl-koerper">' + zeilen + '<span class="marke-tage" id="marke-tage" aria-hidden="true"></span></div>';
$$(".land", strahl).forEach(function(b){ b.addEventListener("click", function(){ b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true")); }); });
strahlZeichnen();
}
function strahlZeichnen(){
if (!regler) return;
var t = +regler.value;
dauerEl.textContent = tageText(t);
$$(".regler-feld .schnell .wahl").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.tage === t)); });
var zeilen = $$(".land", strahl), passt = 0;
zeilen.forEach(function(z){ var ok = +z.dataset.tage >= t; z.classList.toggle("passt", ok); if (ok) passt++; });
var koerper = $(".strahl-koerper", strahl);
if (koerper) koerper.style.setProperty("--anteil", (Math.min(t, MAX) / MAX).toFixed(4));
var wo = region === "alle" ? "Ländern" : "Ländern in Südostasien";
ergebnis.innerHTML = "Für " + esc(tageText(t)) + " kommst du in <b>" + passt + " von " + zeilen.length + "</b> " + wo + " ohne Visum aus.";
kastenZeichnen(t);
}
function laengsteFrei(){
var m = 0;
for (var i = 0; i < LAENDER.length; i++) {
var l = LAENDER[i];
if (region !== "alle" && l[1] !== region) continue;
if (l[2] < 0) return Infinity;
if (l[2] > m) m = l[2];
}
return m;
}
function kastenZeichnen(t){
var p = $("#karte-kasten-text");
if (!p) return;
if (t > laengsteFrei()) { p.className = "kasten-hinweis"; p.textContent = "Für " + tageText(t) + " reicht in " + region + " keine visumfreie Einreise. Welche Wege es für länger gibt und was sie kosten, zeigen wir dir in der Beratung. Über ein Visum entscheidet am Ende allein die Behörde des Landes."; }
else { p.className = "spruch"; p.textContent = "Die Karte zeigt den Rahmen. Welche Wege es für länger gibt, zeigen wir dir in der Beratung."; }
}
var springTimer, wachsTimer;
function reglerAnfassen(e){
if (e.type === "keydown" && !/^(Arrow|Page|Home|End)/.test(e.key)) return;
ergebnis.setAttribute("aria-live", "off");
var m = $("#marke-tage"); if (m) m.classList.remove("springt");
}
if (regler) {
regler.addEventListener("pointerdown", reglerAnfassen);
regler.addEventListener("keydown", reglerAnfassen);
regler.addEventListener("input", strahlZeichnen);
regler.addEventListener("change", function(){ ergebnis.setAttribute("aria-live", "polite"); strahlZeichnen(); });
regler.addEventListener("pointerup", function(){ ergebnis.setAttribute("aria-live", "polite"); });
regler.addEventListener("blur", function(){ ergebnis.setAttribute("aria-live", "polite"); });
}
$$(".regler-feld .schnell .wahl").forEach(function(b){ b.addEventListener("click", function(){
var m = $("#marke-tage");
if (m && !ruhig()) { m.classList.add("springt"); clearTimeout(springTimer); springTimer = setTimeout(function(){ m.classList.remove("springt"); }, 300); }
regler.value = b.dataset.tage; strahlZeichnen();
}); });
$$(".region-wahl .wahl").forEach(function(b){ b.addEventListener("click", function(){
if (b.dataset.region === region) return;
region = b.dataset.region;
$$(".region-wahl .wahl").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); });
if (!ruhig()) { strahl.classList.add("wachsen"); clearTimeout(wachsTimer); wachsTimer = setTimeout(function(){ strahl.classList.remove("wachsen"); }, 480); }
strahlBauen();
}); });
var STEMPEL = [
{ ort: "Da Nang", land: "Vietnam", form: "rund", farbe: "var(--stempel-rot)", dreh: -8 },
{ ort: "Bangkok", land: "Thailand", form: "eckig", farbe: "var(--stempel-blau)", dreh: 5 },
{ ort: "Bali", land: "Indonesien", form: "oval", farbe: "var(--stempel-gruen)", dreh: -3 },
{ ort: "Kuala Lumpur", land: "Malaysia", form: "acht", farbe: "var(--tinte)", dreh: 7 }
];
function stempelSvg(s){
var rand;
if (s.form === "rund") rand = '<circle cx="80" cy="60" r="52" fill="none" stroke-width="4"/><circle cx="80" cy="60" r="44" fill="none" stroke-width="1.5"/>';
else if (s.form === "eckig") rand = '<rect x="14" y="14" width="132" height="92" rx="6" fill="none" stroke-width="4"/><rect x="22" y="22" width="116" height="76" rx="3" fill="none" stroke-width="1.5"/>';
else if (s.form === "oval") rand = '<ellipse cx="80" cy="60" rx="70" ry="46" fill="none" stroke-width="4"/><ellipse cx="80" cy="60" rx="61" ry="38" fill="none" stroke-width="1.5"/>';
else rand = '<path d="M50 10h60l36 30v40l-36 30H50L14 80V40z" fill="none" stroke-width="4"/>';
var gross = s.ort.length > 8 ? 13.5 : s.form === "rund" ? 16 : 19, eng = s.form === "rund" || s.form === "oval";
return ('<svg viewBox="0 0 160 120" aria-hidden="true" style="color:' + s.farbe + ';transform:rotate(' + s.dreh + 'deg)"><g stroke="currentColor" fill="currentColor">' + rand +
'<text x="80" y="56" text-anchor="middle" stroke="none" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="' + gross + '" letter-spacing="1">' + esc(s.ort.toUpperCase()) + '</text>' +
'<text x="80" y="' + (eng ? 71 : 76) + '" text-anchor="middle" stroke="none" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-weight="600" font-size="' + (eng ? 9 : 10) + '" letter-spacing="1">' + esc(s.land.toUpperCase()) + '</text>' +
'<text x="80" y="' + (eng ? 84 : 92) + '" text-anchor="middle" stroke="none" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-size="' + (eng ? 6.5 : 8) + '" letter-spacing=".3">GESCHICHTE FOLGT</text></g></svg>').replace(/<\/text><text/g, '</text> <text');   // Feinschliff: Leerzeichen zwischen den Zeilen (sichtbarer Wortlaut = Name, WCAG 2.5.3)
}
var feld = $("#stempel-feld"), blatt = $("#blog-blatt"), blattVorn = $("#blog-blatt .blatt-vorn"), blattRueck = $("#blatt-rueck");
var schmalBlog = matchMedia("(max-width: 699px)"), breitBlog = matchMedia("(min-width: 1024px)"), letzterStempel = null;
STEMPEL.forEach(function(s, i){
var b = document.createElement("button");
b.className = "stempel"; b.type = "button"; b.dataset.i = i;
b.setAttribute("aria-label", s.ort + ", " + s.land + ", Geschichte folgt");   // Feinschliff: beginnt mit dem sichtbaren Wortlaut (WCAG 2.5.3)
b.innerHTML = stempelSvg(s);
b.addEventListener("click", function(){ geschichte(s, b); });
if (feld) feld.appendChild(b);   // den Blog gibt es live (noch) nicht
});
var leer = document.createElement("button");
leer.className = "stempel"; leer.type = "button"; leer.setAttribute("aria-label", "Dein Stempel? Erzähl uns deine Geschichte");
leer.innerHTML = '<svg viewBox="0 0 160 120" aria-hidden="true" style="color:var(--leise)"><rect x="14" y="14" width="132" height="92" rx="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 6"/><text x="80" y="54" text-anchor="middle" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="14" fill="currentColor">Dein Stempel?</text> <text x="80" y="74" text-anchor="middle" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-size="10" fill="currentColor">Erzähl uns deine</text> <text x="80" y="88" text-anchor="middle" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-size="10" fill="currentColor">Geschichte</text></svg>';
leer.addEventListener("click", function(){ location.href = "mailto:info@workfromparadise.de?subject=Meine%20Geschichte%20f%C3%BCr%20den%20Pass"; });
if (feld) feld.appendChild(leer);
function geschichteInhalt(s){
var felder = [["Wer", "Vorname und Alter"], ["Wo", s.ort], ["Wie lange", "z. B. 6 Monate"], ["Wovon gelebt", "z. B. remote angestellt"], ["Das war super", "…"], ["Das war schwierig", "…"], ["Mein Tipp", "…"]];
return '<div class="postkarte glas-innen" aria-hidden="true"><b>' + esc(s.ort) + '</b><span>Bild folgt mit der echten Geschichte</span></div>' +
'<p><span class="entwurf">Muster, keine echte Geschichte</span></p>' +
'<dl class="geschichte-felder">' + felder.map(function(f){ return "<dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd>"; }).join("") + '</dl>';
}
var aktuelleGeschichte = STEMPEL[0];
function rueckseiteZeichnen(s){
aktuelleGeschichte = s;
$("#geschichte-blatt").innerHTML = '<h2 class="geschichte-titel" id="geschichte-titel" tabindex="-1">' + esc(s.ort + ", " + s.land) + '</h2>' + geschichteInhalt(s) + '<button class="knopf zweit" type="button" data-zurueck>Zurückblättern</button>';
$("#unter-stempel").innerHTML = stempelSvg(s);
}
function blattSetzen(um){
if (!blatt) return;
blatt.classList.toggle("umgeblaettert", um);
blattVorn.inert = um; blattRueck.inert = !um;
}
var blattP = 0, blattZiel = false, blattLauf = 0, blattZug = null, klickSchlucken = false;
var easeBlatt = kurve(.3, .15, .2, 1), easeAuslauf = kurve(.2, .8, .2, 1);
function blattStellen(p){
blattP = p;
blatt.style.transform = "scaleX(" + Math.cos(p * Math.PI).toFixed(4) + ")";
blatt.style.setProperty("--falz", Math.sin(p * Math.PI).toFixed(3));
blatt.classList.toggle("blatt-hinten", p > .5);
}
function blattRuhe(um){
if (!blatt) return;
cancelAnimationFrame(blattLauf); blattLauf = 0;
blatt.classList.remove("laeuft", "zieht", "blatt-hinten");
blatt.style.transform = ""; blatt.style.removeProperty("--falz");
blattP = um ? 1 : 0; blattZiel = um;
blattSetzen(um);
}
function blattFokus(um){
if (um) { var h = $("#geschichte-titel"); if (h) h.focus({ preventScroll: true }); }
else if (letzterStempel && letzterStempel.isConnected) letzterStempel.focus({ preventScroll: true });
}
function blattFahren(um, dauer, kurveFn, fokus){
cancelAnimationFrame(blattLauf);
blattZiel = um;
var von = blattP, nach = um ? 1 : 0, t0 = null, gewechselt = false;
if (ruhig() || von === nach) { blattRuhe(um); if (fokus) blattFokus(um); return; }
blatt.classList.remove("umgeblaettert");
blatt.classList.add("laeuft");
blattStellen(von);
function schritt(jetzt){
if (t0 === null) t0 = jetzt;
var x = Math.min(1, (jetzt - t0) / dauer), p = von + (nach - von) * kurveFn(x);
blattStellen(p);
if (!gewechselt && (um ? p > .5 : p <= .5)) {
gewechselt = true;
blattVorn.inert = um; blattRueck.inert = !um;
if (fokus) blattFokus(um);
}
if (x < 1) blattLauf = requestAnimationFrame(schritt);
else blattRuhe(um);
}
blattLauf = requestAnimationFrame(schritt);
}
var druckTimer;
function geschichte(s, knopf){
letzterStempel = knopf;
if (schmalBlog.matches) {
$("#f-ge-t").textContent = s.ort + ", " + s.land;
$("#geschichte-fenster").innerHTML = geschichteInhalt(s);
oeffne("f-geschichte");
return;
}
rueckseiteZeichnen(s);
if (ruhig()) { blattRuhe(true); blattFokus(true); return; }
if (knopf && knopf.animate) knopf.animate([{ scale: "1" }, { scale: ".96", offset: .5 }, { scale: "1" }], { duration: 120, easing: "ease-out" });
clearTimeout(druckTimer);
blattFahren(true, 650, easeBlatt, true);
}
function zurueckblaettern(){ clearTimeout(druckTimer); blattFahren(false, 650, easeBlatt, true); }
if (blatt) {
blattRueck.addEventListener("click", function(e){ if (e.target.closest("[data-zurueck]")) zurueckblaettern(); });
blatt.addEventListener("keydown", function(e){ if (e.key === "Escape" && blattZiel) { e.preventDefault(); zurueckblaettern(); } });
}
if (schmalBlog.addEventListener) schmalBlog.addEventListener("change", function(){ if (schmalBlog.matches && blattZiel) blattRuhe(false); });
if (blatt) blatt.addEventListener("click", function(e){ if (klickSchlucken) { klickSchlucken = false; e.stopPropagation(); e.preventDefault(); } }, true);
function blattZugEnde(){ removeEventListener("pointermove", blattBewegt); removeEventListener("pointerup", blattLos); removeEventListener("pointercancel", blattLos); blattZug = null; }
function blattBewegt(e){
var z = blattZug; if (!z || e.pointerId !== z.id) return;
var dx = e.clientX - z.x, dy = e.clientY - z.y;
if (!z.zieht) {
if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
if (Math.abs(dx) < 6 || Math.abs(dy) > 2 * Math.abs(dx)) { if (Math.abs(dy) > 14) blattZugEnde(); return; }
z.zieht = true;
cancelAnimationFrame(blattLauf); blattLauf = 0; clearTimeout(druckTimer);
z.p0 = blattP;
if (z.p0 < .5) { if (z.stempel) { letzterStempel = z.stempel; rueckseiteZeichnen(STEMPEL[+z.stempel.dataset.i]); } else rueckseiteZeichnen(aktuelleGeschichte); }
blatt.classList.remove("umgeblaettert", "laeuft");
blatt.classList.add("zieht");
var sel = getSelection && getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges();
}
e.preventDefault();
var jetzt = performance.now(), p = klemm(z.p0 - dx / (z.w * 1.1), 0, 1);
if (z.p !== null) z.v = (p - z.p) / Math.max(1, jetzt - z.t);
z.p = p; z.t = jetzt;
blattStellen(p);
}
function blattLos(e){
var z = blattZug; if (!z || e.pointerId !== z.id) return;
blattZugEnde();
if (!z.zieht) return;
klickSchlucken = true; setTimeout(function(){ klickSchlucken = false; }, 400);
var p = z.p === null ? z.p0 : z.p, v = performance.now() - z.t > 100 ? 0 : z.v;
var um = Math.abs(v) > .0015 ? v > 0 : p > .5, vorher = blattZiel;
blatt.classList.remove("zieht");
blattFahren(um, 550, easeAuslauf, um !== vorher);
}
if (blatt) blatt.addEventListener("pointerdown", function(e){
if (!breitBlog.matches || schmalBlog.matches || e.button > 0 || blattZug || !e.isPrimary) return;
if (e.target.closest("a, input, textarea, select")) return;
blattZug = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), v: 0, p: null, p0: blattP, w: blatt.offsetWidth, zieht: false, stempel: e.target.closest(".stempel[data-i]") };
addEventListener("pointermove", blattBewegt, { passive: false }); addEventListener("pointerup", blattLos); addEventListener("pointercancel", blattLos);
});
function blattMessen(){
if (!blatt) return;
var jetzt = aktuelleGeschichte, max = 0;
blatt.style.minHeight = "";
STEMPEL.forEach(function(s){ rueckseiteZeichnen(s); max = Math.max(max, blattRueck.offsetHeight); });
rueckseiteZeichnen(jetzt);
if (max > 0) blatt.style.minHeight = max + "px";
}
blattMessen();
blattRuhe(false);
var blattTimer;
window.addEventListener("resize", function(){ clearTimeout(blattTimer); blattTimer = setTimeout(blattMessen, 150); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(blattMessen);
(function(){
var karte = $("#einladungskarte"), knopf = $("#karte-drehen");
if (!karte || !knopf) return;
var hinten = true, lauf = null;   // die Karte liegt mit der Schreibseite nach oben (die Einladung ist sofort lesbar)
function setzen(h){ hinten = h; karte.classList.toggle("umgedreht", h); knopf.setAttribute("aria-pressed", String(h)); }
function drehen(h){
if (h === hinten && !lauf) return;
if (lauf) { lauf.cancel(); lauf = null; }
if (ruhig() || !karte.animate) { setzen(h); return; }
karte.classList.add("dreht");
var a = karte.animate([{ transform: "rotate(-1.5deg) scaleX(1)" }, { transform: "rotate(-1.5deg) scaleX(0)" }], { duration: 180, easing: "cubic-bezier(.4,0,1,1)" });
lauf = a;
a.onfinish = function(){
if (lauf !== a) return;
setzen(h);
var b = lauf = karte.animate([{ transform: "rotate(-1.5deg) scaleX(0)" }, { transform: "rotate(-1.5deg) scaleX(1)" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" });
b.onfinish = function(){ if (lauf === b) { lauf = null; karte.classList.remove("dreht"); } };
};
}
knopf.addEventListener("click", function(){ drehen(!hinten); });
if (feinZeiger.matches) { karte.addEventListener("pointerenter", function(){ drehen(false); }); karte.addEventListener("pointerleave", function(){ drehen(true); }); }
else karte.addEventListener("click", function(){ drehen(!hinten); });
})();
(function(){
if (SEITE_FEST || !$("#fragen-liste")) return;
var fragen = $$("#fragen-liste details").map(function(d){ return { "@type": "Question", "name": $("summary", d).textContent.trim(), "acceptedAnswer": { "@type": "Answer", "text": $(".antwort", d).textContent.replace(/\s+/g, " ").trim() } }; });
var s = document.createElement("script"); s.type = "application/ld+json";
s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "mainEntity": fragen });
document.head.appendChild(s);
})();
if (kofferAnh.length) $$(".extras-zahl").forEach(function(z){ z.textContent = String(kofferAnh.length); });
strahlBauen();
planZeichnen(false, true);
wegSetzen(0, "start");
passListePruefen();
if (!ruhig() && tagHoch.matches) tagZurueckhalten();
buehneModus();
zeige();
kopfPruefen();
(function(){
var vorbild = $(".hg-vorbild"), n = 0;
if (!vorbild) return;
(function pruefen(){
var unten = hgSchicht[0];
if (unten && unten.o >= 1 && hgEin(unten.e, performance.now()) >= 1) { vorbild.remove(); return; }
if (++n < 40) setTimeout(pruefen, 500);
})();
})();
(function(){
var wand = $(".lars-wand");
if (!wand || !("IntersectionObserver" in window) || ruhig()) return;
wand.classList.add("zu");
var blick = new IntersectionObserver(function(es){
if (!es[0].isIntersecting) return;
blick.disconnect();
if (ruhig()) { wand.classList.remove("zu"); return; }
var mx = wand.clientWidth / 2, my = wand.clientHeight / 2;
[].forEach.call(wand.children, function(li, i){
var gross = li.classList.contains("gross");
li.style.setProperty("--dx", (mx - li.offsetLeft - li.offsetWidth / 2 + (gross ? 0 : Math.cos(i * .52) * 118)) + "px");
li.style.setProperty("--dy", (my - li.offsetTop - li.offsetHeight / 2 + (gross ? 0 : Math.sin(i * .52) * 70)) + "px");
li.style.setProperty("--r", (((i * 37) % 23) - 11) + "deg");
li.style.setProperty("--s", gross ? ".36" : ".8");
});
wand.classList.add("stapel"); wand.classList.remove("zu");
setTimeout(function(){ wand.classList.remove("stapel"); }, 520);
}, { threshold: .3 });
blick.observe(wand);
})();
})();
