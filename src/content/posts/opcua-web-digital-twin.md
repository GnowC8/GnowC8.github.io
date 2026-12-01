---
title: "OPC-UA to Web Digital Twin: Low-Latency Telemetry Architecture for Automated Lines"
date: "2026-11-18"
summary: "Designing a deterministic data pipeline from industrial PLC registers to browser-based Digital Twin visualizations with link-loss handling and state reconciliation."
tags: ["Digital Twin", "OPC-UA", "PLC & SCADA"]
---

## Why Latency and Link-Loss Semantics Matter

A Digital Twin of an automated manufacturing line is more than a decorative 3D animation. Its engineering value depends on how faithfully—and transparently—it mirrors the real shop floor under normal operation **and** during network faults.

In a typical automated cell (feeder, belt conveyor, robotic pick-and-place, and vision inspection portal), physical actuators update on a deterministic PLC scan cycle of **2–10 ms**. Streaming every scan directly to a web client is unnecessary and brittle. Instead, a layered architecture keeps real-time control isolated from visualization:

1. **Field & Control Layer (2–10 ms):** PLC executes safety interlocks, motor VFD speed loops, and sensor debouncing.
2. **Edge Gateway Layer (20–50 ms):** Reads structured OPC-UA nodes (or Modbus/PROFINET tags), timestamps every snapshot, and publishes compact telemetry frames over MQTT or WebSockets at **20 Hz**.
3. **Digital Twin Client Layer (60 fps render):** Interpolates actuator poses between telemetry ticks while continuously measuring **clock-adjusted transport latency** and **link heartbeat**.

## Handling Disconnections Honestly

One common flaw in dashboard twins is silently continuing a local animation when the shop-floor connection drops. Operators then see a moving virtual machine that no longer reflects reality.

A safer design pattern:

- Freeze the twin at the **last verified telemetry sample** when heartbeat timeout exceeds `250 ms`.
- Switch the link indicator from `SYNC · 20 Hz` to `NO LINK` and display the elapsed staleness or estimated position drift.
- Upon reconnection, smoothly reconcile state from the next authoritative PLC snapshot instead of replaying stale backlog frames.

```ts
interface TelemetryFrame {
  seq: number;
  plcTimestampMs: number;
  conveyorSpeedMmS: number;
  robotAngleDeg: number;
  qcStatus: 'IDLE' | 'SCAN' | 'PASS' | 'REJECT';
  partCount: number;
}
```

> Right-click the **Automated Factory Digital Twin** on the Home page and select **Animation / Live** to run the real-time telemetry simulation and test link drops.

## Next Steps

In the next note, I will break down how to structure a millimeter-accurate JSON schema for factory layout elements so CAD updates propagate cleanly to web-based twins.
