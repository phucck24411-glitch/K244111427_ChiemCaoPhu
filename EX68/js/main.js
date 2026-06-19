function load_sinhvien_from_external_xml(dataset_path, bodysinhvien) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", dataset_path, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
            var xmlDoc = xhr.responseXML;
            render_xml2html(xmlDoc, bodysinhvien);
        }
    };
    xhr.send();
}

function render_xml2html(xmlDoc, bodysinhvien) {
    var xmlList = xmlDoc.getElementsByTagName("CD"); 
    var htmlContent = "";
    
    for (var i = 0; i < xmlList.length; i++) {
        var cd = xmlList[i];
        
        var artist = cd.getElementsByTagName("ARTIST")[0] ? cd.getElementsByTagName("ARTIST")[0].textContent : "";
        var title = cd.getElementsByTagName("TITLE")[0] ? cd.getElementsByTagName("TITLE")[0].textContent : "";
        
        htmlContent += `<tr>
            <td>${artist}</td>
            <td>${title}</td>
        </tr>`;
    }
    
    bodysinhvien.innerHTML = htmlContent;
}