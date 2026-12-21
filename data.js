/**
 * ============================================================================
 * CYPHX — EDITABLE TEAM & PROJECT DATA
 * ============================================================================
 * Edit anything in this file (names, roles, work done, components, dimensions,
 * dates, photos, college name) and refresh index.html — no HTML changes needed.
 *
 * HOW TO ADD PHOTOS:
 *   1. Hero background (only behind "WE BUILD THINGS THAT FLY."):
 *      Set `heroBackgroundImage: "images/hero-bg.jpg"`
 *   2. Component, team member, work-in-progress, or group photos:
 *      Set `photo: "images/your-photo.jpg"` on any item.
 *      Leave `photo: ""` to show the clean placeholder slot.
 * ============================================================================
 */

window.CYPHX_DATA = {
  teamName: "CYPHX",
  collegeName: "[Your College Name]",
  heroTagline: "11 engineering students building a custom drone and a handheld air mouse from scratch.",

  // Optional background image ONLY for the HeroSection ("WE BUILD THINGS THAT FLY.")
  // Example: "images/hero-drone.jpg" — leave "" for the clean silver gradient.
  heroBackgroundImage: "",

  about: {
    whoWeAre:
      "We're CYPHX — a group of 11 students from [Your College Name] who spend way too many evenings in the lab soldering, 3D-printing, and debugging flight logs. None of us wanted to buy a pre-built kit, so we decided to design our own quadcopter and pair it with a custom gesture-controlled air mouse.",
    mission:
      "Build a reliable, hand-tuned drone and an intuitive air mouse that lets anyone steer or control interfaces with natural wrist movement — keeping everything open, lightweight, and actually fun to fly."
  },

  droneComponents: [
    {
      name: "Matek H743-WLITE",
      partName: "Flight Controller",
      dimensions: "[Add dimensions]",
      photo: "images/components/matek-h743-wlite.jpg",
      purpose: "STM32H743 autopilot running ArduPilot/PX4 with dual IMUs, barometer, and UARTs to keep the drone level."
    },
    {
      name: "Matek BEC12S-PRO 9-55V INPUT 5V/8V/12V-5A OUTPUT",
      partName: "Power Regulator / BEC",
      dimensions: "[Add dimensions]",
      photo: "images/components/matek-bec12s-pro.jpg",
      purpose: "Dedicated switching voltage regulator delivering clean 5V/8V/12V up to 5A for the Raspberry Pi 5 and onboard electronics."
    },
    {
      name: "MicoAir 50A 4in1 ESC",
      partName: "4-in-1 Electronic Speed Controller",
      dimensions: "[Add dimensions]",
      photo: "images/components/micoair-50a-esc.png",
      purpose: "50A four-channel ESC translating flight controller throttle signals into smooth, rapid motor RPM changes."
    },
    {
      name: "Raspberry Pi 5 Model with 4GB RAM",
      partName: "Companion Computer",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-5-4gb.png",
      purpose: "Onboard computer running navigation, mapping, and high-level mission logic."
    },
    {
      name: "Raspberry Pi Cam 3 Wide",
      partName: "Wide-Angle Vision Sensor",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-cam-3-wide.jpg",
      purpose: "120° wide-angle onboard camera capturing clear visual feeds for navigation and detection."
    },
    {
      name: "Raspberry Pi AI HAT+ 13 TOPS",
      partName: "Edge AI Accelerator",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-ai-hat.png",
      purpose: "13 TOPS neural accelerator running real-time onboard AI inference without bogging down the CPU."
    },
    {
      name: "Raspberry Pi 5 Active Cooler",
      partName: "Thermal Management",
      dimensions: "[Add dimensions]",
      photo: "images/components/rpi-5-cooler.jpg",
      purpose: "Aluminum heatsink and PWM blower fan keeping the Raspberry Pi 5 cool under sustained AI workloads."
    },
    {
      name: "STL-27L 360° DTOF LIDAR Sensor",
      partName: "360° Planar Laser Scanner",
      dimensions: "[Add dimensions]",
      photo: "images/components/stl-27l-lidar.jpg",
      purpose: "360-degree DTOF laser scanner providing real-time indoor 2D SLAM mapping and obstacle avoidance."
    },
    {
      name: "Optical Flow + Downward ToF Sensor (MicoAir MTF-01)",
      partName: "Position & Altitude Hold Sensor",
      dimensions: "[Add dimensions]",
      photo: "images/components/micoair-mtf-01.webp",
      purpose: "Downward optical flow camera paired with a ToF rangefinder for stable GPS-denied hover and altitude hold."
    },
    {
      name: "Dedicated Wi-Fi 6 Dual-Band Router (Offline Local LAN)",
      partName: "Offline Telemetry & Video Link",
      dimensions: "[Add dimensions]",
      photo: "images/components/wifi6-router.jpg",
      purpose: "Creates a dedicated offline 5 GHz local LAN to stream live camera feeds and 2D maps to the ground station."
    },
    {
      name: "Custom 5inch Unibody Cinewhoop Frame (3D-Printed PETG-CF)",
      partName: "Airframe Chassis",
      dimensions: "[Add dimensions]",
      photo: "images/components/cinewhoop-frame.png",
      purpose: "In-house designed carbon-reinforced PETG unibody frame with integrated 360-degree propeller guards."
    },
    {
      name: "Emax ECOII-2306-1700KV",
      partName: "Brushless Propulsion Motors (×4)",
      dimensions: "[Add dimensions]",
      photo: "images/components/emax-eco2-2306.jpg",
      purpose: "High-torque 1700KV brushless motors tuned for efficient 6S hover endurance and responsive thrust."
    },
    {
      name: "microSD",
      partName: "Onboard OS & Flight Logging Storage",
      dimensions: "[Add dimensions]",
      photo: "images/components/microsd.jpg",
      purpose: "High-speed storage card holding the Raspberry Pi OS, AI models, and onboard flight/sensor logs."
    },
    {
      name: "Battery Pack 6S1P",
      partName: "Main Flight Power Pack",
      dimensions: "[Add dimensions]",
      photo: "images/components/battery-6s1p.jpg",
      purpose: "6S1P high-capacity battery pack supplying 21.6V nominal power for extended autonomous flight."
    }
  ],

  airMouse: {
    title: "How the Air Mouse Works",
    description:
      "Instead of pushing a mouse across a desk, you hold this in mid-air. Inside the graphite shell sits a 6-axis IMU (gyroscope + accelerometer) wired to a low-power wireless microcontroller. Tilt or flick your wrist and the sensor tracks angular velocity in real time, translating motion into smooth cursor movement or flight commands. Two tactile steel-blue buttons handle left/right clicks, the center wheel scrolls, and the front status LED lets you know the moment it pairs.",
    specs: [
      "6-axis IMU motion tracking",
      "Dual tactile click switches + scroll wheel",
      "2.4 GHz low-latency wireless link",
      "USB-C rechargeable Li-Po cell"
    ]
  },

  progressLog: [
    {
      date: "Aug 2026",
      phase: "Kickoff",
      status: "done",
      entry: "Got the 11 of us together, sketched the first drone frame on a whiteboard, and ordered our initial batch of motors and sensors."
    },
    {
      date: "Sep 2026",
      phase: "Air Mouse v1",
      status: "done",
      entry: "3D-printed the first air mouse shell and got basic IMU cursor movement working over USB on a breadboard."
    },
    {
      date: "Oct 2026",
      phase: "First Hover",
      status: "done",
      entry: "Assembled the quadcopter frame, wired up the PDB and ESCs, and ran our first tethered hover test in the courtyard."
    },
    {
      date: "Nov 2026",
      phase: "Wireless & PID",
      status: "done",
      entry: "Switched the air mouse to wireless, tuned PID loops on the flight controller, and ironed out gyro drift."
    },
    {
      date: "Dec 2026",
      phase: "Outdoor Flight",
      status: "done",
      entry: "Mounted the GPS module and camera, cleaned up the wiring harness, and logged our first steady outdoor flights."
    },
    {
      date: "Next",
      phase: "Up Next",
      status: "next",
      entry: "Full outdoor range testing, pairing the air mouse directly with our ground station UI, and final demo day prep."
    }
  ],

  leader: {
    name: "Noah Cherian Jacob",
    role: "Overall team leadership and system integration",
    badge: "TEAM LEADER",
    photo: "",
    workDone:
      "Led the team through planning, build milestones, and full system integration — connecting the airframe, flight stack, companion computer, and ground station into one working drone."
  },

  members: [
    {
      name: "Navaneeth Thushar",
      role: "Airframe, motors, 3D design and power",
      photo: "",
      workDone:
        "Designed the custom 5-inch unibody PETG-CF cinewhoop frame in CAD, sized the 2306 motors and 6S1P battery pack, and handled the power distribution layout."
    },
    {
      name: "Abhijith Santhosh",
      role: "Flight-controller firmware, motor filtering and PID",
      photo: "",
      workDone:
        "Configured the Matek H743-WLITE firmware, tuned notch and motor filtering, and dialed in PID loops for stable indoor flight."
    },
    {
      name: "Adithyakrishnan PK",
      role: "EKF3 sensor fusion and safety failsafes",
      photo: "",
      workDone:
        "Tuned EKF3 sensor fusion combining IMU, optical flow, and ToF data for GPS-denied flight, and set up battery and link safety failsafes."
    },
    {
      name: "Amina Sidhyc",
      role: "ROS 2 architecture, maze exploration and autonomy",
      photo: "",
      workDone:
        "Built the ROS 2 node architecture and autonomous maze exploration logic so the drone can navigate corridors and exit safely."
    },
    {
      name: "Abin Abraham",
      role: "Companion computer, LiDAR SLAM and grid mapping",
      photo: "",
      workDone:
        "Set up the Raspberry Pi 5 companion computer and integrated the STL-27L 360° LiDAR for real-time SLAM and 2D occupancy grid mapping."
    },
    {
      name: "Albin Jojo",
      role: "Computer vision and AI-based survivor detection",
      photo: "",
      workDone:
        "Deployed real-time survivor detection models on the Raspberry Pi AI HAT+ (13 TOPS) using the wide-angle Raspberry Pi Cam 3 feed."
    },
    {
      name: "Niz Maria Roy",
      role: "Offline networking and QoS",
      photo: "",
      workDone:
        "Configured the dedicated offline Wi-Fi 6 dual-band LAN and QoS rules so telemetry, maps, and video stay reliable without internet."
    },
    {
      name: "Mohith M Nair",
      role: "Video streaming and map synchronisation",
      photo: "",
      workDone:
        "Built the low-latency live video stream pipeline and kept the onboard 2D occupancy map synchronized with the ground station."
    },
    {
      name: "Sourav M Nair",
      role: "Ground Control Station",
      photo: "",
      workDone:
        "Developed the Ground Control Station interface displaying live telemetry, camera feed, survivor alerts, and the real-time 2D map."
    }
  ],

  // Extra space between team members and group photo for behind-the-scenes build photos
  workPhotos: [
    {
      photo: "",
      title: "Frame Assembly & Soldering",
      caption: "Late-evening PDB soldering and ESC bench checks in the lab."
    },
    {
      photo: "",
      title: "3D Printing & CAD Iterations",
      caption: "Test-fitting the air mouse shell and prop guard tolerances."
    },
    {
      photo: "",
      title: "PID Tuning & Bench Tests",
      caption: "Checking gyro response and motor balance before our first hover."
    },
    {
      photo: "",
      title: "Courtyard Flight Trials",
      caption: "Outdoor hover stability and air mouse link range checks."
    }
  ],

  groupPhoto: {
    photo: "",
    caption: "CYPHX — all 11 of us after a long evening in the lab."
  },

  footer: {
    note: "Hand-built by Team CYPHX at [Your College Name].",
    year: "2026"
  }
};
