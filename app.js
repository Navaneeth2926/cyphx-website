(function () {
  "use strict";

  var data = window.CYPHX_DATA;
  if (!data) {
    return;
  }

  /* ==========================================================================
     Helpers
     ========================================================================== */

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  function createPhotoSlot(photoUrl, altText, extraClass, placeholderLabel) {
    var slot = createEl("div", "photo-slot " + (extraClass || ""));
    if (photoUrl) {
      slot.classList.add("photo-slot-has-img");
      var img = document.createElement("img");
      img.src = photoUrl;
      img.alt = altText;
      img.loading = "lazy";
      slot.appendChild(img);
    } else {
      slot.textContent = placeholderLabel || "Photo slot";
    }
    return slot;
  }

  /* ==========================================================================
     1. Navbar (mobile menu toggle)
     ========================================================================== */

  function initNavbar() {
    setText("nav-brand-text", data.teamName || "CYPHX");

    var toggle = document.getElementById("nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ==========================================================================
     2. HeroSection & 3. AboutSection
     ========================================================================== */

  function renderIntroSections() {
    setText("hero-college", data.collegeName);
    setText("hero-tagline", data.heroTagline);

    var heroSection = document.getElementById("HeroSection");
    var heroBgLayer = document.getElementById("hero-bg-layer");
    if (heroSection && heroBgLayer && data.heroBackgroundImage) {
      heroBgLayer.style.backgroundImage = 'url("' + data.heroBackgroundImage + '")';
      heroSection.classList.add("has-hero-bg");
    }

    if (data.about) {
      setText("about-who", data.about.whoWeAre);
      setText("about-mission", data.about.mission);
    }
  }

  /* ==========================================================================
     4. DroneComponents
     ========================================================================== */

  function renderDroneComponents() {
    var grid = document.getElementById("drone-components-grid");
    if (!grid || !Array.isArray(data.droneComponents)) {
      return;
    }

    grid.innerHTML = "";
    data.droneComponents.forEach(function (item, idx) {
      var card = createEl("article", "drone-card");
      var indexLabel = String(idx + 1).padStart(2, "0");

      card.appendChild(
        createPhotoSlot(
          item.photo,
          item.partName || item.name,
          "drone-card-photo",
          item.name + " photo slot"
        )
      );

      var topRow = createEl("div", "drone-card-top");
      topRow.appendChild(createEl("span", "drone-card-index", indexLabel));
      if (item.dimensions) {
        topRow.appendChild(createEl("span", "drone-card-dims", item.dimensions));
      }
      card.appendChild(topRow);

      card.appendChild(createEl("h3", "drone-card-title", item.name));
      if (item.partName) {
        card.appendChild(createEl("p", "drone-card-model", item.partName));
      }
      card.appendChild(createEl("p", "drone-card-purpose", item.purpose));

      grid.appendChild(card);
    });
  }

  /* ==========================================================================
     5. AirMouseViewer (copy + Three.js 3D model)
     ========================================================================== */

  function renderAirMouseCopy() {
    if (!data.airMouse) {
      return;
    }
    setText("airmouse-title", data.airMouse.title);
    setText("airmouse-description", data.airMouse.description);

    var specsList = document.getElementById("airmouse-specs");
    if (specsList && Array.isArray(data.airMouse.specs)) {
      specsList.innerHTML = "";
      data.airMouse.specs.forEach(function (spec) {
        specsList.appendChild(createEl("li", "", spec));
      });
    }
  }

  function initAirMouse3D() {
    var wrap = document.getElementById("airmouse-canvas-wrap");
    var canvas = document.getElementById("airmouse-canvas");
    if (!wrap || !canvas || typeof window.THREE === "undefined") {
      return;
    }

    var THREE = window.THREE;
    var renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
      });
    } catch (err) {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;

    var scene = new THREE.Scene();

    var camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(2.3, 1.55, 3.15);
    camera.lookAt(0, 0, 0);

    // Studio-style light rig for the silver & graphite surfaces
    var ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    var keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
    keyLight.position.set(3.5, 5.0, 4.0);
    scene.add(keyLight);

    var fillLight = new THREE.DirectionalLight(0xd9e4f0, 0.5);
    fillLight.position.set(-4.0, 1.8, -2.5);
    scene.add(fillLight);

    var rimLight = new THREE.DirectionalLight(0xffffff, 0.45);
    rimLight.position.set(0.0, -3.0, 2.5);
    scene.add(rimLight);

    // Air Mouse assembly
    var airMouseGroup = new THREE.Group();
    scene.add(airMouseGroup);

    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2b3138,
      roughness: 0.55,
      metalness: 0.15
    });

    var topShellMat = new THREE.MeshStandardMaterial({
      color: 0x3a424b,
      roughness: 0.42,
      metalness: 0.18
    });

    var buttonMat = new THREE.MeshStandardMaterial({
      color: 0x4a6f93,
      roughness: 0.36,
      metalness: 0.22
    });

    var silverMat = new THREE.MeshStandardMaterial({
      color: 0xc3cad2,
      roughness: 0.24,
      metalness: 0.85
    });

    var ledMat = new THREE.MeshStandardMaterial({
      color: 0x4aa3ff,
      emissive: 0x4aa3ff,
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.1
    });

    // Main stretched rounded oblong body (#2b3138)
    var bodyGeo = new THREE.CapsuleGeometry(0.46, 1.45, 20, 40);
    var bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.rotation.x = Math.PI / 2;
    bodyMesh.scale.set(1.12, 1.0, 0.62);
    airMouseGroup.add(bodyMesh);

    // Slightly lighter top shell (#3a424b)
    var topShellGeo = new THREE.CapsuleGeometry(0.42, 1.32, 20, 40);
    var topShellMesh = new THREE.Mesh(topShellGeo, topShellMat);
    topShellMesh.rotation.x = Math.PI / 2;
    topShellMesh.scale.set(1.04, 0.96, 0.46);
    topShellMesh.position.set(0, 0.11, -0.02);
    airMouseGroup.add(topShellMesh);

    // Two steel-blue buttons (#4a6f93) on top
    var btnGeo = new THREE.CapsuleGeometry(0.11, 0.34, 12, 24);
    var leftBtn = new THREE.Mesh(btnGeo, buttonMat);
    leftBtn.rotation.x = Math.PI / 2 + 0.08;
    leftBtn.scale.set(1.2, 1.0, 0.35);
    leftBtn.position.set(-0.2, 0.285, 0.42);
    airMouseGroup.add(leftBtn);

    var rightBtn = new THREE.Mesh(btnGeo, buttonMat);
    rightBtn.rotation.x = Math.PI / 2 + 0.08;
    rightBtn.scale.set(1.2, 1.0, 0.35);
    rightBtn.position.set(0.2, 0.285, 0.42);
    airMouseGroup.add(rightBtn);

    // Small silver scroll wheel (#c3cad2) between buttons
    var wheelGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.075, 28);
    var scrollWheel = new THREE.Mesh(wheelGeo, silverMat);
    scrollWheel.rotation.z = Math.PI / 2;
    scrollWheel.position.set(0, 0.3, 0.46);
    airMouseGroup.add(scrollWheel);

    // Silver ring (#c3cad2) at the front
    var ringGeo = new THREE.TorusGeometry(0.2, 0.028, 16, 48);
    var frontRing = new THREE.Mesh(ringGeo, silverMat);
    frontRing.position.set(0, 0.01, 1.14);
    frontRing.scale.set(1.15, 0.72, 1.0);
    airMouseGroup.add(frontRing);

    // Small blue LED (#4aa3ff) at the front
    var ledGeo = new THREE.SphereGeometry(0.036, 16, 16);
    var frontLed = new THREE.Mesh(ledGeo, ledMat);
    frontLed.position.set(0, 0.145, 1.09);
    airMouseGroup.add(frontLed);

    // Initial slight tilt so top buttons & front ring are both visible
    airMouseGroup.rotation.set(0.18, -0.55, 0.0);

    // Resize handling
    function resizeRenderer() {
      var width = wrap.clientWidth;
      var height = wrap.clientHeight;
      if (width <= 0 || height <= 0) {
        return;
      }
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    resizeRenderer();
    if (typeof window.ResizeObserver !== "undefined") {
      var observer = new window.ResizeObserver(resizeRenderer);
      observer.observe(wrap);
    }
    window.addEventListener("resize", resizeRenderer);

    // Mouse & touch drag rotation + slow auto-rotation
    var isDragging = false;
    var lastX = 0;
    var lastY = 0;

    wrap.addEventListener("pointerdown", function (e) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      if (wrap.setPointerCapture) {
        try {
          wrap.setPointerCapture(e.pointerId);
        } catch (err) {
          // Ignore if pointer capture is unsupported
        }
      }
    });

    wrap.addEventListener("pointermove", function (e) {
      if (!isDragging) {
        return;
      }
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      airMouseGroup.rotation.y += dx * 0.01;
      airMouseGroup.rotation.x = Math.max(
        -0.85,
        Math.min(0.85, airMouseGroup.rotation.x + dy * 0.008)
      );
    });

    function stopDrag() {
      isDragging = false;
    }

    wrap.addEventListener("pointerup", stopDrag);
    wrap.addEventListener("pointercancel", stopDrag);
    wrap.addEventListener("pointerleave", stopDrag);

    function animate() {
      window.requestAnimationFrame(animate);
      if (!isDragging) {
        airMouseGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
    }

    animate();
  }

  /* ==========================================================================
     6. ProgressLog
     ========================================================================== */

  function renderProgressLog() {
    var list = document.getElementById("progress-list");
    var summary = document.getElementById("progress-summary");
    if (!list || !Array.isArray(data.progressLog)) {
      return;
    }

    var total = data.progressLog.length;
    var completed = data.progressLog.filter(function (item) {
      return item.status !== "next" && String(item.date).trim().toLowerCase() !== "next";
    }).length;

    if (summary && total > 0) {
      summary.innerHTML = "";
      var pct = Math.round((completed / total) * 100);
      summary.appendChild(
        createEl("span", "", completed + " / " + total + " MILESTONES LOGGED")
      );
      var track = createEl("div", "progress-bar-track");
      var fill = createEl("div", "progress-bar-fill");
      fill.style.width = pct + "%";
      track.appendChild(fill);
      summary.appendChild(track);
    }

    list.innerHTML = "";
    data.progressLog.forEach(function (item) {
      var isNext =
        item.status === "next" ||
        String(item.date).trim().toLowerCase() === "next";
      var li = createEl("li", "progress-item");
      if (isNext) {
        li.classList.add("progress-item-next");
      }

      var meta = createEl("div", "progress-meta");
      meta.appendChild(createEl("span", "progress-date", item.date));
      if (item.phase) {
        meta.appendChild(createEl("span", "progress-phase", item.phase));
      }

      li.appendChild(meta);
      li.appendChild(createEl("p", "progress-text", item.entry));
      list.appendChild(li);
    });
  }

  /* ==========================================================================
     7. TeamSection (LeaderCard + 10 MemberCards)
     ========================================================================== */

  function renderTeamSection() {
    var leaderCard = document.getElementById("LeaderCard");
    if (leaderCard && data.leader) {
      leaderCard.innerHTML = "";
      leaderCard.appendChild(
        createPhotoSlot(
          data.leader.photo,
          data.leader.name,
          "leader-photo",
          "Leader photo slot"
        )
      );

      var body = createEl("div", "leader-body");
      body.appendChild(createEl("span", "badge", data.leader.badge || "TEAM LEADER"));
      body.appendChild(createEl("h3", "leader-name", data.leader.name));
      if (data.leader.role) {
        body.appendChild(createEl("p", "leader-role", data.leader.role));
      }

      var workWrap = createEl("div");
      workWrap.appendChild(createEl("span", "work-label", "Work done"));
      workWrap.appendChild(createEl("p", "body-copy", data.leader.workDone));
      body.appendChild(workWrap);

      leaderCard.appendChild(body);
    }

    var memberGrid = document.getElementById("MemberGrid");
    if (memberGrid && Array.isArray(data.members)) {
      memberGrid.innerHTML = "";
      data.members.forEach(function (member) {
        var card = createEl("article", "member-card");
        card.setAttribute("data-component", "MemberCard");

        card.appendChild(
          createPhotoSlot(
            member.photo,
            member.name,
            "member-photo",
            "Square photo slot"
          )
        );
        card.appendChild(createEl("h3", "member-name", member.name));
        card.appendChild(createEl("p", "member-role", member.role));

        var workBlock = createEl("div");
        workBlock.appendChild(createEl("span", "work-label", "Work done"));
        workBlock.appendChild(createEl("p", "member-work", member.workDone));
        card.appendChild(workBlock);

        memberGrid.appendChild(card);
      });
    }
  }

  /* ==========================================================================
     Extra Space: WorkPhotosSection (team doing the work)
     ========================================================================== */

  function renderWorkPhotos() {
    var grid = document.getElementById("work-photos-grid");
    if (!grid || !Array.isArray(data.workPhotos)) {
      return;
    }

    grid.innerHTML = "";
    data.workPhotos.forEach(function (item) {
      var card = createEl("article", "work-photo-card");
      card.appendChild(
        createPhotoSlot(
          item.photo,
          item.title || "Team working on project",
          "work-photo-slot",
          "Build photo slot — add image in data.js"
        )
      );
      if (item.title) {
        card.appendChild(createEl("h3", "work-photo-title", item.title));
      }
      if (item.caption) {
        card.appendChild(createEl("p", "work-photo-caption", item.caption));
      }
      grid.appendChild(card);
    });
  }

  /* ==========================================================================
     8. GroupPhotoSection
     ========================================================================== */

  function renderGroupPhoto() {
    var container = document.getElementById("group-photo-card");
    if (!container || !data.groupPhoto) {
      return;
    }

    container.innerHTML = "";
    container.appendChild(
      createPhotoSlot(
        data.groupPhoto.photo,
        "Team CYPHX group photo",
        "group-photo-slot",
        "16:8 Whole Team Photo Slot — add your image in data.js"
      )
    );
    if (data.groupPhoto.caption) {
      container.appendChild(
        createEl("p", "group-photo-caption", data.groupPhoto.caption)
      );
    }
  }

  /* ==========================================================================
     9. Footer
     ========================================================================== */

  function renderFooter() {
    if (data.footer) {
      setText(
        "footer-note",
        data.footer.note + (data.footer.year ? " (" + data.footer.year + ")" : "")
      );
    }
  }

  /* ==========================================================================
     Boot
     ========================================================================== */

  initNavbar();
  renderIntroSections();
  renderDroneComponents();
  renderAirMouseCopy();
  initAirMouse3D();
  renderProgressLog();
  renderTeamSection();
  renderWorkPhotos();
  renderGroupPhoto();
  renderFooter();
})();
