 var notices = [
    {
        title: "2026 O/L Final Target Seminar",
        date: "December 14, 2026",
        detail: "Full-day seminar at Main Auditorium from 8:00 AM to 4:00 PM."
    },
    {
        title: "Grade 10 Geometry Tute Distribution",
        date: "December 10, 2026",
        detail: "Collect your printed Circle Theorems tute before Saturday class."
    }
];

var editIndex = -1;

function renderNotices() {
    var list = document.getElementById("post-notice");
    var html = "";

    for (var i = 0; i < notices.length; i++) {
        html = html +
            '<div class="list-row">' +
                '<div class="notice-info">' +
                    '<span class="badge">' + notices[i].date + '</span>' +
                    '<h4>' + notices[i].title + '</h4>' +
                    '<p>' + notices[i].detail + '</p>' +
                '</div>' +
                '<div class="btn">' +
                    '<button type="button" class="btnedit" onclick="editNotice(' + i + ')">Edit</button>' +
                    '<button type="button" class="btndelete" onclick="deleteNotice(' + i + ')">Delete</button>' +
                '</div>' +
            '</div>';
    }

    list.innerHTML = html;
}

function saveNotice() {
    var title = document.getElementById("notice-title").value;
    var date = document.getElementById("notice-date").value;
    var detail = document.getElementById("notice-description").value;

    if (title == "") {
        alert("Please enter a notice title.");
        return;
    }
    if (date == "") {
        alert("Please enter a date.");
        return;
    }
    if (detail == "") {
        alert("Please enter the description.");
        return;
    }

    var newNotice = {
        title: title,
        date: date,
        detail: detail
    };

    if (editIndex == -1) {
        notices.push(newNotice);
    } else {
        notices[editIndex] = newNotice;
        editIndex = -1;
        document.getElementById("btnpost").innerHTML = "Post Notice";
    }

    document.getElementById("notice-title").value = "";
    document.getElementById("notice-date").value = "";
    document.getElementById("notice-description").value = "";

    renderNotices();
}

function editNotice(index) {
    document.getElementById("notice-title").value = notices[index].title;
    document.getElementById("notice-date").value = notices[index].date;
    document.getElementById("notice-description").value = notices[index].detail;

    editIndex = index;
    document.getElementById("btnpost").innerHTML = "Update Notice";
}

function deleteNotice(index) {
    var updatedNotices = [];

    for (var i = 0; i < notices.length; i++) {
        if (i != index) {
            updatedNotices.push(notices[i]);
        }
    }

    notices = updatedNotices;
    renderNotices();
}

renderNotices();