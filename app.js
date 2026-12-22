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

  function getInitials(name, explicitInitials) {
    if (explicitInitials && typeof explicitInitials === "string" && explicitInitials.trim()) {
      return explicitInitials.trim().toUpperCase();
    }
    var parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) {
      return "?";
    }
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function applyInitialsPlaceholder(slot, name, explicitInitials, hintText, isLeader) {
    slot.innerHTML = "";
    slot.classList.remove("photo-slot-has-img");
    slot.classList.add("photo-slot-initials");
    if (isLeader) {
      slot.classList.add("is-leader-slot");
    } else {
      slot.classList.remove("is-leader-slot");
    }
    slot.setAttribute("role", "img");
    slot.setAttribute("aria-label", (name || "Team member") + " initials placeholder");

    var initials = getInitials(name, explicitInitials);
    slot.appendChild(createEl("span", "initials-badge", initials));

    if (hintText) {
      slot.appendChild(createEl("span", "initials-hint", hintText));
    }
  }

  function createMemberPhotoSlot(person, extraClass, isLeader, hideHint) {
    var slot = createEl("div", "photo-slot " + (extraClass || ""));
    var fallbackHint = hideHint ? "" : (person.photoHint || "Add photo to team-photos/");

    if (person.photo) {
      slot.classList.add("photo-slot-has-img");
      var img = document.createElement("img");
      img.src = person.photo;
      img.alt = person.name || "Team member";
      img.loading = "lazy";
      img.addEventListener("error", function () {
        applyInitialsPlaceholder(slot, person.name, person.initials, fallbackHint, isLeader);
      });
      slot.appendChild(img);
    } else {
      applyInitialsPlaceholder(slot, person.name, person.initials, fallbackHint, isLeader);
    }
    return slot;
  }

  function createPhotoSlot(photoUrl, altText, extraClass, placeholderLabel) {
    var slot = createEl("div", "photo-slot " + (extraClass || ""));
    if (photoUrl) {
      slot.classList.add("photo-slot-has-img");
      var img = document.createElement("img");
      img.src = photoUrl;
      img.alt = altText;
      img.loading = "lazy";
      img.addEventListener("error", function () {
        slot.innerHTML = "";
        slot.classList.remove("photo-slot-has-img");
        slot.textContent = placeholderLabel || "Photo slot";
      });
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

    if (data.heroBadge) {
      setText("hero-member-badge", data.heroBadge);
    }

    var metricsWrap = document.getElementById("hero-metrics");
    if (metricsWrap && Array.isArray(data.heroMetrics)) {
      metricsWrap.innerHTML = "";
      data.heroMetrics.forEach(function (metric) {
        var cell = createEl("div", "hero-metric");
        cell.appendChild(createEl("span", "hero-metric-value", metric.value));
        cell.appendChild(createEl("span", "hero-metric-label", metric.label));
        metricsWrap.appendChild(cell);
      });
    }

    var heroSection = document.getElementById("HeroSection");
    var heroBgLayer = document.getElementById("hero-bg-layer");
    if (heroSection && heroBgLayer && data.heroBackgroundImage) {
      heroBgLayer.style.backgroundImage = 'url("' + data.heroBackgroundImage + '")';
      heroSection.classList.add("has-hero-bg");
    }

    if (data.about) {
      setText("about-who", data.about.whoWeAre);
      setText("about-mission", data.about.mission);

      var capGrid = document.getElementById("capabilities-grid");
      if (capGrid && Array.isArray(data.about.capabilities)) {
        capGrid.innerHTML = "";
        data.about.capabilities.forEach(function (cap) {
          var card = createEl("article", "capability-card");
          card.appendChild(createEl("span", "capability-code", cap.code));
          card.appendChild(createEl("h3", "capability-title", cap.title));
          card.appendChild(createEl("p", "capability-desc", cap.description));
          capGrid.appendChild(card);
        });
      }
    }
  }

  /* ==========================================================================
     4. DroneComponents (Filterable Hardware Spec Grid)
     ========================================================================== */

  function renderDroneComponents() {
    var grid = document.getElementById("drone-components-grid");
    var filterBar = document.getElementById("component-filters");
    if (!grid || !Array.isArray(data.droneComponents)) {
      return;
    }

    var items = data.droneComponents;
    var activeFilter = "all";

    var filterDefs = [
      { key: "all", label: "All (" + items.length + ")" },
      { key: "flight", label: "Flight & Power" },
      { key: "autonomy", label: "Autonomy & AI" },
      { key: "comms", label: "Comms & Frame" }
    ];

    function paintCards() {
      grid.innerHTML = "";
      items.forEach(function (item, idx) {
        if (activeFilter !== "all" && item.category !== activeFilter) {
          return;
        }
        var card = createEl("article", "drone-card");
        var codeLabel = "HW-" + String(idx + 1).padStart(2, "0");

        card.appendChild(
          createPhotoSlot(
            item.photo,
            item.partName || item.name,
            "drone-card-photo",
            item.name + " photo slot"
          )
        );

        var topRow = createEl("div", "drone-card-top");
        topRow.appendChild(createEl("span", "drone-card-index", codeLabel));
        // Only show dimensions pill when a real value (not a [...] placeholder) is entered
        if (item.dimensions && !/^\[.*\]$/.test(String(item.dimensions).trim())) {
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

    if (filterBar) {
      filterBar.innerHTML = "";
      var buttons = filterDefs.map(function (def) {
        var btn = createEl("button", "filter-btn", def.label);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        var isAct = def.key === activeFilter;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
        btn.addEventListener("click", function () {
          activeFilter = def.key;
          buttons.forEach(function (b, i) {
            var active = filterDefs[i].key === activeFilter;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          paintCards();
        });
        filterBar.appendChild(btn);
        return btn;
      });
    }

    paintCards();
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

    var specsWrap = document.getElementById("airmouse-specs");
    if (specsWrap && Array.isArray(data.airMouse.specs)) {
      specsWrap.innerHTML = "";
      data.airMouse.specs.forEach(function (spec) {
        var tile = createEl("div", "spec-tile");
        if (spec && typeof spec === "object") {
          tile.appendChild(createEl("span", "spec-tile-label", spec.label || "Spec"));
          tile.appendChild(createEl("span", "spec-tile-value", spec.value || ""));
        } else {
          tile.appendChild(createEl("span", "spec-tile-value", String(spec)));
        }
        specsWrap.appendChild(tile);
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;

    var scene = new THREE.Scene();

    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(2.35, 1.5, 3.2);
    camera.lookAt(0, -0.06, 0);

    // Balanced studio lighting so graphite reads crisp & dark, never washed out
    var ambient = new THREE.AmbientLight(0xffffff, 0.36);
    scene.add(ambient);

    var hemi = new THREE.HemisphereLight(0xf3f6fa, 0x7f8a96, 0.45);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(3.8, 5.2, 4.2);
    scene.add(keyLight);

    var fillLight = new THREE.DirectionalLight(0xcbd9ea, 0.36);
    fillLight.position.set(-4.2, 1.6, -2.5);
    scene.add(fillLight);

    var rimLight = new THREE.DirectionalLight(0xffffff, 0.62);
    rimLight.position.set(-0.6, 2.2, -3.8);
    scene.add(rimLight);

    // Soft grounded studio contact shadow directly under the air mouse
    var shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    var sctx = shadowCanvas.getContext("2d");
    var sgrad = sctx.createRadialGradient(128, 128, 14, 128, 128, 118);
    sgrad.addColorStop(0, "rgba(14, 17, 20, 0.24)");
    sgrad.addColorStop(0.55, "rgba(14, 17, 20, 0.09)");
    sgrad.addColorStop(1, "rgba(14, 17, 20, 0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 256, 256);
    var shadowTex = new THREE.CanvasTexture(shadowCanvas);
    var shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 3.6),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -0.56, 0);
    scene.add(shadowPlane);

    // Air Mouse assembly
    var airMouseGroup = new THREE.Group();
    scene.add(airMouseGroup);

    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0x22272e,
      roughness: 0.48,
      metalness: 0.22
    });

    var topShellMat = new THREE.MeshStandardMaterial({
      color: 0x333b44,
      roughness: 0.36,
      metalness: 0.28
    });

    var buttonMat = new THREE.MeshStandardMaterial({
      color: 0x3f5f80,
      roughness: 0.32,
      metalness: 0.3
    });

    var silverMat = new THREE.MeshStandardMaterial({
      color: 0xc8cfd7,
      roughness: 0.22,
      metalness: 0.88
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
     7. TeamSection (Interactive Circular Wheel with Names Inside + Spotlight)
     ========================================================================== */

  function renderTeamSection() {
    var viewport = document.getElementById("team-wheel-viewport");
    var wheelSvg = document.getElementById("team-wheel-svg");
    var memberListHook = document.getElementById("MemberGrid");
    var spotlightCard = document.getElementById("LeaderCard");
    var quickNav = document.getElementById("team-quick-nav");
    var dialIndexEl = document.getElementById("team-dial-index");
    var prevBtn = document.getElementById("team-prev-btn");
    var nextBtn = document.getElementById("team-next-btn");

    if (!wheelSvg || !spotlightCard) {
      return;
    }

    // Restrained 3-tone aerospace discipline palette (+ charcoal for leader)
    var GROUP_PALETTES = {
      leader: {
        tint: "#eaedf2",
        accent: "#0e1114",
        grad: "url(#sliceGradLeader)",
        label: "#1a2027"
      },
      hardware: {
        tint: "#e8f0f8",
        accent: "#3f5f80",
        grad: "url(#sliceGradHardware)",
        label: "#2e4660"
      },
      autonomy: {
        tint: "#e5f1f2",
        accent: "#2f747e",
        grad: "url(#sliceGradAutonomy)",
        label: "#22565e"
      },
      comms: {
        tint: "#ebeff7",
        accent: "#50638c",
        grad: "url(#sliceGradComms)",
        label: "#3a496a"
      }
    };

    function getMemberGroup(role, isLeader) {
      if (isLeader) {
        return "leader";
      }
      var r = String(role || "").toLowerCase();
      if (r.indexOf("ros") !== -1 || r.indexOf("lidar") !== -1 || r.indexOf("slam") !== -1 || r.indexOf("vision") !== -1 || r.indexOf("survivor") !== -1 || r.indexOf("autonomy") !== -1) {
        return "autonomy";
      }
      if (r.indexOf("network") !== -1 || r.indexOf("qos") !== -1 || r.indexOf("video") !== -1 || r.indexOf("map syn") !== -1 || r.indexOf("ground control") !== -1) {
        return "comms";
      }
      return "hardware";
    }

    var people = [];
    if (data.leader) {
      var lGroup = getMemberGroup(data.leader.role, true);
      people.push({
        isLeader: true,
        group: lGroup,
        palette: GROUP_PALETTES[lGroup],
        badge: data.leader.badge || "TEAM LEADER",
        name: data.leader.name,
        initials: data.leader.initials,
        role: data.leader.role,
        photo: data.leader.photo,
        photoHint: data.leader.photoHint,
        workDone: data.leader.workDone
      });
    }
    if (Array.isArray(data.members)) {
      data.members.forEach(function (m) {
        var mGroup = getMemberGroup(m.role, false);
        people.push({
          isLeader: false,
          group: mGroup,
          palette: GROUP_PALETTES[mGroup],
          badge: "TEAM MEMBER",
          name: m.name,
          initials: m.initials,
          role: m.role,
          photo: m.photo,
          photoHint: m.photoHint,
          workDone: m.workDone
        });
      });
    }

    var total = people.length;
    if (total === 0) {
      return;
    }

    // Keep accessible MemberCard entries inside #MemberGrid hook
    if (memberListHook) {
      memberListHook.innerHTML = "";
      people.forEach(function (p) {
        var hook = createEl("span", "", p.name + " — " + p.role);
        hook.setAttribute("data-component", "MemberCard");
        memberListHook.appendChild(hook);
      });
    }

    // Build sculpted SVG circular wheel with all member names inside pie slices
    var svgNS = "http://www.w3.org/2000/svg";
    function svgEl(tag, attrs) {
      var el = document.createElementNS(svgNS, tag);
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
      return el;
    }

    // Clear previous layers while keeping <defs>
    Array.prototype.slice.call(wheelSvg.children).forEach(function (child) {
      if (child.tagName.toLowerCase() !== "defs") {
        child.remove();
      }
    });

    var cx = 230;
    var cy = 230;
    var rOuterBezel = 220;
    var rSliceOuter = 207;
    var rSliceInner = 60;
    var rTextMid = 128;
    var rStationDot = 194;
    var stepDeg = 360 / total;

    // 1. Sculpted metallic silver outer bezel ring
    wheelSvg.appendChild(svgEl("circle", {
      cx: cx, cy: cy, r: rOuterBezel,
      fill: "url(#wheelBezelGrad)",
      stroke: "#d2d8e0",
      "stroke-width": 1.2,
      filter: "url(#wheelDropShadow)"
    }));
    wheelSvg.appendChild(svgEl("circle", {
      cx: cx, cy: cy, r: rSliceOuter + 1,
      fill: "#dce2e8"
    }));

    // 2. Rotating slice rotor group
    var rotor = svgEl("g", { id: "wheel-rotor" });
    wheelSvg.appendChild(rotor);

    function slicePath(startDeg, endDeg, rIn, rOut) {
      var a1 = (startDeg * Math.PI) / 180;
      var a2 = (endDeg * Math.PI) / 180;
      var x1o = cx + Math.cos(a1) * rOut;
      var y1o = cy + Math.sin(a1) * rOut;
      var x2o = cx + Math.cos(a2) * rOut;
      var y2o = cy + Math.sin(a2) * rOut;
      var x2i = cx + Math.cos(a2) * rIn;
      var y2i = cy + Math.sin(a2) * rIn;
      var x1i = cx + Math.cos(a1) * rIn;
      var y1i = cy + Math.sin(a1) * rIn;
      var largeArc = endDeg - startDeg > 180 ? 1 : 0;
      return (
        "M " + x1o.toFixed(2) + " " + y1o.toFixed(2) +
        " A " + rOut + " " + rOut + " 0 " + largeArc + " 1 " + x2o.toFixed(2) + " " + y2o.toFixed(2) +
        " L " + x2i.toFixed(2) + " " + y2i.toFixed(2) +
        " A " + rIn + " " + rIn + " 0 " + largeArc + " 0 " + x1i.toFixed(2) + " " + y1i.toFixed(2) +
        " Z"
      );
    }

    var sliceItems = people.map(function (person, idx) {
      var baseDeg = idx * stepDeg;
      var pal = person.palette;
      var group = svgEl("g", {
        class: person.isLeader ? "wheel-slice is-leader" : "wheel-slice",
        role: "button",
        tabindex: "-1",
        "aria-label": person.name + ", " + person.role
      });

      var startDeg = baseDeg - stepDeg / 2;
      var endDeg = baseDeg + stepDeg / 2;
      var path = svgEl("path", {
        class: "wheel-slice-path",
        d: slicePath(startDeg, endDeg, rSliceInner, rSliceOuter),
        fill: pal.tint,
        stroke: "#ffffff",
        "stroke-width": 2
      });
      group.appendChild(path);

      // Colored anodized outer rim arc segment framing each slice's discipline
      var rRim = rSliceOuter + 3.5;
      var a1 = ((startDeg + 0.9) * Math.PI) / 180;
      var a2 = ((endDeg - 0.9) * Math.PI) / 180;
      var rimArc = svgEl("path", {
        class: "wheel-slice-rim",
        d:
          "M " + (cx + Math.cos(a1) * rRim).toFixed(2) + " " + (cy + Math.sin(a1) * rRim).toFixed(2) +
          " A " + rRim + " " + rRim + " 0 0 1 " +
          (cx + Math.cos(a2) * rRim).toFixed(2) + " " + (cy + Math.sin(a2) * rRim).toFixed(2),
        stroke: pal.accent,
        "stroke-width": 4,
        "stroke-opacity": 0.65,
        "stroke-linecap": "round"
      });
      group.appendChild(rimArc);

      // Discipline color station dot near outer rim
      var dotRad = (baseDeg * Math.PI) / 180;
      var dot = svgEl("circle", {
        class: "wheel-slice-dot",
        cx: (cx + Math.cos(dotRad) * rStationDot).toFixed(2),
        cy: (cy + Math.sin(dotRad) * rStationDot).toFixed(2),
        r: person.isLeader ? 3.9 : 3,
        fill: pal.accent
      });
      group.appendChild(dot);

      // Member name placed cleanly inside the wedge
      var displayName = String(person.name || "").toUpperCase();
      var fontSize = displayName.length >= 17 ? 13.5 : (displayName.length >= 14 ? 14.5 : 15.5);
      var labelGroup = svgEl("g", { class: "wheel-slice-label-wrap" });
      var label = svgEl("text", {
        class: "wheel-slice-label",
        x: cx + rTextMid,
        y: cy,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-size": fontSize,
        fill: pal.label
      });
      label.textContent = displayName;
      labelGroup.appendChild(label);
      group.appendChild(labelGroup);

      rotor.appendChild(group);

      return {
        group: group,
        path: path,
        rimArc: rimArc,
        dot: dot,
        labelGroup: labelGroup,
        label: label,
        palette: pal,
        baseDeg: baseDeg,
        isLeader: person.isLeader
      };
    });

    // 3. Subtle inner accent ring framing the center hub
    var hubOuterRing = svgEl("circle", {
      cx: cx, cy: cy, r: rSliceInner + 2,
      fill: "none", stroke: "#dce2e8", "stroke-width": 1.5
    });
    wheelSvg.appendChild(hubOuterRing);

    // 4. Stationary center medallion hub
    var hub = svgEl("g", { class: "wheel-hub" });
    hub.appendChild(svgEl("circle", {
      cx: cx, cy: cy, r: 54,
      fill: "url(#wheelHubGrad)",
      stroke: "#d3dae2",
      "stroke-width": 1.5,
      filter: "url(#hubDropShadow)"
    }));
    var hubAccentRing = svgEl("circle", {
      cx: cx, cy: cy, r: 47,
      fill: "none", stroke: "#3f5f80", "stroke-opacity": 0.45, "stroke-width": 1.6
    });
    hub.appendChild(hubAccentRing);

    var hubEyebrow = svgEl("text", {
      class: "wheel-hub-eyebrow",
      x: cx, y: cy - 23,
      "text-anchor": "middle", "dominant-baseline": "central"
    });
    hubEyebrow.textContent = data.teamName || "CYPHX";
    hub.appendChild(hubEyebrow);

    var hubIndex = svgEl("text", {
      class: "wheel-hub-index",
      x: cx, y: cy + 3,
      "text-anchor": "middle", "dominant-baseline": "central"
    });
    hubIndex.textContent = "01";
    hub.appendChild(hubIndex);

    var hubTotal = svgEl("text", {
      class: "wheel-hub-total",
      x: cx, y: cy + 25,
      "text-anchor": "middle", "dominant-baseline": "central"
    });
    hubTotal.textContent = "OF " + String(total).padStart(2, "0");
    hub.appendChild(hubTotal);

    wheelSvg.appendChild(hub);

    // 5. Sleek active pointer chevron perched at 3 o'clock pointing right into the active slice
    var pointer = svgEl("g", { class: "wheel-pointer", "aria-hidden": "true" });
    var pointerPath = svgEl("path", {
      d: "M 456 220 L 439 230 L 456 240 Q 453 230 456 220 Z",
      fill: "#0e1114",
      stroke: "#ffffff",
      "stroke-width": 1.5,
      "stroke-linejoin": "round"
    });
    pointer.appendChild(pointerPath);
    wheelSvg.appendChild(pointer);

    // Build quick-jump roster pills below the wheel
    var quickPills = [];
    if (quickNav) {
      quickNav.innerHTML = "";
      quickPills = people.map(function (person, idx) {
        var pill = createEl("button", "team-quick-pill");
        pill.type = "button";
        pill.style.setProperty("--pill-accent", person.palette.accent);
        var pillDot = createEl("span", "team-quick-pill-dot", getInitials(person.name, person.initials));
        pillDot.style.backgroundColor = person.palette.tint;
        pillDot.style.color = person.palette.accent;
        pill.appendChild(pillDot);
        var firstName = String(person.name || "").trim().split(/\s+/)[0] || person.name;
        pill.appendChild(createEl("span", "", firstName));
        pill.addEventListener("click", function () {
          spinToIndex(idx);
        });
        quickNav.appendChild(pill);
        return pill;
      });
    }

    // Wheel physics state
    var currentPos = 0;
    var targetPos = 0;
    var activeIndex = -1;
    var rafId = null;
    var isDragging = false;
    var dragStartAngle = 0;
    var dragStartPos = 0;
    var dragMovedDeg = 0;
    var lastDragAngle = 0;
    var lastMoveTime = 0;
    var dragVelocityDeg = 0;
    var wheelSnapTimer = null;
    var wheelAccum = 0;

    function wrapIndex(n) {
      return ((n % total) + total) % total;
    }

    function shortestDelta(index, pos) {
      var d = ((index - pos) % total + total) % total;
      if (d > total / 2) {
        d -= total;
      }
      return d;
    }

    function normalizeAngle180(deg) {
      return ((deg % 360) + 540) % 360 - 180;
    }

    function getPointerAngleDeg(clientX, clientY) {
      var rect = wheelSvg.getBoundingClientRect();
      var midX = rect.left + rect.width / 2;
      var midY = rect.top + rect.height / 2;
      return (Math.atan2(clientY - midY, clientX - midX) * 180) / Math.PI;
    }

    function renderSpotlight(idx, animate) {
      var person = people[idx];
      if (!person) {
        return;
      }

      spotlightCard.style.setProperty("--member-accent", person.palette.accent);
      spotlightCard.innerHTML = "";
      var inner = createEl("div", animate ? "spotlight-inner is-entering" : "spotlight-inner");

      var top = createEl("div", "spotlight-top");
      top.appendChild(createMemberPhotoSlot(person, "spotlight-photo", person.isLeader, true));

      var meta = createEl("div", "spotlight-meta");
      var badges = createEl("div", "spotlight-badges");
      badges.appendChild(
        createEl("span", person.isLeader ? "badge" : "badge badge-member", person.badge)
      );
      badges.appendChild(
        createEl(
          "span",
          "spotlight-counter",
          String(idx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0")
        )
      );
      meta.appendChild(badges);
      meta.appendChild(createEl("h3", "spotlight-name", person.name));
      if (person.role) {
        meta.appendChild(createEl("p", "spotlight-role", person.role));
      }
      top.appendChild(meta);
      inner.appendChild(top);

      var work = createEl("div", "spotlight-work");
      work.appendChild(createEl("span", "work-label", "Work done"));
      work.appendChild(createEl("p", "body-copy", person.workDone));
      inner.appendChild(work);

      if (!person.photo && person.photoHint) {
        inner.appendChild(createEl("p", "spotlight-photo-note", "Photo slot: " + person.photoHint));
      }

      spotlightCard.appendChild(inner);
    }

    function updateWheelVisuals() {
      var rotorDeg = -currentPos * stepDeg;
      rotor.setAttribute("transform", "rotate(" + rotorDeg.toFixed(2) + " " + cx + " " + cy + ")");

      var wrappedActive = wrapIndex(Math.round(currentPos));
      var activePal = people[wrappedActive].palette;
      var indexLabel = String(wrappedActive + 1).padStart(2, "0");

      hubIndex.textContent = indexLabel;
      hubTotal.setAttribute("fill", activePal.accent);
      hubAccentRing.setAttribute("stroke", activePal.accent);
      pointerPath.setAttribute("fill", activePal.accent);
      if (dialIndexEl) {
        dialIndexEl.textContent = indexLabel + " / " + String(total).padStart(2, "0");
        dialIndexEl.style.color = activePal.accent;
      }

      // Keep every name right-side up regardless of which side of the wheel it's on!
      sliceItems.forEach(function (item, idx) {
        var worldDeg = normalizeAngle180(item.baseDeg + rotorDeg);
        var flip = worldDeg > 90 || worldDeg <= -90;
        var labelTransform = "rotate(" + item.baseDeg.toFixed(2) + " " + cx + " " + cy + ")";
        if (flip) {
          labelTransform += " rotate(180 " + (cx + rTextMid) + " " + cy + ")";
        }
        item.labelGroup.setAttribute("transform", labelTransform);

        var isAct = idx === wrappedActive;
        item.group.classList.toggle("is-active", isAct);
        if (isAct) {
          item.path.setAttribute("fill", item.palette.grad);
          item.path.setAttribute("stroke", "#ffffff");
          item.rimArc.setAttribute("stroke-opacity", "1");
          item.rimArc.setAttribute("stroke-width", "5.5");
          item.label.setAttribute("fill", "#ffffff");
          item.dot.setAttribute("fill", "#ffffff");
          item.dot.setAttribute("r", "4");
        } else {
          item.path.setAttribute("fill", item.palette.tint);
          item.path.setAttribute("stroke", "#ffffff");
          item.rimArc.setAttribute("stroke-opacity", "0.58");
          item.rimArc.setAttribute("stroke-width", "3.5");
          item.label.setAttribute("fill", item.palette.label);
          item.dot.setAttribute("fill", item.palette.accent);
          item.dot.setAttribute("r", item.isLeader ? "3.8" : "2.8");
        }
      });

      if (wrappedActive !== activeIndex) {
        var shouldAnimate = activeIndex !== -1;
        activeIndex = wrappedActive;
        renderSpotlight(activeIndex, shouldAnimate);
        quickPills.forEach(function (pill, idx) {
          var act = idx === activeIndex;
          var pal = people[idx].palette;
          var dot = pill.querySelector(".team-quick-pill-dot");
          pill.classList.toggle("is-active", act);
          pill.setAttribute("aria-pressed", String(act));
          if (dot) {
            dot.style.backgroundColor = act ? pal.accent : pal.tint;
            dot.style.color = act ? "#ffffff" : pal.accent;
          }
        });
      }
    }

    function tick() {
      var diff = targetPos - currentPos;
      if (Math.abs(diff) < 0.0015 && !isDragging) {
        currentPos = targetPos;
        updateWheelVisuals();
        rafId = null;
        return;
      }
      if (!isDragging) {
        currentPos += diff * 0.14;
      }
      updateWheelVisuals();
      rafId = window.requestAnimationFrame(tick);
    }

    function ensureAnimating() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function spinToIndex(idx) {
      var d = shortestDelta(idx, Math.round(currentPos));
      targetPos = Math.round(currentPos) + d;
      ensureAnimating();
    }

    function stepBy(delta) {
      targetPos = Math.round(targetPos) + delta;
      ensureAnimating();
    }

    // Click any slice directly to spin it smoothly to the 3 o'clock active pointer
    sliceItems.forEach(function (item, idx) {
      item.group.addEventListener("click", function () {
        if (dragMovedDeg > 5) {
          return;
        }
        spinToIndex(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        stepBy(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stepBy(1);
      });
    }

    if (viewport) {
      // Mouse wheel scrolling directly over the wheel turns it notch by notch
      viewport.addEventListener(
        "wheel",
        function (e) {
          if (Math.abs(e.deltaY) < 1) {
            return;
          }
          e.preventDefault();

          var normalized = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
          wheelAccum += normalized;

          if (Math.abs(wheelAccum) >= 48) {
            var steps = wheelAccum > 0 ? 1 : -1;
            if (Math.abs(wheelAccum) >= 160) {
              steps = wheelAccum > 0 ? 2 : -2;
            }
            targetPos = Math.round(targetPos) + steps;
            wheelAccum = 0;
            ensureAnimating();
          } else {
            currentPos += normalized * 0.008;
            targetPos = currentPos;
            updateWheelVisuals();
          }

          window.clearTimeout(wheelSnapTimer);
          wheelSnapTimer = window.setTimeout(function () {
            wheelAccum = 0;
            targetPos = Math.round(targetPos);
            ensureAnimating();
          }, 110);
        },
        { passive: false }
      );

      // True circular angular drag (spin like a real turntable!)
      viewport.addEventListener("pointerdown", function (e) {
        if (e.button && e.button !== 0) {
          return;
        }
        isDragging = true;
        var a = getPointerAngleDeg(e.clientX, e.clientY);
        dragStartAngle = a;
        lastDragAngle = a;
        dragStartPos = currentPos;
        dragMovedDeg = 0;
        dragVelocityDeg = 0;
        lastMoveTime = performance.now();
        window.clearTimeout(wheelSnapTimer);
      });

      viewport.addEventListener("pointermove", function (e) {
        if (!isDragging) {
          return;
        }
        var a = getPointerAngleDeg(e.clientX, e.clientY);
        var frameDelta = normalizeAngle180(a - lastDragAngle);
        lastDragAngle = a;

        var now = performance.now();
        var dt = Math.max(8, now - lastMoveTime);
        dragVelocityDeg = frameDelta / dt;
        lastMoveTime = now;

        dragMovedDeg += Math.abs(frameDelta);
        if (dragMovedDeg > 5) {
          if (viewport.setPointerCapture) {
            try {
              viewport.setPointerCapture(e.pointerId);
            } catch (err) {
              // Ignore unsupported pointer capture
            }
          }
          currentPos -= frameDelta / stepDeg;
          targetPos = currentPos;
          updateWheelVisuals();
        }
      });

      function endDrag() {
        if (!isDragging) {
          return;
        }
        isDragging = false;
        if (dragMovedDeg > 5) {
          var flickSteps = Math.max(-2.4, Math.min(2.4, (-dragVelocityDeg * 140) / stepDeg));
          targetPos = Math.round(currentPos + flickSteps);
          ensureAnimating();
        }
        window.setTimeout(function () {
          dragMovedDeg = 0;
        }, 40);
      }

      viewport.addEventListener("pointerup", endDrag);
      viewport.addEventListener("pointercancel", endDrag);

      // Keyboard navigation when wheel is focused
      viewport.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          stepBy(-1);
        } else if (e.key === "Home") {
          e.preventDefault();
          spinToIndex(0);
        } else if (e.key === "End") {
          e.preventDefault();
          spinToIndex(total - 1);
        }
      });
    }

    // Initial render
    updateWheelVisuals();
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
      var hint = item.photoHint
        ? "Build photo slot — add " + item.photoHint
        : "Build photo slot — add image in team-photos/";
      card.appendChild(
        createPhotoSlot(
          item.photo,
          item.title || "Team working on project",
          "work-photo-slot",
          hint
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
    var hint = data.groupPhoto.photoHint
      ? "16:8 Whole Team Photo — add " + data.groupPhoto.photoHint
      : "16:8 Whole Team Photo Slot — add image in team-photos/";
    container.appendChild(
      createPhotoSlot(
        data.groupPhoto.photo,
        "Team CYPHX group photo",
        "group-photo-slot",
        hint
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
      setText("footer-tagline", data.footer.tagline);
      setText("footer-location", data.footer.location);
      setText("footer-email", data.footer.email);
      setText(
        "footer-note",
        "\u00A9 " + (data.footer.year || "2026") + " " + (data.footer.note || "CYPHX.")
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
