document.addEventListener("DOMContentLoaded", () => {

  const groups = [
    {
      id: 1,
      name: "Web Programming Study Circle",
      category: "Programming",
      description: "Practice HTML, CSS, JavaScript and work through web development assignments.",
      members: 18,
      schedule: "Mondays · 4:00 PM",
      location: "Library study room"
    },
    {
      id: 2,
      name: "Database Systems Team",
      category: "Database",
      description: "Review SQL, database design, normalization and query exercises.",
      members: 14,
      schedule: "Tuesdays · 3:30 PM",
      location: "Learning commons"
    },
    {
      id: 3,
      name: "Networking Revision Group",
      category: "Networking",
      description: "Prepare for networking quizzes with practical concepts and peer discussions.",
      members: 12,
      schedule: "Wednesdays · 2:00 PM",
      location: "Lab 2"
    },
    {
      id: 4,
      name: "Multimedia Project Group",
      category: "Multimedia",
      description: "Share ideas and feedback for multimedia assignments and creative projects.",
      members: 10,
      schedule: "Thursdays · 4:00 PM",
      location: "Design studio"
    },
    {
      id: 5,
      name: "UI/UX Design Community",
      category: "Design",
      description: "Explore user experience, interface design, wireframes and prototyping.",
      members: 16,
      schedule: "Fridays · 1:00 PM",
      location: "Online / campus"
    },
    {
      id: 6,
      name: "JavaScript Practice Group",
      category: "Programming",
      description: "Build confidence with JavaScript fundamentals, DOM manipulation and small projects.",
      members: 20,
      schedule: "Sundays · 5:00 PM",
      location: "Computer lab"
    }
  ];

  const resources = [ 
    {
      name: "MDN Web Docs",
      category: "Programming",
      description: "Documentation and guides for HTML, CSS and JavaScript.",
      url: "https://developer.mozilla.org/"
    },
    {
      name: "W3Schools",
      category: "Programming",
      description: "Beginner-friendly web development tutorials and examples.",
      url: "https://www.w3schools.com/"
    },
    {
      name: "GeeksforGeeks",
      category: "Computer science",
      description: "Programming practice, algorithms and computer science explanations.",
      url: "https://www.geeksforgeeks.org/"
    },
    {
      name: "SQLBolt",
      category: "Database",
      description: "Interactive lessons for learning SQL.",
      url: "https://sqlbolt.com/"
    },
    {
      name: "Cisco Skills for All",
      category: "Networking",
      description: "Free learning paths for networking and cybersecurity.",
      url: "https://skillsforall.com/"
    },
    {
      name: "Figma Learn",
      category: "Design",
      description: "Resources for interface design and prototyping.",
      url: "https://help.figma.com/"
    }
  ];

  const $ = id => document.getElementById(id);

  let joined = readJoinedGroups();

  function readJoinedGroups() {
    try {
      return JSON.parse(
        localStorage.getItem("unimateJoinedGroups")
      ) || [];
    } catch {
      return [];
    }
  }

  function saveJoinedGroups() {
    localStorage.setItem(
      "unimateJoinedGroups",
      JSON.stringify(joined)
    );

    render();
  }

  function render() {

    $("totalGroups").textContent = groups.length;
    $("myGroupsCount").textContent = joined.length;
    $("totalResources").textContent = resources.length;

    const search = $("searchInput").value.toLowerCase();
    const category = $("categoryFilter").value;

    const filteredGroups = groups.filter(group => {

      const matchesCategory =
        category === "all" || group.category === category;

      const text =
        `${group.name} ${group.description} ${group.category}`.toLowerCase();

      return matchesCategory && text.includes(search);
    });

    const groupsContainer = $("groupsContainer");
    groupsContainer.replaceChildren();

    $("emptyMessage").hidden = filteredGroups.length > 0;

    filteredGroups.forEach(group => {

      const card = document.createElement("article");
      card.className = "group-card";

      const title = document.createElement("h3");
      title.textContent = group.name;

      const categoryText = document.createElement("p");
      categoryText.textContent =
        `${group.category} · ${group.members} members`;

      const description = document.createElement("p");
      description.textContent = group.description;

      const button = document.createElement("button");
      button.className = "btn";
      button.textContent = "View details";

      button.onclick = () => showDetails(group);

      card.append(
        title,
        categoryText,
        description,
        button
      );

      groupsContainer.append(card);

    });

    renderMyGroups();
    renderResources();
  }

  function renderMyGroups() {

    const container = $("myGroupsContainer");
    container.replaceChildren();

    const myGroups = groups.filter(group =>
      joined.includes(group.id)
    );

    $("myGroupsEmpty").hidden = myGroups.length > 0;

    myGroups.forEach(group => {

      const row = document.createElement("div");
      row.className = "joined-row";

      const name = document.createElement("strong");
      name.textContent = group.name;

      const leaveButton = document.createElement("button");
      leaveButton.className = "btn secondary small";
      leaveButton.textContent = "Leave group";

      leaveButton.onclick = () => {
        joined = joined.filter(id => id !== group.id);
        saveJoinedGroups();
      };

      row.append(name, leaveButton);
      container.append(row);

    });
  }

  function renderResources() {

    const container = $("resourcesContainer");
    container.replaceChildren();

    resources.forEach(resource => {

      const card = document.createElement("article");
      card.className = "resource-card";

      const title = document.createElement("h3");
      title.textContent = resource.name;

      const description = document.createElement("p");
      description.textContent = resource.description;

      const link = document.createElement("a");
      link.href = resource.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open resource ↗";

      card.append(title, description, link);
      container.append(card);

    });
  }

  function showDetails(group) {

    const body = $("modalBody");
    body.replaceChildren();

    const title = document.createElement("h2");
    title.textContent = group.name;

    const description = document.createElement("p");
    description.textContent = group.description;

    const details = document.createElement("p");

    details.textContent =
      `${group.category} · ${group.members} members · ` +
      `${group.schedule} · ${group.location}`;

    const button = document.createElement("button");
    button.className = "btn";

    function updateButton() {
      button.textContent = joined.includes(group.id)
        ? "Leave group"
        : "Join group";
    }

    updateButton();

    button.onclick = () => {

      if (joined.includes(group.id)) {
        joined = joined.filter(id => id !== group.id);
      } else {
        joined.push(group.id);
      }

      saveJoinedGroups();
      updateButton();
    };

    body.append(
      title,
      description,
      details,
      button
    );

    $("groupModal").hidden = false;
  }

  $("searchInput").addEventListener("input", render);

  $("categoryFilter").addEventListener("change", render);

  $("closeModal").addEventListener("click", () => {
    $("groupModal").hidden = true;
  });

  $("groupModal").addEventListener("click", event => {
    if (event.target === $("groupModal")) {
      $("groupModal").hidden = true;
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      $("groupModal").hidden = true;
    }
  });

  render();

});
