const form = document.querySelector("#room-form");
const roomList = document.querySelector("#room-list");
const roomTable = document.querySelector("#room-table");
const emptyState = document.querySelector("#empty-state");
const formTitle = document.querySelector("#form-title");
const cancelButton = document.querySelector("#cancel-edit");
const message = document.querySelector("#message");
const storageKey = "disneyHotelRooms";

const fieldNames = {
  name: "roomName",
  number: "roomNumber",
  type: "roomType",
  price: "price",
  capacity: "capacity",
  status: "status",
  description: "description"
};

let rooms = [];
let editingIndex = -1;

function renderRooms() {
  roomList.replaceChildren();
  roomTable.hidden = rooms.length === 0;
  emptyState.hidden = rooms.length > 0;

  rooms.forEach(function (room, index) {
    const row = roomList.insertRow();
    const values = {
      Room: room.name,
      Number: room.number,
      Type: room.type,
      "Price / night": room.price + " €",
      Guests: room.capacity,
      Status: room.status.charAt(0).toUpperCase() + room.status.slice(1)
    };

    for (const label in values) {
      const cell = row.insertCell();
      cell.textContent = values[label];
      cell.dataset.label = label;
    }

    const actions = row.insertCell();
    actions.innerHTML = '<button type="button">Edit</button><button type="button">Delete</button>';
    actions.firstElementChild.onclick = () => editRoom(index);
    actions.lastElementChild.onclick = () => deleteRoom(index);
  });
}

function editRoom(index) {
  editingIndex = index;

  for (const key in fieldNames) {
    form.elements[fieldNames[key]].value = rooms[index][key];
  }

  formTitle.textContent = "Edit Room";
  cancelButton.hidden = false;
  message.textContent = "";
  form.elements.roomName.focus();
}

function resetForm(text = "") {
  form.reset();
  editingIndex = -1;
  formTitle.textContent = "Add a Room";
  cancelButton.hidden = true;
  message.textContent = text;
}

function saveRooms(updatedRooms, text) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(updatedRooms));
  } catch {
    message.textContent = "Your changes could not be saved.";
    return;
  }

  rooms = updatedRooms;
  renderRooms();
  resetForm(text);
}

function deleteRoom(index) {
  if (confirm("Delete this room?")) {
    const updatedRooms = rooms.slice();
    updatedRooms.splice(index, 1);
    saveRooms(updatedRooms, "Room deleted.");
  }
}

form.onsubmit = function (event) {
  event.preventDefault();

  const room = {};
  for (const key in fieldNames) {
    room[key] = form.elements[fieldNames[key]].value.trim();
  }

  if (!room.name || !room.number) {
    message.textContent = "Enter a room name and number.";
    return;
  }

  const duplicate = rooms.some(function (saved, index) {
    return index !== editingIndex &&
      saved.number.toLowerCase() === room.number.toLowerCase();
  });

  if (duplicate) {
    message.textContent = "This room number already exists.";
    return;
  }

  room.price = Number(room.price);
  room.capacity = Number(room.capacity);

  const updatedRooms = rooms.slice();
  if (editingIndex === -1) {
    room.id = String(Date.now());
    updatedRooms.push(room);
  } else {
    room.id = rooms[editingIndex].id;
    updatedRooms[editingIndex] = room;
  }

  saveRooms(updatedRooms, "Room saved.");
};

cancelButton.onclick = () => resetForm();

try {
  rooms = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (!Array.isArray(rooms)) {
    throw new Error("Invalid room list");
  }
  renderRooms();
} catch {
  message.textContent = "Saved rooms could not be loaded.";
  form.querySelector('button[type="submit"]').disabled = true;
}