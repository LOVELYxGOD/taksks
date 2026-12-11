export const mainParams = {
  tagName: "main",
  classList: [
    "bg-white",
    "dark:bg-black",
    "flex",
    "flex-col",
    "items-center",
    "justify-between",
    "px-6",
    "py-3",
    "duration-300",
    "gap-6",
  ],
};

export const addNoteParams = {
  tagName: "button",
  text: "+ New note",
  classList: ["bg-violet-400", "text-white", "px-5", "py-2", "rounded-xl"],
  atr: {
    id: "addNoteButton",
  },
};

export const notesElementParams = {
  tagName: "ul",
  classList: [
    "grid",
    "gap-4",
    "grid-cols-[repeat(3,minmax(250px,1fr))]",
    "w-full",
  ],
};

export const liParams = {
  tagName: "li",
  atr: {
    "data-index": "",
  },
  classList: [
    "bg-gray-100",
    "p-2",
    "rounded-xl",
    "border-solid",
    "border-2",
    "border-gray-200",
  ],
};

export const nameParams = {
  tagName: "p",
  text: "",
  classList: [],
};

export const flagsParams = {
  tagName: "span",
  text: "★ favourite",
  classList: [],
};

export const textParams = {
  tagName: "p",
  classList: ["text-stone-400"],
};

export const containerUppestParams = {
  tagName: "div",
  classList: ["flex"],
};

export const containerlowerParams = {
  tagName: "div",
  classList: [],
};

export const dateParams = {
  tagName: "p",
  classList: [],
};

export const editParams = {
  tagName: "button",
  text: "change",
  classList: ["text-blue-500"],
};

export const deleteParams = {
  tagName: "button",
  text: "delete",
  atr: {
    "data-delete": "",
  },
  classList: ["text-red-500"],
};

export const buttonsParams = {
  tagName: "div",
  classList: [],
};
