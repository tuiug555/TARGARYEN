const memberList = document.getElementById("memberList");
const allMembers = Array.from(memberList.children).map(member => member.cloneNode(true));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let currentPage = 1;
const membersPerPage = 9; // ← เปลี่ยนเป็น 10 คนต่อหน้า
const totalPages = Math.ceil(allMembers.length / membersPerPage);

function showPage(page) {
  memberList.innerHTML = "";

  const start = (page - 1) * membersPerPage;
  const end = start + membersPerPage;
  const pageMembers = allMembers.slice(start, end);

  pageMembers.forEach(member => memberList.appendChild(member.cloneNode(true)));

  pageInfo.textContent = `${currentPage} / ${totalPages}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    showPage(currentPage);
  }
});

showPage(currentPage);
