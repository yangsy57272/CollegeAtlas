const planner = document.querySelector(".planner");
const minutes = planner.querySelector("#minutes");
const tasks = [...planner.querySelectorAll("[data-cost]")];
const zh = document.documentElement.lang.startsWith("zh");
const unit = zh ? " 分钟" : " min";
const timeline = planner.querySelector(".timeline");

function updatePlan() {
  let available = Number(minutes.value);
  planner.querySelector("output").textContent = available + unit;
  timeline.replaceChildren();
  for (const task of tasks) {
    const cost = Number(task.dataset.cost);
    const scheduled = !task.checked && available >= cost;
    task.closest("li").classList.toggle("later", !task.checked && !scheduled);
    if (scheduled) {
      available -= cost;
      const segment = document.createElement("span");
      segment.style.width = 100 * cost / Number(minutes.value) + "%";
      timeline.append(segment);
    }
  }
  const count = planner.querySelectorAll(".later").length;
  planner.querySelector("[role=status]").textContent = zh
    ? "剩余 " + available + unit + " · " + count + " 项待安排"
    : available + unit + " free · " + count + (count === 1 ? " task" : " tasks") + " for later";
}

planner.oninput = updatePlan;
planner.querySelector("button").onclick = () => {
  minutes.value = "60";
  tasks.forEach(task => { task.checked = false; });
  updatePlan();
};
updatePlan();
