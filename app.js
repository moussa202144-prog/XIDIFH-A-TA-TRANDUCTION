
/* =========================================
   XIDATA SONINKÉ VOICE
   APPLICATION PRINCIPALE - VERSION 3
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", async () => {

  const $ = id => document.getElementById(id);

  const textInput = $("soninkeText");
  const voiceSelect = $("voiceSelect");
  const pronunciationMode = $("pronunciationMode");

  const playButton = $("playButton");
  const pauseButton = $("pauseButton");
  const stopButton = $("stopButton");
  const clearButton = $("clearButton");
  const downloadButton = $("downloadButton");

  const status = $("status");
  const voiceDescription = $("voiceDescription");

  let availableVoices = [];

  function setStatus(message) {
    if (status) status.textContent = message;
  }

  function updateVoices() {

    availableVoices = XidAudio.getVoices();

    if (!voiceSelect) return;

    const previousValue = voiceSelect.value;

    voiceSelect.innerHTML = "";

    if (availableVoices.length === 0) {

      const option = document.createElement("option");

      option.value = "-1";
      option.textContent = "Aucune voix disponible";

      voiceSelect.appendChild(option);

      if (voiceDescription) {
        voiceDescription.textContent =
          "Aucune voix détectée.";
      }

      return;
    }

    availableVoices.forEach((voice, index) => {

      const option = document.createElement("option");

      option.value = String(index);

      option.textContent =
        voice.name + " — " + voice.lang;

      voiceSelect.appendChild(option);

    });

    if (
      previousValue !== "" &&
      Number(previousValue) >= 0 &&
      Number(previousValue) < availableVoices.length
    ) {
      voiceSelect.value = previousValue;
    }

    if (voiceDescription) {
      voiceDescription.textContent =
        availableVoices.length + " voix disponibles.";
    }

    setStatus("Moteur vocal prêt.");

  }

  async function initializeAudio() {

    setStatus("Recherche des voix Android...");

    availableVoices = await XidAudio.waitForVoices(5000);

    updateVoices();

    if (availableVoices.length === 0) {

      setStatus(
        "Aucune voix détectée. Vérifie le moteur vocal Android."
      );

    } else {

      setStatus(
        availableVoices.length + " voix détectées. Prêt."
      );

    }

  }

  if (!XidAudio.isSupported()) {

    setStatus(
      "La synthèse vocale n'est pas disponible."
    );

    return;
  }

  playButton.addEventListener("click", async () => {

    const originalText = textInput.value;

    if (!originalText.trim()) {
      setStatus("Écris d'abord un texte Soninké.");
      return;
    }

    try {

      setStatus("Préparation de la lecture...");

      if (availableVoices.length === 0) {
        await initializeAudio();
      }

      const result = SoninkeEngine.prepareText(
        originalText,
        pronunciationMode.value
      );

      if (!result.prepared.trim()) {
        setStatus("Aucun texte à lire.");
        return;
      }

      const voiceIndex = Number(voiceSelect.value);

      const utterance = XidAudio.speak(
        result.prepared,
        voiceIndex >= 0 ? voiceIndex : 0
      );

      utterance.onstart = () => {
        setStatus("Lecture en cours...");
      };

      utterance.onend = () => {
        setStatus(
          "Lecture terminée. Mots du dictionnaire : " +
          result.knownWords +
          " — Mots inconnus : " +
          result.unknownWords
        );
      };

      utterance.onerror = event => {
        setStatus(
          "Erreur audio : " + event.error
        );
      };

      let message =
        "Lecture lancée. Mots du dictionnaire : " +
        result.knownWords +
        " — Mots non répertoriés : " +
        result.unknownWords;

      if (result.unknownList.length > 0) {

        const uniqueWords = [
          ...new Set(result.unknownList)
        ];

        message +=
          ". À vérifier : " +
          uniqueWords.join(", ");
      }

      setStatus(message);

    } catch (error) {

      setStatus(
        "Erreur de lecture : " + error.message
      );

    }

  });

  pauseButton.addEventListener("click", () => {

    const audioStatus = XidAudio.getStatus();

    if (audioStatus.paused) {

      XidAudio.resume();
      setStatus("Lecture reprise.");

    } else if (audioStatus.speaking) {

      XidAudio.pause();
      setStatus("Lecture en pause.");

    } else {

      setStatus("Aucune lecture en cours.");

    }

  });

  stopButton.addEventListener("click", () => {

    XidAudio.stop();

    setStatus("Lecture arrêtée.");

  });

  clearButton.addEventListener("click", () => {

    XidAudio.stop();

    textInput.value = "";

    setStatus("Texte effacé.");

  });

  downloadButton.addEventListener("click", () => {

    setStatus(
      "L'export audio sera ajouté ultérieurement."
    );

  });

  await initializeAudio();

});
