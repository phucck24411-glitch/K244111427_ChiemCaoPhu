var mangNhanVienGlobal = [];
var targetBodyHTML = null;
var dropTitle = document.getElementById("drop_title");

function load_sinhvien_from_external_xml(dataset_path, bodysinhvien) {
    targetBodyHTML = bodysinhvien; 
    var xhr = new XMLHttpRequest();
    xhr.open("GET", dataset_path, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
            var xmlDoc = xhr.responseXML;
            var xmlList = xmlDoc.getElementsByTagName("employee"); 
            
            mangNhanVienGlobal = [];
            var setTitles = new Set(); 
            
            for (var i = 0; i < xmlList.length; i++) {
                var emp = xmlList[i];
                var title = emp.getAttribute("title") ? emp.getAttribute("title").trim() : "";
                
                setTitles.add(title); 
                
                mangNhanVienGlobal.push({
                    id: emp.getAttribute("id") ? emp.getAttribute("id").trim() : "",
                    title: title,
                    name: emp.getElementsByTagName("name")[0] ? emp.getElementsByTagName("name")[0].textContent.trim() : "",
                    phone: emp.getElementsByTagName("phone")[0] ? emp.getElementsByTagName("phone")[0].textContent.trim() : ""
                });
            }

            dropTitle.innerHTML = '<option value="">-- Tất cả --</option>';
            setTitles.forEach(function(t) {
                dropTitle.innerHTML += `<option value="${t}">${t}</option>`;
            });

            locNhanVien();
        }
    };
    xhr.send();
}

function locNhanVien() {
    var titleDuocChon = dropTitle.value;
    var htmlContent = "";
    
    for (var i = 0; i < mangNhanVienGlobal.length; i++) {
        var emp = mangNhanVienGlobal[i];
        
        if (titleDuocChon === "" || emp.title === titleDuocChon) {
            htmlContent += `<tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.phone}</td>
            </tr>`;
        }
    }
    
    targetBodyHTML.innerHTML = htmlContent;
}