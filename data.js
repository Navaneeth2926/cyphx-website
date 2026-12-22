/**
 * ============================================================================
 * CYPHX — EDITABLE PLATFORM & TEAM DATA
 * ============================================================================
 * Edit anything in this file (names, roles, work done, components, dimensions,
 * dates, photos, college name) and refresh index.html — no HTML changes needed.
 *
 * HOW TO ADD PHOTOS:
 *   1. Hero background (only behind "WE BUILD THINGS THAT FLY."):
 *      Set `heroBackgroundImage: "images/hero-bg.jpg"`
 *   2. Drone component photos:
 *      Stored locally in `images/components/` and wired below.
 *   3. Team member, work-in-action, and group photos:
 *      Drop your photos into `team-photos/` (see `team-photos/README.md`),
 *      then set `photo: "team-photos/filename.jpg"` on that entry.
 *      Leave `photo: ""` to show the member's monogram initials card.
 * ============================================================================
 */

window.CYPHX_DATA = {
  teamName: "CYPHX",
  collegeName: "[Your College Name]",
  heroBadge: "AUTONOMOUS UAV & HUMAN-INTERFACE ENGINEERING",
  heroTagline:
    "Ten engineers developing a custom GPS-denied autonomous quadcopter and a wireless gesture-controlled air mouse — designed, integrated, and validated in-house.",

  // Optional background image ONLY for HeroSection ("WE BUILD THINGS THAT FLY.")
  // Leave "" for the clean silver gradient.
  heroBackgroundImage: "images/hero-bg.jpg",

  heroMetrics: [
    { value: "10", label: "Core Engineers" },
    { value: "14", label: "Hardware Subsystems" },
    { value: "360°", label: "DTOF LiDAR Mapping" },
    { value: "13 TOPS", label: "Onboard Edge AI" },
    { value: "6S1P", label: "High-Endurance Power" }
  ],

  about: {
    whoWeAre:
      "CYPHX is a multidisciplinary engineering team based at [Your College Name], organized across airframe fabrication, flight-control firmware, autonomous navigation, computer vision, and offline networking. Every subsystem is engineered and integrated internally to deliver reliable indoor performance without reliance on ready-to-fly commercial frames.",
    mission:
      "Deliver a compact, autonomous unmanned aerial platform paired with an intuitive handheld air mouse — uniting GPS-denied perception, edge AI inference, and low-latency ground control into one dependable field-ready system.",
    capabilities: [
      {
        code: "01",
        title: "Autonomous Indoor Flight",
        description:
          "EKF3 sensor fusion combining 360° DTOF LiDAR, optical flow, and downward ToF ranging for GPS-denied corridor navigation and stability."
      },
      {
        code: "02",
        title: "Onboard Edge AI",
        description:
          "Real-time visual detection accelerated on a 13 TOPS Hailo-8L neural processor paired with a 120° wide-angle global vision feed."
      },
      {
        code: "03",
        title: "Offline Control Architecture",
        description:
          "Dedicated Wi-Fi 6 local LAN with QoS prioritization keeping live telemetry, video, and 2D occupancy maps synchronized without internet."
      }
    ]
  },

  droneComponents: [
    {
      name: "Matek H743-WLITE",
      partName: "Flight Controller",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/matek-h743-wlite.jpg",
      purpose:
        "STM32H743 autopilot running ArduPilot/PX4 with dual IMUs, barometer, and multi-UART routing for precision attitude stabilization."
    },
    {
      name: "Matek BEC12S-PRO 9-55V INPUT 5V/8V/12V-5A OUTPUT",
      partName: "Power Regulator / BEC",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/matek-bec12s-pro.jpg",
      purpose:
        "High-voltage switching regulator delivering clean 5V/8V/12V rails up to 5A for the companion computer and sensor bus."
    },
    {
      name: "MicoAir 50A 4in1 ESC",
      partName: "4-in-1 Electronic Speed Controller",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/micoair-50a-esc.png",
      purpose:
        "50A four-channel controller translating flight-controller commands into smooth, low-latency brushless motor RPM modulation."
    },
    {
      name: "Raspberry Pi 5 Model with 4GB RAM",
      partName: "Companion Computer",
      category: "autonomy",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-5-4gb.png",
      purpose:
        "Primary onboard compute node hosting ROS 2 navigation, SLAM mapping, mission coordination, and telemetry publishing."
    },
    {
      name: "Raspberry Pi Cam 3 Wide",
      partName: "Wide-Angle Vision Sensor",
      category: "autonomy",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-cam-3-wide.webp",
      purpose:
        "120° wide-angle imaging sensor supplying low-latency visual streams for real-time inspection and target detection."
    },
    {
      name: "Raspberry Pi AI HAT+ 13 TOPS",
      partName: "Edge AI Accelerator",
      category: "autonomy",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-ai-hat.png",
      purpose:
        "Dedicated 13 TOPS neural accelerator executing real-time onboard inference while preserving main CPU headroom."
    },
    {
      name: "Raspberry Pi 5 Active Cooler",
      partName: "Thermal Management",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-5-cooler.jpg",
      purpose:
        "Anodized heatsink and PWM blower assembly maintaining steady operating temperatures during sustained AI inference."
    },
    {
      name: "STL-27L 360° DTOF LIDAR Sensor",
      partName: "360° Planar Laser Scanner",
      category: "autonomy",
      dimensions: "[Add dimensions]",
      photo: "images/components/stl-27l-lidar.jpg",
      purpose:
        "High-frequency DTOF planar scanner generating real-time 360° range data for indoor 2D SLAM and obstacle avoidance."
    },
    {
      name: "Optical Flow + Downward ToF Sensor (MicoAir MTF-01)",
      partName: "Position & Altitude Hold Sensor",
      category: "autonomy",
      dimensions: "[Add dimensions]",
      photo: "images/components/micoair-mtf-01.webp",
      purpose:
        "Integrated optical flow camera and ToF rangefinder enabling drift-free position and altitude hold without GPS."
    },
    {
      name: "Dedicated Wi-Fi 6 Dual-Band Router (Offline Local LAN)",
      partName: "Offline Telemetry & Video Link",
      category: "comms",
      dimensions: "[Add dimensions]",
      photo: "images/components/wifi6-router.jpg",
      purpose:
        "Isolated dual-band 5 GHz local network transporting live video streams, telemetry, and 2D occupancy maps to the GCS."
    },
    {
      name: "Custom 5inch Unibody Cinewhoop Frame (3D-Printed PETG-CF)",
      partName: "Airframe Chassis",
      category: "comms",
      dimensions: "[Add dimensions]",
      photo: "images/components/cinewhoop-frame.png",
      purpose:
        "Custom carbon-fiber-reinforced PETG unibody chassis featuring integrated 360° shrouded propeller guards for indoor safety."
    },
    {
      name: "Emax ECOII-2306-1700KV",
      partName: "Brushless Propulsion Motors (×4)",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/emax-eco2-2306.jpg",
      purpose:
        "High-torque 1700KV brushless propulsion motors matched to 6S operation for efficient hover endurance and rapid response."
    },
    {
      name: "microSD",
      partName: "Onboard OS & Flight Logging Storage",
      category: "comms",
      dimensions: "[Add dimensions]",
      photo: "images/components/microsd.jpg",
      purpose:
        "High-endurance removable flash storage hosting the operating system, edge AI model weights, and structured flight logs."
    },
    {
      name: "Battery Pack 6S1P",
      partName: "Main Flight Power Pack",
      category: "flight",
      dimensions: "[Add dimensions]",
      photo: "images/components/battery-6s1p.jpg",
      purpose:
        "6S1P high-capacity lithium pack delivering 21.6V nominal power for extended autonomous mission endurance."
    }
  ],

  airMouse: {
    title: "Precision Wireless Air Mouse",
    description:
      "Designed for natural, surface-free control of ground interfaces and operator workflows. Inside the matte graphite enclosure sits a 6-axis IMU (gyroscope and accelerometer) coupled to a low-power wireless microcontroller that filters jitter and maps angular velocity into responsive pointer commands. Dual tactile steel-blue switches, a machined scroll wheel, and a front status indicator complete the ergonomic handheld form factor.",
    specs: [
      { label: "Sensing", value: "6-Axis IMU (Gyro + Accel)" },
      { label: "Controls", value: "Dual Tactile + Scroll Wheel" },
      { label: "Connectivity", value: "2.4 GHz Low-Latency Link" },
      { label: "Power", value: "USB-C Rechargeable Li-Po" }
    ]
  },

  progressLog: [
    {
      date: "Aug 2026",
      phase: "Architecture",
      status: "done",
      entry:
        "Defined system requirements, finalized subsystem allocations across the 10-person team, and initiated core component procurement."
    },
    {
      date: "Sep 2026",
      phase: "Air Mouse v1",
      status: "done",
      entry:
        "Completed the initial 3D-printed air mouse enclosure and validated 6-axis IMU cursor tracking over wired bench telemetry."
    },
    {
      date: "Oct 2026",
      phase: "First Hover",
      status: "done",
      entry:
        "Assembled the custom airframe, integrated power distribution and ESC rails, and completed initial tethered hover verification."
    },
    {
      date: "Nov 2026",
      phase: "Wireless & PID",
      status: "done",
      entry:
        "Transitioned the air mouse to wireless operation, refined flight-controller notch filtering, and tuned PID attitude loops."
    },
    {
      date: "Dec 2026",
      phase: "Sensor Integration",
      status: "done",
      entry:
        "Integrated the STL-27L 360° LiDAR, downward optical flow/ToF sensor, and wide-angle camera for indoor navigation trials."
    },
    {
      date: "Next",
      phase: "Upcoming",
      status: "next",
      entry:
        "End-to-end autonomous mission validation, full local LAN stress testing with the Ground Control Station, and demonstration readiness."
    }
  ],

  leader: {
    name: "Noah Cherian Jacob",
    initials: "NCJ",
    role: "Overall team leadership and system integration",
    badge: "TEAM LEADER",
    photo: "", // "team-photos/noah-cherian-jacob.jpg"
    photoHint: "team-photos/noah-cherian-jacob.jpg",
    workDone:
      "Directed project milestones, subsystem coordination, and full-stack integration — unifying the custom airframe, autopilot stack, companion compute node, and Ground Control Station into one cohesive platform."
  },

  members: [
    {
      name: "Navaneeth Thushar",
      initials: "NT",
      role: "Airframe, motors, 3D design and power",
      photo: "", // "team-photos/navaneeth-thushar.jpg"
      photoHint: "team-photos/navaneeth-thushar.jpg",
      workDone:
        "Engineered the custom 5-inch unibody PETG-CF cinewhoop frame in CAD, sized the 2306 propulsion motors and 6S1P battery pack, and designed the onboard power architecture."
    },
    {
      name: "Abhijith Santhosh",
      initials: "AS",
      role: "Flight-controller firmware, motor filtering and PID",
      photo: "", // "team-photos/abhijith-santhosh.jpg"
      photoHint: "team-photos/abhijith-santhosh.jpg",
      workDone:
        "Configured the Matek H743-WLITE autopilot firmware, implemented harmonic notch and motor filtering, and tuned PID loops for stable indoor hover."
    },
    {
      name: "Adithyakrishnan PK",
      initials: "AP",
      role: "EKF3 sensor fusion and safety failsafes",
      photo: "", // "team-photos/adithyakrishnan-pk.jpg"
      photoHint: "team-photos/adithyakrishnan-pk.jpg",
      workDone:
        "Calibrated EKF3 sensor fusion across IMU, optical flow, and downward ToF sensors for GPS-denied flight, and engineered battery and link failsafe protocols."
    },
    {
      name: "Amina Sidhyc",
      initials: "AS",
      role: "ROS 2 architecture, maze exploration and autonomy",
      photo: "", // "team-photos/amina-sidhyc.jpg"
      photoHint: "team-photos/amina-sidhyc.jpg",
      workDone:
        "Architected the ROS 2 autonomy stack and corridor exploration planners enabling reliable navigation and safe exit within enclosed environments."
    },
    {
      name: "Abin Abraham",
      initials: "AA",
      role: "Companion computer, LiDAR SLAM and grid mapping",
      photo: "", // "team-photos/abin-abraham.jpg"
      photoHint: "team-photos/abin-abraham.jpg",
      workDone:
        "Commissioned the Raspberry Pi 5 companion computer and integrated the STL-27L 360° LiDAR pipeline for real-time SLAM and 2D occupancy grid generation."
    },
    {
      name: "Albin Jojo",
      initials: "AJ",
      role: "Computer vision and AI-based survivor detection",
      photo: "", // "team-photos/albin-jojo.jpg"
      photoHint: "team-photos/albin-jojo.jpg",
      workDone:
        "Deployed real-time detection models on the Raspberry Pi AI HAT+ (13 TOPS) processing live wide-angle video from the Raspberry Pi Cam 3."
    },
    {
      name: "Niz Maria Roy",
      initials: "NR",
      role: "Offline networking and QoS",
      photo: "", // "team-photos/niz-maria-roy.jpg"
      photoHint: "team-photos/niz-maria-roy.jpg",
      workDone:
        "Configured the dedicated offline Wi-Fi 6 dual-band LAN and QoS traffic policies to preserve telemetry, map, and video reliability without internet access."
    },
    {
      name: "Mohith M Nair",
      initials: "MN",
      role: "Video streaming and map synchronisation",
      photo: "", // "team-photos/mohith-m-nair.jpg"
      photoHint: "team-photos/mohith-m-nair.jpg",
      workDone:
        "Developed the low-latency onboard video streaming pipeline and synchronized live 2D occupancy maps cleanly with the ground station."
    },
    {
      name: "Sourav M Nair",
      initials: "SN",
      role: "Ground Control Station",
      photo: "", // "team-photos/sourav-m-nair.jpg"
      photoHint: "team-photos/sourav-m-nair.jpg",
      workDone:
        "Built the Ground Control Station interface unifying live aircraft telemetry, video feeds, detection alerts, and real-time 2D mapping."
    }
  ],

  workPhotos: [
    {
      photo: "", // "team-photos/work-1.jpg"
      photoHint: "team-photos/work-1.jpg",
      title: "Airframe Assembly & Power Integration",
      caption: "Bench wiring, power rail verification, and ESC harness integration."
    },
    {
      photo: "", // "team-photos/work-2.jpg"
      photoHint: "team-photos/work-2.jpg",
      title: "Additive Manufacturing & CAD",
      caption: "Iterative PETG-CF chassis prints and air mouse ergonomic enclosure checks."
    },
    {
      photo: "", // "team-photos/work-3.jpg"
      photoHint: "team-photos/work-3.jpg",
      title: "Avionics & PID Calibration",
      caption: "Sensor fusion diagnostics, notch-filter sweeps, and tethered attitude tests."
    },
    {
      photo: "", // "team-photos/work-4.jpg"
      photoHint: "team-photos/work-4.jpg",
      title: "Field Validation Trials",
      caption: "Indoor mapping runs, offline LAN throughput checks, and air mouse pairing."
    }
  ],

  groupPhoto: {
    photo: "", // "team-photos/group-photo.jpg"
    photoHint: "team-photos/group-photo.jpg",
    caption: "CYPHX Engineering Team — complete 10-member project crew."
  },

  footer: {
    tagline:
      "Autonomous UAV & Human-Interface Engineering Team developing GPS-denied aerial robotics and precision wireless control hardware.",
    location: "[Your College Name]",
    email: "contact@cyphx.example",
    note: "CYPHX Engineering.",
    year: "2026"
  }
};
