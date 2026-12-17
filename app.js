(function () {
  "use strict";
  var DATA = window.TOPICS_DATA || { topics: [] };
  var topics = DATA.topics || [];
  var state = { topic: topics.length ? topics[0].id : null, lang: "el", q: "", platform: "all", theme: "all" };

  var I18N = {
    en: {
      brand: "Cyprus Social Media Questions", brandSub: "Public questions on social media, by topic",
      topicLabel: "Topic", skip: "Skip to content", topicNo: "Topic #", live: "Live", langGroup: "Language",
      heroLead: "What citizens asked in public about CY ONE CARD between 25 Nov and 17 Dec 2026: the questions ranked by frequency, where they were asked, what is publicly observable about who asked them, and the sources.",
      window: "Collection window", generated: "Prepared",
      overview: "What is this and key takeaways",
      ov1t: "What CY ONE CARD is",
      ov1: "A free prepaid social-support bank card, approved by the Council of Ministers on 25 Nov 2026. The first scheme gives €200 for fuel or heating oil, usable only at petrol stations, to about 30,000 low-income pensioners (as reported by Philenews). Applications opened on 7 Dec 2026.",
      ov2t: "What citizens ask most",
      ov2: "From 71 citizen items, 16 public questions were identified and grouped into 10 categories. The leading question, with 4 of 16 (25%), is why the €200 is not paid straight into the bank account or in cash. The next three (when the money will be credited, what the card can buy, and privacy) have 2 each.",
      ov3t: "Where communication gaps sit",
      ov3: "Of the 10 categories, 3 are answered by the official FAQ, 5 partly, 1 is not directly addressed (whether the scheme is only for Cypriots) and 1 is not answered (the cost of issuing the cards to the state). No official payment date is given, and no list of petrol stations selling gas cylinders was found.",
      kpiItems: "Citizen items analysed", kpiItemsNote: "Public comments and posts by citizens that were read, after removing duplicates: Facebook 61, YouTube 7, Instagram 2, X 1.",
      kpiQuestions: "Public questions", kpiQuestionsNote: "Of the 71 items, 16 were questions: they asked for information or challenged something about the card. Complaints without a question were not counted.",
      kpiCats: "Ranked question categories", kpiCatsNote: "The 16 questions were grouped by theme into 10 categories, ranked by how many questions each contains.",
      kpiMix: "Platform mix of questions", kpiMixNote: "Where the 16 questions were posted: Facebook 12, YouTube 4, X 0, Instagram 0.",
      navOverview: "Overview", navAbout: "The initiative", navTop: "Top 10 questions", navAll: "All questions", navPlatforms: "Platforms", navDemo: "Demographics", navMethod: "Methodology", navMedia: "Media context", navSources: "Sources",
      about: "The initiative", aboutSub: "Official facts about CY ONE CARD, from the primary sources listed here.",
      officialName: "Official name", type: "Type", approved: "Approved", opened: "Applications opened", authorities: "Responsible authorities", firstScheme: "First scheme", context: "Context", features: "Core features", primary: "Primary sources",
      top: "Top 10 questions by frequency", topSub: "Ranked by the number of public questions in each category. Open a card to see why citizens raise it, what the official guidance covers, what remains unclear, and the verified citizen questions.",
      rankNote: "JUDGEMENT: only rank 1 stands clearly apart. Ranks 2 to 10 differ by one item each, so their order should be read with caution.",
      searchPh: "Search questions, themes or quotes", platform: "Platform", theme: "Theme", all: "All",
      showing: "Showing", of: "of", categories: "categories",
      questions: "questions", question: "question",
      showDetails: "Why it is asked, official answer and citizen questions",
      why: "Why citizens raise it", officialAnswer: "What the official guidance says", gap: "What remains unclear or unanswered", officialSource: "Official FAQ",
      examples: "Verified citizen questions", noQuote: "No verbatim quote recorded; the summary is shown.",
      translated: "Translation; the original wording is in Greek.", translatedGl: "Original wording in Greeklish:", translatedEn: "Translation; the original wording is in English.",
      link: "Source post", likes: "likes", none: "No categories match your filters.", noteL: "Note", segmentL: "Segment", formL: "Form",
      allQ: "All collected questions", allQSub: "Every public question in the sample, anonymised. Facebook links point to the post, because comment-level links were not available.",
      id: "ID", date: "Date", langL: "Language", summary: "Summary", quote: "Wording", cat: "Category", source: "Source",
      platforms: "Platform breakdown", platformsSub: "Share of the 16 public questions by platform.",
      count: "Count", share: "Share", itemsByPlatform: "Citizen items read, by platform", total: "Total",
      demo: "Observable demographics", demoSub: "Only what is publicly observable is reported. Each finding carries its evidence label.",
      language: "Language of the questions", accountType: "Account type", segments: "Self-disclosed segments", location: "Location", gender: "Gender (aggregate)", age: "Age", privacy: "Privacy limits",
      segmentsNote: "FACT, self-disclosed only.",
      fbQ: "Facebook questioners", fbAll: "All Facebook citizen items", female: "female", male: "male", unknown: "unknown or page",
      legendTitle: "How to read the evidence labels",
      factName: "Confirmed Fact (FACT)", factDef: "Shown directly by the cited source, for example a count of comments or an official statement.",
      estName: "Estimate (ESTIMATE)", estDef: "Rounded, taken from a third party, or dependent on a search query.",
      judName: "Judgement / Assessment (JUDGEMENT)", judDef: "An analytical interpretation of the evidence, not a directly observed figure.",
      notObs: "Not publicly observable",
      method: "Methodology and limits", methodSub: "How the material was collected, what counted as a question, and the limits of the sample.",
      collection: "How the material was collected", qrule: "What counts as a question", limits: "Limits and caveats",
      media: "Media context", mediaSub: "Media-reported context (FACT). Not counted as social media questions.", sentiment: "Wider tone", undated: "Undated in scan", accessed: "Accessed 17 Dec 2026",
      sources: "Numbered sources", sourcesSub: "Public posts, videos and official pages used for this topic.", engagement: "Engagement",
      footer: "Public questions on social media, summarised from publicly available posts and official sources. No commenter is named.",
      ansYes: "Answered", ansPartly: "Partly answered", ansNo: "Not answered", ansNd: "Not directly addressed",
      to: "to"
    },
    el: {
      brand: "Ερωτήματα Πολιτών στα Μέσα Κοινωνικής Δικτύωσης", brandSub: "Δημόσια ερωτήματα στα μέσα κοινωνικής δικτύωσης, ανά θέμα",
      topicLabel: "Θέμα", skip: "Μετάβαση στο περιεχόμενο", topicNo: "Θέμα #", live: "Ενεργό", langGroup: "Γλώσσα",
      heroLead: "Τι ρώτησαν δημόσια οι πολίτες για τη CY ONE CARD από τις 25 Νοεμβρίου έως τις 17 Δεκεμβρίου 2026: τα ερωτήματα κατά σειρά συχνότητας, πού διατυπώθηκαν, τι είναι δημόσια παρατηρήσιμο για όσους τα έθεσαν, και οι πηγές.",
      window: "Περίοδος συλλογής", generated: "Ημερομηνία ετοιμασίας",
      overview: "Τι είναι αυτή η ανάλυση και τα βασικά συμπεράσματα",
      ov1t: "Τι είναι η CY ONE CARD",
      ov1: "Δωρεάν προπληρωμένη τραπεζική κάρτα κοινωνικής στήριξης, την οποία ενέκρινε το Υπουργικό Συμβούλιο στις 25 Νοεμβρίου 2026. Το πρώτο σχέδιο παρέχει €200 για καύσιμα ή πετρέλαιο θέρμανσης, με χρήση μόνο σε πρατήρια, σε περίπου 30.000 χαμηλοσυνταξιούχους (όπως μετέδωσε το Philenews). Οι αιτήσεις άρχισαν στις 7 Δεκεμβρίου 2026.",
      ov2t: "Τι ρωτούν περισσότερο οι πολίτες",
      ov2: "Από 71 στοιχεία πολιτών εντοπίστηκαν 16 δημόσια ερωτήματα, τα οποία ομαδοποιήθηκαν σε 10 κατηγορίες. Το πρώτο σε συχνότητα ερώτημα, με 4 από 16 (25%), είναι γιατί τα €200 δεν καταβάλλονται απευθείας στον τραπεζικό λογαριασμό ή σε μετρητά. Τα τρία επόμενα (πότε θα πιστωθούν τα χρήματα, τι μπορεί να αγοραστεί με την κάρτα και η προστασία προσωπικών δεδομένων) έχουν από 2.",
      ov3t: "Πού εντοπίζονται κενά επικοινωνίας",
      ov3: "Από τις 10 κατηγορίες, 3 απαντώνται από τις επίσημες Συχνές Ερωτήσεις, 5 εν μέρει, 1 δεν απαντάται ευθέως (αν το σχέδιο αφορά μόνο Κύπριους) και 1 δεν απαντάται (το κόστος έκδοσης των καρτών για το κράτος). Δεν δίνεται επίσημη ημερομηνία καταβολής και δεν εντοπίστηκε κατάλογος πρατηρίων που πωλούν φιάλες υγραερίου.",
      kpiItems: "Στοιχεία πολιτών που αναλύθηκαν", kpiItemsNote: "Δημόσια σχόλια και αναρτήσεις πολιτών που διαβάστηκαν, μετά την αφαίρεση διπλών: Facebook 61, YouTube 7, Instagram 2, X 1.",
      kpiQuestions: "Δημόσια ερωτήματα", kpiQuestionsNote: "Από τα 71 στοιχεία, τα 16 ήταν ερωτήματα: ζητούσαν πληροφορία ή αμφισβητούσαν κάτι σχετικά με την κάρτα. Παράπονα χωρίς ερώτημα δεν προσμετρήθηκαν.",
      kpiCats: "Κατηγορίες ερωτημάτων", kpiCatsNote: "Τα 16 ερωτήματα ομαδοποιήθηκαν ανά θεματική σε 10 κατηγορίες, οι οποίες κατατάσσονται με βάση τον αριθμό ερωτημάτων που περιέχουν.",
      kpiMix: "Κατανομή ερωτημάτων ανά πλατφόρμα", kpiMixNote: "Πού αναρτήθηκαν τα 16 ερωτήματα: Facebook 12, YouTube 4, X 0, Instagram 0.",
      navOverview: "Επισκόπηση", navAbout: "Η πρωτοβουλία", navTop: "Τα 10 πρώτα ερωτήματα", navAll: "Όλα τα ερωτήματα", navPlatforms: "Πλατφόρμες", navDemo: "Δημογραφικά", navMethod: "Μεθοδολογία", navMedia: "Πλαίσιο από τα ΜΜΕ", navSources: "Πηγές",
      about: "Η πρωτοβουλία", aboutSub: "Επίσημα στοιχεία για τη CY ONE CARD, από τις κύριες πηγές που παρατίθενται εδώ.",
      officialName: "Επίσημη ονομασία", type: "Είδος", approved: "Έγκριση", opened: "Έναρξη αιτήσεων", authorities: "Αρμόδιες αρχές", firstScheme: "Πρώτο σχέδιο", context: "Πλαίσιο", features: "Βασικά χαρακτηριστικά", primary: "Κύριες πηγές",
      top: "Τα 10 πρώτα ερωτήματα κατά συχνότητα", topSub: "Κατάταξη με βάση τον αριθμό δημόσιων ερωτημάτων σε κάθε κατηγορία. Ανοίξτε μια κάρτα για να δείτε γιατί το θέτουν οι πολίτες, τι καλύπτει η επίσημη καθοδήγηση, τι παραμένει ασαφές και τα επαληθευμένα ερωτήματα πολιτών.",
      rankNote: "JUDGEMENT: μόνο η 1η θέση ξεχωρίζει καθαρά. Οι θέσεις 2 έως 10 διαφέρουν κατά ένα στοιχείο η καθεμία, συνεπώς η σειρά τους πρέπει να διαβάζεται με επιφύλαξη.",
      searchPh: "Αναζήτηση σε ερωτήματα, θεματικές ή διατυπώσεις", platform: "Πλατφόρμα", theme: "Θεματική", all: "Όλα",
      showing: "Εμφανίζονται", of: "από", categories: "κατηγορίες",
      questions: "ερωτήματα", question: "ερώτημα",
      showDetails: "Γιατί τίθεται, επίσημη απάντηση και ερωτήματα πολιτών",
      why: "Γιατί το θέτουν οι πολίτες", officialAnswer: "Τι αναφέρει η επίσημη καθοδήγηση", gap: "Τι παραμένει ασαφές ή αναπάντητο", officialSource: "Επίσημες Συχνές Ερωτήσεις",
      examples: "Επαληθευμένα ερωτήματα πολιτών", noQuote: "Δεν καταγράφηκε αυτολεξεί διατύπωση, παρατίθεται η σύνοψη.",
      translated: "Απόδοση στα ελληνικά. Η αρχική διατύπωση είναι στα αγγλικά.", translatedGl: "Αρχική διατύπωση σε Greeklish:", translatedEn: "Translation.",
      link: "Ανάρτηση πηγής", likes: "«μου αρέσει»", none: "Καμία κατηγορία δεν αντιστοιχεί στα φίλτρα.", noteL: "Σημείωση", segmentL: "Ομάδα", formL: "Μορφή",
      allQ: "Όλα τα ερωτήματα που συλλέχθηκαν", allQSub: "Κάθε δημόσιο ερώτημα του δείγματος, ανωνυμοποιημένο. Οι σύνδεσμοι Facebook οδηγούν στην ανάρτηση, καθώς δεν υπήρχαν σύνδεσμοι σε επίπεδο σχολίου.",
      id: "Κωδ.", date: "Ημερομηνία", langL: "Γλώσσα", summary: "Σύνοψη", quote: "Διατύπωση", cat: "Κατηγορία", source: "Πηγή",
      platforms: "Κατανομή ανά πλατφόρμα", platformsSub: "Μερίδιο των 16 δημόσιων ερωτημάτων ανά πλατφόρμα.",
      count: "Αριθμός", share: "Μερίδιο", itemsByPlatform: "Στοιχεία πολιτών που διαβάστηκαν, ανά πλατφόρμα", total: "Σύνολο",
      demo: "Παρατηρήσιμα δημογραφικά στοιχεία", demoSub: "Καταγράφεται μόνο ό,τι είναι δημόσια παρατηρήσιμο. Κάθε εύρημα φέρει την ετικέτα τεκμηρίωσής του.",
      language: "Γλώσσα των ερωτημάτων", accountType: "Τύπος λογαριασμού", segments: "Αυτοδηλούμενες ομάδες", location: "Τόπος", gender: "Φύλο (συγκεντρωτικά)", age: "Ηλικία", privacy: "Όρια ιδιωτικότητας",
      segmentsNote: "FACT, μόνο αυτοδηλούμενα στοιχεία.",
      fbQ: "Ερωτώντες στο Facebook", fbAll: "Όλα τα στοιχεία πολιτών στο Facebook", female: "γυναίκες", male: "άνδρες", unknown: "άγνωστο ή σελίδα",
      legendTitle: "Πώς διαβάζονται οι ετικέτες τεκμηρίωσης",
      factName: "Επιβεβαιωμένο Στοιχείο (FACT)", factDef: "Προκύπτει άμεσα από την πηγή που αναφέρεται, για παράδειγμα από καταμέτρηση σχολίων ή από επίσημη δήλωση.",
      estName: "Εκτίμηση (ESTIMATE)", estDef: "Στρογγυλοποιημένο στοιχείο, στοιχείο από τρίτη πηγή ή στοιχείο που εξαρτάται από την αναζήτηση.",
      judName: "Κρίση / Αξιολόγηση (JUDGEMENT)", judDef: "Αναλυτική ερμηνεία των στοιχείων και όχι άμεσα παρατηρηθέν μέγεθος.",
      notObs: "Μη παρατηρήσιμο δημόσια",
      method: "Μεθοδολογία και όρια", methodSub: "Πώς συλλέχθηκε το υλικό, τι θεωρήθηκε ερώτημα και ποια είναι τα όρια του δείγματος.",
      collection: "Πώς συλλέχθηκε το υλικό", qrule: "Τι θεωρείται ερώτημα", limits: "Όρια και επιφυλάξεις",
      media: "Πλαίσιο από τα ΜΜΕ", mediaSub: "Πλαίσιο από δημοσιεύματα (FACT). Δεν προσμετράται στα ερωτήματα των μέσων κοινωνικής δικτύωσης.", sentiment: "Γενικότερος τόνος", undated: "Χωρίς ημερομηνία στην καταγραφή", accessed: "Πρόσβαση στις 17 Δεκεμβρίου 2026",
      sources: "Αριθμημένες πηγές", sourcesSub: "Δημόσιες αναρτήσεις, βίντεο και επίσημες σελίδες που χρησιμοποιήθηκαν για αυτό το θέμα.", engagement: "Απήχηση",
      footer: "Δημόσια ερωτήματα στα μέσα κοινωνικής δικτύωσης, με βάση δημόσια διαθέσιμες αναρτήσεις και επίσημες πηγές. Κανένας σχολιαστής δεν κατονομάζεται.",
      ansYes: "Απαντήθηκε", ansPartly: "Απαντήθηκε εν μέρει", ansNo: "Δεν απαντήθηκε", ansNd: "Δεν απαντάται ευθέως",
      to: "έως"
    }
  };

  function lg() { return state.lang; }
  function t(k) { return (I18N[lg()] && I18N[lg()][k]) || I18N.en[k] || k; }
  function tx(o) { if (o == null) return ""; if (typeof o === "string") return o; return o[lg()] != null ? o[lg()] : (o.en || ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function topic() { for (var i = 0; i < topics.length; i++) if (topics[i].id === state.topic) return topics[i]; return topics[0]; }
  function pct(n) { var s = String(n); if (lg() === "el") s = s.replace(".", ","); return s + "%"; }
  function fmtDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}/.test(iso)) return iso || "";
    var m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var mel = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];
    var p = iso.slice(0, 10).split("-"); var mo = parseInt(p[1], 10) - 1;
    return parseInt(p[2], 10) + " " + (lg() === "el" ? mel[mo] : m[mo]) + " " + p[0];
  }
  function anyDate(s) { if (/^\d{4}-\d{2}-\d{2}/.test(s)) return fmtDate(s); if (/^accessed/.test(s)) return t("accessed"); return t("undated"); }
  function link(url, text) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + "</a>"; }
  function badge(k) {
    var names = { FACT: "factName", ESTIMATE: "estName", JUDGEMENT: "judName" };
    return '<span class="badge ' + k + '" title="' + esc(t(names[k])) + '">' + k + "</span>";
  }
  function labelled(text) {
    return esc(text).replace(/\b(FACT|ESTIMATE|JUDGEMENT)\b/g, function (m) { return badge(m); });
  }
  function statusBadge(s) {
    var key = { yes: "ansYes", partly: "ansPartly", no: "ansNo", nd: "ansNd" }[s] || "ansNd";
    return '<span class="ans ' + esc(s) + '">' + esc(t(key)) + "</span>";
  }
  function platName(p) { return p; }
  var PCOLOR = { Facebook: "#24406f", YouTube: "#b23a3a", X: "#3a3f4a", Instagram: "#c08a3e" };

  function legend() {
    return "<div class='legend-box'><h3>" + esc(t("legendTitle")) + "</h3><dl class='legend'>" +
      [["FACT","factName","factDef"],["ESTIMATE","estName","estDef"],["JUDGEMENT","judName","judDef"]].map(function (r) {
        return "<div class='legend-item'><dt><span class='badge " + r[0] + "'>" + r[0] + "</span> <b>" + esc(t(r[1])) + "</b></dt><dd>" + esc(t(r[2])) + "</dd></div>";
      }).join("") + "</dl></div>";
  }

  function renderHeader() {
    var sel = document.getElementById("topicSelect");
    sel.innerHTML = topics.map(function (tp) { return '<option value="' + esc(tp.id) + '">' + esc("#" + tp.number + " · " + tp.short_name) + "</option>"; }).join("");
    sel.value = state.topic;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); el.setAttribute("aria-label", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lg())); });
    document.documentElement.lang = lg();
    document.title = t("brand") + ": " + topic().short_name;
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", t("heroLead"));
  }

  function renderHero(tp) {
    var m = tp.metadata, w = m.collection_window.split(" to ");
    document.getElementById("heroEyebrow").textContent = t("topicNo") + tp.number + " · " + t("live");
    document.getElementById("heroTitle").textContent = tp.short_name;
    document.getElementById("heroLead").textContent = t("heroLead");
    document.getElementById("heroMeta").innerHTML =
      "<span>" + esc(t("window")) + ": <b>" + esc(fmtDate(w[0])) + " " + esc(t("to")) + " " + esc(fmtDate(w[1])) + "</b></span>" +
      "<span>" + esc(t("generated")) + ": <b>" + esc(fmtDate(m.generated)) + "</b></span>";
  }

  function renderOverview() {
    document.getElementById("overview").innerHTML = "<h2>" + esc(t("overview")) + "</h2><div class='ov-grid'>" +
      [["ov1t","ov1"],["ov2t","ov2"],["ov3t","ov3"]].map(function (p, i) {
        return "<div class='ov ov" + (i + 1) + "'><h3>" + esc(t(p[0])) + "</h3><p>" + esc(t(p[1])) + "</p></div>";
      }).join("") + "</div>";
  }

  function renderKpis(tp) {
    var c = tp.corpus_counts, pb = tp.platform_breakdown.questions;
    var mix = pb.map(function (p) { return '<span style="width:' + p.share_pct + '%;background:' + (PCOLOR[p.platform] || "#999") + '"></span>'; }).join("");
    var mixText = pb.map(function (p) { return esc(p.platform) + " " + pct(p.share_pct); }).join(" · ");
    document.getElementById("kpis").innerHTML =
      '<div class="kpi"><div class="v">' + c.citizen_items_total + '</div><div class="l">' + esc(t("kpiItems")) + '</div><div class="s">' + esc(t("kpiItemsNote")) + "</div></div>" +
      '<div class="kpi"><div class="v">' + c.questions_total + '</div><div class="l">' + esc(t("kpiQuestions")) + '</div><div class="s">' + esc(t("kpiQuestionsNote")) + "</div></div>" +
      '<div class="kpi"><div class="v">' + tp.top_questions.length + '</div><div class="l">' + esc(t("kpiCats")) + '</div><div class="s">' + esc(t("kpiCatsNote")) + "</div></div>" +
      '<div class="kpi"><div class="l kpi-h">' + esc(t("kpiMix")) + '</div><div class="s mixtext">' + mixText + '</div><div class="mix" role="img" aria-label="' + esc(t("kpiMix") + ": " + mixText) + '">' + mix + '</div><div class="s">' + esc(t("kpiMixNote")) + "</div></div>";
  }

  function renderAbout(tp) {
    var o = tp.initiative;
    function row(k, v) { return "<div class='fact'><dt>" + esc(t(k)) + "</dt><dd>" + v + "</dd></div>"; }
    document.getElementById("about").innerHTML = "<h2>" + esc(t("about")) + "</h2><p class='sub'>" + esc(t("aboutSub")) + "</p><div class='two'><div><dl class='facts'>" +
      row("officialName", "CY ONE CARD") + row("type", esc(tx(o.type))) + row("approved", labelled(tx(o.approved))) + row("opened", labelled(tx(o.applications_opened))) +
      row("authorities", "<ul class='clean'>" + o.responsible_authorities.map(function (a) { return "<li>" + esc(tx(a)) + "</li>"; }).join("") + "</ul>") +
      row("firstScheme", labelled(tx(o.first_scheme))) + row("context", esc(tx(o.context))) +
      "</dl><p class='plain'>" + esc(tx(o.explain)) + "</p></div><div><h3 class='mt0'>" + esc(t("features")) + "</h3><ul class='clean'>" +
      o.core_features.map(function (f) { return "<li>" + esc(tx(f)) + "</li>"; }).join("") +
      "</ul><h3>" + esc(t("primary")) + "</h3><ul class='clean'>" +
      o.primary_sources.map(function (s, i) { return "<li>" + link(tp.initiative_urls[i], tx(s)) + "</li>"; }).join("") + "</ul></div></div>";
  }

  function fillFilters(tp) {
    var plats = {}; tp.questions.forEach(function (q) { plats[q.platform] = 1; });
    var ps = document.getElementById("fPlatform");
    ps.innerHTML = '<option value="all">' + esc(t("platform") + ": " + t("all")) + "</option>" + Object.keys(plats).map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + "</option>"; }).join("");
    ps.value = state.platform;
    var ts = document.getElementById("fTheme");
    ts.innerHTML = '<option value="all">' + esc(t("theme") + ": " + t("all")) + "</option>" + tp.top_questions.map(function (c) { return '<option value="' + esc(c.cls) + '">' + esc(tx(c.theme)) + "</option>"; }).join("");
    ts.value = state.theme;
    document.getElementById("fSearch").value = state.q;
  }

  function questionsOf(tp, cls) { return tp.questions.filter(function (q) { return q.cls === cls; }); }

  function quoteHtml(q) {
    if (!q.quote) return "<div class='src'>" + esc(t("noQuote")) + "</div>";
    var text = tx(q.quote);
    var html = "<blockquote>«" + esc(text.replace(/^«|»$/g, "")) + "»</blockquote>";
    if (lg() === "en" && q.orig === "el") html += "<div class='src'>" + esc(t("translated")) + "</div>";
    if (lg() === "el" && q.orig === "en") html += "<div class='src'>" + esc(t("translated")) + "</div>";
    if (q.orig === "greeklish") html += "<div class='src'>" + esc(t("translatedGl")) + " " + esc(q.orig_text) + "</div>";
    return html;
  }

  function renderTop(tp) {
    var max = Math.max.apply(null, tp.top_questions.map(function (c) { return c.count; }));
    var needle = state.q.trim().toLowerCase();
    var list = tp.top_questions.filter(function (c) {
      if (state.theme !== "all" && c.cls !== state.theme) return false;
      var qs = questionsOf(tp, c.cls);
      if (state.platform !== "all" && !qs.some(function (q) { return q.platform === state.platform; })) return false;
      if (needle) {
        var hay = [tx(c.title), tx(c.theme), tx(c.official), tx(c.why), tx(c.gap)].concat(qs.map(function (q) { return tx(q.gist) + " " + (q.quote ? tx(q.quote) : ""); })).join(" ").toLowerCase();
        if (hay.indexOf(needle) === -1) return false;
      }
      return true;
    });
    document.getElementById("fCount").textContent = t("showing") + " " + list.length + " " + t("of") + " " + tp.top_questions.length + " " + t("categories");
    var html = list.map(function (c) {
      var qs = questionsOf(tp, c.cls);
      if (state.platform !== "all") qs = qs.filter(function (q) { return q.platform === state.platform; });
      var plats = Object.keys(c.by_platform).map(function (p) { return '<span class="pill ' + esc(p) + '">' + esc(p) + " " + c.by_platform[p] + "</span>"; }).join("");
      var ex = qs.map(function (q) {
        return "<li><div class='ex-head'><span class='qid'>" + esc(q.id) + "</span><span class='pill " + esc(q.platform) + "'>" + esc(q.platform) + "</span><span>" + esc(fmtDate(q.date)) + "</span><span>" + esc(tx(q.lang)) + "</span></div>" +
          "<div class='gist'>" + esc(tx(q.gist)) + "</div>" + quoteHtml(q) +
          "<div class='src'>" + esc(tx(q.source_title)) + " · " + q.likes + " " + esc(t("likes")) + " · " + link(q.url, t("link")) + "</div>" +
          (q.note ? "<div class='src'>" + esc(t("noteL")) + ": " + esc(tx(q.note)) + "</div>" : "") + "</li>";
      }).join("");
      return '<li class="q"><div class="q-head"><div class="rank">' + c.rank + "</div>" +
        '<div class="q-main"><div class="q-title">' + esc(tx(c.title)) + "</div>" +
        '<div class="q-meta"><span class="pill">' + esc(tx(c.theme)) + "</span>" + plats + statusBadge(c.status) + "</div></div>" +
        '<div class="q-count"><div class="n">' + c.count + '</div><div class="p">' + esc(c.count === 1 ? t("question") : t("questions")) + " · " + pct(c.share_pct) + "</div></div></div>" +
        '<div class="bar" aria-hidden="true"><span style="width:' + (c.count / max * 100) + '%"></span></div>' +
        "<details><summary>" + esc(t("showDetails")) + '</summary><div class="q-body">' +
        "<div class='explain'><h4>" + esc(t("why")) + "</h4><p>" + esc(tx(c.why)) + "</p></div>" +
        "<div class='official'><h4>" + esc(t("officialAnswer")) + " " + statusBadge(c.status) + "</h4><p>" + labelled(tx(c.official)) +
        (c.official_url ? " · " + link(c.official_url, t("officialSource")) : "") + "</p></div>" +
        "<div class='gap'><h4>" + esc(t("gap")) + "</h4><p>" + esc(tx(c.gap)) + "</p></div>" +
        "<h3>" + esc(t("examples")) + " (" + qs.length + ")</h3><ul class='ex'>" + ex + "</ul></div></details></li>";
    }).join("");
    document.getElementById("qlist").innerHTML = html || '<li class="empty">' + esc(t("none")) + "</li>";
    document.getElementById("rankNote").innerHTML = labelled(t("rankNote"));
  }

  function renderAll(tp) {
    var cards = tp.questions.map(function (q) {
      return "<article class='acard'><div class='ex-head'><span class='qid'>" + esc(q.id) + "</span><span class='pill " + esc(q.platform) + "'>" + esc(q.platform) + "</span><span class='pill'>" + esc(q.cls) + "</span></div>" +
        "<dl class='akv'><div><dt>" + esc(t("date")) + "</dt><dd>" + esc(fmtDate(q.date)) + "</dd></div><div><dt>" + esc(t("langL")) + "</dt><dd>" + esc(tx(q.lang)) + "</dd></div><div><dt>" + esc(t("formL")) + "</dt><dd>" + esc(tx(q.explicit)) + "</dd></div></dl>" +
        "<div class='gist'>" + esc(tx(q.gist)) + "</div>" + quoteHtml(q) +
        (q.segment ? "<div class='src'>" + esc(t("segmentL")) + ": " + labelled(tx(q.segment)) + "</div>" : "") +
        (q.note ? "<div class='src'>" + esc(t("noteL")) + ": " + esc(tx(q.note)) + "</div>" : "") +
        "<div class='src'>" + esc(tx(q.source_title)) + " · " + q.likes + " " + esc(t("likes")) + " · " + link(q.url, t("link")) + "</div></article>";
    }).join("");
    document.getElementById("allq").innerHTML = "<h2>" + esc(t("allQ")) + " (" + tp.questions.length + ")</h2><p class='sub'>" + esc(t("allQSub")) + "</p><div class='acards'>" + cards + "</div>";
  }

  function donut(pb, total) {
    var r = 80, cx = 110, cy = 110, C = 2 * Math.PI * r, off = 0;
    var segs = pb.filter(function (p) { return p.count > 0; }).map(function (p) {
      var len = C * p.count / total;
      var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (PCOLOR[p.platform] || "#999") + '" stroke-width="34" stroke-dasharray="' + len.toFixed(2) + " " + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 ' + cx + " " + cy + ')"></circle>';
      off += len; return s;
    }).join("");
    return '<svg viewBox="0 0 220 220" role="img" aria-label="' + esc(pb.map(function (p) { return p.platform + " " + pct(p.share_pct); }).join(", ")) + '">' + segs +
      '<text x="110" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="#16284a">' + total + '</text><text x="110" y="128" text-anchor="middle" font-size="12" fill="#5d6473">' + esc(t("questions")) + "</text></svg>";
  }

  function renderPlatforms(tp) {
    var pb = tp.platform_breakdown.questions;
    var bars = pb.map(function (p) {
      return '<div class="pbar"><div class="top"><span>' + esc(p.platform) + "</span><span>" + p.count + " · " + pct(p.share_pct) + '</span></div><div class="track"><div class="fill" style="width:' + p.share_pct + "%;background:" + (PCOLOR[p.platform] || "#999") + '"></div></div></div>';
    }).join("");
    var legendL = pb.map(function (p) { return '<li><i style="background:' + (PCOLOR[p.platform] || "#999") + '"></i>' + esc(p.platform) + ": " + p.count + " (" + pct(p.share_pct) + ")</li>"; }).join("");
    var by = tp.corpus_counts.citizen_items_by_platform;
    var items = ["Facebook","YouTube","Instagram","X"].map(function (k) { return "<tr><td>" + esc(k) + "</td><td class='num'>" + by[k] + "</td></tr>"; }).join("");
    document.getElementById("platforms").innerHTML = "<h2>" + esc(t("platforms")) + "</h2><p class='sub'>" + esc(t("platformsSub")) + "</p>" +
      "<div class='two'><div><div class='donut-wrap'>" + donut(pb, tp.corpus_counts.questions_total) + "<ul class='dlegend'>" + legendL + "</ul></div><div class='pbars'>" + bars + "</div></div>" +
      "<div>" + tp.platform_breakdown.narrative.map(function (p) { return "<p>" + labelled(tx(p)) + "</p>"; }).join("") +
      "<p class='plain'>" + esc(tx(tp.platform_breakdown.plain)) + "</p>" +
      "<h3>" + esc(t("itemsByPlatform")) + "</h3><table><thead><tr><th>" + esc(t("platform")) + "</th><th class='num'>" + esc(t("count")) + "</th></tr></thead><tbody>" + items + "<tr><th>" + esc(t("total")) + "</th><th class='num'>" + tp.corpus_counts.citizen_items_total + "</th></tr></tbody></table></div></div>";
  }

  function miniRows(counts, labels) {
    var keys = Object.keys(counts);
    var max = Math.max.apply(null, keys.map(function (k) { return counts[k]; }).concat([1]));
    return '<div class="mini">' + keys.map(function (k) {
      return '<div class="row"><span>' + esc(labels && labels[k] ? tx(labels[k]) : k) + "</span><b>" + counts[k] + '</b><div class="track"><span style="width:' + (counts[k] / max * 100) + '%"></span></div></div>';
    }).join("") + "</div>";
  }

  function renderDemo(tp) {
    var d = tp.demographics;
    var langCounts = {}, langLabels = {};
    Object.keys(d.language.counts).forEach(function (k) { langCounts[k] = d.language.counts[k]; langLabels[k] = d.language.labels[k]; });
    var segs = '<p class="note">' + labelled(t("segmentsNote")) + '</p><ul class="clean">' + d.segments.items.map(function (s) { return "<li>" + esc(tx(s)) + ": <b>" + s.count + "</b> " + (s.label ? badge(s.label) : "") + "</li>"; }).join("") + "</ul>";
    var loc = '<ul class="clean">' + d.location.items.map(function (s) { return "<li>" + esc(tx(s)) + ": <b>" + s.count + "</b></li>"; }).join("") + "</ul>";
    var fq = d.gender.fq, fa = d.gender.fa;
    var gender = "<p class='note'><b>" + esc(t("fbQ")) + ":</b> " + fq.female + " " + esc(t("female")) + ", " + fq.male + " " + esc(t("male")) + "</p>" +
      "<p class='note'><b>" + esc(t("fbAll")) + ":</b> " + fa.female + " " + esc(t("female")) + ", " + fa.male + " " + esc(t("male")) + ", " + fa.unknown_or_page + " " + esc(t("unknown")) + "</p>" +
      "<p class='note'>YouTube: " + esc(tx(d.gender.youtube)) + "</p><p class='note'><i>" + esc(tx(d.gender.basis)) + "</i></p>";
    document.getElementById("demo").innerHTML = "<h2>" + esc(t("demo")) + "</h2><p class='sub'>" + esc(t("demoSub")) + "</p>" + legend() +
      "<p class='plain'>" + esc(tx(d.why_not_measured)) + "</p>" +
      "<div class='demo-grid'>" +
      "<div class='demo'><h3>" + esc(t("language")) + " " + badge("FACT") + "</h3>" + miniRows(langCounts, langLabels) + "</div>" +
      "<div class='demo'><h3>" + esc(t("accountType")) + "</h3>" + miniRows(d.account_type.counts, d.account_type.labels) + "<p class='note'>" + labelled(tx(d.account_type.label)) + "</p></div>" +
      "<div class='demo'><h3>" + esc(t("segments")) + "</h3>" + segs + "</div>" +
      "<div class='demo'><h3>" + esc(t("location")) + " " + badge("FACT") + "</h3>" + loc + "</div>" +
      "<div class='demo'><h3>" + esc(t("gender")) + " " + badge("ESTIMATE") + "</h3>" + gender + "</div>" +
      "<div class='demo'><h3>" + esc(t("age")) + " <span class='badge obs'>" + esc(t("notObs")) + "</span></h3><p class='note'>" + labelled(tx(d.age.note)) + "</p></div>" +
      "</div><div class='callout'><b>" + esc(t("privacy")) + ":</b> " + esc(tx(d.privacy_limits)) + "</div>";
  }

  function renderMethod(tp) {
    var m = tp.methodology;
    document.getElementById("method").innerHTML = "<h2>" + esc(t("method")) + "</h2><p class='sub'>" + esc(t("methodSub")) + "</p>" + legend() +
      "<h3>" + esc(t("collection")) + "</h3><ul class='clean'>" + m.collection.map(function (x) { return "<li>" + labelled(tx(x)) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + esc(t("qrule")) + "</h3><p>" + esc(tx(m.question_rule)) + "</p>" +
      "<h3>" + esc(t("limits")) + "</h3><ul class='clean'>" + m.limits.map(function (x) { return "<li>" + labelled(tx(x)) + "</li>"; }).join("") + "</ul>";
  }

  function renderMedia(tp) {
    document.getElementById("media").innerHTML = "<h2>" + esc(t("media")) + "</h2><p class='sub'>" + esc(t("mediaSub")) + "</p><ul class='clean'>" +
      tp.media.map(function (i) { return "<li><b>" + esc(anyDate(i.date)) + "</b> · " + esc(tx(i.outlet)) + ": " + esc(tx(i.point)) + " · " + link(i.url, t("source")) + "</li>"; }).join("") +
      "</ul><div class='callout'><b>" + esc(t("sentiment")) + "</b> " + badge("JUDGEMENT") + "<br>" + esc(tx(tp.sentiment)) + "</div>";
  }

  function renderSources(tp) {
    document.getElementById("sources").innerHTML = "<h2>" + esc(t("sources")) + " (" + tp.sources.length + ")</h2><p class='sub'>" + esc(t("sourcesSub")) + "</p><ol class='sources'>" +
      tp.sources.map(function (s) {
        return "<li><span class='src-label'>" + link(s.url, tx(s.label)) + "</span><span class='src-meta'><span class='pill " + esc(s.platform) + "'>" + esc(tx({en: s.platform, el: s.platform === "Web (official)" ? "Ιστότοπος (επίσημος)" : s.platform})) + "</span> · " + esc(anyDate(s.date)) +
          (s.engagement ? " · " + esc(t("engagement")) + ": " + labelled(tx(s.engagement)) + "</span></li>" : "</span></li>");
      }).join("") + "</ol>";
  }

  function renderAllSections() {
    var tp = topic(); if (!tp) return;
    renderHeader(); renderHero(tp); renderOverview(); renderKpis(tp); renderAbout(tp); fillFilters(tp); renderTop(tp); renderAll(tp);
    renderPlatforms(tp); renderDemo(tp); renderMethod(tp); renderMedia(tp); renderSources(tp);
  }

  function urlLang() {
    var m = (location.search || "").match(/[?&]lang=(el|en)\b/i);
    if (m) return m[1].toLowerCase();
    var h = (location.hash || "").match(/lang=(el|en)\b/i);
    return h ? h[1].toLowerCase() : null;
  }
  function setLang(l, remember) {
    state.lang = l === "en" ? "en" : "el";
    if (remember) { try { localStorage.setItem("csmq-lang", state.lang); } catch (e) {} }
    var open = []; document.querySelectorAll(".q details").forEach(function (d, i) { if (d.open) open.push(i); });
    renderAllSections();
    document.querySelectorAll(".q details").forEach(function (d, i) { if (open.indexOf(i) !== -1) d.open = true; });
  }

  function init() {
    var saved = null; try { saved = localStorage.getItem("csmq-lang"); } catch (e) {}
    var u = urlLang();
    state.lang = u || (saved === "el" || saved === "en" ? saved : "el");
    if (u) { try { localStorage.setItem("csmq-lang", u); } catch (e) {} }
    document.getElementById("topicSelect").addEventListener("change", function (e) { state.topic = e.target.value; state.q = ""; state.platform = "all"; state.theme = "all"; renderAllSections(); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); }); });
    document.getElementById("fSearch").addEventListener("input", function (e) { state.q = e.target.value; renderTop(topic()); });
    document.getElementById("fPlatform").addEventListener("change", function (e) { state.platform = e.target.value; renderTop(topic()); });
    document.getElementById("fTheme").addEventListener("change", function (e) { state.theme = e.target.value; renderTop(topic()); });
    renderAllSections();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
