// projects-data.js — THE ONLY FILE YOU EDIT TO ADD/CHANGE PROJECTS
window.PORTFOLIO_DATA = {
  hardware: {
    code: "ISL-01",
    label: "Hardware",
    subtitle: "Cyberpunk District",
    href: "hardware/index.html",
    projects: [
      {
        tag: "FPGA // VHDL // KV260",
        title: "Real-Time Audio DSP Pipeline",
        brief: "Hardware-accelerated audio framing, Hann windowing, and FFT magnitude pipeline implemented in Programmable Logic.",
        details: "Built on the Kria KV260 using Vivado & Vitis. Implements a circular sample buffer, fixed-point Hann window multiplier, and spectral magnitude estimation directly in VHDL to minimize PS-PL latency.",
        specs: "Stack: VHDL • Kria KV260 • Vivado 2024.1 • AXI-Stream",
        github: "https://github.com/yourusername/fpga-audio-pipeline"
      },
      {
        tag: "PCB // KICAD // POWER",
        title: "AUV Power Distribution Board",
        brief: "Custom multi-rail power distribution schematic and protection circuitry for an autonomous underwater vehicle.",
        details: "Designed in KiCad for the sUNSWim AUV platform. Distributes isolated battery rails to thrusters, sensors, and compute modules with over-current protection and telemetry sensing.",
        specs: "Stack: KiCad • Multi-Rail DC-DC • Telemetry • AUV Hardware",
        github: "https://github.com/yourusername/auv-power-board"
      },
      {
        tag: "EMBEDDED // STM32 // C",
        title: "STM32 Digital Watch",
        brief: "Low-power bare-metal firmware driving real-time clock, OLED UI, and hardware interrupt routines.",
        details: "Developed on STM32 using hardware timers, SPI/I2C peripheral drivers, and low-power sleep modes to extend battery life while keeping crisp UI responsiveness.",
        specs: "Stack: C • STM32 HAL/LL • SPI/I2C • Low-Power Modes",
        github: "https://github.com/yourusername/stm32-digital-watch"
      }
      // <-- ADD NEW HARDWARE PROJECTS HERE
    ]
  },

  software: {
    code: "ISL-02",
    label: "Software",
    subtitle: "Cloud Terminal",
    href: "software/index.html",
    projects: [
      {
        tag: "PYTHON // OPENCV // ML",
        title: "CV Bird Detection",
        brief: "Computer vision pipeline for real-time bird species detection and tracking.",
        details: "Processes live video frames with optimized detection models and bounding-box tracking.",
        specs: "Stack: Python • OpenCV • PyTorch",
        github: "https://github.com/yourusername/cv-bird-detection"
      },
      {
        tag: "NETWORKS // JSON-RPC // SSE",
        title: "JSON-RPC Network Client",
        brief: "Asynchronous event-driven client supporting JSON-RPC requests and Server-Sent Events.",
        details: "Handles persistent streaming connections, automatic reconnects, and structured RPC payloads.",
        specs: "Stack: JavaScript/Python • JSON-RPC 2.0 • SSE",
        github: "https://github.com/yourusername/json-rpc-client"
      }
      // <-- ADD NEW SOFTWARE PROJECTS HERE
    ]
  }
};