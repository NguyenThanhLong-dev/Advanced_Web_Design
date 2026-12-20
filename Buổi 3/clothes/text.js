// Biến đếm số thứ tự sản phẩm (cột "No"), tăng 1 mỗi lần thêm
var id = 0;

// Hàm chạy khi bấm nút Add: thêm 1 dòng sản phẩm vào bảng
function add() {
    // Lấy form và giá trị 3 ô nhập theo thuộc tính name
    var frm = document.getElementById('frm');
    var pname = frm.pname.value; // tên sản phẩm
    var qty = frm.qty.value;     // số lượng
    var price = frm.pri.value;   // đơn giá

    // Nếu còn ô nào trống thì báo lỗi và dừng hàm
    if (pname == "" || qty == "" || price == "") {
        alert("Please enter all fields");
        return;
    }

    id++;
    // Thành tiền = số lượng x đơn giá (JS tự đổi chuỗi sang số khi nhân)
    var sub = qty * price;

    // Ghép chuỗi HTML cho 1 dòng <tr> gồm 5 ô <td>
    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";
    // Nối dòng mới vào cuối phần thân bảng (tbody)
    document.getElementById('tbody').innerHTML += row;

    // Cộng thành tiền vào tổng ở cuối bảng (ô id="total")
    var total = document.getElementById('total').innerHTML;
    total = parseInt(total) + parseInt(sub);
    document.getElementById('total').innerHTML = total;

    // Xoá trắng các ô nhập để nhập sản phẩm tiếp theo
    frm.reset();
}