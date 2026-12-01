const page = document.body.dataset.page;

function startDashboardLogin() {
  const loginForm = document.getElementById("demo-login-form");
  const loginMessage = document.getElementById("login-message");
  const loginScreen = document.getElementById("login-screen");
  const dashboardContent = document.getElementById("dashboard-content");
  const mainNavigation = document.querySelector(".main-nav");
  const demoEmail = "student@example.com";
  const demoPassword = "plate123";

  if (sessionStorage.getItem("mealmitra-dashboard-logged-in") === "true") {
    loginScreen.hidden = true;
    dashboardContent.hidden = false;
    mainNavigation.hidden = false;
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const enteredEmail = document.getElementById("demo-email").value.trim().toLowerCase();
    const enteredPassword = document.getElementById("demo-password").value;

    if (enteredEmail !== demoEmail || enteredPassword !== demoPassword) {
      loginMessage.textContent = "Email or password is incorrect. Please try again.";
      document.getElementById("demo-password").value = "";
      return;
    }

    loginMessage.textContent = "";
    sessionStorage.setItem("mealmitra-dashboard-logged-in", "true");
    document.getElementById("login-screen").hidden = true;
    document.getElementById("dashboard-content").hidden = false;
    document.querySelector(".main-nav").hidden = false;
    loginForm.reset();
    dashboardContent.focus();
  });
}

function startLogout() {
  const logoutButton = document.getElementById("logout-button");
  if (!logoutButton) return;

  const isLoggedIn = sessionStorage.getItem("mealmitra-dashboard-logged-in") === "true";
  if (page !== "dashboard") logoutButton.hidden = !isLoggedIn;

  logoutButton.addEventListener("click", function () {
    sessionStorage.removeItem("mealmitra-dashboard-logged-in");

    if (page !== "dashboard") {
      window.location.href = "index.html";
      return;
    }

    document.getElementById("dashboard-content").hidden = true;
    document.getElementById("login-screen").hidden = false;
    document.querySelector(".main-nav").hidden = true;
    document.getElementById("login-message").textContent = "";
    document.getElementById("demo-login-form").reset();
    document.getElementById("demo-email").focus();
  });
}

function startWaterTracker() {
  const countDisplay = document.getElementById("water-count");
  const volumeDisplay = document.getElementById("water-volume");
  const progressBar = document.getElementById("water-progress");
  const fill = document.getElementById("water-fill");
  const targetGlasses = Number(progressBar.getAttribute("aria-valuemax"));
  const millilitersPerGlass = 250;
  let glasses = 3;

  function updateWaterTracker() {
    const totalMilliliters = glasses * millilitersPerGlass;
    const totalLiters = Number((totalMilliliters / 1000).toFixed(2));
    const progressGlasses = Math.min(glasses, targetGlasses);

    countDisplay.textContent = glasses;
    volumeDisplay.textContent = totalMilliliters + " ml (" + totalLiters + " litres)";
    progressBar.setAttribute("aria-valuenow", progressGlasses);
    progressBar.setAttribute(
      "aria-valuetext",
      glasses + " glasses logged; " + totalMilliliters + " milliliters (" + totalLiters + " liters)"
    );
    fill.style.width = (progressGlasses / targetGlasses * 100) + "%";
  }

  updateWaterTracker();

  document.querySelectorAll(".water-change").forEach(function (button) {
    button.addEventListener("click", function () {
      glasses += Number(button.dataset.change);
      if (glasses < 0) glasses = 0;
      updateWaterTracker();
    });
  });
}

function startMealPlanner() {
  const meals = [
    { type: "Breakfast", name: "Vegetable poha", description: "Flattened rice with peas, carrots, and lemon." },
    { type: "Breakfast", name: "Besan chilla", description: "Savory gram-flour pancakes with chopped vegetables." },
    { type: "Lunch", name: "Rajma and rice", description: "Kidney beans with rice and a side of cucumber." },
    { type: "Lunch", name: "Chickpea salad", description: "Chickpeas, tomato, cucumber, and leafy greens." },
    { type: "Dinner", name: "Dal and spinach", description: "Lentils with spinach, served with rice or roti." },
    { type: "Snack", name: "Fruit and curd", description: "A simple bowl with seasonal fruit and plain curd." }
  ];
  const mealList = document.getElementById("meal-list");
  const mealCount = document.getElementById("meal-count");
  const form = document.getElementById("meal-form");
  const message = document.getElementById("meal-message");
  let activeFilter = "all";

  function showMeals() {
    mealList.textContent = "";
    let visibleCount = 0;

    meals.forEach(function (meal) {
      if (activeFilter === "all" || meal.type === activeFilter) {
        const card = document.createElement("article");
        const tag = document.createElement("span");
        const title = document.createElement("h3");
        const description = document.createElement("p");
        card.className = "meal-item";
        tag.className = "meal-tag";
        tag.textContent = meal.type;
        title.textContent = meal.name;
        description.textContent = meal.description;
        card.append(tag, title, description);
        mealList.appendChild(card);
        visibleCount += 1;
      }
    });

    mealCount.textContent = visibleCount + (visibleCount === 1 ? " idea" : " ideas");
  }

  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach(function (filterButton) {
        filterButton.classList.remove("selected");
        filterButton.setAttribute("aria-pressed", "false");
      });
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
      showMeals();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("meal-name").value.trim();
    const type = document.getElementById("meal-type").value;
    const description = document.getElementById("meal-description").value.trim();

    if (!name || !type || !description) {
      message.textContent = "Please fill in each field.";
      return;
    }

    meals.push({ type: type, name: name, description: description });
    form.reset();
    activeFilter = "all";
    document.querySelectorAll(".filter-button").forEach(function (filterButton) {
      filterButton.classList.remove("selected");
      filterButton.setAttribute("aria-pressed", "false");
    });
    const allButton = document.querySelector('[data-filter="all"]');
    allButton.classList.add("selected");
    allButton.setAttribute("aria-pressed", "true");
    message.textContent = "Added to your meal list.";
    showMeals();
  });

  showMeals();
}

function startRecommendations() {
  const suggestions = {
    vegetables: "Add a handful of spinach or peas to a familiar dish, such as dal or pulao.",
    protein: "Try adding chickpeas, beans, lentils, paneer, tofu, or curd to a meal you enjoy.",
    balance: "Pair a grain such as rice or roti with a lentil or bean dish and a vegetable side."
  };
  const goalForm = document.getElementById("goal-form");
  const suggestionText = document.getElementById("suggestion-text");

  goalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const selectedGoal = document.getElementById("goal-choice").value;
    suggestionText.textContent = suggestions[selectedGoal];
  });

  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatLog = document.getElementById("chat-log");

  function addChatMessage(text, className) {
    const message = document.createElement("p");
    message.className = "chat-message " + className;
    message.textContent = text;
    chatLog.appendChild(message);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function getReply(question) {
    const text = question.toLowerCase();
    const personalHealthWords = ["pain", "sick", "symptom", "allergy", "allergic", "disease", "diabetes", "pregnant", "medicine", "medical", "doctor"];

    for (let index = 0; index < personalHealthWords.length; index += 1) {
      if (text.includes(personalHealthWords[index])) {
        return "I can't assess health concerns or give medical advice. Please speak with a qualified healthcare professional. Don't share private health details here.";
      }
    }

    if (text.includes("protein") || text.includes("beans") || text.includes("lentil")) {
      return "Vegetarian foods such as dal, chickpeas, beans, paneer, tofu, and curd can be used in different meals.";
    }
    if (text.includes("vegetable") || text.includes("veggie") || text.includes("greens")) {
      return "Try adding peas, spinach, carrots, or greens to a dish you already enjoy, like poha, dal, or pulao.";
    }
    if (text.includes("lunch") || text.includes("meal idea") || text.includes("recipe")) {
      return "A simple lunch idea: rajma with rice and cucumber, or chickpea salad with roti.";
    }
    if (text.includes("water") || text.includes("drink")) {
      return "You can use the dashboard water tracker as a reminder. Everyone's needs differ, so follow advice from your healthcare professional.";
    }
    return "I only have a few general food ideas: ask about vegetarian protein, adding vegetables, or a simple meal. For personal health concerns, contact a healthcare professional.";
  }

  function sendQuestion(question) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;
    addChatMessage(trimmedQuestion, "user-message");
    addChatMessage(getReply(trimmedQuestion), "bot-message");
  }

  chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sendQuestion(chatInput.value);
    chatInput.value = "";
    chatInput.focus();
  });

  document.querySelectorAll(".question-button").forEach(function (button) {
    button.addEventListener("click", function () {
      sendQuestion(button.dataset.question);
    });
  });
}

if (page === "dashboard") {
  startDashboardLogin();
  startWaterTracker();
}
if (page === "meals") startMealPlanner();
if (page === "recommendations") startRecommendations();
startLogout();
