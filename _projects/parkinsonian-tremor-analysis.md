---
title: "Parkinsonian tremor analysis using physiological signals"
slug: "parkinsonian-tremor-analysis"
description: "I contributed to EMG feature analysis and neural-network classification, resulting in a first-author proceedings publication."
summary: "I contributed to EMG feature analysis and neural-network classification, resulting in a first-author proceedings publication."
institution: "IISc"
kind: "Research project"
tags: ["EMG", "Signal processing", "ANN"]
featured: true
order: 1
parent_url: "/research/"
parent_title: "Research projects"
sections: [{"title": "Research problem", "id": "research-problem"}, {"title": "My contribution", "id": "my-contribution"}, {"title": "Methods and tools", "id": "methods-and-tools"}, {"title": "Outcomes and limitations", "id": "outcomes-and-limitations"}, {"title": "What I learned", "id": "what-i-learned"}]
related: ["radiation-detector-readout", "binaural-sound-localisation"]
---
**Indian Institute of Science, Department of Design and Manufacturing. Research-role period: 29 April 2024–28 February 2025.**

## Research problem

Overlapping EMG characteristics make tremor patterns difficult to distinguish through frequency alone. This collaborative study investigated time-frequency representations, statistical features and neural-network classification for characterising Parkinsonian tremor.

## My contribution

I investigated physiological signals, applied time-frequency analysis and feature extraction, and contributed to ANN-based tremor characterisation. I am the first author of the resulting proceedings chapter, co-authored with Rina Maiti, Sourav Chandra and Abhijit Biswas.

My wider IISc work involved EMG, voice, accelerometer and gyroscope data. I also participated in hospital visits and physiological data acquisition. The publication reports the team's EMG analysis using existing online datasets, separately from those hospital recordings.

## Methods and tools

The published study used healthy-subject EMG from NinaPro and simulated Parkinsonian EMG from an online dataset. MATLAB and Python supported Welch spectral estimates, STFT, wavelet analysis and feature extraction. Features included waveform length, zero crossings, frequency measures, kurtosis and variance of central frequency. An ANN evaluated activity and resting conditions separately.

## Outcomes and limitations

The work resulted in **Feature Extraction to Classify Parkinsonian Tremor in EMG Signals**. Classification performed better in the reported rest-condition experiments than in the activity-condition experiments.

These findings concern the study's datasets, including simulated Parkinsonian signals. The evaluation does not establish performance on an independent clinical cohort. The published classifier is EMG-based; the wider voice and inertial-data work is a separate part of my experience.

## What I learned

I developed a clearer understanding of nonstationary biomedical signals and the differences between existing research datasets and physiological measurements acquired in practice. The work reinforced the importance of representative data and careful evaluation when interpreting model performance.

[Read the published chapter](https://doi.org/10.1007/978-981-96-6414-6_22).
