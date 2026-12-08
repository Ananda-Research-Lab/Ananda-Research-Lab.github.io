---
title: "Binaural sound-source localisation using CNNs"
slug: "binaural-sound-localisation"
description: "I developed an experimental acoustic acquisition setup, recorded sounds at controlled angular positions, prepared two-channel data, and trained and evaluated CNN models under laboratory conditions."
summary: "I developed an experimental acoustic acquisition setup, recorded sounds at controlled angular positions, prepared two-channel data, and trained and evaluated CNN models under laboratory conditions."
institution: "CUSAT"
kind: "MSc research"
tags: ["Acoustic acquisition", "Two-channel analysis", "1-D CNN"]
featured: true
order: 3
parent_url: "/research/"
parent_title: "Research projects"
sections: [{"title": "Research problem", "id": "research-problem"}, {"title": "My contribution", "id": "my-contribution"}, {"title": "Experimental setup and methods", "id": "experimental-setup-and-methods"}, {"title": "Results", "id": "results"}, {"title": "Limitations", "id": "limitations"}, {"title": "What I learned", "id": "what-i-learned"}]
related: ["parkinsonian-tremor-analysis", "radiation-detector-readout"]
---
**Cochin University of Science and Technology, with support from the Departments of Instrumentation and Electronics. MSc research report, 2022.**

Report: **Binaural Sound Source Localization Using Deep Neural Network**.

## Research problem

I investigated whether CNNs could classify sound-arrival direction from two microphone channels under laboratory conditions, motivated by a compact, binaural approach to acoustic sensing.

## My contribution

I developed an indoor acquisition setup, collected and prepared labelled recordings, and trained and evaluated CNN models. The academic project was supervised, and workshop personnel supported fabrication of the mechanical arrangement.

## Experimental setup and methods

The earlier evaluation compared six CNN configurations using previously available recordings at seven angular positions. A later stage used a purpose-built movable source arrangement to collect recordings at finer angular intervals.

The later experiment replayed ship and shrimp sounds in a controlled room, including conditions with an interfering source. I selected two channels from the microphone array for analysis, using ECM8000 measurement microphones and a Zoom H6 recorder. Recorded waveform segments fed a 1-D CNN workflow in Python, with Models 5 and 6 selected for the later evaluation.

## Results

| Evaluation stage | Model | Reported training accuracy | Reported test accuracy |
| --- | --- | --- | --- |
| Earlier evaluation, Chapter 6 | Model 6 | Approximately 99% | 69.7% |
| Later collected dataset, Chapter 10 | Model 5 | 94.92% | 86.12% |
| Later collected dataset, Chapter 10 | Model 6 | 97.8% | 89.3% |

The datasets and angular sampling changed between stages, so these thesis-reported values are not a controlled, like-for-like improvement estimate. They measure direction-classification accuracy under the stated laboratory conditions.

## Limitations

The earlier evaluation identified limited, imbalanced data and a substantial training-to-test performance gap. The later work also remained an indoor experiment using replayed recordings; generalisation to new environments and underwater field conditions was not established. Filterbank approaches were proposed as future work.

## What I learned

The project connected physical measurement geometry with reliable labels and taught me to assess models through validation and test behaviour. It showed how representative data and repeatable acquisition shape the conclusions drawn from a classifier.
