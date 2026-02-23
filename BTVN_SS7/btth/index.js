let players = [];
let goals = [];

function addPlayer(name, goal) {
    players.push(name);
    goals.push(goal);
    console.log("Đã thêm " + name + " thành công.");
}

function showSquad() {
    console.log("Danh sách đội hình:");
    for (let i = 0; i < players.length; i++) {
        console.log((i + 1) + ". " + players[i] + " - " + goals[i] + " bàn");
    }
}

const getTotalGoals = function() {
    let total = 0;
    for (let i = 0; i < goals.length; i++) {
        total += goals[i];
    }
    return total;
};

function findMostGoals(goalsArray) {
    let max = 0;
    for (let i = 0; i < goalsArray.length; i++) {
        if (goalsArray[i] > max) {
            max = goalsArray[i];
        }
    }
    return max;
}

function main() {
    let choice;
    do {
        console.log("\n--- QUẢN LÝ ĐỘI BÓNG ---");
        console.log("1. Nhập cầu thủ mới");
        console.log("2. Xem danh sách đội hình");
        console.log("3. Xem thành tích toàn đội");
        console.log("4. Tìm Vua phá lưới");
        console.log("0. Thoát");
        choice = prompt("Người dùng chọn: ");
        
        if (choice === "1") {
            let name = prompt("Nhập tên: ");
            let goal = Number(prompt("Nhập số bàn thắng: "));
            addPlayer(name, goal);
        } else if (choice === "2") {
            showSquad();
        } else if (choice === "3") {
            let total = getTotalGoals();
            console.log("Tổng số bàn thắng của cả đội là: " + total + " bàn.");
        } else if (choice === "4") {
            if (players.length === 0) {
                console.log("Chưa có cầu thủ nào.");
            } else {
                let maxGoals = findMostGoals(goals);
                let topScorer = "";
                for (let i = 0; i < goals.length; i++) {
                    if (goals[i] === maxGoals) {
                        topScorer = players[i];
                        break;
                    }
                }
                console.log("Vua phá lưới hiện tại ghi được: " + maxGoals + " bàn. (" + topScorer + ")");
            }
        } else if (choice === "0") {
            console.log("Thoát chương trình.");
        } else {
            console.log("Lựa chọn không hợp lệ.");
        }
    } while (choice !== "0");
}

main();