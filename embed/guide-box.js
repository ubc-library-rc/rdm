/*
  UBC Library RDM guide box, for any web page (WordPress, LibGuides, plain HTML).

  Put this where the box should appear:

    <div class="borealis-guide" data-guide="file-naming">
      <a href="https://doi.org/10.5683/SP4/SP73CF">File naming guide (PDF)</a>
    </div>
    <script src="https://ubc-library-rc.github.io/rdm/embed/guide-box.js" defer></script>

  The script turns the div into a box with the guide's name, a Download PDF
  button, an Open in new tab button, a preview and the APA citation. The box
  uses the page's own font and text size. The link inside the div is what
  visitors see if the script can't load, so the page always works.

  Options on the div:
    data-guide="..."   the guide's id from _data/borealis_guides.yml (required)
    data-title="..."   the guide's name at the top of the box (default: its title in Borealis)
    data-intro="..."   the line under the name (default: "Looking for a cheat sheet? Check out our one-pager!")
    data-preview="open"  show the preview open instead of closed

  The guide list (guides.json) and the PDFs come from the workshop site, which
  copies them from Borealis every day, so the box always shows the latest version.
*/
(function () {
  "use strict";

  var me = document.currentScript;
  var base = new URL("../", me && me.src ? me.src : "https://ubc-library-rc.github.io/rdm/embed/guide-box.js");
  var DEFAULT_INTRO = "Looking for a cheat sheet? Check out our one-pager!";

  var CSS =
    ".bgb{background:#eaf3fe;border-left:4px solid #183385;border-radius:4px;padding:14px 16px;margin:16px 0;font:inherit;color:inherit;text-align:left}" +
    ".bgb p{margin:0 0 8px;font:inherit}" +
    ".bgb .bgb-title{font-weight:700;font-size:1.15em;margin:0 0 4px}" +
    ".bgb .bgb-buttons{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}" +
    ".bgb a.bgb-btn{display:inline-block;padding:5px 12px;border-radius:4px;font-family:inherit;font-size:1em;font-weight:700;line-height:1.4;text-decoration:none;border:1px solid #183385;box-shadow:none;text-shadow:none;background-image:none}" +
    ".bgb a.bgb-primary,.bgb a.bgb-primary:visited{background:#183385;color:#fff}" +
    ".bgb a.bgb-primary:hover,.bgb a.bgb-primary:focus{background:#264caf;border-color:#264caf;color:#fff}" +
    ".bgb a.bgb-outline,.bgb a.bgb-outline:visited{background:#fff;color:#183385}" +
    ".bgb a.bgb-outline:hover,.bgb a.bgb-outline:focus{background:#f2f6fc;color:#183385}" +
    ".bgb details{margin:0 0 8px}" +
    ".bgb summary{cursor:pointer}" +
    ".bgb object{width:100%;height:800px;border:none;border-radius:6px;display:block;margin-top:8px;background:#fff}" +
    ".bgb .bgb-cite{font-size:0.9em;margin:0}" +
    ".bgb .bgb-cite a{overflow-wrap:anywhere}";

  function addStyles() {
    if (document.getElementById("bgb-styles")) return;
    var s = document.createElement("style");
    s.id = "bgb-styles";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    (children || []).forEach(function (c) {
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function size(bytes) {
    if (!bytes) return "";
    var kb = Math.floor(bytes / 1024);
    return kb >= 1024 ? " (" + (bytes / 1048576).toFixed(1) + " MB)" : " (" + Math.max(kb, 1) + " KB)";
  }

  // Browsers ignore the download attribute for files on another site, so fetch the
  // PDF and save it under its Borealis file name. If that fails, just open it.
  function download(e, url, name) {
    e.preventDefault();
    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(function (blob) {
        var u = URL.createObjectURL(blob);
        var a = el("a", { href: u, download: name || "guide.pdf" });
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1000);
      })
      .catch(function () { window.open(url, "_blank", "noopener"); });
  }

  function render(box, g) {
    var pdf = new URL(g.pdf, base).href;
    var doiUrl = "https://doi.org/" + g.doi;
    var title = g.title || "this guide";

    var dl = el("a", { class: "bgb-btn bgb-primary", href: pdf }, ["Download PDF" + size(g.filesize)]);
    dl.addEventListener("click", function (e) { download(e, pdf, g.filename); });
    var open = el("a", { class: "bgb-btn bgb-outline", href: pdf, target: "_blank", rel: "noopener" }, ["Open in new tab ↗"]);

    // The preview only loads the PDF when someone opens it
    var details = el("details", null, [el("summary", null, [el("strong", null, ["Preview:"]), " " + title])]);
    function showPreview() {
      if (details.querySelector("object")) return;
      details.appendChild(el("object", { data: pdf + "#view=FitH", type: "application/pdf", "aria-label": title + " (PDF)" }, [
        el("p", { style: "padding:1em" }, ["Your browser can't show this PDF here. Use the Download PDF button above."])
      ]));
    }
    details.addEventListener("toggle", function () { if (details.open) showPreview(); });
    if (box.getAttribute("data-preview") === "open") { details.open = true; showPreview(); }

    var cite;
    if (g.authors && g.year) {
      cite = el("p", { class: "bgb-cite" }, [
        el("strong", null, ["Cite as:"]), " " + g.authors + " (" + g.year + "). ",
        el("em", null, [title]),
        " (Version " + g.version + "). Borealis. ",
        el("a", { href: doiUrl }, [doiUrl]),
        g.updated ? " (Last updated: " + g.updated + ")" : ""
      ]);
    } else {
      cite = el("p", { class: "bgb-cite" }, ["Cite or share: ", el("a", { href: doiUrl }, [doiUrl])]);
    }

    box.textContent = "";
    box.classList.add("bgb");
    box.appendChild(el("p", { class: "bgb-title" }, [box.getAttribute("data-title") || title]));
    box.appendChild(el("p", null, [box.getAttribute("data-intro") || DEFAULT_INTRO]));
    box.appendChild(el("div", { class: "bgb-buttons" }, [dl, open]));
    box.appendChild(details);
    box.appendChild(cite);
    box.setAttribute("data-ready", "true");
  }

  function run() {
    var boxes = document.querySelectorAll(".borealis-guide[data-guide]:not([data-ready])");
    if (!boxes.length) return;
    // One request per page, even when several boxes or script tags are used
    window.__bgbGuides = window.__bgbGuides ||
      fetch(new URL("embed/guides.json", base).href).then(function (r) { return r.json(); });
    window.__bgbGuides.then(function (guides) {
      addStyles();
      Array.prototype.forEach.call(boxes, function (box) {
        if (box.getAttribute("data-ready")) return;
        var g = guides[box.getAttribute("data-guide")];
        if (g) render(box, g); // unknown id: leave the fallback link as it is
      });
    }).catch(function () { /* leave the fallback links as they are */ });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
