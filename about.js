let reviews = [
    { name: "Nethmi Fernando", school: "2025 O/L Batch (A Pass)", comment: "The Part I short tricks seminar helped me finish the paper 20 minutes early!" },
    { name: "Kavindu Bandara", school: "Grade 11 Student", comment: "Geometry used to be my weakest lesson, but the revision tutes made it super easy." }
];

function renderReviews() {
    const list = document.getElementById("review-list");
    list.innerHTML = "";
    reviews.forEach((r, index) => {
        list.innerHTML += `
            <div class="list-row">
                <div>
                    <h4>${r.name} <span style="font-size:15px; color:#666;">(${r.school})</span></h4>
                    <p>"${r.comment}"</p>
                </div>
                <div>
                    <button class="btn-edit" onclick="editReview(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteReview(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

document.getElementById("review-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("reviewer-name").value;
    const school = document.getElementById("reviewer-school").value;
    const comment = document.getElementById("reviewer-comment").value;
    const idx = document.getElementById("review-edit-index").value;

    if (idx === "-1") reviews.push({ name, school, comment });
    else reviews[idx] = { name, school, comment };

    this.reset();
    document.getElementById("review-edit-index").value = "-1";
    document.getElementById("review-btn").innerText = "Post Review";
    renderReviews();
});

function editReview(index) {
    document.getElementById("reviewer-name").value = reviews[index].name;
    document.getElementById("reviewer-school").value = reviews[index].school;
    document.getElementById("reviewer-comment").value = reviews[index].comment;
    document.getElementById("review-edit-index").value = index;
    document.getElementById("review-btn").innerText = "Update Review";
}

function deleteReview(index) {
    reviews.splice(index, 1);
    renderReviews();
}

renderReviews();