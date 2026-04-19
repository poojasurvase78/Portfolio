const navlinks = document.querySelectorAll(".navlink");
const tabs = document.querySelectorAll(".content");

navlinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        // Remove active from all links
        navlinks.forEach(l => l.classList.remove("active"));

        // Add active to clicked
        link.classList.add("active");

        // Get section ID from href
        const tabName = link.getAttribute("href").substring(1);

        // Show correct section
        tabs.forEach((tab) => {
            if (tab.id === tabName) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }
        });

        // SERVICES DATA LOAD
        if (tabName === "services") {
            const ServiceList = [
                {
                    id: 1,
                    icon: "ph-code",
                    text: "Front-End Development",
                    para: "I build responsive and user-friendly web interfaces using HTML, CSS, and JavaScript."
                },
                {
                    id: 2,
                    icon: "ph-devices",
                    text: "Responsive Design",
                    para: "Websites that work on mobile, tablet, and desktop."
                },
                {
                    id: 3,
                    icon: "ph-cpu",
                    text: "Python Programming",
                    para: "OOP, exception handling, and real practice."
                },
                {
                    id: 4,
                    icon: "ph-stack",
                    text: "Data Science Learner",
                    para: "Learning backend + data science concepts."
                },
                {
                    id: 5,
                    icon: "ph-database",
                    text: "Database",
                    para: "SQL queries, tables, relationships."
                },
                {
                    id: 6,
                    icon: "ph-projector-screen",
                    text: "Projects",
                    para: "Real-world academic & personal projects."
                }
            ];

            const servicesContainer = document.querySelector(".service-list");

            const innerContent = ServiceList.map(l => `
                <div class="box">
                    <div class="head-icons">
                        <i class="ph ${l.icon}"></i>
                        <span>
                            <i class="ph ph-arrow-down-right"></i>
                        </span>
                    </div>
                    <h3>${l.text}</h3>
                    <span class="spacer"></span>
                    <p>${l.para}</p>
                </div>
            `).join("");

            servicesContainer.innerHTML = innerContent;
        }

        // Close mobile menu
        if (toggle) toggle.checked = false;
    });
});