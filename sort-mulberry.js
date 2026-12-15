// Этот код реализует навигацию между страницами (например, в фотоальбоме или статье) с кнопками "Назад" и "Вперед". Он определяет текущую страницу по URL и динамически настраивает кнопки перехода.
// 1. массив данных - будем использовать объекты, которые содержат и путь (path), и понятное название (title).

// Массив pages содержит маршруты страниц:
//     path — URL-путь к странице
//     title — название страницы (отображается на кнопках)

const pages = [
{ path: "/sorta_mulberry/1dikar", title: "Сеянец" },
{ path: "/sorta_mulberry/2boy", title: "Мальчик" },
{ path: "/sorta_mulberry/3thaidwarf", title: "Thai Dwarf" },
{ path: "/sorta_mulberry/4apogei", title: "Апогей" },
{ path: "/sorta_mulberry/5blacksh", title: "Черноплодная Ш" },
{ path: "/sorta_mulberry/6pink1", title: "Розовоплодная Ш" },
{ path: "/sorta_mulberry/7white1", title: "Белоплодная Ш" },
{ path: "/sorta_mulberry/8saharanpur", title: "Saharanpur" },
{ path: "/sorta_mulberry/9smolenskpink", title: "Смоленская розовая" },
{ path: "/sorta_mulberry/10silkhope", title: "Silk Hope" },
{ path: "/sorta_mulberry/11gerardidwarf", title: "Gerardi Dwarf" },
{ path: "/sorta_mulberry/12austurkey", title: "Austurkey" },
{ path: "/sorta_mulberry/13himalai1", title: "Гималайская 1" },
{ path: "/sorta_mulberry/14snowflakelobed", title: "Snowflake Lobed" },
{ path: "/sorta_mulberry/15nigra", title: "Нигра" },
{ path: "/sorta_mulberry/16macrophyllas", title: "Макрофилла сеянец" },
{ path: "/sorta_mulberry/17whitekr", title: "Белая Крымская" },
{ path: "/sorta_mulberry/18marvarid", title: "Marvarid tut" },
{ path: "/sorta_mulberry/19issaidwarf", title: "Issai Dwarf" },
{ path: "/sorta_mulberry/20himalai2", title: "Гималайская 2" },
{ path: "/sorta_mulberry/21shelli", title: "Шелли" },
{ path: "/sorta_mulberry/22pendula", title: "Pendula" },
{ path: "/sorta_mulberry/23pakistani", title: "Пакистанка красноплодная" },
{ path: "/sorta_mulberry/24chickenclaw", title: "Chicken Claw" },
{ path: "/sorta_mulberry/25pink2", title: "Розовоплодная 2" },
{ path: "/sorta_mulberry/26barmak", title: "Barmak tut" },
{ path: "/sorta_mulberry/27blackkr", title: "Черноплодная из Крыма" }
];

//  будем использовать метод findIndex, чтобы найти объект текущей страницы, 
// а затем обращаться к свойству .title соседних элементов.

//Функция updateNavigation()
// 1. Получение кнопок
function updateNavigation() {
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  
  if (!prevBtn || !nextBtn) return;
//   Находит кнопки навигации по ID. Если хотя бы одной нет — выходит из функции.

// 2. Определение текущего пути
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
  //    window.location.pathname — текущий URL (например, /sorta_mulberry/1dikar)
//     .replace(/\/$/, "") — удаляет завершающий слеш, если есть (/about/ → /about)
//     || "/" — если путь пустой, устанавливает корневой путь /

// 3. Поиск индекса текущей страницы  
  // Ищем индекс объекта, у которого path совпадает с текущим адресом
  const currentIndex = pages.findIndex(page => page.path === currentPath);
//   Находит позицию текущей страницы в массиве pages:
//     Возвращает индекс (0, 1, 2...)
//     Возвращает -1, если страница не найдена

// Настройка (Логика) кнопки "Назад" (←)
  if (currentIndex <= 0) {
    prevBtn.disabled = true;
    prevBtn.innerText = "← "; 
  } else {
    prevBtn.disabled = false;
    const prevPage = pages[currentIndex - 1];
    prevBtn.innerText = `← '${prevPage.title}'`;
    prevBtn.onclick = () => window.location.href = prevPage.path;
  }
  //Если на первой странице или страница не найдена:
//     Кнопка отключается (disabled = true)
//     Текст кнопки: просто "←"
// Если есть предыдущая страница:
//     Кнопка активна
//     Текст: ← 'Название страницы' (например, ← 'Сеянец')
//     При клике переходит на предыдущую страницу

// Настройка (Логика) кнопки "Вперед" (→)
  if (currentIndex === -1 || currentIndex >= pages.length - 1) {
    nextBtn.disabled = true;
    nextBtn.innerText = " →";
  } else {
    nextBtn.disabled = false;
    const nextPage = pages[currentIndex + 1];
    nextBtn.innerText = `'${nextPage.title}' →`;
    nextBtn.onclick = () => window.location.href = nextPage.path;
  }
  //Если на последней странице или страница не найдена:

//     Кнопка отключается
//     Текст: просто "→"
// Если есть следующая страница:
//     Кнопка активна
//     Текст: 'Название страницы' →
//     При клике переходит на следующую страницу
}

//События для инициализации (Слушатели событий)
document.addEventListener('DOMContentLoaded', updateNavigation);
document.addEventListener('astro:page-load', updateNavigation);
//    DOMContentLoaded — стандартное событие браузера, срабатывает после загрузки HTML
//     astro:page-load — специфичное для Astro событие, срабатывает при навигации между страницами (важно для SPA-подобной навигации)
// Два события нужны, чтобы навигация обновлялась:
//     При первой загрузке страницы
//     При переходе между страницами в Astro (без полной перезагрузки)

// Особенности кода
//     Защита от ошибок — проверка существования кнопок
//     Адаптивность — работает с любым количеством страниц в массиве
//     Поддержка Astro — обрабатывает SPA-навигацию
//     Визуальное отключение — на крайних страницах кнопки неактивны
//     Динамические тексты — на кнопках показываются названия следующих/предыдущих страниц

// Что изменилось (по сравнению с предыдущей версией этих же кнопок) и почему это удобно:
// 1.	pages.findIndex(): Обычный indexOf не умеет искать внутри объектов, поэтому мы перешли на findIndex. Он перебирает массив, пока не найдет совпадение по path.
// 2.	Шаблонные строки (Backticks): Мы используем `${...}`, чтобы красиво вставить название страницы прямо в текст кнопки.
// 3.	Гибкость: Теперь, если вы решите переименовать страницу «О нас» в «О компании», вам достаточно изменить это в одном месте (в массиве), и кнопка на всех страницах обновится автоматически.
// Маленький совет по стилю:
// Если названия страниц очень длинные, кнопки могут начать «прыгать» по ширине или не влезать в мобильный экран. В CSS можно добавить max-width и text-overflow: ellipsis, чтобы текст аккуратно обрезался, если он слишком длинный.
