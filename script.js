
const login = document.getElementById("loginForm");

if (login) {
  login.addEventListener("submit", function (e) {
    e.preventDefault();

    if (document.getElementById("password").value.length >= 6) {
      location.href = "dashboard.html?email=" +
        encodeURIComponent(document.getElementById("email").value);
    }
  });
}


const assignmentForm = document.getElementById("assignmentForm");

if (assignmentForm) {
  assignmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.getElementById("assignmentInput");
    const item = document.createElement("li");

    item.textContent = input.value.trim();

    if (!item.textContent) {
      return;
    }

    const del = document.createElement("button");

    del.textContent = "Delete";
    del.className = "delete";

    del.onclick = function () {
      item.remove();
    };

    item.appendChild(del);

    document.getElementById("assignmentList").appendChild(item);

    input.value = "";
  });
}


const goalForm = document.getElementById("goalForm");

if (goalForm) {
  const list = document.getElementById("goalList");

  function progress() {
    const checks = list.querySelectorAll(".goal-check");

    const done = list.querySelectorAll(".goal-check:checked").length;

    const percent = checks.length
      ? Math.round(done / checks.length * 100)
      : 0;

    document.getElementById("goalProgressText").textContent =
      percent + "%";
  }

  list.addEventListener("change", progress);

  list.addEventListener("click", function (e) {
    if (e.target.className === "delete") {
      e.target.parentElement.remove();
      progress();
    }
  });

  goalForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.getElementById("goalInput");

    if (!input.value.trim()) {
      return;
    }

    const item = document.createElement("li");

    item.innerHTML =
      '<label><input type="checkbox" class="goal-check"> </label> ' +
      '<button class="delete" type="button">×</button>';

    item.querySelector("label").appendChild(
      document.createTextNode(input.value.trim())
    );

    list.appendChild(item);

    input.value = "";

    progress();
  });

  progress();
}


const profileEmail = document.getElementById("profileEmail");

if (profileEmail) {
  profileEmail.value =
    new URLSearchParams(location.search).get("email") || "NA";
}


const userEmail = new URLSearchParams(location.search).get("email");

if (userEmail) {
  document.querySelectorAll("nav a").forEach(function (link) {
    link.href += "?email=" + encodeURIComponent(userEmail);
  });
}
