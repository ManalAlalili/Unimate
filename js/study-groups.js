
const groups = [
    {
        id: 1,
        name: "Web Development",
        category: "Programming",
        icon: "💻",
        description: "Learn how to build modern websites.",
        leader: "Ahmed",
        members: 12,
        objectives: "Practice web development and build projects.",
        topics: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 2,
        name: "Database Systems",
        category: "Database",
        icon: "🗄️",
        description: "Explore database concepts and SQL.",
        leader: "Fatima",
        members: 10,
        objectives: "Understand databases and improve SQL skills.",
        topics: ["SQL", "MySQL", "Database Design"]
    },
    {
        id: 3,
        name: "Computer Networking",
        category: "Networking",
        icon: "🌐",
        description: "Practice networking concepts and technologies.",
        leader: "Khalid",
        members: 8,
        objectives: "Understand networks and networking protocols.",
        topics: ["TCP/IP", "Routing", "Network Security"]
    },
    {
        id: 4,
        name: "Multimedia Design",
        category: "Multimedia",
        icon: "🎨",
        description: "Share creative ideas and improve multimedia projects.",
        leader: "Rawda",
        members: 9,
        objectives: "Practice multimedia design, animation and creative projects.",
        topics: ["Animation", "3D Design", "Multimedia"]
    },
    {
        id: 5,
        name: "UI/UX Design",
        category: "Design",
        icon: "🖌️",
        description: "Learn user interface and user experience design.",
        leader: "Mooza",
        members: 7,
        objectives: "Improve interface design, usability and prototyping skills.",
        topics: ["Figma", "Wireframes", "Prototyping"]
    },
    {
        id: 6,
        name: "Java Programming",
        category: "Programming",
        icon: "☕",
        description: "Practice Java programming and solve coding problems.",
        leader: "Sara",
        members: 15,
        objectives: "Develop programming logic and understand object-oriented programming.",
        topics: ["Java", "OOP", "Problem Solving"]
    }
];

const resources = [
    {
        name: "HTML & CSS Learning Guide",
        description: "Beginner web development resource",
        icon: "📄",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    },
    {
        name: "JavaScript Documentation",
        description: "JavaScript tutorials and references",
        icon: "📘",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    },
    {
        name: "SQL Learning Resources",
        description: "Learn SQL and database concepts",
        icon: "🗄️",
        url: "https://www.w3schools.com/sql/"
    },
    {
        name: "Computer Networking Guide",
        description: "Networking concepts and tutorials",
        icon: "🌐",
        url: "https://www.geeksforgeeks.org/computer-network-tutorials/"
    },
    {
        name: "Figma Design Resources",
        description: "Learn interface and experience design",
        icon: "🎨",
        url: "https://help.figma.com/"
    },
    {
        name: "Java Programming Guide",
        description: "Java tutorials and documentation",
        icon: "☕",
        url: "https://docs.oracle.com/en/java/"
    }
];

let joinedGroups = [];

try {
    joinedGroups = JSON.parse(
        localStorage.getItem("studyHubJoinedGroups") || "[]"
    );

    if (!Array.isArray(joinedGroups)) joinedGroups = [];
} catch {
    joinedGroups = [];
}

joinedGroups = joinedGroups.filter(id =>
    groups.some(group => group.id === id)
);

function saveJoinedGroups() {
    localStorage.setItem(
        "studyHubJoinedGroups",
        JSON.stringify(joinedGroups)
    );
}

function getDisplayedMembers(group) {
    return group.members + (joinedGroups.includes(group.id) ? 1 : 0);
}

function displayGroups(groupList = groups) {
    const container = document.getElementById("groupsContainer");
    container.innerHTML = "";

    document.getElementById("emptyMessage").hidden =
        groupList.length !== 0;

    groupList.forEach(group => {
        const joined = joinedGroups.includes(group.id);

        const card = document.createElement("div");
        card.className = "group-card";

        const top = document.createElement("div");
        top.className = "group-top";

        const icon = document.createElement("div");
        icon.className = "group-icon";
        icon.textContent = group.icon;

        const category = document.createElement("span");
        category.className = "category-tag";
        category.textContent = group.category;

        top.append(icon, category);

        const title = document.createElement("h3");
        title.textContent = group.name;

        const description = document.createElement("p");
        description.className = "group-description";
        description.textContent = group.description;

        const info = document.createElement("div");
        info.className = "group-info";

        const members = document.createElement("span");
        members.textContent = `👥 ${getDisplayedMembers(group)} Members`;

        const leader = document.createElement("span");
        leader.textContent = `By ${group.leader}`;

        info.append(members, leader);

        const buttons = document.createElement("div");
        buttons.className = "group-buttons";

        const join = document.createElement("button");
        join.textContent = joined ? "Leave Group" : "Join Group";
        join.className = joined ? "btn-danger" : "";
        join.addEventListener("click", () => toggleGroup(group.id));

        const details = document.createElement("button");
        details.textContent = "Details";
        details.className = "details-btn";
        details.addEventListener("click", () => showGroupDetails(group.id));

        buttons.append(join, details);
        card.append(top, title, description, info, buttons);
        container.appendChild(card);
    });
}

function toggleGroup(id) {
    const group = groups.find(g => g.id === id);
    if (!group) return;

    if (joinedGroups.includes(id)) {
        joinedGroups = joinedGroups.filter(item => item !== id);
        alert(`You have left ${group.name}.`);
    } else {
        joinedGroups.push(id);
        alert(`🎉 You have successfully joined ${group.name}!`);
    }

    saveJoinedGroups();
    updateStatistics();
    displayGroups();
    displayMyGroups();
}

function showGroupDetails(id) {
    const group = groups.find(g => g.id === id);
    if (!group) return;

    const content = document.getElementById("modalContent");
    content.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = `${group.icon} ${group.name}`;

    const description = document.createElement("p");
    description.textContent = group.description;

    const info = document.createElement("div");
    info.className = "modal-info";

    [
        `📚 Subject: ${group.category}`,
        `👤 Group Leader: ${group.leader}`,
        `👥 Members: ${getDisplayedMembers(group)}`
    ].forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        info.appendChild(p);
    });

    const objectiveTitle = document.createElement("h3");
    objectiveTitle.textContent = "🎯 Study Objectives";

    const objective = document.createElement("p");
    objective.textContent = group.objectives;

    const topicsTitle = document.createElement("h3");
    topicsTitle.textContent = "📖 Group Topics";

    const topics = document.createElement("p");
    topics.textContent = group.topics.join(", ");

    content.append(
        title, description, info,
        objectiveTitle, objective,
        topicsTitle, topics
    );

    document.getElementById("groupModal").classList.add("show");
}

function displayMyGroups() {
    const container = document.getElementById("myGroupsContainer");
    container.innerHTML = "";

    const mine = groups.filter(g => joinedGroups.includes(g.id));

    if (mine.length === 0) {
        container.textContent = "You have not joined any study groups yet. 💜";
        return;
    }

    mine.forEach(group => {
        const item = document.createElement("div");
        item.className = "my-group-item";

        const info = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = `${group.icon} ${group.name}`;

        const category = document.createElement("p");
        category.textContent =
            `${group.category} • ${getDisplayedMembers(group)} Members`;

        info.append(title, category);

        const leave = document.createElement("button");
        leave.textContent = "Leave";
        leave.className = "btn-danger";
        leave.addEventListener("click", () => toggleGroup(group.id));

        item.append(info, leave);
        container.appendChild(item);
    });
}

function filterGroups() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("categoryFilter").value;

    const filtered = groups.filter(group => {
        const searchable = [
            group.name,
            group.description,
            group.category,
            ...group.topics
        ].join(" ").toLowerCase();

        return searchable.includes(search) &&
            (category === "All" || group.category === category);
    });

    displayGroups(filtered);
}

function displayResources() {
    const container = document.getElementById("resourcesContainer");
    container.innerHTML = "";

    resources.forEach(resource => {
        const card = document.createElement("div");
        card.className = "resource-card";

        const icon = document.createElement("div");
        icon.className = "resource-icon";
        icon.textContent = resource.icon;

        const info = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = resource.name;

        const description = document.createElement("p");
        description.textContent = resource.description;

        const link = document.createElement("a");
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open Resource ↗";

        info.append(title, description, link);
        card.append(icon, info);
        container.appendChild(card);
    });
}

function updateStatistics() {
    document.getElementById("totalGroups").textContent = groups.length;
    document.getElementById("joinedGroups").textContent = joinedGroups.length;
    document.getElementById("totalResources").textContent = resources.length;
}

document.getElementById("searchInput")
    .addEventListener("input", filterGroups);

document.getElementById("categoryFilter")
    .addEventListener("change", filterGroups);

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("groupModal").classList.remove("show");
});

document.getElementById("groupModal").addEventListener("click", event => {
    if (event.target.id === "groupModal") {
        event.currentTarget.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.getElementById("groupModal").classList.remove("show");
    }
});

function initializePage() {
    saveJoinedGroups();
    displayGroups();
    displayMyGroups();
    displayResources();
    updateStatistics();
}

initializePage(); 
