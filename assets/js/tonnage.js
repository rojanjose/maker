// Tonnage estimator for the HVAC section (Air Conditioners in India, chapter 2).
// A simplified steady-state heat-gain model: envelope conduction + solar gain
// through glass + infiltration (sensible and latent) + people + equipment,
// then a pull-down margin. Constants are deliberately exposed here so the
// model is auditable; the article explains each term.
(function () {
  var root = document.getElementById("mm-estimator");
  if (!root) return;

  var CLIMATE = {
    humid:    { dT: 10, dw: 9, roof: 60, wall: 20 }, // outdoor ~35 °C / high moisture
    dry:      { dT: 17, dw: 2, roof: 80, wall: 30 }, // outdoor ~42 °C / dry
    moderate: { dT: 7,  dw: 4, roof: 45, wall: 15 }  // outdoor ~32 °C
  };
  var SOLAR = { shaded: 100, east: 300, west: 450 };          // W per m² of glass
  var GLASS_U = 5.8;                                           // W/m²K, single glazing
  var PERSON_S = 75, PERSON_L = 55;                            // W sensible / latent, seated
  var EQUIP = { basic: 400, computers: 1200, kitchen: 2400 };  // W
  var ACH = { closed: 0.5, busy: 1.5 };                        // air changes per hour
  var MARGIN = { normal: 1.2, fast: 1.45 };                   // pull-down + safety
  var SIZES = [0.8, 1.0, 1.2, 1.5, 1.8, 2.0, 2.2, 2.5, 3.0, 3.5, 4.0];

  function $(id) { return root.querySelector("#" + id); }
  function num(id, fallback) {
    var v = parseFloat($(id).value);
    return isNaN(v) || v <= 0 ? fallback : v;
  }

  function pickSize(tons) {
    for (var i = 0; i < SIZES.length; i++) if (SIZES[i] >= tons - 0.05) return SIZES[i];
    return SIZES[SIZES.length - 1];
  }

  function splitSuggestion(tons) {
    // For loads above what one wall-mounted split handles well, suggest two units.
    var half = tons / 2;
    var a = pickSize(half);
    return a + " ton + " + a + " ton";
  }

  function fmt(n) { return Math.round(n).toLocaleString("en-IN"); }

  function compute() {
    var unit = $("est-unit").value;
    var area = num("est-area", 150);
    var areaM2 = unit === "m2" ? area : area * 0.092903;
    var areaFt2 = unit === "m2" ? area / 0.092903 : area;
    var heightFt = num("est-height", 10);
    var heightM = heightFt * 0.3048;
    var c = CLIMATE[$("est-climate").value];
    var roofMode = $("est-roof").value;
    var walls = parseInt($("est-walls").value, 10);
    var glassIn = num("est-glass", area * 0.1);            // same unit as the floor area
    var glassM2 = unit === "m2" ? glassIn : glassIn * 0.092903;
    var solar = SOLAR[$("est-sun").value];
    var people = num("est-people", 2);
    var equip = EQUIP[$("est-equip").value];
    var ach = ACH[$("est-doors").value];
    var margin = MARGIN[$("est-speed").value];

    var side = Math.sqrt(areaM2);
    var wallArea = side * heightM * walls;
    var volume = areaM2 * heightM;

    var qRoof = roofMode === "none" ? 0 : areaM2 * (roofMode === "bare" ? c.roof : c.roof / 3);
    var qWall = wallArea * c.wall;
    var qGlassCond = glassM2 * GLASS_U * c.dT;
    var qGlassSolar = glassM2 * solar;
    var qInfS = 0.335 * ach * volume * c.dT;
    var qInfL = 0.833 * ach * volume * c.dw;
    var qPeopleS = people * PERSON_S;
    var qPeopleL = people * PERSON_L;
    var qEquip = equip;

    var sensible = qRoof + qWall + qGlassCond + qGlassSolar + qInfS + qPeopleS + qEquip;
    var latent = qInfL + qPeopleL;
    var total = (sensible + latent) * margin;
    var tons = total / 3517;
    var btu = total * 3.412;
    var latentShare = Math.round(100 * latent / (sensible + latent));

    var rec = pickSize(tons);
    var recText;
    if (tons > 2.3) {
      recText = "Above what one wall-mounted split does well — plan on <strong>two units, about " +
        splitSuggestion(tons) + "</strong>, or a single " + rec + "-ton cassette or floor-standing unit.";
    } else {
      recText = "Buy a <strong>" + rec + "-ton</strong> inverter split" +
        (rec - tons > 0.4 ? " (the next size up; the model's load is comfortably below it)." :
         " (the next commercial size up from the estimate).");
    }

    var ruleLow = areaFt2 / 150, ruleHigh = areaFt2 / 120;

    $("est-big").innerHTML = tons.toFixed(1) + " tons <small>· " + fmt(btu) + " BTU/h · " + fmt(total) + " W of heat to remove</small>";
    $("est-rec").innerHTML = recText;
    $("est-rule").innerHTML = "Dealer rule of thumb (1 ton per 120–150 sq ft) would say <strong>" +
      ruleLow.toFixed(1) + "–" + ruleHigh.toFixed(1) + " tons</strong>. " +
      (ruleLow > tons * 1.4 ? "That is much higher — the rule assumes a worst-case room; yours is better protected, so the estimate is the one to trust." :
       "The two broadly agree.");
    $("est-breakdown").innerHTML =
      "Roof " + fmt(qRoof) + " W · walls " + fmt(qWall) + " W · glass " + fmt(qGlassCond + qGlassSolar) +
      " W · air leakage " + fmt(qInfS + qInfL) + " W · people " + fmt(qPeopleS + qPeopleL) +
      " W · equipment " + fmt(qEquip) + " W · then ×" + margin + " pull-down margin. " +
      "About <strong>" + latentShare + "%</strong> of the load is moisture (latent), " +
      (latentShare >= 20 ? "so dehumidification matters here — a slightly smaller inverter running longer will leave the room drier than a big one that cycles." :
       "so the room is mostly a dry-heat problem.");
  }

  root.querySelectorAll("input, select").forEach(function (el) {
    el.addEventListener("input", compute);
    el.addEventListener("change", compute);
  });
  compute();
})();
