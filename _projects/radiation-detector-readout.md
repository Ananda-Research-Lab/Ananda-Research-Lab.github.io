---
title: "Radiation-detector readout electronics at ISRO"
slug: "radiation-detector-readout"
description: "For my M.Tech project, I adapted and tested charge-sensitive amplification and pulse-shaping circuits for weak silicon-carbide detector signals."
summary: "For my M.Tech project, I adapted and tested charge-sensitive amplification and pulse-shaping circuits for weak silicon-carbide detector signals."
institution: "LEOS, ISRO"
kind: "M.Tech research"
tags: ["SiC detector", "Analogue readout", "Pulse shaping"]
featured: true
order: 2
parent_url: "/engineering/"
parent_title: "Engineering projects"
sections: [{"title": "Research problem", "id": "research-problem"}, {"title": "My contribution", "id": "my-contribution"}, {"title": "Methods and tools", "id": "methods-and-tools"}, {"title": "Outcomes and limitations", "id": "outcomes-and-limitations"}, {"title": "What I learned", "id": "what-i-learned"}]
related: ["parkinsonian-tremor-analysis", "binaural-sound-localisation"]
---
**Laboratory for Electro-Optics Systems, Indian Space Research Organisation. M.Tech project associated with CUSAT, 2023–2024.**

Report: **Multi-Channel Radiation Detection System**.

## Research problem

Weak charge pulses from silicon-carbide radiation detectors require low-noise amplification and conditioning before they can be measured. My project explored this readout chain within a wider research context of space radiation monitoring.

## My contribution

I adapted a published charge-sensitive preamplifier approach, worked on analogue pulse conditioning and tested the circuits experimentally. My contribution also included microcontroller interfacing and circuit prototyping. I carried out the academic project under supervision, with technical support for assembly, testing and components.

## Methods and tools

I used differentiation and integration stages to shape the amplified detector pulses and oscilloscope measurements to inspect signals and noise during laboratory testing with an Am-241 source. The report also describes comparator, peak-hold and STM32-based stages within a multichannel readout design.

## Outcomes and limitations

Laboratory tests produced detector-related preamplifier pulses and an amplified, shaped output. The report presents an architecture with three pulse-height-analysis channels and five pulse-counting channels.

The tested circuits and the proposed integrated system represent different stages of development. Further PCB integration, calibration and testing remained future work. The outcome was experimental readout electronics, not a flight-qualified or deployed instrument.

## What I learned

I strengthened my ability to investigate weak signals, compare measured and expected waveforms, and debug an analogue acquisition chain. The project also clarified the work needed to move from a tested subsystem to an integrated, calibrated instrument.
