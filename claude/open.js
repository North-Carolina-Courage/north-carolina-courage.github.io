(function () {
  var name = document.documentElement.getAttribute("data-action");
  var a = (window.CLAUDE_ACTIONS || {})[name];
  var t = document.getElementById("t"), p = document.getElementById("p"), b = document.getElementById("b");
  if (!a) { t.textContent = "This link is not set up"; p.textContent = "Ask AI Help: aihelp@nccourage.com."; b.style.display = "none"; return; }
  var url = "claude://code/new?q=" + encodeURIComponent(a.prompt);
  document.title = a.title + " | NC Courage";
  t.textContent = "Opening Claude: " + a.title.toLowerCase();
  document.querySelectorAll(".q").forEach(function (e) { e.textContent = a.prompt; });
  b.href = url;
  window.location.href = url;
})();
