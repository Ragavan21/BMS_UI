$(document).ready(function () {

    const params = new URLSearchParams(window.location.search);

    const bugId = params.get("id");

    if (bugId != null) {
        getBugById(bugId);
        loadComments(bugId);
    }

});

function getBugById(id) {

    $.ajax({

        url: "https://localhost:7107/api/Bugs/" + id,

        type: "GET",

        success: function (bug) {

            $("#bugId").val(bug.bugID);

            $("#txtBugId").val(bug.bugID);

            $("#txtTitle").val(bug.title);

            $("#txtDescription").val(bug.description);

            $("#txtSeverity").val(bug.servertyID);

            $("#txtPriority").val(bug.priorityID);

            $("#txtAssignedTo").val(bug.assignedTo);

            $("#txtCreatedBy").val(bug.createdBy);

            $("#ddlStatus").val(bug.status);

        },

        error: function () {

            alert("Unable to fetch bug details.");

        }

    });

}


$("#btnUpdate").click(function () {

    var bugId = $("#bugId").val();

    var status = $("#ddlStatus").val();

    if(status == null){
        alert("please select the status");
    }
    else
    {
 $.ajax({

        url: "https://localhost:7107/api/Bugs" +"?"+"bugid="+ bugId + "&status=" + encodeURIComponent(status),
        type: "PUT",
        success: function () {

            alert("Status Updated Successfully.");
            window.location.href = "index.html";

        },

        error: function () {

            alert("Failed to update status.");

        }

    });
    }
   

});


function deleteBug(){
    var bugId = $("#bugId").val();
    $.ajax({
        url : "https://localhost:7107/api/Bugs/"+bugId,
        type: "Delete",
        success:function(){
              alert("Bug Deleted Successfully.");
              window.location.href = "index.html";
        },
        error : function(){
            alert("Failed to Delete");
        }
    })
}
function loadComments(bugId) {

    $.ajax({

        url: "https://localhost:7107/api/Comment?id=" + bugId,

        type: "GET",

        success: function (response) {

            console.log(response);

            $("#commentsList").empty();

            if (response.length > 0) {

                $.each(response, function (index, item) {

                    $("#commentsList").append(`
                        <div class="comment">
                            <div class="comment-user">
                                <strong>User ID:</strong> ${item.userId}
                            </div>

                            <div class="comment-text">
                                ${item.comment}
                            </div>
                        </div>
                    `);

                });

            }
            else {

                $("#commentsList").html("<p>No comments available.</p>");

            }

        },

        error: function (xhr) {

            console.log(xhr);

            $("#commentsList").html("<p>Unable to load comments.</p>");

        }

    });

}

$("#btnAddComment").click(function () {

    var comment = {

        bugCommentsId: 0,

        bugId: parseInt($("#bugId").val()),

        userId: parseInt($("#txtUserId").val()),

        commentsText: $("#txtComment").val()

    };

    $.ajax({

        url: "https://localhost:7107/api/Comment",

        type: "POST",

        contentType: "application/json",

        data: JSON.stringify(comment),

        success: function () {

            alert("Comment added successfully.");

            $("#txtComment").val("");

            loadComments(comment.bugId);

        },

        error: function (xhr) {

            console.log(xhr);

            alert("Failed to add comment.");

        }

    });

});