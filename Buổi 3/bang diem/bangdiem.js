// Hàm chạy khi bấm nút OK: tính điểm tổng kết và xếp loại
function myFunction1() {
    // Lấy điểm học kỳ 1 từ ô nhập (id="hk1"), đổi chuỗi thành số nguyên
    var a = document.getElementById('hk1').value;
    a = parseInt(a);
    // Lấy điểm học kỳ 2 từ ô nhập (id="hk2"), đổi chuỗi thành số nguyên
    var b = document.getElementById('hk2').value;
    b = parseInt(b);
    // Lấy năm học đang chọn trong ô select (1, 2 hoặc 3)
    var c = document.getElementById('select');
    var value = c.options[c.selectedIndex].value;
    value = parseInt(value);
    var k; // k: điểm tổng kết

    // Mỗi năm có hệ số khác nhau cho HK1 và HK2
    switch (value) {
        case 1: {
            // Năm 1: HK1 hệ số 1, HK2 hệ số 2
            k = (a + (b * 2)) / 3;
            k = parseFloat(k);
            document.getElementById('result').value = k; // hiện kết quả vào ô Summarise
            break;
        }
        case 2: {
            // Năm 2: HK1 hệ số 2, HK2 hệ số 3
            k = ((a * 2) + (b * 3)) / 5;
            k = parseFloat(k);
            document.getElementById('result').value = k;
            break;
        }
        case 3: {
            // Năm 3: HK1 hệ số 3, HK2 hệ số 4
            k = ((a * 3) + (b * 4)) / 7;
            k = parseFloat(k);
            document.getElementById('result').value = k;
            break;
        }
    }

    // Xếp loại theo điểm k, ghi chữ vào thẻ <p id="display"> và đổi màu chữ
    if (k >= 9) {
        document.getElementById('display').innerHTML = "Hoc sinh gioi";
        document.getElementById('display').style.color = "red";
    }
    if (k >= 7 && k < 9) {
        document.getElementById('display').innerHTML = "Hoc sinh kha";
        document.getElementById('display').style.color = "blue";
    }
    if (k >= 5 && k < 7) {
        document.getElementById('display').innerHTML = "Hoc sinh Trung binh";
        document.getElementById('display').style.color = "yellow";
    }
    // Lưu ý: k < 5 thì không hiện gì (chưa có trường hợp này)
}

// Hàm chạy khi bấm nút Cancel: xoá hết dữ liệu đã nhập và kết quả
function myFunction2() {
    document.getElementById('hk1').value = "";
    document.getElementById('hk2').value = "";
    document.getElementById('result').value = "";
    document.getElementById('display').innerHTML = "";
}