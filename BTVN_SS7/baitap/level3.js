let players = [];

let numberOfPlayers = prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? ");
numberOfPlayers = Number(numberOfPlayers);

for (let i = 0; i < numberOfPlayers; i++) {
    console.log("Nhập cầu thủ " + (i + 1) + ":");
    
    let id;
    let validId = false;
    while (!validId) {
        id = prompt("Mã cầu thủ: ");
        let duplicate = false;
        for (let j = 0; j < players.length; j++) {
            let existingId = players[j].split("-")[0];
            if (existingId === id) {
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
    
    let name;
    do {
        name = prompt("Tên cầu thủ: ");
        if (name === "") {
            console.log("Tên không được để trống.");
        }
    } while (name === "");
    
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
    
    let playerString = id + "-" + name + "-" + positionText;
    players.push(playerString);
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + players.length + " cầu thủ):");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
        let name = parts[1];
        let position = parts[2];
        console.log((i + 1) + ". " + id + " - " + name + " - " + position);
    }
}

function pushPlayer(name, position) {
    let newId = "P" + String(players.length + 1).padStart(3, "0");
    let playerString = newId + "-" + name + "-" + position;
    players.push(playerString);
    console.log("Đã thêm cầu thủ: " + playerString);
}

printTeamRoster();