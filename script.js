// 1. SELECTING ELEMENTS
const checkbox = document.getElementById('complete-toggle');
const statusText = document.getElementById('status-text');
const todoTitle = document.querySelector('[data-testid="test-todo-title"]');
const timeRemainingElement = document.getElementById('time-remaining');

// 2. THE "COMPLETION" LOGIC
// This satisfies the requirement to toggle status and visual state
checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        statusText.textContent = "Done";
        todoTitle.classList.add('completed'); // Adds the line-through from CSS
    } else {
        statusText.textContent = "Pending";
        todoTitle.classList.remove('completed');
    }
});

// 3. THE "TIME REMAINING" LOGIC
// This calculates the difference between now and the deadline
function updateTimeRemaining() {
    const deadline = new Date('2026-04-30T23:59:59'); // Set your deadline here
    const now = new Date();
    const diff = deadline - now;

    if (diff <= 0) {
        timeRemainingElement.textContent = "Overdue";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    timeRemainingElement.textContent = `Due in ${days}d ${hours}h`;
}

// Run the timer immediately
updateTimeRemaining();
// Optional: Update it every hour to keep it fresh
setInterval(updateTimeRemaining, 3600000);