let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E",
];
let playerJerseyNumbers = [10, 7, 8, 9, 11];

function printTeamRoster() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log((i + 1) + ". " + playerIds[i] + " - " + playerNames[i] + " - Áo số " + playerJerseyNumbers[i]);
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}

printTeamRoster();

let idToUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001): ");

let found = false;
for (let i = 0; i < playerIds.length; i++) {
    if (playerIds[i] === idToUpdate) {
        found = true;
        let newName = prompt("Nhập tên mới cho cầu thủ:");
        let newJerseyInput = prompt("Nhập số áo mới (số nguyên từ 1-99):");
        let newJersey = Number(newJerseyInput);
        
        if (Number.isInteger(newJersey) && newJersey >= 1 && newJersey <= 99) {
            let success = updatePlayerNameAndJersey(idToUpdate, newName, newJersey);
            if (success) {
                console.log("Cập nhật thành công!");
                printTeamRoster();
            }
        } else {
            console.log("Số áo không hợp lệ! Vui lòng nhập số từ 1 đến 99.");
        }
        break;
    }
}

if (!found) {
    console.log("Không tìm thấy cầu thủ với mã này!");
}