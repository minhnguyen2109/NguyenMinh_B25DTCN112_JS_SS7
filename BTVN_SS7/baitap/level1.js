let playerIds = [];
let playerPositions = [];

let numberOfPlayers = prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? ");
numberOfPlayers = Number(numberOfPlayers);

for (let i = 0; i < numberOfPlayers; i++) {
  console.log("Nhập cầu thủ " + (i + 1) + ":");
  
  let id;
  let validId = false;
  while (!validId) {
    id = prompt("Mã cầu thủ: ");
    let duplicate = false;
    for (let j = 0; j < playerIds.length; j++) {
      if (playerIds[j] === id) {
        duplicate = true;
        break;
      }
    }
    if (duplicate) {
      console.log("Mã cầu thủ đã tồn tại, vui lòng nhập lại.");
    } else {
      validId = true;
    }
  }
  
  let positionInput = prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): ");
  let positionNumber = Number(positionInput);
  let positionText = "";
  if (positionNumber === 1) {
    positionText = "Thủ môn";
  } else if (positionNumber === 2) {
    positionText = "Hậu vệ";
  } else if (positionNumber === 3) {
    positionText = "Tiền vệ";
  } else if (positionNumber === 4) {
    positionText = "Tiền đạo";
  }
  
  playerIds.push(id);
  playerPositions.push(positionText);
}

function printTeamRoster() {
  console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ): ");
  for (let i = 0; i < playerIds.length; i++) {
    console.log((i + 1) + ". " + playerIds[i] + " - " + playerPositions[i]);
  }
}

function findPlayersByPosition(position) {
  let indices = [];
  for (let i = 0; i < playerPositions.length; i++) {
    if (playerPositions[i] === position) {
      indices.push(i);
    }
  }
  return indices;
}

printTeamRoster();

let searchPositionInput = prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo): ");
let searchPositionNumber = Number(searchPositionInput);
let searchPositionText = "";
if (searchPositionNumber === 1) {
  searchPositionText = "Thủ môn";
} else if (searchPositionNumber === 2) {
  searchPositionText = "Hậu vệ";
} else if (searchPositionNumber === 3) {
  searchPositionText = "Tiền vệ";
} else if (searchPositionNumber === 4) {
  searchPositionText = "Tiền đạo";
}

let indices = findPlayersByPosition(searchPositionText);
console.log("Số cầu thủ ở vị trí " + searchPositionText + ": " + indices.length);
console.log("Các chỉ số cầu thủ ở vị trí " + searchPositionText + ": " + indices.join(" "));