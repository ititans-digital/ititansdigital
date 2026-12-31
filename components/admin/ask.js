/** Asks before something important happens. Resolves to true when the answer is yes. */
export function ask(question, yes = "Yes, continue", danger = false) {
  const dialog = document.createElement("dialog");
  dialog.className = "ask";
  const at = question.indexOf("? ") + 1;
  const add = (parent, tag, text, className = "") => {
    const element = document.createElement(tag);
    element.textContent = text;
    element.className = className;
    parent.append(element);
    return element;
  };
  add(dialog, "h2", at ? question.slice(0, at) : question).id = "ask-title";
  if (at) add(dialog, "p", question.slice(at + 1));
  dialog.setAttribute("aria-labelledby", "ask-title");
  const buttons = add(dialog, "div", "", "ask-buttons");
  const no = add(buttons, "button", "No, go back");
  const go = add(buttons, "button", yes, danger ? "main bad yes" : "main yes");
  (document.querySelector(".adm") ?? document.body).append(dialog);
  return new Promise((resolve) => {
    no.onclick = () => dialog.close();
    go.onclick = () => dialog.close("yes");
    dialog.onclick = (event) => event.target === dialog && dialog.close();
    dialog.onclose = () => {
      dialog.remove();
      resolve(dialog.returnValue === "yes");
    };
    dialog.showModal();
  });
}

let unsaved = false;

/** Remembers if the open form has changes that aren't saved. */
export const setUnsaved = (value) => {
  unsaved = value;
};

/** True when it is fine to leave this screen. */
export const mayLeave = async () =>
  !unsaved ||
  ask("Leave without saving? Your changes on this screen will be lost.", "Leave without saving", true);
