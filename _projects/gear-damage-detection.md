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

## Random forest

I chose a random forest as the model, which consists of many decision trees. Each tree is trained on a different random selection of the data, asks a series of simple questions about the features and arrives at its own answer. The mean of all trees is more reliable than a single tree, which adapts too closely to the data it was trained on.

Before the training, each recording of 20 seconds is divided into windows of one second, which overlap by half. For each window, the pipeline calculates features that describe the vibration. These features and the speed of the grinder are the input of the model.

{% include diagram.html name="signal-windows" caption="From the recording to the input of the model. The signal is only an illustration and does not show measured data." %}

I set up the forest with 300 trees in scikit-learn and weighted both classes equally, as there are more recordings of damaged grinders than of undamaged ones. Each tree gives a probability of damage for every window. In order to judge a whole grinder, I take the mean over all of its windows, and from 50% on it is classified as damaged.

{% include diagram.html name="random-forest" caption="Principle of the random forest with four of the 300 trees. The red path shows the way of one window through each tree. The trees are simplified and not taken from the trained model." %}

## Validation

Measurements from the same machine are very similar to each other. That is why we decided as a team to always keep all recordings of one grinder together, so that the model cannot simply recognize a machine it already knows. We used nine grinders for training and validation in four folds, and kept four more separate for the final test.

{% include diagram.html name="validation-split" caption="Separation of the grinders for training, validation and the final test." %}

I also removed the overall loudness from the data, as it can differ between machines for reasons that are not related to the damage.

## Current status

The model has been trained and tested, and we are currently working towards the final report, which is due in February 2027. I hope to be able to share the results here afterwards.
