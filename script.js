(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");

  // Mobile navigation toggle.
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        siteNav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Smooth scrolling for same-page anchor links.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var targetId = link.getAttribute("href");

      if (!targetId || targetId === "#" || targetId === "#coming-soon") {
        return;
      }

      var target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", targetId);
    });
  });

  // Dynamic footer year.
  document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  // Email capture placeholder behavior.
  var emailForm = document.getElementById("emailForm");
  var formMessage = document.getElementById("formMessage");

  if (emailForm && formMessage) {
    emailForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formMessage.textContent = "Thanks — connect this form to your email platform when ready.";
      emailForm.reset();
    });
  }

  // Interactive target-block demo.
  var targetBlock = document.getElementById("targetBlock");
  var minutesLeft = document.getElementById("minutesLeft");
  var totalRuntimeSeconds = (78 * 60) + 45;

  function formatDuration(totalSeconds) {
    var absoluteSeconds = Math.abs(totalSeconds);
    var minutes = Math.floor(absoluteSeconds / 60);
    var seconds = absoluteSeconds % 60;
    return String(minutes) + ":" + String(seconds).padStart(2, "0");
  }

  function updateTargetStatus() {
    if (!targetBlock || !minutesLeft) {
      return;
    }

    var targetSeconds = Number(targetBlock.value) * 60;
    var difference = targetSeconds - totalRuntimeSeconds;

    if (difference >= 0) {
      minutesLeft.textContent = formatDuration(difference) + " left";
      minutesLeft.parentElement.classList.remove("is-over");
    } else {
      minutesLeft.textContent = formatDuration(difference) + " over";
      minutesLeft.parentElement.classList.add("is-over");
    }
  }

  if (targetBlock && minutesLeft) {
    targetBlock.addEventListener("change", updateTargetStatus);
    updateTargetStatus();
  }
})();
