import { loadNotes, saveNotes } from "./storage.js";

let notes = loadNotes();

const form = document.querySelector("#note-form");
const notesContainer = document.querySelector("#notes");
const status = document.querySelector("#status");

function render() {
  // TODO: Clear notesContainer. Create safe DOM cards from notes,
  // or show a useful empty state.
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // TODO: Build a note object, update notes, save, render, and reset.
});

notesContainer.addEventListener("click", (event) => {
  // TODO: Find a remove button, filter its id from notes, save, and render.
});

render();
