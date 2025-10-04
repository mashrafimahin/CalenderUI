const title = document.querySelector('.info h2'),
      buttons = document.querySelectorAll('.buttons button'),
      days = document.querySelector('.days ul');

// Current date variables
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Month names
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Render the calendar
const renderCalendar = () => {
  // Set title (month and year)
  title.textContent = `${months[currentMonth]} ${currentYear}`;

  // Get first and last day info
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);

  const prevLastDay = new Date(currentYear, currentMonth, 0).getDate();
  const firstDayIndex = firstDayOfMonth.getDay();
  const lastDayIndex = lastDayOfMonth.getDay();

  // Clear old days
  let list = '';

  // Previous month's remaining days
  for (let i = firstDayIndex; i > 0; i--) {
    list += `<li class="inactive">${prevLastDay - i + 1}</li>`;
  }

  // Current month's days
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    const isToday =
      i === currentDate.getDate() &&
      currentMonth === new Date().getMonth() &&
      currentYear === new Date().getFullYear()
        ? 'current'
        : '';
    list += `<li class="${isToday}">${i}</li>`;
  }

  // Next month's starting days
  for (let i = 1; i <= 6 - lastDayIndex; i++) {
    list += `<li class="inactive">${i}</li>`;
  }

  // Render days to DOM
  days.innerHTML = list;
};

// Initial render
renderCalendar();

// Buttons (Prev & Next)
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.id === 'prev') {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
    } else if (button.id === 'next') {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
    }
    renderCalendar();
  });
});
