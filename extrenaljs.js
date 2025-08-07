function fun() {
    var rows = parseInt(document.getElementsByTagName("input")[0].value);
    var columns = parseInt(document.getElementsByTagName("input")[1].value);

    let table = document.createElement("table");
    table.setAttribute("class", "tab");

    let parent = document.getElementsByTagName("body")[0];
    parent.appendChild(table);

    for (let i = 0; i < rows; i++) {
        let row = document.createElement("tr");
        row.setAttribute("class", "r");
        table.appendChild(row);

        for (let j = 0; j < columns; j++) {
            let col = document.createElement("td");
            col.setAttribute("class", "c");
            row.appendChild(col);
        }
    }
}
