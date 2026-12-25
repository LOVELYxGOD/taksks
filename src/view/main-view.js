import { Creator } from "../tools/creator";
import {
  addNoteParams,
  liParams,
  nameParams,
  notesElementParams,
  flagsParams,
  textParams,
  containerUppestParams,
  containerlowerParams,
  dateParams,
  editParams,
  deleteParams,
  buttonsParams,
} from "./params/main-params";

import { mainParams } from "./params/main-params";
import { FormView } from "./form-view";

export class MainView {
  constructor(notes) {
    this.mainElement = null;
    this.addNoteButton = null;
    this.formView = null;
    this.notesList = new NotesListView(notes);
    this.build();
  }

  build() {
    this.mainElement = new Creator(mainParams).getElement();
    this.addNoteButton = new Creator(addNoteParams).getElement();

    this.mainElement.append(this.addNoteButton, this.notesList.notesElement);
  }

  addForm() {
    this.formView = new FormView();
    this.mainElement.append(this.formView.formElement);
  }
}

class NotesListView {
  constructor(notes) {
    this.notesElement = new Creator(notesElementParams).getElement();
    this.notesList = notes || [];
    this.build();
  }
  createNoteElement(element, index) {
    liParams.atr["data-index"] = index;
    console.log(liParams);

    const li = new Creator(liParams).getElement();
    console.log(index);

    const containerUppest = new Creator(containerUppestParams).getElement();

    const containerlower = new Creator(containerlowerParams).getElement();

    nameParams.text = element.title;
    const name = new Creator(nameParams).getElement();

    textParams.text = element.text;
    const text = new Creator(textParams).getElement();

    dateParams.text = element.date;
    const date = new Creator(dateParams).getElement();

    const buttons = new Creator(buttonsParams).getElement();

    const edit = new Creator(editParams).getElement();
    const del = new Creator(deleteParams).getElement();

    containerUppest.append(name);

    if (element.checkbox) {
      const flags = new Creator(flagsParams).getElement();
      containerUppest.append(flags);
    }

    buttons.append(edit, del);

    containerlower.append(date, buttons);

    li.append(containerUppest, text, containerlower);
    return li;
  }

  addCurrentNote() {
    const currentNote = this.notesList.at(-1);
    const li = this.createNoteElement(currentNote, this.notesList.length - 1);
    this.notesElement.append(li);
  }
  // ЗАДАВАТЬ ЗНАЧЕНИЕ ДАТА ИНДЕКСУ
  build() {
    console.log(this.notesList);
    console.log(this.notesList.length);
    this.clearNotes();
    // this.notesElement.innerHTML = "";
    this.notesList.forEach((element, index) => {
      const li = this.createNoteElement(element, index);
      this.notesElement.append(li);
    });
  }
  clearNotes() {
    this.notesElement.innerHTML = "";
  }

  getListNote(notesList) {
    this.notesList = notesList;
    console.log(this.notesList);
  }
}
