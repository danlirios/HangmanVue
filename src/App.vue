<script>
import { randomWord } from "./randomfunction.js";
import Heart from "./components/Heart.vue";
import Keyboard from "./components/Keyboard.vue";
import WordDisplay from "./components/WordDisplay.vue";

export default {
  name: "App",
  components: { Heart, Keyboard, WordDisplay },

  data() {
    return {
      tries: 6,
      wordToGuess: "",
      currentSolution: [],
      wrongLetters: [],
      usedLetters: [],
      message: "",
    };
  },

  async mounted() {
    this.startGame();

    // teclado real
    document.onkeydown = (event) => {
      this.guess(event.key);
    };
  },

  methods: {
    async startGame() {
      this.wordToGuess = await randomWord();
      this.currentSolution = this.wordToGuess
        .split("")
        .map((letter) => (letter === " " ? " " : "_"));
      this.tries = 6;
      this.wrongLetters = [];
      this.usedLetters = [];
      this.message = "";
    },

    guess(letter) {
      if (this.usedLetters.includes(letter)) return;

      this.usedLetters.push(letter);

      if (this.wordToGuess.includes(letter)) {
        for (let i in this.wordToGuess) {
          if (this.wordToGuess[i] === letter) {
            this.currentSolution[i] = letter;
          }
        }
      } else {
        this.wrongLetters.push(letter);
        this.tries--;
      }

      if (this.tries === 0) {
        this.message = `😞 You lost! Word: ${this.wordToGuess}`;
      } else if (!this.currentSolution.includes("_")) {
        this.message = "🏆 YOU WON!";
      }
    },
  },
};
</script>

<template>
  <div class="app">
    <div class="game-container">
      <h1 class="title">Guess the country name! 🌍</h1>
      <Heart :lives="tries" />

      <WordDisplay :solution="currentSolution" />

      <p class="message">{{ message }}</p>

      <Keyboard :disabledLetters="usedLetters" @guess="guess" />
    </div>
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: lightgoldenrodyellow;
}

.game-container {
  background: lightpink;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  width: 100%;
  max-width: 500px;
  text-align: center;
}

.message {
  color: red;
  font-size: 28px;
  font-weight: bold;
  margin: 20px 0;
  text-align: center;
}
.title {
  font-size: 32px;
  margin-bottom: 20px;
  color: darkslategray;
}
</style>
