(function () {
  "use strict";

  const languageKey = "autoparts-language";
  let language = localStorage.getItem(languageKey) === "en" ? "en" : "ar";
  const isSignup = document.body.dataset.page === "signup";
  const feedback = document.querySelector("#auth-feedback");

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll(".auth-language-label").forEach((element) => {
      element.textContent = language === "ar" ? "EN" : "ع";
    });
    document.querySelectorAll(".language-toggle").forEach((button) => {
      button.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    document.title = language === "ar"
      ? (isSignup ? "إنشاء حساب | اسم المتجر" : "تسجيل الدخول | اسم المتجر")
      : (isSignup ? "Create account | AutoParts Pro" : "Sign in | AutoParts Pro");
  }

  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      language = language === "ar" ? "en" : "ar";
      localStorage.setItem(languageKey, language);
      applyLanguage();
    });
  });

  document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.target);
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.setAttribute("aria-label", showing
        ? (language === "ar" ? "إخفاء كلمة المرور" : "Hide password")
        : (language === "ar" ? "إظهار كلمة المرور" : "Show password"));
    });
  });

  document.querySelector("#auth-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmation = formData.get("confirm-password");
    if (password.length < 8) {
      feedback.textContent = language === "ar" ? "كلمة المرور يجب ألا تقل عن ٨ أحرف." : "Password must be at least 8 characters.";
      feedback.className = "auth-feedback error";
      return;
    }
    if (isSignup && password !== confirmation) {
      feedback.textContent = language === "ar" ? "كلمتا المرور غير متطابقتين." : "Your passwords do not match.";
      feedback.className = "auth-feedback error";
      return;
    }
    const savedProfile = JSON.parse(localStorage.getItem("autoparts-profile") || "{}") || {};
    const name = isSignup ? String(formData.get("name")).trim() : (typeof savedProfile.name === "string" ? savedProfile.name : "");
    localStorage.setItem("autoparts-profile", JSON.stringify({
      name,
      identifier: String(formData.get("identifier")).trim()
    }));
    feedback.textContent = language === "ar"
      ? "تم التحقق من البيانات في هذه التجربة."
      : "Your details passed the demo validation.";
    feedback.className = "auth-feedback success";
  });

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
  applyLanguage();
})();
