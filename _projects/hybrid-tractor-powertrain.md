---
title: Hybrid tractor powertrain
summary: Design of a parallel hybrid powertrain with a seven-speed automated gearbox, developed over two semesters in a team at KIT.
dates: May 2024 to Jan 2025
place: Machine design workshop, IPEK, KIT
role: Project planning, gear ratios, gearbox bearings, section drawings
tools: Hand calculation, ISO 281, technical drawing
image: /assets/img/powertrain-section.webp
order: 1
---

## The project

As part of the machine design workshop at the Institute of Product Engineering (IPEK), our team developed the powertrain for a tractor that combines a 53 kW combustion engine with a 50 kW electric motor in parallel. The workshop ran over two semesters and also included a height-adjustable front axle. We presented our work in three design reviews, and I was responsible for the project planning across all three of them.

{% include figure.html src="/assets/img/gearbox-section.webp" alt="Section drawing of the gearbox with input, intermediate and output shafts" caption="Section of the gearbox, December 2024. The output to the wheels is on the lower right." %}

## Gear ratios

The gearbox covers two ranges. The working range is meant for slow work in the field, and the driving range for the road. Both of them have a reverse gear, which results in seven gears with target speeds between 2 and 40 km/h.

I derived the ratios of the gears from these target speeds. In order to do this, I had to consider the other stages as well, which are the planetary stage before the gearbox, and the axle differential and the hub gears after it. The resulting speeds are within 2% of the targets. The following example shows the fourth gear, which reaches 40 km/h with a tire circumference of 3.42 m.

{% include diagram.html name="power-flow" caption="Speeds along the powertrain in fourth gear, at an engine speed of 1,250 rpm." %}

{% include diagram.html name="gear-diagram" caption="Driving speed in all seven gears, calculated from my ratios. The gears were designed for an engine speed of 1,250 rpm." %}

<div class="scroll" markdown="1">

| Range | Gear | Speed | Ratio of the gear |
| --- | --- | --- | --- |
| Driving | 1st | 8 km/h | 0.891 |
| Driving | 2nd | 15 km/h | 0.475 |
| Driving | 3rd | 30 km/h | 0.238 |
| Driving | 4th | 40 km/h | 0.178 |
| Driving | Reverse | 5 km/h | 1.425 |
| Working | Forward | 5 km/h | 1.425 |
| Working | Reverse | 2 km/h | 3.563 |

</div>

The input stage of the gearbox with a ratio of 0.5 comes in addition to these values. The gearbox also drives a power take-off shaft (PTO) for attached machines, with 540 and 1,000 rpm.

## Bearings and shafts

I also selected the bearings for all five shafts of the gearbox. For each shaft I calculated the forces on the bearing and the equivalent load, and then the modified rating life according to ISO 281, which considers the lubrication and contamination as well. The target was 24,000 hours, which corresponds to 15 years with 200 days of 8 hours each. I also calculated the minimum shaft diameter from torsion.

{% include diagram.html name="bearing-loads" caption="Dynamic load rating of the selected cylindrical roller bearings compared with the rating that is required for 24,000 hours. As a simplification, all shafts were calculated with the input speed of 417 rpm." %}

{% include figure.html src="/assets/img/hybrid-module-section.webp" alt="Section drawing of the hybrid module that joins the electric motor and the combustion engine" caption="Hybrid module, which connects the electric motor on the upper right with the line between the combustion engine and the gearbox." %}

## Section drawings

I drew the section drawings of the gearbox and the powertrain by hand, as we did not use CAD in this workshop.

{% include figure.html src="/assets/img/powertrain-section.webp" alt="Section drawing of the complete powertrain with electric motor, gearbox and axle differential" caption="Complete powertrain, January 2025, with the hybrid module, the gearbox and the axle differential." %}
