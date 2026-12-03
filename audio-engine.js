
/* =========================================
   XIDATA SONINKÉ VOICE
   MOTEUR AUDIO - VERSION 2
========================================= */

"use strict";

const XidAudio = (() => {

  let voices = [];
  let currentUtterance = null;
  let reading = false;
  let lastError = null;

  function isSupported() {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      "SpeechSynthesisUtterance" in window
    );
  }

  function loadVoices() {

    if (!isSupported()) return [];

    voices = window.speechSynthesis.getVoices();

    return voices;
  }

  function getVoices() {
    return loadVoices();
  }

  function getVoiceList() {

    return voices.map((voice, index) => ({
      index,
      name: voice.name,
      language: voice.lang,
      local: voice.localService,
      default: voice.default
    }));
  }

  function waitForVoices(timeout = 3000) {

    if (!isSupported()) {
      return Promise.resolve([]);
    }

    const available = loadVoices();

    if (available.length > 0) {
      return Promise.resolve(available);
    }

    return new Promise(resolve => {

      let finished = false;

      const complete = () => {

        if (finished) return;

        finished = true;

        window.speechSynthesis.removeEventListener(
          "voiceschanged",
          checkVoices
        );

        resolve(loadVoices());
      };

      const checkVoices = () => {

        const result = loadVoices();

        if (result.length > 0) {
          complete();
        }
      };

      window.speechSynthesis.addEventListener(
        "voiceschanged",
        checkVoices
      );

      setTimeout(complete, timeout);

    });
  }

  function speak(text, voiceIndex = 0, rate = 0.85) {

    if (!isSupported()) {
      throw new Error(
        "La synthèse vocale n'est pas disponible."
      );
    }

    const cleanText = String(text || "").trim();

    if (!cleanText) {
      throw new Error("Aucun texte à lire.");
    }

    stop();

    const utterance =
      new SpeechSynthesisUtterance(cleanText);

    const selectedVoice = voices[voiceIndex];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    }

    utterance.rate = Math.max(
      0.5,
      Math.min(1.5, Number(rate) || 0.85)
    );

    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      reading = true;
      lastError = null;
    };

    utterance.onend = () => {
      reading = false;
      currentUtterance = null;
    };

    utterance.onerror = event => {
      reading = false;
      lastError = event.error || "Erreur audio";
      currentUtterance = null;
    };

    currentUtterance = utterance;

    window.speechSynthesis.speak(utterance);

    return utterance;
  }

  function pause() {

    if (isSupported()) {
      window.speechSynthesis.pause();
    }
  }

  function resume() {

    if (isSupported()) {
      window.speechSynthesis.resume();
    }
  }

  function stop() {

    if (isSupported()) {
      window.speechSynthesis.cancel();
    }

    reading = false;
    currentUtterance = null;
  }

  function isReading() {
    return reading;
  }

  function getStatus() {

    return {
      supported: isSupported(),
      voiceCount: voices.length,
      reading,
      speaking: isSupported()
        ? window.speechSynthesis.speaking
        : false,
      paused: isSupported()
        ? window.speechSynthesis.paused
        : false,
      lastError
    };
  }

  if (isSupported()) {

    loadVoices();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );
  }

  return Object.freeze({

    loadVoices,
    getVoices,
    getVoiceList,
    waitForVoices,
    speak,
    pause,
    resume,
    stop,
    isSupported,
    isReading,
    getStatus

  });

})();
