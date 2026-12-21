/**
 * Shows a modal with recipe details (image, title, cook time, servings, difficulty, tags, ingredients, instructions)
 */
export function showRecipeDetailsModal(recipe) {
  const detailsHtml = `
    <div class="modal-recipe-info">
      <strong>${recipe.title}</strong><br>
      <img src="${recipe.image}" alt="${recipe.title}" style="width:100%;max-height:180px;object-fit:cover;border-radius:8px;margin:1rem 0;">
      <div><b>Cook Time:</b> ${recipe.cookTime} min</div>
      <div><b>Servings:</b> ${recipe.servings}</div>
      <div><b>Difficulty:</b> ${recipe.difficulty}</div>
      <div><b>Tags:</b> ${(recipe.tags || []).join(", ")}</div>
      <div><b>Ingredients:</b><ul>${(recipe.extendedIngredients || []).map((ing) => `<li>${ing.original}</li>`).join("")}</ul></div>
      <div><b>Instructions:</b><br>${recipe.instructions ? `<p>${recipe.instructions}</p>` : "<em>No instructions provided.</em>"}</div>
    </div>
  `;
  // Pass a custom class for wider modal
  return showModal({
    title: "Recipe Details",
    content: detailsHtml,
    onClose: null,
    modalClass: "recipe-details-modal",
  });
}
/**
 * Shows a modal dialog with the given HTML content and optional title.
 * Returns a function to close the modal.
 */
export function showModal({
  title = "",
  content = "",
  onClose = null,
  modalClass = "",
}) {
  // Remove any existing modal
  const existing = document.getElementById("global-modal");
  if (existing) existing.remove();

  // Modal overlay
  const overlay = document.createElement("div");
  overlay.id = "global-modal";
  overlay.className = "modal-overlay";

  // Modal box
  const modal = document.createElement("div");
  modal.className = "modal-box" + (modalClass ? ` ${modalClass}` : "");

  // Title (optional)
  if (title) {
    const titleEl = document.createElement("h2");
    titleEl.className = "modal-title";
    titleEl.textContent = title;
    modal.appendChild(titleEl);
  }

  // Content
  const contentEl = document.createElement("div");
  contentEl.className = "modal-content";
  if (typeof content === "string") {
    contentEl.innerHTML = content;
  } else {
    contentEl.appendChild(content);
  }
  modal.appendChild(contentEl);

  // Button row
  const btnRow = document.createElement("div");
  btnRow.className = "modal-btn-row";
  const closeBtn = document.createElement("button");
  closeBtn.className = "btn btn-light";
  closeBtn.textContent = "Close";
  closeBtn.onclick = () => {
    overlay.remove();
    if (typeof onClose === "function") onClose();
  };
  btnRow.appendChild(closeBtn);
  modal.appendChild(btnRow);

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  return () => overlay.remove();
}

export async function loadTemplate(path) {
  const res = await fetch(path);
  const template = await res.text();
  return template;
}

// Load an HTML template from a file
export function renderWithTemplate(template, parentElement, data, callback) {
  parentElement.innerHTML = template;
  if (callback) {
    callback(data);
  }
}

// Load Partials
export async function loadHeaderFooter() {
  const headerTemplate = await loadTemplate("../partials/header.html");
  const footerTemplate = await loadTemplate("../partials/footer.html");

  const headerElement = document.querySelector("#site-header");
  const footerElement = document.querySelector("#site-footer");
  renderWithTemplate(headerTemplate, headerElement);
  renderWithTemplate(footerTemplate, footerElement);

  // Highlight active nav link by moving 'nav-active' class
  // Run after header is rendered
  const navLinks = headerElement.querySelectorAll(".desktop-nav a");
  const currentPath = location.pathname.replace(/\/index\.html$/, "/");
  navLinks.forEach((link) => {
    let linkPath = link.getAttribute("href").replace(/\/index\.html$/, "/");
    if (linkPath === currentPath) {
      link.classList.add("nav-active");
      link.classList.remove("nav-inactive");
    } else {
      link.classList.remove("nav-active");
      link.classList.add("nav-inactive");
    }
  });

  // Mobile menu toggle functionality
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenuDropdown = document.getElementById("mobile-menu-dropdown");

  if (mobileMenuButton && mobileMenuDropdown) {
    // Toggle menu on button click
    mobileMenuButton.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenuDropdown.classList.toggle("open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !mobileMenuButton.contains(e.target) &&
        !mobileMenuDropdown.contains(e.target)
      ) {
        mobileMenuDropdown.classList.remove("open");
      }
    });

    // Close menu when clicking a nav link
    const mobileNavLinks =
      mobileMenuDropdown.querySelectorAll(".mobile-nav-btn");
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuDropdown.classList.remove("open");
      });
    });
  }
}

// Week helpers (M-003)
export function getWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

// LocalStorage utilities
export const storage = {
  getFavorites: () => {
    try {
      const saved = localStorage.getItem("mealPlannerFavorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },

  setFavorites: (favorites) => {
    try {
      localStorage.setItem("mealPlannerFavorites", JSON.stringify(favorites));
    } catch (_error) {
      // ignore storage write errors in browsers where storage may be disabled
    }
  },

  // --- Meal plans by week (M-003) ---
  getCurrentWeekKey: () => {
    try {
      return localStorage.getItem("mealPlannerCurrentWeek") || getWeekKey();
    } catch {
      return getWeekKey();
    }
  },

  setCurrentWeekKey: (weekKey) => {
    try {
      localStorage.setItem("mealPlannerCurrentWeek", weekKey);
    } catch (_error) {
      // ignore storage write errors
    }
  },

  getWeekPlans: () => {
    try {
      const saved = localStorage.getItem("mealPlannerWeekPlans");
      if (saved) return JSON.parse(saved);

      // Migration: move old single plan to the current week (one time)
      const old = localStorage.getItem("mealPlannerMealPlan");
      if (old) {
        const oldPlan = JSON.parse(old);
        const weekKey = localStorage.getItem("mealPlannerCurrentWeek") || getWeekKey();
        const migrated = { [weekKey]: oldPlan || {} };
        localStorage.setItem("mealPlannerWeekPlans", JSON.stringify(migrated));
        localStorage.setItem("mealPlannerCurrentWeek", weekKey);
        return migrated;
      }

      return {};
    } catch {
      return {};
    }
  },

  setWeekPlans: (weekPlans) => {
    try {
      localStorage.setItem("mealPlannerWeekPlans", JSON.stringify(weekPlans));
    } catch (_error) {
      // ignore storage write errors
    }
  },

  getMealPlanForWeek: (weekKey) => {
    const plans = storage.getWeekPlans();
    return plans[weekKey] || {};
  },

  setMealPlanForWeek: (weekKey, mealPlan) => {
    const plans = storage.getWeekPlans();
    plans[weekKey] = mealPlan;
    storage.setWeekPlans(plans);
  },

  // Compatible API (used by existing code): reads/writes the selected week
  getMealPlan: () => {
    const weekKey = storage.getCurrentWeekKey();
    return storage.getMealPlanForWeek(weekKey);
  },

  setMealPlan: (mealPlan) => {
    const weekKey = storage.getCurrentWeekKey();
    storage.setMealPlanForWeek(weekKey, mealPlan);
  },
};

// Simple toast notification system
export function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toast-container");

  const toastEl = document.createElement("div");
  toastEl.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : "toast-info"}`;

  toastEl.textContent = message;
  toastContainer.appendChild(toastEl);

  // Animate in
  setTimeout(() => {
    toastEl.classList.add("toast-enter");
  }, 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toastEl.classList.remove("toast-enter");
    toastEl.classList.add("toast-exit");
    setTimeout(() => {
      if (toastEl.parentNode) {
        toastEl.parentNode.removeChild(toastEl);
      }
    }, 300);
  }, 3000);
}

export const toast = {
  success: (message) => showToast(message, "success"),
  error: (message) => showToast(message, "error"),
  info: (message) => showToast(message, "info"),
};
