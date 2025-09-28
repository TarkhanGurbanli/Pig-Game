"use strict";

// ==============================================
// DOM ELEMENTLƏRİNİN SEÇİLMƏSİ
// ==============================================

// Oyunçu panelləri
const player0El = document.querySelector(".player--0");
const player1El = document.querySelector(".player--1");

// Ümumi xal elementləri
const score0El = document.querySelector("#score--0");
const score1El = document.querySelector("#score--1");

// Cari xal elementləri
const current0El = document.getElementById("current--0");
const current1El = document.getElementById("current--1");

// Zər və düymələr
const diceEl = document.querySelector(".dice");
const btnNew = document.querySelector(".btn--new");
const btnRoll = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");

// ==============================================
// OYUN DƏYİŞƏNLƏRİ
// ==============================================

let scores;        // Oyunçuların ümumi xalları [player0, player1]
let currentScore;  // Cari raundda toplanan xal
let activePlayer;  // Aktiv oyunçu (0 və ya 1)
let playing;       // Oyunun davam edib-etmədiyi

// ==============================================
// OYUNU BAŞLANGIC VƏZİYYƏTİNƏ GETİRƏN FUNKSİYA
// ==============================================

const init = function () {
  // Dəyişənlərin başlanğıc qiymətləri
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  // UI elementlərini sıfırlama
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  // Zəri gizlətmək
  diceEl.classList.add("hidden");
  
  // Oyunçuların class-larını sıfırlama
  player0El.classList.remove("player--winner");
  player1El.classList.remove("player--winner");
  player0El.classList.add("player--active");
  player1El.classList.remove("player--active");
};

// ==============================================
// OYUNÇUNU DƏYİŞDİRƏN FUNKSİYA
// ==============================================

const switchPlayer = function () {
  // Cari oyunçunun xalını sıfırlama
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  
  // Aktiv oyunçunu dəyişmək (0 -> 1, 1 -> 0)
  activePlayer = activePlayer === 0 ? 1 : 0;
  
  // Aktiv oyunçu class-ını toggle etmək
  player0El.classList.toggle("player--active");
  player1El.classList.toggle("player--active");
};

// ==============================================
// OYUNU BAŞLATMAQ
// ==============================================

init();

// ==============================================
// EVENT LISTENER-LƏR
// ==============================================

// YENİ OYUN DÜYMƏSI
btnNew.addEventListener("click", init);

// SAXLA DÜYMƏSI - Cari xalları ümumi xala əlavə edir
btnHold.addEventListener("click", function () {
  if (playing) {
    // 1. Cari xalı aktiv oyunçunun ümumi xalına əlavə etmək
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

    // 2. Oyunçunun xalı 100-ə çatıb-çatmadığını yoxlamaq
    if (scores[activePlayer] >= 100) {
      // Oyunu bitirmək
      playing = false;
      diceEl.classList.add("hidden");

      // Qalibi qeyd etmək
      document.querySelector(`.player--${activePlayer}`).classList.add("player--winner");
      document.querySelector(`.player--${activePlayer}`).classList.remove("player--active");
    } else {
      // Növbəti oyunçuya keçmək
      switchPlayer();
    }
  }
});

// ZƏR ATMA DÜYMƏSI
btnRoll.addEventListener("click", function () {
  if (playing) {
    // 1. Təsadüfi zər rəqəmi yaratmaq (1-6)
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2. Zəri göstərmək
    diceEl.classList.remove("hidden");
    diceEl.src = `images/dice-${dice}.png`;

    // 3. Zər 1 gəlib-gəlmədiyini yoxlamaq
    if (dice !== 1) {
      // Zər rəqəmini cari xala əlavə etmək
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent = currentScore;
    } else {
      // Zər 1 gəldisə - növbəti oyunçuya keçmək
      switchPlayer();
    }
  }
});