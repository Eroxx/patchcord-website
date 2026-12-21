// Every screenshot opens full size; Esc, a click or Close puts it away, and focus goes back where it was.
(function () {
  var viewer = document.querySelector(".viewer"), big = viewer.querySelector("img"), closeBtn = viewer.querySelector(".close-v"), opener = null;
  function open(btn) {
    opener = btn; var img = btn.querySelector("img");
    big.src = btn.getAttribute("data-full"); big.alt = img ? img.alt : "";
    viewer.hidden = false; document.body.style.overflow = "hidden"; closeBtn.focus();
  }
  function close() {
    if (viewer.hidden) return;
    viewer.hidden = true; document.body.style.overflow = ""; big.removeAttribute("src");
    if (opener) opener.focus();
  }
  document.querySelectorAll(".shot[data-full]").forEach(function (b) { b.addEventListener("click", function () { open(b); }); });
  viewer.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

// The demo video: nothing loads from YouTube until Play is pressed; then its player (the no-cookie one) takes the box and starts.
(function () {
  document.querySelectorAll(".video[data-yt]").forEach(function (box) {
    var btn = box.querySelector("button");
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + box.getAttribute("data-yt") + "?autoplay=1&rel=0&playsinline=1";
      f.title = "Patchcord video"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      box.replaceChildren(f); f.focus();
    });
  });
})();
