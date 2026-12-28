<div align="center">

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/hero-still.webp">
  <img src="assets/readme/hero.webp" width="100%" alt="A 3D foundry running through one day. The pen below draws the furnace's power. At 12:23 heat 7 is ready, its mould is not, and the hot metal waits 45 minutes.">
</picture>

**[Open the live demo](https://factorytwin-energyos.vercel.app)** · [Play the film](assets/readme/hero.webp) · [See the plan](#the-plan) · [Turn the furnace](#turn-the-furnace) · [Run it yourself](#run-it-yourself)

</div>

At 12:23 the metal in heat 7 was ready. Its mould was not. The furnace kept 500 kg of iron hot for 45 minutes, and the heat used 43 kWh more than it should have.

FactoryTwin EnergyOS finds waits like this in a small induction foundry's power meter, says why they happened, and works out a better start time. A supervisor decides. Later, the app checks whether the change really saved anything.

> [!NOTE]
> The demo foundry is a simulation. No number here was measured in a real plant, and the app says so on every page. EnergyOS only gives advice: it cannot switch a furnace or any other machine.

## The plan

Start at 08:50 instead of 06:00. The same twelve heats go through, every mould is ready in time, and more of the melting falls in the cheaper solar hours.

<img src="assets/readme/energy.svg" width="100%" alt="Two rows of 3D blocks, where length is time. As run: 138 minutes of waiting, 4,059 kWh, Rs 27,856. Proposed: nothing waits, 3,921 kWh, Rs 25,759.">

| | As run | Proposed | Change |
|---|--:|--:|--:|
| Hot metal waiting | 138 min | 0 min | −138 min |
| Energy | 4,059 kWh | 3,921 kWh | −3.4% |
| Electricity cost | ₹27,856 | ₹25,759 | −7.5% |
| Last pour | 17:13 | 17:45 | 32 min later |

These are predictions from the model. The app does not call them savings until the new day has been run and compared.

## Walk through the foundry

The menu is the shop floor. Pick a machine and you get the pages that belong to it.

<img src="assets/readme/tour.webp" width="100%" alt="Pages of the app laid out as a tilted 3D board: the foundry, furnace lining, electricity bill, schedule, charge mix, shift log and savings proof.">

### Furnace

<img src="public/foundry/furnace-waiting.webp" width="100%" alt="The induction furnace with its copper coil">

- **Heat log and heat detail:** what each heat used, what it should have used, and the minute the difference began.
- **Anomalies:** each flag shows its evidence and how sure the app is.
- **Lining:** wear per heat, and roughly how many heats are left before the limit.

### Moulding line

<img src="public/foundry/moulding.webp" width="100%" alt="Moulds on the roller line">

- **Live shift:** three phones share one running day. The furnace taps *Start* and *Poured*, moulding taps *Ready* or *Late*, and the supervisor picks the new start. Taps are kept when the signal drops.
- **Practice shift:** try all three phones with sample data first.
- **Shift log:** a reason for every wait, the biggest causes, and a handover both people sign.

### Scrap bay

<img src="public/foundry/scrap.webp" width="100%" alt="Steel scrap and returns in the scrap bay">

- **Charge mix:** scrap and alloys for a grade, the cheapest mix that meets it, and the chemistry to expect.

### Meter and bill

<img src="public/foundry/meter.webp" width="100%" alt="The electricity meter cabinet">

- **Electricity bill:** rebuilt line by line from the meter, with the heats behind the month's highest demand.
- **Meter data:** gaps, duplicates and doubtful readings are shown, never quietly filled in.
- **Tariffs and carbon:** every rate has a start date, and every emission factor names its source.

### Planning board

<img src="public/foundry/board.webp" width="100%" alt="The planning board on the foundry wall">

- **Schedule:** the best start for each heat, with every mould, capacity and deadline rule checked.
- **Stress test:** what happens when the moulds are late, and when the plan breaks.
- **Approvals:** nothing goes ahead until a supervisor or owner says yes.
- **Savings proof:** compares many days, allows for output, and says "not proven" when it isn't.

## Turn the furnace

This one is real 3D. Drag it, zoom in, or switch to wireframe.

```stl
solid furnace
facet normal 0 -1 0
outer loop
vertex -190 -150 0
vertex 230 -150 0
vertex 230 -150 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -190 -150 0
vertex 230 -150 14
vertex -190 -150 14
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 230 -150 0
vertex 230 150 0
vertex 230 150 14
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 230 -150 0
vertex 230 150 14
vertex 230 -150 14
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 230 150 0
vertex -190 150 0
vertex -190 150 14
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 230 150 0
vertex -190 150 14
vertex 230 150 14
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -190 150 0
vertex -190 -150 0
vertex -190 -150 14
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -190 150 0
vertex -190 -150 14
vertex -190 150 14
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -190 -150 14
vertex 230 -150 14
vertex 230 150 14
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -190 -150 14
vertex 230 150 14
vertex -190 150 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -190 150 0
vertex 230 150 0
vertex 230 -150 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -190 150 0
vertex 230 -150 0
vertex -190 -150 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -180 -140 -90
vertex -165 -140 -90
vertex -165 -140 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -180 -140 -90
vertex -165 -140 0
vertex -180 -140 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -165 -140 -90
vertex -165 -125 -90
vertex -165 -125 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -165 -140 -90
vertex -165 -125 0
vertex -165 -140 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -165 -125 -90
vertex -180 -125 -90
vertex -180 -125 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -165 -125 -90
vertex -180 -125 0
vertex -165 -125 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -180 -125 -90
vertex -180 -140 -90
vertex -180 -140 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -180 -125 -90
vertex -180 -140 0
vertex -180 -125 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -180 -140 0
vertex -165 -140 0
vertex -165 -125 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -180 -140 0
vertex -165 -125 0
vertex -180 -125 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -180 -125 -90
vertex -165 -125 -90
vertex -165 -140 -90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -180 -125 -90
vertex -165 -140 -90
vertex -180 -140 -90
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -180 125 -90
vertex -165 125 -90
vertex -165 125 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -180 125 -90
vertex -165 125 0
vertex -180 125 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -165 125 -90
vertex -165 140 -90
vertex -165 140 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -165 125 -90
vertex -165 140 0
vertex -165 125 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -165 140 -90
vertex -180 140 -90
vertex -180 140 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -165 140 -90
vertex -180 140 0
vertex -165 140 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -180 140 -90
vertex -180 125 -90
vertex -180 125 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -180 140 -90
vertex -180 125 0
vertex -180 140 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -180 125 0
vertex -165 125 0
vertex -165 140 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -180 125 0
vertex -165 140 0
vertex -180 140 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -180 140 -90
vertex -165 140 -90
vertex -165 125 -90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -180 140 -90
vertex -165 125 -90
vertex -180 125 -90
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 205 -140 -90
vertex 220 -140 -90
vertex 220 -140 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 205 -140 -90
vertex 220 -140 0
vertex 205 -140 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 220 -140 -90
vertex 220 -125 -90
vertex 220 -125 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 220 -140 -90
vertex 220 -125 0
vertex 220 -140 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 220 -125 -90
vertex 205 -125 -90
vertex 205 -125 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 220 -125 -90
vertex 205 -125 0
vertex 220 -125 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 205 -125 -90
vertex 205 -140 -90
vertex 205 -140 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 205 -125 -90
vertex 205 -140 0
vertex 205 -125 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 205 -140 0
vertex 220 -140 0
vertex 220 -125 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 205 -140 0
vertex 220 -125 0
vertex 205 -125 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 205 -125 -90
vertex 220 -125 -90
vertex 220 -140 -90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 205 -125 -90
vertex 220 -140 -90
vertex 205 -140 -90
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 205 125 -90
vertex 220 125 -90
vertex 220 125 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 205 125 -90
vertex 220 125 0
vertex 205 125 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 220 125 -90
vertex 220 140 -90
vertex 220 140 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 220 125 -90
vertex 220 140 0
vertex 220 125 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 220 140 -90
vertex 205 140 -90
vertex 205 140 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 220 140 -90
vertex 205 140 0
vertex 220 140 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 205 140 -90
vertex 205 125 -90
vertex 205 125 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 205 140 -90
vertex 205 125 0
vertex 205 140 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 205 125 0
vertex 220 125 0
vertex 220 140 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 205 125 0
vertex 220 140 0
vertex 205 140 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 205 140 -90
vertex 220 140 -90
vertex 220 125 -90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 205 140 -90
vertex 220 125 -90
vertex 205 125 -90
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 82 0 14
vertex 71 41 14
vertex 71 41 220
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 82 0 14
vertex 71 41 220
vertex 82 0 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 0 220
vertex 71 41 220
vertex 50 29 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 0 220
vertex 50 29 220
vertex 58 0 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 0 14
vertex 50 29 14
vertex 71 41 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 0 14
vertex 71 41 14
vertex 82 0 14
endloop
endfacet
facet normal -0.96 -0.27 0
outer loop
vertex 58 0 220
vertex 50 29 220
vertex 50 29 14
endloop
endfacet
facet normal -0.96 -0.27 0
outer loop
vertex 58 0 220
vertex 50 29 14
vertex 58 0 14
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 71 41 14
vertex 41 71 14
vertex 41 71 220
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 71 41 14
vertex 41 71 220
vertex 71 41 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 41 220
vertex 41 71 220
vertex 29 50 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 41 220
vertex 29 50 220
vertex 50 29 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 29 14
vertex 29 50 14
vertex 41 71 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 29 14
vertex 41 71 14
vertex 71 41 14
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex 50 29 220
vertex 29 50 220
vertex 29 50 14
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex 50 29 220
vertex 29 50 14
vertex 50 29 14
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 41 71 14
vertex 0 82 14
vertex 0 82 220
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 41 71 14
vertex 0 82 220
vertex 41 71 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 71 220
vertex 0 82 220
vertex 0 58 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 71 220
vertex 0 58 220
vertex 29 50 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 29 50 14
vertex 0 58 14
vertex 0 82 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 29 50 14
vertex 0 82 14
vertex 41 71 14
endloop
endfacet
facet normal -0.27 -0.96 0
outer loop
vertex 29 50 220
vertex 0 58 220
vertex 0 58 14
endloop
endfacet
facet normal -0.27 -0.96 0
outer loop
vertex 29 50 220
vertex 0 58 14
vertex 29 50 14
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 82 14
vertex -41 71 14
vertex -41 71 220
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 82 14
vertex -41 71 220
vertex 0 82 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 82 220
vertex -41 71 220
vertex -29 50 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 82 220
vertex -29 50 220
vertex 0 58 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 58 14
vertex -29 50 14
vertex -41 71 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 58 14
vertex -41 71 14
vertex 0 82 14
endloop
endfacet
facet normal 0.27 -0.96 0
outer loop
vertex 0 58 220
vertex -29 50 220
vertex -29 50 14
endloop
endfacet
facet normal 0.27 -0.96 0
outer loop
vertex 0 58 220
vertex -29 50 14
vertex 0 58 14
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -41 71 14
vertex -71 41 14
vertex -71 41 220
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -41 71 14
vertex -71 41 220
vertex -41 71 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -41 71 220
vertex -71 41 220
vertex -50 29 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -41 71 220
vertex -50 29 220
vertex -29 50 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 50 14
vertex -50 29 14
vertex -71 41 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 50 14
vertex -71 41 14
vertex -41 71 14
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex -29 50 220
vertex -50 29 220
vertex -50 29 14
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex -29 50 220
vertex -50 29 14
vertex -29 50 14
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -71 41 14
vertex -82 0 14
vertex -82 0 220
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -71 41 14
vertex -82 0 220
vertex -71 41 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -71 41 220
vertex -82 0 220
vertex -58 0 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -71 41 220
vertex -58 0 220
vertex -50 29 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -50 29 14
vertex -58 0 14
vertex -82 0 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -50 29 14
vertex -82 0 14
vertex -71 41 14
endloop
endfacet
facet normal 0.96 -0.27 0
outer loop
vertex -50 29 220
vertex -58 0 220
vertex -58 0 14
endloop
endfacet
facet normal 0.96 -0.27 0
outer loop
vertex -50 29 220
vertex -58 0 14
vertex -50 29 14
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -82 0 14
vertex -71 -41 14
vertex -71 -41 220
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -82 0 14
vertex -71 -41 220
vertex -82 0 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 0 220
vertex -71 -41 220
vertex -50 -29 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 0 220
vertex -50 -29 220
vertex -58 0 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 0 14
vertex -50 -29 14
vertex -71 -41 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 0 14
vertex -71 -41 14
vertex -82 0 14
endloop
endfacet
facet normal 0.96 0.27 0
outer loop
vertex -58 0 220
vertex -50 -29 220
vertex -50 -29 14
endloop
endfacet
facet normal 0.96 0.27 0
outer loop
vertex -58 0 220
vertex -50 -29 14
vertex -58 0 14
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -71 -41 14
vertex -41 -71 14
vertex -41 -71 220
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -71 -41 14
vertex -41 -71 220
vertex -71 -41 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -71 -41 220
vertex -41 -71 220
vertex -29 -50 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -71 -41 220
vertex -29 -50 220
vertex -50 -29 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -50 -29 14
vertex -29 -50 14
vertex -41 -71 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -50 -29 14
vertex -41 -71 14
vertex -71 -41 14
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex -50 -29 220
vertex -29 -50 220
vertex -29 -50 14
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex -50 -29 220
vertex -29 -50 14
vertex -50 -29 14
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -41 -71 14
vertex 0 -82 14
vertex 0 -82 220
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -41 -71 14
vertex 0 -82 220
vertex -41 -71 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -41 -71 220
vertex 0 -82 220
vertex 0 -58 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -41 -71 220
vertex 0 -58 220
vertex -29 -50 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 -50 14
vertex 0 -58 14
vertex 0 -82 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 -50 14
vertex 0 -82 14
vertex -41 -71 14
endloop
endfacet
facet normal 0.27 0.96 0
outer loop
vertex -29 -50 220
vertex 0 -58 220
vertex 0 -58 14
endloop
endfacet
facet normal 0.27 0.96 0
outer loop
vertex -29 -50 220
vertex 0 -58 14
vertex -29 -50 14
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -82 14
vertex 41 -71 14
vertex 41 -71 220
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -82 14
vertex 41 -71 220
vertex 0 -82 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -82 220
vertex 41 -71 220
vertex 29 -50 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -82 220
vertex 29 -50 220
vertex 0 -58 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -58 14
vertex 29 -50 14
vertex 41 -71 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -58 14
vertex 41 -71 14
vertex 0 -82 14
endloop
endfacet
facet normal -0.27 0.96 0
outer loop
vertex 0 -58 220
vertex 29 -50 220
vertex 29 -50 14
endloop
endfacet
facet normal -0.27 0.96 0
outer loop
vertex 0 -58 220
vertex 29 -50 14
vertex 0 -58 14
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 41 -71 14
vertex 71 -41 14
vertex 71 -41 220
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 41 -71 14
vertex 71 -41 220
vertex 41 -71 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 -71 220
vertex 71 -41 220
vertex 50 -29 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 -71 220
vertex 50 -29 220
vertex 29 -50 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 29 -50 14
vertex 50 -29 14
vertex 71 -41 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 29 -50 14
vertex 71 -41 14
vertex 41 -71 14
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex 29 -50 220
vertex 50 -29 220
vertex 50 -29 14
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex 29 -50 220
vertex 50 -29 14
vertex 29 -50 14
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 71 -41 14
vertex 82 0 14
vertex 82 0 220
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 71 -41 14
vertex 82 0 220
vertex 71 -41 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 -41 220
vertex 82 0 220
vertex 58 0 220
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 -41 220
vertex 58 0 220
vertex 50 -29 220
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -29 14
vertex 58 0 14
vertex 82 0 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -29 14
vertex 82 0 14
vertex 71 -41 14
endloop
endfacet
facet normal -0.96 0.27 0
outer loop
vertex 50 -29 220
vertex 58 0 220
vertex 58 0 14
endloop
endfacet
facet normal -0.96 0.27 0
outer loop
vertex 50 -29 220
vertex 58 0 14
vertex 50 -29 14
endloop
endfacet
facet normal 0.96 0.27 0
outer loop
vertex 58 0 16
vertex 50 29 16
vertex 50 29 170
endloop
endfacet
facet normal 0.96 0.27 0
outer loop
vertex 58 0 16
vertex 50 29 170
vertex 58 0 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 58 0 170
vertex 50 29 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 50 29 16
vertex 58 0 16
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 50 29 16
vertex 29 50 16
vertex 29 50 170
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 50 29 16
vertex 29 50 170
vertex 50 29 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 50 29 170
vertex 29 50 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 29 50 16
vertex 50 29 16
endloop
endfacet
facet normal 0.27 0.96 0
outer loop
vertex 29 50 16
vertex 0 58 16
vertex 0 58 170
endloop
endfacet
facet normal 0.27 0.96 0
outer loop
vertex 29 50 16
vertex 0 58 170
vertex 29 50 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 29 50 170
vertex 0 58 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 0 58 16
vertex 29 50 16
endloop
endfacet
facet normal -0.27 0.96 0
outer loop
vertex 0 58 16
vertex -29 50 16
vertex -29 50 170
endloop
endfacet
facet normal -0.27 0.96 0
outer loop
vertex 0 58 16
vertex -29 50 170
vertex 0 58 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 0 58 170
vertex -29 50 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex -29 50 16
vertex 0 58 16
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -29 50 16
vertex -50 29 16
vertex -50 29 170
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -29 50 16
vertex -50 29 170
vertex -29 50 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex -29 50 170
vertex -50 29 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex -50 29 16
vertex -29 50 16
endloop
endfacet
facet normal -0.96 0.27 0
outer loop
vertex -50 29 16
vertex -58 0 16
vertex -58 0 170
endloop
endfacet
facet normal -0.96 0.27 0
outer loop
vertex -50 29 16
vertex -58 0 170
vertex -50 29 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex -50 29 170
vertex -58 0 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex -58 0 16
vertex -50 29 16
endloop
endfacet
facet normal -0.96 -0.27 0
outer loop
vertex -58 0 16
vertex -50 -29 16
vertex -50 -29 170
endloop
endfacet
facet normal -0.96 -0.27 0
outer loop
vertex -58 0 16
vertex -50 -29 170
vertex -58 0 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex -58 0 170
vertex -50 -29 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex -50 -29 16
vertex -58 0 16
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -50 -29 16
vertex -29 -50 16
vertex -29 -50 170
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -50 -29 16
vertex -29 -50 170
vertex -50 -29 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex -50 -29 170
vertex -29 -50 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex -29 -50 16
vertex -50 -29 16
endloop
endfacet
facet normal -0.27 -0.96 0
outer loop
vertex -29 -50 16
vertex 0 -58 16
vertex 0 -58 170
endloop
endfacet
facet normal -0.27 -0.96 0
outer loop
vertex -29 -50 16
vertex 0 -58 170
vertex -29 -50 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex -29 -50 170
vertex 0 -58 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 0 -58 16
vertex -29 -50 16
endloop
endfacet
facet normal 0.27 -0.96 0
outer loop
vertex 0 -58 16
vertex 29 -50 16
vertex 29 -50 170
endloop
endfacet
facet normal 0.27 -0.96 0
outer loop
vertex 0 -58 16
vertex 29 -50 170
vertex 0 -58 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 0 -58 170
vertex 29 -50 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 29 -50 16
vertex 0 -58 16
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 29 -50 16
vertex 50 -29 16
vertex 50 -29 170
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 29 -50 16
vertex 50 -29 170
vertex 29 -50 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 29 -50 170
vertex 50 -29 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 50 -29 16
vertex 29 -50 16
endloop
endfacet
facet normal 0.96 -0.27 0
outer loop
vertex 50 -29 16
vertex 58 0 16
vertex 58 0 170
endloop
endfacet
facet normal 0.96 -0.27 0
outer loop
vertex 50 -29 16
vertex 58 0 170
vertex 50 -29 170
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 170
vertex 50 -29 170
vertex 58 0 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 16
vertex 58 0 16
vertex 50 -29 16
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 42
vertex 85 49 42
vertex 85 49 58
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 42
vertex 85 49 58
vertex 98 0 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 58
vertex 85 49 58
vertex 71 41 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 58
vertex 71 41 58
vertex 82 0 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 42
vertex 71 41 42
vertex 85 49 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 42
vertex 85 49 42
vertex 98 0 42
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 42
vertex 49 85 42
vertex 49 85 58
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 42
vertex 49 85 58
vertex 85 49 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 58
vertex 49 85 58
vertex 41 71 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 58
vertex 41 71 58
vertex 71 41 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 42
vertex 41 71 42
vertex 49 85 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 42
vertex 49 85 42
vertex 85 49 42
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 42
vertex 0 98 42
vertex 0 98 58
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 42
vertex 0 98 58
vertex 49 85 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 58
vertex 0 98 58
vertex 0 82 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 58
vertex 0 82 58
vertex 41 71 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 42
vertex 0 82 42
vertex 0 98 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 42
vertex 0 98 42
vertex 49 85 42
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 42
vertex -49 85 42
vertex -49 85 58
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 42
vertex -49 85 58
vertex 0 98 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 58
vertex -49 85 58
vertex -41 71 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 58
vertex -41 71 58
vertex 0 82 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 42
vertex -41 71 42
vertex -49 85 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 42
vertex -49 85 42
vertex 0 98 42
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 42
vertex -85 49 42
vertex -85 49 58
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 42
vertex -85 49 58
vertex -49 85 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 58
vertex -85 49 58
vertex -71 41 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 58
vertex -71 41 58
vertex -41 71 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 42
vertex -71 41 42
vertex -85 49 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 42
vertex -85 49 42
vertex -49 85 42
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 42
vertex -98 0 42
vertex -98 0 58
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 42
vertex -98 0 58
vertex -85 49 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 58
vertex -98 0 58
vertex -82 0 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 58
vertex -82 0 58
vertex -71 41 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 42
vertex -82 0 42
vertex -98 0 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 42
vertex -98 0 42
vertex -85 49 42
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 42
vertex -85 -49 42
vertex -85 -49 58
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 42
vertex -85 -49 58
vertex -98 0 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 58
vertex -85 -49 58
vertex -71 -41 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 58
vertex -71 -41 58
vertex -82 0 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 42
vertex -71 -41 42
vertex -85 -49 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 42
vertex -85 -49 42
vertex -98 0 42
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 42
vertex -49 -85 42
vertex -49 -85 58
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 42
vertex -49 -85 58
vertex -85 -49 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 58
vertex -49 -85 58
vertex -41 -71 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 58
vertex -41 -71 58
vertex -71 -41 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 42
vertex -41 -71 42
vertex -49 -85 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 42
vertex -49 -85 42
vertex -85 -49 42
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 42
vertex 0 -98 42
vertex 0 -98 58
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 42
vertex 0 -98 58
vertex -49 -85 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 58
vertex 0 -98 58
vertex 0 -82 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 58
vertex 0 -82 58
vertex -41 -71 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 42
vertex 0 -82 42
vertex 0 -98 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 42
vertex 0 -98 42
vertex -49 -85 42
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 42
vertex 49 -85 42
vertex 49 -85 58
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 42
vertex 49 -85 58
vertex 0 -98 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 58
vertex 49 -85 58
vertex 41 -71 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 58
vertex 41 -71 58
vertex 0 -82 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 42
vertex 41 -71 42
vertex 49 -85 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 42
vertex 49 -85 42
vertex 0 -98 42
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 42
vertex 85 -49 42
vertex 85 -49 58
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 42
vertex 85 -49 58
vertex 49 -85 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 58
vertex 85 -49 58
vertex 71 -41 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 58
vertex 71 -41 58
vertex 41 -71 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 42
vertex 71 -41 42
vertex 85 -49 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 42
vertex 85 -49 42
vertex 49 -85 42
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 42
vertex 98 0 42
vertex 98 0 58
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 42
vertex 98 0 58
vertex 85 -49 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 58
vertex 98 0 58
vertex 82 0 58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 58
vertex 82 0 58
vertex 71 -41 58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 42
vertex 82 0 42
vertex 98 0 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 42
vertex 98 0 42
vertex 85 -49 42
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 74
vertex 85 49 74
vertex 85 49 90
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 74
vertex 85 49 90
vertex 98 0 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 90
vertex 85 49 90
vertex 71 41 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 90
vertex 71 41 90
vertex 82 0 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 74
vertex 71 41 74
vertex 85 49 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 74
vertex 85 49 74
vertex 98 0 74
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 74
vertex 49 85 74
vertex 49 85 90
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 74
vertex 49 85 90
vertex 85 49 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 90
vertex 49 85 90
vertex 41 71 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 90
vertex 41 71 90
vertex 71 41 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 74
vertex 41 71 74
vertex 49 85 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 74
vertex 49 85 74
vertex 85 49 74
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 74
vertex 0 98 74
vertex 0 98 90
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 74
vertex 0 98 90
vertex 49 85 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 90
vertex 0 98 90
vertex 0 82 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 90
vertex 0 82 90
vertex 41 71 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 74
vertex 0 82 74
vertex 0 98 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 74
vertex 0 98 74
vertex 49 85 74
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 74
vertex -49 85 74
vertex -49 85 90
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 74
vertex -49 85 90
vertex 0 98 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 90
vertex -49 85 90
vertex -41 71 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 90
vertex -41 71 90
vertex 0 82 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 74
vertex -41 71 74
vertex -49 85 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 74
vertex -49 85 74
vertex 0 98 74
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 74
vertex -85 49 74
vertex -85 49 90
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 74
vertex -85 49 90
vertex -49 85 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 90
vertex -85 49 90
vertex -71 41 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 90
vertex -71 41 90
vertex -41 71 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 74
vertex -71 41 74
vertex -85 49 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 74
vertex -85 49 74
vertex -49 85 74
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 74
vertex -98 0 74
vertex -98 0 90
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 74
vertex -98 0 90
vertex -85 49 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 90
vertex -98 0 90
vertex -82 0 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 90
vertex -82 0 90
vertex -71 41 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 74
vertex -82 0 74
vertex -98 0 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 74
vertex -98 0 74
vertex -85 49 74
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 74
vertex -85 -49 74
vertex -85 -49 90
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 74
vertex -85 -49 90
vertex -98 0 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 90
vertex -85 -49 90
vertex -71 -41 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 90
vertex -71 -41 90
vertex -82 0 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 74
vertex -71 -41 74
vertex -85 -49 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 74
vertex -85 -49 74
vertex -98 0 74
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 74
vertex -49 -85 74
vertex -49 -85 90
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 74
vertex -49 -85 90
vertex -85 -49 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 90
vertex -49 -85 90
vertex -41 -71 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 90
vertex -41 -71 90
vertex -71 -41 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 74
vertex -41 -71 74
vertex -49 -85 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 74
vertex -49 -85 74
vertex -85 -49 74
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 74
vertex 0 -98 74
vertex 0 -98 90
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 74
vertex 0 -98 90
vertex -49 -85 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 90
vertex 0 -98 90
vertex 0 -82 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 90
vertex 0 -82 90
vertex -41 -71 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 74
vertex 0 -82 74
vertex 0 -98 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 74
vertex 0 -98 74
vertex -49 -85 74
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 74
vertex 49 -85 74
vertex 49 -85 90
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 74
vertex 49 -85 90
vertex 0 -98 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 90
vertex 49 -85 90
vertex 41 -71 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 90
vertex 41 -71 90
vertex 0 -82 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 74
vertex 41 -71 74
vertex 49 -85 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 74
vertex 49 -85 74
vertex 0 -98 74
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 74
vertex 85 -49 74
vertex 85 -49 90
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 74
vertex 85 -49 90
vertex 49 -85 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 90
vertex 85 -49 90
vertex 71 -41 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 90
vertex 71 -41 90
vertex 41 -71 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 74
vertex 71 -41 74
vertex 85 -49 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 74
vertex 85 -49 74
vertex 49 -85 74
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 74
vertex 98 0 74
vertex 98 0 90
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 74
vertex 98 0 90
vertex 85 -49 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 90
vertex 98 0 90
vertex 82 0 90
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 90
vertex 82 0 90
vertex 71 -41 90
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 74
vertex 82 0 74
vertex 98 0 74
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 74
vertex 98 0 74
vertex 85 -49 74
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 106
vertex 85 49 106
vertex 85 49 122
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 106
vertex 85 49 122
vertex 98 0 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 122
vertex 85 49 122
vertex 71 41 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 122
vertex 71 41 122
vertex 82 0 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 106
vertex 71 41 106
vertex 85 49 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 106
vertex 85 49 106
vertex 98 0 106
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 106
vertex 49 85 106
vertex 49 85 122
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 106
vertex 49 85 122
vertex 85 49 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 122
vertex 49 85 122
vertex 41 71 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 122
vertex 41 71 122
vertex 71 41 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 106
vertex 41 71 106
vertex 49 85 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 106
vertex 49 85 106
vertex 85 49 106
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 106
vertex 0 98 106
vertex 0 98 122
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 106
vertex 0 98 122
vertex 49 85 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 122
vertex 0 98 122
vertex 0 82 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 122
vertex 0 82 122
vertex 41 71 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 106
vertex 0 82 106
vertex 0 98 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 106
vertex 0 98 106
vertex 49 85 106
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 106
vertex -49 85 106
vertex -49 85 122
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 106
vertex -49 85 122
vertex 0 98 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 122
vertex -49 85 122
vertex -41 71 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 122
vertex -41 71 122
vertex 0 82 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 106
vertex -41 71 106
vertex -49 85 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 106
vertex -49 85 106
vertex 0 98 106
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 106
vertex -85 49 106
vertex -85 49 122
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 106
vertex -85 49 122
vertex -49 85 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 122
vertex -85 49 122
vertex -71 41 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 122
vertex -71 41 122
vertex -41 71 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 106
vertex -71 41 106
vertex -85 49 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 106
vertex -85 49 106
vertex -49 85 106
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 106
vertex -98 0 106
vertex -98 0 122
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 106
vertex -98 0 122
vertex -85 49 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 122
vertex -98 0 122
vertex -82 0 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 122
vertex -82 0 122
vertex -71 41 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 106
vertex -82 0 106
vertex -98 0 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 106
vertex -98 0 106
vertex -85 49 106
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 106
vertex -85 -49 106
vertex -85 -49 122
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 106
vertex -85 -49 122
vertex -98 0 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 122
vertex -85 -49 122
vertex -71 -41 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 122
vertex -71 -41 122
vertex -82 0 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 106
vertex -71 -41 106
vertex -85 -49 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 106
vertex -85 -49 106
vertex -98 0 106
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 106
vertex -49 -85 106
vertex -49 -85 122
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 106
vertex -49 -85 122
vertex -85 -49 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 122
vertex -49 -85 122
vertex -41 -71 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 122
vertex -41 -71 122
vertex -71 -41 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 106
vertex -41 -71 106
vertex -49 -85 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 106
vertex -49 -85 106
vertex -85 -49 106
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 106
vertex 0 -98 106
vertex 0 -98 122
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 106
vertex 0 -98 122
vertex -49 -85 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 122
vertex 0 -98 122
vertex 0 -82 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 122
vertex 0 -82 122
vertex -41 -71 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 106
vertex 0 -82 106
vertex 0 -98 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 106
vertex 0 -98 106
vertex -49 -85 106
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 106
vertex 49 -85 106
vertex 49 -85 122
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 106
vertex 49 -85 122
vertex 0 -98 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 122
vertex 49 -85 122
vertex 41 -71 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 122
vertex 41 -71 122
vertex 0 -82 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 106
vertex 41 -71 106
vertex 49 -85 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 106
vertex 49 -85 106
vertex 0 -98 106
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 106
vertex 85 -49 106
vertex 85 -49 122
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 106
vertex 85 -49 122
vertex 49 -85 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 122
vertex 85 -49 122
vertex 71 -41 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 122
vertex 71 -41 122
vertex 41 -71 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 106
vertex 71 -41 106
vertex 85 -49 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 106
vertex 85 -49 106
vertex 49 -85 106
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 106
vertex 98 0 106
vertex 98 0 122
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 106
vertex 98 0 122
vertex 85 -49 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 122
vertex 98 0 122
vertex 82 0 122
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 122
vertex 82 0 122
vertex 71 -41 122
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 106
vertex 82 0 106
vertex 98 0 106
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 106
vertex 98 0 106
vertex 85 -49 106
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 138
vertex 85 49 138
vertex 85 49 154
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 138
vertex 85 49 154
vertex 98 0 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 154
vertex 85 49 154
vertex 71 41 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 154
vertex 71 41 154
vertex 82 0 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 138
vertex 71 41 138
vertex 85 49 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 138
vertex 85 49 138
vertex 98 0 138
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 138
vertex 49 85 138
vertex 49 85 154
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 138
vertex 49 85 154
vertex 85 49 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 154
vertex 49 85 154
vertex 41 71 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 154
vertex 41 71 154
vertex 71 41 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 138
vertex 41 71 138
vertex 49 85 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 138
vertex 49 85 138
vertex 85 49 138
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 138
vertex 0 98 138
vertex 0 98 154
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 138
vertex 0 98 154
vertex 49 85 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 154
vertex 0 98 154
vertex 0 82 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 154
vertex 0 82 154
vertex 41 71 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 138
vertex 0 82 138
vertex 0 98 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 138
vertex 0 98 138
vertex 49 85 138
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 138
vertex -49 85 138
vertex -49 85 154
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 138
vertex -49 85 154
vertex 0 98 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 154
vertex -49 85 154
vertex -41 71 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 154
vertex -41 71 154
vertex 0 82 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 138
vertex -41 71 138
vertex -49 85 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 138
vertex -49 85 138
vertex 0 98 138
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 138
vertex -85 49 138
vertex -85 49 154
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 138
vertex -85 49 154
vertex -49 85 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 154
vertex -85 49 154
vertex -71 41 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 154
vertex -71 41 154
vertex -41 71 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 138
vertex -71 41 138
vertex -85 49 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 138
vertex -85 49 138
vertex -49 85 138
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 138
vertex -98 0 138
vertex -98 0 154
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 138
vertex -98 0 154
vertex -85 49 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 154
vertex -98 0 154
vertex -82 0 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 154
vertex -82 0 154
vertex -71 41 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 138
vertex -82 0 138
vertex -98 0 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 138
vertex -98 0 138
vertex -85 49 138
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 138
vertex -85 -49 138
vertex -85 -49 154
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 138
vertex -85 -49 154
vertex -98 0 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 154
vertex -85 -49 154
vertex -71 -41 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 154
vertex -71 -41 154
vertex -82 0 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 138
vertex -71 -41 138
vertex -85 -49 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 138
vertex -85 -49 138
vertex -98 0 138
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 138
vertex -49 -85 138
vertex -49 -85 154
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 138
vertex -49 -85 154
vertex -85 -49 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 154
vertex -49 -85 154
vertex -41 -71 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 154
vertex -41 -71 154
vertex -71 -41 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 138
vertex -41 -71 138
vertex -49 -85 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 138
vertex -49 -85 138
vertex -85 -49 138
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 138
vertex 0 -98 138
vertex 0 -98 154
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 138
vertex 0 -98 154
vertex -49 -85 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 154
vertex 0 -98 154
vertex 0 -82 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 154
vertex 0 -82 154
vertex -41 -71 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 138
vertex 0 -82 138
vertex 0 -98 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 138
vertex 0 -98 138
vertex -49 -85 138
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 138
vertex 49 -85 138
vertex 49 -85 154
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 138
vertex 49 -85 154
vertex 0 -98 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 154
vertex 49 -85 154
vertex 41 -71 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 154
vertex 41 -71 154
vertex 0 -82 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 138
vertex 41 -71 138
vertex 49 -85 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 138
vertex 49 -85 138
vertex 0 -98 138
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 138
vertex 85 -49 138
vertex 85 -49 154
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 138
vertex 85 -49 154
vertex 49 -85 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 154
vertex 85 -49 154
vertex 71 -41 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 154
vertex 71 -41 154
vertex 41 -71 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 138
vertex 71 -41 138
vertex 85 -49 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 138
vertex 85 -49 138
vertex 49 -85 138
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 138
vertex 98 0 138
vertex 98 0 154
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 138
vertex 98 0 154
vertex 85 -49 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 154
vertex 98 0 154
vertex 82 0 154
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 154
vertex 82 0 154
vertex 71 -41 154
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 138
vertex 82 0 138
vertex 98 0 138
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 138
vertex 98 0 138
vertex 85 -49 138
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 170
vertex 85 49 170
vertex 85 49 186
endloop
endfacet
facet normal 0.97 0.26 0
outer loop
vertex 98 0 170
vertex 85 49 186
vertex 98 0 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 186
vertex 85 49 186
vertex 71 41 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 98 0 186
vertex 71 41 186
vertex 82 0 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 170
vertex 71 41 170
vertex 85 49 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 0 170
vertex 85 49 170
vertex 98 0 170
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 170
vertex 49 85 170
vertex 49 85 186
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex 85 49 170
vertex 49 85 186
vertex 85 49 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 186
vertex 49 85 186
vertex 41 71 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 49 186
vertex 41 71 186
vertex 71 41 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 170
vertex 41 71 170
vertex 49 85 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 41 170
vertex 49 85 170
vertex 85 49 170
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 170
vertex 0 98 170
vertex 0 98 186
endloop
endfacet
facet normal 0.26 0.97 0
outer loop
vertex 49 85 170
vertex 0 98 186
vertex 49 85 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 186
vertex 0 98 186
vertex 0 82 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 85 186
vertex 0 82 186
vertex 41 71 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 170
vertex 0 82 170
vertex 0 98 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 71 170
vertex 0 98 170
vertex 49 85 170
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 170
vertex -49 85 170
vertex -49 85 186
endloop
endfacet
facet normal -0.26 0.97 0
outer loop
vertex 0 98 170
vertex -49 85 186
vertex 0 98 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 186
vertex -49 85 186
vertex -41 71 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 98 186
vertex -41 71 186
vertex 0 82 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 170
vertex -41 71 170
vertex -49 85 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 82 170
vertex -49 85 170
vertex 0 98 170
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 170
vertex -85 49 170
vertex -85 49 186
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -49 85 170
vertex -85 49 186
vertex -49 85 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 186
vertex -85 49 186
vertex -71 41 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 85 186
vertex -71 41 186
vertex -41 71 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 170
vertex -71 41 170
vertex -85 49 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 71 170
vertex -85 49 170
vertex -49 85 170
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 170
vertex -98 0 170
vertex -98 0 186
endloop
endfacet
facet normal -0.97 0.26 0
outer loop
vertex -85 49 170
vertex -98 0 186
vertex -85 49 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 186
vertex -98 0 186
vertex -82 0 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 49 186
vertex -82 0 186
vertex -71 41 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 170
vertex -82 0 170
vertex -98 0 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 41 170
vertex -98 0 170
vertex -85 49 170
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 170
vertex -85 -49 170
vertex -85 -49 186
endloop
endfacet
facet normal -0.97 -0.26 0
outer loop
vertex -98 0 170
vertex -85 -49 186
vertex -98 0 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 186
vertex -85 -49 186
vertex -71 -41 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -98 0 186
vertex -71 -41 186
vertex -82 0 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 170
vertex -71 -41 170
vertex -85 -49 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 0 170
vertex -85 -49 170
vertex -98 0 170
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 170
vertex -49 -85 170
vertex -49 -85 186
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -85 -49 170
vertex -49 -85 186
vertex -85 -49 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 186
vertex -49 -85 186
vertex -41 -71 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -85 -49 186
vertex -41 -71 186
vertex -71 -41 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 170
vertex -41 -71 170
vertex -49 -85 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -71 -41 170
vertex -49 -85 170
vertex -85 -49 170
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 170
vertex 0 -98 170
vertex 0 -98 186
endloop
endfacet
facet normal -0.26 -0.97 0
outer loop
vertex -49 -85 170
vertex 0 -98 186
vertex -49 -85 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 186
vertex 0 -98 186
vertex 0 -82 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -49 -85 186
vertex 0 -82 186
vertex -41 -71 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 170
vertex 0 -82 170
vertex 0 -98 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -41 -71 170
vertex 0 -98 170
vertex -49 -85 170
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 170
vertex 49 -85 170
vertex 49 -85 186
endloop
endfacet
facet normal 0.26 -0.97 0
outer loop
vertex 0 -98 170
vertex 49 -85 186
vertex 0 -98 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 186
vertex 49 -85 186
vertex 41 -71 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -98 186
vertex 41 -71 186
vertex 0 -82 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 170
vertex 41 -71 170
vertex 49 -85 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -82 170
vertex 49 -85 170
vertex 0 -98 170
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 170
vertex 85 -49 170
vertex 85 -49 186
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex 49 -85 170
vertex 85 -49 186
vertex 49 -85 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 186
vertex 85 -49 186
vertex 71 -41 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 49 -85 186
vertex 71 -41 186
vertex 41 -71 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 170
vertex 71 -41 170
vertex 85 -49 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 41 -71 170
vertex 85 -49 170
vertex 49 -85 170
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 170
vertex 98 0 170
vertex 98 0 186
endloop
endfacet
facet normal 0.97 -0.26 0
outer loop
vertex 85 -49 170
vertex 98 0 186
vertex 85 -49 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 186
vertex 98 0 186
vertex 82 0 186
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 85 -49 186
vertex 82 0 186
vertex 71 -41 186
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 170
vertex 82 0 170
vertex 98 0 170
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -41 170
vertex 98 0 170
vertex 85 -49 170
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93 -11 14
vertex 115 -11 14
vertex 115 -11 205
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93 -11 14
vertex 115 -11 205
vertex 93 -11 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 115 -11 14
vertex 115 11 14
vertex 115 11 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 115 -11 14
vertex 115 11 205
vertex 115 -11 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 115 11 14
vertex 93 11 14
vertex 93 11 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 115 11 14
vertex 93 11 205
vertex 115 11 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93 11 14
vertex 93 -11 14
vertex 93 -11 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93 11 14
vertex 93 -11 205
vertex 93 11 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93 -11 205
vertex 115 -11 205
vertex 115 11 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93 -11 205
vertex 115 11 205
vertex 93 11 205
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 93 11 14
vertex 115 11 14
vertex 115 -11 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 93 11 14
vertex 115 -11 14
vertex 93 -11 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -115 -11 14
vertex -93 -11 14
vertex -93 -11 205
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -115 -11 14
vertex -93 -11 205
vertex -115 -11 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -93 -11 14
vertex -93 11 14
vertex -93 11 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -93 -11 14
vertex -93 11 205
vertex -93 -11 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -93 11 14
vertex -115 11 14
vertex -115 11 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -93 11 14
vertex -115 11 205
vertex -93 11 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -115 11 14
vertex -115 -11 14
vertex -115 -11 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -115 11 14
vertex -115 -11 205
vertex -115 11 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -115 -11 205
vertex -93 -11 205
vertex -93 11 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -115 -11 205
vertex -93 11 205
vertex -115 11 205
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -115 11 14
vertex -93 11 14
vertex -93 -11 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -115 11 14
vertex -93 -11 14
vertex -115 -11 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 93 14
vertex 11 93 14
vertex 11 93 205
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 93 14
vertex 11 93 205
vertex -11 93 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 93 14
vertex 11 115 14
vertex 11 115 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 93 14
vertex 11 115 205
vertex 11 93 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 115 14
vertex -11 115 14
vertex -11 115 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 115 14
vertex -11 115 205
vertex 11 115 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 115 14
vertex -11 93 14
vertex -11 93 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 115 14
vertex -11 93 205
vertex -11 115 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 93 205
vertex 11 93 205
vertex 11 115 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 93 205
vertex 11 115 205
vertex -11 115 205
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 115 14
vertex 11 115 14
vertex 11 93 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 115 14
vertex 11 93 14
vertex -11 93 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -115 14
vertex 11 -115 14
vertex 11 -115 205
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -115 14
vertex 11 -115 205
vertex -11 -115 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -115 14
vertex 11 -93 14
vertex 11 -93 205
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -115 14
vertex 11 -93 205
vertex 11 -115 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 -93 14
vertex -11 -93 14
vertex -11 -93 205
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 -93 14
vertex -11 -93 205
vertex 11 -93 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -93 14
vertex -11 -115 14
vertex -11 -115 205
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -93 14
vertex -11 -115 205
vertex -11 -93 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -115 205
vertex 11 -115 205
vertex 11 -93 205
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -115 205
vertex 11 -93 205
vertex -11 -93 205
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -93 14
vertex 11 -93 14
vertex 11 -115 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -93 14
vertex 11 -115 14
vertex -11 -115 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 60 -16 214
vertex 150 -16 214
vertex 150 -16 226
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 60 -16 214
vertex 150 -16 226
vertex 60 -16 226
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 150 -16 214
vertex 150 16 214
vertex 150 16 226
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 150 -16 214
vertex 150 16 226
vertex 150 -16 226
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 150 16 214
vertex 60 16 214
vertex 60 16 226
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 150 16 214
vertex 60 16 226
vertex 150 16 226
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 60 16 214
vertex 60 -16 214
vertex 60 -16 226
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 60 16 214
vertex 60 -16 226
vertex 60 16 226
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 60 -16 226
vertex 150 -16 226
vertex 150 16 226
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 60 -16 226
vertex 150 16 226
vertex 60 16 226
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 60 16 214
vertex 150 16 214
vertex 150 -16 214
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 60 16 214
vertex 150 -16 214
vertex 60 -16 214
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -160 -115 14
vertex -140 -115 14
vertex -140 -115 262
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -160 -115 14
vertex -140 -115 262
vertex -160 -115 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -140 -115 14
vertex -140 -95 14
vertex -140 -95 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -140 -115 14
vertex -140 -95 262
vertex -140 -115 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -140 -95 14
vertex -160 -95 14
vertex -160 -95 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -140 -95 14
vertex -160 -95 262
vertex -140 -95 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -160 -95 14
vertex -160 -115 14
vertex -160 -115 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -160 -95 14
vertex -160 -115 262
vertex -160 -95 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -160 -115 262
vertex -140 -115 262
vertex -140 -95 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -160 -115 262
vertex -140 -95 262
vertex -160 -95 262
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -160 -95 14
vertex -140 -95 14
vertex -140 -115 14
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -160 -95 14
vertex -140 -115 14
vertex -160 -115 14
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -165 -120 250
vertex -60 -120 250
vertex -60 -120 262
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -165 -120 250
vertex -60 -120 262
vertex -165 -120 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -60 -120 250
vertex -60 -90 250
vertex -60 -90 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -60 -120 250
vertex -60 -90 262
vertex -60 -120 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -60 -90 250
vertex -165 -90 250
vertex -165 -90 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -60 -90 250
vertex -165 -90 262
vertex -60 -90 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -165 -90 250
vertex -165 -120 250
vertex -165 -120 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -165 -90 250
vertex -165 -120 262
vertex -165 -90 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -165 -120 262
vertex -60 -120 262
vertex -60 -90 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -165 -120 262
vertex -60 -90 262
vertex -165 -90 262
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -165 -90 250
vertex -60 -90 250
vertex -60 -120 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -165 -90 250
vertex -60 -120 250
vertex -165 -120 250
endloop
endfacet
facet normal 0.97 0.25 0
outer loop
vertex -80 70 236
vertex -89 105 236
vertex -89 105 250
endloop
endfacet
facet normal 0.97 0.25 0
outer loop
vertex -80 70 236
vertex -89 105 250
vertex -80 70 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -80 70 250
vertex -89 105 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -89 105 236
vertex -80 70 236
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex -89 105 236
vertex -115 131 236
vertex -115 131 250
endloop
endfacet
facet normal 0.71 0.71 0
outer loop
vertex -89 105 236
vertex -115 131 250
vertex -89 105 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -89 105 250
vertex -115 131 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -115 131 236
vertex -89 105 236
endloop
endfacet
facet normal 0.25 0.97 0
outer loop
vertex -115 131 236
vertex -150 140 236
vertex -150 140 250
endloop
endfacet
facet normal 0.25 0.97 0
outer loop
vertex -115 131 236
vertex -150 140 250
vertex -115 131 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -115 131 250
vertex -150 140 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -150 140 236
vertex -115 131 236
endloop
endfacet
facet normal -0.25 0.97 0
outer loop
vertex -150 140 236
vertex -185 131 236
vertex -185 131 250
endloop
endfacet
facet normal -0.25 0.97 0
outer loop
vertex -150 140 236
vertex -185 131 250
vertex -150 140 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -150 140 250
vertex -185 131 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -185 131 236
vertex -150 140 236
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -185 131 236
vertex -211 105 236
vertex -211 105 250
endloop
endfacet
facet normal -0.71 0.71 0
outer loop
vertex -185 131 236
vertex -211 105 250
vertex -185 131 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -185 131 250
vertex -211 105 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -211 105 236
vertex -185 131 236
endloop
endfacet
facet normal -0.97 0.25 0
outer loop
vertex -211 105 236
vertex -220 70 236
vertex -220 70 250
endloop
endfacet
facet normal -0.97 0.25 0
outer loop
vertex -211 105 236
vertex -220 70 250
vertex -211 105 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -211 105 250
vertex -220 70 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -220 70 236
vertex -211 105 236
endloop
endfacet
facet normal -0.97 -0.25 0
outer loop
vertex -220 70 236
vertex -211 35 236
vertex -211 35 250
endloop
endfacet
facet normal -0.97 -0.25 0
outer loop
vertex -220 70 236
vertex -211 35 250
vertex -220 70 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -220 70 250
vertex -211 35 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -211 35 236
vertex -220 70 236
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -211 35 236
vertex -185 9 236
vertex -185 9 250
endloop
endfacet
facet normal -0.71 -0.71 0
outer loop
vertex -211 35 236
vertex -185 9 250
vertex -211 35 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -211 35 250
vertex -185 9 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -185 9 236
vertex -211 35 236
endloop
endfacet
facet normal -0.25 -0.97 0
outer loop
vertex -185 9 236
vertex -150 0 236
vertex -150 0 250
endloop
endfacet
facet normal -0.25 -0.97 0
outer loop
vertex -185 9 236
vertex -150 0 250
vertex -185 9 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -185 9 250
vertex -150 0 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -150 0 236
vertex -185 9 236
endloop
endfacet
facet normal 0.25 -0.97 0
outer loop
vertex -150 0 236
vertex -115 9 236
vertex -115 9 250
endloop
endfacet
facet normal 0.25 -0.97 0
outer loop
vertex -150 0 236
vertex -115 9 250
vertex -150 0 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -150 0 250
vertex -115 9 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -115 9 236
vertex -150 0 236
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex -115 9 236
vertex -89 35 236
vertex -89 35 250
endloop
endfacet
facet normal 0.71 -0.71 0
outer loop
vertex -115 9 236
vertex -89 35 250
vertex -115 9 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -115 9 250
vertex -89 35 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -89 35 236
vertex -115 9 236
endloop
endfacet
facet normal 0.97 -0.25 0
outer loop
vertex -89 35 236
vertex -80 70 236
vertex -80 70 250
endloop
endfacet
facet normal 0.97 -0.25 0
outer loop
vertex -89 35 236
vertex -80 70 250
vertex -89 35 250
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 70 250
vertex -89 35 250
vertex -80 70 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -150 70 236
vertex -80 70 236
vertex -89 35 236
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -160 -100 250
vertex -140 -100 250
vertex -140 -100 262
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -160 -100 250
vertex -140 -100 262
vertex -160 -100 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -140 -100 250
vertex -140 70 250
vertex -140 70 262
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -140 -100 250
vertex -140 70 262
vertex -140 -100 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -140 70 250
vertex -160 70 250
vertex -160 70 262
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -140 70 250
vertex -160 70 262
vertex -140 70 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -160 70 250
vertex -160 -100 250
vertex -160 -100 262
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -160 70 250
vertex -160 -100 262
vertex -160 70 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -160 -100 262
vertex -140 -100 262
vertex -140 70 262
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -160 -100 262
vertex -140 70 262
vertex -160 70 262
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -160 70 250
vertex -140 70 250
vertex -140 -100 250
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -160 70 250
vertex -140 -100 250
vertex -160 -100 250
endloop
endfacet
endsolid furnace
```

Want the detailed ones? These come straight from the app's own scene, and GitHub opens them in the same viewer: [the furnace, cut open](assets/3d/furnace.stl) and [the whole foundry](assets/3d/foundry.stl).

## How it is built

<img src="assets/readme/how.svg" width="100%" alt="Four floors pulled apart. Screens: React pages, the 3D foundry and phones. Server: sign-in, roles and services. Rules: plain functions for energy, tariff, anomaly and schedule. Records: SQLite and a sealed audit log.">

```mermaid
flowchart LR
  A[Meter readings] --> B[Energy per heat]
  B --> C{Used more<br>than expected?}
  C -- yes --> D[Show the reason]
  D --> E[Work out a better start]
  E --> F{Supervisor<br>decides}
  F -- approve --> G[Run the day]
  F -- reject --> E
  G --> H[Compare and prove]
  H --> A
```

Next.js 16, React 19, TypeScript, Tailwind CSS 4, three.js, Drizzle on SQLite. [The architecture notes](docs/ARCHITECTURE.md) cover the data model, the scheduler and security.

## Run it yourself

You need Node.js 20.9 or newer and pnpm 10.

```bash
pnpm install
cp .env.example .env
pnpm db:setup
pnpm dev
```

Open http://localhost:3000 and pick a person on the sign-in page. The demo password is `energyos-demo`.

| Sign in as | Role | Can do |
|---|---|---|
| `owner@foundry-a.test` | Owner | Everything, and also belongs to Foundry B |
| `supervisor@foundry-a.test` | Supervisor | Analyse, plan, approve or reject, record outcomes |
| `analyst@foundry-a.test` | Analyst | Import data, edit tariffs and plans, verify; cannot approve |
| `operator@foundry-a.test` | Operator | View, log and edit heats |
| `owner@foundry-b.test` | Owner of Foundry B | An empty factory, to see that data stays separate |

<details>
<summary><b>Commands</b></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build`, `pnpm start` | Production build and server |
| `pnpm lint`, `pnpm typecheck` | Code checks |
| `pnpm test` | Unit and integration tests, each on its own temporary database |
| `pnpm test:e2e` | Browser tests. Run `pnpm build` first. Add a name to run one suite, such as `pnpm test:e2e live`. To use a browser you already have, set `PLAYWRIGHT_CHROMIUM_PATH`. |
| `pnpm db:setup` | Apply migrations, and add the demo if the database is empty |
| `pnpm db:reset` | Delete and rebuild the database |
| `pnpm db:generate` | Make a migration after editing `src/db/schema.ts` |

</details>

<details>
<summary><b>Settings</b></summary>

| Variable | Default | What it does |
|---|---|---|
| `DATABASE_URL` | `file:./data/energyos.db` | Where the database lives |
| `SEED_DEMO_USERS` | `true` | Adds the demo sign-ins. Set `false` on any shared server. |
| `DEMO_PASSWORD` | `energyos-demo` | Password for the demo sign-ins |
| `ALLOW_REGISTRATION` | `true` | Lets people sign up; each gets a private practice factory |
| `COOKIE_SECURE` | `false` | Set `true` when you serve over HTTPS |
| `ANALYSIS_DEBOUNCE_MS` | `60000` | Wait before checking new meter data |
| `ALLOW_PRIVATE_WEBHOOKS` | `false` | Allows alerts to an internal address |
| `ENERGYOS_JOBS` | `true` | Background jobs: audit sealing, meter alerts, clean-up |

With `COOKIE_SECURE=true`, the server refuses to start if the demo sign-ins still use the default password.

</details>

<details>
<summary><b>Connect a meter</b></summary>

Create a token in Factory settings, then send readings:

```http
POST /api/ingest
Authorization: Bearer eos_...

{"readings":[{"timestamp":"2026-10-22T09:00:00+05:30","power_kw":512.4,"energy_kwh":8.54}]}
```

- A meter with only a running total can send `energy_kwh_total` instead. Resets and rollovers are detected.
- Limits: 512 KB per request and 120 requests a minute per token.
- Simulated factories refuse meter data.
- `GET /api/export/{heats|readings|anomalies|recommendations|delays|audit}?from=YYYY-MM-DD&to=YYYY-MM-DD` returns up to 31 days as CSV.
- `GET /api/health` checks the database.

Alerts can go to a webhook, signed with `X-EnergyOS-Signature: sha256=HMAC(secret, "timestamp.body")`.

</details>

## What it does not claim

- It has not been tested in a real foundry or with a real meter.
- The scheduler keeps the order of heats and does not model cranes, ladles or people.
- The Marathi and Hindi wording is a draft that no native speaker has checked.
- The lining estimate never replaces an inspection.

The [full list of assumptions and sources](docs/ASSUMPTIONS_AND_LIMITATIONS.md) says where each figure comes from.

## Read more

[Architecture](docs/ARCHITECTURE.md) · [Assumptions and limits](docs/ASSUMPTIONS_AND_LIMITATIONS.md) · [Three-minute demo](docs/DEMO_SCRIPT.md) · [Putting it on a server](docs/DEPLOYMENT.md)

Built by Kartik Chilkoti for the Yuva Yodha Energy Tech Hackathon 2026, Challenge 04.
