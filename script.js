document.addEventListener("DOMContentLoaded", function () {
  let members = JSON.parse(localStorage.getItem("members")) || [];

  function saveMembers() {
    localStorage.setItem("members", JSON.stringify(members));
  }

  function renderMembers() {
    const membersTable = document.getElementById("membersTable");
    if (!membersTable) return;

    membersTable.innerHTML = "";

    members.forEach(function (member, index) {
      membersTable.innerHTML += `
        <tr>
          <td>${member.id}</td>
          <td>${member.name}</td>
          <td>${member.email}</td>
          <td>${member.phone}</td>
          <td>
            <button class="btn-danger" onclick="deleteMember(${index})">Delete</button>
          </td>
        </tr>
      `;
    });
  }

  const memberForm = document.getElementById("memberForm");

  if (memberForm) {
    memberForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const id = document.getElementById("memberId").value.trim();
      const name = document.getElementById("memberName").value.trim();
      const email = document.getElementById("memberEmail").value.trim();
      const phone = document.getElementById("memberPhone").value.trim();

      if (!id || !name || !email || !phone) {
        alert("Please fill in all fields.");
        return;
      }

      const newMember = {
        id: id,
        name: name,
        email: email,
        phone: phone
      };

      members.push(newMember);
      saveMembers();
      renderMembers();
      memberForm.reset();

      alert("Member added successfully.");
    });
  }

  window.deleteMember = function (index) {
    members.splice(index, 1);
    saveMembers();
    renderMembers();
  };

  window.toggleMenu = function () {
    const navLinks = document.getElementById("navLinks");
    if (navLinks) {
      navLinks.classList.toggle("show");
    }
  };

  renderMembers();
});