---
layout: guide
title: "What Is CNC? Every Type of Machine, Explained"
description: How CNC machines turn a drawing into a cut part — routers, mills, lathes, plasma tables, lasers and waterjets — what each is for, how the software fits together, and the machines that define every class.
nav: cnc
section: CNC Machines
section_url: /sections/cnc-machines.html
subhead: A 3D printer builds a part up; a CNC machine carves one out of the real thing — wood, aluminum, steel. This chapter explains how a file becomes a cut, what the axes mean, and which kind of machine does which job, before any talk of buying one.
author: rojan.dev
published: 2026-12-20
hero: /assets/images/cnc-router-hero.jpg
hero_alt: Close-up of a CNC router bit cutting stepped contours into a block of fiberboard, with the bristles of a dust-collection skirt above it
hero_caption: A CNC router at work. The cutter follows a programmed path, shaving the block down one shallow pass at a time.
hero_credit: 'Photo: <a href="https://commons.wikimedia.org/wiki/File:CNC_ROUTING.jpg">Lucascu</a> / Wikimedia Commons (CC BY 4.0, cropped)'
---

## What a CNC machine actually does {#what-is-cnc}

CNC stands for **computer numerical control**. Strip away the jargon and it
means this: a computer steers a cutting tool along a path you programmed,
moving it by amounts far smaller than a hand could manage, and repeats that
path exactly, every time.

The idea is older than the personal computer. The first numerically
controlled milling machine was demonstrated at MIT in 1952, built to cut
aircraft parts too complex to make reliably by hand. What changed in the
last fifteen years is the price: the same principle now runs on a machine
that fits on a workbench.

A CNC machine is **subtractive**. It starts with a solid piece of
material — the **stock** — and removes everything that isn't the part. That
is the opposite of the [3D printers](what-is-3d-printing.html) covered
elsewhere in this manual, and the difference explains what each is good at:

- **Real materials, full strength.** A CNC part is cut from solid hardwood,
  aluminum or steel. It has the strength of that material in every
  direction, with no layer lines to split along.
- **Accuracy and finish.** A well-set-up machine holds dimensions to a few
  hundredths of a millimeter and leaves a surface that needs little or no
  cleanup.
- **Size.** A hobby router can cut a tabletop. A printer of the same price
  makes something the size of a loaf of bread.

The costs are real, too. Cutting wastes material, makes noise, and throws
dust or chips everywhere. The part has to be clamped down firmly, the cutter
has to be able to reach every surface, and the learning curve is steeper
than a printer's. A mistake in a print wastes plastic; a mistake on a CNC
machine can break a cutter or throw the workpiece.

## From drawing to cut: how a job happens {#workflow}

<figure>
  <img src="../assets/images/cnc-cad-to-part.jpg" alt="A computer model of a metal bracket on the left and the finished aluminum bracket machined from it on the right">
  <figcaption>The whole point of CNC in one picture: a CAD model, left, and the aluminum part machined from it, right. <span class="credit">Images: <a href="https://commons.wikimedia.org/wiki/File:CAD_model_and_CNC_machined_part.PNG">Mike1024</a> / Wikimedia Commons (public domain, rearranged)</span></figcaption>
</figure>

Every CNC machine in this chapter follows the same pipeline. It has one more
step than 3D printing, and that extra step is where most of the skill lives.

1. **Design (CAD).** You draw the part: a 2D outline for a sign or a
   cutting board, a full 3D model for a bracket. Common tools are Autodesk
   Fusion, FreeCAD and, for router work, Vectric VCarve, Carbide Create and
   Easel.
2. **Plan the cuts (CAM).** This is the step printing doesn't have. In CAM
   software you choose a cutter and tell the machine *how* to remove the
   material: which areas to clear, how deep each pass goes, how fast the
   cutter spins and travels. Those choices are called **toolpaths** and
   **feeds and speeds**, and [Chapter 2](cnc-materials-and-cutters.html)
   is largely about them. Many CAD programs have CAM built in.
3. **Export G-code.** The CAM program writes the plan as **G-code**, a plain
   text list of moves. A line such as `G1 X50 Y20 F600` means "cut in a
   straight line to X 50, Y 20 at 600 millimeters a minute." A small
   translator called a **post-processor** adjusts the dialect for your
   particular machine.
4. **Set up the machine.** Clamp the stock to the table, fit the cutter, and
   tell the machine where the stock is by setting the **zero point**. Most
   ruined jobs go wrong here, not in the software.
5. **Cut.** A **controller** reads the G-code and drives the motors. On
   hobby machines that is usually a small board running open-source
   firmware such as GRBL, fed by a program on a nearby computer.

Understand that pipeline and the machines below stop being mysterious. They
differ mainly in what does the cutting and how the part is held.

## Axes: what 3, 4 and 5 mean {#axes}

<figure>
  <img src="../assets/images/cnc-axes-figure.svg" alt="Diagram of a gantry CNC machine with three arrows marking its axes: left to right along the gantry beam, front to back along the table, and up and down at the spindle">
  <figcaption>The three axes of a gantry machine. X (orange) runs left to right along the beam, Y (blue) runs front to back along the table, and Z (purple) raises and lowers the cutter. <span class="credit">Diagram: Makers Manual</span></figcaption>
</figure>

An **axis** is a direction the machine can move under computer control.

- **3-axis** machines move the cutter left-right (X), front-back (Y) and
  up-down (Z). The cutter always points straight down, so it can shape the
  top of a part but not reach underneath. Nearly every hobby machine is
  3-axis, and so is most professional work.
- **4-axis** adds a rotary axis that turns the workpiece, like a spit. It
  lets the machine carve all the way around a table leg or engrave a
  cylinder. Many hobby machines accept a rotary attachment.
- **5-axis** machines can also tilt the cutter or the part, so the tool
  reaches undercuts and angled faces in one setup. These are industrial
  machines for turbine blades and medical implants.

More axes are not automatically better. Each one adds cost and makes the
programming harder. Most parts that seem to need five axes can be made on
three by flipping the workpiece over and cutting a second side.

## CNC routers: the wood shop's machine {#routers}

<figure>
  <img src="../assets/images/cnc-hobby-router.jpg" alt="A small CNC router on a workbench in a home workshop, with a dust-collection hose attached to its spindle and a computer monitor beside it">
  <figcaption>A hobby CNC router at home: a gantry machine on the bench, a dust hose on the spindle and a computer to run it. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:CNC_router_in_workshop.jpg">Matthew Venn</a> / Wikimedia Commons (CC BY-SA 2.0, cropped)</span></figcaption>
</figure>

A **CNC router** is the machine most makers start with. A beam called the
**gantry** spans a flat table and carries a high-speed spindle back and
forth, while the whole gantry travels along the table. The layout gives a
large working area for the money: 2 × 2 feet is common, and 4 × 4 or a full
4 × 8 sheet is within reach of a home shop.

Routers spin small cutters very fast, typically 10,000 to 30,000 RPM, which
suits wood, plywood, MDF, plastics and foam. They make signs, furniture
parts, cabinet panels, guitar bodies and molds. Aluminum is possible on the
sturdier ones with light cuts and patience. Steel is not.

The weakness is **rigidity**. A long, light gantry flexes under cutting
force, and flex shows up as chatter marks and lost accuracy. Most of what
separates a $300 router from a $3,000 one is stiffness.

**Who defines the category:** SainSmart's Genmitsu 3018 line (about $200)
is the entry ticket, an engraver-sized machine for learning. Carbide 3D's
Shapeoko, Onefinity and Sienci Labs' LongMill and AltMill (roughly
$1,500–4,000) are the serious hobby tier. Avid CNC and ShopBot build the
4 × 8 machines small businesses run. And Shaper's Origin (about $2,900) is
the odd one out: a handheld router that corrects your hand as you steer it.

## CNC mills: the metal machine {#mills}

<figure>
  <img src="../assets/images/cnc-mill-coolant.jpg" alt="Close-up of a milling machine spindle cutting a flat metal plate while a jointed nozzle directs coolant at the cutter">
  <figcaption>A CNC mill cutting metal. The jointed nozzle floods the cutter with coolant, which carries away heat and chips. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:CNC_milling_machine.jpg">Impressionmanufacturer</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

A **CNC mill** does the same job as a router — a spinning cutter removes
material — but it is built the other way around. Instead of a light gantry
over a big table, it has a heavy, rigid frame and a small work area. The
part sits in a **vise** and the machine pushes a cutter through it with far
more force, at lower speed.

That rigidity is what cutting metal demands. A mill handles aluminum
easily, and the heavier ones cut steel, stainless and titanium. Most use
**coolant** or a mist of lubricant, and many can swap cutters automatically
from a **tool changer**.

Three sizes matter to a maker:

- **Desktop mills** are enclosed, quiet machines the size of a large
  printer, built for small parts in aluminum, brass and plastics: Carbide
  3D's Nomad 3 and Makera's Carvera line (about $2,300–2,800 and up).
- **Benchtop mills** weigh hundreds of pounds and cut steel: Langmuir's
  MR-1 (about $4,500) and Tormach's 440M (about $9,000) are the usual
  starting points.
- **Machining centers** are the enclosed industrial machines, with tool
  changers and flood coolant, that fill professional shops. Haas, Mazak and
  DMG Mori are the names you'll hear.

## CNC lathes: round parts {#lathes}

<figure>
  <img src="../assets/images/cnc-hackspace-lathe.jpg" alt="A small CNC lathe inside a clear curved enclosure, sitting on a workbench in a shared workshop">
  <figcaption>A small enclosed CNC lathe, a Denford Novaturn, on the bench at Nottingham Hackspace. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Denford_Novaturn_CNC_Lathe_-_Nottingham_Hackspace.jpg">Nottingham Hackspace</a> / Wikimedia Commons (CC BY-SA 2.0, cropped)</span></figcaption>
</figure>

A **lathe** reverses the roles. The workpiece spins and the cutter stays
still, moving in only to shave it down. Anything round comes off a lathe:
shafts, bushings, knobs, threads, pulleys.

CNC lathes are common in industry and rare in home shops. Tormach's 8L
(about $12,400) is one of the few aimed at small workshops. Most hobbyists
who turn parts do it on a manual lathe, where a simple shape is often
quicker to cut by hand than to program.

## Cutting sheet: plasma, laser and waterjet {#sheet}

<figure>
  <img src="../assets/images/cnc-plasma-table.jpg" alt="A CNC plasma cutting table in a workshop, its torch throwing a bright flare and smoke as it cuts a steel plate">
  <figcaption>A CNC plasma table cutting steel plate. The torch rides on a gantry, just as a router's spindle does. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Plusma_cutting.jpg">Mohammadreza Naghavi</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

Not every CNC machine uses a spinning cutter. Three kinds cut shapes out of
flat sheet with something else on the gantry:

- **Plasma tables** cut steel and other metals that conduct electricity,
  using an electric arc and a jet of gas. They are fast and cheap for plate
  that would stall any router. Langmuir's CrossFire tables (from about
  $1,500, plus a plasma cutter) brought them into home garages.
- **Laser cutters** burn or vaporize the material. Small diode and CO₂
  lasers cut thin wood and acrylic and engrave almost anything; industrial
  fiber lasers cut sheet metal.
- **Waterjets** cut with a hair-thin stream of water carrying abrasive grit.
  They cut nearly anything — steel, stone, glass — without heating it, and
  they cost accordingly.

For one-off parts in sheet metal, you rarely need to own any of these.
Online cutting services take a drawing and mail back the parts, the same
bargain print services offer for industrial 3D printing.

## Which machine for which job {#choosing}

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Machine</th>
        <th>How it cuts</th>
        <th>Best for</th>
        <th>Typical entry cost</th>
        <th>Defining machines</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CNC router</strong></td>
        <td>Fast-spinning cutter on a gantry</td>
        <td>Wood, plastics, signs, furniture parts, light aluminum</td>
        <td>$200–4,000</td>
        <td>Genmitsu 3018, Shapeoko, Onefinity, LongMill</td>
      </tr>
      <tr>
        <td><strong>CNC mill</strong></td>
        <td>Cutter in a rigid frame, part in a vise</td>
        <td>Precise metal parts</td>
        <td>$2,300–15,000</td>
        <td>Nomad 3, Carvera Air, Langmuir MR-1, Tormach 440M</td>
      </tr>
      <tr>
        <td><strong>CNC lathe</strong></td>
        <td>Part spins against a fixed cutter</td>
        <td>Shafts, bushings, threads</td>
        <td>$12,000 and up</td>
        <td>Tormach 8L, Haas</td>
      </tr>
      <tr>
        <td><strong>Plasma table</strong></td>
        <td>Electric arc and gas jet</td>
        <td>Steel plate and sheet</td>
        <td>$1,500–7,000, plus a plasma cutter</td>
        <td>Langmuir CrossFire</td>
      </tr>
      <tr>
        <td><strong>Laser cutter</strong></td>
        <td>Focused light</td>
        <td>Thin wood, acrylic, engraving</td>
        <td>A few hundred dollars to several thousand</td>
        <td>Desktop diode and CO₂ machines</td>
      </tr>
      <tr>
        <td><strong>Waterjet</strong></td>
        <td>Water and abrasive grit</td>
        <td>Any flat material, with no heat</td>
        <td>Five figures — use a cutting service</td>
        <td>Omax, Flow, Wazer</td>
      </tr>
    </tbody>
  </table>
</div>

*Prices are approximate US prices in December 2026 — treat them as
order-of-magnitude guides, not quotes. [Chapter 3](cnc-machines.html) goes
through the machines a maker can actually buy.*

## The landscape right now {#landscape}

Four shifts explain most of what you'll read in any CNC buying guide:

**Hobby routers borrowed industrial parts.** Ball screws and linear rails,
the motion hardware of professional machines, have replaced belts and
rubber wheels on the better hobby routers. The result is a stiffer, more
accurate machine at the same price as last decade's wobbly one.

**Desktop mills became appliances.** Enclosed, quiet and largely
self-setting, the current desktop mills measure their own tools and find
the workpiece with a probe. They are the closest CNC has come to the
unbox-and-go experience of a modern 3D printer.

**The software stopped being the barrier.** Free or cheap design-and-CAM
programs, several running in a browser, cover everything a beginner needs,
and open-source firmware runs most hobby machines. Ten years ago the
software could cost more than the machine.

**You don't have to own the machine.** Online services will mill, turn,
laser-cut or waterjet a part from an uploaded file. For a one-off in steel,
or a job bigger than your table, ordering it is usually cheaper than
tooling up.

## Terms you'll hear {#glossary}

- **CAD / CAM** — design software, and the software that plans the cuts. Often one program does both.
- **G-code** — the text file of moves a CNC machine follows.
- **Post-processor** — the translator that fits G-code to a particular machine.
- **Stock** — the raw piece of material a part is cut from.
- **Spindle** — the motor that spins the cutter. On cheap routers it is a handheld trim router in a clamp.
- **End mill** — the standard CNC cutter. It looks like a drill bit but cuts sideways as well as down.
- **Collet** — the sleeve that grips the cutter's shank in the spindle.
- **Toolpath** — the route a cutter takes through the material.
- **Feeds and speeds** — how fast the cutter travels and how fast it spins. Get them wrong and tools break.
- **Zero** — the reference point that tells the machine where the stock is.
- **Workholding** — whatever keeps the part from moving: clamps, a vise, tape, a vacuum table.
- **Spoilboard** — a sacrificial sheet on a router's table that the cutter is allowed to bite into.
- **Rigidity** — a machine's resistance to flexing under cutting force; the thing you pay for.
- **Gantry** — the moving beam that carries a router's spindle.

---

**Next: what you cut, and what you cut it with.** [Chapter 2, CNC Materials
and Cutters, Explained](cnc-materials-and-cutters.html), covers wood,
plastics and metals, the cutters for each, and feeds and speeds in plain
language.

**Ready to choose a machine?** [Chapter 3, Choosing a CNC
Machine](cnc-machines.html), sorts what you can buy by class, size and
price.

## References {#references}

1. Wikipedia, [Numerical control](https://en.wikipedia.org/wiki/Numerical_control) and [History of numerical control](https://en.wikipedia.org/wiki/History_of_numerical_control) — how CNC works and where it came from, including the 1952 MIT machine.
2. Wikipedia, [CNC router](https://en.wikipedia.org/wiki/CNC_router), [Milling (machining)](https://en.wikipedia.org/wiki/Milling_(machining)) and [Lathe](https://en.wikipedia.org/wiki/Lathe) — the three cutting machines in depth.
3. Wikipedia, [G-code](https://en.wikipedia.org/wiki/G-code) — the programming language and its standard commands.
4. Wikipedia, [Plasma cutting](https://en.wikipedia.org/wiki/Plasma_cutting), [Laser cutting](https://en.wikipedia.org/wiki/Laser_cutting) and [Water jet cutter](https://en.wikipedia.org/wiki/Water_jet_cutter) — the sheet-cutting processes.
5. Wikipedia, [Multiaxis machining](https://en.wikipedia.org/wiki/Multiaxis_machining) — what 4- and 5-axis machines add.
6. Software and firmware: [Autodesk Fusion](https://www.autodesk.com/products/fusion-360/overview), [FreeCAD](https://www.freecad.org), [Vectric](https://www.vectric.com), [Carbide Create](https://carbide3d.com/carbidecreate/), [Easel](https://www.inventables.com/technologies/easel), [GRBL](https://github.com/gnea/grbl) and [LinuxCNC](https://linuxcnc.org).
7. Manufacturer pages for the machines named in this chapter: [Carbide 3D](https://carbide3d.com), [Onefinity](https://www.onefinitycnc.com), [Sienci Labs](https://sienci.com), [SainSmart](https://www.sainsmart.com), [Shaper](https://www.shapertools.com), [Makera](https://www.makera.com), [Langmuir Systems](https://www.langmuirsystems.com), [Tormach](https://tormach.com), [Avid CNC](https://www.avidcnc.com), [ShopBot](https://shopbottools.com).
{: .references}

*Links accessed December 2026. Specifications and prices cited in this
chapter should be verified against the manufacturer pages above.*
