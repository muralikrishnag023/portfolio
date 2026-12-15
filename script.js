(() => {
  "use strict";

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  function setupFilters(buttonSelector, cardSelector, buttonAttribute, cardAttribute) {
    const buttons = document.querySelectorAll(buttonSelector);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset[buttonAttribute];

        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        cards.forEach((card) => {
          const categories = (card.dataset[cardAttribute] || "").split(/\s+/);
          card.hidden = filter !== "all" && !categories.includes(filter);
        });
      });
    });
  }

  setupFilters(".filter-btn", ".project-card", "filter", "category");
  setupFilters(".cert-filter-btn", ".certificate-card", "certFilter", "certCategory");

  const projectDetails = {
    flexigrip: {
      title: "FlexiGrip",
      category: "Soft robotics · Computer vision",
      description: "A roughly 10 g tendon-driven soft robotic tentacle inspired by octopus biomechanics. An ESP32-CAM streams video to a Python/OpenCV pipeline that classifies shapes and sends commands over UART to an ESP32 DevKit V1. A PCA9685 drives MG995R and SG90 servos to actuate the gripper tendons.",
      facts: [
        ["Payload", "731 g — about 70× its own weight"],
        ["Actuation latency", "About 280 ms end to end"],
        ["Shape detection", "More than 90% accuracy"],
        ["Trial reliability", "86% wrap · 82% pinch"],
        ["Control path", "ESP32-CAM → OpenCV → UART 9600 → PWM"],
        ["Power & drive", "5 V / 10 A supply · PCA9685"]
      ],
      links: [
        ["Patent record", "FlexiGrip/PATENT1.pdf"],
        ["Specification & claims", "FlexiGrip/DOCUMENT1.pdf"]
      ],
      photos: [
        "FlexiGrip/WhatsApp%20Image%202026-12-14%20at%201.20.19%20PM.jpeg",
        "FlexiGrip/WhatsApp%20Image%202026-12-14%20at%201.20.20%20PM.jpeg",
        "FlexiGrip/WhatsApp%20Image%202026-12-14%20at%201.20.20%20PM%20(1).jpeg"
      ]
    },
    cardioresp: {
      title: "CardioResp",
      category: "Biomedical · Wearable telemetry",
      description: "A compact wearable health-monitoring node built around a Seeed XIAO ESP32-C6 in a custom 3D-printed enclosure. ECG from the AD8232 front-end and optical SpO2 and heart-rate readings are paired with a mobile dashboard, bilingual English/Tamil AI assistant, medicine reminders, and GPS emergency alerts.",
      facts: [
        ["Controller", "Seeed XIAO ESP32-C6"],
        ["Sensors", "AD8232 ECG · optical SpO2 · temperature"],
        ["Connectivity", "BLE / Wi-Fi"],
        ["Power", "3.7 V 1200 mAh Li-Po · USB-C"],
        ["Mobile experience", "Live ECG · bilingual AI · reminders"],
        ["Emergency support", "GPS SOS alerts"]
      ],
      links: [],
      photos: [
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%207.22.15%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.55%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.55%20PM%20(1).jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.56%20PM%20(1).jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.57%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.57%20PM%20(1).jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.57%20PM%20(2).jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-13%20at%208.39.58%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-14%20at%201.11.54%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-14%20at%201.11.55%20PM.jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-14%20at%201.11.55%20PM%20(1).jpeg",
        "CardioResp/WhatsApp%20Image%202026-12-14%20at%201.12.44%20PM.jpeg"
      ]
    },
    motonav: {
      title: "MOTONAV",
      category: "Robotics · Embedded systems",
      description: "A tracked desk companion robot designed to scan and index desk objects, then locate requested items. The build combines a custom 3D-printed caterpillar chassis with ESP32 C++ firmware for sensor integration, motor control, Wi-Fi/BLE communication, and a round display interface.",
      facts: [
        ["Core controller", "ESP32 · C++ / Arduino"],
        ["Mobility", "Custom tracked 3D-printed chassis"],
        ["Interaction", "Round display telemetry UI"],
        ["Object workflow", "Scan, index, then locate items"],
        ["Connectivity", "Wi-Fi / BLE"]
      ],
      links: [],
      photos: [
        "Desk%20Robot/WhatsApp%20Image%202026-12-14%20at%201.12.59%20PM.jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-14%20at%201.25.27%20PM.jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-15%20at%207.11.33%20PM.jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-15%20at%207.11.34%20PM.jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-15%20at%207.11.34%20PM%20(1).jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-15%20at%207.11.34%20PM%20(2).jpeg",
        "Desk%20Robot/WhatsApp%20Image%202026-12-15%20at%207.11.34%20PM%20(3).jpeg"
      ]
    },
    spitas: {
      title: "S.P.I.T.A.S",
      category: "Embedded systems · Autonomous perimeter IoT",
      description: "A self-powered perimeter security node built on ESP32-C6. Impact sensing wakes the device from deep sleep; solar harvesting and Li-Po management support low-power operation, while Wi-Fi 6 forwards alerts to a Flask command dashboard.",
      facts: [
        ["Controller", "ESP32-C6"],
        ["Power design", "Solar harvesting · Li-Po management"],
        ["Sleep current", "About 15 μA"],
        ["Alert time", "Under 2 seconds"],
        ["Dashboard", "Flask · Wi-Fi 6"]
      ],
      links: [],
      photos: []
    },
    turbidity: {
      title: "Turbidity Meter",
      category: "Sensors · Instrumentation",
      description: "An Arduino Uno water-quality checker that reads an optical turbidity transducer as an analog signal, applies threshold logic to classify water as Safe, Moderate, or Danger, and displays the result on an LCD. The prototype was exhibited at SRM Project Expo 2024.",
      facts: [
        ["Controller", "Arduino Uno"],
        ["Measurement", "Optical turbidity sensor · analog ADC"],
        ["Classification", "Safe · Moderate · Danger"],
        ["Output", "Live LCD status"],
        ["Exhibition", "SRM Project Expo 2024"]
      ],
      links: [
        ["Project Expo certificate", "Certificates/Project%20Expo-%20Turbidity%20Meter.jpeg"]
      ],
      photos: []
    }
  };

  const projectDialog = document.getElementById("projectDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogCategory = document.getElementById("dialogCategory");
  const dialogDescription = document.getElementById("dialogDescription");
  const dialogFacts = document.getElementById("dialogFacts");
  const dialogLinks = document.getElementById("dialogLinks");
  const gallerySection = document.querySelector(".dialog-gallery-section");
  const dialogBody = document.querySelector(".dialog-body");
  const projectGallery = document.getElementById("projectGallery");
  const dialogClose = document.getElementById("dialogClose");

  if (projectDialog && dialogTitle && dialogCategory && dialogDescription && dialogFacts && dialogLinks && gallerySection && dialogBody && projectGallery && dialogClose) {
    document.querySelectorAll("[data-project-detail]").forEach((button) => {
      button.addEventListener("click", () => {
        const project = projectDetails[button.dataset.projectDetail];
        if (!project) return;

        dialogTitle.textContent = project.title;
        dialogCategory.textContent = project.category;
        dialogDescription.textContent = project.description;
        dialogFacts.replaceChildren();
        dialogLinks.replaceChildren();
        projectGallery.replaceChildren();

        project.facts.forEach(([label, value]) => {
          const fact = document.createElement("div");
          const factLabel = document.createElement("span");
          const factValue = document.createElement("strong");
          fact.className = "dialog-fact";
          factLabel.textContent = label;
          factValue.textContent = value;
          fact.append(factLabel, factValue);
          dialogFacts.append(fact);
        });

        project.links.forEach(([label, href]) => {
          const link = document.createElement("a");
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = `${label} ↗`;
          dialogLinks.append(link);
        });

        project.photos.forEach((src, index) => {
          const figure = document.createElement("figure");
          const image = document.createElement("img");
          const caption = document.createElement("figcaption");
          figure.className = "project-gallery-item";
          image.src = src;
          image.alt = `${project.title} project photo ${index + 1}`;
          image.loading = "lazy";
          caption.textContent = `Photo ${index + 1} of ${project.photos.length}`;
          figure.append(image, caption);
          projectGallery.append(figure);
        });

        const hasGallery = project.photos.length > 0;
        gallerySection.hidden = !hasGallery;
        dialogBody.classList.toggle("has-gallery", hasGallery);
        projectDialog.showModal();
      });
    });

    dialogClose.addEventListener("click", () => projectDialog.close());
    projectDialog.addEventListener("click", (event) => {
      if (event.target === projectDialog) projectDialog.close();
    });
  }
})();
