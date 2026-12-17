// Лабораторная работа №5. Вариант 6.
// Каждый блок ниже отвечает за отдельный компонент страницы.

document.addEventListener("DOMContentLoaded", () => {
  // 1. Счётчик кликов
  let counter = 0;
  const counterValue = document.getElementById("counterValue");

  function renderCounter() {
    counterValue.textContent = counter;
  }

  document.getElementById("incrementButton").addEventListener("click", () => {
    counter += 1;
    renderCounter();
  });

  document.getElementById("decrementButton").addEventListener("click", () => {
    counter -= 1;
    renderCounter();
  });

  document.getElementById("resetCounterButton").addEventListener("click", () => {
    counter = 0;
    renderCounter();
  });

  // 4. Калькулятор
  const firstNumber = document.getElementById("firstNumber");
  const secondNumber = document.getElementById("secondNumber");
  const operation = document.getElementById("operation");
  const calculatorResult = document.getElementById("calculatorResult");

  document.getElementById("calculateButton").addEventListener("click", () => {
    const a = Number(firstNumber.value);
    const b = Number(secondNumber.value);

    if (firstNumber.value.trim() === "" || secondNumber.value.trim() === "") {
      calculatorResult.textContent = t("enterBoth");
      return;
    }

    let result;
    switch (operation.value) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          calculatorResult.textContent = t("divisionByZero");
          return;
        }
        result = a / b;
        break;
      default:
        calculatorResult.textContent = t("unknownOperation");
        return;
    }

    calculatorResult.textContent = Number.isFinite(result)
      ? String(Number(result.toFixed(8)))
      : t("invalidResult");
  });

  // 6. Модальное окно
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalButton = document.getElementById("closeModalButton");

  function openModal() {
    modalBackdrop.hidden = false;
    document.getElementById("closeModalButton").focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.getElementById("openModalButton").focus();
  }

  document.getElementById("openModalButton").addEventListener("click", openModal);
  closeModalButton.addEventListener("click", closeModal);
  document.getElementById("modalOkButton").addEventListener("click", closeModal);

  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  // 8. Вкладки
  const tabContent = {
    about: {
      title: { ru: "О проекте", en: "About the project" },
      text: {
        ru: "Это учебная страница, демонстрирующая работу независимых интерактивных компонентов.",
        en: "This educational page demonstrates independent interactive components."
      }
    },
    html: {
      title: { ru: "HTML", en: "HTML" },
      text: {
        ru: "HTML задаёт структуру страницы: заголовки, карточки, поля ввода и кнопки.",
        en: "HTML defines the page structure: headings, cards, input fields and buttons."
      }
    },
    js: {
      title: { ru: "JavaScript", en: "JavaScript" },
      text: {
        ru: "JavaScript добавляет поведение: обрабатывает события и изменяет содержимое DOM.",
        en: "JavaScript adds behavior: it handles events and updates the DOM."
      }
    }
  };

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedTab = button.dataset.tab;
      document.querySelectorAll(".tab-button").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });

      const language = document.documentElement.lang === "en" ? "en" : "ru";
      document.getElementById("tabPanelTitle").textContent = tabContent[selectedTab].title[language];
      document.getElementById("tabPanelText").textContent = tabContent[selectedTab].text[language];
      document.getElementById("tabPanel").setAttribute("aria-labelledby", button.id);
    });
  });

  // 11. Переключатель языка интерфейса
  const translations = {
    ru: {
      eyebrow: "Лабораторная работа №5",
      title: "JavaScript: интерактивные компоненты",
      subtitle: "Вариант 6 · Семь компонентов на одной странице",
      introTitle: "Демонстрационная панель",
      introText: "Каждая карточка — отдельный независимый компонент, работающий на чистом JavaScript.",
      counterTitle: "Счётчик кликов", counterDesc: "Изменяйте значение с помощью кнопок.",
      increment: "Увеличить", decrement: "Уменьшить", reset: "Сбросить",
      calculatorTitle: "Калькулятор", calculatorDesc: "Базовые арифметические операции.",
      firstNumber: "Первое число", secondNumber: "Второе число", operation: "Операция",
      calculate: "Вычислить", result: "Результат:",
      modalTitle: "Модальное окно", modalDesc: "Окно поверх основного содержимого страницы.",
      modalPreview: "Нажмите кнопку, чтобы открыть окно.", openModal: "Открыть модальное окно",
      tabsTitle: "Вкладки", tabsDesc: "Переключение между информационными блоками.",
      tabAbout: "О проекте", aboutHeading: "О проекте",
      aboutText: "Это учебная страница, демонстрирующая работу независимых интерактивных компонентов.",
      languageTitle: "Переключатель языка", languageDesc: "Изменение языка интерфейса страницы.",
      languageHint: "Язык можно изменить кнопкой в шапке страницы.",
      switchLanguage: "Переключить на English",
      toastTitle: "Toast-уведомление", toastDesc: "Краткое сообщение, которое исчезает автоматически.",
      toastPreview: "Уведомление появится в углу экрана.", showToast: "Показать уведомление",
      ratingTitle: "Оценка звёздочками", ratingDesc: "Выберите оценку от одного до пяти.",
      ratingNotSelected: "Оценка пока не выбрана", footer: "Лабораторная работа №5 · Основы JavaScript и проектирования компонентов",
      modalHeading: "Модальное окно открыто",
      modalBody: "Это пример отдельного слоя интерфейса. Закройте его кнопкой, клавишей Escape или нажатием на затемнённый фон.",
      understood: "Понятно", enterBoth: "Введите оба числа", divisionByZero: "На ноль делить нельзя",
      unknownOperation: "Неизвестная операция", invalidResult: "Не удалось получить результат",
      toastMessage: "Действие успешно выполнено!", selectedRating: "Ваша оценка: ",
      languageName: "Русский"
    },
    en: {
      eyebrow: "Laboratory work No. 5",
      title: "JavaScript: interactive components",
      subtitle: "Variant 6 · Seven components on one page",
      introTitle: "Interactive dashboard",
      introText: "Each card is an independent component powered by vanilla JavaScript.",
      counterTitle: "Click counter", counterDesc: "Change the value using the buttons.",
      increment: "Increase", decrement: "Decrease", reset: "Reset",
      calculatorTitle: "Calculator", calculatorDesc: "Basic arithmetic operations.",
      firstNumber: "First number", secondNumber: "Second number", operation: "Operation",
      calculate: "Calculate", result: "Result:",
      modalTitle: "Modal window", modalDesc: "A window displayed above the main page content.",
      modalPreview: "Press the button to open the window.", openModal: "Open modal window",
      tabsTitle: "Tabs", tabsDesc: "Switch between information panels.",
      tabAbout: "About", aboutHeading: "About the project",
      aboutText: "This educational page demonstrates independent interactive components.",
      languageTitle: "Language switcher", languageDesc: "Change the interface language.",
      languageHint: "Change the language using the button in the page header.",
      switchLanguage: "Switch to Русский",
      toastTitle: "Toast notification", toastDesc: "A short message that disappears automatically.",
      toastPreview: "The notification will appear in the corner of the screen.", showToast: "Show notification",
      ratingTitle: "Star rating", ratingDesc: "Choose a rating from one to five.",
      ratingNotSelected: "No rating selected yet", footer: "Laboratory work No. 5 · JavaScript basics and component design",
      modalHeading: "The modal window is open",
      modalBody: "This is a separate interface layer. Close it with the button, the Escape key, or by clicking the dark background.",
      understood: "Got it", enterBoth: "Enter both numbers", divisionByZero: "Cannot divide by zero",
      unknownOperation: "Unknown operation", invalidResult: "Could not calculate the result",
      toastMessage: "Action completed successfully!", selectedRating: "Your rating: ",
      languageName: "English"
    }
  };

  let currentLanguage = "ru";

  function t(key) {
    return translations[currentLanguage][key] || key;
  }

  function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    document.getElementById("currentLanguage").textContent = t("languageName");
    document.getElementById("languageToggle").textContent = language === "ru" ? "EN" : "RU";

    // Сохраняем выбранную вкладку и обновляем её содержимое после смены языка.
    const activeTab = document.querySelector(".tab-button.active");
    if (activeTab) {
      const key = activeTab.dataset.tab;
      document.getElementById("tabPanelTitle").textContent = tabContent[key].title[language];
      document.getElementById("tabPanelText").textContent = tabContent[key].text[language];
    }
    const rating = Number(document.querySelector(".star-button.selected")?.dataset.rating || 0);
    document.getElementById("ratingResult").textContent = rating
      ? t("selectedRating") + rating + "/5"
      : t("ratingNotSelected");
  }

  function toggleLanguage() {
    setLanguage(currentLanguage === "ru" ? "en" : "ru");
  }

  document.getElementById("languageToggle").addEventListener("click", toggleLanguage);
  document.getElementById("languageToggleSecondary").addEventListener("click", toggleLanguage);

  // 12. Toast-уведомление
  let toastTimer;
  const toast = document.getElementById("toast");

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
  }

  document.getElementById("showToastButton").addEventListener("click", () => {
    showToast(t("toastMessage"));
  });

  // 17. Оценка звёздочками
  const starButtons = document.querySelectorAll(".star-button");
  const ratingResult = document.getElementById("ratingResult");

  starButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const rating = Number(button.dataset.rating);

      starButtons.forEach((star) => {
        const isSelected = Number(star.dataset.rating) <= rating;
        star.classList.toggle("selected", isSelected);
        star.setAttribute("aria-pressed", String(isSelected && Number(star.dataset.rating) === rating));
      });

      ratingResult.textContent = t("selectedRating") + rating + "/5";
    });
  });

  // Устанавливаем начальные подписи и состояние страницы.
  setLanguage("ru");
});
