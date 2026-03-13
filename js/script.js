function goToScene1() {
  window.location.href = "html/introduksjon.html";
}

function goToScene2() {
  window.location.href = "morgenen.html";
}

function goToScene3() {
  window.location.href = "havs.html";
}

function goToScene4() {
  window.location.href = "landsbyen.html";
}

function goToScene5() {
  window.location.href = "konsekvenser.html";
}

function goToScene6() {
  window.location.href = "beslutning.html";
}

function goToScene7() {
  window.location.href = "dekk.html";
}

function goToScene0() {
  window.location.href = "../index.html";
}

function goToScene8() {
  window.location.href = "galt.html";
}

function goToScene9() {
  window.location.href = "lopopp.html";
}

function goToScene10() {
  window.location.href = "galt.html";
}

function goToScene11() {
  window.location.href = "final1.html";
}

function goToScene12() {
  window.location.href = "tette.html";
}

function goToScene13() {
  window.location.href = "final2.html";
}

function goToScene14() {
  window.location.href = "valg.html";
}

function goToScene15() {
  window.location.href = "forsvar.html";
}

function goToScene16() {
  window.location.href = "skjul.html";
}

function goToScene17() {
  window.location.href = "beskytter.html";
}

function goToScene18() {
  window.location.href = "overleveren.html";
}

function typeText(elementId, text, speed = 40) {
  let index = 0;
  const element = document.getElementById(elementId);

  if (!element) return; // если элемента нет — просто выйти

  function typing() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

typeText(
  "p1-text",
  "Du bor i en liten vikinglandsby ved fjorden. Dagen starter rolig, og folk gjør sine vanlige oppgaver. Men i vikingtiden kan ett valg forandre alt. Snart må du bestemme hva du skal gjøre videre.",
);

typeText("p2-text", "Hold fast! Bølgene blir sterkere!");

typeText(
  "p3-text",
  "Du klarte ikke å styre skipet. Stormen tok over, og havet slukte reisen din.",
);

typeText(
  "p4-text",
  "Du går ned under dekk for å finne ly fra stormen. Skipet knirker rundt deg, og du hører bølgene slå mot treverket. Det føles tryggere her nede, men du vet ikke hva som skjer over deg.",
);

typeText(
  "p5-text",
  "Plutselig rister skipet kraftig. Du mister balansen, og vann begynner å sive inn mellom plankene. Utenfor hører du rop fra mannskapet. Hva skal du gjøre nå?",
);

typeText(
  "p6-text",
  "Du prøver å presse treverket på plass mens vannet strømmer inn. Hver bølge gjør det vanskeligere å holde balansen.",
);

typeText(
  "p7-text",
  "Du tettet lekkasjen, og etter en stund tok stormen slutt. Hele mannskapet takker deg for motet ditt.",
);

typeText(
  "p8-text",
  "Vannet fylte dekket, og skipet gikk til bunns. Dette er slutten på historien din.",
);

typeText(
  "p9-text",
  "Du klatrer opp på dekket og ser at stormen har blitt sterkere, men mannskapet fortsetter å kjempe.",
);

typeText(
  "p11-text",
  "Du blir igjen i landsbyen for å hjelpe til mens de andre drar ut på havet. Dagen virker rolig, og du hjelper med små oppgaver rundt husene.",
);

typeText(
  "p12-text",
  "Plutselig brytes stillheten av et horn. Folk begynner å rope, og røyk stiger opp fra husene ved fjorden. Du kjenner hjertet slå raskere - noe farlig nærmer seg landsbyen.",
);

typeText(
  "p13-text",
  "Du bestemmer deg for å bli og kjempe sammen med de andre. Flammene sprer seg raskt mellom husene, og folk roper etter hjelp. Med bøtte og skjold gjør du ditt beste for å beskytte landsbyen.",
);

typeText(
  "p14-text",
  "Du sto modig sammen med de andre da landsbyen trengte deg mest. Flammene ble slukket, og folk smiler igjen. Denne dagen lærte du hva ekte styrke betyr.",
);

typeText(
  "p15-text",
  "Du trekker deg tilbake sammen med de andre og gjemmer deg i et mørkt hus. Utenfor høres rop og lyden av brennende treverk. Du holder pusten og håper at faren snart skal være over.",
);

typeText(
  "p16-text",
  "Du kom deg gjennom dagen ved å holde deg i skjul. Landsbyen er forandret, og stillheten etter brannen føles tung. Noen ganger er det å overleve også et modig valg.",
);
