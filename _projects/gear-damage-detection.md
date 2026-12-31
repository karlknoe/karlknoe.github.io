---
title: Detecting gear damage in an angle grinder
summary: Classification of damaged gears from vibration data with machine learning. A team project at the wbk, currently in progress.
dates: Winter 2026/27, in progress
place: wbk Institute of Production Science, KIT
role: Run inventory, data loader, tests, random forest model
tools: Python, NumPy, SciPy, pandas, scikit-learn, Matplotlib, pytest, Git, Claude (coding assistant)
order: 2
diagram: angle-grinder
---

## The project

In this team project at the wbk Institute of Production Science, we want to find out whether damaged gears in an angle grinder can be recognized from vibration data. For this we use measurements from two triaxial accelerometers, which were recorded at six different speeds.

{% include diagram.html name="angle-grinder" caption="Schematic of the bevel gears and the two sensors, not to scale. The signal is only an illustration and does not show measured data." %}

## My part in the team

I built the inventory of all 612 measurement runs, the loader for the measurement files, the first comparison plots and automated tests for our shared Python project. I also wrote the setup guide for my teammates and worked out the process we follow, which is based on CRISP-DM. After that, I trained and tested a random forest classifier.

My teammates developed the base structure of the project, the data check and the pipeline that divides the recordings into windows and calculates the features. I wrote my code with the help of an AI assistant (Claude), which our supervisor allows.

## Validation

Measurements from the same machine are very similar to each other. That is why we decided as a team to always keep all recordings of one grinder together, so that the model cannot simply recognize a machine it already knows. We used nine grinders for training and validation in four folds, and kept four more separate for the final test.

{% include diagram.html name="validation-split" caption="Separation of the grinders for training, validation and the final test." %}

I also removed the overall loudness from the data, as it can differ between machines for reasons that are not related to the damage.

## Current status

The model has been trained and tested, and we are currently working towards the final report, which is due in February 2027. I hope to be able to share the results here afterwards.
