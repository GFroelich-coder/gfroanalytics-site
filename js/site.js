/* Small enhancements for the Froelich Analytics site. Without this file
   the navigation stays visible, including on a phone. The contact form
   falls back to a plain mailto post if this file does not run.

   Public origin: https://gfroanalytics.com (also the CNAME file).
   When the domain changes, replace that origin in the HTML <head>
   (canonical, Open Graph, JSON-LD), sitemap.xml, and robots.txt.
   The working inbox is gfroelich@gfroanalytics.com until a new-domain
   address is ready. Search the repo for both strings. */
(function () {
  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setOpen(open) {
    if (!nav || !toggle) {
      return;
    }
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  var form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    var action = form.getAttribute("action") || "";
    if (action.indexOf("mailto:") !== 0) {
      return;
    }
    if (!form.checkValidity()) {
      return;
    }

    event.preventDefault();

    var data = new FormData(form);
    var lines = [];
    var name = "";

    form.querySelectorAll("input, textarea").forEach(function (field) {
      if (!field.name) {
        return;
      }
      var value = (data.get(field.name) || "").toString().trim();
      if (!value) {
        return;
      }
      if (field.name === "Name") {
        name = value;
      }
      lines.push(field.name + ": " + value);
    });

    var subject = name ? "Intro conversation, " + name : "Intro conversation";
    var href = action.split("?")[0]
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(lines.join("\n\n"));

    window.location.href = href;
  });
})();
