let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function getAllPositions() {
    let positions = [];
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let viTri = parts[2];
        let found = false;
        for (let j = 0; j < positions.length; j++) {
            if (positions[j] === viTri) {
                found = true;
                break;
            }
        }
        if (!found) {
            positions.push(viTri);
        }
    }
    return positions;
}

function findPlayersWithLongestName() {
    let longestName = "";
    let longestLength = 0;
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let ten = parts[1];
        if (ten.length > longestLength) {
            longestLength = ten.length;
            longestName = ten;
        }
    }
    return longestName;
}

function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let lowerLetter = letter.toLowerCase();
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let ten = parts[1];
        if (ten.charAt(0).toLowerCase() === lowerLetter) {
            count++;
        }
    }
    return count;
}

console.log("Các vị trí duy nhất:", getAllPositions());
console.log("Tên cầu thủ dài nhất:", findPlayersWithLongestName());
console.log("Số cầu thủ có tên bắt đầu bằng chữ N:", countPlayersStartingWithLetter('N'));
console.log("Số cầu thủ có tên bắt đầu bằng chữ T:", countPlayersStartingWithLetter('T'));