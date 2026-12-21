import { watchWishes, saveWish } from "./store.js";

const tree = document.getElementById("tree");
const area = document.getElementById("tree-area");
const decorate = document.getElementById("decorate");
const ornaments = document.getElementById("ornaments");
const dialog = document.getElementById("wish-dialog");
const readDialog = document.getElementById("read-dialog");
const form = document.getElementById("wish-form");
const hint = document.getElementById("hint");
const status = document.getElementById("status");

let placing = false;
let x = 50, y = 50;

decorate.onclick = () => {
placing = !placing;
area.classList.toggle("placing", placing);

hint.textContent = placing
? "Choose a spot on the tree."
: "Leave a Christmas wish.";

decorate.textContent = placing ? "Cancel" : "Leave a wish";
};

tree.onclick = event => {
if (!placing) return;

const rect = area.getBoundingClientRect();

x = event.detail === 0 ? 50 :
(event.clientX - rect.left) / rect.width * 100;

y = event.detail === 0 ? 50 :
(event.clientY - rect.top) / rect.height * 100;

placing = false;
area.classList.remove("placing");
decorate.textContent = "Leave a wish";

dialog.showModal();
};

document.getElementById("cancel").onclick = () => dialog.close();

document.getElementById("close-wish").onclick = () => readDialog.close();

form.onsubmit = async event => {
event.preventDefault();

const wish = {
name: document.getElementById("name").value.trim(),
message: document.getElementById("message").value.trim(),
ornament: form.querySelector('input[name="ornament"]:checked').value,
x: x,
y: y
};

if (!wish.name || !wish.message) return;

const button = form.querySelector('button[type="submit"]');
button.disabled = true;

try {
await saveWish(wish);
form.reset();
dialog.close();
status.textContent = "Your wish has been added!";
} catch (error) {
dialog.close();
status.textContent = error.message;
} finally {
button.disabled = false;
}
};

function renderWishes(wishes) {
ornaments.replaceChildren();

for (const wish of wishes) {
const button = document.createElement("button");
const image = document.createElement("img");

button.className = "ornament";
button.style.left = `${wish.x}%`;
button.style.top = `${wish.y}%`;

image.src = `assets/${wish.ornament}.png`;
image.alt = wish.ornament;

button.appendChild(image);

button.onclick = () => {
document.getElementById("read-name").textContent =
"From " + wish.name;

document.getElementById("read-message").textContent =
wish.message;

document.getElementById("read-ornament").src =
`assets/${wish.ornament}.png`;

readDialog.showModal();
};

ornaments.appendChild(button);
}

document.getElementById("counter").textContent =
`${wishes.length} wishes on the tree`;
}

watchWishes(renderWishes, error => {
status.textContent = error.message;
});