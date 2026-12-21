---
layout: guide
title: "What Is 3D Printing? Every Type of Printer, Explained"
description: How 3D printers work, the technologies that matter — FDM, resin, SLS, metal — what each is for, how multi-color printing works, and the machines that define every category.
nav: 3d-printers
section: 3D Printers
section_url: /sections/3d-printers.html
subhead: Before you compare specs or prices, you need the map. This chapter explains how printers turn a file into an object, what separates the major technologies, and which machines define each category today.
author: rojan.dev
published: 2026-07-12
updated: 2026-12-20
hero: /assets/images/3dp-workshop-hero.jpg
hero_alt: A white Ultimaker 3D printer on a workshop bench, printing a black part, beside a laptop showing the same part in slicing software
hero_caption: "The whole pipeline in one frame: a model sliced on the laptop, and the same part taking shape in the printer behind it."
hero_credit: 'Photo: <a href="https://commons.wikimedia.org/wiki/File:3D_printing_a_snow_machine_nozzle.jpg">Svitlana Lozova</a> / Wikimedia Commons (CC BY-SA 4.0, cropped)'
audio: /assets/audio/what-is-3d-printing.m4a
---

## What a 3D printer actually does {#what-is-3d-printing}

A 3D printer builds a physical object by adding material one thin layer at a
time — which is why engineers call the whole field **additive manufacturing**.
It's the opposite of how most things in your workshop get made. A lathe, a [CNC
router](what-is-cnc.html) or a milling machine is *subtractive*: it starts with a block of
material and cuts away everything that isn't the part. A printer starts with
nothing and deposits only the material the part needs, layer upon layer, each
one a fraction of a millimeter thick — about two sheets of paper on a typical
filament printer, thinner than one on a resin machine.

That single idea has two consequences that explain why makers care:

- **Complexity is free.** An ornate lattice costs the printer no more effort
  than a solid cube. Shapes that are impossible to mold or machine — internal
  channels, captive hinges, organic curves — print without special tooling.
- **One-offs are cheap.** There is no mold to amortize and no setup cost. The
  first copy costs the same as the hundredth, which makes printers ideal for
  prototypes, repairs, and parts nobody sells — the discontinued dishwasher
  bracket, the adapter that joins two things that were never meant to meet.

The trade-off is time and material: printing is slow compared to molding, and
a printed part is usually weaker than an injection-molded or machined one.
That's why 3D printing dominates prototyping, customization and low-volume
production — not mass manufacturing.

## From file to object: how a print happens {#workflow}

Every technology in this chapter follows the same three-step pipeline:

1. **Model.** You need a 3D file, usually STL or 3MF. You can design one in
   CAD software (Tinkercad for beginners, Fusion 360 or FreeCAD for serious
   work) or download one — millions of free models live on libraries like
   Printables, MakerWorld and Thingiverse.
2. **Slice.** A free program called a *slicer* (PrusaSlicer, OrcaSlicer,
   Bambu Studio, Cura) cuts the model into hundreds of horizontal layers and
   writes the machine instructions: where to move, how fast, how hot, where to
   add temporary *support* structures under overhangs.
3. **Print and post-process.** The machine executes those layers over minutes
   or hours. Afterward you remove supports; resin parts additionally get
   washed and UV-cured, and powder parts get dug out and depowdered.

Understand that pipeline and the technologies below stop being mysterious —
they differ only in *how the layer gets formed*.

## FDM: the workhorse {#fdm}

<figure>
  <img src="../assets/images/3dp-fdm-nozzle.jpg" alt="Close-up of a 3D printer nozzle depositing molten plastic onto three orange printed parts with visible layer lines">
  <figcaption>FDM extrudes molten plastic filament, drawing each layer like a very precise hot-glue gun. The fine ridges on these parts are the layers. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:RepRap_printing_closeup.jpg">Emmanuel Gilloz</a> / Wikimedia Commons (CC BY 2.0, cropped)</span></figcaption>
</figure>

**Fused deposition modeling** (FDM, also called FFF) is what most people
picture: a spool of plastic **filament** feeds into a heated nozzle that draws
each layer onto a build plate. It is the cheapest technology to buy and to
run, the most forgiving to live with, and the only one that comfortably
prints big, tough, functional parts — brackets, enclosures, jigs, props,
replacement knobs.

Mechanically you'll meet two body plans: **bedslingers**, where the bed moves
back and forth (simpler, cheaper), and **CoreXY** machines, where the tool
head moves in a rigid frame (faster, increasingly the norm). Either can be
open-frame or **enclosed** in a box that keeps the print warm, and that
decides which plastics it can handle.

Material choice is FDM's superpower: cheap and easy **PLA** for most things,
tougher **PETG** for mechanical parts, **ABS/ASA** for heat and outdoor use
(both need an enclosure), flexible **TPU**, and glass- or carbon-fiber-filled
nylons on machines with hardened nozzles. [Chapter 2](3d-printing-materials.html)
explains each of them.

Its weakness is finish and fine detail: visible layer lines, and overhangs
that need support material.

**Who defines the category:** Bambu Lab sets the pace. Its open-frame A1
(~$400) made fast, self-calibrating printing the default expectation, and
its enclosed P2S, twin-nozzle X2D and large H2 series sit above it —
[the buying guide decodes the whole range](3d-printers.html#bambu-range).
Prusa's MK4S and CORE One+ (~$800–1,200) are the open-ecosystem benchmark,
endlessly repairable. Elegoo's Centauri Carbon (~$300) brought an enclosed
CoreXY machine down to budget money, Creality's Ender line (~$200) still
marks the price floor, and the DIY Voron kits remain the enthusiast's speed
project.

## More than one color: spool switchers, twin nozzles and tool changers {#multicolor}

<figure>
  <img src="../assets/images/3dp-multicolor-figure.svg" alt="Diagram of three ways to print in more than one color: four spools feeding one nozzle with a pile of purged plastic beside the part, two spools feeding two nozzles, and a rack of parked tool heads with one in use">
  <figcaption>Three ways to print in more than one color. Left: a spool switcher feeds four spools through one nozzle and flushes out the old color at every change — the pile beside the part. Center: two nozzles, each with its own material, here a model and its support. Right: a tool changer parks several loaded heads on a rack and picks up the one it needs. <span class="credit">Diagram: Makers Manual</span></figcaption>
</figure>

A nozzle prints one plastic at a time. Printing a second color — or a second
*material*, such as a dissolvable support or a rubbery grip on a rigid
handle — takes extra hardware, and there are three ways to build it. They
differ in price, in speed and, above all, in waste.

### Spool switchers: many spools, one nozzle

<figure>
  <img src="../assets/images/3dp-ams-printers.jpg" alt="A row of enclosed Bambu Lab 3D printers on a lab bench, each with a box holding four filament spools sitting on its roof">
  <figcaption>Spool switchers at work: each of these Bambu Lab printers carries an AMS on its roof — a closed box holding four spools that feeds whichever one the print calls for. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:BMES_Make-A-Thon_2026_(55054221505).jpg">Valerie Quiroz / UC Davis College of Engineering</a> / Wikimedia Commons (CC BY 4.0, cropped)</span></figcaption>
</figure>

This is the cheapest and commonest route. A box holding, usually, four spools
sits on or beside the printer and feeds one filament at a time to the
ordinary single nozzle. To change color the printer cuts the filament, pulls
it back, loads the next one and **flushes** the nozzle until the new color
runs clean.

Every major brand sells one: Bambu Lab's **AMS**, Prusa's **MMU3**,
Creality's **CFS**. Bundled with a printer it adds roughly $110–250, which is
why four-color machines now start under $450.

The price is paid later, in time and plastic. Every flush is thrown away —
as a blob ejected from the machine (the hobby calls it "poop") or as a
sacrificial **purge tower** printed beside the part. A model with hundreds
of color changes can waste more filament than it contains.

<figure>
  <img src="../assets/images/3dp-purge-waste.jpg" alt="Two clear plastic bags stuffed with small multicolored blobs of waste filament, resting on top of a 3D printer">
  <figcaption>The cost of single-nozzle color: bags of purge waste, the plastic flushed out at each color change, collected beside a printer. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:BMES_Make-A-Thon_2025_(54279768023).jpg">Mario Rodriguez / UC Davis College of Engineering</a> / Wikimedia Commons (CC BY 2.0, cropped)</span></figcaption>
</figure>

Switchers earn their keep in other ways. They hold a backup spool and move
to it automatically when one runs out, and newer units double as filament
dryers. The limits are mechanical: soft TPU and brittle, abrasive
fiber-filled filaments often can't be fed through them
([Chapter 2](3d-printing-materials.html#fiber) explains why).

### Twin nozzles

Put a second hot end on the print head and each nozzle keeps its own
material loaded, so switching between the two needs little flushing. This is
the tidy solution for the most useful two-material job: a model in one
plastic with **supports** in another that peels or dissolves away cleanly.
Bambu Lab's X2D and H2D work this way. So do **IDEX** machines, which carry
two independent heads.

Two nozzles means two materials. A third color still has to go through a
spool switcher feeding one of them.

### Tool changers and swappable hot ends

This is the no-compromise route. The printer keeps several complete hot
ends — or whole tool heads — parked on a rack, each already loaded with its
own filament, and picks up whichever the next layer needs. Almost nothing is
flushed, because no nozzle ever changes material, and different heads can
carry different nozzle sizes or plastics.

The Prusa XL, with five heads, proved the idea. Prusa's INDX system (up to
eight), the Snapmaker U1 (four) and Bambu Lab's H2C, P3C and H3C (seven to
nine) have since made it the fastest-moving corner of the market. Expect to
pay from about $850 to well over $2,000, and expect very little waste rather
than none: Bambu's own P3C manual says a small amount is still generated at
each change.

### Which one you need

- **Mostly one color, with the odd logo or label** — a spool-switcher
  bundle. It is cheap, and it works as a spool holder and dryer the rest of
  the time.
- **Functional parts with awkward overhangs** — twin nozzles, for clean
  support material.
- **Multi-color prints every week** — a tool changer, which pays back in
  saved filament and hours.
- **None of the above** — skip it. Any single-nozzle printer can pause at a
  chosen layer for a manual filament swap, which covers two-tone signs and
  lettering for free.

## Resin: the detail machine {#resin}

<figure>
  <img src="../assets/images/3dp-resin-prusa-sl1.jpg" alt="An orange-hooded resin 3D printer with finished prints hanging from its build plate, next to a wash-and-cure station, with printed figures on the table in front">
  <figcaption>Resin printers work upside down: finished parts hang from the build plate under a UV-blocking hood. Beside this Prusa SL1 is its companion wash-and-cure station. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:2018-11-15_Messe_formnext_Frankfurt_1210.jpg">Olaf Kosinsky</a> / Wikimedia Commons (CC BY-SA 3.0 DE)</span></figcaption>
</figure>

Resin printers — the family is called **vat photopolymerization**, sold as
**SLA**, **MSLA** or **DLP** — work upside down. The build plate dips into a
vat of liquid photopolymer, and UV light cures the layer. How the light is
aimed gives the three names: **MSLA** machines mask it with an LCD screen
and cure a whole layer at once, **DLP** machines project the layer with a
tiny digital projector, and classic **SLA** machines trace it with a laser.
LCD masking now dominates at every price — even Formlabs' professional
Form 4 uses it. The part rises out of the vat as it grows.

Because a "pixel" of cured resin is far smaller than any nozzle, resin prints
have detail and surface finish in a different league — layer lines
effectively vanish. This is the technology for tabletop miniatures, jewelry
casting masters, dental models and display-quality figures.

The costs are practical, not financial: liquid resin demands **gloves,
ventilation and a wash-and-cure routine** after every print; build volumes
are smaller; and standard resins are more brittle than FDM plastics (tough
and flexible engineering resins exist at a premium).

**Who defines the category:** Elegoo's Mars series (~$200–300) and Saturn
series (~$400–500) dominate the hobby, with Anycubic's Photon Mono line close
behind; Formlabs' Form 4 (~$3,500), itself LCD-based, is the professional
desktop standard in studios, dental labs and engineering shops.

## The industrial tier: SLS, metal and beyond {#industrial}

<figure>
  <img src="../assets/images/3dp-metal-powder-bed.jpg" alt="Metal test bars standing on a build plate, half buried in a mound of fine grey metal powder inside a printer's build chamber">
  <figcaption>Powder-bed machines fuse each layer inside a bed of powder. Here, finished metal test bars stand in what remains of it, inside a laser-melting machine. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:FZU_3Dprinting_3.jpg">René Volfík, Institute of Physics of the Czech Academy of Sciences</a> / Wikimedia Commons (CC BY-SA 4.0)</span></figcaption>
</figure>

You probably won't put these on your bench, but you should know they exist —
partly to understand the industry, and partly because **online print
services will run them for you** at per-part prices.

- **SLS (selective laser sintering)** fuses nylon powder with a laser. The
  surrounding powder supports every layer, so complex geometry prints with
  *no support structures at all*, and parts are strong enough for end-use
  products. Benchtop machines like Formlabs' Fuse series and Sinterit's Lisa
  line start around $10,000–30,000.
- **MJF (Multi Jet Fusion)**, HP's powder process, is what many print
  services quote by default — similar strengths to SLS, tuned for batch
  production.
- **Metal printing (LPBF/DMLS/SLM)** does the same trick with titanium,
  steel or aluminum powder. Machines from EOS, Renishaw and Nikon SLM
  Solutions build aerospace brackets and medical implants, at
  six-to-seven-figure prices. Bound-metal systems like Markforged's Metal X
  take a different, cheaper route: they print metal powder held in a plastic
  binder, then sinter the part in a furnace.
- **Binder jetting** spreads powder — metal, sand or ceramic — and glues it
  layer by layer with an inkjet head; metal parts are sintered afterward. It
  is fast for batches of small metal parts and for foundry sand molds.
- **Directed energy deposition** feeds metal wire or powder into a laser or
  electric arc, building or repairing parts measured in meters.
- **The exotic edge:** material-jetting (PolyJet) machines that spray
  full-color multi-material parts, sheet-lamination machines that bond and
  cut stacked sheets, pellet-fed printers the size of rooms, concrete
  printers extruding building walls, and bioprinting research depositing
  living cells.

With FDM and resin, that covers all seven process families the standards
bodies recognize. The takeaway for a maker: if a part needs SLS nylon or
metal, you don't buy the machine — you upload the file to a print service
and pay by the part.

## Which technology for which job {#choosing}

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Technology</th>
        <th>How a layer forms</th>
        <th>Best for</th>
        <th>Typical entry cost</th>
        <th>Defining machines</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>FDM</strong></td>
        <td>Molten filament drawn by a nozzle</td>
        <td>Functional parts, big prints, everyday making</td>
        <td>$200–1,500</td>
        <td>Bambu Lab A1 &amp; P2S, Prusa CORE One+, Elegoo Centauri Carbon</td>
      </tr>
      <tr>
        <td><strong>Resin (MSLA/DLP/SLA)</strong></td>
        <td>UV light cures liquid photopolymer</td>
        <td>Miniatures, jewelry, dental, fine detail</td>
        <td>$200–4,000</td>
        <td>Elegoo Mars &amp; Saturn, Formlabs Form 4</td>
      </tr>
      <tr>
        <td><strong>SLS / MJF</strong></td>
        <td>Laser or agent fuses nylon powder</td>
        <td>Support-free complex parts, end-use nylon</td>
        <td>$10k+, or per-part via services</td>
        <td>Formlabs Fuse, Sinterit Lisa, HP Jet Fusion</td>
      </tr>
      <tr>
        <td><strong>Metal (LPBF)</strong></td>
        <td>Laser melts metal powder</td>
        <td>Aerospace, medical, tooling</td>
        <td>Six figures — service bureaus only</td>
        <td>EOS M-series, Renishaw, Nikon SLM</td>
      </tr>
    </tbody>
  </table>
</div>

*Prices are approximate street prices at publication — treat them as
order-of-magnitude guides, not quotes.*

## The landscape right now {#landscape}

Four shifts define the current market, and they explain most of what you'll
read in any buying guide:

**The speed wars ended the patience era.** Input shaping (firmware that
cancels vibration) and CoreXY frames made 20-minute prints out of what took
two hours five years ago. Klipper firmware brought the same tricks to older
machines.

**Calibration became the machine's job.** Auto bed leveling, filament
sensors and flow calibration turned setup from the hobby's biggest
frustration into a non-event. Any printer that still needs manual leveling is
obsolete.

**Color and enclosures went mainstream.** Four-color bundles now start under
$450, tool changers that barely waste filament arrived from several makers
at once, and an enclosed CoreXY machine — $700 and up three years ago —
costs about $300. [The multi-color section](#multicolor) explains the
trade-offs.

**Ecosystems split open vs. closed.** Bambu Lab's app-store-like polish —
cloud slicing, the AMS multi-color unit, a curated model library — brought
appliance convenience and appliance lock-in. Prusa, Voron and the open-source
community push the opposite direction: repairable machines, open firmware,
open model libraries. Which side you pick is now as important as which specs
you buy — a theme the buying guide returns to.

## Terms you'll hear {#glossary}

- **Build volume** — the largest object a printer can make, quoted as X × Y × Z mm.
- **Layer height** — thickness of each slice; smaller = finer finish, longer print.
- **Slicer** — the software that converts a 3D model into machine instructions (G-code).
- **Supports** — temporary printed scaffolding under overhangs; snapped off afterward.
- **Infill** — the internal lattice inside a "solid" part; 15% infill is typical.
- **Bed adhesion** — keeping the first layer stuck; failures here cause most ruined prints.
- **Direct drive vs. Bowden** — whether the filament motor rides on the nozzle (better for flexibles) or pushes through a tube (lighter head).
- **AMS / MMU / CFS** — spool switchers: boxes that feed several spools to one nozzle for multi-color or multi-material prints.
- **Combo** — a printer sold bundled with its spool switcher.
- **Purge** — plastic flushed out of the nozzle at a color change; the waste a tool changer avoids.
- **Tool changer** — a printer that swaps between several loaded hot ends or tool heads.
- **Enclosure** — a closed print chamber, needed for ABS, ASA, nylon and other warp-prone plastics.
- **Wash & cure** — the two-step post-processing every resin print needs.
- **Benchy** — the little tugboat model the whole hobby uses as a calibration benchmark.

---

**Next: what goes in the machine.** [Chapter 2, 3D Printing Materials,
Explained](3d-printing-materials.html), covers what each plastic is for and
what a printer needs to print it.

**Ready to choose a machine?** [The Best 3D Printers for
Makers](3d-printers.html) applies this map to the current market — our
tested picks for most people, tight budgets and fine-detail work.

## References {#references}

1. Wikipedia, [3D printing](https://en.wikipedia.org/wiki/3D_printing) — broad overview of additive manufacturing and its history.
2. Wikipedia, [Fused filament fabrication](https://en.wikipedia.org/wiki/Fused_filament_fabrication) — the FDM/FFF process in technical depth.
3. Wikipedia, [Stereolithography](https://en.wikipedia.org/wiki/Stereolithography) and [Selective laser sintering](https://en.wikipedia.org/wiki/Selective_laser_sintering) — the resin and powder-bed processes.
4. All3DP, [The Main Types of 3D Printing Technology](https://all3dp.com/1/types-of-3d-printers-3d-printing-technology/) — a regularly updated survey of every process on the market.
5. Formlabs, [Guide to Stereolithography (SLA) 3D Printing](https://formlabs.com/blog/ultimate-guide-to-stereolithography-sla-3d-printing/) and [What Is Selective Laser Sintering?](https://formlabs.com/blog/what-is-selective-laser-sintering/) — vendor guides, but among the clearest process explainers published.
6. Manufacturer pages for the machines named in this chapter: [Bambu Lab](https://bambulab.com), [Prusa Research](https://www.prusa3d.com), [Creality](https://www.creality.com), [Voron Design](https://vorondesign.com), [Elegoo](https://www.elegoo.com), [Anycubic](https://www.anycubic.com), [Formlabs](https://formlabs.com), [Sinterit](https://sinterit.com), [Markforged](https://markforged.com), [EOS](https://www.eos.info), [HP Jet Fusion](https://www.hp.com/us-en/printers/3d-printers.html).
7. Model libraries: [Printables](https://www.printables.com), [MakerWorld](https://makerworld.com), [Thingiverse](https://www.thingiverse.com).
8. Multi-color systems: Bambu Lab Wiki, [AMS](https://wiki.bambulab.com/en/ams), [Vortek system FAQ](https://wiki.bambulab.com/en/h2/manual/vortek-faq) and [P3C FAQ](https://wiki.bambulab.com/en/p3c/manual/faq); Prusa Research, [Original Prusa XL](https://www.prusa3d.com/product/original-prusa-xl-semi-assembled-5-toolhead/) and [CORE One L INDX](https://www.prusa3d.com/en/product/prusa-core-one-l-indx-4-tool/); [Snapmaker U1](https://www.snapmaker.com/snapmaker-u1).
9. Wikipedia, [3D printing processes](https://en.wikipedia.org/wiki/3D_printing_processes) — the seven process families; Formlabs, [The technology behind Form 4](https://formlabs.com/blog/technology-behind-form-4/) — why the Form 4 moved from a laser to a masked LCD.
10. Slicers and firmware: [PrusaSlicer](https://github.com/prusa3d/PrusaSlicer), [OrcaSlicer](https://github.com/SoftFever/OrcaSlicer), [Bambu Studio](https://github.com/bambulab/BambuStudio), [UltiMaker Cura](https://ultimaker.com/software/ultimaker-cura/), [Klipper](https://www.klipper3d.org).
{: .references}

*Links accessed July 2026; revised December 2026. Specifications and prices
cited in this chapter should be verified against the manufacturer pages
above.*
