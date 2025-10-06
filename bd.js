   function showSection(sectionName) {
            // Hide all sections
            document.getElementById('home-section').classList.add('hidden');
            document.getElementById('teachers-section').classList.add('hidden');
            document.getElementById('subjects-section').classList.add('hidden');
            document.getElementById('representatives-section').classList.add('hidden');
            document.getElementById('students-section').classList.add('hidden');

            // Show selected section
            if (sectionName === 'home') {
                document.getElementById('home-section').classList.remove('hidden');
            } else if (sectionName === 'teachers') {
                document.getElementById('teachers-section').classList.remove('hidden');
            } else if (sectionName === 'subjects') {
                document.getElementById('subjects-section').classList.remove('hidden');
            } else if (sectionName === 'representatives') {
                document.getElementById('representatives-section').classList.remove('hidden');
            } else if (sectionName === 'students') {
                document.getElementById('students-section').classList.remove('hidden');
            }

            // Close mobile menu
            document.getElementById('nav-menu').classList.remove('active');
        }

        function toggleMenu() {
            document.getElementById('nav-menu').classList.toggle('active');
        }

        // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
            });
        });




// ====================
// DROB DOWN START
// ====================

function toggleMenu() {
  document.getElementById("nav-menu").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
  document.getElementById("close-btn").classList.toggle("active");
  document.getElementById("menu-toggle").classList.toggle("hide");
}

function closeMenu() {
  document.getElementById("nav-menu").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
  document.getElementById("close-btn").classList.remove("active");
  document.getElementById("menu-toggle").classList.remove("hide");
}
