const tasks = [
  {
    title: "Tugas 1",
    category: "tugas_1",
    link: "https://drive.google.com/file/d/18ig2Q5qg9_VenUchMGC_4Oz5LqDItF3r/view?usp=sharing",
  },
  {
    title: "Tugas 2",
    category: "tugas_2",
    link: "https://drive.google.com/file/d/17PdPF53eNPp9PCL5jhOjwgQusqObFZp7/view",
  },
  {
    title: "Tugas 3",
    category: "tugas_3",
    link: "https://drive.google.com/file/d/1unJMp8Z71CgNCrTcvKs9IG87FHfbIs-S/view",
  },
  {
    title: "Tugas 4",
    category: "tugas_4",
    link: "https://drive.google.com/file/d/1jSDVSmmbUnffcyRCD3bibGzl0yVbiXzZ/view?usp=sharing",
  },
  {
    title: "Tugas 5",
    category: "tugas_5",
    link: "https://drive.google.com/file/d/1dieDjiIkgLjScXH_LT93iWCY-FYGikS9/view?usp=sharing",
  },
  {
    title: "Tugas 6",
    category: "tugas_6",
    link: "https://drive.google.com/file/d/1dRD301HkGQl1RQ9FLZss6MyOUgfK4RPL/view?usp=drive_link",
  },
];

const taskGrid = document.getElementById("task-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderTasks(filter) {
  taskGrid.innerHTML = "";
  const filteredTasks = tasks.filter((task) => task.category === filter);

  filteredTasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card";

    let embedLink = task.link;
    try {
      const urlObj = new URL(task.link);
      let cleanPath = urlObj.origin + urlObj.pathname;

      if (cleanPath.endsWith("/view")) {
        embedLink = cleanPath.replace("/view", "/preview");
      } else {
        embedLink = cleanPath + "/preview";
      }
    } catch (e) {
      embedLink = task.link.replace("/view", "/preview");
    }

    card.innerHTML = `
    <div class="task-info">
        <h3 class="task-title">${task.title}</h3>
        <p class="task-desc">Berikut adalah pratinjau dokumen tugas yang telah diselesaikan. Kamu dapat melihat langsung isi file atau membukanya secara penuh melalui tombol di bawah.</p>
        <a href="${task.link}" class="task-link" target="_blank">Buka di Tab Baru</a>
    </div>
    <div class="task-preview">
        <div class="preview-loader">Memuat Pratinjau Dokumen...</div>
        <iframe 
            src="${embedLink}" 
            allow="autoplay; encrypted-media" 
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            loading="lazy"
            allowfullscreen>
        </iframe>
    </div>
`;

    taskGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");

    const filterValue = e.target.getAttribute("data-filter");
    renderTasks(filterValue);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  renderTasks("tugas_1");
});
