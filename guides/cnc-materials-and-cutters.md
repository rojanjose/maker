---
layout: guide
title: "CNC Materials and Cutters, Explained: From Pine to Steel"
description: What a CNC machine can cut — wood, plastics, aluminum, steel and composites — the cutters for each, feeds and speeds in plain language, and what the machine needs before it can handle each material.
nav: cnc
section: CNC Machines
section_url: /sections/cnc-machines.html
subhead: A CNC machine is only as capable as the cutter in its spindle and the settings you give it. This chapter covers the materials worth cutting, the bits that cut them, how fast to push — and how to tell whether your machine is up to the job.
author: rojan.dev
published: 2026-12-20
hero: /assets/images/cnc-cutters-hero.jpg
hero_alt: Five metal-cutting milling cutters with gold-colored coated tips lying on a steel workbench
hero_caption: Milling cutters with a gold-colored hard coating. The cutter, not the machine, is what touches the work — and it is the part you will replace most often.
hero_credit: 'Photo: <a href="https://commons.wikimedia.org/wiki/File:Milling_cutters_(1).jpg">Pavel Ševela</a> / Wikimedia Commons (CC BY-SA 3.0, cropped)'
---

## Why the material sets the rules {#why-materials}

A 3D printer melts plastic, and the plastic mostly cooperates. A CNC machine
forces a sharp edge through solid material, and the material pushes back.
How hard it pushes decides everything: which machine can cut it, which
cutter survives, and how fast you can go.

Four things sort every material in this chapter:

- **How hard is it?** Hardness sets the force on the cutter. Pine needs
  almost none. Steel needs a machine that weighs as much as you do.
- **What does the chip do?** Every cut makes a **chip**, and the chip has to
  get out of the way. Wood chips fly off as dust. Plastic can melt and weld
  itself back on. Aluminum sticks to the cutter.
- **Where does the heat go?** Cutting makes heat. A good cut carries it off
  in the chip. A bad one leaves it in the cutter, which goes dull, or in the
  part, which scorches or melts.
- **What does the dust do to you?** Some of it is merely messy. Some is a
  health hazard.

The rule that organizes the chapter is the same one that governs
[3D printing materials](3d-printing-materials.html): *the tougher the
material, the more it demands of the machine* — more stiffness, more
torque, and some way to manage heat and chips.

## Wood and sheet goods {#wood}

<figure>
  <img src="../assets/images/cnc-sheet-parts.jpg" alt="A sheet of plywood on a large CNC router table, with dozens of identical elongated link shapes cut into it">
  <figcaption>What routers do best: one sheet of plywood becoming dozens of identical parts. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Beestparts1.JPG">Brianwcallaghan</a> / Wikimedia Commons (CC BY-SA 3.0, cropped)</span></figcaption>
</figure>

Wood is where almost everyone starts, and any router can cut it.

- **Softwoods** such as pine are cheap and easy on cutters, but the fibers
  tear rather than shear, leaving a fuzzy edge that needs sanding.
- **Hardwoods** such as maple, walnut and oak cut more cleanly and hold
  fine detail. They need a stiffer machine or lighter passes.
- **Plywood** is strong and stable, but its thin face veneer chips where the
  cutter exits. The cure is the right bit, covered [below](#cutters).
- **MDF** is the easiest material of all to machine: no grain, no tear-out,
  crisp edges. It is the standard for jigs, templates and painted work. Its
  fault is the dust, which is fine, clingy and bad to breathe.

Wood moves with humidity and varies from board to board, so parts are
accurate to a fraction of a millimeter rather than a hundredth. For
furniture and signs, that is plenty.

## Plastics and foam {#plastics}

Plastics cut easily. The trouble is heat: go wrong and the chip melts,
wraps around the cutter and welds the slot shut behind it. The fix is
counter-intuitive. Use a cutter with **fewer flutes**, spin it **slower**
and move it **faster**, so each edge takes a thick chip that carries the
heat away.

- **Acrylic** cuts to a glass-clear edge when it goes well. *Cast* acrylic
  machines far better than the cheaper *extruded* kind, which melts sooner.
- **HDPE** — cutting-board plastic — is soft, slippery and very forgiving.
  It is an ideal first plastic.
- **Acetal** (sold as Delrin) machines beautifully and holds tight
  dimensions. It is the choice for gears, bushings and sliding parts.
- **Polycarbonate** is tough and tends to be gummy; it wants sharp cutters.
- **Foam and machinable wax** offer almost no resistance. They are used for
  molds, patterns and test cuts before committing real material.

One warning carries over from laser cutters: PVC releases chlorine
compounds when it burns. A router cuts it safely as chips, but it should
never go in a laser.

## Aluminum and brass {#soft-metals}

Aluminum is the dividing line between routers and mills. A desktop mill
cuts it all day. A stiff hobby router can cut it with shallow passes and
patience. A light engraver-class router can scratch a nameplate and little
more.

The usual alloy is **6061**, strong and easy to buy. Its bad habit is
sticking: hot aluminum welds onto the cutting edge, the edge stops cutting,
and the cutter snaps. Three things prevent it:

- **Lubricant** — a mist of cutting fluid, or even a squirt of light oil.
- **Clearing the chips**, with an air blast or a vacuum, so the cutter
  doesn't grind them back into the slot.
- **The right cutter** — one to three flutes, with polished edges or a
  coating made for aluminum.

**Brass** is friendlier. The free-machining grades cut dry and leave a
bright finish, which is why brass is the classic material for small
decorative parts.

## Steel, stainless and titanium {#hard-metals}

These need a real mill: a heavy, rigid frame, a spindle with torque at low
speed, and coolant. The cutter turns far slower than it would in wood, and
the forces are many times higher.

A hobby router cannot do this. Its gantry flexes, the cutter chatters and
rubs instead of cutting, and it dulls within seconds. A benchtop mill can
cut mild steel at modest rates. Stainless steel is harder still, because it
toughens as it is worked, and titanium belongs to experienced hands.

If a project needs one steel part, a machining service is the sensible
answer, as [Chapter 1](what-is-cnc.html#landscape) explains.

## Carbon fiber, fiberglass and circuit boards {#composites}

Sheets of carbon fiber and fiberglass (sold as G10 or FR-4) cut cleanly on
a router and make superb flat parts: drone frames, brackets, panels.

They are also the nastiest materials here. The fibers wear out ordinary
cutters quickly, and the dust is the real problem: fine, sharp and harmful
to lungs and skin, and in the case of carbon, conductive enough to damage
electronics. Cut them only with strong dust extraction and a respirator,
or under water.

Engraving copper-clad **circuit boards** with a fine V-shaped bit is a
popular desktop job. The board is the same fiberglass, so the same
precautions apply.

## The cutters {#cutters}

<figure>
  <img src="../assets/images/cnc-cutters-figure.svg" alt="Diagram of five CNC cutters above the cuts they make: a flat end mill and its square slot, a ball-nose end mill and its round-bottomed groove, a V-bit and its V-shaped groove, an upcut spiral with an arrow pointing up, and a downcut spiral with an arrow pointing down">
  <figcaption>Five cutters and the cuts they leave. Left to right: a flat end mill, a ball-nose end mill, a V-bit, an upcut spiral that lifts chips out of the cut (orange arrow) and a downcut spiral that pushes them down (blue arrow). <span class="credit">Diagram: Makers Manual</span></figcaption>
</figure>

The standard CNC cutter is the **end mill**. It looks like a drill bit, but
its edges run up the sides as well as across the tip, so it cuts sideways.
The spiral grooves are called **flutes**; they form the cutting edges and
carry chips out of the cut.

**Shape decides what the cutter can make:**

- **Flat end mills** cut square-bottomed slots, pockets and outlines. One
  good flat end mill does most jobs.
- **Ball-nose end mills** have a rounded tip for smooth 3D contours, such
  as a carved relief or a mold.
- **V-bits** cut a groove whose width depends on depth. They carve
  lettering with sharp inside corners and cut chamfers.
- **Surfacing bits** are wide and shallow, for flattening a board or the
  machine's own table.

**The spiral's direction decides where the chips go**, and with them the
quality of each edge:

- **Upcut** bits pull chips up and out. They clear the cut well and leave a
  clean bottom edge, but can fray the top surface.
- **Downcut** bits push chips down. They leave a crisp top edge and press
  the sheet onto the table, but pack the slot with chips.
- **Compression** bits are upcut at the tip and downcut above it, so both
  faces of a sheet come out clean. They are the answer to chipped plywood.

**Flute count follows the material.** Soft materials make big chips and
need room for them: one or two flutes for wood, plastics and aluminum.
Steel makes small chips and wants more edges in the cut: four or more.

<figure>
  <img src="../assets/images/cnc-router-bits.jpg" alt="Two wooden boxes of assorted router bits on a workbench, with loose bits, a collet nut and a reducing sleeve laid out beside them and numbered labels">
  <figcaption>Woodworking router bits by the boxful (1, 2), with a collet and nut (3) and a reducing sleeve (4). Profile bits like these run in a CNC router too, though most CNC work is done with a few spiral end mills. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Oberfraese_Fraeser_1.jpg">D-Platoon</a> / Wikimedia Commons (CC BY-SA 4.0, cropped)</span></figcaption>
</figure>

Three practical points:

- **Buy carbide.** Solid carbide cutters stay sharp far longer than
  high-speed steel and are the norm for CNC. They are also brittle: drop
  one on concrete and it is finished.
- **Coatings are for metal.** Wood and plastics want plain, sharp carbide.
  The gold and dark coatings exist to survive the heat of cutting steel,
  and some of them make aluminum stick worse.
- **Match the shank to the machine.** Desktop machines take 1/8-inch
  shanks, hobby routers 1/4-inch. A thicker cutter is much stiffer, so use
  the largest diameter the job allows.

## Feeds and speeds in plain language {#feeds-speeds}

Two numbers control every cut:

- **Speed** is how fast the cutter spins, in RPM.
- **Feed** is how fast it travels through the material.

What matters is the relationship between them. Each time a cutting edge
comes around, it takes a bite. The thickness of that bite is the **chip
load**:

*chip load = feed ÷ (RPM × number of flutes)*

A two-flute cutter at 18,000 RPM, fed at 1,800 millimeters a minute, takes
bites of 0.05 mm. Double the feed and the bite doubles. Double the RPM and
it halves.

Both extremes fail, in opposite ways:

- **Bite too thin** — feed too slow or RPM too high — and the edge rubs
  instead of cutting. Friction turns to heat. Wood scorches, plastic melts,
  and the cutter goes dull. This is the common beginner mistake, because
  going slowly *feels* safe.
- **Bite too thick** and the force bends or snaps the cutter, or stalls the
  machine.

Two more settings decide how much material comes off per pass:

- **Depth of cut** is how deep each pass goes. Half the cutter's diameter
  is a sound place to start in wood; a light router wants less.
- **Stepover** is how far the cutter moves sideways between passes when
  clearing an area. Around 40 percent of the diameter is typical for
  roughing, far less for a smooth finish with a ball-nose cutter.

You do not have to work any of this out from scratch. Cutter makers
publish chip-load charts, and most machine makers publish starting recipes
for their own machines. Begin with those, then adjust by ear and eye: a
clean cut sounds steady and throws chips, not dust or smoke.

## What the machine needs {#machine-needs}

Whether a material is within reach comes down to a few facts about the
machine. Know them and you can predict what any machine will cut.

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>What the machine has</th>
        <th>Why it matters</th>
        <th>What it unlocks</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>A light desktop router</strong> with a small spindle</td>
        <td>Little stiffness or power; shallow passes only</td>
        <td>Softwood, MDF, plastics, foam, wax, circuit boards</td>
      </tr>
      <tr>
        <td><strong>A stiff hobby router</strong> with a trim router or a 1–2 kW spindle</td>
        <td>Holds the cutter steady at useful depths</td>
        <td>Hardwood, plywood and plastics at real speed; aluminum with light cuts</td>
      </tr>
      <tr>
        <td><strong>Dust collection</strong></td>
        <td>Clears chips from the cut and keeps dust out of your lungs</td>
        <td>Wood and MDF in any quantity</td>
      </tr>
      <tr>
        <td><strong>Lubricant mist or an air blast</strong></td>
        <td>Stops aluminum welding to the cutter</td>
        <td>Aluminum and brass</td>
      </tr>
      <tr>
        <td><strong>A rigid mill</strong> with low-speed torque and coolant</td>
        <td>Takes the cutting force and the heat of hard metal</td>
        <td>Steel, stainless steel, titanium</td>
      </tr>
      <tr>
        <td><strong>An enclosure</strong>, strong extraction or wet cutting</td>
        <td>Contains hazardous dust</td>
        <td>Carbon fiber and fiberglass</td>
      </tr>
    </tbody>
  </table>
</div>

That makes a spec sheet readable. When a maker says a router "cuts
aluminum", look for the stiffness behind the claim: linear rails, ball
screws and a real spindle. When a desktop mill lists steel, check how much
it weighs.

## Every material, side by side {#comparison}

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Material</th>
        <th>Machine needed</th>
        <th>Typical cutter</th>
        <th>Dust or coolant</th>
        <th>Best at</th>
        <th>Watch out for</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Softwood</strong></td>
        <td>Any router</td>
        <td>Two-flute upcut or downcut</td>
        <td>Dust collection</td>
        <td>Cheap practice, rustic signs</td>
        <td>Fuzzy edges, tear-out</td>
      </tr>
      <tr>
        <td><strong>Hardwood</strong></td>
        <td>Any router; stiffer is better</td>
        <td>Two-flute spiral; V-bit for lettering</td>
        <td>Dust collection</td>
        <td>Furniture parts, carving, fine detail</td>
        <td>Burning if the feed is too slow</td>
      </tr>
      <tr>
        <td><strong>Plywood</strong></td>
        <td>Any router</td>
        <td>Compression or downcut</td>
        <td>Dust collection</td>
        <td>Cabinets, jigs, flat-pack parts</td>
        <td>Chipped face veneer</td>
      </tr>
      <tr>
        <td><strong>MDF</strong></td>
        <td>Any router</td>
        <td>Two-flute spiral</td>
        <td>Dust collection and a mask</td>
        <td>Templates, painted parts, test cuts</td>
        <td>Hazardous fine dust; swells if wet</td>
      </tr>
      <tr>
        <td><strong>Acrylic</strong></td>
        <td>Any router</td>
        <td>Single-flute</td>
        <td>Air blast</td>
        <td>Clear panels, signs, light guides</td>
        <td>Melting; extruded sheet is worse</td>
      </tr>
      <tr>
        <td><strong>HDPE and acetal</strong></td>
        <td>Any router or desktop mill</td>
        <td>Single- or two-flute</td>
        <td>None needed</td>
        <td>Sliding parts, gears, cutting boards</td>
        <td>Stringy chips wrapping the cutter</td>
      </tr>
      <tr>
        <td><strong>Aluminum</strong></td>
        <td>Desktop mill, or a stiff router</td>
        <td>One to three flutes, made for aluminum</td>
        <td>Lubricant mist or air blast</td>
        <td>Strong, precise brackets and housings</td>
        <td>Chips welding to the cutter</td>
      </tr>
      <tr>
        <td><strong>Brass</strong></td>
        <td>Desktop mill, or a stiff router</td>
        <td>Two-flute</td>
        <td>None needed</td>
        <td>Small decorative and precision parts</td>
        <td>Cost of the stock</td>
      </tr>
      <tr>
        <td><strong>Steel and stainless</strong></td>
        <td>Benchtop mill or larger</td>
        <td>Four-flute coated carbide</td>
        <td>Coolant</td>
        <td>Parts that take real load and wear</td>
        <td>Beyond any hobby router</td>
      </tr>
      <tr>
        <td><strong>Carbon fiber and fiberglass</strong></td>
        <td>Router with extraction</td>
        <td>Diamond-coated or burr-style</td>
        <td>Strong extraction and a respirator, or wet</td>
        <td>Light, stiff flat parts</td>
        <td>Harmful dust; rapid cutter wear</td>
      </tr>
    </tbody>
  </table>
</div>

*This table gives starting points, not guarantees. The cutter maker's chart
and your machine maker's recipes override it.*

## Holding the work {#workholding}

A cutter pushes on the workpiece with real force, in a direction that keeps
changing. If the part shifts by a millimeter, the job is ruined. If it
comes loose, it becomes a projectile. **Workholding** is the unglamorous
half of CNC, and beginners underrate it.

- **Clamps** hold stock to a router's table. Keep them out of the cutter's
  path; running a spinning bit into a steel clamp ends its life.
- **A vise** is the standard on a mill, gripping a block by two sides.
- **Tape and glue** hold thin or awkward stock with nothing in the way:
  painter's tape on the table, more on the stock, and super glue between.
  It is stronger than it sounds.
- **Tabs** are small bridges the software leaves uncut, so a finished part
  stays attached to the sheet until you break it free.
- **Vacuum tables** suck a sheet flat and are the norm on production
  routers.

A router's table is topped with a **spoilboard**, a sheet the cutter is
allowed to cut into. Skimming it flat with the machine's own spindle is one
of the first jobs on any new router, and it is what makes depths accurate.

## Dust, chips and safe working {#safety}

CNC machines are less forgiving than printers. The cutter spins at
thousands of RPM and does not care what it meets.

- **Eyes and ears, always.** Chips fly, cutters break, and routers are loud
  enough to damage hearing over time.
- **Treat dust as a hazard, not a mess.** Wood dust is a recognized cause
  of cancer of the nose and sinuses with long exposure, and MDF dust is
  especially fine. Collect it at the cutter and wear a mask rated for fine
  dust.
- **Never leave a cut unattended.** A dull or stalled cutter rubbing on
  wood makes enough heat to start a fire, and a router sits in a pile of
  tinder.
- **Hands out while it moves.** Stop the spindle before reaching in. Keep
  sleeves, hair and gloves away from anything that spins.
- **Mind the chips.** Metal chips are sharp and hot. Sweep them; never
  brush them off with a hand or blow them toward your face.
- **Know where the stop is.** Every machine has an emergency stop or a
  power switch. Find it before the first cut, not during a crash.

## Where to start {#choosing}

Materials are best learned in order of forgiveness:

1. **MDF or pine** — cheap, and wrong settings cost almost nothing.
2. **HDPE** — the plastic that puts up with almost any setting.
3. **Hardwood and plywood** — where cutter choice starts to matter.
4. **Acrylic** — the first material that punishes going too slowly.
5. **Aluminum** — where the machine's stiffness, the lubricant and the
   recipe all have to be right at once.

By the time aluminum is cutting cleanly, the ideas in this chapter will be
habits. Steel is a different machine, and Chapter 3 says which.

## Terms you'll hear {#glossary}

- **Chip load** — the thickness of the bite each cutting edge takes; the number feeds and speeds exist to control.
- **Flute** — a spiral groove on a cutter, forming one cutting edge.
- **Upcut / downcut / compression** — which way the spiral moves chips, and so which edge of the cut comes out clean.
- **Depth of cut** — how deep a single pass goes.
- **Stepover** — the sideways distance between neighboring passes.
- **Roughing and finishing** — fast removal of most of the material, then a light pass for accuracy and surface.
- **Chatter** — vibration that leaves a rippled surface and a howling noise; a sign of too little stiffness or the wrong settings.
- **Tear-out** — wood fibers ripped out rather than cut.
- **Deflection** — the cutter or machine bending under load.
- **Climb and conventional milling** — whether the cutter's edge moves with the feed or against it; each suits different machines and materials.
- **Tab** — a small bridge left uncut to keep a part attached to the sheet.
- **Carbide** — the hard, brittle material most CNC cutters are made of.

---

**Ready to choose a machine?** The next chapter, [Choosing a CNC
Machine](cnc-machines.html), sorts what you can buy by class, size and
price — and you can now judge what each one will really cut.

## References {#references}

1. Wikipedia, [End mill](https://en.wikipedia.org/wiki/End_mill) and [Milling cutter](https://en.wikipedia.org/wiki/Milling_cutter) — cutter types, flutes and coatings.
2. Wikipedia, [Speeds and feeds](https://en.wikipedia.org/wiki/Speeds_and_feeds) — surface speed, feed rate and chip load in depth.
3. Carbide 3D, [Feeds and speeds tutorial](https://docs.carbide3d.com/tutorials/feeds-and-speeds/) — a machine maker's plain-language guide, with starting recipes.
4. Wikipedia, [Medium-density fibreboard](https://en.wikipedia.org/wiki/Medium-density_fibreboard), [Poly(methyl methacrylate)](https://en.wikipedia.org/wiki/Poly(methyl_methacrylate)) (acrylic), [Polyoxymethylene](https://en.wikipedia.org/wiki/Polyoxymethylene) (acetal) and [6061 aluminium alloy](https://en.wikipedia.org/wiki/6061_aluminium_alloy) — the materials themselves.
5. U.S. Occupational Safety and Health Administration, [Wood Dust](https://www.osha.gov/wood-dust) — the health effects of wood dust and how to control it.
6. Wikipedia, [Fixture (tool)](https://en.wikipedia.org/wiki/Fixture_(tool)) — workholding principles.
{: .references}

*Links accessed December 2026. Cutter choices and settings in this chapter
are starting points; follow the recommendations for your own machine and
cutters.*
