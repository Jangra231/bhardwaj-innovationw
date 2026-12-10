import { ProductDetail } from "../types";
export const PRODUCTS_DATA: ProductDetail[] = [
  // --- HARDWARE SECTION (6 Products) ---
 {
  id: "bj10-4g-smart-vehicle-tracker",
  pamphletUrl: "/pamphlets/J10.pdf",
  category: "Hardware",
  title: "BJ10 – 4G Smart Vehicle Tracker",
  shortDesc:
    "Compact 4G GPS vehicle tracker with real-time tracking, Bluetooth 5.1 connectivity, ignition detection, and advanced fleet monitoring capabilities.",

  longDesc:
    "The BJ10 4G Smart Vehicle Tracker is a compact and reliable GPS tracking solution designed for cars, commercial vehicles, scooters, and motorcycles. Featuring an internal GPS and cellular antenna, it supports 4G LTE communication, accurate positioning, and continuous vehicle monitoring. With a 9–100V DC operating range, digital input for ignition detection, digital output for relay control, and Bluetooth 5.1 connectivity, the device offers flexible tracking and vehicle management capabilities. It also supports additional BLE sensors, fuel theft detection, virtual ACC detection, and TPMS integration, making it suitable for modern fleet and asset monitoring applications.",

  // Same product image from pamphlet
  image:
    "/media/J10.jpeg",

  // Same GIF link
   gifUrl: "/media/gps-tracking-demo.gif",

    // Keep the same working video link
    videoUrl: "/media/realtime-tracking.mp4",

    // Keep the same working gallery links
    gallery: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=1000",
    ],

  features: [
    "4G LTE network communication",
    "Real-time GPS vehicle tracking",
    "Compact design with internal GPS and cellular antennas",
    "Bluetooth 5.1 connectivity",
    "Virtual ACC detection without additional ignition wiring",
    "Fuel theft detection and instant alerts",
    "Additional BLE sensor support",
    "TPMS integration for tire pressure and temperature monitoring",
    "Digital output for remote power-off relay control",
    "Digital input for ignition detection",
    "4000-packet offline data storage",
    "Main power cut and tamper alerts",
  ],

  specifications: {
    "Communication Network": "GSM / GPRS / 4G LTE",
    "LTE Frequency": "TDD LTE: B34, B38, B39, B40, B41",
    "GPS Frequency": "GPS L1: 1575.42 MHz",
    "Positioning Accuracy": "6–10 m (5 m CEP)",
    "Tracking Sensitivity": "-162 dBm",
    "Acquisition Sensitivity": "-148 dBm",
    "Cold Start": "Average < 35 seconds",
    "Hot Start": "Average < 2 seconds",
    "Input Voltage": "9–100V DC",
    Battery: "60 mAh, 3.6V Rechargeable Li-poly Battery",
    "Operating Current": "Active < 30 mA @ 12V DC",
    "Battery Protection": "200V Reverse Connection Protection",
    "Working Modes": "Motion & Static Auto-Switch",
    SIM: "Micro-SIM",
    Bluetooth: "Bluetooth 5.1",
    "I/O Interface": "1 Digital Output (Relay), 1 Digital Input (Ignition)",
    "Data Storage": "4000-Packet Offline Storage Capacity",
    Connector: "4-PIN",
    Antenna: "Internal GNSS Ceramic Antenna & 4G Antenna",
    "LED Indication": "Cellular (Red), GNSS (Green)",
    "Tamper Protection": "Main Power Cut Alarm",
    Dimensions: "75 × 40 × 13 mm",
    Weight: "45 g",
    "IP Rating": "IPX5",
    Approval: "ARAI Approved",
  },

  applications: [
    "Car Tracking",
    "Scooter and Motorcycle Tracking",
    "Fleet Tracking",
    "Car Rental Management",
    "Commercial Vehicle Monitoring",
    "Asset and Environmental Monitoring",
    "Fuel Monitoring",
    "Vehicle Safety and Security",
  ],
},
 {
  id: "2g-basic-gps-vehicle-tracker",
  pamphletUrl: "/pamphlets/2GBasic.pdf",
  category: "Hardware",
  title: "2G Basic GPS Vehicle Tracker",

  shortDesc:
    "Reliable and compact 2G GPS vehicle tracking solution featuring real-time location monitoring, remote engine control, route history playback, and geofence alerts.",

  longDesc:
    "The 2G Basic GPS Vehicle Tracker is a reliable and compact solution designed for real-time vehicle monitoring. It delivers accurate location tracking, wide voltage support, and seamless connectivity over 2G GSM/GPRS networks. The device supports remote engine control, route history playback, geofence alerts, and driving behaviour monitoring, helping fleet operators improve vehicle security, operational control, and transportation efficiency.",

  // Existing image link retained
  image:
    "/media/2g.jpeg",

  // Existing GIF link retained
  gifUrl: "/media/gps-tracker-anim.gif",

  // Existing video link retained
  videoUrl: "/media/track-everything.mp4",

  // Existing gallery links retained
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],

  features: [
    "2G GSM/GPRS Network Connectivity",
    "Real-Time GPS Tracking",
    "Remote Engine Control",
    "Route History Playback",
    "Geofence Entry and Exit Alerts",
    "Driving Behaviour Monitoring",
    "Speeding Detection",
    "Harsh Braking Monitoring",
    "Idling Monitoring",
    "4000-Packet Offline Data Storage",
    "Main Power Cut Alarm",
  ],

  specifications: {
    "Positioning System": "GPS L1 with AGPS (50 Channels)",
    "GPS Frequency": "1575.42 MHz",
    "Tracking Sensitivity": "-162 dBm",
    "Position Sensitivity": "-148 dBm",
    "Cold Start": "Average < 35 seconds",
    "Hot Start": "Average < 5 seconds",

    "Communication Network": "GSM/GPRS",
    "Network Frequency": "850, 900, 1800, 1900 MHz",

    Battery: "60 mAh, 3.6V Rechargeable Li-poly Battery",
    "Input Voltage": "+3.6V DC",
    "Working Mode": "Motion & Static Switch",

    SIM: "Micro-SIM",
    "I/O Interface": "1 Digital Output (RELAY)",
    "Data Storage": "4000-Packet Offline Storage Capacity",
    Connector: "4 PIN",
    Antenna: "Internal GNSS Ceramic Antenna & 4G Antenna",
    "Tamper Protection": "Main Power Cut Alarm",

    Dimensions: "D5 × W45 × H45 mm",
    Weight: "45 g",
  },

  applications: [
    "Logistics & Transport",
    "Fleet Management",
    "School Transport",
  ],
},
   

{
  id: "bg50-4g-obd-vehicle-tracker",
  pamphletUrl: "/pamphlets/4GOBD.pdf",
  category: "Hardware",
  title: "BG50 4G OBD Vehicle Tracker",
  shortDesc: "A plug-and-play OBD vehicle tracker designed for real-time vehicle monitoring, GPS positioning, geofence alerts, and vehicle security.",
  longDesc: "The BG50 OBD GPS Tracker is a plug-and-play telematics device that connects directly to a vehicle's OBD port without requiring complex wiring or professional installation. It supports GPS, GLONASS, GALILEO and LBS positioning, vehicle movement alerts, over-speed alerts, geofencing, voice monitoring, vehicle battery detection and power supply disconnection alerts.",
  image: "/media/OBD.jpg",
  gifUrl: "/media/gps-tracker-anim.gif",
  videoUrl: "/media/track-everything.mp4",
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],
  features: [
    "Plug-and-Play Installation through the vehicle's OBD port",
    "Real-Time GPS Tracking",
    "GPS, GLONASS, GALILEO and LBS Positioning",
    "Geofence Entry and Exit Alerts",
    "Over-Speed Alerts",
    "Vehicle Movement Alerts",
    "Voice Monitoring",
    "Vehicle Battery Detection",
    "Power Supply Disconnection Alerts",
    "Engine Diagnostics",
  ],
  specifications: {
    "Positioning System": "GPS, GLONASS, GALILEO, LBS",
    "Frequency": "L1",
    "Positioning Accuracy": "<2.5m CEP",
    "Tracking Sensitivity": "-165 dBm",
    "Acquisition Sensitivity": "-148 dBm",
    "Cold Start": "Average <30 seconds",
    "Hot Start": "Average <1 second",
    "Communication Network": "GSM",
    "Network Frequency": "Dual-band 900/1800 & 850/1900 MHz",
    "Battery": "50mAh / 3.7V Industrial-grade Li-Polymer",
    "Input Voltage": "9–36V DC",
    "Connector": "OBD Port",
    "SIM": "Nano-SIM",
    "Data Storage": "32 + 32 Mb",
    "Dimensions": "45.0 × 22.5 × 30.0 mm",
    "Weight": "30 g",
    "Operating Temperature": "-20°C to +70°C",
    "Operating Humidity": "5%–95% (non-condensing)",
    "Voice Monitoring Range": "<5 metres",
    "Sensors": "Accelerometer",
    "Ignition Detection": "External Power Voltage",
  },
  applications: [
    "Corporate Cars",
    "Rental Vehicles",
    "Stolen Vehicle Recovery",
  ],
},
{
  id: "blt53-4g-rechargeable-magnet-tracker",
  pamphletUrl: "/pamphlets/Magnet.pdf",
  category: "Hardware",
  title: "BLT53 4G Rechargeable Magnet Tracker",
  shortDesc: "A rugged IP68 rechargeable GPS tracker featuring 4G LTE connectivity, GPS/LBS/Wi-Fi positioning, magnetic mounting, and light-sensing tamper detection.",
  longDesc: "The BLT53 4G LTE GPS Tracker is a rugged IP68 device designed for reliable asset monitoring. It combines GPS, LBS, and Wi-Fi positioning with 4G LTE connectivity. Its 5800mAh rechargeable battery supports 10W fast charging, while magnetic and adhesive mounting options provide secure installation. It also features light-sensing tamper detection and onboard temperature monitoring.",
  image: "/media/Magnet.jpg",
  gifUrl: "/media/gps-tracker-anim.gif",
  videoUrl: "/media/track-everything.mp4",
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],
  features: [
    "4G LTE Network Connectivity",
    "GPS, LBS and Wi-Fi Positioning",
    "5800mAh Rechargeable Battery",
    "10W Type-C Fast Charging",
    "Magnetic and 3M Adhesive Mounting",
    "Geofence Alerts",
    "Light-Sensing Tamper Detection",
    "IP68 Water and Dust Resistance",
    "4000-Packet Offline Storage",
    "Real-Time Tracking, Sleep and Latent Modes",
  ],
  specifications: {
    "Positioning System": "GPS, LBS, Wi-Fi with AGPS (50 Channels)",
    "GPS Frequency": "L1: 1575.42 MHz",
    "Positioning Accuracy": "5–10 m",
    "Tracking Sensitivity": "-162 dBm",
    "Acquisition Sensitivity": "-148 dBm",
    "Cold Start": "Average <35 seconds",
    "Hot Start": "Average <2 seconds",
    "Wi-Fi": "2.4 GHz, used for indoor tracking",
    "Communication Network": "4G LTE",
    "Network Frequency": "FDD LTE: B1, B3, B5, B8",
    "Battery": "5800mAh 3.7V Rechargeable Li-poly Battery",
    "Input Voltage": "3.7V DC",
    "Operating Current": "Active <50mA; Sleep <65 μA",
    "Working Modes": "Real-Time Track / Sleep / Latent Mode",
    "LED Indication": "Cellular (Red), GNSS (Green), Power (Blue)",
    "USB": "Type-C (10W Fast Charging)",
    "SIM": "Nano-SIM",
    "Data Storage": "4000-Packet Offline Storage Capacity",
    "Antenna": "Internal High-Gain GNSS & Cellular Antenna",
    "Tamper Proof": "Light Sensor Tamper Alarm",
    "Dimensions": "110 × 68 × 25 mm",
    "Weight": "233 g",
    "Operating Temperature": "-30°C to +80°C",
    "Storage Temperature": "-40°C to +85°C",
    "Operating Humidity": "5%–95% (No Fog)",
  },
  applications: [
    "Shipment Tracking",
    "Car Tracking",
    "Private Cars",
  ],
},
{
  id: "bnt68-4g-lte-m-container-e-lock",
  pamphletUrl: "/pamphlets/E-Lock.pdf",
  category: "Hardware",
  title: "BNT68 4G/LTE-M Container E-Lock",
  shortDesc: "An IP68-rated smart container lock featuring 4G connectivity, remote lock/unlock, GPS tracking, tamper alerts, and geofence security.",
  longDesc: "The BNT68 4G/LTE-M Container E-Lock is an IP68-rated smart security device designed for container tracking and cargo protection. Featuring a magnetic mount and steel cable lock, it enables remote lock and unlock through BLE, SMS, mobile applications, web applications, and OTP. It provides real-time tamper alerts, geofence notifications, temperature and humidity detection, voice confirmation, and global cellular connectivity through an integrated e-SIM.",
  image: "/media/ELock.jpg",
  gifUrl: "/media/gps-tracker-anim.gif",
  videoUrl: "/media/track-everything.mp4",
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],
  features: [
    "4G LTE Network Connectivity",
    "GPS, LBS and Wi-Fi Positioning",
    "Remote Lock/Unlock through BLE, SMS, Mobile App, Web App and OTP",
    "Temperature and Humidity Detection",
    "Tamper Alerts for Unauthorized Interference or Device Removal",
    "Geofence-Based Automatic Lock/Unlock",
    "Voice Confirmation on Lock/Unlock",
    "Integrated E-SIM Support",
    "Magnetic Mounting",
    "Compatible with Hard and Soft Rope",
    "Up to 6 Months Battery Backup",
    "IP68 Water and Dust Resistance",
  ],
  specifications: {
    "Positioning System": "GPS, LBS, Wi-Fi with AGPS",
    "GPS Frequency": "L1: 1575.42 MHz",
    "Positioning Accuracy": "5–10 m (5m CEP)",
    "Tracking Sensitivity": "-162 dBm",
    "Acquisition Sensitivity": "-148 dBm",
    "Cold Start": "Average <35 seconds",
    "Hot Start": "Average <2 seconds",
    "Wi-Fi": "2.4 GHz, used for indoor tracking",
    "Communication Network": "4G LTE",
    "NT68E Network Frequency": "LTE-M: B1, B2, B3, B4, B5, B8, B12, B13, B14, B18, B19, B20, B25, B26*, B27, B28, B66, B71; NB-IoT: B1, B2, B3, B4, B5, B8, B12, B14, B85; GSM: 850, 900, 1800, 1900 MHz",
    "NT68G Network Frequency (Asia)": "LTE Cat1: B1, B3, B5, B8, B34, B38, B39, B40, B41; GSM: 900, 1900 MHz",
    "NT68U Network Frequency (Europe & Oceania)": "LTE Cat1: B1, B3, B5, B7, B8, B20, B28; GSM: 850, 900, 1800, 1900 MHz",
    "NT68D Network Frequency (Latin America)": "LTE Cat1: B2, B3, B4, B5, B7, B8, B28, B66; GSM: 850, 900, 1800, 1900 MHz",
    "Battery": "12000mAh 3.7V Rechargeable Li-poly Battery",
    "Input Voltage": "DC5521, 5V DC",
    "LED Indication": "Cellular (Red), GNSS (Green), Lock Status (Red/Green/Blue), Battery Indicator",
    "Bluetooth": "5.1 (Lock/Unlock and Configuration by BLE)",
    "Dimensions": "140 × 86 × 38 mm",
    "Lock Body Material": "Nylon with Fiber Reinforcement",
    "Lock Cable Material": "3.4 Stainless Steel (Flexible) / Coated Steel (Default, Ø6 mm)",
    "Cable Tensile Strength": "300 kg",
    "Weight": "682 g",
    "Certification": "FCC, CE (NT68E)",
  },
  applications: [
    "Container Tracking",
  ],
},
{
  id: "bft-10-ble-temperature-humidity-sensor",
  pamphletUrl: "/pamphlets/FT-10.pdf",
  category: "Hardware",
  title: "BFT-10 BLE Temperature & Humidity Sensor",
  shortDesc: "A compact Bluetooth Low Energy sensor for wireless temperature and humidity monitoring, featuring an 1800mAh battery and IP67 waterproof protection.",
  longDesc: "The BFT-10 is a compact Bluetooth Low Energy sensor that wirelessly transmits temperature and humidity data. Designed for remote environmental monitoring, it features an 1800mAh built-in battery, ultra-low power consumption, Bluetooth 4.2 connectivity, and threshold-triggered alerts. Its compact design supports easy installation using a 3M sticker accessory, making it suitable for cold-chain transportation, smart transport, medical storage, and meteorological monitoring.",
  image: "/media/humidity.jpeg",
  gifUrl: "/media/gps-tracker-anim.gif",
  videoUrl: "/media/track-everything.mp4",
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],
  features: [
    "Real-Time Temperature Monitoring",
    "Humidity Monitoring",
    "Bluetooth 4.2 Connectivity",
    "Wireless BLE Data Transmission",
    "Temperature and Humidity Threshold Alerts",
    "IP67 Waterproof Design",
    "Easy Installation with 3M Sticker Accessory",
    "1800mAh Built-in Battery",
    "Up to 5 Years Battery Standby",
    "Wide Temperature Sensing Range",
  ],
  specifications: {
    "Bluetooth Standard": "Bluetooth 4.2 Compliant",
    "Frequency Band": "2.402–2.480 GHz",
    "Antenna": "0 dBi",
    "Sensitivity": "-88 dBm",
    "Transmit Power": "2.5 dBm",
    "Transmit Range": "60 m",
    "Temperature Range": "-30°C to +80°C (Accuracy: 0.1°C)",
    "Humidity Range": "0%–100% (Accuracy: 1%)",
    "Working Temperature": "-30°C to +80°C",
    "Storage Temperature": "-30°C to +80°C",
    "Accessory": "1 × 3M Sticker",
    "Dimensions": "63 × 63 × 18 mm (L × W × H)",
    "Weight": "40 g",
    "Battery": "1800mAh",
    "Battery Standby": "Up to 5 Years at 30-Second Recording Interval",
    "Certification": "FCC, CE (as listed in pamphlet)",
  },
  applications: [
    "Cold Chain Transport",
    "Smart Transport",
    "Medical Storage",
    "Meteorological Monitoring",
  ],
},

{
  id: "bclm-920-4g-dual-channel-ai-dash-cam",
  pamphletUrl: "/pamphlets/Dashcam.pdf",
  category: "Hardware",
  title: "BCLM 920 4G Built-in Dual Channel AI Dash Cam",

  shortDesc:
    "Advanced 4G AI dash camera featuring dual-channel recording, ADAS and DMS driver monitoring, real-time video surveillance, and intelligent fleet safety alerts.",

  longDesc:
    "The BCLM 920 4G Built-in Dual Channel AI Dash Cam is an advanced vehicle monitoring solution designed to detect driving events and risky driver behaviour. Equipped with a 1080P ADAS front camera and a 720P IR Night Vision DMS cabin camera, it supports lane departure, forward collision, headway monitoring, driver fatigue, mobile phone usage, smoking, and lens-covered detection. With 4G connectivity, remote video and audio monitoring, cloud uploads of photos, videos and GPS data, and support for external sensors through its RS232 interface, it provides reliable accident evidence and enhanced fleet security. Its remote vehicle power-disable functionality adds another layer of vehicle protection.",

  // Existing image link retained
  image:
    "/media/Dashcam.jpeg",

  // Existing GIF link retained
  gifUrl: "/media/dashcam3.jpg",

  // Existing video link retained
  videoUrl: "/media/track-everything.mp4",

  // Existing gallery links retained
  gallery: [
    "/media/dashcam1.jpg",
    "/media/dashcam3.jpg",
  ],

  features: [
    "4G LTE Network Connectivity",
    "Dual-Channel AI Recording",
    "1080P Front ADAS Camera",
    "720P IR Night Vision DMS Cabin Camera",
    "Lane Departure Warning",
    "Forward Collision Warning",
    "Headway Monitoring Warning",
    "Driver Fatigue Detection",
    "Mobile Phone Usage Detection",
    "Smoking Detection",
    "Lens-Covered Detection",
    "Remote Video and Audio Monitoring",
    "Built-in Microphone and Speaker",
    "Cloud Upload of Photos, Videos and GPS Data",
    "Geofence Alerts",
    "TF Card Storage Support up to 512GB",
    "RS232 Extension Interface for External Sensors",
    "Fuel, Temperature, RFID and Panic Button Device Support",
    "Remote Vehicle Immobilization",
    "Accident Evidence Recording",
  ],

  specifications: {
    "Operating System": "Linux",
    "CPU": "ARM Dual-Core Processor @ 1.5GHz",
    "Memory": "DDR3 2GB + TF Card (Up to 512GB)",
    "Positioning System": "GPS + BDS (With External G-Mouse)",
    "G-Sensor": "3-Axis Acceleration Sensor",
    "SIM Card": "Micro-SIM",
    "LED Indicators": "Red: Power | Blue: Video Recording / TF Card",
    "I/O Ports": "2 Digital Inputs, 1 Digital Output for Relay, 1 RS232",

    "Front Camera": "1080P ADAS",
    "Rear/Cabin Camera": "720P IR Night Vision DMS",
    "Video Encoding": "H.264 / H.265 (Default H.264)",
    "Video Standards": "PAL, NTSC",
    "Video Resolution": "Total 1080P at 100 fps",
    "Audio": "G.711A",

    "Cellular Network": "4G LTE Cat.1",
    "FDD LTE Bands": "B1 / B3 / B5 / B8",
    "TDD LTE Bands": "B34 / B38 / B39 / B40 / B41",
    "Wi-Fi": "2.4GHz, 802.11 b/g/n",
    "Protocols": "JT/T808-2011, JT/T808-2019, JT/T1076-2016, JT/T1078-2016",

    "Power Supply": "DC +9V to +36V",
    "Operating Temperature": "-20°C to +70°C",
    "Operating Humidity": "20%–80%",

    "Dimensions": "120 × 77 × 55 mm",
    "Weight": "240 g",
    "Certification": "CF / FCC",
  },

  applications: [
    "Fleet Safety",
    "Video Evidence",
    "Remote Monitoring",
  ],
},
{
  id: "tmd004hv-4g-lte-high-voltage-ev-gps-tracker",
  pamphletUrl: "/pamphlets/BMS.pdf",
  category: "Hardware",
  title: "TMD004HV 4G LTE High-Voltage EV & GPS Tracker",

  shortDesc:
    "Industrial-grade 4G LTE CAT1 GPS and EV telematics tracker featuring 8–90V input support, multi-GNSS positioning, isolated CAN 2.0, optional BLE 5.0, and advanced battery monitoring.",

  longDesc:
    "The TMD004HV is an industrial-grade 4G LTE CAT1 GPS and EV telematics tracker designed for electric vehicles and commercial fleet operations. Featuring an ultra-wide 8–90V DC input range, it supports multi-constellation GNSS positioning through GPS, GLONASS, Galileo and BeiDou. The device offers isolated CAN 2.0 connectivity, optional BLE 5.0 wireless sensor integration, a 6-axis motion sensor, and offline logging capacity of up to 10,000 records. With real-time battery monitoring, geofence alerts, movement and free-fall detection, FOTA firmware upgrades, and remote configuration, it provides reliable tracking and fleet security for EV and logistics applications.",

  // Existing image link retained
  image:
    "/media/BMS.jpeg",

  // Existing GIF link retained
  gifUrl: "/media/gps-tracker-anim.gif",

  // Existing video link retained
  videoUrl: "/media/track-everything.mp4",

  // Existing gallery links retained
  gallery: [
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
  ],

  features: [
    "4G LTE CAT1 Network Connectivity",
    "High-Precision Multi-GNSS Positioning",
    "GPS, GLONASS, Galileo and BeiDou Support",
    "Ultra-Wide 8–90V DC Input Range",
    "Real-Time EV Battery Monitoring",
    "Isolated CAN 2.0 Telemetry",
    "Optional BLE 5.0 Wireless Sensor Connectivity",
    "10,000-Record Offline Data Logging",
    "Geofence Alerts",
    "Movement and Free-Fall Detection",
    "3-Axis Accelerometer and 3-Axis Gyroscope",
    "FOTA (Firmware Over-The-Air) Updates",
    "Remote Configuration via GPRS and SMS",
    "Low-Power Consumption Modes",
    "Optional 450mAh Backup Battery",
    "Embedded e-SIM or Standard SIM Support",
    "Real-Time Battery Monitoring",
  ],

  specifications: {
    "Product Variants": "TMD004EV / TMD004EVB",
    "Input Voltage": "8–90V DC",
    "GNSS Constellations": "GPS (L1), GLONASS (L1, FDMA), Galileo (E1), BeiDou (B1)",
    "Positioning Accuracy": "1.5m CEP",
    "Tracking Sensitivity": "-162 dBm",
    "Hot Start": "1 second",
    "Cold Start": "34 seconds",

    "Communication Module": "4G LTE CAT1",
    "4G Frequency Bands": "B1, B3, B5, B8, B40, B41",
    "Data Rate": "4G DL: 10.2 Mbps, UL: 5.2 Mbps",
    "Bluetooth": "BLE 5.0, Up to 2 Mbps (TMD004EVB)",
    "Protocols": "TCP/HTTP",
    "OTA & Configuration": "FOTA, GPRS/SMS Configuration",

    "Processor": "ARM Cortex-M23 48 MHz",
    "Operating System": "Custom Scheduler",
    "Storage": "SPI Flash Up to 16 MB",
    "Offline Data Logging": "Up to 10,000 Records",
    "Motion Sensor": "3-Axis Accelerometer + 3-Axis Gyroscope",

    "Backup Battery": "Optional 450mAh Li-ion (Up to 2 Hours Backup)",
    "Power Management": "Low-Power Consumption Modes & Real-Time Battery Monitoring",

    "LED Indicators": "2 LEDs (GPS and GSM Status)",
    "SIM Card": "Embedded SIM (e-SIM) or Standard SIM Card",
    "I/O Interface": "1 Digital Input, 1 Digital Output",
    "Communication Interface": "1 Isolated CAN 2.0, UART TTL or RS-485 (Optional)",
    "Connector": "Pigtail Connector",
    "Antennas": "Internal GPS & GSM Antennas",

    "Dimensions": "68 × 65 × 26 mm",
    "Weight": "150 g",
    "Ingress Protection": "IP65",
    "Operating Temperature": "-20°C to +60°C (With Battery)",
    "Humidity": "95% R.H. at 50°C",
    "Certification": "FCC, CE (Listed in pamphlet)",
  },

  applications: [
    "Electric Vehicles & E-Mobility",
    "EV Battery Monitoring",
    "Commercial Fleet Management",
    "Logistics & Fleet Management",
  ],
},

// {
//   id: "basic-magnetic-gps",
//   pamphletUrl: "/pamphlets/basic-magnetic-gps.pdf",
//   category: "Hardware",
//   title: "Basic GPS / Magnetic GPS Tracker",
//   shortDesc:
//     "Compact and reliable GPS tracking hardware designed for flexible installation, asset monitoring, and basic vehicle tracking requirements.",

//   longDesc:
//     "The Basic GPS / Magnetic GPS Tracker is a compact and versatile tracking solution designed for applications where easy installation, portability, and reliable location monitoring are essential. Its magnetic mounting design allows for quick and flexible installation without complex wiring, making it suitable for vehicles, mobile assets, equipment, and other valuable assets. With reliable GPS-based location tracking and a compact form factor, it provides a practical solution for basic tracking and monitoring requirements.",

//   // Keep the same working image link
//   image:
//     "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",

//   // Keep the same working GIF link
//   gifUrl: "/media/gps-tracking-demo.gif",

//   // Keep the same working video link
//   videoUrl: "/media/realtime-tracking.mp4",

//   // Keep the same working gallery links
//   gallery: [
//     "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
//     "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
//     "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=1000",
//   ],

//   features: [
//     "GPS-based real-time location tracking",
//     "Compact and portable design for flexible deployment",
//     "Magnetic mounting for quick and convenient installation",
//     "Suitable for vehicle and asset tracking applications",
//     "Reliable location monitoring with low-maintenance operation",
//     "Ideal for temporary or permanent tracking requirements",
//   ],

//   specifications: {
//     "Tracking Technology": "GPS / GSM",
//     "Installation Type": "Magnetic / Portable Mounting",
//     Application: "Vehicle and Asset Tracking",
//     "Tracking Mode": "Real-Time Location Monitoring",
//     Design: "Compact and Portable",
//   },

//   applications: [
//     "Vehicle Tracking",
//     "Fleet Monitoring",
//     "Asset Tracking",
//     "Equipment Monitoring",
//     "Rental Vehicle Monitoring",
//     "Mobile Asset Security",
//   ],
// },

// {
//     id: "video-telematics-solutions",
//     pamphletUrl: "/pamphlets/video-telematics-solutions.pdf",
//     category: "Hardware",
//     title: "Video Telematics Solutions",

//     shortDesc:
//       "Advanced video telematics solutions combining live video, GPS tracking, and intelligent vehicle monitoring for enhanced fleet safety and operational visibility.",

//     longDesc:
//       "Our Video Telematics Solutions combine GPS-based vehicle tracking with real-time video monitoring to provide organizations with complete visibility into fleet operations. The solution enables businesses to monitor vehicles, driving behavior, road conditions, and critical events while maintaining access to valuable video evidence. By integrating location data with video intelligence, organizations can improve driver safety, enhance fleet security, optimize operations, and make informed decisions based on real-time insights.",

//     // Relevant vehicle / telematics image
//     image:
//       "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",

//     // Make sure this file exists at: public/media/gps-tracker-anim.gif
//     gifUrl: "/media/gps-tracker-anim.gif",

//     // Make sure this file exists at: public/media/Video-Telematics.mp4
//     videoUrl: "/media/VideoTelematics.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Real-time GPS vehicle tracking with live video monitoring",
//       "Video recording for incident investigation and evidence",
//       "Driver behavior and road safety monitoring",
//       "Live vehicle location and journey tracking",
//       "Intelligent event-based video monitoring",
//       "Improved fleet security and operational visibility",
//       "Integrated GPS and video data for better fleet intelligence",
//     ],

//     specifications: {
//       Technology: "GPS / Video Telematics",
//       Tracking: "Real-Time GPS Location Monitoring",
//       Video: "Live and Event-Based Video Monitoring",
//       Connectivity: "Cellular Network Connectivity",
//       Monitoring: "Vehicle, Driver and Road Activity",
//       Application: "Fleet and Vehicle Monitoring",
//     },

//     applications: [
//       "Fleet Management",
//       "Logistics and Transportation",
//       "Public Transport",
//       "Commercial Vehicle Operations",
//       "Driver Safety Monitoring",
//       "Fleet Security and Incident Management",
//     ],
//   },

//   {
//     id: "personal-pet-wallet-tracker",
//     pamphletUrl: "/pamphlets/personal-pet-wallet-tracker.pdf",
//     category: "Hardware",
//     title: "Personal / Pet / Wallet Tracker",

//     shortDesc:
//       "Compact GPS tracking solution designed to help monitor personal belongings, pets, and valuable items with reliable location tracking and easy portability.",

//     longDesc:
//       "The Personal / Pet / Wallet Tracker is a compact and versatile GPS tracking solution designed to provide peace of mind by helping users monitor their valuable belongings, pets, and personal items. Its lightweight and portable design makes it suitable for everyday use, while GPS-based location tracking helps users keep track of important assets and receive location updates when needed. The solution is ideal for personal security, pet monitoring, travel, and protection of valuable belongings.",

//     // Relevant image
//     image:
//       "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1200",

//     // Make sure this file exists in public/media/
//     gifUrl: "/media/gps-tracker-anim.gif",

//     // Make sure this file exists in public/media/
//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Compact and portable GPS tracking design",
//       "Real-time location tracking for personal belongings and pets",
//       "Easy to carry or attach to bags, wallets, collars, and other items",
//       "Location monitoring for improved personal security",
//       "Helps locate misplaced or lost valuable belongings",
//       "Suitable for everyday personal and asset tracking requirements",
//     ],

//     specifications: {
//       "Tracking Technology": "GPS / GSM",
//       "Tracking Mode": "Real-Time Location Monitoring",
//       Design: "Compact and Portable",
//       Installation: "Portable / Easy Attachment",
//       Application: "Personal, Pet and Asset Tracking",
//     },

//     applications: [
//       "Pet Tracking",
//       "Wallet and Personal Belongings",
//       "Bags and Luggage",
//       "Keys and Valuable Items",
//       "Personal Asset Tracking",
//       "Travel and Outdoor Equipment",
//     ],
//   },

//   {
//     id: "fatigue-sensor-solutions",
//     pamphletUrl: "/pamphlets/fatigue-sensor-solutions.pdf",
//     category: "Hardware",
//     title: "Fatigue Sensor & Solutions",

//     shortDesc:
//       "AI-powered driver fatigue monitoring solution designed to detect drowsiness, distraction, and unsafe driving behavior in real time.",

//     longDesc:
//       "Our Fatigue Sensor & Solutions leverage advanced AI vision technology to continuously monitor driver alertness and behavior. The system detects fatigue, drowsiness, distraction, mobile phone usage, smoking, and other unsafe driving activities, generating instant alerts to help prevent accidents. Designed for commercial fleets, public transportation, mining, logistics, and industrial operations, it enhances driver safety, improves compliance, and supports efficient fleet management through real-time monitoring and intelligent analytics.",

//     image:
//       "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/gps-tracker-anim.gif",

//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "AI-powered driver fatigue detection",
//       "Real-time drowsiness and distraction monitoring",
//       "Detects mobile phone usage while driving",
//       "Smoking and seatbelt violation detection",
//       "Instant audio and visual driver alerts",
//       "Cloud-based monitoring and event reporting",
//       "Improves fleet safety and operational compliance",
//     ],

//     specifications: {
//       Technology: "AI Vision & Driver Monitoring System",
//       Detection: "Fatigue, Drowsiness & Driver Distraction",
//       Connectivity: "4G / Wi-Fi (Model Dependent)",
//       Alerts: "Real-Time Audio & Visual Alerts",
//       Application: "Commercial Vehicles & Fleet Safety",
//     },

//     applications: [
//       "Commercial Fleet Management",
//       "Public Transportation",
//       "Mining & Construction Vehicles",
//       "Logistics & Supply Chain",
//       "School & Staff Buses",
//       "Long-Haul Transportation",
//     ],
//   },

//   {
//     id: "gps-dash-camera",
//     pamphletUrl: "/pamphlets/gps-dash-camera.pdf",
//     category: "Hardware",
//     title: "GPS Based Dash Camera",
//     shortDesc:
//       "Advanced GPS-enabled dash camera designed for real-time vehicle monitoring, video recording, driver safety, and fleet security.",

//     longDesc:
//       "The GPS Based Dash Camera combines high-quality video recording with GPS-based vehicle tracking to provide enhanced visibility and security for vehicles and fleets. It enables organizations to monitor vehicle journeys, record road activity, track locations, and improve driver safety. The solution is ideal for fleet operators and businesses seeking reliable video evidence, real-time monitoring, and improved control over vehicle operations.",

//     // Same working image link
//     image:
//       "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",

//     // Same working GIF link
//     gifUrl: "/media/gps-tracker-anim.gif",

//     // Same working video link
//     videoUrl: "/media/track-everything.mp4",

//     // Same working gallery links
//     gallery: [
//       "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000",
//       "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
//     ],

//     features: [
//       "GPS-based real-time vehicle location tracking",
//       "High-quality video recording for road and vehicle monitoring",
//       "Records driving activity for improved safety and accountability",
//       "Supports journey tracking and route history",
//       "Provides video evidence in case of accidents or incidents",
//       "Helps fleet operators monitor vehicles and driver behavior",
//     ],

//     specifications: {
//       "Tracking Technology": "GPS / GSM",
//       "Camera Type": "Vehicle Dash Camera",
//       "Tracking Mode": "Real-Time Location Monitoring",
//       "Video Recording": "Continuous / Event-Based Recording",
//       Application: "Vehicle and Fleet Monitoring",
//     },

//     applications: [
//       "Commercial Vehicle Fleets",
//       "Logistics and Transportation",
//       "Public Transport Vehicles",
//       "Corporate Vehicle Fleets",
//       "School and Staff Transportation",
//       "Driver Safety Monitoring",
//     ],
//   },

//   {
//     id: "gps-digital-lock-valuable-transport",
//     pamphletUrl: "/pamphlets/gps-digital-lock-valuable-transport.pdf",
//     category: "Hardware",
//     title: "GPS Based Digital Lock for Valuable Transport",

//     shortDesc:
//       "Smart GPS-enabled digital locking solution designed to secure high-value cargo and monitor valuable transportation in real time.",

//     longDesc:
//       "The GPS Based Digital Lock for Valuable Transport is an advanced security solution designed to protect high-value goods during transportation. By combining GPS tracking with intelligent digital locking technology, the system enables organizations to monitor cargo location, secure transport vehicles, and receive alerts for unauthorized access or tampering. It provides enhanced visibility and control throughout the transportation journey, helping businesses improve cargo security, reduce theft risks, and ensure safe and accountable delivery of valuable goods.",

//     image:
//       "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/gps-tracker-anim.gif",

//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Real-time GPS tracking of valuable transport vehicles",
//       "Digital locking mechanism for enhanced cargo security",
//       "Unauthorized access and tampering alerts",
//       "Remote monitoring of lock and vehicle status",
//       "Location-based security monitoring throughout the journey",
//       "Helps reduce theft and unauthorized cargo access",
//       "Improves accountability and visibility in valuable transportation",
//     ],

//     specifications: {
//       Technology: "GPS / Digital Locking System",
//       Tracking: "Real-Time GPS Location Monitoring",
//       Security: "Electronic Lock & Tamper Detection",
//       Connectivity: "GSM / Cellular Network",
//       Monitoring: "Remote Lock and Vehicle Status Monitoring",
//       Application: "High-Value Cargo and Valuable Transport",
//     },

//     applications: [
//       "High-Value Cargo Transportation",
//       "Cash and Valuable Goods Transport",
//       "Pharmaceutical Logistics",
//       "Jewellery and Precious Goods Transport",
//       "Secure Supply Chain Operations",
//       "Logistics and Fleet Security",
//     ],
//   },

//   {
//     id: "iot-hardware-ev-vehicles-batteries",
//     pamphletUrl: "/pamphlets/iot-hardware-ev-vehicles-batteries.pdf",
//     category: "Hardware",
//     title: "IoT Hardware for EV Vehicles & Batteries",

//     shortDesc:
//       "Smart IoT hardware solutions designed for real-time monitoring, tracking, and intelligent management of electric vehicles and EV batteries.",

//     longDesc:
//       "Our IoT Hardware for EV Vehicles & Batteries enables intelligent monitoring and connected management of electric mobility assets. These solutions combine IoT connectivity, GPS tracking, and battery monitoring capabilities to provide real-time visibility into EV vehicles and battery performance. Designed for EV manufacturers, fleet operators, battery service providers, and mobility businesses, the hardware helps monitor vehicle location, battery status, usage patterns, and operational performance while supporting efficient fleet management and predictive maintenance.",

//     image:
//       "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/gps-tracker-anim.gif",

//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Real-time GPS tracking for electric vehicles",
//       "IoT-enabled remote monitoring and data connectivity",
//       "Battery status and performance monitoring",
//       "Real-time vehicle and battery data collection",
//       "Supports fleet management and operational analytics",
//       "Helps identify battery performance trends and maintenance requirements",
//       "Designed for connected EV and battery management applications",
//     ],

//     specifications: {
//       Technology: "IoT / GPS / Battery Monitoring",
//       Connectivity: "4G / GSM / IoT Connectivity",
//       Monitoring: "Vehicle and Battery Performance",
//       Tracking: "Real-Time GPS Location Monitoring",
//       Application: "Electric Vehicles and EV Batteries",
//     },

//     applications: [
//       "Electric Vehicle Fleets",
//       "EV Battery Monitoring",
//       "Battery Swapping Networks",
//       "Electric Mobility Services",
//       "EV Manufacturers and OEMs",
//       "Fleet and Mobility Management",
//     ],
//   },

//   {
//     id: "cctv-dash-cams-security-surveillance",
//     pamphletUrl: "/pamphlets/cctv-dash-cams-security-surveillance.pdf",
//     category: "Hardware",
//     title: "CCTV & Dash Cams Security & Surveillance Systems",

//     shortDesc:
//       "Advanced CCTV and dash camera solutions designed to enhance security, monitor activities, and provide reliable video surveillance for vehicles, businesses, and critical environments.",

//     longDesc:
//       "Our CCTV & Dash Cams Security & Surveillance Systems provide reliable video monitoring and recording solutions for a wide range of security and operational requirements. From fixed CCTV installations to vehicle-mounted dash cameras, our solutions help organizations monitor critical areas, improve security, record important events, and maintain valuable video evidence. These systems are designed to support businesses, fleets, logistics operations, commercial vehicles, and other environments where continuous monitoring and enhanced security are essential.",

//     image:
//       "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/gps-tracker-anim.gif",

//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "High-quality video surveillance and recording",
//       "CCTV solutions for indoor and outdoor security monitoring",
//       "Vehicle-mounted dash cameras for road and fleet monitoring",
//       "Continuous and event-based video recording",
//       "Helps capture valuable video evidence during incidents",
//       "Supports enhanced security and operational visibility",
//       "Suitable for commercial, industrial, and fleet applications",
//     ],

//     specifications: {
//       Technology: "CCTV / Dash Camera Surveillance",
//       Video: "High-Quality Digital Video Recording",
//       Monitoring: "Real-Time and Recorded Video Monitoring",
//       Installation: "Fixed / Vehicle-Mounted",
//       Application: "Security, Surveillance and Fleet Monitoring",
//     },

//     applications: [
//       "Commercial and Corporate Security",
//       "Industrial and Warehouse Surveillance",
//       "Fleet and Vehicle Monitoring",
//       "Logistics and Transportation",
//       "Retail and Business Premises",
//       "Public and Critical Infrastructure",
//     ],
//   },

//   {
//     id: "cable-wire-security-seal-logistics",
//     pamphletUrl: "/pamphlets/cable-wire-security-seal-logistics.pdf",
//     category: "Hardware",
//     title: "Cable Wire Security Seal for Logistics",

//     shortDesc:
//       "Reliable tamper-evident cable wire security seals designed to protect cargo, containers, vehicles, and logistics assets against unauthorized access.",

//     longDesc:
//       "The Cable Wire Security Seal for Logistics is a durable tamper-evident security solution designed to help protect valuable cargo and logistics assets during transportation and storage. The seal provides a visible indication of unauthorized access or tampering and is suitable for securing containers, trucks, trailers, doors, warehouses, and other critical access points. Its practical design supports easy identification, improved accountability, and enhanced security throughout the logistics and supply chain process.",

//     image:
//       "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/gps-tracker-anim.gif",

//     videoUrl: "/media/track-everything.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Tamper-evident security design",
//       "Durable cable wire construction for logistics applications",
//       "Helps identify unauthorized access and tampering",
//       "Suitable for securing containers, trucks, trailers, and cargo",
//       "Supports improved cargo accountability and supply chain security",
//       "Easy identification and verification during transportation",
//       "Ideal for one-time security and asset protection applications",
//     ],

//     specifications: {
//       "Product Type": "Tamper-Evident Cable Wire Security Seal",
//       Application: "Logistics and Cargo Security",
//       Installation: "Manual Cable Locking",
//       Security: "Tamper Evident",
//       Usage: "Single-Use Security Application",
//     },

//     applications: [
//       "Cargo and Container Security",
//       "Truck and Trailer Security",
//       "Logistics and Supply Chain",
//       "Warehouse and Storage Security",
//       "Transportation and Distribution",
//       "High-Value Goods Protection",
//     ],
//   },

//   {
//     id: "container-seal-logistics-transportation",
//     pamphletUrl: "/pamphlets/container-seal-logistics-transportation.pdf",
//     category: "Hardware",
//     title: "Container Seal for Logistics & Transportation",

//     shortDesc:
//       "High-security container seals designed to protect cargo, prevent unauthorized access, and ensure shipment integrity across logistics and transportation operations.",

//     longDesc:
//       "Our Container Seal for Logistics & Transportation solutions provide reliable security for containers, trucks, trailers, and cargo shipments throughout the supply chain. Designed to help prevent unauthorized access, tampering, and theft, these seals provide a simple and effective way to verify the integrity of shipments during transportation and storage. With unique identification markings and tamper-evident designs, container seals support secure logistics operations, improve cargo accountability, and help organizations maintain greater control over their supply chain.",

//     image:
//       "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=1200",

//     gifUrl: "/media/container-seal-anim.gif",

//     videoUrl: "/media/container-seal.mp4",

//     gallery: [
//       "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
//       "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=1200",
//     ],

//     features: [
//       "Tamper-evident design for enhanced cargo security",
//       "Helps prevent unauthorized access to containers and shipments",
//       "Unique serial numbers for easy identification and tracking",
//       "Suitable for containers, trucks, trailers, and cargo shipments",
//       "Supports shipment integrity throughout the transportation process",
//       "Durable construction suitable for logistics and supply chain operations",
//       "Easy to apply and verify during dispatch and delivery",
//       "Helps improve cargo accountability and operational security",
//     ],

//     specifications: {
//       "Product Type": "Container Security Seal",
//       Security: "Tamper-Evident / High-Security",
//       Identification: "Unique Serial Number / Identification Marking",
//       Application: "Containers, Trucks, Trailers and Cargo",
//       Usage: "Logistics, Transportation and Supply Chain Security",
//     },

//     applications: [
//       "Logistics and Transportation",
//       "Shipping and Cargo Operations",
//       "Container Security",
//       "Warehousing and Distribution",
//       "Fleet and Supply Chain Management",
//       "Ports and Freight Terminals",
//       "Industrial and Commercial Shipments",
//     ],
//   },

//   {
//     id: "smart-id-cards",
//     pamphletUrl: "/pamphlets/smart-id-cards.pdf",
//     category: "Hardware",
//     title: "Smart ID Cards",
//     shortDesc:
//       "Multi-functional smart RFID cards with long-range tracking for schools and corporate offices.",
//     longDesc:
//       "Empower your corporate office or campus with our next-generation Smart ID Cards. Seamlessly blending RFID entry credentials and high-precision long-range tracking beacons.",
//     image:
//       "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
//     gifUrl: "/media/smarter-logistics.gif",
//     videoUrl: "/media/circuit-board.mp4",
//     gallery: [
//       "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=1000",
//       "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
//     ],
//     features: [
//       "Dual frequency: HF/LF RFID and BLE",
//       "Hands-free attendance recording",
//       "Integrated emergency SOS buzzer",
//       "Ultra-thin standard ID card size",
//       "Battery life up to 2 years",
//     ],
//     specifications: {
//       "RFID Standard": "Mifare 13.56MHz & EM 125KHz",
//       "Active Range": "Up to 80 meters",
//       "Battery Type": "CR2016 equivalent",
//       Material: "Premium flexible PVC",
//       Thickness: "1.2mm",
//     },
//     applications: [
//       "Corporate Office Security",
//       "University Attendance",
//       "High-security Research Labs",
//       "Event Visitor Flow Tracking",
//     ],
//   },
//   {
//     id: "pet-tracking-gps",
//     pamphletUrl: "/pamphlets/pet-tracking-gps.pdf",
//     category: "Hardware",
//     title: "Pet Tracking collar GPS",
//     shortDesc:
//       "Featherlight, waterproof GPS collar with smart virtual fence controls to protect your pets.",
//     longDesc:
//       "Never worry about your furry companion getting lost. Our Smart Pet Tracking Collar GPS is custom designed to be comfortable, lightweight, and rugged enough for any adventure.",
//     image:
//       "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000",
//     gifUrl: "/media/gps-tracking-demo.gif",
//     videoUrl: "/media/track-everything.mp4",
//     gallery: [
//       "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000",
//       "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=1000",
//     ],
//     features: [
//       "Featherlight housing clips onto collars",
//       "IP68 dust and water resistance",
//       "Virtual Geofence safety circle",
//       "Built-in smart LED finder beacon",
//       "Activity and sleep tracking",
//     ],
//     specifications: {
//       Weight: "22 grams",
//       "Waterproof Level": "IP68",
//       "Battery Standby": "Up to 10 days",
//       Positioning: "GPS + Glonass + Wi-Fi",
//       Material: "Hypoallergenic nylon",
//     },
//     applications: [
//       "Dog Runaway Prevention",
//       "Hiking Pet Safety Gear",
//       "Cat Roaming Tracking",
//       "Animal Shelter Research",
//     ],
//   },

];
