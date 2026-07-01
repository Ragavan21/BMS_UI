$(document).ready(function () {

    $("#btnSave").click(function () {

        createBug();

    });

});

function createBug() {

    var bug = {

        title: $("#txtTitle").val(),

        description: $("#txtDescription").val(),

        servertyID: $("#ddlSeverity").val(),

        priorityID: $("#ddlPriority").val(),

        status: $("#ddlStatus").val(),

        assignedTo: $("#txtAssignedTo").val(),

        createdBy: $("#txtCreatedBy").val(),

        createdDate: new Date().toISOString()

    };

    $.ajax({

        url: "https://localhost:7107/api/Bugs",

        type: "POST",

        contentType: "application/json",

        data: JSON.stringify(bug),

        success: function () {

            alert("Bug Created Successfully");

            window.location.href = "index.html";

        },

        error: function (xhr) {

            alert("Unable to create bug");

            console.log(xhr);

        }

    });

}