const randomSites = [
  "https://www.staggeringbeauty.com/",
  "https://www.zombo.com/",
  "https://www.purple.com/",
  "https://www.fallingfalling.com/",
  "https://findtheinvisiblecow.com/",
  "https://papertoilet.com/",
  "https://www.trypap.com/",
  "https://www.koalastothemax.com/",
  "https://www.rrrgggbbb.com/",
  "https://www.patience-is-a-virtue.org/chime/",
  "https://heeeeeeeey.com/",
  "https://www.windows93.net/",
  "https://www.alwaysjudgeabookbyitscover.com/",
  "https://www.bouncyballs.org/",
  "https://www.rainbowsmoke.com/",
  "https://www.youarelistening.to/",
  "https://www.isitchristmas.com/",
  "https://www.isitfriday.com/",
  "https://www.drawastickman.com/",
  "https://www.iamawesome.co/",
  "https://www.boredbutton.com/",
  "https://www.donotdot.com/",
  "https://www.eyesightchallenge.com/",
  "https://www.internet-artifacts.net/",
  "https://www.museumofwebsites.com/",
  "https://www.secretlyawebsite.com/",
  "https://www.trafficcones.xyz/",
  "https://www.deepspaceair.com/",
  "https://www.puginarug.com/",
  "https://www.captainduck.space/",
  "https://www.onebigfluke.com/",
  "https://www.sadlibrarian.com/",
  "https://www.spacejam.com/1996/",
  "https://www.nyan.cat/",
  "https://www.sandspiel.club/",
  "https://www.pointerpointer.com/",
  "https://www.theuselessweb.com/",
  "https://www.netslovaqua.cc/",
];

const button = document.getElementById("jack-button");
const status = document.getElementById("status");

function pickRandomSite() {
  const index = Math.floor(Math.random() * randomSites.length);
  return randomSites[index];
}

button.addEventListener("click", () => {
  const destination = pickRandomSite();
  status.textContent = "Launching you somewhere weird...";
  window.location.href = destination;
});
