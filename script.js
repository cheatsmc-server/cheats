function copyIP() {
  var ip = "play.cheats.top";
  var toast = document.getElementById("toast");
  function show() {
    toast.style.display = "block";
    setTimeout(function () { toast.style.display = "none"; }, 2000);
  }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(ip).then(show);
  } else {
    show();
  }
}
