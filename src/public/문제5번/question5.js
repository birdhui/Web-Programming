function filterTable() {
  var selectedRegion = document.getElementById("regionSelect").value;
  var table = document.getElementById("personTable");
  var rows = table.getElementsByTagName("tr");

  for (var i = 1; i < rows.length; i++) {
    var region = rows[i].getElementsByTagName("td")[2].textContent;
    if (selectedRegion === "전체" || region === selectedRegion) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}
