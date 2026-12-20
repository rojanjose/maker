---
layout: guide
title: "3D Printing Materials, Explained: From PLA to PPS"
description: What every common 3D printing material is for — PLA, PETG, TPU, ABS, ASA, nylon, polycarbonate, PPS and carbon-fiber blends — and what a printer needs before it can print each one.
nav: 3d-printers
section: 3D Printers
section_url: /sections/3d-printers.html
subhead: A printer is only as useful as the plastic you feed it. This chapter explains what each common material is actually for — from everyday PLA to exotic PPS — what the carbon-fiber spools really add, and how to decode the "materials" row on any printer's spec sheet.
author: rojan.dev
published: 2026-12-20
hero: /assets/images/3dp-filament-spools.jpg
hero_alt: Four spools of 3D printer filament in orange, purple, red and grey, each with a small balloon-dog figure printed in the same color in front of it
hero_caption: Four spools, and the same model printed from each. Color is the obvious difference between spools; the plastic itself is the one that matters.
hero_credit: 'Photo: <a href="https://commons.wikimedia.org/wiki/File:3D_Printing_Materials_(16863368275).jpg">Maurizio Pesce</a> / Wikimedia Commons (CC BY 2.0, cropped)'
---

## Why the material matters as much as the machine {#why-materials}

A printer's spec sheet tells you how fast it moves and how big it builds. The
spool decides whether the part survives. Print the same phone mount in two
plastics and one sags on the dashboard in the first heat wave while the other
outlasts the car — same file, same printer, same afternoon's work.

Four questions sort every material in this chapter:

- **How stiff and strong is it?** Will the part hold its shape under load,
  or bend?
- **How tough is it?** Toughness is not strength. A stiff material can still
  snap when dropped; a tough one bends, dents and survives.
- **How much heat can it take?** Every plastic has a temperature where it
  stops being rigid — far below the temperature that melts it. That number
  decides whether a part can live in a car, near a motor or in a dishwasher.
- **What will its surroundings do to it?** Sunlight, water, oil and solvents
  each ruin some plastics and leave others untouched.

There is a fifth question on the printer's side: **how hard is it to print?**
And here is the rule that organizes everything below — *the more a material
can take in use, the more it demands in printing*: a hotter nozzle, a hotter
bed, a closed chamber, a drier spool. A material's strengths and a printer's
price tag climb the same ladder.

Most of this chapter is about filament for FDM printers, because that's where
the choice is widest. Resin and powder get their own section
[near the end](#resin-powder). If FDM, resin and SLS are new words, read
[Chapter 1](what-is-3d-printing.html) first.

## The everyday three: PLA, PETG and TPU {#everyday}

These three print on any machine, open-frame included, and cover most of what
a home printer ever makes.

### PLA — the default

<figure>
  <img src="../assets/images/3dp-sample-pla-frog.jpg" alt="A small tree frog printed in white plastic, sitting beside a Canadian five-cent coin for scale">
  <figcaption>PLA holds fine detail: a tree frog printed in white PLA, with a five-cent coin for scale. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:White_PLA_Spool.jpg">Dennis Sylvester Hurd</a> / Wikimedia Commons (CC0, cropped)</span></figcaption>
</figure>

**Polylactic acid** is made from fermented plant sugars — corn starch or
sugarcane — and it is the reason desktop printing became a hobby rather than
a struggle. It melts low (**190–230 °C nozzle, 45–60 °C bed**), barely
shrinks as it cools, so it doesn't warp, smells faintly sweet rather than
chemical, holds crisp detail and is the cheapest spool on the shelf at
roughly $15–25 a kilogram.

It is also stiffer than most people expect — stiffer than PETG or ABS. The
weaknesses are elsewhere. PLA is **brittle**: it snaps rather than bends. It
**creeps**: a PLA clamp left under tension slowly relaxes. And it **softens
at about 55 °C**, which the inside of a parked car exceeds on a hot sunny
day. Outdoors, heat and sunlight finish it off.

**Use it for** prototypes, models, toys, organizers and almost anything that
lives indoors and carries no real load. The cosmetic variants — silk, matte,
marble, wood-filled, "PLA+" — are all PLA underneath and print the same way.

One asterisk: PLA is sold as compostable, but only an industrial composter
gets hot enough to break it down. The Plastics section explains
[why that label oversells](plastics-recycling.html#which-recycle).

### PETG — the step up

<figure>
  <img src="../assets/images/3dp-sample-petg-lamp.jpg" alt="A tall column printed in transparent and dark grey plastic, glowing blue from an LED strip inside, standing on a workshop table">
  <figcaption>PETG can be printed clear: the translucent panels of this lamp column, framed in slate-grey PETG, diffuse the LED strip inside. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Stratum_0_Warpcore_frickelraum.jpg">Larsan</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

**PETG** is a chemical cousin of the water-bottle plastic PET, modified so it
stays clear and prints easily instead of crystallizing. It runs a little
hotter (**230–260 °C nozzle, 70–85 °C bed**) and still needs no enclosure.

Where PLA snaps, PETG bends. It is less stiff but far tougher, holds its
shape to about 70 °C, and shrugs off water and most household chemicals. It
costs about the same as PLA.

The catches are all about printing. PETG **strings** — fine wisps between
parts — and it absorbs moisture, which makes the stringing worse. It also
bonds so hard to smooth build plates that it can tear chunks out of them; use
a textured sheet, or a layer of glue stick as a release agent.

**Use it for** functional parts: brackets, clips, planters, tool holders,
anything that gets wet or knocked about.

### TPU — the rubbery one

**Thermoplastic polyurethane** prints a part you can fold in half. Its
hardness is rated on the Shore A scale: **95A** is the common grade, about as
firm as a shopping-cart wheel, while 85A is softer, closer to a shoe heel.
It prints at **210–250 °C** on a barely warm bed (30–60 °C).

TPU is close to indestructible. It absorbs impact, resists abrasion, and its
layers fuse exceptionally well.

The difficulty is feeding it: soft filament buckles like cooked spaghetti
when pushed. Print slowly, prefer a **direct-drive extruder** (see the
[Chapter 1 glossary](what-is-3d-printing.html#glossary)), and expect
multi-spool feeders to refuse the softer grades. It also soaks up moisture
quickly, so dry it before use.

**Use it for** gaskets, feet, bumpers, phone cases, straps, wheels and
vibration mounts.

## The strong materials: ABS, ASA, nylon and PC {#engineering}

This is the group a spec sheet calls "strong", "engineering" or "advanced"
materials. What they share is not chemistry but behavior: all four shrink
enough while cooling to **warp** off the bed and split between layers in open
air. They need an **enclosure** to keep the whole part warm while it prints,
and a bed at 90 °C or more.

### ABS — the original engineering plastic

<figure>
  <img src="../assets/images/3dp-sample-abs-bust.jpg" alt="A hollow bust being printed in bright green plastic on a heated print bed, with the print head just above it">
  <figcaption>ABS mid-print: a hollow bust in green ABS, part-way through printing on a heated bed. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:3D_Printing_Zamenhof%27s_Head.jpg">Andrew Barney</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

**Acrylonitrile butadiene styrene** is the plastic of LEGO bricks and
appliance housings. It prints at **240–270 °C** on a **90–110 °C bed**,
inside an enclosure.

ABS is tough, takes knocks, and stays rigid to roughly 90–100 °C — enough for
a car interior or a part bolted near a motor. It is also the most workable
printed plastic: it sands, drills and glues well, and acetone vapor melts the
surface smooth and glossy.

The costs: it warps without an enclosure, it gives off styrene — the sharp
"hot plastic" smell — along with ultrafine particles
([more below](#safety)), and sunlight yellows and embrittles it.

### ASA — ABS for outdoors

**Acrylonitrile styrene acrylate** is ABS with one ingredient changed. The
butadiene rubber that sunlight attacks is replaced with an acrylate rubber
that it doesn't, giving roughly ten times the weather resistance. Printing
requirements, heat resistance and fumes are essentially the same as ABS.

**Use it for** anything that lives outside: garden fittings, roof and antenna
mounts, car exterior trim, signage. It is the reason many makers with an
enclosed printer no longer buy ABS at all.

### Nylon — tough and slippery

<figure>
  <img src="../assets/images/3dp-sample-nylon-nozzle.jpg" alt="A black printed nozzle part resting on a spool of black nylon filament, with a 3D printer in the background">
  <figcaption>A working part in nylon: a snow-machine nozzle printed in black nylon, resting on the spool it came from. It is the part shown printing at the top of Chapter 1. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:3D_printed_snow_machine_nozzle.jpg">Svitlana Lozova</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

**Nylon** (polyamide, **PA**) is the plastic of zip ties and gears. The
numbers after the name — PA6, PA12, PA6/66 — identify the chemistry; in
practice PA6 grades are stronger and stand more heat, while PA12 absorbs less
water. It prints at **250–300 °C** on a **90–110 °C bed**, usually with glue
stick, and an enclosure is recommended.

Nothing else on the shelf matches it for parts that move: nylon is tough,
survives being flexed thousands of times, and has a naturally slippery,
wear-resistant surface. Gears, hinges, bushings, snap-fits and cable chains
are nylon jobs.

Its weakness is **water**. Nylon pulls moisture out of room air so fast that
a spool left out overnight can print badly: the water flashes to steam in the
nozzle, and the filament pops, hisses and comes out rough and weak. It must
be dried and then fed from a sealed box ([how](#drying)). Finished parts keep
absorbing moisture too, growing slightly and turning more flexible. Plain
nylon is also quite bendy, which is why most nylon spools are sold
[fiber-filled](#fiber).

### PC — polycarbonate

**Polycarbonate** is the plastic of safety glasses and machine guards. It
prints at **260–290 °C** on a **100–120 °C bed** and needs an enclosure — it
warps harder than ABS.

PC has the highest impact strength of the common rigid filaments, holds its shape
to roughly 110–115 °C, and can be printed clear. It also absorbs moisture,
so it needs the same drying discipline as nylon.

Most spools labeled PC are **blends**, formulated to print cooler and warp
less in exchange for a little heat resistance. That's a good trade on a
desktop machine.

**Use it for** protective covers, load-bearing brackets, drone frames and
parts that sit near heat.

## PPS and the high-temperature tier {#pps}

**Polyphenylene sulfide** is where desktop printing meets industrial
plastics. Factories mold it into under-hood car parts, pump housings and
electrical connectors, for three reasons no material above can match:

- **Heat.** PPS is rated for continuous service above 200 °C. One
  manufacturer's carbon-fiber grade lists a heat-deflection temperature of
  264 °C — more than double polycarbonate's.
- **Chemicals.** No known solvent dissolves it below about 200 °C. Fuel, oil,
  coolant, acids and cleaners leave it alone.
- **Fire.** It is inherently flame-retardant: it self-extinguishes without
  the additives other plastics need to earn a V-0 flammability rating.

It also absorbs very little water and holds its dimensions precisely.

The price of admission is steep. PPS wants a **nozzle at 310–350 °C** —
beyond the 300 °C ceiling of most consumer printers — on a 90–120 °C bed in
a closed chamber, and many grades are specified for a chamber that is
*actively heated* to around 60 °C. Nearly all PPS filament is fiber-filled, so a
hardened nozzle is mandatory too. And the part isn't finished when the print
ends: PPS has to be **annealed** — baked for hours in an oven, at a
temperature the manufacturer specifies — before it reaches its rated heat
resistance. The filament itself ran about $130–190 for a 0.75 kg spool at US
retailers when we checked: roughly ten times the price of PLA.

For all that, the result is stiff but brittle. PPS is a specialist, not an
upgrade. Unless a part will sit beside an engine, a heater or aggressive
chemicals, nylon or PC does the job for a fraction of the cost and trouble.
If you need one PPS part a year, a print service is the sensible route.

One neighbor shares the tier: **PPA**, a high-temperature relative of nylon
that prints a little cooler than PPS, at roughly 285–320 °C. Beyond both sit
**PEEK** and **PEI** (sold as Ultem), which need nozzles around 400 °C or
more and chambers near or above 100 °C — industrial machines, not desktop
ones.

## Carbon- and glass-fiber blends {#fiber}

<figure>
  <img src="../assets/images/3dp-sample-cf-cobra.jpg" alt="A glossy blue Shelby Cobra replica with white racing stripes, 3D printed at Oak Ridge National Laboratory, parked in a paint booth">
  <figcaption>Fiber-filled printing at full scale: about 500 pounds of this Shelby Cobra replica were printed at Oak Ridge National Laboratory from plastic filled with 20 percent carbon fiber — the same idea as carbon-fiber filament, on a room-sized machine — then given an automotive paint finish. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Shelby_Cobra_that_was_first_3D_printed_at_ORNL.jpg">U.S. Department of Energy</a> / Wikimedia Commons (public domain)</span></figcaption>
</figure>

A "-CF" or "-GF" on the label means the base plastic has been mixed with
chopped carbon or glass fibers, typically 10–20 percent by weight. This is
not the carbon fiber of bike frames, which is built from long woven strands.
These are fibers a fraction of a millimeter long, stirred into plastic.

**What the fibers add:**

- **Stiffness.** Parts flex far less under load.
- **Stability.** Fibers restrain shrinkage, so the part warps less and holds
  dimensions better. This is why nylon-CF is much easier to print than plain
  nylon.
- **Heat resistance**, in nylon especially — one PA6-CF grade lists a
  heat-deflection temperature of 186 °C.
- **Finish.** A matte surface that hides layer lines.

**What they cost you:**

- **Toughness.** Fiber-filled parts snap where the plain plastic would bend.
- **Nothing gained between layers.** Fibers lie along each printed line and
  don't cross from one layer to the next, so a part is still weakest across
  its layer lines.
- **Your nozzle.** The fibers are abrasive enough to wear out a brass nozzle
  quickly. A **hardened steel nozzle** and hardened extruder gears are
  required, and a 0.6 mm nozzle clogs less than a 0.4 mm one.
- **Easy feeding.** Stiff, brittle filament can snap in tight bends and
  scours the tubes of multi-spool units.

So when a spec sheet lists "carbon-fiber blends", it is really making a
statement about hardware: this printer ships with a hardened nozzle and
gears.

The base plastic still sets the limits. **PLA-CF** is stiff and handsome but
still softens at 55 °C. **PETG-CF** is an easy all-rounder. **Nylon-CF**
(PA6-CF, PA12-CF, PAHT-CF) is the workhorse for stiff, strong, heat-tolerant
functional parts, and **PPS-CF** sits at the top.

**Glass fiber** does the same job for less money: a little less stiff, a
little less brittle, just as abrasive. Glow-in-the-dark and metal- or
stone-filled filaments are abrasive in the same way and follow the same
hardened-nozzle rule.

## What the printer needs: decoding the materials row {#printer-needs}

A spec sheet's list of supported materials is shorthand for a handful of
hardware facts. Know those and you can predict the list for any printer.

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>What the printer has</th>
        <th>Why it matters</th>
        <th>What it unlocks</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>The basics</strong> — open frame, nozzle to about 260 °C, heated bed</td>
        <td>Low-shrink plastics need nothing more</td>
        <td>PLA, PETG; TPU with a direct-drive extruder</td>
      </tr>
      <tr>
        <td><strong>Enclosure</strong> and a bed that reaches 100–110 °C</td>
        <td>Keeps the whole part warm so it can't warp or split</td>
        <td>ABS, ASA</td>
      </tr>
      <tr>
        <td><strong>Hardened nozzle</strong> and extruder gears</td>
        <td>Survives abrasive fillers</td>
        <td>Any -CF or -GF blend; glow and filled filaments</td>
      </tr>
      <tr>
        <td><strong>Nozzle to about 300 °C</strong>, plus the enclosure</td>
        <td>Melts the higher-temperature polymers</td>
        <td>Nylon, PC and their fiber blends</td>
      </tr>
      <tr>
        <td><strong>Nozzle to 320–350 °C</strong> and an actively heated chamber</td>
        <td>PPS needs more heat than a 300 °C hot end can supply</td>
        <td>PPS, PPA</td>
      </tr>
      <tr>
        <td><strong>Nozzle around 400 °C or more</strong>, chamber near 100 °C or above</td>
        <td>Industrial-grade heat throughout</td>
        <td>PEEK, PEI — industrial machines</td>
      </tr>
    </tbody>
  </table>
</div>

That makes the fine print readable. When one printer lists "ABS, ASA, nylon,
PC, PPS, carbon-fiber blends" and its cheaper sibling lists the same thing
with "(no PPS)", the difference is a hot end that reaches 320 °C or more
instead of 300 °C, usually with a chamber heater. Bambu Lab's own
compatibility table, for example, clears PPS-CF only for its H2 series and
the X1E; [the buying guide](3d-printers.html#bambu-range) shows where that
line falls across Bambu's range.

Two distinctions are worth knowing:

- **Enclosure vs. heated chamber.** A plain enclosure is a box that traps the
  bed's heat, warming the air inside to perhaps 40–50 °C. A heated chamber
  has its own heater and thermostat and holds a set temperature, around
  60–65 °C on most current desktop machines.
- **An enclosure can be too warm.** PLA and PETG soften so early that a hot
  chamber can jam them in the extruder. On an enclosed printer, open the
  door or lift the lid when printing them.

## Every material, side by side {#comparison}

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Material</th>
        <th>Nozzle</th>
        <th>Bed</th>
        <th>Enclosure</th>
        <th>Holds shape to</th>
        <th>Price per kg</th>
        <th>Best at</th>
        <th>Watch out for</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>PLA</strong></td>
        <td>190–230&nbsp;°C</td>
        <td>45–60&nbsp;°C</td>
        <td>No — door open</td>
        <td>~55 °C</td>
        <td>$15–25</td>
        <td>Easy, detailed, cheap</td>
        <td>Brittle; sags in a hot car</td>
      </tr>
      <tr>
        <td><strong>PETG</strong></td>
        <td>230–260&nbsp;°C</td>
        <td>70–85&nbsp;°C</td>
        <td>No</td>
        <td>~70 °C</td>
        <td>$15–25</td>
        <td>Tough; resists water and chemicals</td>
        <td>Stringing; sticks too well to smooth plates</td>
      </tr>
      <tr>
        <td><strong>TPU</strong></td>
        <td>210–250&nbsp;°C</td>
        <td>30–60&nbsp;°C</td>
        <td>No</td>
        <td>Flexible by design</td>
        <td>$25–55</td>
        <td>Rubbery, impact-proof parts</td>
        <td>Slow; hard to feed; moisture</td>
      </tr>
      <tr>
        <td><strong>ABS</strong></td>
        <td>240–270&nbsp;°C</td>
        <td>90–110&nbsp;°C</td>
        <td>Yes</td>
        <td>~90–100 °C</td>
        <td>$15–25</td>
        <td>Tough, easy to sand and smooth</td>
        <td>Warping; fumes; sunlight</td>
      </tr>
      <tr>
        <td><strong>ASA</strong></td>
        <td>240–270&nbsp;°C</td>
        <td>90–110&nbsp;°C</td>
        <td>Yes</td>
        <td>~90–100 °C</td>
        <td>$22–35</td>
        <td>Outdoor parts</td>
        <td>Warping; fumes</td>
      </tr>
      <tr>
        <td><strong>Nylon (PA)</strong></td>
        <td>250–300&nbsp;°C</td>
        <td>90–110&nbsp;°C</td>
        <td>Recommended</td>
        <td>Varies by grade; 150 °C+ fiber-filled</td>
        <td>$40–120</td>
        <td>Moving, rubbing, flexing parts</td>
        <td>Moisture, before and after printing</td>
      </tr>
      <tr>
        <td><strong>PC</strong></td>
        <td>260–290&nbsp;°C</td>
        <td>100–120&nbsp;°C</td>
        <td>Yes</td>
        <td>~110–115 °C</td>
        <td>$30–55</td>
        <td>Impact strength with heat resistance</td>
        <td>Warping; moisture</td>
      </tr>
      <tr>
        <td><strong>PPS</strong></td>
        <td>310–350&nbsp;°C</td>
        <td>90–120&nbsp;°C</td>
        <td>Yes — ideally heated</td>
        <td>200 °C+ once annealed</td>
        <td>$175–250</td>
        <td>Heat, chemicals, flame resistance</td>
        <td>Price; brittle; needs annealing</td>
      </tr>
      <tr>
        <td><strong>-CF / -GF blends</strong></td>
        <td colspan="3">As the base plastic, with a hardened nozzle</td>
        <td>Base plastic or higher</td>
        <td>$35–45 on PLA or PETG; $90–200 on nylon</td>
        <td>Stiffness, low warp, matte finish</td>
        <td>Abrasive; snaps rather than bends</td>
      </tr>
    </tbody>
  </table>
</div>

*Temperatures are typical manufacturer ranges, and "holds shape to" is an
approximate heat-deflection figure. Both vary by brand and grade — the label
on your spool overrides this table.*

*Prices are typical US prices per kilogram in December 2026, from budget
brands at the low end to premium ones such as Prusament at the high end. The standard
spool holds 1 kg, but TPU, nylon, PC and PPS are usually sold in 0.5–0.9 kg
spools, so their sticker price is lower than the figure here: a 0.75 kg spool
of PPS runs about $130–190.*

## Dry filament is half the battle {#drying}

Every filament absorbs water from the air, and water turns to steam in a hot
nozzle. The symptoms are easy to spot: popping or hissing as the printer
extrudes, extra stringing, a rough or bubbly surface, and layers that pull
apart too easily. Many "bad printer" complaints are really wet spools.

The thirstiest materials are **nylon, TPU, PC and PETG**. PLA, ABS and ASA
are more forgiving but not immune, especially in a humid climate.

Drying means gentle heat for several hours. Typical figures:

- **PLA** — 45–55 °C
- **PETG** — 55–65 °C
- **TPU** — 60–70 °C
- **ABS, ASA, PC** — about 80 °C
- **Nylon** — 80–90 °C

Allow roughly 4–12 hours, longer for nylon, and don't exceed the
temperature on the spool's label: overheated filament softens and fuses
together on the reel.

Three ways to do it, in order of convenience: a **filament dryer** (a small
heated box, often usable while printing), the **heated bed of an enclosed
printer** with the spool under a cover, or a **convection oven** — with care,
since kitchen ovens overshoot badly at low settings. Afterward, store spools
in a sealed bag or box with desiccant, and print nylon and TPU straight from
a dry box.

## Fumes, dust and safe handling {#safety}

Melting plastic releases ultrafine particles and vapors, and how much depends
mostly on the material. A widely cited 2016 study measured desktop printers
in a test chamber and found ABS among the heaviest emitters of ultrafine
particles, giving off **styrene** as it printed. Nylon gave off
**caprolactam**, and PLA gave off **lactide** at much lower rates. The
authors advised caution with many printer and filament combinations in
poorly ventilated rooms.

In practice:

- **PLA and PETG** — a ventilated room is enough.
- **ABS and ASA** — print in an enclosed machine with a carbon-and-particle
  filter, or vent it outdoors. Not in a bedroom.
- **Nylon and the high-temperature materials** — the same precautions as ABS.
- **Fiber-filled parts** — loose fibers irritate skin and lungs. Sand them
  wet, or wear a mask.
- **Food contact** — don't assume. Layer lines trap residue, and pigments and
  additives vary by brand. Treat a print as not food-safe unless both the
  filament and your process are certified for it.

## Resin and powder: beyond filament {#resin-powder}

<figure>
  <img src="../assets/images/3dp-sample-resin-model.jpg" alt="A translucent 3D-printed model of an inner ear, with a spiral cochlea and three looping canals, against a black background">
  <figcaption>Resin detail put to work: a stereolithography print of a fossil baboon's inner ear, enlarged from 2 cm to 22 cm for study. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:St%C3%A9r%C3%A9olithographie.jpg">Didier Descouens</a> / Wikimedia Commons (CC BY-SA 4.0, cropped)</span></figcaption>
</figure>

Resin printers choose from a different shelf. The bottle matters as much as
the spool does in FDM:

- **Standard resin** — the sharpest detail and the lowest price, but brittle.
  For display models and miniatures.
- **Tough or "ABS-like" resin** — blended to survive drops and flexing. For
  small functional parts.
- **Flexible resin** — rubbery parts such as seals and grips.
- **Water-washable resin** — rinses in water instead of alcohol. More
  convenient, often more brittle, and the rinse water is still contaminated:
  it can't go down the drain.
- **Castable resin** — burns out cleanly, for jewelry casting.
- **High-temperature and dental resins** — specialist materials with
  certified workflows.

All uncured resin irritates skin and can cause a lasting allergy with
repeated contact. Wear nitrile gloves and eye protection, ventilate the room,
and cure every scrap of waste — supports, failed prints, paper towels — under
UV light or sunlight before it goes in the trash.

<figure>
  <img src="../assets/images/3dp-sample-sls-nylon.jpg" alt="A white Sierpinski tetrahedron, a pyramid built from hundreds of smaller open pyramids, on a dark blue background">
  <figcaption>What powder makes possible: a Sierpinski tetrahedron laser-sintered in nylon by George W. Hart. Loose powder supported every one of its openings during the print, so no support structures were needed. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Sierpinski_tetrahedron_by_George_W._Hart.jpg">George W. Hart</a> / Wikimedia Commons (public domain)</span></figcaption>
</figure>

Powder-bed machines (the SLS and MJF processes from
[Chapter 1](what-is-3d-printing.html#industrial)) run almost entirely on
nylon. **PA12** is the default: stable, strong and low in water uptake.
**PA11** is tougher and more ductile, and is made from castor oil.
Glass-filled PA12 adds stiffness, and TPU powders make flexible parts. You'll
meet these as a menu on a print service's order page rather than as something
you load yourself.

## Which material for which job {#choosing}

Start from the part, not the spool:

- **Decorative, a prototype, or light indoor duty** — PLA.
- **Functional, gets wet, or takes knocks** — PETG.
- **Has to flex, grip or cushion** — TPU.
- **Lives in the sun** — ASA.
- **Sits in a hot car or near a motor** — ABS or ASA to about 90 °C; PC
  beyond that.
- **Moves, rubs or flexes repeatedly** — nylon.
- **Must stay stiff and accurate under load** — nylon-CF.
- **Faces 150 °C and up, fuel or solvents, or a flame rating** — PPS-CF, or a
  print service.
- **Small with very fine detail** — resin.

For a first printer, the honest shopping list is short: PLA to learn on and
PETG for parts that have to work. Buy the next material when a specific part
demands it. The same logic applies to the machine — pay for an enclosure, a
hardened nozzle or a 350 °C hot end when you can name the part that needs it.

## Terms you'll hear {#glossary}

- **Glass transition (Tg)** — the temperature at which a rigid plastic turns soft and rubbery, well below its melting point.
- **Heat-deflection temperature (HDT)** — the temperature at which a test bar bends under a standard load; the practical "holds shape to" figure on a datasheet.
- **Hygroscopic** — absorbs moisture from the air. Nylon is the extreme case.
- **Warping** — corners lifting off the bed as a part shrinks while cooling.
- **Layer adhesion** — how well each layer fuses to the one below; the weak direction of every FDM part.
- **Creep** — slow, permanent deformation under a constant load.
- **Annealing** — baking a finished part to raise its heat resistance and stiffness; optional for some materials, required for PPS.
- **Shore hardness** — the scale for flexible materials; 95A is firm, 85A soft.
- **Hardened nozzle** — a steel nozzle that resists abrasive fibers; brass wears out.
- **Heated chamber** — an enclosure with its own heater and thermostat, as opposed to one warmed only by the bed.
- **Dry box** — a sealed container with desiccant that a spool can print from.
- **PVA / BVOH** — water-soluble support materials, printed alongside the main plastic and dissolved away afterward.
- **-CF, -GF** — carbon-fiber or glass-fiber filled. **HF** means a high-flow grade made for fast printing; **HT** means high-temperature.

---

**Ready to choose a machine?** The next chapter, [The Best 3D Printers for
Makers](3d-printers.html), covers our picks — and you can now read the
materials row on any of them.

## References {#references}

1. Bambu Lab Wiki, [Filament guide: printer, nozzle, AMS and build-plate compatibility](https://wiki.bambulab.com/en/general/filament-guide-material-table) and [Filament drying recommendations](https://wiki.bambulab.com/en/filament-acc/filament/dry-filament) — temperature ranges, hardened-nozzle requirements, and which printers are cleared for PPS-CF.
2. Prusa Knowledge Base, [Filament Material Guide](https://help.prusa3d.com/materials), [Drying filament](https://help.prusa3d.com/article/drying-filament_332086) and [Polyamide (Nylon)](https://help.prusa3d.com/article/polyamide-nylon_167188) — a second manufacturer's ranges, enclosure and dry-box guidance.
3. Simplify3D, [Filament Properties Table and Materials Guide](https://www.simplify3d.com/resources/materials-guide/) — a brand-neutral comparison of filament properties.
4. Azimi, Zhao, Pouzet, Crain and Stephens, [Emissions of Ultrafine Particles and Volatile Organic Compounds from Commercially Available Desktop 3D Printers with Multiple Filaments](https://pubmed.ncbi.nlm.nih.gov/26741485/), *Environmental Science &amp; Technology*, 2016 — the emissions study cited in the safety section.
5. Polymaker, [Fiberon PPS-CF10](https://wiki.polymaker.com/polymaker-products/polymaker-filaments/fiberon-tm/fiberon-tm-pps-cf10) and QIDI, [How to Print PPS-CF Filament](https://qidi3d.com/blogs/guides/how-to-print-pps-cf-filament-perfectly) — vendor guidance on PPS print temperatures, chamber heating and annealing; note that the two disagree on whether a heated chamber is required.
6. Wikipedia, [Polylactic acid](https://en.wikipedia.org/wiki/Polylactic_acid), [Polyethylene terephthalate](https://en.wikipedia.org/wiki/Polyethylene_terephthalate) (PETG), [Thermoplastic polyurethane](https://en.wikipedia.org/wiki/Thermoplastic_polyurethane), [ABS](https://en.wikipedia.org/wiki/Acrylonitrile_butadiene_styrene), [ASA](https://en.wikipedia.org/wiki/Acrylonitrile_styrene_acrylate), [Nylon](https://en.wikipedia.org/wiki/Nylon), [Nylon 11](https://en.wikipedia.org/wiki/Nylon_11), [Polycarbonate](https://en.wikipedia.org/wiki/Polycarbonate) and [Polyphenylene sulfide](https://en.wikipedia.org/wiki/Polyphenylene_sulfide) — the chemistry and bulk properties of each polymer.
7. Wikipedia, [Glass transition](https://en.wikipedia.org/wiki/Glass_transition), [Heat deflection temperature](https://en.wikipedia.org/wiki/Heat_deflection_temperature) and [Shore durometer](https://en.wikipedia.org/wiki/Shore_durometer) — the measurements behind the comparison table.
8. Formlabs, [Guide to 3D Printing Materials](https://formlabs.com/blog/3d-printing-materials/) — a vendor guide, but a clear survey of resin and powder families.
9. Prices: Prusa Research, [Prusament store](https://www.prusa3d.com/category/prusament/) and MatterHackers, [3D printer filament](https://www.matterhackers.com/store/c/3d-printer-filament) — listings checked in December 2026; Bambu Lab's published filament prices for PLA, PETG and ABS.
{: .references}

*Links accessed December 2026. Print temperatures, heat-resistance figures
and prices are typical values at publication; verify them against the
datasheet for the specific filament you buy.*
