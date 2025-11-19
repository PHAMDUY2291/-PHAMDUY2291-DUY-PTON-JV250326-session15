function getArray() {
    let input = prompt("Nhập mảng số (ngăn cách bằng dấu phẩy):");
    return input.split(",").map(Number);
}
// BÀI 1: Đếm số >= 10
function bai1() {
    let arr = getArray();
    let count = 0;

    for (let n of arr) {
        if (n >= 10) count++;
    }

    alert("Có " + count + " số ≥ 10");
}
// BÀI 2: Số lớn nhất + vị trí
function bai2() {
    let arr = getArray();

    let max = arr[0];
    let index = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
            index = i;
        }
    }

    alert("Số lớn nhất: " + max + " tại vị trí: " + index);
}
// BÀI 3: Max + trung bình
function bai3() {
    let arr = getArray();

    let max = Math.max(...arr);
    let sum = 0;

    for (let n of arr) sum += n;

    let avg = sum / arr.length;

    alert("Max = " + max + "\nTrung bình = " + avg);
}
// BÀI 4: Đảo ngược mảng
function bai4() {
    let arr = getArray();
    let reversed = arr.reverse();

    alert("Mảng đảo ngược: " + reversed);
}
// BÀI 5: Đếm số âm
function bai5() {
    let arr = getArray();
    let count = 0;

    for (let n of arr) {
        if (n < 0) count++;
    }

    alert("Có " + count + " số âm");
}
// BÀI 6: Tìm xem số có trong mảng không
function bai6() {
    let arr = getArray();
    let x = Number(prompt("Nhập số cần tìm:"));

    if (arr.includes(x)) {
        alert("Number " + x + " is in the array");
    } else {
        alert("Number " + x + " is not in the array");
    }
}
// BÀI 7: Sắp xếp giảm dần
function bai7() {
    let arr = getArray();
    let sorted = arr.sort((a, b) => b - a);

    alert("Mảng giảm dần: " + sorted);
}
// BÀI 8: Nối 2 mảng
function bai8() {
    let a = getArray();
    let b = getArray();

    let c = a.concat(b);

    alert("Mảng sau khi nối: " + c);
}
