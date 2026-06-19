var mangSinhVienGlobal = [];
var huongSapXep = { mssv: true, hoTen: true, ngaySinh: true, gioiTinh: true };
var targetBodyHTML = null;

function load_sinhvien_from_external_xml(dataset_path, bodysinhvien) {
    targetBodyHTML = bodysinhvien; 
    var xhr = new XMLHttpRequest();
    xhr.open("GET", dataset_path, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
            var xmlDoc = xhr.responseXML;
            
            var xmlList = xmlDoc.getElementsByTagName("sinhvien"); 
            
            mangSinhVienGlobal = [];
            
            for (var i = 0; i < xmlList.length; i++) {
                var sv = xmlList[i];
                mangSinhVienGlobal.push({
                    mssv: sv.getElementsByTagName("mssv")[0] ? sv.getElementsByTagName("mssv")[0].textContent : "",
                    hoTen: sv.getElementsByTagName("hoTen")[0] ? sv.getElementsByTagName("hoTen")[0].textContent : "",
                    ngaySinh: sv.getElementsByTagName("ngaySinh")[0] ? sv.getElementsByTagName("ngaySinh")[0].textContent : "",
                    gioiTinh: sv.getElementsByTagName("gioiTinh")[0] ? sv.getElementsByTagName("gioiTinh")[0].textContent : ""
                });
            }

            render_xml2html(mangSinhVienGlobal, targetBodyHTML);
        }
    };
    xhr.send();
}
function render_xml2html(danhSach, bodysinhvien) {
    var htmlContent = "";
    
    for (var i = 0; i < danhSach.length; i++) {
        var sv = danhSach[i];
        
        htmlContent += `<tr onclick="hienThiChiTiet(${i})">
            <td>${sv.mssv}</td>
            <td>${sv.hoTen}</td>
            <td>${sv.ngaySinh}</td>
            <td>${sv.gioiTinh}</td>
        </tr>`;
    }
    
    bodysinhvien.innerHTML = htmlContent;
}

function hienThiChiTiet(index) {
    var svDuocChon = mangSinhVienGlobal[index];
    
    if (svDuocChon) {
        document.getElementById("detail_mssv").textContent = svDuocChon.mssv;
        document.getElementById("detail_hoten").textContent = svDuocChon.hoTen;
        document.getElementById("detail_ngaysinh").textContent = svDuocChon.ngaySinh;
        document.getElementById("detail_gioitinh").textContent = svDuocChon.gioiTinh;
    }
}

function sapXepCot(thuocTinh) {
    var tangDan = huongSapXep[thuocTinh];
    huongSapXep[thuocTinh] = !tangDan; 

    mangSinhVienGlobal.sort(function(a, b) {
        var giaTriA = a[thuocTinh].toUpperCase();
        var giaTriB = b[thuocTinh].toUpperCase();
        
        if (giaTriA < giaTriB) {
            return tangDan ? -1 : 1;
        }
        if (giaTriA > giaTriB) {
            return tangDan ? 1 : -1;
        }
        return 0;
    });

    render_xml2html(mangSinhVienGlobal, targetBodyHTML);
}