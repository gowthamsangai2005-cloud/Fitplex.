document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('main section');
    const workoutForm = document.getElementById('workout-form');
    const workoutList = document.getElementById('workout-list');

    // --- Navigation Logic ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default anchor link behavior

            // Remove active class from all links and hide all sections
            navLinks.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active-section'));
            sections.forEach(sec => sec.classList.add('hidden-section'));

            // Add active class to clicked link
            e.target.classList.add('active');

            // Show the corresponding section
            const targetId = e.target.getAttribute('href').substring(1); // Get id from href
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden-section');
                targetSection.classList.add('active-section');
            }
        });
    });

    // Initialize active state for Dashboard
    document.querySelector('nav ul li a[href="#dashboard"]').classList.add('active');

    // --- Workout Form Submission Logic ---
    workoutForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default form submission

        const workoutType = document.getElementById('workout-type').value;
        const workoutDuration = document.getElementById('workout-duration').value;
        const workoutCalories = document.getElementById('workout-calories').value;
        const workoutNotes = document.getElementById('workout-notes').value;

        // Create a new list item for the workout
        const listItem = document.createElement('li');
        const now = new Date();
        const dateString = now.toLocaleDateString();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        listItem.innerHTML = `
            <div class="workout-details">
                <strong>${workoutType}</strong>
                <p>Duration: ${workoutDuration} mins</p>
                ${workoutCalories ? `<p>Calories Burned: ${workoutCalories} kcal</p>` : ''}
                ${workoutNotes ? `<p>Notes: ${workoutNotes}</p>` : ''}
            </div>
            <span class="workout-date">${dateString} ${timeString}</span>
        `;

        workoutList.prepend(listItem); // Add new workout to the top of the list

        // Clear the form
        workoutForm.reset();
    });

    // --- Initial Load: Show Dashboard ---
    // (This is already handled by the active-section and hidden-section classes,
    // but good to have explicit JS control if needed for dynamic initial loads)
    const initialSection = document.querySelector('.active-section');
    if (initialSection) {
        initialSection.classList.remove('hidden-section');
        initialSection.classList.add('active-section');
    }
});