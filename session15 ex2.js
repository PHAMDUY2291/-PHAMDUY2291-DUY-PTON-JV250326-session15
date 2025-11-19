//menu 5 bài ký tự và chuỗi
function menu() {
    while (true) {
        let choice = prompt(
`CHỌN BÀI TẬP (1-5) hoặc 0 để thoát:
1: Đảo mảng ký tự → chuỗi
2: Đếm ký tự số trong mảng
3: Đếm số ký tự trong chuỗi
4: So sánh 2 chuỗi
5: Thay '-' thành '_'`
        );

        if (choice === null || choice === "0") {
            alert("Thoát chương trình.");
            break;
        }

        switch (choice) {
            case "1": bai1(); break;
            case "2": bai2(); break;
            case "3": bai3(); break;
            case "4": bai4(); break;
            case "5": bai5(); break;
            default: alert("Lựa chọn không hợp lệ!"); break;
        }
    }
}

// BÀI 1: Đảo mảng ký tự → chuỗi
function bai1() {
  let input = prompt("Bài 1:\nNhập mảng ký tự, ngăn cách bằng dấu phẩy\n");
  if (!input) return;
  let arr = input.split(",").map(s => s.trim());
  alert("Kết quả đảo ngược: " + arr.reverse().join(""));
}

// BÀI 2: Đếm ký tự số trong mảng

function bai2() {
  let input = prompt("Bài 2:\nNhập mảng ký tự, ngăn cách bằng dấu phẩy");
  if (!input) return;
  let arr = input.split(",").map(s => s.trim());
  let count = 0;
  for (let ch of arr) {
    if (ch.length === 1 && ch >= "0" && ch <= "9") count++;
  }
  alert("Có " + count + " ký tự số trong mảng.");
}

// BÀI 3: Đếm số ký tự trong chuỗi

function bai3() {
  let str = prompt("Bài 3:\nNhập chuỗi:");
  if (!str) return;
  alert("Chuỗi có " + str.length + " ký tự.");
}

// BÀI 4: So sánh 2 chuỗi

function bai4() {
  let s1 = prompt("Bài 4:\nNhập chuỗi thứ 1:");
  if (!s1) return;
  let s2 = prompt("Nhập chuỗi thứ 2:");
  if (!s2) return;
  alert(s1 === s2 ? "Hai chuỗi giống nhau" : "Hai chuỗi KHÔNG giống nhau");
}

// BÀI 5: Thay '-' thành '_'

function bai5() {
  let input = prompt("Bài 5:\nNhập mảng ký tự, ngăn cách bằng dấu phẩy\n");
  if (!input) return;
  let arr = input.split(",").map(s => s.trim());
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === "-") arr[i] = "_";
  }
  alert("Mảng sau khi thay thế: " + arr.join(","));
}
menu();
