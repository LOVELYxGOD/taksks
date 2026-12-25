import { Model } from "../model/model";
import { View } from "../view/view";

export class Controller {
  constructor() {
    this.model = new Model();
    this.view = new View(this.model.notes);
    this.setLisener();
    this.setStartPosition();
  }
  setLisener() {
    this.view.header.nightButton.addEventListener("click", () => {
      this.model.switchTheme();
      this.view.switchDarkMode();
    });
    this.view.main.mainElement.addEventListener("click", (event) => {
      const isElement = event.target;
      if (isElement) {
        if (event.target.closest("#addNoteButton")) {
          this.view.main.addForm();
          this.view.main.formView.formElement.addEventListener(
            "submit",
            (event) => {
              event.preventDefault();
              this.model.prepareFormData(event.target);
              this.view.main.formView.delForm();

              this.view.main.notesList.getListNote(this.model.notes);
              this.view.main.notesList.addCurrentNote();
            },
          );
        }
        if (event.target.closest("[data-delete]")) {
          const noteElement = event.target.closest("[data-index]");
          const index = noteElement.getAttribute("data-index");
          this.model.deleteNote(index);
          this.view.main.notesList.getListNote(this.model.notes);
          this.view.main.notesList.build();
        }
      }
    });
    this.view.header.searchInput.addEventListener("input", (event) => {
      const inputValue = event.target.value;
      const curentNotes = this.model.filterNotes(inputValue);
      this.view.main.notesList.build(curentNotes);
    });
  }

  setStartPosition() {
    if (!this.model.isNightMode) {
      this.view.setLightMode();
    }
  }
}
