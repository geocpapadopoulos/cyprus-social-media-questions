(function () {
  "use strict";
  var DATA = window.TOPICS_DATA || { topics: [] };
  var topics = DATA.topics || [];
  var state = { topic: topics.length ? topics[0].id : null, lang: "en", q: "", platform: "all", theme: "all" };

  var I18N = {
    en: {
      brand: "Cyprus Social Media Questions", brandSub: "Public questions on social media, by topic",
      topicLabel: "Topic", langLabel: "Language", skip: "Skip to content",
      topicNo: "Topic #", live: "Live",
      heroLead: "What citizens asked in public about CY ONE CARD: the questions ranked by how often they appeared, where they appeared, who asked them (only what is publicly observable) and the sources.",
      window: "Collection window", generated: "Prepared",
      kpiItems: "Citizen items analysed", kpiItemsSub: "Public comments and posts read",
      kpiQuestions: "Distinct public questions", kpiQuestionsSub: "Grouped into ranked categories",
      kpiCats: "Ranked question categories", kpiCatsSub: "Top 10 by observed frequency",
      kpiMix: "Platform mix of questions",
      navAbout: "The initiative", navTop: "Top 10 questions", navAll: "All questions", navPlatforms: "Platform breakdown", navDemo: "Demographics", navMethod: "Methodology and limits", navMedia: "Media context", navSources: "Sources",
      about: "The initiative", aboutSub: "Official facts about CY ONE CARD, from the primary sources listed below.",
      officialName: "Official name", type: "Type", approved: "Approved", opened: "Applications opened", authorities: "Responsible authorities", firstScheme: "First scheme", context: "Context", features: "Core features", primary: "Primary sources",
      top: "Top 10 questions by frequency", topSub: "Ranked by the number of public questions observed in each category. Open a row to see the official answer status and the verified citizen questions.",
      search: "Search questions", searchPh: "Search questions, themes or quotes", platform: "Platform", theme: "Theme", all: "All",
      showing: "Showing", of: "of", categories: "categories",
      questions: "questions", question: "question", ofQuestions: "of questions", themeL: "Theme",
      showDetails: "Show citizen questions and official answer",
      officialAnswer: "Official answer", officialSource: "Official FAQ",
      examples: "Verified citizen questions", noQuote: "No verbatim quote recorded; summary shown.",
      gist: "Summary", link: "Source post", likes: "likes", none: "No categories match your filters.",
      allQ: "All collected questions", allQSub: "Every public question in the sample, anonymised. Facebook links point to the post (comment-level links were not available).",
      id: "ID", date: "Date", lang: "Language", summary: "Summary", quote: "Verbatim quote", cat: "Category", source: "Source",
      platforms: "Platform breakdown", platformsSub: "Share of the public questions by platform.",
      count: "Count", share: "Share", itemsByPlatform: "Citizen items read, by platform",
      demo: "Observable demographics and methodology limits", demoSub: "Only what is publicly observable is reported. Each finding carries its evidence label.",
      language: "Language of the questions", accountType: "Account type", segments: "Self-disclosed segments", location: "Location", gender: "Gender (aggregate)", age: "Age", privacy: "Privacy limits",
      fbQ: "Facebook questioners", fbAll: "All Facebook citizen items", female: "female", male: "male", unknown: "unknown or page",
      labelLegend: "Evidence labels",
      method: "Methodology and limits", collection: "How the material was collected", qrule: "What counts as a question", limits: "Limits and caveats",
      media: "Media context", mediaSub: "Media-reported context, not counted as social media questions.", sentiment: "Wider tone",
      sources: "Numbered sources", sourcesSub: "Public posts, videos and official pages used for this topic.", engagement: "Engagement",
      footer: "Public questions on social media, summarised from publicly available posts and official sources. No commenter is named.",
      ansYes: "Answered", ansPartly: "Partly answered", ansNo: "Not answered", ansNd: "Not directly addressed",
      moreTopics: "Further topics will be added here.",
      plat: {}
    },
    el: {
      brand: "Ερωτήματα Πολιτών στα Μέσα Κοινωνικής Δικτύωσης", brandSub: "Δημόσια ερωτήματα στα μέσα κοινωνικής δικτύωσης, ανά θέμα",
      topicLabel: "Θέμα", langLabel: "Γλώσσα", skip: "Μετάβαση στο περιεχόμενο",
      topicNo: "Θέμα #", live: "Ενεργό",
      heroLead: "Τι ρώτησαν δημόσια οι πολίτες για τη CY ONE CARD: τα ερωτήματα κατά σειρά συχνότητας, πού εμφανίστηκαν, ποιοι τα έθεσαν (μόνο ό,τι είναι δημόσια παρατηρήσιμο) και οι πηγές.",
      window: "Περίοδος συλλογής", generated: "Ημερομηνία",
      kpiItems: "Στοιχεία πολιτών που αναλύθηκαν", kpiItemsSub: "Δημόσια σχόλια και αναρτήσεις που διαβάστηκαν",
      kpiQuestions: "Διακριτά δημόσια ερωτήματα", kpiQuestionsSub: "Ομαδοποιημένα σε κατηγορίες κατάταξης",
      kpiCats: "Κατηγορίες ερωτημάτων", kpiCatsSub: "Οι 10 πρώτες κατά συχνότητα",
      kpiMix: "Κατανομή ερωτημάτων ανά πλατφόρμα",
      navAbout: "Η πρωτοβουλία", navTop: "Τα 10 πρώτα ερωτήματα", navAll: "Όλα τα ερωτήματα", navPlatforms: "Κατανομή ανά πλατφόρμα", navDemo: "Δημογραφικά", navMethod: "Μεθοδολογία και όρια", navMedia: "Πλαίσιο από τα ΜΜΕ", navSources: "Πηγές",
      about: "Η πρωτοβουλία", aboutSub: "Επίσημα στοιχεία για τη CY ONE CARD, από τις κύριες πηγές που παρατίθενται πιο κάτω.",
      officialName: "Επίσημη ονομασία", type: "Είδος", approved: "Έγκριση", opened: "Έναρξη αιτήσεων", authorities: "Αρμόδιες αρχές", firstScheme: "Πρώτο σχέδιο", context: "Πλαίσιο", features: "Βασικά χαρακτηριστικά", primary: "Κύριες πηγές",
      top: "Τα 10 πρώτα ερωτήματα κατά συχνότητα", topSub: "Κατάταξη με βάση τον αριθμό δημόσιων ερωτημάτων που εντοπίστηκαν σε κάθε κατηγορία. Ανοίξτε μια γραμμή για να δείτε την επίσημη απάντηση και τα επαληθευμένα ερωτήματα πολιτών.",
      search: "Αναζήτηση", searchPh: "Αναζήτηση σε ερωτήματα, θέματα ή αποσπάσματα", platform: "Πλατφόρμα", theme: "Θεματική", all: "Όλα",
      showing: "Εμφανίζονται", of: "από", categories: "κατηγορίες",
      questions: "ερωτήματα", question: "ερώτημα", ofQuestions: "των ερωτημάτων", themeL: "Θεματική",
      showDetails: "Εμφάνιση ερωτημάτων πολιτών και επίσημης απάντησης",
      officialAnswer: "Επίσημη απάντηση", officialSource: "Επίσημες συχνές ερωτήσεις",
      examples: "Επαληθευμένα ερωτήματα πολιτών", noQuote: "Δεν καταγράφηκε αυτολεξεί απόσπασμα, παρατίθεται σύνοψη.",
      gist: "Σύνοψη", link: "Ανάρτηση πηγής", likes: "επισημάνσεις «μου αρέσει»", none: "Καμία κατηγορία δεν αντιστοιχεί στα φίλτρα.",
      allQ: "Όλα τα ερωτήματα που συλλέχθηκαν", allQSub: "Κάθε δημόσιο ερώτημα του δείγματος, ανωνυμοποιημένο. Οι σύνδεσμοι Facebook οδηγούν στην ανάρτηση (δεν υπήρχαν σύνδεσμοι σε επίπεδο σχολίου).",
      id: "Κωδ.", date: "Ημερομηνία", lang: "Γλώσσα", summary: "Σύνοψη", quote: "Αυτολεξεί", cat: "Κατηγορία", source: "Πηγή",
      platforms: "Κατανομή ανά πλατφόρμα", platformsSub: "Μερίδιο των δημόσιων ερωτημάτων ανά πλατφόρμα.",
      count: "Αριθμός", share: "Μερίδιο", itemsByPlatform: "Στοιχεία πολιτών που διαβάστηκαν, ανά πλατφόρμα",
      demo: "Παρατηρήσιμα δημογραφικά και όρια μεθοδολογίας", demoSub: "Καταγράφεται μόνο ό,τι είναι δημόσια παρατηρήσιμο. Κάθε εύρημα φέρει την ετικέτα τεκμηρίωσής του.",
      language: "Γλώσσα των ερωτημάτων", accountType: "Τύπος λογαριασμού", segments: "Αυτοδηλούμενες ομάδες", location: "Τόπος", gender: "Φύλο (συγκεντρωτικά)", age: "Ηλικία", privacy: "Όρια ιδιωτικότητας",
      fbQ: "Ερωτώντες στο Facebook", fbAll: "Όλα τα στοιχεία πολιτών στο Facebook", female: "γυναίκες", male: "άνδρες", unknown: "άγνωστο ή σελίδα",
      labelLegend: "Ετικέτες τεκμηρίωσης",
      method: "Μεθοδολογία και όρια", collection: "Πώς συλλέχθηκε το υλικό", qrule: "Τι θεωρείται ερώτημα", limits: "Όρια και επιφυλάξεις",
      media: "Πλαίσιο από τα ΜΜΕ", mediaSub: "Πλαίσιο από δημοσιεύματα, δεν προσμετράται στα ερωτήματα των μέσων κοινωνικής δικτύωσης.", sentiment: "Γενικότερος τόνος",
      sources: "Αριθμημένες πηγές", sourcesSub: "Δημόσιες αναρτήσεις, βίντεο και επίσημες σελίδες που χρησιμοποιήθηκαν για αυτό το θέμα.", engagement: "Απήχηση",
      footer: "Δημόσια ερωτήματα στα μέσα κοινωνικής δικτύωσης, με βάση δημόσια διαθέσιμες αναρτήσεις και επίσημες πηγές. Κανένας σχολιαστής δεν κατονομάζεται.",
      moreTopics: "Περισσότερα θέματα θα προστεθούν εδώ.",
      plat: {}
    }
  };

  function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function topic() { for (var i = 0; i < topics.length; i++) if (topics[i].id === state.topic) return topics[i]; return topics[0]; }
  function pct(n) { var s = String(n); if (state.lang === "el") s = s.replace(".", ","); return s + "%"; }
  function fmtDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}/.test(iso)) return iso || "";
    var m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var mel = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐου","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
    var p = iso.slice(0, 10).split("-"); var mo = parseInt(p[1], 10) - 1;
    return parseInt(p[2], 10) + " " + (state.lang === "el" ? mel[mo] : m[mo]) + " " + p[0];
  }
  function link(url, text) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + "</a>"; }

  /* Render a text that may start with FACT/ESTIMATE/JUDGEMENT labels as badges, in place. */
  function labelled(text) {
    var s = esc(text);
    s = s.replace(/\b(FACT|ESTIMATE|JUDGEMENT)\b/g, function (m) { return '<span class="badge ' + m + '">' + m + "</span>"; });
    return s;
  }
  function labelBadge(label) {
    if (!label) return "";
    if (/^Not publicly observable/i.test(label)) return '<span class="badge obs">' + esc(state.lang === "el" ? "Μη παρατηρήσιμο δημόσια" : label) + "</span>";
    return labelled(label);
  }
  function answerBadge(o) {
    var s = String(o || ""); var cls = "nd", key = "ansNd";
    if (/^Yes/i.test(s)) { cls = "yes"; key = "ansYes"; }
    else if (/^Partly/i.test(s)) { cls = "partly"; key = "ansPartly"; }
    else if (/^No\b/i.test(s)) { cls = "no"; key = "ansNo"; }
    return '<span class="ans ' + cls + '">' + esc(t(key)) + "</span>";
  }
  function stripAnswerLead(o) { return String(o || "").replace(/^(Yes|Partly|No|Not directly)\.\s*/i, ""); }

  var PCOLOR = { Facebook: "#24406f", YouTube: "#b23a3a", X: "#3a3f4a", Instagram: "#c08a3e" };

  function renderHeader() {
    var sel = document.getElementById("topicSelect");
    sel.innerHTML = topics.map(function (tp) {
      return '<option value="' + esc(tp.id) + '">' + esc(t("topicNo") + tp.number + ": " + tp.short_name) + "</option>";
    }).join("");
    sel.value = state.topic;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang)); });
    document.documentElement.lang = state.lang;
    document.title = t("brand") + ": " + topic().short_name;
  }

  function renderHero(tp) {
    var m = tp.metadata;
    document.getElementById("heroEyebrow").textContent = t("topicNo") + tp.number + " · " + t("live");
    document.getElementById("heroTitle").textContent = tp.short_name;
    document.getElementById("heroLead").textContent = t("heroLead");
    document.getElementById("heroMeta").innerHTML =
      "<span>" + esc(t("window")) + ": <b>" + esc(fmtDate(m.collection_window.split(" to ")[0])) + " - " + esc(fmtDate(m.collection_window.split(" to ")[1])) + "</b></span>" +
      "<span>" + esc(t("generated")) + ": <b>" + esc(fmtDate(m.generated)) + "</b></span>";
  }

  function renderKpis(tp) {
    var c = tp.corpus_counts, pb = tp.platform_breakdown.questions;
    var mix = pb.map(function (p) { return '<span style="width:' + p.share_pct + '%;background:' + (PCOLOR[p.platform] || "#999") + '" title="' + esc(p.platform + " " + p.share_pct + "%") + '"></span>'; }).join("");
    var mixText = pb.map(function (p) { return esc(p.platform) + " " + pct(p.share_pct); }).join(" · ");
    document.getElementById("kpis").innerHTML =
      '<div class="kpi"><div class="v">' + c.citizen_items_total + '</div><div class="l">' + esc(t("kpiItems")) + '</div><div class="s">' + esc(t("kpiItemsSub")) + "</div></div>" +
      '<div class="kpi"><div class="v">' + c.questions_total + '</div><div class="l">' + esc(t("kpiQuestions")) + '</div><div class="s">' + esc(t("kpiQuestionsSub")) + "</div></div>" +
      '<div class="kpi"><div class="v">' + tp.top_questions.length + '</div><div class="l">' + esc(t("kpiCats")) + '</div><div class="s">' + esc(t("kpiCatsSub")) + "</div></div>" +
      '<div class="kpi"><div class="l" style="margin-top:0">' + esc(t("kpiMix")) + '</div><div class="s" style="font-size:.95rem;color:var(--navy);font-weight:700">' + mixText + '</div><div class="mix" role="img" aria-label="' + esc(mixText.replace(/<[^>]+>/g, "")) + '">' + mix + "</div></div>";
  }

  function renderAbout(tp) {
    var o = tp.official_initiative;
    function row(k, v) { return "<tr><th scope='row'>" + esc(t(k)) + "</th><td>" + labelled(v) + "</td></tr>"; }
    var html = '<h2>' + esc(t("about")) + '</h2><p class="sub">' + esc(t("aboutSub")) + '</p><div class="two"><div class="tbl-wrap"><table><tbody>' +
      row("officialName", o.official_name) + row("type", o.type) + row("approved", o.approved) + row("opened", o.applications_opened) +
      row("authorities", o.responsible_authorities.join("; ")) + row("firstScheme", o.first_scheme) + row("context", o.context) +
      "</tbody></table></div><div><h3 style='margin-top:0'>" + esc(t("features")) + "</h3><ul class='clean'>" +
      o.core_features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") +
      "</ul><h3>" + esc(t("primary")) + "</h3><ul class='clean'>" +
      o.primary_sources.map(function (s) { return "<li>" + link(s.url, s.label) + "</li>"; }).join("") + "</ul></div></div>";
    document.getElementById("about").innerHTML = html;
  }

  function fillFilters(tp) {
    var plats = {}; tp.questions.forEach(function (q) { plats[q.platform] = 1; });
    var ps = document.getElementById("fPlatform");
    ps.innerHTML = '<option value="all">' + esc(t("all")) + "</option>" + Object.keys(plats).map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + "</option>"; }).join("");
    ps.value = state.platform;
    var ts = document.getElementById("fTheme");
    ts.innerHTML = '<option value="all">' + esc(t("all")) + "</option>" + tp.top_questions.map(function (c) { return '<option value="' + esc(c.cls) + '">' + esc(c.theme) + "</option>"; }).join("");
    ts.value = state.theme;
    document.getElementById("fSearch").value = state.q;
  }

  function questionsOf(tp, cls) { return tp.questions.filter(function (q) { return q["class"] === cls; }); }

  function renderTop(tp) {
    var max = Math.max.apply(null, tp.top_questions.map(function (c) { return c.count; }));
    var needle = state.q.trim().toLowerCase();
    var list = tp.top_questions.filter(function (c) {
      if (state.theme !== "all" && c.cls !== state.theme) return false;
      var qs = questionsOf(tp, c.cls);
      if (state.platform !== "all" && !qs.some(function (q) { return q.platform === state.platform; })) return false;
      if (needle) {
        var hay = [c.title_en, c.title_el, c.theme, c.official].concat(qs.map(function (q) { return (q.gist || "") + " " + (q.quote || ""); })).join(" ").toLowerCase();
        if (hay.indexOf(needle) === -1) return false;
      }
      return true;
    });
    document.getElementById("fCount").textContent = t("showing") + " " + list.length + " " + t("of") + " " + tp.top_questions.length + " " + t("categories");
    var html = list.map(function (c) {
      var qs = questionsOf(tp, c.cls);
      if (state.platform !== "all") qs = qs.filter(function (q) { return q.platform === state.platform; });
      var main = state.lang === "el" ? c.title_el : c.title_en;
      var alt = state.lang === "el" ? c.title_en : c.title_el;
      var plats = Object.keys(c.by_platform).map(function (p) { return '<span class="pill ' + esc(p) + '">' + esc(p) + " " + c.by_platform[p] + "</span>"; }).join("");
      var ex = qs.map(function (q) {
        return "<li><span class='qid'>" + esc(q.id) + "</span><span class='pill " + esc(q.platform) + "'>" + esc(q.platform) + "</span> · " + esc(fmtDate(q.date)) + " · " + esc(q.lang) +
          "<div>" + esc(q.gist) + "</div>" +
          (q.quote ? "<blockquote lang='auto'>«" + esc(q.quote).replace(/^«|»$/g, "") + "»</blockquote>" : "<div class='src'>" + esc(t("noQuote")) + "</div>") +
          "<div class='src'>" + esc(q.source_title || "") + (typeof q.likes === "number" ? " · " + q.likes + " " + esc(t("likes")) : "") + " · " + link(q.url, t("link")) + "</div></li>";
      }).join("");
      return '<li class="q"><div class="q-head"><div class="rank" aria-label="Rank ' + c.rank + '">' + c.rank + "</div>" +
        '<div><div class="q-title">' + esc(main) + '<span class="alt" lang="' + (state.lang === "el" ? "en" : "el") + '">' + esc(alt) + "</span></div>" +
        '<div class="q-meta"><span class="pill">' + esc(c.theme) + "</span>" + plats + "<span class='pill'>" + esc(c.cls) + "</span></div></div>" +
        '<div class="q-count"><div class="n">' + c.count + '</div><div class="p">' + esc(c.count === 1 ? t("question") : t("questions")) + " · " + pct(c.share_pct) + "</div></div></div>" +
        '<div class="bar" aria-hidden="true"><span style="width:' + (c.count / max * 100) + '%"></span></div>' +
        "<details><summary>" + esc(t("showDetails")) + '</summary><div class="q-body">' +
        '<div class="official"><b>' + esc(t("officialAnswer")) + ":</b> " + answerBadge(c.official) + " " + labelled(stripAnswerLead(c.official)) +
        (c.official_url ? " · " + link(c.official_url.replace(/#$/, ""), t("officialSource")) : "") + "</div>" +
        "<h3>" + esc(t("examples")) + " (" + qs.length + ")</h3><ul class='ex'>" + ex + "</ul></div></details></li>";
    }).join("");
    document.getElementById("qlist").innerHTML = html || '<li class="empty">' + esc(t("none")) + "</li>";
  }

  function renderAll(tp) {
    var rows = tp.questions.map(function (q) {
      return "<tr><td>" + esc(q.id) + "</td><td><span class='pill " + esc(q.platform) + "'>" + esc(q.platform) + "</span></td><td style='white-space:nowrap'>" + esc(fmtDate(q.date)) + "</td><td>" + esc(q.lang) + "</td>" +
        "<td>" + esc(q.gist) + (q.quote ? "<div><i>«" + esc(q.quote).replace(/^«|»$/g, "") + "»</i></div>" : "") + "</td><td>" + esc(q["class"]) + "</td><td>" + link(q.url, t("link")) + "</td></tr>";
    }).join("");
    document.getElementById("allq").innerHTML = "<h2>" + esc(t("allQ")) + " (" + tp.questions.length + ")</h2><p class='sub'>" + esc(t("allQSub")) + "</p><div class='tbl-wrap'><table><thead><tr><th>" +
      esc(t("id")) + "</th><th>" + esc(t("platform")) + "</th><th>" + esc(t("date")) + "</th><th>" + esc(t("lang")) + "</th><th>" + esc(t("summary")) + " / " + esc(t("quote")) + "</th><th>" + esc(t("cat")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  function donut(pb) {
    var total = pb.reduce(function (a, p) { return a + p.count; }, 0) || 1;
    var r = 80, cx = 110, cy = 110, C = 2 * Math.PI * r, off = 0;
    var segs = pb.filter(function (p) { return p.count > 0; }).map(function (p) {
      var len = C * p.count / total;
      var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (PCOLOR[p.platform] || "#999") + '" stroke-width="34" stroke-dasharray="' + len.toFixed(2) + " " + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 ' + cx + " " + cy + ')"><title>' + esc(p.platform + ": " + p.count + " (" + p.share_pct + "%)") + "</title></circle>";
      off += len; return s;
    }).join("");
    return '<svg viewBox="0 0 220 220" role="img" aria-label="' + esc(pb.map(function (p) { return p.platform + " " + p.share_pct + "%"; }).join(", ")) + '">' + segs +
      '<text x="110" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="#16284a">' + total + '</text><text x="110" y="128" text-anchor="middle" font-size="12" fill="#5d6473">' + esc(t("questions")) + "</text></svg>";
  }

  function renderPlatforms(tp) {
    var pb = tp.platform_breakdown.questions;
    var bars = pb.map(function (p) {
      return '<div class="pbar"><div class="top"><span>' + esc(p.platform) + "</span><span>" + p.count + " · " + pct(p.share_pct) + '</span></div><div class="track"><div class="fill" style="width:' + p.share_pct + "%;background:" + (PCOLOR[p.platform] || "#999") + '"></div></div></div>';
    }).join("");
    var legend = pb.map(function (p) { return '<li><i style="background:' + (PCOLOR[p.platform] || "#999") + '"></i>' + esc(p.platform) + ": " + p.count + " (" + pct(p.share_pct) + ")</li>"; }).join("");
    var by = tp.corpus_counts.citizen_items_by_platform;
    var items = Object.keys(by).map(function (k) { return "<tr><td>" + esc(k) + "</td><td class='num'>" + by[k] + "</td></tr>"; }).join("");
    document.getElementById("platforms").innerHTML = "<h2>" + esc(t("platforms")) + "</h2><p class='sub'>" + esc(t("platformsSub")) + " <span class='badge FACT'>FACT</span></p>" +
      "<div class='two'><div><div class='donut-wrap'>" + donut(pb) + "<ul class='dlegend'>" + legend + "</ul></div><div class='pbars' style='margin-top:18px'>" + bars + "</div></div>" +
      "<div><p>" + labelled(tp.platform_breakdown.narrative) + "</p><h3>" + esc(t("itemsByPlatform")) + "</h3><table><thead><tr><th>" + esc(t("platform")) + "</th><th class='num'>" + esc(t("count")) + "</th></tr></thead><tbody>" + items + "<tr><th>Total</th><th class='num'>" + tp.corpus_counts.citizen_items_total + "</th></tr></tbody></table></div></div>";
  }

  function miniRows(obj, skip) {
    var keys = Object.keys(obj).filter(function (k) { return skip.indexOf(k) === -1 && typeof obj[k] === "number"; });
    var max = Math.max.apply(null, keys.map(function (k) { return obj[k]; }).concat([1]));
    return '<div class="mini">' + keys.map(function (k) {
      return '<div class="row"><span>' + esc(k.replace(/_/g, " ")) + "</span><b>" + obj[k] + '</b><div class="track"><span style="width:' + (obj[k] / max * 100) + '%"></span></div></div>';
    }).join("") + "</div>";
  }

  function renderDemo(tp) {
    var d = tp.demographics;
    var lang = miniRows(d.language.counts, []);
    var acc = miniRows(d.account_type, []);
    var segs = '<ul class="clean">' + d.segments.items.map(function (s) { return "<li>" + esc(s.segment) + ": <b>" + s.count + "</b> " + (s.label ? labelBadge(s.label) : "") + "</li>"; }).join("") + "</ul>";
    var loc = '<ul class="clean">' + d.location.items.map(function (s) { return "<li>" + esc(s.location) + ": <b>" + s.count + "</b></li>"; }).join("") + "</ul>";
    var fq = d.gender.facebook_questioners, fa = d.gender.facebook_all_citizen_comments;
    var gender = "<p class='note'><b>" + esc(t("fbQ")) + ":</b> " + fq.female + " " + esc(t("female")) + ", " + fq.male + " " + esc(t("male")) + "</p>" +
      "<p class='note'><b>" + esc(t("fbAll")) + ":</b> " + fa.female + " " + esc(t("female")) + ", " + fa.male + " " + esc(t("male")) + ", " + fa.unknown_or_page + " " + esc(t("unknown")) + "</p>" +
      "<p class='note'>YouTube: " + esc(d.gender.youtube) + "</p><p class='note'><i>" + esc(d.gender.basis) + "</i></p>";
    var defs = tp.metadata.labels;
    var legend = "<div class='legend'><b>" + esc(t("labelLegend")) + ":</b>" + ["FACT", "ESTIMATE", "JUDGEMENT"].map(function (k) { return "<span><span class='badge " + k + "'>" + k + "</span> " + esc(defs[k]) + "</span>"; }).join("") + "</div>";
    document.getElementById("demo").innerHTML = "<h2>" + esc(t("demo")) + "</h2><p class='sub'>" + esc(t("demoSub")) + "</p>" + legend +
      "<div class='demo-grid' style='margin-top:14px'>" +
      "<div class='demo'><h3>" + esc(t("language")) + " " + labelBadge(d.language.label) + "</h3>" + lang + "</div>" +
      "<div class='demo'><h3>" + esc(t("accountType")) + "</h3>" + acc + "<p class='note'>" + labelled(d.account_type.label) + "</p></div>" +
      "<div class='demo'><h3>" + esc(t("segments")) + " " + labelBadge(d.segments.label) + "</h3>" + segs + "</div>" +
      "<div class='demo'><h3>" + esc(t("location")) + " " + labelBadge(d.location.label) + "</h3>" + loc + "</div>" +
      "<div class='demo'><h3>" + esc(t("gender")) + " " + labelBadge(d.gender.label) + "</h3>" + gender + "</div>" +
      "<div class='demo'><h3>" + esc(t("age")) + " " + labelBadge(d.age.label) + "</h3><p class='note'>" + labelled(d.age.note) + "</p></div>" +
      "</div><div class='callout'><b>" + esc(t("privacy")) + ":</b> " + esc(d.privacy_limits) + "</div>";
  }

  function renderMethod(tp) {
    var m = tp.methodology_and_limits;
    document.getElementById("method").innerHTML = "<h2>" + esc(t("method")) + "</h2>" +
      "<h3>" + esc(t("collection")) + "</h3><ul class='clean'>" + m.collection.map(function (x) { return "<li>" + labelled(x) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + esc(t("qrule")) + "</h3><p>" + esc(m.question_rule) + "</p>" +
      "<h3>" + esc(t("limits")) + "</h3><ul class='clean'>" + m.limits.map(function (x) { return "<li>" + labelled(x) + "</li>"; }).join("") + "</ul>";
  }

  function renderMedia(tp) {
    var c = tp.context_from_media, s = tp.sentiment_note;
    document.getElementById("media").innerHTML = "<h2>" + esc(t("media")) + "</h2><p class='sub'>" + esc(t("mediaSub")) + " " + labelled(c.label) + "</p><ul class='clean'>" +
      c.items.map(function (i) { return "<li><b>" + esc(/^\d{4}/.test(i.date) ? fmtDate(i.date) : i.date) + "</b> · " + esc(i.outlet) + ": " + esc(i.point) + " · " + link(i.url, t("source")) + "</li>"; }).join("") +
      "</ul><div class='callout'><b>" + esc(t("sentiment")) + "</b> " + labelBadge(s.label) + "<br>" + esc(s.text) + "</div>";
  }

  function renderSources(tp) {
    document.getElementById("sources").innerHTML = "<h2>" + esc(t("sources")) + " (" + tp.sources.length + ")</h2><p class='sub'>" + esc(t("sourcesSub")) + "</p><ol class='sources'>" +
      tp.sources.map(function (s) {
        return "<li><span class='src-label'>" + link(s.url, s.label) + "</span><span class='src-meta'><span class='pill " + esc(s.platform) + "'>" + esc(s.platform) + "</span> · " + esc(/^\d{4}/.test(s.date) ? fmtDate(s.date) : s.date) +
          (s.engagement ? " · " + esc(t("engagement")) + ": " + esc(s.engagement) : "") + "</span></li>";
      }).join("") + "</ol>";
  }

  function renderAllSections() {
    var tp = topic(); if (!tp) return;
    renderHeader(); renderHero(tp); renderKpis(tp); renderAbout(tp); fillFilters(tp); renderTop(tp); renderAll(tp);
    renderPlatforms(tp); renderDemo(tp); renderMethod(tp); renderMedia(tp); renderSources(tp);
  }

  function init() {
    try { var saved = localStorage.getItem("csmq-lang"); if (saved === "el" || saved === "en") state.lang = saved; } catch (e) {}
    var h = (location.hash || "").match(/lang=(el|en)/); if (h) state.lang = h[1];
    document.getElementById("topicSelect").addEventListener("change", function (e) { state.topic = e.target.value; state.q = ""; state.platform = "all"; state.theme = "all"; renderAllSections(); });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.getAttribute("data-lang");
        try { localStorage.setItem("csmq-lang", state.lang); } catch (e) {}
        var open = []; document.querySelectorAll(".q details").forEach(function (d, i) { if (d.open) open.push(i); });
        renderAllSections();
        document.querySelectorAll(".q details").forEach(function (d, i) { if (open.indexOf(i) !== -1) d.open = true; });
      });
    });
    document.getElementById("fSearch").addEventListener("input", function (e) { state.q = e.target.value; renderTop(topic()); });
    document.getElementById("fPlatform").addEventListener("change", function (e) { state.platform = e.target.value; renderTop(topic()); });
    document.getElementById("fTheme").addEventListener("change", function (e) { state.theme = e.target.value; renderTop(topic()); });
    renderAllSections();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
