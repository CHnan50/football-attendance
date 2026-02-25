let players = JSON.parse(localStorage.getItem("players")) || [];

function save() {
  localStorage.setItem("players", JSON.stringify(players));
}

function addPlayer() {
  const name = document.getElementById("playerName").value;
  if (!name) return alert("Enter player name");

  players.push({
    name,
    status: "Unknown",
    absence: 0,
    kicked: false
  });

  save();
  render();
  document.getElementById("playerName").value = "";
}

function vote(index, canPlay) {
  if (players[index].kicked) return;

  players[index].status = canPlay ? "Can Play" : "Cannot Play";

  if (!canPlay) {
    players[index].absence++;
    if (players[index].absence >= 4) {
      players[index].kicked = true;
    }
  }

  save();
  render();
}

function editStatus(index) {
  if (players[index].kicked) return;

  const newStatus = prompt("Enter status: Can Play / Cannot Play");
  if (!newStatus) return;

  players[index].status = newStatus;
  save();
  render();
}

function render() {
  const table = document.getElementById("playerTable");
  table.innerHTML = "";

  players.forEach((p, i) => {
    const row = document.createElement("tr");
    if (p.kicked) row.classList.add("kicked");

    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.kicked ? "KICKED ❌" : p.status}</td>
      <td>${p.absence}</td>
      <td>
        <button onclick="vote(${i}, true)">✔ Can</button>
        <button onclick="vote(${i}, false)">✖ Cannot</button>
      </td>
      <td>
        <button onclick="editStatus(${i})">Edit</button>
      </td>
    `;
    table.appendChild(row);
  });
}

render();