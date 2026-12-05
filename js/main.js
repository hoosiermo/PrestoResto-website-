/* PrestoResto site scripts.
   Photos are listed in index.html (search for GALLERY PHOTOS).
   The quote form opens the visitor's email app. It does not save
   anything on the website. See the README to use a form service later.
*/

(function () {
  var QUOTE_EMAIL = "PrestoRestoInc@gmail.com";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        var href = link.getAttribute("href") || "";
        if (href.charAt(0) !== "#") {
          closeNav();
          return;
        }
        var target = document.querySelector(href);
        if (!target) {
          closeNav();
          return;
        }
        event.preventDefault();
        closeNav();
        target.scrollIntoView({ block: "start", behavior: "auto" });
        if (history.pushState) history.pushState(null, "", href);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  var dialog = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCaption = document.getElementById("lb-caption");
  var lbCount = document.getElementById("lb-count");
  var index = 0;
  var lastFocus = null;

  function currentShots() {
    return Array.prototype.filter.call(document.querySelectorAll("#gallery .shot"), function (shot) {
      var li = shot.closest("li");
      return !li || !li.hidden;
    });
  }

  function show(i) {
    var list = currentShots();
    if (!list.length || !dialog) return;
    index = (i + list.length) % list.length;
    var shot = list[index];
    var img = shot.querySelector("img");
    var text = (img && img.alt) ? img.alt : "";
    lbImg.src = img.getAttribute("src");
    lbImg.alt = text;
    lbCaption.textContent = text;
    lbCount.textContent = (index + 1) + " of " + list.length;
    if (!dialog.open) {
      lastFocus = document.activeElement;
      dialog.showModal();
    }
  }

  document.querySelectorAll("#gallery .shot").forEach(function (shot) {
    shot.addEventListener("click", function () {
      show(currentShots().indexOf(shot));
    });
  });

  var filters = document.getElementById("gallery-filters");
  if (filters) {
    filters.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-filter]");
      if (!btn) return;
      var name = btn.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll("#gallery > li").forEach(function (li) {
        li.hidden = name !== "all" && li.getAttribute("data-cat") !== name;
      });
      var status = document.getElementById("filter-status");
      if (status) status.textContent = "Showing " + btn.textContent.replace(/\s+/g, " ").trim().toLowerCase() + " photos.";
    });
  }

  var mapBtn = document.getElementById("show-map");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.title = "Map of PrestoResto Inc at 497 E Empire Mill Rd, Bloomington, Indiana";
      frame.src = "https://maps.google.com/maps?q=497%20E%20Empire%20Mill%20Rd%2C%20Bloomington%2C%20IN%2047401&z=16&output=embed";
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      var slot = document.getElementById("map-slot");
      slot.textContent = "";
      slot.appendChild(frame);
    });
  }

  if (dialog) {
    dialog.querySelector(".lb-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.querySelector(".lb-prev").addEventListener("click", function () {
      show(index - 1);
    });
    dialog.querySelector(".lb-next").addEventListener("click", function () {
      show(index + 1);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      lbImg.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    document.addEventListener("keydown", function (event) {
      if (!dialog.open) return;
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);

    function line(value) {
      return String(value || "").replace(/[\r\n]+/g, " ").trim();
    }

    var name = line(data.get("name"));
    var phone = line(data.get("phone"));
    var email = line(data.get("email"));
    var service = line(data.get("service"));
    var location = line(data.get("location"));
    var message = String(data.get("message") || "").trim();
    var subject = "Free quote request from " + name.slice(0, 80);
    var body = [
      "Free quote request from the PrestoResto website",
      "",
      "Name: " + name,
      "Phone: " + phone,
      "Email: " + email,
      "Service: " + service,
      "Job location: " + (location || "(not given)"),
      "",
      message
    ].join("\r\n");

    var href = "mailto:" + QUOTE_EMAIL
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body);

    var status = document.getElementById("form-status");
    if (status) {
      status.textContent = "Your email app should open with this note ready to send to PrestoResto Inc. If nothing opens, call or text (812) 837-3313.";
    }
    window.location.href = href;
  });
})();
