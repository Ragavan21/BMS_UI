$(document).ready(function () {
    loadBugs();
});

function loadBugs() {

    $.ajax({
        url: "https://localhost:7107/api/Bugs", 
        type: "GET",
        dataType: "json",
        success: function (response) {

            $("#bugTableBody").empty();

            $.each(response, function (index, bug) {

                var row = `
                    <tr>
                       <td>
                            <a href="#" onclick="editBug(${bug.bugID})">
                               Bug - ${bug.bugID}
                            </a>
                        </td>
                        <td>${bug.title}</td>
                        <td>${bug.description}</td>
                         <td>${(bug.servertyID)}</td>
                        <td>${(bug.priorityID)}</td>
                        <td>${bug.status}</td>
                        <td>${bug.assignedTo}</td>
                        <td>${bug.createdBy}</td>
                        <td>${bug.createdDate.replace("T"," ")}</td>
                    </tr>
                `;

                $("#bugTableBody").append(row);
            });
        },
        error: function (xhr) {
            alert("Failed to load bugs.");
            console.log(xhr);
        }
    });


}

function AddBug(){
    window.location.href = "addBug.html";
}

function editBug(bugId) {

    window.location.href = "EditBug.html?id=" + bugId;

}   