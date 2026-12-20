let dark=0;
function darkmode() {
  document.querySelector("body").classList.toggle("darkmode");
  document.querySelector("p").classList.toggle("darkmode");
  if (dark==0){
    dark=1;
    document.getElementById("darkmode").src="darkmode.png";
    document.querySelectorAll("p").forEach(p => {
        p.style.color = "white";
    });
  }
  else{
    dark=0;
    document.getElementById("darkmode").src="lightmode.png";
    document.querySelectorAll("p").forEach(p => {
        p.style.color = "black";
    });
  }
}
document.getElementById("darkmode").addEventListener("click", darkmode);