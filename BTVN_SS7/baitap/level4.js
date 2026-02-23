let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function printTeamRoster() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let ma = parts[0];
        let ten = parts[1];
        let viTri = parts[2];
        console.log((i + 1) + ". " + ma + " | " + ten + " | " + viTri);
    }
}

function countPlayerByPosition() {
    let count = {};
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let viTri = parts[2];
        if (count[viTri]) {
            count[viTri]++;
        } else {
            count[viTri] = 1;
        }
    }
    return count;
}

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        if (parts[2] === "Thủ môn") {
            return true;
        }
    }
    return false;
}

printTeamRoster();

let positionCount = countPlayerByPosition();
console.log("Số lượng cầu thủ theo vị trí:");
for (let viTri in positionCount) {
    console.log(viTri + ": " + positionCount[viTri]);
}

console.log("Có thủ môn không? " + (hasGoalkeeper() ? "Có" : "Không"));