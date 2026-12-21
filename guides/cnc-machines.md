---
layout: guide
title: "Choosing a CNC Machine: A Buyer's Guide for Makers"
description: The CNC machines a maker can actually buy, sorted by class — engraver-size routers, hobby routers, desktop mills, benchtop mills and plasma tables — with sizes, prices, what to look for and which one fits which job.
nav: cnc
section: CNC Machines
section_url: /sections/cnc-machines.html
subhead: CNC machines run from a $200 desktop engraver to a half-ton mill, and the price tag says little about whether one suits you. This guide sorts the market into classes, decodes the specs that matter, and matches machines to the work.
author: rojan.dev
published: 2026-12-20
hero: /assets/images/cnc-shopbot-hero.jpg
hero_alt: A ShopBot CNC router on display with a sheet of plywood on its table and a price card hanging from its gantry
hero_caption: A ShopBot router on show at Maker Faire in 2008, price card and all. Choosing a machine starts with what you'll cut, how big, and what you can spend.
hero_credit: 'Photo: <a href="https://commons.wikimedia.org/wiki/File:Maker_Faire_2008_San_Mateo_110.JPG">ShakataGaNai</a> / Wikimedia Commons (CC BY 3.0, cropped)'
---

## Before you shop: four questions {#start}

<p class="affiliate-note">Some retailer links below are affiliate links — buying
through one earns Makers Manual a small commission at no extra cost to you.
It never affects what we recommend: <a href="how-we-test.html#funding">how we're funded</a>.</p>

This guide is built from manufacturers' published specifications and prices,
not from our test bench. We have not tested these machines, and there are no
"our pick" verdicts here. What follows is a map: the classes, what separates
them, and how to tell which one fits.

Four questions narrow the field faster than any spec sheet:

1. **What will you cut?** Wood and plastics point to a router. Aluminum
   points to a desktop mill or a stiff router. Steel means a benchtop mill.
   [Chapter 2](cnc-materials-and-cutters.html#machine-needs) explains why.
2. **How big are the parts?** A machine can't cut much beyond its work
   area. Signs and furniture parts need a router's large table; small
   precise parts don't.
3. **Where will it live?** Routers are loud and throw dust, so they belong
   in a garage or shop. Enclosed desktop mills can share a room with
   people. A benchtop mill weighs hundreds of pounds and stays where you
   put it.
4. **What is the whole budget?** The machine is the start. Cutters, dust
   collection, clamps and software add [several hundred dollars](#extras).

## The classes, by size {#classes}

<figure>
  <img src="../assets/images/cnc-work-areas-figure.svg" alt="Diagram of CNC work areas drawn to scale and nested from one corner: a full 4 by 8 foot sheet, a 4 by 4 foot area, a 2 by 2 foot area and a small desktop area about 12 by 7 inches">
  <figcaption>Work areas to scale, nested from one corner. The smallest solid box is an engraver-class desktop router, about 12 × 7 inches; the dashed box is a desktop mill, about 8 × 8. Then come a 2 × 2 foot hobby router, a 4 × 4, and a full 4 × 8 sheet. <span class="credit">Diagram: Makers Manual</span></figcaption>
</figure>

Size is the first thing that separates CNC machines, and it grows faster
than it sounds. A 2 × 2 foot router has about seven times the table of an
engraver-class machine. A 4 × 4 has four times that again.

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Class</th>
        <th>Typical work area</th>
        <th>Cuts</th>
        <th>Price</th>
        <th>Lives in</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Engraver-class router</strong></td>
        <td>About 12 × 7 in</td>
        <td>Soft wood, plastics, circuit boards</td>
        <td>$200–600</td>
        <td>A desk or shelf</td>
      </tr>
      <tr>
        <td><strong>Hobby router</strong></td>
        <td>2 × 2 ft to 4 × 4 ft</td>
        <td>Wood, plastics, light aluminum</td>
        <td>$1,500–4,000</td>
        <td>Garage or shop</td>
      </tr>
      <tr>
        <td><strong>Desktop mill</strong></td>
        <td>About 8 × 8 in to 12 × 8 in</td>
        <td>Aluminum, brass, plastics, wood</td>
        <td>$2,300–3,000</td>
        <td>A sturdy bench, indoors</td>
      </tr>
      <tr>
        <td><strong>Benchtop mill</strong></td>
        <td>About 10 × 6 in to 14 × 8 in</td>
        <td>Steel and everything softer</td>
        <td>$4,500–12,000</td>
        <td>Shop floor; 600 lb and up</td>
      </tr>
      <tr>
        <td><strong>Plasma table</strong></td>
        <td>2 × 2 ft to 4 × 8 ft</td>
        <td>Steel plate and sheet</td>
        <td>$1,500–7,000, plus a plasma cutter</td>
        <td>Garage with ventilation</td>
      </tr>
    </tbody>
  </table>
</div>

## Engraver-class routers {#engravers}

<figure>
  <img src="../assets/images/cnc-desktop-machines.jpg" alt="Several small home-built and kit CNC machines set out on a display table at a maker fair">
  <figcaption>Small home-built and kit CNC machines on show at Maker Faire Berlin in 2018. Machines this size are where most people learn. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Maker_Faire,_Berlin_(BL7C0017).jpg">Matti Blume</a> / Wikimedia Commons (CC BY-SA 4.0, cropped)</span></figcaption>
</figure>

The cheapest way in is a "3018": a class of small gantry routers named for
their roughly 30 × 18 cm table. SainSmart's Genmitsu 3018-PROVer V2 is the
best-known, with a working area of 284 × 180 × 40 mm and a street price of
about $200–250.

Be clear about what that buys. These machines have small motors and light
frames. They engrave, cut thin wood and plastic in shallow passes, and mill
circuit boards. They do not cut hardwood at any useful speed, and aluminum
is a novelty rather than a capability.

Their real value is as a school. The whole
[workflow](what-is-cnc.html#workflow) — design, toolpaths, G-code, zeroing,
workholding — is identical on a $200 machine and a $20,000 one, and
mistakes here cost a one-dollar cutter instead of a spindle.

{% include buy.html q="Genmitsu 3018-PROVer V2 CNC router" %}

## Hobby routers {#hobby-routers}

This is the class most woodworkers want: a machine with a table of 2 × 2
feet or more that cuts hardwood and sheet goods at real speed. Prices run
from about $1,500 to $4,000 depending on size and build.

The established names:

- **Carbide 3D Shapeoko.** The Shapeoko 4 (from about $1,800) rides on
  V-wheels and is built for value. The Shapeoko 5.1 Pro (from about $3,000
  for the 2 × 2, more for the 4 × 2 and 4 × 4) uses ball screws and linear
  rails, which Carbide 3D calls the same motion system used on industrial
  machines.
- **Onefinity.** Its Gen 2 Elite machines also run on ball screws, with
  packages from about $1,700.
- **Sienci Labs.** The LongMill MK2.5 (about $1,500) is the budget choice,
  driven by lead screws. The AltMill (about $3,000–4,000) steps up to
  linear rails, ball screws and closed-loop motors.

Above these sit the 4 × 8 machines from Avid CNC and ShopBot, built for
small businesses that cut full sheets every day.

### What to look for

- **Motion system.** This is the biggest difference between machines.
  Belts and V-wheels are cheap and adequate for wood. Lead screws are
  stiffer. **Ball screws on linear rails** are stiffer still and hold their
  accuracy for years; they are what makes aluminum practical.
- **Spindle.** Budget machines clamp in a handheld **trim router**: loud,
  but cheap to replace. A proper **spindle** with a speed controller is
  quieter, runs for hours and takes a wider range of cutters.
- **Work area against footprint.** The machine is always bigger than its
  work area, often by a foot or more each way. Measure the shop first.
- **Software and community.** Carbide 3D and Onefinity ship their own
  control software; most machines also run open-source senders. A large
  owner community is worth more than a small spec advantage when something
  goes wrong at 10 p.m.

{% include buy.html q="Carbide 3D Shapeoko 4 CNC router" %}

## Desktop mills {#desktop-mills}

A desktop mill is the opposite trade to a router: a small work area inside
a rigid, enclosed box. It cuts aluminum and brass cleanly, keeps chips and
noise inside, and can sit in a room people use.

- **Carbide 3D Nomad 3** (about $2,800) has a cutting area of 8 × 8 × 3
  inches and a 70-watt spindle running 8,000 to 24,000 RPM, in a full
  enclosure. Its strength is small, fine work.
- **Makera Carvera Air** (about $2,300–2,700, depending on the sale) has a
  work area of 11.8 × 7.9 × 5.1 inches, a full enclosure, a quick tool
  changer and automatic probing.

Neither is a steel machine. They are for jewelry, small aluminum parts,
circuit boards, molds and engraving — the jobs where a router is too coarse
and a benchtop mill is too much.

{% include buy.html q="Makera Carvera Air desktop CNC" %}

## Benchtop mills and lathes {#benchtop}

<figure>
  <img src="../assets/images/cnc-machining-center.jpg" alt="A machinist at the control panel of a large enclosed industrial machining center, watching a part through its window">
  <figcaption>The class above everything in this guide: an industrial machining center, here cutting an aircraft part at Tinker Air Force Base in Oklahoma. Benchtop mills are its small relatives. <span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:B1_machining.jpg">U.S. Air Force / Margo Wright</a> / Wikimedia Commons (public domain, cropped)</span></figcaption>
</figure>

When the material is steel, the machine has to be heavy. Benchtop mills are
the smallest machines that cut it properly, and "benchtop" is generous:
they weigh 600 pounds and up.

- **Langmuir MR-1** (about $4,500) is a gantry-style mill sold as a kit and
  marketed for cutting steel. It is the cheapest serious entry.
- **Tormach 440M** (from about $9,000) is the current version of Tormach's
  smallest mill. Its predecessor, the PCNC 440, had travels of 10 × 6.25 ×
  10 inches, weighed about 600 pounds and ran on an ordinary 115-volt
  outlet.
- **Tormach 770M** (from about $12,000) has travels of 14 × 7.5 × 13.25
  inches and a 1.5-horsepower, 10,000 RPM spindle, also on 115 volts.

For round parts, **Tormach's 8L lathe** (from about $12,400) swings 8
inches over the bed and weighs about 840 pounds. Few home shops need a CNC
lathe; a manual one covers most turning for far less.

Tormach prices are for the base machine. Stands, enclosures, coolant and
tool changers are extra, and a fully equipped mill costs much more than its
entry price.

## Handheld routers and plasma tables {#others}

Two machines don't fit the classes above.

**Shaper Origin** (about $2,900) is a handheld router with a screen and a
camera. You push it along roughly, and it steers the cutter the last
centimeter to stay exactly on the line. Because nothing is bolted down, the
work area is unlimited: it can cut an inlay in a floor or a joint in a
ten-foot board. It is slower than a gantry machine and suits joinery and
fitted work more than production.

**Plasma tables** cut steel plate. Langmuir's CrossFire (from about $1,500)
is the entry model, with the CrossFire PRO (about $2,750) and the 4 × 8
CrossFire XR (about $7,000) above it. The plasma cutter itself is bought
separately, and the work needs ventilation and fire precautions that
woodworking does not.

## Every machine, side by side {#comparison}

<div class="table-scroll">
  <table class="compare">
    <thead>
      <tr>
        <th>Machine</th>
        <th>Class</th>
        <th>Work area</th>
        <th>Build</th>
        <th>Approx. US price</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Genmitsu 3018-PROVer&nbsp;V2</strong></td>
        <td>Engraver-class router</td>
        <td>284 × 180 × 40 mm</td>
        <td>Light gantry, small spindle</td>
        <td>$200–250</td>
      </tr>
      <tr>
        <td><strong>Sienci LongMill MK2.5</strong></td>
        <td>Hobby router</td>
        <td>From 12 × 30 in</td>
        <td>Lead screws</td>
        <td>About $1,500</td>
      </tr>
      <tr>
        <td><strong>Onefinity Gen 2 Elite</strong></td>
        <td>Hobby router</td>
        <td>Several sizes</td>
        <td>Ball screws</td>
        <td>From about $1,700</td>
      </tr>
      <tr>
        <td><strong>Shapeoko 4</strong></td>
        <td>Hobby router</td>
        <td>Several sizes</td>
        <td>V-wheels</td>
        <td>From about $1,800</td>
      </tr>
      <tr>
        <td><strong>Shapeoko 5.1 Pro</strong></td>
        <td>Hobby router</td>
        <td>2 × 2, 4 × 2 or 4 × 4 ft</td>
        <td>Ball screws, linear rails</td>
        <td>From about $3,000</td>
      </tr>
      <tr>
        <td><strong>Sienci AltMill</strong></td>
        <td>Hobby router</td>
        <td>Several sizes</td>
        <td>Ball screws, linear rails, closed-loop motors</td>
        <td>About $3,000–4,000</td>
      </tr>
      <tr>
        <td><strong>Shaper Origin</strong></td>
        <td>Handheld router</td>
        <td>Unlimited</td>
        <td>Self-correcting handheld</td>
        <td>$2,899</td>
      </tr>
      <tr>
        <td><strong>Makera Carvera Air</strong></td>
        <td>Desktop mill</td>
        <td>11.8 × 7.9 × 5.1 in</td>
        <td>Enclosed, quick tool changer</td>
        <td>$2,300–2,700</td>
      </tr>
      <tr>
        <td><strong>Carbide 3D Nomad 3</strong></td>
        <td>Desktop mill</td>
        <td>8 × 8 × 3 in</td>
        <td>Enclosed, 70 W spindle</td>
        <td>About $2,800</td>
      </tr>
      <tr>
        <td><strong>Langmuir MR-1</strong></td>
        <td>Benchtop mill</td>
        <td>Not confirmed</td>
        <td>Gantry mill kit</td>
        <td>About $4,500</td>
      </tr>
      <tr>
        <td><strong>Tormach 440M</strong></td>
        <td>Benchtop mill</td>
        <td>About 10 × 6 × 10 in</td>
        <td>Cast frame, 115 V</td>
        <td>From $8,963</td>
      </tr>
      <tr>
        <td><strong>Tormach 770M</strong></td>
        <td>Benchtop mill</td>
        <td>14 × 7.5 × 13.25 in</td>
        <td>1.5 hp, 10,000 RPM, 115 V</td>
        <td>From $11,995</td>
      </tr>
      <tr>
        <td><strong>Langmuir CrossFire</strong></td>
        <td>Plasma table</td>
        <td>About 2 × 2 ft</td>
        <td>Plasma cutter not included</td>
        <td>From about $1,500</td>
      </tr>
    </tbody>
  </table>
</div>

*Prices are approximate US prices gathered in December 2026 from makers'
pages and retailer listings; several makers' stores could not be read
directly, so their figures come from retailer and search listings. The
440M's work area is its predecessor's. Check the maker's own page before
buying.*

## What it really costs {#extras}

A CNC machine arrives unable to do much. Budget for the rest at the start:

- **Cutters.** A starter set of carbide end mills and a V-bit, then
  replacements as you break them. You will break them.
- **Dust collection.** A shop vacuum and a dust shoe at minimum for a
  router; a proper collector for regular work in MDF.
- **Workholding.** Clamps, a vise for a mill, tape and glue.
- **Software.** Free tools cover beginners. Paid CAD and CAM, if you
  outgrow them, run from tens to hundreds of dollars a year.
- **A table or stand.** A router needs a flat, rigid surface larger than
  itself. A benchtop mill needs a stand rated for its weight.
- **Protection.** Safety glasses, hearing protection and a dust mask.
- **Material to waste.** The first few projects are practice.

A few hundred dollars covers this for an engraver or a hobby router. For a
benchtop mill — vise, tool holders, coolant, measuring tools — it runs into
the thousands.

## Which one to buy {#which}

- **To find out whether you like CNC at all** — an engraver-class router.
  Everything you learn transfers, and the loss is small if you don't.
- **Signs, furniture parts and general woodworking** — a hobby router. Buy
  the stiffest motion system the budget allows, and the largest table that
  fits the shop.
- **Wood now, aluminum later** — a hobby router with ball screws and
  linear rails.
- **Small precise parts in aluminum or brass, in a shared room** — a
  desktop mill.
- **Fitted joinery and work too big for any table** — the Shaper Origin.
- **Steel parts** — a benchtop mill, and the space, power and patience
  that go with it.
- **Shapes cut from steel plate** — a plasma table.
- **One part, once** — don't buy anything. Send the file to a machining or
  cutting service.

If you already own a [3D printer](3d-printers.html), the two machines
complement each other. The printer makes the complicated plastic shapes;
the CNC machine makes the flat, strong and precise ones — and the printer
can make jigs and dust shoes for the CNC.

## Terms you'll hear {#glossary}

- **Work area** — the largest part the cutter can reach, quoted as X × Y × Z.
- **Footprint** — the space the whole machine occupies, always larger than the work area.
- **V-wheels** — rubber-tired wheels running on a rail; the cheapest way to guide a gantry.
- **Linear rails** — hardened steel rails with ball-bearing carriages; much stiffer than wheels.
- **Lead screw / ball screw** — threaded rods that drive an axis. A ball screw runs on recirculating balls, with less friction and play.
- **Closed-loop motors** — motors that check their own position and correct a missed step.
- **Trim router** — a small handheld woodworking router used as a budget spindle.
- **Tool changer** — a mechanism that swaps cutters without stopping the job.
- **Probe** — a sensor that finds the workpiece or measures a cutter's length automatically.
- **Travel** — how far each axis can move; on a mill, the same idea as work area.

## Sources {#references}

1. Carbide 3D, [Shapeoko CNC routers](https://carbide3d.com/shapeoko/) and [Nomad 3](https://carbide3d.com/nomad/) — motion systems, the Nomad's cutting area and spindle.
2. Onefinity, [Elite Series](https://www.onefinitycnc.com/elite-series) — Gen 2 Elite construction and package prices.
3. Shaper, [Origin](https://www.shapertools.com/en-us/origin) — price and how the handheld correction works.
4. Tormach, [mill lineup](https://www.tormach.com/tormach_mills/), [PCNC 440](https://www.tormach.com/pcnc-440/) and [8L lathe](https://www.tormach.com/8l/) — prices, travels, spindles and weights.
5. Makers whose stores could not be read directly; figures taken from retailer and search listings: [SainSmart](https://www.sainsmart.com), [Sienci Labs](https://sienci.com), [Makera](https://www.makera.com), [Langmuir Systems](https://www.langmuirsystems.com).
{: .references}

*Links accessed December 2026.*
