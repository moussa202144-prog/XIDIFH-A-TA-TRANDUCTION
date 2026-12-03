
"use strict";

const dictionnaire = window.SoninkeDictionary;

const resultats = [
  "=== DIAGNOSTIC XIDATA V5 ===",
  "Dictionnaire : " + typeof dictionnaire
];

if (dictionnaire) {
    const tests = [
    "A.1",
    "-aana",
    "arayindaana",
    "baarindaana",
    "gaayindaana",
    "genmaano",
    "gondangoora",
    "regaana",
    "wurundaana",
    "xaranŋundaana",

    "-aaxu",
    "alisilaamaaxu",
    "darontaaxu",
    "dorontaaxu",
    "dudoxotontaaxu",
    "dukoyintaaxu",
    "dullintaaxu",
    "dunderaaxu",
    "faabanbaanaaxu",
    "fesentaaxu",
    "fisirontaaxu",
    "fonnanqaaxu",
    "genmenbalaaxu",
    "janbantaaxu",
    "jinnamancaaxu",
    "jonŋaaxu",
    "karankarajaaxaaxu",
    "maaremaaxu",
    "nuxuntaaxu",
    "ɲengentaaxu",
    "samuntaaxu",
    "sefenlenmaaxu",
    "safanlenmaaxu",
    "tuwaaxu",
    "xirisaaxu",
    "xonnoxotaaxu",
    "yugaaxu",
    "awirilinxaso",
    "anniya",
    "legaana",
    "regaana",
    "faare",
    "annabi",
    "annabinyinme",
    "laxami",
    "kuyindaana",
    "safandaana",
  ];

  let fichesTrouvees = 0;
let prononciationsValidees = 0;

tests.forEach(mot => {
  const fiche = dictionnaire.getEntry(mot);
  const prononciation = dictionnaire.getPronunciation(mot);

  if (fiche) fichesTrouvees++;
  if (prononciation) prononciationsValidees++;

  resultats.push(
    mot + " : " +
    (fiche ? "FICHE TROUVÉE" : "FICHE ABSENTE") +
    " | " +
    (prononciation
      ? "PRONONCIATION : " + prononciation
      : "PRONONCIATION NON VALIDÉE")
  );
});

resultats.push("");
resultats.push("Fiches trouvées : " + fichesTrouvees);
resultats.push("Prononciations validées : " + prononciationsValidees);

  resultats.push(
    "Prononciation laxami : " +
    (dictionnaire.getPronunciation("laxami") || "ABSENTE")
  );

  resultats.push(
    
  );

} else {
  resultats.push("ERREUR : dictionnaire non chargé");
}


const ficheLaxami = dictionnaire.getEntry("laxami");

resultats.push("");
resultats.push("=== TEST DES EXEMPLES LAXAMI ===");
resultats.push(
  "Fiche présente : " + Boolean(ficheLaxami)
);
resultats.push(
  "Nombre d'exemples : " +
  (ficheLaxami && Array.isArray(ficheLaxami.examples)
    ? ficheLaxami.examples.length
    : 0)
);

const testPreparation = SoninkeEngine.prepareText(
  "A.1 -aana laxami",
  "hybrid"
);

resultats.push("");
resultats.push("=== TEST DE PRÉPARATION ===");
resultats.push("Texte préparé : " + testPreparation.prepared);
resultats.push("Mots reconnus : " + testPreparation.knownWords);
resultats.push("Mots inconnus : " + testPreparation.unknownWords);
resultats.push("Liste inconnue : " + testPreparation.unknownList.join(", "));

const panneau = document.createElement("pre");
panneau.textContent = resultats.join("\n");
panneau.style.cssText =
  "white-space:pre-wrap;background:#172338;color:white;" +
  "padding:20px;margin:15px;border-radius:10px;font-size:16px;";

document.body.appendChild(panneau);


