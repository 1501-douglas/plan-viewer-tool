// 1501 Douglas Design Studio: exterior (build 12/15l). Built by build_exterior_js.py from the 12/17 exterior concept page (15h);
// from 15i this file is the source and is changed by asserted patches (patch_1215i.py).
// Status: owner concept on assumed heights; not measured, not approved. The interior model is unchanged.
while(!window.__ext3)await new Promise(r=>setTimeout(r,50));
const THREE=window.__ext3.THREE;
// ---------- panel (DOM) ----------
{const css=document.createElement('style');css.textContent=`
#xSide{position:fixed;right:10px;top:58px;width:290px;max-height:calc(100% - 190px);overflow:auto;background:rgba(255,255,255,.97);border:1px solid #bbb;border-radius:10px;padding:10px 12px;font-size:14px;z-index:20;line-height:1.4}
#xSide h4{margin:8px 0 4px;font-size:13px;color:#555}#xSide h4:first-child{margin-top:0}
#xSide .xw{color:#9a5a00;font-size:12.5px;margin:0 0 6px}
#xConcepts{display:flex;flex-direction:column;gap:5px}
#xConcepts button,#xViews button,#xAsmbtn{border:1px solid #bbb;background:#fff;border-radius:16px;padding:6px 11px;font-size:13px;text-align:left;cursor:pointer;min-height:34px}
#xConcepts button[aria-pressed=true]{background:#1f4e79;color:#fff;border-color:#1f4e79}
#xViews{display:flex;flex-wrap:wrap;gap:5px}
#xCdesc{font-size:12.5px;color:#555;margin:6px 0 0}
.xtg{display:flex;gap:8px;align-items:flex-start;padding:3px 0;cursor:pointer;font-size:13.5px}.xtg input{margin-top:3px;width:16px;height:16px}
.xtg small{display:block;color:#777;font-size:12px}
body.extOn #bTop,body.extOn #bWalk,body.extOn #bWalk2,body.extOn #navPanel,body.extOn #navTab{display:none!important}
body.xWalk #xSide,body.xWalk #xSheet,body.xWalk #xTour,body.xWalk #mini,body.xWalk #wHudMap{display:none!important}
#xGo{display:flex;flex-wrap:wrap;gap:5px}#xGo button{border:1px solid #1f4e79;background:#1f4e79;color:#fff;border-radius:16px;padding:6px 12px;font-size:13px;cursor:pointer;min-height:34px}
#xTour{display:none;position:fixed;left:10px;bottom:70px;width:min(360px,calc(100% - 20px));background:#fff;border:1px solid #bbb;border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.4;z-index:22;box-shadow:0 2px 10px rgba(0,0,0,.15)}
#xTour p{margin:6px 0 8px}#xTour .xtn{font-size:12px;color:#777;margin-bottom:2px}#xTour .xtb{display:flex;gap:6px;flex-wrap:wrap}#xTour .xtb button{border:1px solid #bbb;background:#fff;border-radius:14px;padding:6px 12px;font-size:13px;min-height:34px}#xTour .xtb button#xTn{background:#1f4e79;color:#fff;border-color:#1f4e79}
@media (max-width:700px),(max-height:500px){#xTour{left:8px;right:8px;width:auto;bottom:8px;max-height:46%;overflow:auto}}
#xSheet{display:none;position:fixed;right:10px;bottom:12px;z-index:21;background:#1f4e79;color:#fff;border:0;border-radius:18px;padding:9px 14px;font-size:14px}
#xAsm{position:fixed;inset:0;background:rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;z-index:40;padding:14px}
#xAsm>div{background:#fff;border-radius:10px;max-width:680px;max-height:85%;overflow:auto;padding:14px 16px;font-size:13.5px}
#xAsm td{border-top:1px solid #ddd;padding:5px 8px 5px 0;vertical-align:top}#xAsm td:first-child{font-weight:600;width:34%}
@media (max-width:700px),(max-height:500px){body.extOn #xSheet{display:block}#xSide{left:8px;right:8px;width:auto;top:auto;bottom:8px;max-height:48%;display:none}#xSide.open{display:block!important}#xSide.open~#xSheet{bottom:calc(48% + 16px)}}
`;document.head.appendChild(css);
const T=(id,lab,sm,chk)=>`<label class="xtg"><input type="checkbox" id="xo_${id}"${chk?' checked':''}><span>${lab}${sm?`<small>${sm}</small>`:''}</span></label>`;
const d=document.createElement('div');d.innerHTML=`<div id="xSide" style="display:none" role="region" aria-label="Outside">
<h4>Outside: exterior concept</h4><p class="xw">Heights, grade, roof pitch and the ADU stair are assumed, not measured. Nothing here is approved.</p>
<div id="xConcepts" role="group" aria-label="Exterior concept"></div><p id="xCdesc"></p>
<h4>Show</h4>${T('light','Proposed lighting, numbers, mail','',1)}${T('elec','Exterior electrical','outlets, cameras, floodlights, Tesla charger',1)}${T('wells','ADU escape window and well','required for the ADU bedroom',1)}${T('dusk','Dusk view','approximate; fixtures not chosen',0)}${T('frames','Black window frames','preview only, not selected',0)}${T('num2','Second numbers at driveway','optional',0)}${T('fence','Fence',' ',1)}${T('plant','Trees and shrubs (generic)','',1)}${T('rent','Phase 1: landscape now, patio later','untick to see phase 2; Recommended view',1)}${T('guide','Phase 1 guide','patio outline (white), conduit (orange), drainage direction (light blue), umbrella sleeve (dark blue); suggestions',0)}${T('drain','Roof drainage (concept)','gutter slope (light blue), buried pipe and outlets (blue), separate drains needed (pink), possible rain garden (green); not measured',0)}${T('out','Phase 2: patios and connecting path (concept)','shows when phase 1 is unticked',1)}${T('gpat','Patio beside the garage (option)','instead of the corner, which stays open lawn; untick phase 1 to see the patio',0)}${T('car','Car in the driveway','Model Y size, backed in and charging; Recommended view',1)}${T('nbr','Neighbors (massing)','1510, from the aerial photo; approximate',1)}
<h4>Landscape lighting (proposed)</h4><p class="xw" style="color:#555">Recommended view. Glows are approximate; fixtures, spacing and output are not chosen.</p>${T('lf','Facade wash','soffit downlights, Douglas and Channing',1)}${T('lc','Corner zone','Douglas and Channing corner, own control',1)}${T('lw','Front walk and stoop','private part of the walk only',1)}${T('lp','Walls and planting','planter wall and shrub lights',1)}${T('la','Address','backlit numbers, lit panel on the mailbox post',1)}${T('lg','Gate lights','front walk gate and patio gate',1)}${T('ls','Side gate and ADU route','side gate light and the east walk path lights, own control',1)}${T('pl','Property line','at the fence (owner, 12/22)',1)}<div id="xGo2" style="margin-top:6px"><button id="xLandDusk" style="border:1px solid #1f4e79;background:#1f4e79;color:#fff;border-radius:16px;padding:6px 12px;font-size:13px;min-height:34px">Landscape at dusk</button></div>
<h4>Explore</h4><div id="xGo"><button id="xWalk">Walk outside</button><button id="xTourBtn">Outside tour</button></div><p style="font-size:12px;color:#777;margin:6px 0 0">Walk in through the front door, the side door or the ADU door; walk out the same way from inside.</p><h4>Views</h4><div id="xViews"></div>
<h4>Record</h4><button id="xAsmbtn">What is assumed</button><p style="font-size:12px;color:#777;margin:6px 0 0">Tap any part of the house for its source. Exterior finish record, 12/17/2026. Back inside: First floor or Lower level.</p>
</div><button id="xSheet">Outside options</button>
<div id="xAsm" role="dialog" aria-modal="true"><div><button id="xAsmx" style="float:right;border:1px solid #bbb;background:#fff;border-radius:14px;padding:4px 10px">Close</button><h3 style="margin:0 0 8px">What is assumed (exterior)</h3><table id="xAsmt"></table></div></div>`;
while(d.firstChild)document.body.appendChild(d.firstChild)}
{
// ---------- assumptions (feet; survey frame: x east toward lot 38, y north; grade = 0) ----------
const FF=3.5, EAVE=12.0, PITCH=4/12, OH=1.5, GEAVE=9.0, LOW=FF-103/12;
const RIDGE=EAVE+18.25*PITCH;
const ST={survey:['Survey (±1 ft)','#1240e0'],plan:['Plan geometry (±4 in)','#2563eb'],photo:['Existing, from photos','#0f766e'],assumed:['Assumed','#b45309'],concept:['Owner concept, not approved','#7c3aed'],open:['Open question','#be123c'],generic:['Generic placeholder','#64748b']};
const INFO={
 lsoff:['Facade downlight (soffit)','concept','Owner 12/20: layered lighting for a corner lot. Shielded downlights in the soffit wash the brick between windows on the Douglas and Channing faces; about 2700K as a target.','Spacing, beam, output and fixture are not chosen; test glare before fixing locations. Wire before the fascia and gutter work.','Electrician / exterior contractor.'],
 lcorner:['Corner zone downlight','concept','Owner 12/20: the Douglas and Channing corner on its own control so it can read a little brighter.','Keep it modest; not chosen.','Electrician.'],
 lwalk:['Front walk path light','concept','Owner 12/20: 3 low, shielded path lights, staggered, on the private part of the front walk.','Placed only inside the property line (survey, about 1 ft). Fixture, transformer and cable run not chosen.','Owner / electrician.'],
 lstep:['Stoop step light','concept','Owner 12/20: step lights in the side of the stoop, not in the treads.','Stoop and wall geometry are assumed; confirm on site.','Electrician / mason.'],
 lwall:['Planter wall light','concept','Owner 12/20: low lights under the planter wall cap, washing the face down to the grass.','Private property; fixture not chosen.','Owner / electrician.'],
 lup:['Shrub uplight','concept','Owner 12/20: selective low uplights in the front beds.','Private property only; nothing near street-tree roots without DDOT.','Owner.'],
 laddr:['Address lighting','concept','Owner 12/20: backlit numbers by the door and a lit address panel on the mailbox post, so the house reads from Douglas at night.','Coordinate with the final mailbox location (USPS).','Owner.'],
 lsgate:['Side gate light (ADU route)','concept','Owner 12/20 test: the side gate is the ADU tenant\'s nightly route from Channing, so it gets its own shielded light at the latch, on its own control.','On a short post just inside the property line beside the walk, about 4 ft from the gate (the gate itself stands in public space with the fence), aimed down at the latch side; confirm the boundary. Fixture, output and switching not chosen; the glow is approximate.','Electrician / owner.'],
 lgate:['Patio gate light','concept','Owner 12/20: a small shielded light on the gate post at the garage corner.','Private property; fixture not chosen.','Electrician.'],
 lgatef:['Front gate light','open','Owner 12/20: a small light at the front walk gate.','Shown to test the idea only.','Owner / electrician.'],
 pline:['Property line','survey','Drawn at the fence along Douglas and Channing: the owner holds written confirmation that the property runs to the fence (12/22). Lot 38 line from survey 258278.','Give the confirmation to the architect so the lot figures and permits match.','Owner / architect.'],
 pubpark:['Public parking (public space)','survey','The strip between the property line and the sidewalk (about 12 to 17 ft along Douglas, about 3 ft along Channing) is public space, though it looks like front yard. The existing fence stands in it (survey).','Any fixture there needs a DDOT public space permit (DCMR 24).','Owner / DDOT.'],
 egress:['ADU bedroom escape window','assumed','The ADU bedroom needs an emergency escape window (IRC R310); the project names the bedroom window on this (Channing) face. Shown at about 3.5 ft wide x 2.85 ft tall, sill about 44 in above the ADU floor (the R310 maximum), opening below grade.','Size, type and position are assumptions; the architect sizes the clear opening (at least 5 to 5.7 sq ft, 24 in high, 20 in wide) and the header.','Architect; grade-to-sill measurement.'],
 well:['ADU escape window well','assumed','R310.2.3: at least 9 sq ft, 36 in each way. Shown about 4.7 ft wide x 3.2 ft out, about 32 in deep (under 44 in, so no ladder is required).','It projects toward the 15 ft building restriction line along Channing; removing foundation shrubs and digging near the street tree also need checking. Drainage at the well bottom (gravel and a drain) is the architect\'s detail.','Architect / zoning or public-space reviewer / DDOT.'],
 outlet:['Weatherproof GFCI outlet','concept','Decided 10/13: weatherproof GFCI outlets with in-use covers (NEC 210.8, 406.9). Positions are suggestions: front stoop, the equipment end of the side yard (service outlet near the heat pumps), the patio, and the driveway.','Electrician sets final positions; code needs at least one at the front and one at the back.','Electrician.'],
 cam:['Wired security camera','concept','Decided 10/13: wired cameras priced per camera; count and locations set by the owner. Shown as a suggestion: front entry, driveway, side yard (Channing end), patio / ADU entry, and the street corner.','Aim away from the neighbor\'s windows on lot 38; tenant privacy at the ADU entry is the owner\'s call.','Owner.'],
 flood:['Motion floodlight','concept','Suggestion (12/17): shielded motion floodlights over the driveway, the side yard walk and the patio. 15j: the side yard and patio floods aim along the walk and the patio, away from lot 38.','Not in the 10/13 list; adds scope. Fully shielded, 3000K to match the door lights; control (motion, override switch) not decided.','Owner / electrician.'],
 tesla:['Tesla Wall Connector','concept','Owner 12/23: on the garage side wall, behind the corner gate, instead of the open garage front (10/13). About 3.4 ft back from the corner, centre about 45 in up, clear of the gate leaf.','With the 24 ft cable the route to a backed-in car measures about 21 ft here; nose in it does not reach. Confirm on site: gate position and the gap under it, wall behind, working space, amperage from the load calculation.','Electrician.'],
 cable:['Charging cable','concept','Down the wall, under the gate, behind the car and up to the port at the left rear.','Tesla lists 24 ft. The route is drawn, not measured.','Owner / electrician.'],
 car:['Car, Model Y size','generic','Owner 12/23: his black 2024 Model Y. Plain shape at the size in the 2024 manual: 187 in long, 75.6 in wide without mirrors, 64 in high.','Backed in, about 2 ft from the garage door.','None.'],
 disc:['Heat pump disconnects','assumed','Each outdoor unit needs a disconnect within sight and readily accessible (NEC 440.14), with clear working space in front (NEC 110.26). 15j: beside the units, outside the screen.','Shown with the suggested unit location only.','Electrician / engineer.'],
 patio:['Bluestone patio','photo','Listing photo: bluestone paving from the wall to the fence between the side stoop and the garage end, with a gate.','Extent assumed. Suggestion: reset and re-joint rather than replace.','Measure.'],
 opave:["Front patio", "concept", "Owner 12/22: minimal, clean, contemporary. An actual patio at the Douglas and Channing corner, about 14 x 11.5 ft, large light slabs with open gravel joints. Inside the property line and behind the 15 ft restriction line.", "Must be a permeable paving system: by a rough count the lot is already about at the 50% pervious minimum (11-D DCMR 308; permeable paving counts, 11-C 502). Boundary survey first.", "Owner / architect / surveyor."],
 opath:["Connecting path", "concept", "Owner 12/22: minimal, clean, contemporary. A walk inside the fence from the front patio along the Channing side to the side yard and the back patio, about 3 ft wide, in the same slabs. The side yard part re-lays the existing concrete walk.", "The Channing part lies in the 15 ft building restriction strip, where public space rules apply: ask DDOT whether paving there needs a permit. Keeps clear of the ADU escape window well. It passes the ADU bedroom window and the ADU door. Must be a permeable paving system: by a rough count the lot is already about at the 50% pervious minimum (11-D DCMR 308; permeable paving counts, 11-C 502).", "Owner / DDOT / architect."],
 opaveb:["Back patio paving", "concept", "Owner 12/22: minimal, clean, contemporary. The same slabs as the front, so the two read as one. Keeping and resetting the bluestone is the cheaper choice.", "Extent assumed, measure. Must be a permeable paving system: by a rough count the lot is already about at the 50% pervious minimum (11-D DCMR 308; permeable paving counts, 11-C 502).", "Owner."],
 ofence:["Back patio privacy fence", "concept", "Owner 12/22: minimal, clean, contemporary. Slat fence along the lot 38 side, about 6 ft.", "Height, permit and exact line to confirm.", "Owner / DOB / surveyor."],
 ogate:["Back patio gate", "concept", "Owner 12/22: minimal, clean, contemporary. Separates the back patio from the ADU walk.", "Must open from the patio side without a key.", "Owner / architect."],
 obench:["Back patio seating", "concept", "Owner 12/22: no more than 4 to 6 people, close to the neighbor. One bench for two or three and two chairs: 4 to 5 seats. No grill, umbrella or string lights.", "Furnishing. Sizes assumed.", "Owner."],
 ochair:["Front patio seating", "concept", "Owner 12/22: minimal, clean, contemporary. One low sofa, two chairs, one table: 4 to 5 seats.", "Furnishing; in view of the street, so heavy or fixed pieces.", "Owner."],
 opot:["Planter", "concept", "Owner 12/22: minimal, clean, contemporary. Matte black planter with grasses.", "Furnishing.", "Owner."],
 ohedge:["Low clipped hedge", "concept", "Owner 12/22: minimal, clean, contemporary. About 3.5 ft: screens people who are seated and keeps the front open. Inside the property line.", "Height near the corner to confirm with DOB and DDOT (sight lines). Boundary survey before planting.", "Owner / surveyor."],
 otree:["Small tree", "concept", "Owner 12/22: minimal, clean, contemporary. One small multi-stem tree for shade.", "Planting in the restriction strip to confirm with DDOT; mark buried utilities first.", "Owner."],
 obol:["Low path lights", "concept", "Owner 12/22: minimal, clean, contemporary. Three low shielded lights along the path.", "Fixtures not chosen. The restriction strip may need a permit.", "Electrician."],
 ofront:["Black metal front fence", "concept", "Owner 12/22: a simple black metal fence in place of the chain-link along Douglas and Channing. Flat top, slim pickets, 42 in.", "Fence permit to confirm with DOB. Existing chain-link stays along lot 38 up to the back patio.", "Owner / DOB."],
 opl:["Soft patio lights", "concept", "Owner 12/22: one shielded wall light over the back patio bench and two low lights at the front patio. Warm, aimed down, off by quiet hours.", "Fixtures, boxes and switching not chosen. Run conduit before paving.", "Electrician."],
 oadu:["Planting by the ADU bedroom window", "concept", "Owner 12/22: grasses about 3 ft tall on both sides of the escape window well, to soften the view in from the path.", "Nothing may stand in front of or over the well: that is the way out. It screens the view from an angle, not straight on, so the window still needs a shade or privacy film.", "Owner / architect."],
 rshade:["Matching white shades", "concept", "Owner 12/22: curb appeal done fully or not at all. Part of the finished street side, with or without the patio. The same white shades in every first-floor window that faces a street.", "Product not chosen; drawn half down.", "Owner."],
 rpot:["Two matching planters and a doormat", "concept", "Owner 12/22: curb appeal done fully or not at all. Part of the finished street side, with or without the patio. ", "Keep the landing and the door swing clear.", "Owner."],
 rmulch:["Fresh dark mulch", "concept", "Owner 12/22: curb appeal done fully or not at all. Part of the finished street side, with or without the patio. In the front planters.", "Generic.", "Owner."],
 zscreen:["Bed for the tall grass screen", "concept", "Owner 12/23: landscape first, patio when the house becomes his home. On two sides of the future patio, just outside its footprint, so nothing is removed when the patio is built.", "Kept about 17 ft back from the Channing fence for sight lines at the street corner; confirm.", "Owner."],
 zgrass:["Tall grass screen", "concept", "Owner 12/23: landscape first, patio when the house becomes his home. Suggestion: 'Northwind' switchgrass, about 5 ft tall and 2 to 3 ft wide, drawn at mature size.", "Needs full sun: check the street tree's shade first. Stands dry through winter; cut to the ground once in late winter, so there is no screen in early spring.", "Owner / landscaper."],
 zguide:["Phase 1 guide", "concept", "Owner 12/23: landscape first, patio when the house becomes his home. Set out before planting: patio footprint, finished height, drainage direction, bed edges, conduit route and umbrella sleeve.", "Suggested positions only. Heights and slope wait for measured grades; the patio must drain away from the house and not pond behind the bed edging.", "Electrician / landscaper."],
 zumb:["Umbrella", "concept", "Owner 12/23: landscape first, patio when the house becomes his home. Phase 2: about 8 ft across, open edge about 7.6 ft up, pole through the table into a sleeve in the paving.", "Product, wind rating and footing not chosen. Close it when nobody is there.", "Owner."],
 yborder:["Planting border inside the fence", "concept", "Owner 12/22: the property runs to the fence, so the yard is planned to the fence. Brainstorming, nothing decided. About 3 ft deep, steel edge, dark mulch, along Douglas and round the corner.", "Keep planting low at the street corner (sight lines); mark buried utilities first.", "Owner."],
 yplant:["Border planting", "concept", "Owner 12/22: the property runs to the fence, so the yard is planned to the fence. Brainstorming, nothing decided. The same grass and low evergreen as by the house.", "Species not chosen.", "Owner."],
 ypave:["Front patio", "concept", "Owner 12/22: the property runs to the fence, so the yard is planned to the fence. Brainstorming, nothing decided. Phase 2: about 18 x 13 ft, warm staggered slabs, joined to the front walk.", "One look with the walk, but its own base, grading and drainage design. Whether a permeable system suits each spot is open (soil test, slope). 11-D DCMR 308, 11-C 502.", "Owner / architect."],
 ypatio:["Front patio seating", "concept", "Owner 12/22: the property runs to the fence, so the yard is planned to the fence. Brainstorming, nothing decided. Phase 2: six seats, a table for four plus two lounge chairs. Metal frames, no loose cushions.", "Furnishing.", "Owner."],
 dpipe:["Buried downspout pipe", "concept", "Suggestion, 12/24, for the owner to consider. Solid 4 in pipe from a downspout to a lawn outlet at least 10 ft from the house walls, with cleanouts. Clear of the patio, the tree and the planting screen.", "NOT for digging. The ground is drawn flat and the real grades are not measured, so whether each line falls to its outlet is unknown. Mark utilities; keep clear of the street tree roots.", "Owner to measure grades; drainage contractor."],
 dout:["Pipe outlet in the lawn", "concept", "Suggestion, 12/24, for the owner to consider. Pop-up outlet, kept back from the sidewalk and the neighbor's lot.", "Position depends on the measured grades.", "Drainage contractor."],
 dslope:["Gutter slope", "concept", "Suggestion, 12/24, for the owner to consider. High point in the middle, falling to both ends, so the side yard needs no downspout.", "The high gutter drops into the garage gutter at the garage end.", "Gutter contractor."],
 dmark:["Needs its own drain", "open", "The ADU stairwell and the escape window well collect rain. Each needs its own drain.", "Not tied to the roof pipes. Where each one goes is open.", "Architect / plumber."],
 dgarden:["Possible rain garden", "concept", "Suggestion, 12/24, for the owner to consider. A planted low spot that takes one outlet.", "Size, soil test and overflow not worked out; DOEE RiverSmart may help pay.", "Owner / DOEE."],
 gpave:["Patio beside the garage (option)", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. About 14 x 12 ft, between the bay and the garage wall, same slabs as the front walk. Two walls shelter it; it faces Douglas only.", "Check first: whether water collects here (the ground seems to fall this way), the low summer sun from about 6 pm, and utilities. By a model test it gets about 7 hours of sun in April and August and under 2 in October. Kept about 1.3 ft off the bay wall for the lower window. Size and base not designed.", "Owner / architect / landscape contractor."],
 gpatio:["Table for four (option)", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. Four seats, metal frames, no loose cushions.", "Furnishing.", "Owner."],
 gumb:["Umbrella (option)", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. About 8 ft across, for summer sun. Close it in wind.", "Product, sleeve and wind rating.", "Owner."],
 gbed:["Evergreen screen (option)", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. A clipped evergreen hedge about 5 ft tall on the Douglas and driveway sides, with a way in about 3 ft wide. Planted with the patio, not in phase 1.", "Drawn at full size; new plants may take years to fill in. Plant type for summer sun and winter shade, height rules and the driveway sight line to confirm.", "Landscaper / DOB."],
 ggrass:["Evergreen screen (option)", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. A clipped evergreen hedge about 5 ft tall.", "Drawn at full size; new plants may take years to fill in. Plant type for summer sun and winter shade, height rules and the driveway sight line to confirm.", "Landscaper / DOB."],
 gstone:["Path to the garage-side patio (option)", "concept", "Option, 12/24, part of the garage-side patio; no spot chosen. Slabs about 31 x 22 in, set close, in the front walk color, with gravel up to the house bed. Plain stones by the driveway.", "Built only with that patio. Slope away from the house; bury the roof drain pipe that crosses here first; locate utilities.", "Owner / landscape contractor."],
 ggravel:["Gravel around the path (option)", "concept", "Option, 12/24, part of the garage-side patio; no spot chosen. Crushed angular gravel with a black steel edge, no extra plants.", "Needs weeding and leaf clearing. Whether gravel counts as pervious: architect.", "Owner / architect."],
 gguide:["Garage-side patio outline", "concept", "Option, 12/24, to compare with the corner patio; no spot chosen. Footprint to keep clear in phase 1, with drainage away from both walls.", "Suggested position only; measure the grades first.", "Landscaper."],
 xwalk:["Front walk", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. About 4 ft wide, large straight slabs, on the route of the existing stepping stones.", "The paving system, base and drainage are designed for this spot; a permeable system is open until the soil and slope are checked. Check the 50% pervious minimum (11-D DCMR 308; permeable paving counts, 11-C 502).", "Owner / DDOT / architect."],
 xbed:["Planting bed", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. Dark mulch with black steel edging.", "Mark buried utilities before digging.", "Owner."],
 xplant:["Repeated planting", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. Low evergreens by the house and one band of ornamental grass, in place of the round shrubs.", "Species not chosen. Kept low at the lower-level windows and off the escape window well.", "Owner."],
 xtree:["Small corner tree", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. One small multi-stem tree at the corner.", "Species and exact spot not chosen; mark buried utilities first.", "Owner."],
 xup:["Tree light", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. One low shielded light on the corner tree.", "Fixture not chosen.", "Electrician."],
 xgar:["Modern garage door", "concept", "Owner 12/22: brainstorming, nothing decided. Part of the no-patio version. Flush dark door with one column of frosted glass.", "Product not chosen; 9 x 7 ft assumed, measure. Skip if the garage will be converted soon.", "Owner."],
 rsign:["Apartment sign", "concept", "Owner 12/22: curb appeal done fully or not at all. Part of the finished street side, with or without the patio. Points people to the side walk and the apartment door.", "Wording is a placeholder: the unit designation is still open (architect / DOB).", "Owner."],
 bins:['Trash and recycling, set A (ADU)','concept','Owner 12/21: the home has two sets of a trash can and a recycling can. Suggested spot for the ADU set: the Channing corner of the side yard, clear of the meter and the units, out through the side yard gate to Channing. The other views show the single set from the listing photo.','Position is a suggestion; cart sizes are assumed (measure the real ones). DPW: store carts on the property between collections, not on the sidewalk.','Owner.'],
 binsB:['Trash and recycling, set B (main house)','concept','Owner 12/21: second set. Suggested spot: on the patio against the garage wall, a few steps from the kitchen side door and beside the garage-corner gate, out to the driveway and Douglas.','Position is a suggestion; cart sizes are assumed. Shown here only with Patios and connecting path off: with the back patio furnished, this set moves into the garage if it fits beside the car (not drawn). Check the real gate width against the trash cart.','Owner.'],
 walls:['Brick walls','survey','Footprint from survey 258278 (Duley, 9/19/2025) matched to plan geometry v1: 34.0 ft deep, about 51 ft long, 3.0 ft jog at the front stoop.','Wall height is assumed: first floor 3.5 ft above grade plus the 8 ft ceiling (A001), eave at about 12 ft (8 ft ceiling plus framing).','Measure grade to eave at each corner.'],
 base:['Dark base course','concept','Concepts 2 and 3 (exterior finish record, 12/17).','A proposed detail, not a measured or approved assembly. Shown 1.2 ft tall.','Decide only if a masonry coating is chosen.'],
 roof:['Main hip roof','assumed','Hip form from photos.','Pitch 4/12, overhang 1.5 ft and ridge about '+RIDGE.toFixed(1)+' ft above grade are assumed.','Measure pitch, eave and ridge heights.'],
 bayroof:['Bay roof (dining / family room bay)','assumed','Bay position from the plans.','Form and height assumed.','Photo of the north end.'],
 groof:['Garage roof','assumed','Separate lower hip roof, from photos.','Eave 9 ft and pitch 4/12 assumed.','Measure.'],
 garage:['Garage wing','survey','Survey wing about 16.5 x 19.3 ft; plans list 265 sq ft inside.','Wall height assumed. A future conversion is a separate idea (11/06 record).','Measure.'],
 gdoor:['Garage door','photo','White overhead door seen in photos.','Size 9 x 7 ft assumed. In the Recommended view it is painted charcoal to sit with the black trim (suggestion; no new door).','Measure.'],
 canopy:['Front door canopy','concept','Suggestion (12/17): a flat black metal canopy about 3 ft deep replaces the striped awning, so the door keeps rain cover.','Size and mounting assumed; a canopy over the stoop may need its own permit and zoning check (projection toward Douglas).','Owner choice; architect.'],
 hp:['Heat pump outdoor units (assumed location)','assumed','Suggestion (12/17, moved 15j after the stress test): both units on a pad in the side yard between the ADU lower window and the areaway, keeping the 3 ft in front of the meter and the ADU window clear.','Generic boxes, not products; location is not decided. The 11/06 sheets assume the north side behind the kitchen. Line sets, the units\' clearances and the meter-main working space need the engineer and Pepco.','Engineer.'],
 screen:['Equipment screen','concept','Suggestion (12/17): black horizontal-slat screen in front of the units, matching the concept 1 black. 15j: set about 2.4 ft in front of the fan faces.','Height about 4.4 ft; the clearance the units need in front of the fans is the manufacturer\'s (engineer confirms).','Engineer / owner.'],
 win1:['First-floor window','plan','Width and position from the plans.','Sill and head heights assumed (sill about 2.8 ft above the floor). White frames are the existing windows; black frames are a preview only, not a selection.','Measure outside heights.'],
 winL:['Lower-level window','plan','Width and position from the plans.','Sill and head above grade assumed. Grade is unmeasured (11/24 rule). The only window well drawn is the ADU bedroom escape window on the Channing face.','Grade-to-sill measurements.'],
 fdoor:['Front door','plan','Position from the plans (foyer).','Black door per concept 1. Size assumed 3 x 6.8 ft.','Measure.'],
 stoop:['Front stoop and steps','photo','About 6 risers, from the 2014 photo.','Landing and step sizes assumed. Any alteration needs its own feasibility and permit review.','Measure.'],
 rail:['Stoop railings','photo','Black metal railings in photos.','Kept black in every concept.','None.'],
 awning:['Striped awning','photo','Existing, from photos.','Concepts 1 to 3 remove it.','Owner choice after the permit.'],
 adustair:['ADU basement entrance','assumed','Survey shows a basement entrance and a concrete stoop on the east side; the 2020 photo shows a railed opening below the side stoop; the plans put the lower vestibule door here.','Layout assumed: 4 ft areaway, 9 risers down northward from grade to a landing under the side stoop, lower floor about 5.1 ft below grade (the studio\'s assumed 103 in floor to floor).','Measure the existing stair.'],
 sidestoop:['Side stoop (raised)','photo','2020 photo: raised concrete stoop with a railing over a railed opening (the ADU areaway); survey labels a concrete stoop here.','About 2.3 ft high with 4 risers down to the patio (listing photo shows 3 or 4). From 15i it sits at the plan door opening, over the areaway landing (headroom about 6.9 ft). Sizes assumed.','Measure.'],
 sidedoor:['First-floor side door','plan','Plans: exterior door at the top of the stair, beside the kitchen; seen in the 2020 photo. 15i: lined up with the plan opening (the 15h page drew it about 4 ft toward the garage, under the kitchen window).','Size and color assumed. Sill height is open: the photo puts it about 2.3 ft above the patio, but the model\'s assumed stair lands at first-floor level (3.5 ft), so walking in you step up about 14 in. The real landing is probably a few risers lower (register D6).','Measure the sill and the stair.'],
 lside:['Side door light','concept','Existing decision 10/07: an exterior light at each door, switched inside. 15j: on the Channing side of the door, where there is 3 ft of wall (the garage side is a 14 in pier against the kitchen window).','Fixture not chosen; shown as the same black sconce.','Electrician.'],
 meter:['Electric meter','photo','2020 photo: meter with conduit near the Channing end of this wall.','A meter-main or outdoor main disconnect is planned here (bid item 45); keep working clearance and the vents 3 ft from openings.','Electrician / Pepco.'],
 cond:['Old AC condensers','photo','Two units on the ground in the 2020 photo. Shown in the Existing view only.','The new heat pump outdoor units are not drawn: their locations are not decided (engineer).','Engineer / owner.'],
 winS:['Channing strip window','photo','2014 photo: two short ribbon windows under the eave and a narrow bath window; widths and positions from the plans.','Heights read from the photo. The strip sills (about 5 ft above the floor) cannot serve as bedroom escape windows (IRC R310).','Measure.'],
 winLS:['Small lower-level window (Channing face)','photo','2014 photo: two small barred windows at grade, partly behind shrubs.','The enlarged ADU bedroom escape window and its well are not drawn (unmeasured; the well faces the 15 ft building restriction line).','Architect; grade-to-sill measurement.'],
 adudoor:['ADU / vestibule exterior door','plan','Vestibule door position from the plans.','Size and color assumed.','Measure.'],
 found:['Foundation wall in the areaway','assumed','Below-grade wall face.','Material and finish assumed.','Site photo.'],
 chimney:['Chimney','plan','Position from the plan chimney chase.','Height above the roof assumed.','Photo or measure.'],
 lfront:['Front entry sconces (pair)','concept','Decided 10/13: a light at each door. The pair, black full-cutoff, about 66 in above the landing, 2700 to 3000K, is the 12/17 suggestion.','Suggestion only; fixture not chosen. The pier left of the door is only about 10 in (the bay jog to the casing), so a narrow fixture (backplate 4.5 in or less) is assumed, centred in each pier. Switching stays as decided 10/07 (switch inside the door).','Electrician confirms boxes.'],
 lgar:['Garage sconces','concept','Decided 10/13: a light on each side of the garage door. Motion on the driveway side is the 12/17 suggestion.','Fixture not chosen. Clears the Tesla Wall Connector.','Electrician / owner.'],
 ladu:['ADU entry light (bottom landing)','concept','Exterior finish record, 12/17. Dusk-to-dawn control is the existing 10/07 decision. 15j: beside the ADU door at the plan opening.','Whether lights are needed at both landings (IRC R303.7) is an open question for the architect.','Architect / electrician.'],
 ltop:['ADU stair light (top landing)','open','Open question: IRC R303.7 lighting at both landings.','Shown as a proposal.','Architect / electrician.'],
 lpath:['East walk path lights','concept','Exterior finish record, 12/17: 2 to 3 low path lights. 15j: about 14 in tall at the fence side of the walk, so they stay out of the walk and the bins\' way.','Suggestion only; new scope; control (dusk or motion) not decided.','Electrician / owner.'],
 num:['House numbers','concept','Exterior finish record, 12/17: 5 to 6 in sans-serif on a light backing plate for contrast against the red brick.','Code minimum 4 in (IRC R319.1). Position assumed.','Owner choice.'],
 num2:['Second set of numbers (driveway)','concept','Optional, exterior finish record 12/17.','Position assumed.','Owner choice.'],
 mail:['Mailbox','concept','Locking black box (record, 12/17). 15j: on a post beside the front walk; the wall spot by the door was past the end of the landing, about 6.5 ft above grade.','USPS confirms the arrangement; position assumed.','Owner / USPS.'],
 adumail:['ADU mailbox','open','Separate ADU mail delivery is subject to USPS confirmation.','Shown only as a possibility.','Owner / USPS.'],
 aduplate:['ADU unit designation','open','The formal designation is an open question (architect / DOB).','Shown as a blank plate.','Architect / DOB.'],
 drive:['Driveway','survey','Concrete driveway at the north tip, off Douglas (survey).','Shape simplified.','None for this model.'],
 street:['Streets and sidewalks','survey','Douglas St (curved) and Channing St from the survey; sidewalks just outside the fence (15k).','Simplified and approximate; not for design.','None for this model.'],
 nb1510:['Neighbor at 1510 (massing)','assumed','Owner 12/21: a plain block from the Google aerial photo, to show how close the neighbor is across the side yard, how it shades it, and where light could spill.','Footprint about 26 x 32 ft, about 4 ft past the lot 38 line (aerial, a perspective view: about +/-3 ft). Two stories per the 12/17 photo note; eave about 20 ft and the hip roof assumed. Its windows are not drawn.','Measure the side setback; note the windows facing the side yard.'],
 fwalk:['Front walk','photo','Owner aerial photo (12/21): a line of stepping stones runs from the Douglas sidewalk to the house, not a poured walk.','Drawn on the same route as before, about 12 stones; count, size and spacing approximate. Path lights stay beside it, inside the property line.','Measure on site.'],
 fgate:['Front walk gate','assumed','Owner 12/20: there is a gate where the front walk meets the Douglas fence; it stands open.','Drawn open, swung in toward the house; width about 4 ft, hinge side and swing assumed. The fence and gate stand in public space (survey), so replacing them, or adding a light, needs DDOT review.','Measure; confirm the swing and whether it stays open.'],
 sgate:['Side yard gate (Channing fence)','assumed','Owner 12/20: the side yard gate is in the Channing fence where the side walk meets the sidewalk; the side yard starts at the street. The ADU entry and the side door are reached through it. The property has three gates only: this one, the garage-corner gate and the front walk gate.','In the fence line on the survey (public space, like the rest of the fence); leaf drawn over the side walk, about 3 ft; swing and latch side assumed. Potential Code: if the ADU exit route passes through it, the gate should open from the inside without a key; verify against the permit code basis.','Measure the line and the leaf; confirm the latch.'],
 pgate:['Backyard gate','photo','Existing gate between the garage corner and the patio fence, into the backyard (owner 12/20; the listing photo shows a gate).','Width about 3 ft, swing and latch side assumed. Drawn closed; the outside walk passes through it. Recommended view: black like the fence (suggestion).','Measure; confirm the swing.'],
 fence:['Fence','survey','Existing chain-link along both sidewalks (photos); position from the survey (15k). The property runs to it (owner, 12/22).','Shown in black in the Recommended view (suggestion).','Owner / DOB.'],
 plant:['Tree or shrub','generic','Generic placeholder for context.','Not the real trees. Large trees near any digging need a tree check.','None.'],
 planter:['Front planter wall','photo','Low walls and beds across the front, in photos.','Size and line assumed. Kept as existing red brick in every concept (no decision on record).','Measure.'],
 ground:['Ground','assumed','Drawn flat at grade 0.','Photos suggest grade falls toward the garage at the north end; not modelled.','Grade survey or spot elevations.'],
 gutter:['Fascia, gutters and downspouts','concept','Black in concepts 1 to 3; white existing. Recommended view (12/24 suggestion): four downspouts, none in the side yard by the ADU stairs or at the garage corner by the charger. 6 in seamless aluminum with 3 x 4 in downspouts suggested.','The 2020 photo shows downspouts in the side yard; exact existing positions, and where they drain, are not recorded.','Gutter contractor; owner to trace the existing downspouts.']
};
const ASM=[['Patios and connecting path','a concept; back patio about 8 x 25 ft from photos, ground drawn flat, sizes, paving and planting assumed'],['Neighbor 1510','plain massing from the aerial photo; position about +/-3 ft, height assumed, no windows'],['First floor','3.5 ft above grade (about 6 stoop risers)'],['Eave','about 12 ft above grade (first floor + 8 ft ceiling and framing, A001)'],['Roof','hip, 4/12 pitch, 1.5 ft overhang; ridge about '+RIDGE.toFixed(1)+' ft'],['Lower level floor','about 5.1 ft below grade (the studio\'s assumed 103 in floor to floor)'],['Grade','flat at 0 everywhere; real grade is unmeasured and appears to fall toward the north end'],['Window heights','first floor sill about 2.8 ft above the floor; lower-level windows sill 0.4 ft and head 1.9 ft above grade; no wells drawn'],['Garage','about 16.5 x 19.3 ft from the survey, eave 9 ft, door 9 x 7 ft'],['ADU entry and side stoop','4 ft areaway with 9 risers down to a landing under a raised side stoop (about 2.3 ft high, 4 risers down to the patio); from survey labels, plans and photos'],['Escape windows','about 3.5 x 2.85 ft, sill about 44 in above the floor; wells about 4.7 x 3.2 ft and 32 in deep; ADU bedroom only (its plan-east window, on the Channing face)'],['Exterior electrical','outlets, Tesla connector and door lights are decided items at assumed positions; cameras and floodlights are suggested positions'],['Patio','bluestone from the side stoop to the garage end, wall to fence, with a gate at the north end'],['Old condensers','shown in the Existing view only; new outdoor unit locations not decided, not drawn'],['Stoop','landing about 4.5 x 5 ft, 6 risers'],['Chimney','plan chase position; top about 2 ft above the ridge'],['Site','streets, sidewalks, driveway and fence simplified from the survey; trees and shrubs generic'],['Lighting at dusk','approximate glow only; no fixture is chosen'],['Materials','generic brick, limewash and paint textures; no product is depicted'],['Landscape lighting (proposed)','glows are painted approximations, not lights or photometrics; fixture positions are assumed; nothing is placed in public space except the flagged front gate light'],['Property line','survey 258278, about 1 ft; the fence and sidewalks follow the survey from 15k'],['Walking outside','ground drawn flat at grade; stoops, steps and the areaway at the heights above; walls, fence, bins and equipment stop you; the front, side and ADU doors lead into the interior model (walls about ±4 in)']];

const CONC={
 pro:{n:'Recommended',d:'The rental package (owner direction 12/17, not final): red brick kept; the three new exterior doors in factory black; black fascia, gutters and downspouts; garage door in charcoal; black full-cutoff door and garage lights; numbers and a locking mailbox; side-yard equipment screen with the bins; front bed cleanup and path lights; optional flat black canopy last. Windows stay white. Fence shown in black vinyl-coated chain-link as a further suggestion. Fair assumptions throughout; nothing approved.',brick:'red',trim:'#17181a',awning:false,base:false,props:true,pro:true},
 existing:{n:'Existing',d:'Red brick, white fascia and gutters, striped awning. From the 2014 to 2025 photos.',brick:'red',trim:'#f4f4f0',awning:true,base:false,props:false},
 c1:{n:'1 · Preserve and modernize',d:'Preferred concept. Red brick kept; black fascia, gutters, downspouts, railings and front door; awning removed.',brick:'red',trim:'#17181a',awning:false,base:false,props:true},
 c2:{n:'2 · Warm mineral wash',d:'Future alternative. Warm-white breathable limewash, black trim, dark base course.',brick:'lime',trim:'#17181a',awning:false,base:true,props:true},
 c3:{n:'3 · White masonry',d:'High-commitment alternative. White mineral or silicate masonry coating, black trim, dark base course. Effectively permanent.',brick:'paint',trim:'#17181a',awning:false,base:true,props:true}
};

// ---------- studio hook: one group in the studio scene, survey feet mapped to first-floor plan inches ----------
// plan x = 615 - 12 * survey y, plan y = 12 * (34 - survey x); first floor (y 0 in the studio) is FF above grade
const H=window.__ext3, phone=Math.min(innerWidth,innerHeight)<600;
const S=new THREE.Group();S.name='Exterior concept';S.visible=false;
S.scale.setScalar(12*H.S);S.rotation.y=Math.PI/2;S.position.set(615*H.S,-FF*12*H.S,408*H.S);H.scene.add(S);
const cam=H.camera,ctl=H.controls;
const P=(x,y,h)=>new THREE.Vector3(x,h,-y);

// ---------- textures ----------
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function rnd(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function brickTex(mode){
 return cv(512,512,(g,w,h)=>{
  const r=rnd(7),ch=w/18,bw=w/6;
  g.fillStyle=mode==='paint'?'#e9e5dc':mode==='lime'?'#d9cfc3':'#b9b0a2';g.fillRect(0,0,w,h);
  for(let i=0;i<18;i++){const off=(i%2)*bw/2;for(let j=-1;j<7;j++){
   const x=j*bw+off,y=i*ch,v=r();
   let c;
   if(mode==='red'){const rr=150+v*45|0,gg=62+v*28|0,bb=44+v*18|0;c=`rgb(${rr},${gg},${bb})`}
   else if(mode==='lime'){const k=r();c=k<.35?`rgb(${200+v*25|0},${150+v*30|0},${130+v*25|0})`:`rgb(${236+v*12|0},${229+v*12|0},${216+v*10|0})`}
   else{c=`rgb(${242+v*6|0},${239+v*6|0},${231+v*6|0})`}
   g.fillStyle=c;g.fillRect(x+2,y+2,bw-4,ch-4)}}
  if(mode==='lime'){for(let k=0;k<160;k++){g.fillStyle=`rgba(244,238,226,${.15+r()*.3})`;g.beginPath();g.arc(r()*w,r()*h,8+r()*40,0,7);g.fill()}}
 });
}
const TEX={red:brickTex('red'),lime:brickTex('lime'),paint:brickTex('paint')};
for(const k in TEX)TEX[k].repeat.set(1/4,1/4);
TEX.dummy=null;const shingle=cv(256,256,(g,w,h)=>{const r=rnd(3);g.fillStyle='#3d4043';g.fillRect(0,0,w,h);for(let i=0;i<16;i++)for(let j=0;j<8;j++){const v=50+r()*25|0;g.fillStyle=`rgb(${v},${v+2},${v+5})`;g.fillRect(j*32+(i%2)*16+1,i*16+1,30,13)}});
shingle.repeat.set(1/4,1/4);
const grass=cv(256,256,(g,w,h)=>{const r=rnd(5);g.fillStyle='#5b8a3a';g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){const v=r();g.fillStyle=v<.5?'rgba(70,110,40,.5)':'rgba(120,160,70,.45)';g.fillRect(r()*w,r()*h,2,2)}});
grass.repeat.set(1/12,1/12);
const conc=cv(128,128,(g,w,h)=>{const r=rnd(9);g.fillStyle='#c9c6bf';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(90,90,90,${r()*.12})`;g.fillRect(r()*w,r()*h,2,2)}});
conc.repeat.set(1/6,1/6);
const stripe=cv(128,32,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#f1f1ea':'#2f6b45';g.fillRect(i*16,0,16,h)}});
stripe.repeat.set(3,1);
function labelTex(txt,fg,bg,font){return cv(256,96,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font||'600 64px Inter, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+3)})}

// ---------- materials ----------
const M={
 brick:new THREE.MeshStandardMaterial({map:TEX.red,roughness:.9}),
 roof:new THREE.MeshStandardMaterial({map:shingle,roughness:.95,side:THREE.DoubleSide}),
 trim:new THREE.MeshStandardMaterial({color:'#f4f4f0',roughness:.6}),
 soffit:new THREE.MeshStandardMaterial({color:'#efefea',roughness:.8,side:THREE.DoubleSide}),
 frame:new THREE.MeshStandardMaterial({color:'#f6f6f2',roughness:.5}),
 glass:new THREE.MeshStandardMaterial({color:'#273440',roughness:.12,metalness:.4}),
 black:new THREE.MeshStandardMaterial({color:'#17181a',roughness:.55,metalness:.2}),
 base:new THREE.MeshStandardMaterial({color:'#2b2c2e',roughness:.85}),
 conc:new THREE.MeshStandardMaterial({map:conc,roughness:.95}),
 found:new THREE.MeshStandardMaterial({color:'#9a978f',roughness:.95}),
 grass:new THREE.MeshStandardMaterial({map:grass,roughness:1}),
 asphalt:new THREE.MeshStandardMaterial({color:'#3b3d40',roughness:1}),
 gdoor:new THREE.MeshStandardMaterial({color:'#f2f2ee',roughness:.6}),
 awning:new THREE.MeshStandardMaterial({map:stripe,roughness:.8,side:THREE.DoubleSide}),
 leaf:new THREE.MeshStandardMaterial({color:'#4a7a34',roughness:.9}),
 leaf2:new THREE.MeshStandardMaterial({color:'#3f6e2c',roughness:.9}),
 trunk:new THREE.MeshStandardMaterial({color:'#5a4634',roughness:1}),
 fence:new THREE.MeshStandardMaterial({color:'#9aa0a6',roughness:.6,metalness:.5,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}),
 post:new THREE.MeshStandardMaterial({color:'#9aa0a6',roughness:.5,metalness:.6}),
 lens:new THREE.MeshStandardMaterial({color:'#fff3d6',emissive:'#000000',roughness:.3}),
 plate:new THREE.MeshStandardMaterial({map:labelTex('1501','#141414','#efe9dc'),roughness:.7}),
 plate2:new THREE.MeshStandardMaterial({map:labelTex('1501','#141414','#efe9dc'),roughness:.7}),
 aduplate:new THREE.MeshStandardMaterial({map:labelTex('UNIT —','#141414','#efe9dc','600 46px Inter, Arial, sans-serif'),roughness:.7}),
 brickX:new THREE.MeshStandardMaterial({map:TEX.red,roughness:.9}),
 hp:new THREE.MeshStandardMaterial({color:'#d9d8d2',roughness:.6}),
 wellm:new THREE.MeshStandardMaterial({color:'#8d9196',roughness:.45,metalness:.6}),
 gravel:new THREE.MeshStandardMaterial({color:'#8a857e',roughness:1}),
 cover:new THREE.MeshStandardMaterial({color:'#c9ccc9',roughness:.5}),
 tesla:new THREE.MeshStandardMaterial({color:'#f3f3f1',roughness:.2,metalness:.1}),
 bin1:new THREE.MeshStandardMaterial({color:'#2f3539',roughness:.7}),
 bin2:new THREE.MeshStandardMaterial({color:'#2f5e8c',roughness:.7}),
 stone:new THREE.MeshStandardMaterial({map:cv(256,256,(g,w,h)=>{const r=rnd(11);g.fillStyle='#55585a';g.fillRect(0,0,w,h);const C=['#8d9aa3','#9a9486','#a39686','#7f8c96','#978a91','#a8a395'];let y=0;while(y<h){const rh=26+r()*40|0;let x=0;while(x<w){const rw=30+r()*60|0;g.fillStyle=C[r()*C.length|0];g.fillRect(x+2,y+2,rw-3,rh-3);x+=rw}y+=rh}}),roughness:.85}),
 soil:new THREE.MeshStandardMaterial({color:'#4b3a2b',roughness:1})
};
const groups={nbr:[],awning:[],props:[],base:[],num2:[],fence:[],plant:[],spots:[],lenses:[],exist:[],pro:[],elec:[],disc:[],fspots:[],adu:[],aduOld:[],binsOld:[]};
const grab=(f,arr)=>{const n0=S.children.length;f();S.children.slice(n0).forEach(m=>arr.push(m))};

function tag(o,k){o.traverse(m=>{if(m.isMesh){m.userData.k=k;m.castShadow=true;m.receiveShadow=true}});return o}
function box(x0,x1,y0,y1,h0,h1,mat,k){const g=new THREE.BoxGeometry(x1-x0,h1-h0,y1-y0);const m=new THREE.Mesh(g,mat);m.position.set((x0+x1)/2,(h0+h1)/2,-(y0+y1)/2);S.add(m);return tag(m,k)}

// ---------- house walls ----------
const MAIN=[[0.5,0],[34,0],[34,46.1],[17.5,46.1],[17.5,51.25],[6.75,51.25],[3.4,47.3],[3.4,16.3],[0.5,16.3]];
const GAR=[[17.5,46.1],[34,46.1],[34,65.4],[17.5,65.4]];
function extrude(poly,h0,h1,mat,k){const s=new THREE.Shape();poly.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new THREE.ExtrudeGeometry(s,{depth:h1-h0,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mat);m.position.y=h0;S.add(m);return tag(m,k)}
extrude(MAIN,LOW-0.5,EAVE-0.55,M.brick,'walls');
extrude(GAR,0,GEAVE-0.55,M.brick,'garage');
// base course (concepts 2, 3): exterior edges only
const EDGES=[[[0.5,0],[34,0]],[[34,0],[34,26]],[[34,45.2],[34,65.4]],[[34,65.4],[17.5,65.4]],[[17.5,65.4],[17.5,51.25]],[[17.5,51.25],[6.75,51.25]],[[6.75,51.25],[3.4,47.3]],[[3.4,47.3],[3.4,16.3]],[[3.4,16.3],[0.5,16.3]],[[0.5,16.3],[0.5,0]]];
for(const [a,b] of EDGES){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=dy/L,ny=-dx/L;
 const g=new THREE.BoxGeometry(L+0.12,1.2,0.12);const m=new THREE.Mesh(g,M.base);
 m.position.set((a[0]+b[0])/2+nx*0.07,0.6,-((a[1]+b[1])/2+ny*0.07));m.rotation.y=Math.atan2(dy,dx);S.add(m);tag(m,'base');groups.base.push(m)}

// ---------- roofs ----------
function hip(x0,x1,y0,y1,h,k){
 const w=x1-x0,L=y1-y0,V=[];let r1,r2;
 if(L>=w){const ri=w/2*PITCH,xm=(x0+x1)/2;r1=[xm,y0+w/2,h+ri];r2=[xm,y1-w/2,h+ri]}
 else{const ri=L/2*PITCH,ym=(y0+y1)/2;r1=[x0+L/2,ym,h+ri];r2=[x1-L/2,ym,h+ri]}
 const c=[[x0,y0,h],[x1,y0,h],[x1,y1,h],[x0,y1,h]];
 const tri=(a,b,d)=>{for(const p of [a,b,d])V.push(p[0],p[2],-p[1])};
 if(L>=w){tri(c[0],c[1],r1);tri(c[1],c[2],r2);tri(c[1],r2,r1);tri(c[2],c[3],r2);tri(c[3],c[0],r1);tri(c[3],r1,r2)}
 else{tri(c[0],c[1],r2);tri(c[0],r2,r1);tri(c[1],c[2],r2);tri(c[2],c[3],r1);tri(c[2],r1,r2);tri(c[3],c[0],r1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));
 const uv=[];for(let i=0;i<V.length;i+=3)uv.push(V[i],V[i+2]+V[i+1]*1.05);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const m=new THREE.Mesh(g,M.roof);S.add(m);tag(m,k);
 // soffit, fascia, gutters
 const s=box(x0,x1,y0,y1,h-0.56,h-0.5,M.soffit,k);s.castShadow=false;
 const f=0.12,fh=0.6;
 [[x0,x1,y0-f,y0],[x0,x1,y1,y1+f],[x0-f,x0,y0,y1],[x1,x1+f,y0,y1]].forEach(e=>box(e[0],e[1],e[2],e[3],h-fh,h+0.05,M.trim,'gutter'));
 const gu=0.38;[[x0-gu,x1+gu,y0-gu-f,y0-f],[x0-gu,x1+gu,y1+f,y1+f+gu],[x0-gu-f,x0-f,y0,y1],[x1+f,x1+f+gu,y0,y1]].forEach(e=>box(e[0],e[1],e[2],e[3],h-0.42,h-0.05,M.trim,'gutter'));
 return r1;
}
hip(0.5-OH,34+OH,-OH,46.1+OH,EAVE,'roof');
hip(3.4-OH,17.5+0.2,46.1-0.5,51.25+OH,EAVE-0.15,'bayroof');
hip(17.5-OH,34+OH,46.1,65.4+OH,GEAVE,'groof');
// downspouts; 24a keeps the ones it drops from the Recommended view
const DSOLD=[];
[[0.5,0,-1,-1],[34,0,1,-1],[34,65.4,1,1],[17.5,65.4,-1,1],[3.4,47.3,-1,1],[34,21.2,1,0]].forEach(([x,y,sx,sy])=>{const h=(y>60?GEAVE:EAVE)-0.4,ds=box(x+sx*0.15-0.13,x+sx*0.15+0.13,y+sy*0.15-0.13,y+sy*0.15+0.13,y===21.2?0.2:0,h,M.trim,'gutter');if(y===21.2||(x===34&&y>60))DSOLD.push(ds)});
// chimney
box(21.5,24.3,12.8,15.9,EAVE,RIDGE+2.2,M.brick,'chimney');box(21.35,24.45,12.65,16.05,RIDGE+2.2,RIDGE+2.45,M.found,'chimney');

// ---------- openings ----------
const FACE={E:{ax:'x',at:34,o:1},S:{ax:'y',at:0,o:-1},W0:{ax:'x',at:0.5,o:-1},W3:{ax:'x',at:3.4,o:-1},NB:{ax:'y',at:51.25,o:1},GW:{ax:'x',at:17.5,o:-1},GN:{ax:'y',at:65.4,o:1}};
function onFace(f,a0,a1,h0,h1,d,mat,k,out){const F=FACE[f],o=(out||0.06)*F.o;
 if(F.ax==='x')return box(F.at+o-d/2,F.at+o+d/2,a0,a1,h0,h1,mat,k);return box(a0,a1,F.at+o-d/2,F.at+o+d/2,h0,h1,mat,k)}
function win(f,a0,a1,s,hd,k,bars){
 const t=0.22,q=bars?0.16:0;onFace(f,a0,a1,s,hd,0.06,M.glass,k,0.04+q);
 onFace(f,a0,a1,s,s+t,0.3,M.frame,k,0.1+q);onFace(f,a0,a1,hd-t,hd,0.3,M.frame,k,0.1+q);
 onFace(f,a0,a0+t,s,hd,0.3,M.frame,k,0.1+q);onFace(f,a1-t,a1,s,hd,0.3,M.frame,k,0.1+q);
 if(a1-a0>3.4){const m=(a0+a1)/2;onFace(f,m-0.08,m+0.08,s,hd,0.22,M.frame,k,0.1+q)}
 if(f!=='GW'&&f!=='GN'&&hd>FF)onFace(f,a0-0.15,a1+0.15,s-0.35,s,0.5,M.found,k,0.22); // sill
 if(bars){for(let a=a0+0.35;a<a1-0.2;a+=0.5)groups.awning.push(onFace(f,a-0.03,a+0.03,s,hd,0.05,M.black,'winL',0.38))}
}
const s1=FF+2.8,h1=FF+6.8,s1b=FF+4,sL=0.4,hL=1.9;
// first floor
win('E',36.1,43,s1,h1,'win1');win('E',22.9,28.8,s1,h1,'win1');win('E',14.2,17.1,s1b,h1,'win1');win('E',7.04,10.9,s1,h1,'win1');
win('S',24.6,30.3,FF+5.3,FF+6.9,'winS');win('S',18.9,20.1,FF+3.9,FF+6.9,'winS');win('S',3.67,9.6,FF+5.3,FF+6.9,'winS');
win('W3',39.6,45.6,s1,h1,'win1');win('W3',25.5,34.4,s1,h1,'win1');win('W0',5,11,s1,h1,'win1');win('NB',8.45,14.4,s1,h1,'win1');
// lower level (ADU, family room)
win('E',22.5,28.5,sL,hL,'winL',1);win('E',6.4,10.4,sL,hL,'winL',1);win('S',24.6,26.6,0.1,1.5,'winLS',1);grab(()=>win('S',9.4,11.3,0.1,1.5,'winLS',1),groups.aduOld);
win('W0',4.5,10.1,sL,hL,'winL',1);win('NB',8.2,14.5,sL,hL,'winL',1);win('W3',24.9,34.1,sL,hL,'winL',1);
// garage side window (photo)
win('GW',55,60.5,4.6,6.4,'garage');
// garage door
onFace('GN',21,30,0,7,0.18,M.gdoor,'gdoor',0.05);for(let i=1;i<4;i++)onFace('GN',21.1,29.9,i*1.75-0.04,i*1.75+0.04,0.2,M.found,'gdoor',0.08);
onFace('GN',20.8,30.2,7,7.25,0.3,M.trim,'gutter',0.1);
// front door, stoop, railings, awning
onFace('W3',17.3,20.2,FF,FF+6.8,0.2,M.black,'fdoor',0.05);onFace('W3',17.1,20.4,FF+6.8,FF+7.05,0.3,M.frame,'fdoor',0.1);
const LAND=FF-0.25;box(-1.1,3.4,16.3,21.3,0,LAND,M.conc,'stoop');
for(let i=0;i<5;i++){const top=LAND-(i+1)*LAND/6;box(-1.1-(i+1)*0.92,-1.1-i*0.92,17.3,21.3,0,top,M.conc,'stoop')}
for(const y of [17.35,21.25]){const g=new THREE.Group();
 const ln=(a,b,th)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);const m=new THREE.Mesh(new THREE.BoxGeometry(th,th,L),M.black);m.position.copy(A).add(B).multiplyScalar(.5);m.lookAt(B);g.add(m)};
 const x0=-5.7,x1=-1.1;ln([x0,0.55+3,-y],[x1,LAND+3,-y],0.12);ln([x1,LAND+3,-y],[3.3,LAND+3,-y],0.12);
 for(let i=0;i<=5;i++){const x=x0+i*(x1-x0)/5,b=LAND-((x1-x)/0.92)*LAND/6;ln([x,Math.max(b,0.2),-y],[x,b+3+(x-x0)*0.0,-y],0.07)}
 ln([1,LAND,-y],[1,LAND+3,-y],0.07);S.add(g);tag(g,'rail')}
{const g=new THREE.BufferGeometry();const x0=3.4,x1=0.6,y0=16.6,y1=21.9,hi=FF+7.6,lo=FF+6.9;
 const V=[x0,hi,-y0,x1,lo,-y0,x1,lo,-y1,x0,hi,-y0,x1,lo,-y1,x0,hi,-y1, x1,lo,-y0,x1,lo-0.6,-y0,x1,lo-0.6,-y1,x1,lo,-y0,x1,lo-0.6,-y1,x1,lo,-y1];
 g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,1,0,1,1,0,1,0,0,1,0,0,1,1,0,1,1],2));g.computeVertexNormals();
 const m=new THREE.Mesh(g,M.awning);S.add(m);tag(m,'awning');groups.awning.push(m)}
// planter walls (front)
box(-2.2,-1.6,21.8,46.5,0,1.3,M.brickX,'planter');box(-2.2,3.4,46.5,47.1,0,1.3,M.brickX,'planter');box(-1.6,3.4,21.8,46.5,0,1.05,M.soil,'planter');
box(-2.2,-1.6,1,15.6,0,1.3,M.brickX,'planter');box(-2.2,0.5,0.4,1,0,1.3,M.brickX,'planter');box(-1.6,0.5,1,15.6,0,1.05,M.soil,'planter');

// ---------- ADU areaway (east side) ----------
// areaway: stair down northward from grade at y 26 to a landing under the side stoop (layout assumed)
box(34,38,32.8,35.8,LOW-0.5,LOW,M.conc,'adustair');
const n=9,rise=-LOW/n,tr=6.8/n;for(let i=0;i<n;i++)box(34.05,38,26+i*tr,26+(i+1)*tr,LOW-0.5,-(i+1)*rise,M.conc,'adustair');
box(38,38.5,26,35.8,LOW-0.5,0.35,M.conc,'adustair');
box(33.94,34.02,26,35.8,LOW,0,M.found,'found');
onFace('E',32.25,34.85,LOW,LOW+6.8,0.2,M.black,'adudoor',0.06);   // 15j: plan opening (lower x 201.5-233)
// side stoop (C/S) and first-floor side door, from the 2020 photo and the plans (stair-landing door)
const SL=2.3;box(34,38,32.1,36.0,SL-0.5,SL,M.conc,'sidestoop');   // 15i: over the areaway landing, at the plan door opening
for(let i=0;i<4;i++)box(34.3,37.6,36.0+i,37.0+i,0,SL-(i+1)*SL/4,M.conc,'sidestoop');
onFace('E',32.3,34.75,SL,SL+6.8,0.2,M.black,'sidedoor',0.05);onFace('E',32.1,34.95,SL+6.8,SL+7.05,0.3,M.frame,'sidedoor',0.1);
{const g=new THREE.Group();const ln=(a,b)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);const m=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,A.distanceTo(B)),M.black);m.position.copy(A).add(B).multiplyScalar(.5);m.lookAt(B);g.add(m)};
 ln([38.25,3.4,-26],[38.25,3.4,-35.8]);for(let y=26;y<=35.9;y+=2.45)ln([38.25,0.35,-y],[38.25,3.4,-y]);
 ln([37.85,SL+3,-32.1],[37.85,SL+3,-36.0]);ln([34.1,SL+3,-32.1],[37.85,SL+3,-32.1]);for(const p of [[37.85,32.1],[37.85,36.0],[34.1,32.1],[36,32.1]])ln([p[0],SL,-p[1]],[p[0],SL+3,-p[1]]);
 ln([37.75,SL+3,-36.0],[37.75,0.6+3,-40.0]);ln([37.75,0.2,-40.0],[37.75,3.6,-40.0]);
 S.add(g);tag(g,'rail')}
// electric meter (existing, photo) and old condensers (Existing view only)
box(34,34.5,3.4,4.8,3.3,5.1,M.found,'meter');box(34.05,34.25,3.95,4.25,5.1,EAVE-0.6,M.found,'meter');
for(const y0 of [1,5.4]){const c=box(34.4,37,y0,y0+2.6,0,2.4,M.found,'cond');const t=box(34.6,36.8,y0+0.2,y0+2.4,2.4,2.5,M.black,'cond');groups.exist.push(c,t)}
// recommended view: front canopy, heat pump units behind a slat screen, ADU walk link
{const P_=[];
 P_.push(box(0.2,3.4,16.5,21.9,FF+6.95,FF+7.18,M.black,'canopy'));
 P_.push(box(34.1,36.2,10.6,17.8,0,0.3,M.conc,'hp'));   // 15j: clear of the meter and the ADU lower window
 for(const y0 of [11.0,14.4]){P_.push(box(34.3,35.6,y0,y0+3,0.3,3.2,M.hp,'hp'));P_.push(box(35.62,35.66,y0+0.4,y0+2.6,0.8,2.9,M.black,'hp'))}
 for(let h=0.3;h<4.3;h+=0.42)P_.push(box(37.9,38.02,10.5,17.9,h,h+0.3,M.black,'screen'));   // 15j: about 2.4 ft in front of the fan faces
 for(const y of [10.58,14.2,17.82])P_.push(box(37.85,38.07,y-0.08,y+0.08,0,4.4,M.black,'screen'));
 P_.forEach(m=>groups.pro.push(m))}

// ---------- ground, streets ----------
{const s=new THREE.Shape();s.moveTo(-140,-140);s.lineTo(180,-140);s.lineTo(180,180);s.lineTo(-140,180);s.lineTo(-140,-140);
 for(const [x0,x1,y0,y1] of [[34,38,26,35.8],[5.1,10.0,-3.3,0]]){const h=new THREE.Path();h.moveTo(x0,y0);h.lineTo(x1,y0);h.lineTo(x1,y1);h.lineTo(x0,y1);h.lineTo(x0,y0);s.holes.push(h)}
 const g=new THREE.ShapeGeometry(s);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;const pos=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i),pos.getZ(i));
 const m=new THREE.Mesh(g,M.grass);m.receiveShadow=true;m.userData.k='ground';S.add(m)}
function flat(pts,h,mat,k){const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new THREE.ShapeGeometry(s);g.rotateX(-Math.PI/2);const uv=g.attributes.uv,pos=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i),pos.getZ(i));const m=new THREE.Mesh(g,mat);m.position.y=h;m.receiveShadow=true;m.userData.k=k;S.add(m);return m}
const C=[127.2,-53.1],RD=164.65;
const arc=(r,a0,a1,n)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;o.push([C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)])}return o};
flat([...arc(RD+15.5,100,190,40),...arc(RD+20.5,190,100,40)],0.03,M.conc,'street');   // 15k: survey
flat([...arc(RD+26,95,195,40),...arc(RD+68,195,95,40)],0.02,M.asphalt,'street');
flat([[-80,-18.5],[90,-18.5],[90,-23.5],[-80,-23.5]],0.035,M.conc,'street');
flat([[-90,-28],[110,-28],[110,-75],[-90,-75]],0.025,M.asphalt,'street');
flat([[19.5,65.4],[31.5,65.4],[33,76],[40,86],[14,86],[19.5,76]],0.04,M.conc,'drive');flat([[14,85.8],[40,85.8],[35,102],[30,99.6],[25.5,97],[20,93.2],[13.5,88.4]],0.035,M.conc,'drive');flat([...arc(RD+20.4,121,129,8),...arc(RD+26.1,129,121,8)],0.035,M.conc,'drive');
// 15k (owner aerial, 12/21): the front walk is a line of stepping stones from the Douglas sidewalk to the stoop, on the same route. Count and size approximate.
{const a=[-5.8,19.3],b=[-36.7,27.15],L=Math.hypot(b[0]-a[0],b[1]-a[1]),th=Math.atan2(b[1]-a[1],b[0]-a[0]),n=12;
 for(let i=0;i<n;i++){const t=(i+.5)/n,m=new THREE.Mesh(new THREE.BoxGeometry(1.5,.12,2.2),M.conc);m.position.set(a[0]+(b[0]-a[0])*t,.06,-(a[1]+(b[1]-a[1])*t));m.rotation.y=th;m.receiveShadow=true;m.userData.k='fwalk';S.add(m)}}
flat([[38.6,-18.5],[41.4,-18.5],[41.4,40.2],[38.6,40.2]],0.04,M.conc,'drive');flat([[34,23],[38.6,23],[38.6,26],[34,26]],0.04,M.conc,'drive');
flat([[34,40.2],[42,40.2],[42,65.4],[34,65.4]],0.05,M.stone,'patio');
// fence
function fenceLine(pts){for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(L,4),M.fence);m.position.set((a[0]+b[0])/2,2,-(a[1]+b[1])/2);m.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);m.userData.k='fence';S.add(m);groups.fence.push(m);
 const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,4.2,6),M.post);p.position.set(a[0],2.1,-a[1]);p.userData.k='fence';S.add(p);groups.fence.push(p);
 const t=new THREE.Mesh(new THREE.BoxGeometry(L,.08,.08),M.post);t.position.set(m.position.x,4.1,m.position.z);t.rotation.y=m.rotation.y;t.userData.k='fence';S.add(t);groups.fence.push(t)}}
fenceLine(arc(RD+15,130,153.0,10));fenceLine(arc(RD+15,154.45,168.8,6));   // 15k: survey, along the sidewalk (in public space), gate at the front walk
// 15k (owner 12/20): front walk gate, standing open. Width (about 4 ft), hinge side and swing assumed.
{const r=RD+15,P=(d)=>{const a=d*Math.PI/180;return [C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)]},G=(k)=>{k.userData.k='fgate';S.add(k);groups.fence.push(k);return k};
 const A=P(153.0),H=P(154.45);for(const q of [A,H]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,4.4,8),M.post);p.position.set(q[0],2.2,-q[1]);G(p)}
 const dx=C[0]-H[0],dy=C[1]-H[1],th=Math.atan2(dy,dx),L=Math.hypot(A[0]-H[0],A[1]-H[1])-.3,g=new THREE.Group();g.position.set(H[0],0,-H[1]);g.rotation.y=th;G(g);
 const lo=.25,hi=3.85,a=.15,b=.15+L,m=new THREE.Mesh(new THREE.PlaneGeometry(L,hi-lo),M.fence);m.position.set((a+b)/2,(lo+hi)/2,0);m.userData.k='fgate';g.add(m);
 const bar=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0);const q=new THREE.Mesh(new THREE.BoxGeometry(l,.09,.09),M.post);q.position.set((x0+x1)/2,(y0+y1)/2,0);q.rotation.z=Math.atan2(y1-y0,x1-x0);q.userData.k='fgate';g.add(q)};
 bar(a,lo,b,lo);bar(a,hi,b,hi);bar(a,lo,a,hi);bar(b,lo,b,hi);bar(a,lo,b,hi);
 for(const y of [.8,3.3]){const h=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,.16),M.black);h.position.set(.05,y,0);h.userData.k='fgate';g.add(h)}}
fenceLine([[-49,-18.2],[38.3,-18.2]]);fenceLine([[41.7,-18.2],[42,-18.2],[42,30],[42,65.4],[37.4,65.4]]);   // 15k: side yard gate in the Channing fence at the walk
// 15k (owner 12/20): a gate, not a closed panel, between the garage corner and the patio fence, into the backyard. Width, swing and latch side assumed.
{const Y=65.4,X0=34.25,X1=37.4,G=(k)=>{k.userData.k='pgate';S.add(k);groups.fence.push(k);return k};
 for(const x of [X0,X1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,4.4,8),M.post);p.position.set(x,2.2,-Y);G(p)}
 const a=X0+.15,b=X1-.15,w=b-a,cx=(a+b)/2,lo=.25,hi=3.85;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hi-lo),M.fence);m.position.set(cx,(lo+hi)/2,-Y);G(m);
 const bar=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0);const r=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.09),M.post);r.position.set((x0+x1)/2,(y0+y1)/2,-Y);r.rotation.z=Math.atan2(y1-y0,x1-x0);G(r)};
 bar(a,lo,b,lo);bar(a,hi,b,hi);bar(a,lo,a,hi);bar(b,lo,b,hi);bar(a,lo,b,hi);
 for(const y of [.8,3.3]){const h=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,.16),M.black);h.position.set(X0+.12,y,-Y);G(h)}
 const l=new THREE.Mesh(new THREE.BoxGeometry(.28,.22,.2),M.black);l.position.set(X1-.1,3.3,-Y);G(l)}
// 15k (owner 12/20): side yard gate in the Channing fence where the side walk meets the sidewalk. Width, swing and latch assumed.
{const Y=-18.2,X0=38.3,X1=41.7,G=(k)=>{k.userData.k='sgate';S.add(k);groups.fence.push(k);return k};
 for(const x of [X0,X1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,4.4,8),M.post);p.position.set(x,2.2,-Y);G(p)}
 const a=X0+.15,b=X1-.15,w=b-a,cx=(a+b)/2,lo=.25,hi=3.85;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hi-lo),M.fence);m.position.set(cx,(lo+hi)/2,-Y);G(m);
 const bar=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0);const r=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.09),M.post);r.position.set((x0+x1)/2,(y0+y1)/2,-Y);r.rotation.z=Math.atan2(y1-y0,x1-x0);G(r)};
 bar(a,lo,b,lo);bar(a,hi,b,hi);bar(a,lo,a,hi);bar(b,lo,b,hi);bar(a,lo,b,hi);
 for(const y of [.8,3.3]){const h=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,.16),M.black);h.position.set(X0+.12,y,-Y);G(h)}
 const l=new THREE.Mesh(new THREE.BoxGeometry(.28,.22,.2),M.black);l.position.set(X1-.1,3.3,-Y);G(l)}
// 15l (owner 12/21): neighbor at 1510 (lot 38) as plain massing from the Google aerial photo. Footprint about 26 x 32 ft, about 4 ft past the lot line;
// two stories (12/17 photo note), eave about 20 ft and a hip roof, assumed. No windows. Position about +/-3 ft (the aerial is a perspective view).
{const NB={x0:46.5,x1:72.5,y0:-1,y1:31,eave:20,rise:7},mw=new THREE.MeshLambertMaterial({color:'#b4b7bb'}),mr=new THREE.MeshLambertMaterial({color:'#85888d'});
 const w=NB.x1-NB.x0,d=NB.y1-NB.y0,cx=(NB.x0+NB.x1)/2,cy=(NB.y0+NB.y1)/2;
 const b=new THREE.Mesh(new THREE.BoxGeometry(w,NB.eave,d),mw);b.position.set(cx,NB.eave/2,-cy);
 const r=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4),mr);r.rotation.y=Math.PI/4;r.scale.set(w+2,NB.rise,d+2);r.position.set(cx,NB.eave+NB.rise/2,-cy);
 for(const m of [b,r]){tag(m,'nb1510');S.add(m);groups.nbr.push(m)}}
// trees and shrubs (generic)
function tree(x,y,r,h){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,h*.55,8),M.trunk);t.position.y=h*.27;g.add(t);
 [[0,h*.62,0,r],[r*.5,h*.75,r*.2,r*.75],[-r*.45,h*.7,-r*.3,r*.7]].forEach(([a,b,c,rr],i)=>{const s=new THREE.Mesh(new THREE.IcosahedronGeometry(rr,1),i%2?M.leaf2:M.leaf);s.position.set(a,b,c);g.add(s)});
 g.position.set(x,0,-y);S.add(g);tag(g,'plant');groups.plant.push(g)}
tree(-58,-24,9,34);tree(-38.3,35.3,8,30);tree(23,-25.5,9,30);   // 15k: Channing street tree in front of the house (owner aerial 12/21; position approximate)
function shrub(x,y,r){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),M.leaf2);s.position.set(x,r*.8,-y);s.scale.y=.85;S.add(s);tag(s,'plant');groups.plant.push(s)}
[[-0.5,24,1.6],[-0.4,36,1.5],[0.6,44,1.3],[-0.6,8,1.5],[-1,3,1.2],[-3,13,1.4],[33,-1.8,1.3],[1,-1.5,1.4]].forEach(a=>shrub(...a));

// ---------- proposed lighting, numbers, mail ----------
function sconce(f,a,h,k){const F=FACE[f];const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(.42,.85,.42),M.black);const lens=new THREE.Mesh(new THREE.BoxGeometry(.3,.04,.3),M.lens);lens.position.y=-.44;g.add(body,lens);groups.lenses.push(lens);
 const o=0.3*F.o;if(F.ax==='x')g.position.set(F.at+o,h,-a);else g.position.set(a,h,-(F.at+o));S.add(g);tag(g,k);groups.props.push(g);
 const sp=new THREE.SpotLight('#ffd9a0',0,26,Math.PI/3.2,.6,1.6);sp.position.copy(g.position);sp.position.y-=.5;const tg=new THREE.Object3D();tg.position.copy(sp.position);tg.position.y-=4;
 if(F.ax==='x')tg.position.x+=F.o*1.6;else tg.position.z-=F.o*1.6;S.add(sp,tg);sp.target=tg;groups.spots.push(sp)}
sconce('W3',16.7,LAND+5.5,'lfront');sconce('W3',20.8,LAND+5.5,'lfront');
sconce('GN',20.2,7.6,'lgar');sconce('GN',30.8,7.6,'lgar');
sconce('E',35.45,LOW+5.6,'ladu');sconce('E',21.9,5.0,'ltop');sconce('E',31.5,SL+5.5,'lside');
for(const y of [3,12,21]){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1.2,10),M.black);p.position.y=.6;const l=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.18,10),M.lens);l.position.y=1.05;g.add(p,l);groups.lenses.push(l);g.position.set(41.7,0,-y);S.add(g);tag(g,'lpath');groups.props.push(g);   // 15j: low, at the fence side of the walk
 const pl=new THREE.PointLight('#ffd9a0',0,9,1.8);pl.position.set(41.7,0.95,-y);S.add(pl);groups.spots.push(pl)}
groups.props.push(onFace('W3',21.35,23.25,LAND+5.1,LAND+5.85,0.08,M.plate,'num',0.08));
groups.props.push(box(-6.3,-6.1,22.6,22.8,0,3.6,M.black,'mail'),box(-6.65,-5.75,22.35,23.05,3.6,4.3,M.black,'mail'));   // 15j: on a post beside the front walk
groups.num2.push(onFace('GN',31.2,33.1,6.4,7.15,0.08,M.plate2,'num2',0.08));
groups.props.push(onFace('E',30.7,32.1,LOW+5.1,LOW+5.65,0.08,M.aduplate,'aduplate',0.08));
groups.props.push(onFace('E',45.2,46.3,3,4,0.4,M.black,'adumail',0.24));

// ---------- 15s (owner 12/22): outdoor furniture, side patio and corner lawn. Concept; sizes assumed ----------
const OUTF=[];M.owood=new THREE.MeshStandardMaterial({color:'#a9825a',roughness:.8});M.ogrey=new THREE.MeshStandardMaterial({color:'#6f6a62',roughness:.85});M.ocush=new THREE.MeshStandardMaterial({color:'#d8cfbf',roughness:.95});
M.oshade=new THREE.MeshStandardMaterial({color:'#b5674a',roughness:.9,side:THREE.DoubleSide});M.obulb=new THREE.MeshStandardMaterial({color:'#fff1cf',emissive:'#ffd38a',emissiveIntensity:.5});M.oleaf=new THREE.MeshStandardMaterial({color:'#3c6330',roughness:1});M.oflow=new THREE.MeshStandardMaterial({color:'#8076a8',roughness:1});
// 15t (owner 12/22): replaced the 15s set. Front patio, a path inside the fence, and a smaller back patio in the same slabs
M.oslab=new THREE.MeshStandardMaterial({color:'#d8c6a6',roughness:.9});M.ojoint=new THREE.MeshStandardMaterial({color:'#8d7c66',roughness:1});M.ocush.color.set('#8b8a86');
grab(()=>{const slab=(x0,x1,y0,y1,k)=>box(x0,x1,y0,y1,.02,.13,M.oslab,k),flatb=(x0,x1,y0,y1,k)=>box(x0,x1,y0,y1,.0,.075,M.ojoint,k);
 const cyl=(x,y,h0,h1,r,mat,k,r2)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r2===undefined?r:r2,r,h1-h0,14),mat);m.position.set(x,(h0+h1)/2,-y);S.add(m);return tag(m,k)},ball=(x,y,h,r,mat,k)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mat);m.position.set(x,h,-y);S.add(m);return tag(m,k)};
 const grid=(x0,x1,y0,y1,nx,ny,g,k)=>{flatb(x0,x1,y0,y1,k);const w=(x1-x0-g*(nx+1))/nx,d=(y1-y0-g*(ny+1))/ny;for(let a=0;a<nx;a++)for(let b=0;b<ny;b++)slab(x0+g+a*(w+g),x0+g+a*(w+g)+w,y0+g+b*(d+g),y0+g+b*(d+g)+d,k)};
 const seat=(x,y,th,w,k)=>{const g=new THREE.Group(),b=(sx,sh,sd,px,py,pz,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sh,sd),mat);m.position.set(px,py,pz);g.add(m)};   // faces +z before turning
  b(w,.12,2.3,0,.78,0,M.owood);b(w-.16,.42,2.05,0,1.05,.08,M.ocush);b(w,1.25,.12,0,1.45,-1.12,M.owood);b(w-.16,.95,.3,0,1.68,-.9,M.ocush);for(const q of [-1,1])b(.12,.78,2,q*(w/2-.2),.39,0,M.black);
  g.position.set(x,0,-y);g.rotation.y=th;S.add(g);tag(g,k)};
 const planter=(x0,x1,y0,y1,h)=>{box(x0,x1,y0,y1,0,h,M.black,'opot');const r=rnd(17),nx=Math.max(1,Math.round((x1-x0)/.55)),ny=Math.max(1,Math.round((y1-y0)/.55));for(let a=0;a<nx;a++)for(let b=0;b<ny;b++)cyl(x0+(a+.5)*(x1-x0)/nx,y0+(b+.5)*(y1-y0)/ny,h+1.1+r()*.5,h-.05,.06,M.leaf,'opot',.34)};
 // front patio: slabs, seating, low hedge, one tree
 grid(-19.5,-5.5,1.6,13.1,4,4,.22,'opave');
 seat(-13,4.1,Math.PI,6,'ochair');seat(-15.1,10.6,0,2.5,'ochair');seat(-10.9,10.6,0,2.5,'ochair');box(-15,-11,6.6,8.4,.85,1.1,M.ojoint,'ochair');box(-14.2,-11.8,7,8,0.1,.85,M.black,'ochair');
 planter(-19.1,-17.8,2.2,6.2,1.6);
 const hd=(x,y,l,d,th)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(l,3.4,d),M.oleaf);m.position.set(x,1.7,-y);m.rotation.y=th;S.add(m);tag(m,'ohedge')};
 for(let x=-20.6;x<-9.6;x+=1.5)hd(x,.85,1.52,1.1,0);
 for(let a=159.9;a>=156.1;a-=.5){const t=a*Math.PI/180,q=RD-1.6;hd(C[0]+q*Math.cos(t),C[1]+q*Math.sin(t),1.5,1.3,t+Math.PI/2)}
 for(const [dx,dy,tx,ty] of [[0,0,-.5,.4],[.3,.2,.7,.3],[-.1,-.3,.1,-.8]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.07,.12,6,8),M.trunk);m.position.set(-14.5+dx+tx/2,3,-(-5+dy+ty/2));m.rotation.z=-tx/6;m.rotation.x=-ty/6;S.add(m);tag(m,'otree')}
 for(const [x,y,h,q] of [[-15.3,-4.6,7,1.6],[-13.7,-4.5,7.4,1.7],[-14.4,-5.9,6.8,1.6],[-14.5,-5,8.6,1.5]])ball(x,y,h,q,M.leaf,'otree');
 // path: to the front walk, and inside the fence round the Channing side to the back
 for(let k=0;k<3;k++)slab(-14.1,-10.9,13.4+k*2.25,15.3+k*2.25,'opath');
 for(let k=0;k<3;k++)slab(-8.8,-5.6,-1.35-k*2.3,.65-k*2.3,'opath');
 for(let k=0;k<13;k++)slab(-5.25+k*3.36,-2.25+k*3.36,-7.6,-4.5,'opath');
 for(let y=-18;y<39.5;y+=3.36)slab(38.55,41.45,y,Math.min(y+3,40.3),'opath');
 for(const x of [2,15,28]){box(x-.12,x+.12,-8.5,-8.26,0,1.5,M.black,'obol');box(x-.1,x+.1,-8.26,-8.24,1.28,1.38,M.obulb,'obol')}
 // back patio: same slabs, one bench, two chairs, one low table; about 3.5 ft clear on the fence side
 grid(34.05,41.65,40.7,65.2,2,8,.2,'opaveb');
 for(let i=0;i<11;i++)box(41.7,41.8,40.5,65.2,.2+i*.53,.68+i*.53,M.owood,'ofence');for(let y=40.5;y<65.4;y+=4.9)box(41.8,41.98,y-.12,y+.12,0,6.1,M.black,'ofence');
 for(let i=0;i<9;i++)box(38.75,41.55,40.5,40.6,.3+i*.53,.78+i*.53,M.owood,'ogate');box(38.55,38.75,40.42,40.65,0,5.4,M.black,'ogate');box(41.5,41.68,40.42,40.65,0,5.4,M.black,'ogate');box(38.85,39,40.34,40.5,3,3.5,M.black,'ogate');
 seat(35.45,54,Math.PI/2,6,'obench');seat(36.1,48.8,Math.PI,2.5,'obench');seat(36.1,59.2,0,2.5,'obench');box(36.95,38.1,52.7,55.3,.85,1.05,M.ojoint,'obench');box(37.2,37.85,53.1,54.9,.1,.85,M.black,'obench');
 planter(34.25,35.75,42.6,45.4,1.8);
},OUTF);

// ---------- bins (both views) ----------
grab(()=>{box(34.25,36.15,10.2,12.6,0,3.6,M.bin1,'bins');box(34.25,36.15,12.9,15.3,0,3.6,M.bin2,'bins')},groups.binsOld);
// 15q (owner 12/21: two sets): Recommended view. Carts at assumed full size: trash (96 gal) about 2.3 x 2.8 x 3.7 ft, recycling (64 gal) about 2 x 2.4 x 3.5 ft
{const cart=(x0,x1,y0,y1,h,mat,k)=>{const lid=0.22;groups.pro.push(box(x0,x1,y0,y1,0.12,h-lid,mat,k),box(x0-.04,x1+.04,y0-.04,y1+.04,h-lid,h,M.black,k))};
 cart(34.25,36.5,-0.4,2.4,3.7,M.bin1,'bins');cart(36.6,38.55,0,2.4,3.5,M.bin2,'bins');      // set A, ADU: Channing corner, out through the side yard gate
 cart(34.3,37.1,57.2,59.5,3.7,M.bin1,'binsB');cart(34.3,36.7,59.75,61.75,3.5,M.bin2,'binsB')}   // set B, main house: patio, against the garage wall, out through the garage-corner gate
// ---------- escape windows and wells ----------
function well(f,a0,a1,proj,rim,bot,k){const F=FACE[f],t=0.12,o=[],q=F.at+F.o*proj,lo=Math.min(F.at,q),hi=Math.max(F.at,q),fr=F.o<0?[lo-t,lo]:[hi,hi+t];
 if(F.ax==='y'){o.push(box(a0-t,a0,lo,hi,bot,rim,M.wellm,k),box(a1,a1+t,lo,hi,bot,rim,M.wellm,k),box(a0-t,a1+t,fr[0],fr[1],bot,rim,M.wellm,k),box(a0,a1,lo,hi,bot-0.3,bot,M.gravel,k))}
 else{o.push(box(lo,hi,a0-t,a0,bot,rim,M.wellm,k),box(lo,hi,a1,a1+t,bot,rim,M.wellm,k),box(fr[0],fr[1],a0-t,a1+t,bot,rim,M.wellm,k),box(lo,hi,a0,a1,bot-0.3,bot,M.gravel,k))}
 for(let a=a0+0.3;a<a1;a+=0.35){if(F.ax==='y')o.push(box(a-0.02,a+0.02,lo,hi,rim-0.05,rim,M.wellm,k));else o.push(box(lo,hi,a-0.02,a+0.02,rim-0.05,rim,M.wellm,k))}
 return o}
const ES=LOW+3.6,EH=1.0;
grab(()=>{win('S',5.8,9.3,ES,EH,'egress');well('S',5.2,9.9,3.2,0.35,ES-0.5,'well')},groups.adu);
groups.aduOld.push(box(5.1,10,-3.3,0,-0.02,0.015,M.grass,'ground'));
// ---------- exterior electrical ----------
function outlet(f,a,h){groups.elec.push(onFace(f,a-0.18,a+0.18,h-0.28,h+0.28,0.22,M.cover,'outlet',0.12))}
function camera(f,a,h){const F=FACE[f],g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.28,.28,.12),M.black);const c=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.55,12),M.black);c.rotation.x=Math.PI/2+0.5;c.position.set(0,-.12,.3);const l=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.02,12),M.glass);l.rotation.x=Math.PI/2+0.5;l.position.set(0,-.25,.56);g.add(b,c,l);
 if(F.ax==='x'){g.rotation.y=F.o>0?Math.PI/2:-Math.PI/2;g.position.set(F.at+F.o*0.08,h,-a)}else{g.rotation.y=F.o>0?Math.PI:0;g.position.set(a,h,-(F.at+F.o*0.08))}S.add(g);tag(g,'cam');groups.elec.push(g)}
function flood(f,a,h,ta){const F=FACE[f],g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(.45,.3,.15),M.black));for(const s of [-1,1]){const hd=new THREE.Mesh(new THREE.BoxGeometry(.32,.32,.3),M.black);hd.position.set(s*.25,-.2,.22);hd.rotation.x=0.6;const ln=new THREE.Mesh(new THREE.BoxGeometry(.26,.02,.26),M.lens);ln.position.set(s*.25,-.36,.3);ln.rotation.x=0.6;g.add(hd,ln);groups.lenses.push(ln)}
 let dx=0,dz=0;if(F.ax==='x'){g.rotation.y=F.o>0?Math.PI/2:-Math.PI/2;g.position.set(F.at+F.o*0.1,h,-a);dx=F.o*7}else{g.rotation.y=F.o>0?Math.PI:0;g.position.set(a,h,-(F.at+F.o*0.1));dz=-F.o*7}if(ta){dx=ta[0];dz=-ta[1]}S.add(g);tag(g,'flood');groups.elec.push(g);
 const sp=new THREE.SpotLight('#fff1dc',0,26,Math.PI/3.4,.6,1.8);sp.position.copy(g.position);const tg=new THREE.Object3D();tg.position.set(g.position.x+dx,0,g.position.z+dz);S.add(sp,tg);sp.target=tg;groups.fspots.push(sp)}
FACE.GE={ax:'x',at:34,o:1};
// Tesla Wall Connector (decided 10/13; moved 12/23 by the owner): garage side wall behind the corner gate, clear of the gate leaf when it stands open. Size and 45 in height per Tesla's manual
const TS=new THREE.Group();{const g=TS,b=new THREE.Mesh(new THREE.BoxGeometry(.51,1.13,.36),M.tesla);g.add(b);const hl=new THREE.Mesh(new THREE.BoxGeometry(.2,.34,.16),M.black);hl.position.set(-.38,-.15,0);hl.userData.coil=1;g.add(hl);
 for(const q of [.42,.5]){const cb=new THREE.Mesh(new THREE.TorusGeometry(q,.04,6,26),M.black);cb.scale.y=1.5;cb.position.set(0,-.35,.12+(q-.42)*.8);cb.userData.coil=1;g.add(cb)}
 g.rotation.y=Math.PI/2;g.position.set(34.2,3.75,-62);S.add(g);tag(g,'tesla');groups.elec.push(g)}
outlet('W3',23.9,1.9);outlet('E',20.2,1.6);outlet('GE',50.5,1.6);outlet('GN',33.6,1.6);
camera('W3',23.6,9.9);camera('GN',33.5,8.0);camera('E',0.9,9.9);camera('GE',46.8,8.0);camera('S',1.3,9.9);
flood('GN',25.5,8.1);flood('E',14.6,9.7,[2.5,-8]);flood('GE',60.5,8.0,[3,-7]);   // 15j: side yard and patio floods aimed along the walk and the patio, away from lot 38
for(const y of [18.7,19.5])groups.disc.push(onFace('E',y-0.35,y+0.35,3.6,4.5,0.3,M.cover,'disc',0.15));

// ---------- lights: the studio hemisphere and sun, set by lightsFor() while outside ----------
// ---------- state ----------
const st={c:'pro',light:true,elec:true,wells:true,dusk:false,frames:false,num2:false,fence:true,plant:true,nbr:true,out:true,rent:true,guide:false,car:true,drain:false,gpat:false};
function apply(){
 const c=CONC[st.c];
 M.brick.map=TEX[c.brick];M.brick.needsUpdate=true;
 M.trim.color.set(c.trim);
 M.frame.color.set(st.frames?'#1a1b1d':'#f6f6f2');
 const showProps=c.props&&st.light;
 groups.awning.forEach(m=>m.visible=c.awning);
 groups.exist.forEach(m=>m.visible=st.c==='existing');
 groups.pro.forEach(m=>m.visible=!!c.pro);
 const prop=!!c.props,wl=prop&&st.wells;
 groups.elec.forEach(m=>m.visible=prop&&st.elec);groups.disc.forEach(m=>m.visible=!!c.pro&&st.elec);
 groups.adu.forEach(m=>m.visible=wl);groups.binsOld.forEach(m=>m.visible=!c.pro);groups.aduOld.forEach(m=>m.visible=!wl);
 M.gdoor.color.set(c.pro?'#2b2c2f':'#f2f2ee');
 M.fence.color.set(c.pro?'#111214':'#9aa0a6');M.fence.opacity=c.pro?.32:.18;M.post.color.set(c.pro?'#141517':'#9aa0a6');M.post.metalness=c.pro?.1:.6;
 groups.base.forEach(m=>m.visible=c.base);
 groups.props.forEach(m=>m.visible=showProps);
 groups.num2.forEach(m=>m.visible=showProps&&st.num2);
 groups.fence.forEach(m=>m.visible=st.fence);
 groups.plant.forEach(m=>m.visible=st.plant);groups.nbr.forEach(m=>m.visible=st.nbr);
 const of=!!c.pro&&st.out!==false&&!st.rent;OUTF.forEach(m=>m.visible=of);S.children.forEach(m=>{if(m.userData.k==='binsB')m.visible=!!c.pro&&!of&&!st.rent});M.obulb.emissiveIntensity=st.dusk?2.2:.5;   // 15s: with the patio furnished, the main house carts live in the garage (not drawn)
 const lit=st.dusk&&showProps;
 groups.spots.forEach(s=>s.intensity=lit?(s.isSpotLight?LK.spot:LK.point):0);
 groups.fspots.forEach(s=>s.intensity=st.dusk&&prop&&st.elec?LK.flood:0);
 const glow=st.dusk&&prop&&(st.light||st.elec);M.lens.emissive.set(glow?'#ffe2a8':'#000000');M.lens.emissiveIntensity=glow?2:0;
 if(window.__land)window.__land();if(on)lightsFor();if(window.__xw)window.__xw.cache();
 document.querySelectorAll('#xConcepts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.c));
 document.getElementById('xCdesc').textContent=c.d+(c.props?'':' Proposed lighting, numbers and mail show with concepts 1 to 3.');
 draw();
}
function draw(){}   // the studio renders every frame

// ---------- views ----------
const VIEWS={corner:['Corner',[-42,7,40],[15,6,-24]],front:['Douglas front',[-34,6.5,-22],[8,5,-24]],drive:['Driveway',[16,7,-98],[25,4,-58]],drain:['Roof drainage',[-44,46,16],[6,0,-28]],adu:['East side / ADU entry',[41.2,8,13],[35,1.5,-30]],patio:['Patio',[40.6,6.4,-66.5],[36.6,2,-50]],lawn:['Front patio',[-1,10.5,-21],[-15,.8,-6]],gside:['Garage side',[-13,10,-76],[9,1,-56]],path:['Path to the back',[-10,7.2,3.4],[14,0,5.4]],yard:['Patios and path, from above',[8,96,-29],[8.1,0,-29]],channing:['Channing',[18,7,42],[18,6,-20]],air:['Aerial',[-48,72,62],[17,0,-30]]};
function go(k){const v=VIEWS[k];S.updateMatrixWorld(true);cam.position.copy(S.localToWorld(new THREE.Vector3(...v[1])));ctl.target.copy(S.localToWorld(new THREE.Vector3(...v[2])));ctl.update()}
document.getElementById('xViews').innerHTML=Object.entries(VIEWS).map(([k,v])=>`<button data-v="${k}">${v[0]}</button>`).join('');
document.getElementById('xViews').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)});
document.getElementById('xConcepts').innerHTML=Object.entries(CONC).map(([k,v])=>`<button data-c="${k}">${v.n}</button>`).join('');
document.getElementById('xConcepts').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.c=b.dataset.c;apply()}});
const bind=(id,key)=>document.getElementById(id).addEventListener('change',e=>{st[key]=e.target.checked;apply()});
for(const k of ['light','elec','wells','dusk','frames','num2','fence','plant','nbr','out','rent','guide','car','drain','gpat'])bind('xo_'+k,k);
document.getElementById('xSheet').addEventListener('click',()=>{const s=document.getElementById('xSide');s.classList.toggle('open');document.getElementById('xSheet').textContent=s.classList.contains('open')?'Close':'Outside options'});
// assumptions dialog
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('xAsmt').innerHTML=ASM.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('');
const asm=document.getElementById('xAsm');
document.getElementById('xAsmbtn').addEventListener('click',()=>asm.style.display='flex');
document.getElementById('xAsmx').addEventListener('click',()=>asm.style.display='none');
asm.addEventListener('click',e=>{if(e.target===asm)asm.style.display='none'});
// tap info
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();let down=null;
const pickEl=document.getElementById('pick');
function show(k){const d=INFO[k];if(!d)return;const t=ST[d[1]];
 pickEl.innerHTML=`<b>${esc(d[0])}</b> <span class="chip" style="background:${t[1]};color:#fff">${esc(t[0])}</span><br>${esc(d[2])}<br>${esc(d[3])}<br><b>Would settle it:</b> ${esc(d[4])}<br><span class="muted">Exterior concept: heights, grade and roof pitch assumed.</span>`;pickEl.style.display='block'}
const CV=H.renderer.domElement;
CV.addEventListener('pointerdown',e=>{down=on?[e.clientX,e.clientY]:null});
CV.addEventListener('pointerup',e=>{if(!on||H.getMode()==='walk'||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
 mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam);
 const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
 const hit=ray.intersectObjects(S.children,true).find(h=>vis(h.object)&&h.object.userData.k&&h.object.material!==M.fence);
 if(hit)show(hit.object.userData.k);else pickEl.style.display='none'});
// ---------- Outside on and off ----------
const LK={spot:28,point:9,flood:20};   // dusk intensities for the studio's physical lights (approximate glow, fixtures not chosen)
let on=false,saved=null;
const bOut=document.getElementById('bOut'),side=document.getElementById('xSide'),sheet=document.getElementById('xSheet');
function lightsFor(){H.hemi.intensity=st.dusk?0.34:1.15;H.hemi.color.set(st.dusk?'#7d8fc4':'#ffffff');H.sun.intensity=st.dusk?0.12:1.9;H.sun.color.set(st.dusk?'#9fb0e6':'#fff4e2');H.scene.background.set(st.dusk?'#1b2340':'#bcd3ea')}
function aim(){S.updateMatrixWorld(true);H.sun.position.copy(S.localToWorld(new THREE.Vector3(-55,70,40)));H.sun.target.position.copy(S.localToWorld(new THREE.Vector3(17,0,-30)))}
function setOn(v,keep){v=!!v;if(v===on)return;on=v;window.__extOn=v;if(!v&&tour)tourEnd(true);
 if(v){const sc=H.sun.shadow.camera;saved={hemi:[H.hemi.intensity,H.hemi.color.getHex()],sun:[H.sun.intensity,H.sun.color.getHex()],cam:{left:sc.left,right:sc.right,top:sc.top,bottom:sc.bottom,near:sc.near,far:sc.far},maxD:ctl.maxDistance,far:cam.far,env:H.scene.environment};
  if(!keep)H.setMode('doll');S.visible=true;H.ground.visible=false;H.scene.environment=null;
  aim();
  Object.assign(sc,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});sc.updateProjectionMatrix();
  ctl.maxDistance=Math.max(ctl.maxDistance||0,140);cam.far=Math.max(cam.far,300);cam.updateProjectionMatrix();
  H.refresh();pickEl.style.display='none';if(!keep)go(phone?'air':'corner');apply();
 }else{S.visible=false;H.ground.visible=true;const sc=H.sun.shadow.camera;Object.assign(sc,saved.cam);sc.updateProjectionMatrix();
  H.hemi.intensity=saved.hemi[0];H.hemi.color.setHex(saved.hemi[1]);H.sun.intensity=saved.sun[0];H.sun.color.setHex(saved.sun[1]);H.scene.environment=saved.env;
  ctl.maxDistance=saved.maxD;cam.far=saved.far;cam.updateProjectionMatrix();
  groups.spots.concat(groups.fspots).forEach(l=>l.intensity=0);
  pickEl.style.display='none';if(!keep)H.setMode('doll');H.refresh();}
 document.body.classList.toggle('extOn',v);side.style.display=v?'':'none';if(!v){side.classList.remove('open');sheet.textContent='Outside options'}bOut.classList.toggle('on',v);
 for(const id of ['bL1','bL0'])document.getElementById(id).classList.toggle('on',!v&&document.getElementById(id).classList.contains('on'));
 if(!v)H.refresh();
}
bOut.addEventListener('click',()=>setOn(!on));
for(const id of ['bL1','bL0'])document.getElementById(id).addEventListener('click',()=>{if(on)setOn(false)},true);
window.__extOff=()=>setOn(false);
// ---------- 15i: walking outside, the three exterior doors, and the Outside tour ----------
// The outside walk uses the studio's own walker, keys, thumb ring and third-person camera, in the first-floor plan frame
// (inches). Here, in survey feet: the house and garage walls stop you, a step of up to about 15 in is taken, larger drops and
// rises stop you, and the front door, the side door and the ADU door lead into the interior model. Ground is drawn flat at
// grade; stoop, step and areaway heights are assumed (see What is assumed).
const XS=H.S,XEYE=H.EYE||63,XR=(H.RAD||9)/12,TOL=1.3,XDX=H.dx||4.5;
const toS=(px,py)=>[34-py/12,(615-px)/12],toP=(sx,sy)=>[615-12*sy,12*(34-sx)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function pip(poly,x,y){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const segD=(x,y,a,b)=>{const ex=b[0]-a[0],ey=b[1]-a[1],L2=ex*ex+ey*ey;let t=L2?((x-a[0])*ex+(y-a[1])*ey)/L2:0;t=t<0?0:t>1?1:t;return Math.hypot(a[0]+t*ex-x,a[1]+t*ey-y)};
function polyHit(poly,x,y,r){if(pip(poly,x,y))return true;for(let i=0;i<poly.length;i++)if(segD(x,y,poly[i],poly[(i+1)%poly.length])<r)return true;return false}
// fence as segments: the backyard gate at the garage corner (open to the walker) and the front walk gate (drawn open)
const FEN=[];{for(const pts of [arc(RD+15,130,153.0,10),arc(RD+15,154.45,168.8,6)])for(let i=0;i<pts.length-1;i++)FEN.push([pts[i],pts[i+1]]);   // 15k: survey fence
 FEN.push([[-49,-18.2],[38.3,-18.2]]);const L=[[41.7,-18.2],[42,-18.2],[42,30],[42,65.4],[37.4,65.4]];for(let i=0;i<L.length-1;i++)FEN.push([L[i],L[i+1]])}   // 15k: side yard gate in the Channing fence (leaf open to the walker)
// surfaces you can stand on (tops of stoops, steps and the areaway) and obstacles, from the visible meshes
const SURFK=new Set(['stoop','sidestoop','adustair']);
const SKIPK=new Set(['walls','garage','ground','street','drive','patio','fence','pgate','ogate','ofence','opave','opath','opaveb','ofront','oadu','rmulch','gpave','gbed','ggrass','gstone','ggravel','gguide','gumb','dpipe','dout','dslope','dmark','dgarden','cable','zscreen','zgrass','zguide','zumb','yborder','yplant','ypave','xwalk','xbed','xgar','sgate','fgate','base','rail','fdoor','sidedoor','adudoor']);
let SURF=[],OBST=[];
function cache(){SURF=[];OBST=[];S.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(S.matrixWorld).invert(),mm=new THREE.Matrix4(),bb=new THREE.Box3();
 const vis=o=>{while(o&&o!==S){if(!o.visible)return false;o=o.parent}return true};
 S.traverse(m=>{if(!m.isMesh||!m.userData.k||!m.geometry)return;const k=m.userData.k;if(SKIPK.has(k)||!vis(m))return;
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();mm.multiplyMatrices(inv,m.matrixWorld);bb.copy(m.geometry.boundingBox).applyMatrix4(mm);
  const r=[bb.min.x,bb.max.x,-bb.max.z,-bb.min.z,bb.min.y,bb.max.y];
  if(SURFK.has(k)&&r[1]-r[0]<0.6&&r[5]>0.3){r[5]=2.0;OBST.push(r)}   // the areaway curb carries the guard rail: a wall at grade and in the areaway, not a step
  else if(SURFK.has(k)){if(r[5]-r[4]>0.01)SURF.push(r)}else if(r[5]-r[4]>0.05&&r[4]<12)OBST.push(r)})}
const wellOpen=()=>groups.adu.length&&groups.adu[0].visible;
function cands(x,y){let ground=!((x>34&&x<38&&y>26&&y<35.8)||(wellOpen()&&x>5.1&&x<10&&y>-3.3&&y<0));const c=[];
 for(const r of SURF)if(x>=r[0]&&x<=r[1]&&y>=r[2]&&y<=r[3]){c.push(r[5]);if(r[4]<=0.05)ground=false}   // a stoop or step sitting on the ground covers it
 if(ground)c.push(0);return c}
function hAt(x,y,h,any){let best=null,bd=1e9;for(const c of cands(x,y)){const d=Math.abs(c-h);if((any||d<=TOL)&&d<bd){bd=d;best=c}}return best}
const rectD=(x,y,r)=>{const qx=x<r[0]?r[0]:x>r[1]?r[1]:x,qy=y<r[2]?r[2]:y>r[3]?r[3]:y;return Math.hypot(x-qx,y-qy)};
// doors: where the walker can pass the wall line; centre ranges keep the 18 in walker clear of the interior jambs
const DOORS={front:{y0:(615-397)/12,y1:(615-381)/12},side:{y0:(615-218.5)/12,y1:(615-207)/12},adu:{y0:(615-219.5)/12,y1:(615-206)/12}};
const portal=(x,y)=>(x>2.2&&x<4&&y>17.5&&y<20)||(x>33&&x<35&&y>32.6&&y<34.5);
const X={on:false,h:0,hs:0,msg:'',msgT:0};
function blockedAt(x,y,r,h,surf){
 if(x<-120||x>160||y<-120||y>160)return true;
 const pt=portal(x,y);
 if(!pt&&(polyHit(MAIN,x,y,r)||polyHit(GAR,x,y,r)))return true;
 if(st.fence)for(const [a,b] of FEN)if(segD(x,y,a,b)<r*0.8)return true;
 if(!pt)for(const o of OBST)if(o[4]<h+2.5&&o[5]>h+TOL&&rectD(x,y,o)<r)return true;   // things at leg and hip height; wall lights and cameras higher up are passed
 for(const o of SURF)if(o[4]<h+2.5&&o[5]>h+TOL&&rectD(x,y,o)<r*0.5)return true;
 if(surf&&hAt(x,y,h)===null)return true;
 return false}
function hit(px,py){const [x,y]=toS(px,py);return blockedAt(x,y,XR,X.h,true)}
function wallHit(px,py,rIn){const [x,y]=toS(px,py),r=(rIn||4)/12;return polyHit(MAIN,x,y,r)||polyHit(GAR,x,y,r)}
const rayObjs=()=>S.children.filter(m=>m.userData.k==='walls'||m.userData.k==='garage');
// note and fade
const xNote=document.createElement('div');xNote.id='xNote';xNote.style.cssText='position:fixed;left:50%;bottom:64px;transform:translateX(-50%);max-width:min(92vw,560px);background:rgba(30,30,30,.84);color:#fff;font:13px/1.35 system-ui,sans-serif;padding:7px 11px;border-radius:8px;display:none;z-index:30;pointer-events:none';document.body.appendChild(xNote);
const xFade=document.createElement('div');xFade.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:35;transition:opacity .35s ease-out';document.body.appendChild(xFade);
function fade(){xFade.style.transition='none';xFade.style.opacity='0.85';void xFade.offsetWidth;xFade.style.transition='opacity .35s ease-out';xFade.style.opacity='0'}
const xw=v=>document.body.classList.toggle('xWalk',!!v);
function say(t,secs){X.msg=t;X.msgT=secs||0;xNote.textContent=t;xNote.style.display=t?'block':'none'}
const N_FRONT='Front stoop: about 6 risers, from photos; landing and step sizes assumed. Walk on through the front door to go inside.';
const N_SIDE='Side stoop and the door at the top of the interior stair. The photo puts this stoop about 2.3 ft above the patio; the model\'s assumed stair lands at first-floor level (3.5 ft), so you step up about 14 in at the door. The real landing is probably a few risers lower (register D6).';
const N_ADU='ADU entrance: 9 risers down an areaway to the vestibule door, under the side stoop (headroom about 6.9 ft). Layout, depth and headroom are assumed.';
function where(x,y,h){if(x>-6&&x<3.4&&y>16.3&&y<21.3&&h>0.3)return N_FRONT;if(x>34&&x<38.5&&y>32&&y<40.2&&h>0.3)return N_SIDE;if(x>34&&x<38.5&&y>26&&y<35.8&&h<-0.3)return N_ADU;return ''}
function camAt(){const w=H.walker;w.fz=(X.hs-FF)*12;H.camera.position.set(w.x*XS,(w.fz+(w.eye||XEYE))*XS,w.y*XS);H.camera.rotation.set(w.pitch,w.yaw,0,'YXZ')}
function place(dt){const w=H.walker,[x,y]=toS(w.x,w.y);
 let t=hAt(x,y,X.h);if(t===null)t=hAt(x,y,X.h,true);if(t!==null)X.h=t;X.hs+=(X.h-X.hs)*Math.min(1,dt*10);
 // in through a door: reaching the wall line inside a door's range
 if(x>=3.3&&x<4&&y>=DOORS.front.y0&&y<=DOORS.front.y1&&X.h>FF-1)return goIn('front',x,y);
 if(x<=34.1&&x>33&&X.h<LOW+1.5&&y>=DOORS.adu.y0&&y<=DOORS.adu.y1)return goIn('adu',x,y);
 if(x<=34.1&&x>33&&X.h>SL-1&&y>=DOORS.side.y0&&y<=DOORS.side.y1)return goIn('side',x,y);
 camAt();
 if(X.msgT>0){X.msgT-=dt;if(X.msgT<=0)say('')}else{const m=where(x,y,X.h);if(m!==X.msg)say(m)}}
function goIn(which,x,y){const w=H.walker;fade();say('');X.on=false;xw(false);H.stairReset();
 if(which==='adu'){H.setCur('lower');w.x=clamp(615-12*y+XDX,210.5,224);w.y=5;w.fz=(X.hs-LOW)*12}
 else if(which==='side'){H.setCur('first');w.x=clamp(615-12*y,207,218.5);w.y=5;w.fz=(X.hs-FF)*12}
 else{H.setCur('first');w.x=clamp(615-12*y,381,397);w.y=358;w.fz=(X.hs-FF)*12}
 w.cd=0;setOn(false,true);H.lamp.intensity=6;H.refresh();return true}
function goOut(which,px,fz){const w=H.walker;fade();
 const lower=which==='adu',x=which==='front'?2.8:34.6,y=(615-(lower?px-XDX:px))/12;
 X.h=X.hs=(lower?LOW:FF)+(fz||0)/12;H.stairReset();H.setCur('first');
 X.on=true;xw(true);setOn(true,true);H.lamp.intensity=0;cache();
 const [nx,ny]=toP(x,y);w.x=nx;w.y=ny;w.cd=0;const t=hAt(x,y,X.h);if(t!==null)X.h=t;
 camAt();H.refresh();return true}
// called by the studio while walking inside: out through an exterior door
function door(){if(X.on||!H.walker)return false;const w=H.walker,lv=H.getCur();
 if(lv==='first'&&w.y>369.5&&w.x>372&&w.x<406)return goOut('front',w.x,w.fz||0);
 if(lv==='first'&&w.y<-1&&w.x>198&&w.x<227.5)return goOut('side',w.x,w.fz||0);
 if(lv==='lower'&&w.y<-1&&w.x>201.5&&w.x<233)return goOut('adu',w.x,w.fz||0);
 return false}
function start(){if(tour)tourEnd(true);if(!on)setOn(true,true);
 H.setMode('walk');X.on=true;xw(true);H.stairReset();H.setCur('first');cache();
 const sx=-15,sy=21.5,[px,py]=toP(sx,sy),[dx,dy]=toP(3.4,18.75);const w=H.walker;
 Object.assign(w,{x:px,y:py,yaw:Math.atan2(-(dx-px),-(dy-py)),pitch:0,cd:0});X.h=X.hs=0;H.lamp.intensity=0;
 side.classList.remove('open');sheet.textContent='Outside options';
 camAt();H.refresh();H.walkPrompt(true);
 say('Walking outside (concept): ground drawn flat at grade; stoop, step and areaway heights assumed. Walk in through the front door, the side door or the ADU door.',7)}
function exit(ext){X.on=false;xw(false);say('');if(ext&&!on)setOn(true,true);if(!ext&&on)setOn(false,true)}
// ---------- Outside tour: separate from the interior tour; each stop says what is decided and what is open ----------
const TOUR=[
 {t:'Douglas front',s:['concept'],x:'The rental package on the front: red brick kept; black door, canopy and trim; a pair of door sconces and 4 in house numbers. Owner direction 12/17, not final. Windows stay white.',v:[[-34,6.5,-22],[8,5,-24]]},
 {t:'Front door and stoop',s:['photo','assumed'],x:'About 6 risers up to the landing (from photos; sizes assumed). The flat black canopy replacing the striped awning is a suggestion. In Walk outside you can go in through this door.',v:[[-13,6.2,-19.5],[3.4,6,-18.75]]},
 {t:'Channing side: ADU escape window',s:['assumed','open'],x:'The ADU bedroom needs an escape window and well (IRC R310). Its size and depth are not measured, and the well faces the 15 ft building restriction line along Channing: open with the architect and DDOT.',v:[[7.5,6.5,13],[7.5,0.5,1.5]]},
 {t:'East side yard and ADU entry',s:['assumed'],x:'Nine risers down an areaway to the ADU vestibule door, under the side stoop to the door at the top of the interior stair. Layout, depth and headroom are assumed. The side door now lines up with the plan opening; its sill height is open (register D6).',v:[[45,7.5,-24],[34.5,0,-33]]},
 {t:'Patio and garage end',s:['photo','concept'],x:'Bluestone patio from the listing photos (extent assumed); the suggestion is to reset and re-joint it. The gate at the garage corner opens between the driveway and the backyard.',v:[[39,6.5,-64],[36,2,-40]]},
 {t:'Driveway, garage and charger',s:['concept'],x:'Garage door in charcoal with a sconce each side, and a Model Y size car backed in, with the wall connector out of sight on the garage side wall behind the corner gate (owner, 12/23).',v:[[16,7,-98],[25,4,-58]]},
 {t:'Dusk',s:['concept'],x:'Approximate glow from the proposed fixtures, including the proposed landscape layers (facade wash, corner, walk, planters, address, gates). Fixtures, lamps and switching are not chosen, so this is not a lighting design.',v:[[-42,7,40],[15,6,-24]],dusk:true}];
let tour=null;
const tc=document.createElement('div');tc.id='xTour';tc.setAttribute('role','dialog');tc.setAttribute('aria-label','Outside tour');document.body.appendChild(tc);
function tourShow(i){tour.i=i;const p=TOUR[i];
 st.dusk=!!p.dusk;const dk=document.getElementById('xo_dusk');if(dk)dk.checked=st.dusk;apply();
 S.updateMatrixWorld(true);cam.position.copy(S.localToWorld(new THREE.Vector3(...p.v[0])));ctl.target.copy(S.localToWorld(new THREE.Vector3(...p.v[1])));ctl.update();
 tc.innerHTML=`<div class="xtn">Outside tour · ${i+1} of ${TOUR.length}</div><b>${esc(p.t)}</b> ${p.s.map(k=>`<span class="chip" style="background:${ST[k][1]};color:#fff">${esc(ST[k][0])}</span>`).join(' ')}<p>${esc(p.x)}</p><div class="xtb"><button id="xTb"${i?'':' disabled'}>Back</button><button id="xTn">${i<TOUR.length-1?'Next':'Finish'}</button><button id="xTx">Exit tour</button></div>`;
 tc.style.display='block';document.getElementById('xTb').onclick=()=>tourShow(Math.max(0,tour.i-1));
 document.getElementById('xTn').onclick=()=>tour.i<TOUR.length-1?tourShow(tour.i+1):tourEnd();document.getElementById('xTx').onclick=()=>tourEnd()}
function tourStart(){if(!on)setOn(true);if(H.getMode()!=='doll')H.setMode('doll');side.classList.remove('open');sheet.textContent='Outside options';
 tour={i:0,c:st.c,dusk:st.dusk};st.c='pro';tourShow(0)}
function tourEnd(quiet){if(!tour)return;const t=tour;tour=null;tc.style.display='none';st.c=t.c;st.dusk=t.dusk;const dk=document.getElementById('xo_dusk');if(dk)dk.checked=st.dusk;if(!quiet||on)apply()}
document.getElementById('xWalk').addEventListener('click',start);
document.getElementById('xTourBtn').addEventListener('click',tourStart);
cache();
window.__xw={get on(){return X.on},set on(v){X.on=!!v;xw(X.on);if(!v)say('')},hit,wallHit,rayObjs,place,door,start,exit,cache,tourStart,tourEnd,tour:()=>tour&&{i:tour.i,n:TOUR.length},state:()=>{const w=H.walker,[x,y]=toS(w.x,w.y);return {on:X.on,sx:+x.toFixed(2),sy:+y.toFixed(2),h:+X.h.toFixed(2),lvl:H.getCur(),msg:X.msg}},hAt,blockedAt};
window.__xaim=()=>{if(on)aim()};
// ---------- 15k: proposed landscape lighting (owner 12/20) and the property line from the survey ----------
// Concept only. Glows are painted approximations (additive gradients), not lights and not a photometric study. Fixture
// positions are assumed; nothing outside the property line is placed without a DDOT public space permit (the front gate
// light is shown and flagged). Toggles: facade wash, corner zone, front walk and stoop, walls and planting, address, gates,
// property line; "Landscape at dusk" turns them all on at dusk with the security floods off.
const LSX={facade:[],corner:[],walk:[],walls:[],addr:[],gates:[],route:[],pline:[]},GLOW={facade:[],corner:[],walk:[],walls:[],addr:[],gates:[],route:[]};
Object.assign(st,{lf:true,lc:true,lw:true,lp:true,la:true,lg:true,ls:true,pl:true});
FACE.PW={ax:'x',at:-2.2,o:-1};   // the outer face of the front planter walls
M.pline=new THREE.MeshBasicMaterial({color:'#b3261e'});M.pub=new THREE.MeshLambertMaterial({color:'#f4c95d',transparent:true,opacity:.2,depthWrite:false});
const gtex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const TX_WASH=gtex(128,256,(g,w,h)=>{g.setTransform(0.34,0,0,1,w/2*(1-0.34),0);const r=g.createRadialGradient(w/2,6,0,w/2,6,h);
 r.addColorStop(0,'rgba(255,214,150,1)');r.addColorStop(0.22,'rgba(255,200,130,.6)');r.addColorStop(0.6,'rgba(255,190,120,.16)');r.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=r;g.fillRect(-400,0,1000,h)});
const TX_UP=gtex(128,256,(g,w,h)=>{g.setTransform(0.34,0,0,1,w/2*(1-0.34),0);const r=g.createRadialGradient(w/2,h-6,0,w/2,h-6,h);
 r.addColorStop(0,'rgba(255,214,150,1)');r.addColorStop(0.3,'rgba(255,200,130,.5)');r.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=r;g.fillRect(-400,0,1000,h)});
const TX_POOL=gtex(128,128,(g,w,h)=>{const r=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);r.addColorStop(0,'rgba(255,214,150,1)');r.addColorStop(0.45,'rgba(255,200,130,.35)');r.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const gm=(tx,op)=>new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
const GM={wash:gm(TX_WASH,.36),corner:gm(TX_WASH,.48),up:gm(TX_UP,.6),pool:gm(TX_POOL,.6),poolS:gm(TX_POOL,.45)};
// a glow plane on a wall face (FACE f at position a along it), from h0 to h1, w wide
function faceGlow(f,a,h0,h1,w,mat,list){const F=FACE[f];const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h1-h0),mat);const o=F.at+F.o*0.09;
 if(F.ax==='x'){m.position.set(o,(h0+h1)/2,-a);m.rotation.y=F.o>0?Math.PI/2:-Math.PI/2}else{m.position.set(a,(h0+h1)/2,-o);m.rotation.y=F.o>0?Math.PI:0}
 m.renderOrder=5;m.userData.glow=1;S.add(m);list.push(m);return m}
function pool(x,y,r,h,mat,list){const m=new THREE.Mesh(new THREE.PlaneGeometry(2*r,2*r),mat);m.rotation.x=-Math.PI/2;m.position.set(x,(h||0)+0.07,-y);m.renderOrder=5;m.userData.glow=1;S.add(m);list.push(m);return m}
// soffit downlight: small black trim and lens in the soffit, about 0.9 ft out from the wall
function downlight(f,a,eave,k,list){const F=FACE[f];const g=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.06,14),M.black);const l=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.02,14),M.lens);l.position.y=-.035;g.add(t,l);groups.lenses.push(l);
 const o=F.at+F.o*0.9;if(F.ax==='x')g.position.set(o,eave-0.08,-a);else g.position.set(a,eave-0.08,-o);S.add(g);tag(g,k);list.push(g);return g}
// facade: Douglas (W0, W3), the north bump and the garage west face; Channing (S). Corner zone: the two lights at the corner.
const SOFF=EAVE,GSOFF=GEAVE;
for(const [f,a,e] of [['W0',13.5,SOFF],['W3',23.0,SOFF],['W3',37.0,SOFF],['W3',46.6,SOFF],['NB',16.2,SOFF],['GW',53.0,GSOFF],['GW',62.8,GSOFF],['S',14.2,SOFF],['S',22.3,SOFF],['S',32.2,SOFF]]){
 downlight(f,a,e,'lsoff',LSX.facade);faceGlow(f,a,0.2,e-0.15,6,GM.wash,GLOW.facade)}
for(const [f,a] of [['W0',2.4],['S',2.2]]){downlight(f,a,SOFF,'lcorner',LSX.corner);faceGlow(f,a,0.2,SOFF-0.15,6.5,GM.corner,GLOW.corner)}
// front walk: low shielded path lights on the private part of the walk only (property line about x -20 here), staggered
const wc=x=>19.3-(x+5.8)*0.2612;
for(const [x,s] of [[-9,-1],[-13.8,1],[-18.2,-1]]){const y=wc(x)+s*2.6;const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.5,10),M.black);p.position.y=.75;const hd=new THREE.Mesh(new THREE.CylinderGeometry(.34,.18,.14,14),M.black);hd.position.y=1.56;const ln=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.03,14),M.lens);ln.position.y=1.47;g.add(p,hd,ln);groups.lenses.push(ln);
 g.position.set(x,0,-y);S.add(g);tag(g,'lwalk');LSX.walk.push(g);pool(x,y-s*0.9,3.2,0,GM.pool,GLOW.walk)}
// stoop: step lights in the north side face of the steps and landing (not in the treads)
for(const [x,h] of [[1.2,LAND-0.55],[-2.0,2.2],[-3.8,1.1]]){const m=box(x-0.22,x+0.22,21.3,21.36,h-0.09,h+0.05,M.black,'lstep');LSX.walk.push(m);const l=box(x-0.18,x+0.18,21.36,21.37,h-0.07,h-0.02,M.lens,'lstep');LSX.walk.push(l);groups.lenses.push(l);pool(x,22.4,1.6,0,GM.poolS,GLOW.walk)}
// front retaining walls: under-cap lights washing the face down to the grass; planting: low uplights on three shrubs
for(const y of [5,11,27,35,42]){const m=box(-2.27,-2.2,y-0.25,y+0.25,1.08,1.2,M.black,'lwall');LSX.walls.push(m);faceGlow('PW',y,0.02,1.15,2.6,GM.up,GLOW.walls);pool(-2.9,y,1.7,0,GM.poolS,GLOW.walls)}
for(const [x,y,h] of [[-1.3,24,2.6],[-1.2,36,2.5],[-1.4,8,2.5]]){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,.35,10),M.black);b.position.y=1.22;g.add(b);g.position.set(x,0,-y);S.add(g);tag(g,'lup');LSX.walls.push(g);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(3.0,h),GM.up);m.position.set(x+0.6,1.05+h/2,-y);m.rotation.y=-Math.PI/2;m.renderOrder=5;m.userData.glow=1;S.add(m);GLOW.walls.push(m)}
// address: backlit house numbers by the door, and a lit address panel on the mailbox post facing Douglas
{const m=onFace('W3',21.35,23.25,LAND+5.1,LAND+5.85,0.02,GM.wash,'laddr',0.13);m.material=gm(TX_POOL,.7);m.castShadow=false;m.receiveShadow=false;m.userData.glow=1;GLOW.addr.push(m)}
{const tx=labelTex('1501','#151515','#f2ecdf');const pm=new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#000000',roughness:.6});LSX.addrMat=pm;
 const m=box(-6.34,-6.32,22.5,22.9,2.5,2.85,pm,'laddr');LSX.addr.push(m)}
// gates: post-cap lights. The front gate is on the fence, which stands in public space (DDOT); the patio gate is private.
const GATE_F=(()=>{const a=154.45*Math.PI/180;return [C[0]+(RD+15)*Math.cos(a),C[1]+(RD+15)*Math.sin(a)]})();
for(const [x,y,k] of [[GATE_F[0],GATE_F[1],'lgatef'],[37.4,65.4,'lgate']]){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.BoxGeometry(.4,.3,.4),M.black);c.position.y=4.35;const l=new THREE.Mesh(new THREE.BoxGeometry(.3,.03,.3),M.lens);l.position.y=4.19;g.add(c,l);groups.lenses.push(l);g.position.set(x,0,-y);S.add(g);tag(g,k);LSX.gates.push(g);pool(x,y,3,0,GM.pool,GLOW.gates)}
// 15k: side gate light (ADU route), on the hinge post away from lot 38, shielded and aimed down at the latch side; plus glow pools for the 15j east walk path lights. Own toggle.
{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.BoxGeometry(.4,.3,.4),M.black);c.position.y=4.35;const l=new THREE.Mesh(new THREE.BoxGeometry(.3,.03,.3),M.lens);l.position.y=4.19;g.add(c,l);groups.lenses.push(l);g.position.set(38.1,0,14.6);{const po=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,4.2,8),M.black);po.position.y=2.1;g.add(po)}S.add(g);tag(g,'lsgate');LSX.route.push(g);
 pool(39.6,-16.4,3.8,0,GM.pool,GLOW.route);faceGlowLatch:{const m=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.4),GM.wash);m.position.set(40,1.9,18.15);m.renderOrder=5;m.userData.glow=1;S.add(m);GLOW.route.push(m)}
 {const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1.2,10),M.black);p.position.y=.6;const l=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.18,10),M.lens);l.position.y=1.05;g.add(p,l);groups.lenses.push(l);g.position.set(41.7,0,7);S.add(g);tag(g,'lpath');LSX.route.push(g)}
 for(const y of [-7,3,12,21])pool(41.2,y,2.6,0,GM.poolS,GLOW.route)}
// property line (survey 258278, accuracy about 1 ft): Douglas arc R=164.65, Channing line, lot 38 line; public parking tint
{const dash=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/1.2));for(let i=0;i<n;i+=2){const t0=i/n,t1=Math.min(1,(i+1)/n);const p=[a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0],q=[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1];
  const m=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(q[0]-p[0],q[1]-p[1]),0.04,0.16),M.pline);m.position.set((p[0]+q[0])/2,0.06,-(p[1]+q[1])/2);m.rotation.y=Math.atan2(q[1]-p[1],q[0]-p[0]);m.userData.k='pline';S.add(m);LSX.pline.push(m)}};
 const A=arc(RD+15,130,168.8,34);for(let i=0;i<A.length-1;i++)dash(A[i],A[i+1]);dash([-49,-18.2],[42.6,-18.2]);dash([42.6,-18.2],[42.6,85])}   // 15y: at the fence (owner, 12/22)
// state, toggles and apply hook
const LKEY={facade:'lf',corner:'lc',walk:'lw',walls:'lp',addr:'la',gates:'lg',route:'ls'};
window.__land=()=>{const pro=!!CONC[st.c].pro,lit=st.dusk&&pro;
 for(const g in LKEY){const on1=pro&&st[LKEY[g]];LSX[g].forEach(m=>m.visible=on1);GLOW[g].forEach(m=>m.visible=on1&&lit)}
 LSX.pline.forEach(m=>m.visible=!!st.pl);
 M.plate.emissive.set(lit&&st.la?'#3a3328':'#000000');if(LSX.addrMat)LSX.addrMat.emissive.set(lit&&st.la?'#ffe6bf':'#000000')};
for(const k of ['lf','lc','lw','lp','la','lg','ls','pl'])bind('xo_'+k,k);
document.getElementById('xLandDusk').addEventListener('click',()=>{for(const k of ['lf','lc','lw','lp','la','lg','ls'])st[k]=true;st.dusk=true;st.elec=false;if(st.c!=='pro'&&!CONC[st.c].pro)st.c='pro';
 for(const k of ['lf','lc','lw','lp','la','lg','ls','dusk','elec']){const e=document.getElementById('xo_'+k);if(e)e.checked=st[k]}apply();go(phone?'air':'front')});
// ---------- 15u (owner 12/22): black metal front fence, soft patio lights, planting by the ADU window. On with the patios switch ----------
{const U=[],UF=[],UG=[],put=(m,k,l)=>{m.userData.k=k;m.traverse(o=>{if(o.isMesh)o.userData.k=k});S.add(m);l.push(m);return m};
 // front fence: hide the chain-link runs along Douglas and Channing, draw pickets on the same line
 const old=groups.fence.filter(m=>m.userData.k==='fence'&&!(m.position.x>41));const pk=[],HT=3.5;
 const run=pts=>{for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),th=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.round(L/.42);
  for(let j=0;j<n;j++)pk.push([a[0]+(b[0]-a[0])*(j+.5)/n,a[1]+(b[1]-a[1])*(j+.5)/n,th]);
  for(const h of [.45,HT-.06]){const r=new THREE.Mesh(new THREE.BoxGeometry(L,.12,.09),M.black);r.position.set((a[0]+b[0])/2,h,-(a[1]+b[1])/2);r.rotation.y=th;put(r,'ofront',UF)}
  const c=Math.max(1,Math.round(L/8));for(let j=0;j<=c;j++){const q=new THREE.Mesh(new THREE.BoxGeometry(.2,HT+.12,.2),M.black);q.position.set(a[0]+(b[0]-a[0])*j/c,(HT+.12)/2,-(a[1]+(b[1]-a[1])*j/c));q.rotation.y=th;put(q,'ofront',UF)}}};
 run(arc(RD+15,130,153.0,14));run(arc(RD+15,154.45,168.8,9));run([[-49,-18.2],[38.3,-18.2]]);
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,HT-.3,.06),M.black,pk.length),D=new THREE.Object3D();pk.forEach(([x,y,t],i)=>{D.position.set(x,.2+(HT-.3)/2,-y);D.rotation.y=t;D.updateMatrix();im.setMatrixAt(i,D.matrix)});im.frustumCulled=false;put(im,'ofront',UF);
 // the two street gates get the same pickets in place of the mesh
 const pl=[];S.traverse(m=>{if(m.isMesh&&(m.userData.k==='fgate'||m.userData.k==='sgate')&&m.geometry.type==='PlaneGeometry')pl.push(m)});
 pl.forEach(m=>{const w=m.geometry.parameters.width,h=m.geometry.parameters.height,g=new THREE.Group(),n=Math.round(w/.42);g.position.copy(m.position);g.rotation.copy(m.rotation);for(let i=1;i<n;i++){const q=new THREE.Mesh(new THREE.BoxGeometry(.06,h,.06),M.black);q.position.x=-w/2+w*i/n;q.userData.k=m.userData.k;g.add(q)}g.userData.k=m.userData.k;m.parent.add(g);UF.push(g)});
 // soft lights: back patio wall light over the bench, two low lights at the front patio
 put(new THREE.Mesh(new THREE.BoxGeometry(.3,.5,.9),M.black),'opl',U).position.set(34.17,6.6,-54);put(new THREE.Mesh(new THREE.BoxGeometry(.2,.04,.8),M.obulb),'opl',U).position.set(34.17,6.33,-54);
 pool(36.8,54,4,.1,GM.poolS,UG);
 for(const [x,y] of [[-5,1.3],[-20,12.6]]){const q=put(new THREE.Mesh(new THREE.BoxGeometry(.24,1.5,.24),M.black),'opl',U);q.position.set(x,.75,-y);put(new THREE.Mesh(new THREE.BoxGeometry(.26,.1,.26),M.obulb),'opl',U).position.set(x,1.32,-y);pool(x+(x<-10?1.4:-1.4),y,2.8,.1,GM.poolS,UG)}
 for(const x of [2,15,28])pool(x,-7.2,2.4,.1,GM.poolS,UG);
 // grasses beside the ADU escape window well, never in front of it
 const r=rnd(23),bl=[];for(const [x0,x1] of [[2.6,3.6],[11.5,15.3]])for(let x=x0;x<=x1;x+=.95)for(const y of [-1.2,-2.1,-3])for(let k=0;k<16;k++)bl.push([x+r()*.2,y+r()*.2,r()*6.283,.1+r()*.32,2.3+r()*.8]);
 const gi=new THREE.InstancedMesh(new THREE.ConeGeometry(.045,1,4).translate(0,.5,0),new THREE.MeshStandardMaterial({color:'#6f8f45',roughness:1}),bl.length),gd=new THREE.Object3D();gd.rotation.order='YXZ';bl.forEach(([x,y,a,t,h],n)=>{gd.position.set(x,0,-y);gd.rotation.set(t,a,0);gd.scale.set(1,h,1);gd.updateMatrix();gi.setMatrixAt(n,gd.matrix)});gi.frustumCulled=false;put(gi,'oadu',U);
 const wl=new THREE.PointLight('#ffd9a0',0,13,1.5);wl.position.set(35.9,6.1,-54);S.add(wl);
 U.concat(UF).forEach(m=>m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}}));
 const L0=window.__land;window.__land=()=>{L0();const of=!!CONC[st.c].pro&&st.out!==false&&!st.rent;U.forEach(m=>m.visible=of);UG.forEach(m=>m.visible=of&&st.dusk);wl.intensity=of&&st.dusk?LK.point*.4:0;const fo=!!CONC[st.c].pro&&(st.out!==false||!!st.rent);UF.forEach(m=>m.visible=fo&&st.fence);if(fo){old.forEach(m=>m.visible=false);pl.forEach(m=>m.visible=false)}else pl.forEach(m=>m.visible=true)};
 window.__u={pickets:pk,old,pl,blades:bl,wl}}
// ---------- 15v, 15w (owner 12/22): full curb appeal without the patio, one switch, off by default; no gravel circle ----------
{const RL=[],mk=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o||{})),mS=mk('#f3f1ea'),mG=mk('#b9b2a4'),mM=mk('#2a1d15');
 const cyl=(x,y,h0,h1,r,mat,k,r2,n)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r2===undefined?r:r2,r,h1-h0,n||18),mat);m.position.set(x,(h0+h1)/2,-y);S.add(m);return tag(m,k)},ball=(x,y,h,r,mat,k)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mat);m.position.set(x,h,-y);S.add(m);return tag(m,k)};
 grab(()=>{
  for(const [f,a,b,s,h] of [['W3',39.6,45.6,s1,h1],['W3',25.5,34.4,s1,h1],['W0',5,11,s1,h1],['S',24.6,30.3,FF+5.3,FF+6.9],['S',18.9,20.1,FF+3.9,FF+6.9],['S',3.67,9.6,FF+5.3,FF+6.9]])onFace(f,a+.2,b-.2,s+(h-s)*.45,h-.2,.04,mS,'rshade',.12);
  for(const y of [16.75,20.75]){box(2.35,3.15,y-.4,y+.4,FF,FF+1.35,M.black,'rpot');box(2.38,3.12,y-.37,y+.37,FF+1.3,FF+2.15,M.oleaf,'rpot')}
  box(1.2,2.9,17.6,19.9,FF,FF+.05,mk('#4a4038'),'rpot');
  box(-1.6,3.4,21.8,46.5,1.05,1.12,mM,'rmulch');box(-1.6,.5,1,15.6,1.05,1.12,mM,'rmulch');
  const cv=document.createElement('canvas');cv.width=512;cv.height=192;const x2=cv.getContext('2d');x2.fillStyle='#17181a';x2.fillRect(0,0,512,192);x2.fillStyle='#fff';x2.font='600 62px Helvetica,Arial,sans-serif';x2.textAlign='center';x2.textBaseline='middle';x2.fillText('APARTMENT',256,72);x2.fillText('\u2191',256,142);
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.64),new THREE.MeshStandardMaterial({map:tx,roughness:.7}));sg.position.set(35.8,2.7,15.06);S.add(sg);tag(sg,'rsign');
  box(34.9,36.7,-15,-14.9,2.34,3.06,M.black,'rsign');box(35.74,35.86,-14.95,-14.85,0,2.4,M.black,'rsign');
 },RL);
 const L1=window.__land;window.__land=()=>{L1();const pro=!!CONC[st.c].pro,on1=pro&&(!!st.rent||st.out!==false);RL.forEach(m=>m.visible=on1)}}
// ---------- 15x (owner 12/22): the no-patio version after the return-on-cost advice: straight front walk, massed planting, modern garage door, fewer lights ----------
{const XL=[],mk=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o||{})),mM=mk('#2f2119'),mW=mk('#dac8a9',{roughness:.85}),mJ=mk('#806f5a'),D=new THREE.Object3D(),r=rnd(41);
 const inst=(geo,mat,list,k)=>{const im=new THREE.InstancedMesh(geo,mat,list.length),c=new THREE.Color();list.forEach((q,i)=>{D.position.set(q.x,q.h,-q.y);D.rotation.order='YXZ';D.rotation.set(q.t||0,q.a||0,0);D.scale.set(...q.s);D.updateMatrix();im.setMatrixAt(i,D.matrix);im.setColorAt(i,c.set(q.c))});im.frustumCulled=false;im.userData.k=k;im.castShadow=im.receiveShadow=true;S.add(im);return im};
 const G1=['#2f5228','#3a6130','#345a2c','#456d38'],G2=['#7d9a4e','#8ba65a','#6f8c44','#94a861'],leaf=[],blade=[],plume=[],pick=a=>a[r()*a.length|0];
 // clipped evergreen mass: small leaf clusters over a solid core
 const ever=(x0,x1,y0,y1,b,h)=>{box(x0+.18,x1-.18,y0+.18,y1-.18,b,h-.16,M.oleaf,'xplant');const w=x1-x0,d=y1-y0,q=h-b,n=Math.round((w*d+2*(w+d)*q)*9);
  for(let i=0;i<n;i++){const f=r()*(w*d+2*(w+d)*q);let x=x0+r()*w,y=y0+r()*d,z=h-.12;if(f>w*d){z=b+r()*q;if(r()<w/(w+d))y=r()<.5?y0+.12:y1-.12;else x=r()<.5?x0+.12:x1-.12}const s=.2+r()*.12;leaf.push({x,y,h:z,a:r()*6,t:r()*3,s:[s,s*.8,s],c:pick(G1)})}};
 const clump=(x,y,h)=>{for(let i=0;i<46;i++)blade.push({x:x+(r()-.5)*.5,y:y+(r()-.5)*.5,h:.08,a:r()*6.283,t:.06+r()*.42,s:[1,h*(.7+r()*.35),1],c:pick(G2)});for(let i=0;i<6;i++){const a=r()*6.283,t=.04+r()*.16,l=h*1.35;blade.push({x,y,h:.08,a,t,s:[.5,l,.5],c:'#b7a878'});plume.push({x:x+Math.sin(t)*l*Math.sin(a),y:y-Math.sin(t)*l*Math.cos(a),h:.08+Math.cos(t)*l,a,t,s:[.07,.32,.07],c:'#d2c096'})}};
 const bed=(x0,x1,y0,y1)=>{box(x0,x1,y0,y1,.01,.1,mM,'xbed');for(const e of [[x0-.06,x1+.06,y0-.06,y0],[x0-.06,x1+.06,y1,y1+.06],[x0-.06,x0,y0,y1],[x1,x1+.06,y0,y1]])box(...e,0,.24,M.black,'xbed')};
 let tl;grab(()=>{
  // walk: the same route as the stepping stones, about 4 ft wide, large slabs with tight open joints
  {const a=[-5.75,19.3],b=[-34.4,26.57],L=Math.hypot(b[0]-a[0],b[1]-a[1]),th=Math.atan2(b[1]-a[1],b[0]-a[0]),n=8,put=(l,h,w,m,t)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(l,h,w),m);q.position.set(a[0]+(b[0]-a[0])*t,h/2,-(a[1]+(b[1]-a[1])*t));q.rotation.y=th;S.add(q);tag(q,'xwalk')};
   put(L,.08,4.05,mJ,.5);for(let i=0;i<n;i++)put(L/n-.14,.15,4,mW,(i+.5)/n)}
  // garage door: flush dark panels with one column of frosted lites
  onFace('GN',21,30,0,7,.1,M.gdoor,'xgar',.24);for(let i=1;i<4;i++)onFace('GN',21,30,i*1.75-.02,i*1.75+.02,.02,M.black,'xgar',.3);for(let i=0;i<4;i++)onFace('GN',27.6,29.3,i*1.75+.35,i*1.75+1.4,.03,mk('#b9c6cc',{roughness:.25}),'xgar',.3);
  // front planters: low evergreens, kept low in front of the lower-level windows
  for(const [y0,y1,h] of [[1.3,4.2,2],[4.2,10.4,1.4],[10.4,15.4,2]])ever(-1.45,.2,y0,y1,1.1,h);
  for(const [y0,y1,h] of [[22.2,24.6,2],[24.6,34.4,1.4],[34.4,46.2,2]])ever(-1.45,.6,y0,y1,1.1,h);
  // one band of ornamental grass in a steel-edged bed below each planter wall
  for(const [y0,y1] of [[.6,16],[24.2,43.6]]){bed(-5.1,-2.3,y0,y1);const n=Math.round((y1-y0-.8)/1.15);for(let i=0;i<=n;i++)for(const [x,o] of [[-3.05,0],[-4.25,.57]]){const y=y0+.5+i*(y1-y0-1)/n+o;if(y<y1-.35)clump(x,y,1.75)}}
  // Channing side: a low evergreen strip, clear of the escape window well and low at the small window
  bed(11.6,32.6,-2.5,-.1);for(const [x0,x1,h] of [[11.9,24.2,1.7],[24.2,27,.65],[27,32.3,1.7]])ever(x0,x1,-2.2,-.45,.1,h);
  bed(.7,4.5,-2.5,-.1);ever(1,4.2,-2.2,-.45,.1,1.7);
  // one small multi-stem tree at the corner
  bed(-19,-12,-9.4,-2.4);ever(-18.6,-12.4,-9,-2.8,.1,.6);
  const cx=-15.5,cy=-5.9;for(const [tx,ty] of [[-1.3,.9],[1.5,.6],[.1,-1.5]]){const A=new THREE.Vector3(cx,0,-cy),B=new THREE.Vector3(cx+tx,8.5,-(cy+ty)),m=new THREE.Mesh(new THREE.CylinderGeometry(.09,.17,A.distanceTo(B),8),M.trunk);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());S.add(m);tag(m,'xtree')}
  const tr=[];for(const [x,y,h,q] of [[-1.7,1.1,9,2.4],[1.8,.9,9.6,2.5],[.1,-1.8,9.2,2.4],[0,.2,11.4,2.5]])for(let i=0;i<420;i++){const u=r()*2-1,a=r()*6.283,k=q*Math.cbrt(.35+.65*r()),w=Math.sqrt(1-u*u),s=.24+r()*.2;tr.push({x:cx+x+k*w*Math.cos(a),y:cy+y+k*w*Math.sin(a),h:h+k*u*.85,a:r()*6,t:r()*3,s:[s,s*.7,s],c:pick(['#4f7a38','#5c8a42','#466f33','#6a9850'])})}
  const ic=new THREE.IcosahedronGeometry(1,0);inst(ic,mk('#ffffff'),leaf,'xplant');inst(ic,mk('#ffffff'),tr,'xtree');inst(ic,mk('#ffffff'),plume,'xplant');inst(new THREE.ConeGeometry(.045,1,4).translate(0,.5,0),mk('#ffffff'),blade,'xplant');
  const f=box(-17.3,-17,-3.9,-3.6,.1,.55,M.black,'xup');tl=new THREE.SpotLight('#ffd9a0',0,26,.62,.7,1.4);tl.position.set(-17.15,.7,3.75);tl.target.position.set(cx,9.5,-cy);S.add(tl,tl.target);
 },XL);
 const stones=[];S.traverse(m=>{if(m.userData.k==='fwalk')stones.push(m)});const round=groups.plant.filter(m=>m.isMesh),PL=XL.filter(m=>/^x(plant|tree)$/.test(m.userData.k||''));
 const L2=window.__land;window.__land=()=>{L2();const on1=!!CONC[st.c].pro&&!!st.rent;XL.forEach(m=>{if(!m.isLight)m.visible=on1});PL.forEach(m=>m.visible=on1&&st.plant);stones.forEach(m=>m.visible=!on1);tl.intensity=on1&&st.dusk?LK.spot*.8:0;
  if(on1){round.forEach(m=>m.visible=false);for(const g of ['facade','corner','walls','gates']){LSX[g].forEach(m=>m.visible=false);GLOW[g].forEach(m=>m.visible=false)}}};
 window.__x={XL,stones,round,tl}}
// ---------- 15y (owner 12/22): property runs to the fence. Planting border inside the fence, larger front patio, one finished front for both versions ----------
{const YB=[],YP=[],YG=[],r=rnd(77),D=new THREE.Object3D(),mk=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o||{})),mM=mk('#2f2119');
 const inst=(geo,list,k)=>{const im=new THREE.InstancedMesh(geo,mk('#ffffff'),list.length),c=new THREE.Color();list.forEach((q,i)=>{D.position.set(q.x,q.h,-q.y);D.rotation.order='YXZ';D.rotation.set(q.t||0,q.a||0,0);D.scale.set(...q.s);D.updateMatrix();im.setMatrixAt(i,D.matrix);im.setColorAt(i,c.set(q.c))});im.frustumCulled=false;im.userData.k=k;im.castShadow=im.receiveShadow=true;S.add(im)};
 const pick=a=>a[r()*a.length|0],leaf=[],blade=[],plume=[],G1=['#2f5228','#3a6130','#345a2c','#456d38'],G2=['#7d9a4e','#8ba65a','#6f8c44','#94a861'];
 // a run is two edges of points, outer (fence side) and inner, about 3 ft apart
 const run=(O,I)=>{flat([...O,...I.slice().reverse()],.06,mM,'yborder');
  for(let i=0;i<I.length-1;i++){const a=I[i],b=I[i+1],m=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(b[0]-a[0],b[1]-a[1])+.03,.24,.07),M.black);m.position.set((a[0]+b[0])/2,.12,-(a[1]+b[1])/2);m.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);S.add(m);tag(m,'yborder')}
  let left=0;for(let i=0;i<O.length-1;i++){const L=Math.hypot(O[i+1][0]-O[i][0],O[i+1][1]-O[i][1]),at=(t,w)=>[0,1].map(q=>(O[i][q]+(O[i+1][q]-O[i][q])*t)*(1-w)+(I[i][q]+(I[i+1][q]-I[i][q])*t)*w);
   for(let n=0;n<L*17;n++){const t0=r(),pc=at(t0,.5),w=Math.hypot(pc[0]+47.5,pc[1]+18.2)<30?.1+r()*.82:.52+r()*.4,p=at(t0,w),s=.2+r()*.13;leaf.push({x:p[0],y:p[1],h:.12+r()*Math.max(.35,.75-Math.abs(w-.72)*1.6),a:r()*6,t:r()*3,s:[s,s*.8,s],c:pick(G1)})}
   for(;left<L;left+=1.35){const [x,y]=at(left/L,.27);if(Math.hypot(x+47.5,y+18.2)<30)continue;for(let n=0;n<46;n++)blade.push({x:x+(r()-.5)*.5,y:y+(r()-.5)*.5,h:.08,a:r()*6.283,t:.06+r()*.4,s:[1,1.9*(.7+r()*.35),1],c:pick(G2)});
    for(let n=0;n<5;n++){const a=r()*6.283,t=.04+r()*.15,l=2.5;blade.push({x,y,h:.08,a,t,s:[.5,l,.5],c:'#b7a878'});plume.push({x:x+Math.sin(t)*l*Math.sin(a),y:y-Math.sin(t)*l*Math.cos(a),h:.08+Math.cos(t)*l,a,t,s:[.07,.32,.07],c:'#d2c096'})}}left-=L}};
 grab(()=>{run(arc(RD+14.4,131,152,30),arc(RD+11.4,131,152,30));
  const c0=arc(RD+14.4,155.3,168.4,18),c1=arc(RD+11.4,155.3,167.3,18);run([...c0,[-8,-17.6]],[...c1,[-8,-14.6]]);
  const ic=new THREE.IcosahedronGeometry(1,0);inst(ic,leaf,'yplant');inst(ic,plume,'yplant');inst(new THREE.ConeGeometry(.045,1,4).translate(0,.5,0),blade,'yplant')},YB);
 // front patio, about 18 x 13 ft: low seating at the house end, a table for four at the Douglas end
 const seat=(x,y,th,w)=>{const g=new THREE.Group(),b=(sx,sh,sd,px,py,pz,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sh,sd),mat);m.position.set(px,py,pz);g.add(m)};b(w,.12,2.3,0,.78,0,M.owood);b(w-.16,.42,2.05,0,1.05,.08,M.ocush);b(w,1.25,.12,0,1.45,-1.12,M.owood);b(w-.16,.95,.3,0,1.68,-.9,M.ocush);for(const q of [-1,1])b(.12,.78,2,q*(w/2-.2),.39,0,M.black);g.position.set(x,0,-y);g.rotation.y=th;S.add(g);tag(g,'ypatio')};
 const chair=(x,y,th)=>{const g=new THREE.Group(),b=(sx,sh,sd,px,py,pz,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sh,sd),mat);m.position.set(px,py,pz);g.add(m)};b(1.5,.12,1.5,0,1.5,0,M.black);b(1.5,1.1,.1,0,2.2,-.7,M.black);for(const p of [-.65,.65])for(const q of [-.65,.65])b(.09,1.5,.09,p,.75,q,M.black);g.position.set(x,0,-y);g.rotation.y=th;S.add(g);tag(g,'ypatio')};
 grab(()=>{const X0=-23.9,X1=-5.9,Y0=1.6,Y1=14.4,nx=5,ny=4,g=.22,w=(X1-X0-g*(nx+1))/nx,d=(Y1-Y0-g*(ny+1))/ny;box(X0,X1,Y0,Y1,0,.075,M.ojoint,'ypave');
  {const n=6,h=(Y1-Y0-.12*(n+1))/n,L=4.4;for(let b=0;b<n;b++){const y=Y0+.12+b*(h+.12);for(let x=X0+.12-(b%2?L/2:0);x<X1-.2;x+=L+.12){const p=Math.max(x,X0+.12),q=Math.min(x+L,X1-.12);if(q-p>.3)box(p,q,y,y+h,.02,.13,M.oslab,'ypave')}}}
  box(-14.1,-10.9,14.65,16.4,.02,.13,M.oslab,'ypave');box(-14.1,-10.9,16.65,18.3,.02,.13,M.oslab,'ypave');
  const mF=new THREE.MeshStandardMaterial({color:'#2b2d30',roughness:.6,metalness:.3}),mT=new THREE.MeshStandardMaterial({color:'#c9b08a',roughness:.8}),mV=new THREE.MeshStandardMaterial({color:'#efe6d4',roughness:.95,side:THREE.DoubleSide});
  // two lounge chairs with a small side table, backs to the house, metal frames, no loose cushions
  const lounge=(x,y,th)=>{const g=new THREE.Group(),b=(sx,sh,sd,px,py,pz,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sh,sd),mat);m.position.set(px,py,pz);g.add(m);return m};b(2.1,.14,2,0,1.15,.1,mF);const k=b(2.1,1.6,.12,0,1.95,-.98,mF);k.rotation.x=-.22;for(const q of [-1,1]){b(.12,.12,2.2,q*1.12,1.75,0,mT);b(.1,1.75,.1,q*1.12,.87,.95,mF);b(.1,1.75,.1,q*1.12,.87,-.95,mF)}g.position.set(x,0,-y);g.rotation.y=th;S.add(g);tag(g,'ypatio')};
  lounge(-10.6,5.3,-Math.PI/2);lounge(-10.6,10.7,-Math.PI/2);{const t=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.1,20),mT);t.position.set(-10.8,1.5,-8);S.add(t);tag(t,'ypatio');box(-10.88,-10.72,7.92,8.08,.1,1.45,mF,'ypatio')}
  box(-21.4,-17.6,6.6,9.4,2.35,2.5,mT,'ypatio');for(const x of [-21.1,-17.9])for(const y of [6.9,9.1])box(x-.08,x+.08,y-.08,y+.08,.1,2.35,mF,'ypatio');
  // umbrella over the table, about 8 ft, pole through the table into a sleeve set in the paving
  {const u=new THREE.Mesh(new THREE.ConeGeometry(4,1.35,8,1,true),mV);u.position.set(-19.5,8.35,-8);S.add(u);tag(u,'zumb');const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,9.1,10),mF);p.position.set(-19.5,4.6,-8);S.add(p);tag(p,'zumb')}
  for(const x of [-20.5,-18.5]){chair(x,5.6,Math.PI);chair(x,10.4,0)}
  for(const [x,y] of [[-24.3,15.1],[-9.2,.7]]){box(x-.12,x+.12,y-.12,y+.12,0,1.5,M.black,'ypatio');box(x-.13,x+.13,y-.13,y+.13,1.27,1.37,M.obulb,'ypatio');pool(x+(x<-15?1.4:0),y+(x<-15?-1:1),2.8,.1,GM.poolS,YG)}},YP);
 const G0=new Set(YG);for(let i=YP.length;i--;)if(G0.has(YP[i]))YP.splice(i,1);
 // the 15t front patio, its hedge, tree and lights, and the 15u grasses by the well, give way to these
 const old=[...OUTF,...S.children].filter((m,i,a)=>a.indexOf(m)===i&&(/^(opave|ochair|ohedge|otree|oadu)$/.test(m.userData.k||'')||(/^(opot|opl)$/.test(m.userData.k||'')&&m.position.x<0)||(m.userData.k==='opath'&&m.position.x<-10&&-m.position.z>13))),ek=o=>{let k='';o.traverse(m=>{k=k||m.userData.k||''});return k};
 for(const m of S.children)if(!old.includes(m)&&/^(ochair|otree)$/.test(ek(m)))old.push(m);
 const op=S.children.filter(m=>m.userData.glow&&Math.abs(m.position.y-.17)<.02&&m.position.x<0&&!G0.has(m));
 const X=window.__x,LT=new Set(['xup']);
 const L3=window.__land;window.__land=()=>{L3();const pro=!!CONC[st.c].pro,pat=pro&&st.out!==false&&!st.rent,both=pro&&(!!st.rent||st.out!==false);
  X.XL.forEach(m=>{if(!m.isLight&&!LT.has(m.userData.k))m.visible=both&&(st.plant||!/^x(plant|tree)$/.test(m.userData.k||''))});X.stones.forEach(m=>m.visible=!both);if(both)X.round.forEach(m=>m.visible=false);
  YB.forEach(m=>m.visible=both&&(st.plant||m.userData.k!=='yplant'));YP.forEach(m=>m.visible=pat);YG.forEach(m=>m.visible=pat&&st.dusk);old.forEach(m=>m.visible=false);op.forEach(m=>m.visible=false);
  if(both)LSX.walls.forEach(m=>{if(ek(m)==='lup')m.visible=false})};
 window.__y={YB,YP,old,op}}
// ---------- 15z (owner 12/23): two phases. Phase 1 is the finished landscape with the patio anticipated; phase 2 adds the patio, six seats and an umbrella ----------
{const ZS=[],ZG=[],r=rnd(91),D=new THREE.Object3D(),mk=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o||{})),mM=mk('#2f2119'),pick=a=>a[r()*a.length|0],G=['#6d8f5a','#7b9c62','#5f8350','#86a56c'],blade=[],plume=[];
 const inst=(geo,list,k)=>{const im=new THREE.InstancedMesh(geo,mk('#ffffff'),list.length),c=new THREE.Color();list.forEach((q,i)=>{D.position.set(q.x,q.h,-q.y);D.rotation.order='YXZ';D.rotation.set(q.t||0,q.a||0,0);D.scale.set(...q.s);D.updateMatrix();im.setMatrixAt(i,D.matrix);im.setColorAt(i,c.set(q.c))});im.frustumCulled=false;im.userData.k=k;im.castShadow=im.receiveShadow=true;S.add(im)};
 // tall upright switchgrass, two sides of the patio spot, planted in phase 1 outside the patio footprint; drawn at a mature 5 ft
 const tall=(x,y)=>{for(let i=0;i<90;i++)blade.push({x:x+(r()-.5)*.9,y:y+(r()-.5)*.9,h:.08,a:r()*6.283,t:.02+r()*.16,s:[1.15,4.2*(.72+r()*.3),1.15],c:pick(G)});for(let i=0;i<14;i++){const a=r()*6.283,t=.03+r()*.13,l=4.3+r()*.45,o=(r()-.5)*.6;blade.push({x:x+o,y,h:.08,a,t,s:[.5,l,.5],c:'#b0a578'});plume.push({x:x+o+Math.sin(t)*l*Math.sin(a),y:y-Math.sin(t)*l*Math.cos(a),h:.08+Math.cos(t)*l,a,t,s:[.12,.34,.12],c:'#cdbb93'})}};
 const L=[[-27.7,-25.1,-1.3,11.6],[-25.1,-10,-1.3,1]],low=[];   // owner 12/23: break up the mass, so grasses stand in groups with low plants between
 grab(()=>{for(const [a,b,c,d] of L)box(a,b,c,d,.01,.1,mM,'zscreen');
  for(const [a,b,c,d] of [[-27.76,-27.7,-1.36,11.66],[-27.76,-25.04,11.6,11.66],[-25.1,-25.04,1,11.6],[-25.1,-9.94,1,1.06],[-10,-9.94,-1.3,1],[-27.7,-9.94,-1.36,-1.3]])box(a,b,c,d,0,.24,M.black,'zscreen');
  for(const y of [-.2,1.6,6.1,7.9])tall(-26.4+(r()-.5)*.3,y);for(const x of [-21.6,-19.8,-14.3,-12.5])tall(x,-.15);
  const fill=(a,b,c,d)=>{const n=Math.round((b-a)*(d-c)*11);for(let i=0;i<n;i++){const s=.2+r()*.13;low.push({x:a+r()*(b-a),y:c+r()*(d-c),h:.15+r()*.6,a:r()*6,t:r()*3,s:[s,s*.8,s],c:pick(['#2f5228','#3a6130','#345a2c','#456d38'])})}};
  fill(-27.4,-25.4,2.7,5);fill(-27.4,-25.4,9,11.3);fill(-25.3,-22.7,-1,.7);fill(-18.7,-15.4,-1,.7);fill(-11.4,-10.3,-1,.7);
  const ic=new THREE.IcosahedronGeometry(1,0);inst(ic,plume,'zgrass');inst(ic,low,'zgrass');inst(new THREE.ConeGeometry(.045,1,4).translate(0,.5,0),blade,'zgrass')},ZS);
 // guide for phase 1: patio outline, conduit route and umbrella sleeve, all suggestions
 const mO=new THREE.MeshBasicMaterial({color:'#ffffff'}),mC=new THREE.MeshBasicMaterial({color:'#ff7a1a'}),mU=new THREE.MeshBasicMaterial({color:'#1f5fe0'}),mD=new THREE.MeshBasicMaterial({color:'#27d3e6'});
 const dash=(a,b,m,w,s)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/s));for(let i=0;i<n;i++){const t=(i+.32)/n,q=new THREE.Mesh(new THREE.BoxGeometry(l/n*.64,.05,w),m);q.position.set(a[0]+(b[0]-a[0])*t,.2,-(a[1]+(b[1]-a[1])*t));q.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);q.userData.k='zguide';S.add(q)}};
 grab(()=>{const P=[[-23.9,1.6],[-5.9,1.6],[-5.9,14.4],[-23.9,14.4]];P.forEach((p,i)=>dash(p,P[(i+1)%4],mO,.22,1.5));
  const R=[[-2.2,23.2],[-6.6,23.2],[-6.6,15.1],[-24.3,15.1]];for(let i=0;i<3;i++)dash(R[i],R[i+1],mC,.24,1);dash([-6.6,15.1],[-6.6,.7],mC,.24,1);dash([-6.6,.7],[-9.2,.7],mC,.24,1);
  for(const [a,b] of [[[-9.5,4],[-14,8]],[[-15,9],[-19.5,13]]]){dash(a,b,mD,.2,.9);const c=new THREE.Mesh(new THREE.ConeGeometry(.45,1.1,4),mD);c.position.set(b[0],.24,-b[1]);c.rotation.order='YXZ';c.rotation.set(0,Math.atan2(b[1]-a[1],b[0]-a[0]),-Math.PI/2);c.userData.k='zguide';S.add(c)}
  const u=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.08,20),mU);u.position.set(-19.5,.22,-8);u.userData.k='zguide';S.add(u)},ZG);
 const L4=window.__land;window.__land=()=>{L4();const pro=!!CONC[st.c].pro,both=pro&&(!!st.rent||st.out!==false);ZS.forEach(m=>m.visible=both&&(st.plant||m.userData.k!=='zgrass'));ZG.forEach(m=>m.visible=pro&&!!st.rent&&!!st.guide)};
 window.__z={ZS,ZG,blade}}
// ---------- 23a (owner 12/23): a black 2024 Model Y size car in the driveway; the wall connector moved to the garage side wall, behind the corner gate ----------
{const CR=[],CB=[],CX=26.3,RY=67.7,LEN=15.58,WID=6.3;   // Tesla manual: 187 in long, 75.6 in wide without mirrors, 64 in high. Plain shape, no badge
 const paint=new THREE.MeshStandardMaterial({color:'#24272c',roughness:.32,metalness:.05}),glass=new THREE.MeshStandardMaterial({color:'#4b5966',roughness:.18,metalness:.05}),tire=new THREE.MeshStandardMaterial({color:'#0c0c0d',roughness:.95}),rim=new THREE.MeshStandardMaterial({color:'#8b9096',roughness:.45,metalness:.1}),red=new THREE.MeshStandardMaterial({color:'#8e1518',roughness:.4}),wht=new THREE.MeshStandardMaterial({color:'#e9eef2',roughness:.3}),blk=new THREE.MeshStandardMaterial({color:'#1b1c1e',roughness:.7});
 const car=new THREE.Group(),W1=3.23,W2=12.71,WR=1.17;
 const ext=(sh,w,b,mat)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:4,curveSegments:16});g.translate(0,0,-(w-2*b)/2);const m=new THREE.Mesh(g,mat);car.add(m);return m};
 {const s=new THREE.Shape();s.moveTo(.35,.85);s.quadraticCurveTo(0,1.3,.02,2.1);s.quadraticCurveTo(.05,3,.45,3.6);s.lineTo(2,3.52);s.lineTo(11.2,3.4);s.quadraticCurveTo(14.2,3.1,15.05,2.6);s.quadraticCurveTo(15.6,2.1,15.56,1.5);s.quadraticCurveTo(15.5,.95,15.1,.75);
  const A=WR+.16;s.lineTo(W2+A,.75);s.absarc(W2,1.17,A,-.33,Math.PI+.33,false);s.lineTo(W1+A,.75);s.absarc(W1,1.17,A,-.33,Math.PI+.33,false);s.lineTo(.35,.85);ext(s,WID,.22,paint)}
 {const s=new THREE.Shape();s.moveTo(.6,3.4);s.quadraticCurveTo(1.7,4.5,3.4,4.95);s.quadraticCurveTo(5.6,5.36,7.2,5.33);s.quadraticCurveTo(8.9,5.2,11.9,3.3);s.lineTo(.6,3.4);const m=ext(s,5.7,.12,glass),p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*(1-.24*Math.max(0,p.getY(i)-3.3)/2.03));m.geometry.computeVertexNormals()}
 for(const z of [-1,1]){for(const u of [W1,W2]){const t=new THREE.Mesh(new THREE.CylinderGeometry(WR,WR,.8,28),tire);t.rotation.x=Math.PI/2;t.position.set(u,WR,z*(WID/2-.44));car.add(t);const r=new THREE.Mesh(new THREE.CylinderGeometry(.78,.78,.84,10),rim);r.rotation.x=Math.PI/2;r.position.copy(t.position);car.add(r)}
  const bx=(l,h,w,u,v,d,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(l,h,w),m);q.position.set(u,v,d);car.add(q);return q};
  bx(.5,.36,.62,10,3.55,z*(WID/2+.12),paint);bx(.16,.2,1.5,.13,3,z*1.95,red);const h=bx(.5,.16,1.15,15.02,2.5,z*2.25,wht);h.rotation.y=z*.42;h.rotation.z=-.45;
  for(const u of [5.1,8.3])bx(.55,.07,.05,u,3.02,z*(WID/2+.005),blk);for(const u of [4.4,7.6])bx(.025,2.1,.02,u,2.3,z*(WID/2+.004),blk)}
 // pillars in body color, so the windows read as windows
 for(const z of [-1,1])for(const [u,t] of [[3.1,.55],[6.6,0],[10.1,-.98]]){const q=new THREE.Mesh(new THREE.BoxGeometry(.16,t?1.75:1.9,.08),paint);q.position.set(u,4.25,z*2.56);q.rotation.x=-z*.31;q.rotation.z=t?-t*1:0;if(u!==10.1)car.add(q)}
 car.position.set(CX,0,-RY);car.rotation.y=Math.PI/2;S.add(car);tag(car,'car');CR.push(car);
 // cable: down the wall, under the gate, behind the car, up to the port at the left rear (backed in, so the left side faces Douglas)
 const P=[[34.3,61.95,3.1],[34.45,62.5,1.5],[34.6,63.6,.32],[34.65,65,.13],[34.6,66,.12],[33.6,66.6,.12],[29,66.65,.12],[23.6,66.65,.13],[22.75,67.2,.6],[22.7,68.2,2.5],[23.08,68.65,3.15]],cv=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[2],-p[1])),false,'centripetal'),len=cv.getLength();
 const c=new THREE.Mesh(new THREE.TubeGeometry(cv,120,.04,7),blk);{const p=c.geometry.attributes.position;let lo=9;for(let i=0;i<p.count;i++)lo=Math.min(lo,p.getY(i));if(lo<.06)for(let i=0;i<p.count;i++)if(p.getY(i)<.3)p.setY(i,Math.max(p.getY(i),.06))}S.add(c);tag(c,'cable');CB.push(c);const pl=new THREE.Mesh(new THREE.BoxGeometry(.4,.2,.16),blk);pl.position.set(22.98,3.15,-68.65);S.add(pl);tag(pl,'cable');CB.push(pl);
 // same charger, car pulled in nose first: port ends up at the far end
 const N=[P[0],P[1],P[2],P[3],P[4],[30.1,81.8,.12],[29.95,82.35,2.2],[29.45,82.35,3.15]],nose=new THREE.CatmullRomCurve3(N.map(p=>new THREE.Vector3(p[0],p[2],-p[1])),false,'centripetal').getLength();
 const coil=TS.children.filter(m=>m.userData.coil);
 const L5=window.__land;window.__land=()=>{L5();const pro=!!CONC[st.c].pro,on1=pro&&!!st.car,plug=on1&&!!st.elec;CR.forEach(m=>m.visible=on1);CB.forEach(m=>m.visible=plug);coil.forEach(m=>m.visible=!plug)};
 window.__car={car,len,nose,rear:RY,cx:CX}}
// ---------- 24a (owner 12/24): roof drainage concept, its own switch, off by default. Routes are suggestions: the ground is drawn flat and grades are not measured ----------
{const DR=[],mB=c=>new THREE.MeshBasicMaterial({color:c}),mP=mB('#2f86f0'),mO=mB('#ffffff'),mA=mB('#25d0e8'),mD=mB('#d63fd0'),mG=new THREE.MeshStandardMaterial({color:'#5d7f4a',roughness:1}),mR=mB('#8fe06a');
 const seg=(a,b,m,w,h,k)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=new THREE.Mesh(new THREE.BoxGeometry(l+w*.5,.06,w),m);q.position.set((a[0]+b[0])/2,h,-(a[1]+b[1])/2);q.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);q.userData.k=k;S.add(q)};
 const disc=(x,y,r,h,m,k)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.07,24),m);q.position.set(x,h,-y);q.userData.k=k;S.add(q);return q};
 const head=(x,y,h,dx,dy,m,k,s)=>{const q=new THREE.Mesh(new THREE.ConeGeometry(.42*s,1.1*s,4),m);q.position.set(x,h,-y);q.rotation.order='YXZ';q.rotation.set(0,Math.atan2(dy,dx),-Math.PI/2);q.userData.k=k;S.add(q)};
 // buried pipe from each downspout to a lawn outlet
 const PIPES=[[[.35,-.15],[-2.2,-4],[-6,-12]],[[34,-.2],[33.2,-3.2],[29.5,-11.5]],[[3.25,47.45],[-2.6,47.4],[-9.2,41.4]],[[17.3,65.5],[13,66.6],[7.5,66]]];
 grab(()=>{for(const p of PIPES){for(let i=0;i<p.length-1;i++)seg(p[i],p[i+1],mP,.3,.27,'dpipe');const e=p[p.length-1],f=p[p.length-2],l=Math.hypot(e[0]-f[0],e[1]-f[1]);disc(e[0],e[1],.95,.2,mO,'dout');disc(e[0],e[1],.68,.24,mP,'dout');head(f[0]+(e[0]-f[0])*.55,f[1]+(e[1]-f[1])*.55,.33,(e[0]-f[0])/l,(e[1]-f[1])/l,mP,'dpipe',1.1);disc(p[0][0],p[0][1],.42,.3,mA,'dpipe')}
  // gutter slope, drawn above the gutter lip: [from, to, height]
  for(const [a,b,h] of [[[35.7,23],[35.7,1],12.25],[[35.7,23],[35.7,45],12.25],[[35.7,48],[35.7,65.5],9.25],[[34,67.1],[18,67.1],9.25],[[17,-1.7],[2,-1.7],12.25],[[17,-1.7],[32.5,-1.7],12.25],[[-1.2,23],[-1.2,1],12.25],[[-1.2,24],[-1.2,45],12.25]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];seg([a[0]+u[0]*.8,a[1]+u[1]*.8],b,mA,.22,h,'dslope');head(b[0],b[1],h+.05,u[0],u[1],mA,'dslope',1.5);head((a[0]+b[0])/2,(a[1]+b[1])/2,h+.05,u[0],u[1],mA,'dslope',1.2)}
  // drains the roof system must not feed: ADU stairwell and escape window well
  for(const [x,y,b] of [[36.3,34.2,LOW],[7.55,-1.7,-2.2]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,3.6-b,8),mD);q.position.set(x,(3.6+b)/2,-y);q.userData.k='dmark';S.add(q);const s=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),mD);s.position.set(x,3.8,-y);s.userData.k='dmark';S.add(s)}
  // possible rain garden at the Douglas side outlet
  {const g=disc(-13.6,37.4,1,.05,mG,'dgarden');g.scale.set(4.2,1,3);const n=26;for(let i=0;i<n;i++){const a=i/n*6.283,c=(i+.55)/n*6.283;seg([-13.6+4.2*Math.cos(a),37.4+3*Math.sin(a)],[-13.6+4.2*Math.cos(c),37.4+3*Math.sin(c)],mR,.16,.14,'dgarden')}}
 },DR);
 // proposed downspouts: the side yard one and the garage corner one by the charger go away; the high gutter drops to the garage gutter instead
 const LD=[];grab(()=>{box(35.57,35.83,46.95,47.21,GEAVE-.2,EAVE-.4,M.trim,'gutter')},LD);
 const L6=window.__land;window.__land=()=>{L6();const pro=!!CONC[st.c].pro;DSOLD.forEach(m=>m.visible=!pro);LD.forEach(m=>m.visible=pro);DR.forEach(m=>m.visible=pro&&!!st.drain)};
 window.__drain={DR,PIPES,DSOLD,LD}}
// ---------- 24b (owner 12/24): the patio beside the garage as a second option, its own switch, off by default. The corner then stays open lawn. Sizes and positions are suggestions ----------
{const GP=[],GG=[],GL=[],GB=[],DB=[],r=rnd(131),D=new THREE.Object3D(),mk=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o||{})),pick=a=>a[r()*a.length|0];
 const mM=mk('#2f2119'),mF=mk('#2b2d30',{roughness:.6,metalness:.3}),mT=mk('#c9b08a',{roughness:.8}),PT=[3,17,52.6,64.6],BEDS=[[0,2.7,54.9,67.1],[2.7,12.9,64.9,67.1],[0,2.7,49,51.9]],STONES=[];
 const inst=(geo,list,k)=>{const im=new THREE.InstancedMesh(geo,mk('#ffffff'),list.length),c=new THREE.Color();list.forEach((q,i)=>{D.position.set(q.x,q.h,-q.y);D.rotation.order='YXZ';D.rotation.set(q.t||0,q.a||0,0);D.scale.set(...q.s);D.updateMatrix();im.setMatrixAt(i,D.matrix);im.setColorAt(i,c.set(q.c))});im.frustumCulled=false;im.userData.k=k;im.castShadow=im.receiveShadow=true;S.add(im)};
 const [X0,X1,Y0,Y1]=PT;
 grab(()=>{box(X0,X1,Y0,Y1,0,.075,M.ojoint,'gpave');
  {const n=6,h=(Y1-Y0-.12*(n+1))/n,L=4.4;for(let b=0;b<n;b++){const y=Y0+.12+b*(h+.12);for(let x=X0+.12-(b%2?L/2:0);x<X1-.2;x+=L+.12){const p=Math.max(x,X0+.12),q=Math.min(x+L,X1-.12);if(q-p>.3)box(p,q,y,y+h,.02,.13,M.oslab,'gpave')}}}
  // stepping stones: from the front walk, and a short run to the driveway
  const st1=(x,y)=>{STONES.push([x,y]);box(x-.8,x+.8,y-.65,y+.65,.02,.12,M.oslab,'gstone')};
  // 24d: the path from the front walk: slabs about 31 x 22 in, gravel up to the house bed, black steel edge on the lawn side
  {const cv=new THREE.CatmullRomCurve3([[-6.85,21.8],[-6.85,43.2],[-6.3,45.6],[-4.6,48.6],[-2.6,51.6],[-1,53],[.4,53.4],[2.95,53.4]].map(p=>new THREE.Vector3(p[0],0,p[1])),false,'catmullrom',.25),N=120,q=[...Array(N+1)].map((_,i)=>[cv.getPointAt(i/N),cv.getTangentAt(i/N)]),len=cv.getLength();
   const w=i=>1.7-.28*Math.max(0,Math.min(1,(i/N-.8)/.12)),off=(i,d)=>[q[i][0].x+q[i][1].z*d,q[i][0].z-q[i][1].x*d];
   const surf=(pts,ix,h,m,k)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flatMap(p=>[p[0],h,-p[1]]),3));g.setIndex(ix);g.computeVertexNormals();const s=new THREE.Mesh(g,m);s.receiveShadow=true;s.userData.k=k;S.add(s)};
   const strip=(a,b)=>{const p=[],ix=[];for(let i=0;i<=N;i++)p.push(off(i,a(i)),off(i,b(i)));for(let i=0;i<N;i++){const j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}return [p,ix]};
   const mG=mk('#a89b84',{side:THREE.DoubleSide}),mE=mk('#15171a',{side:THREE.DoubleSide});
   surf(...strip(i=>-w(i),w),.06,mG,'ggravel');surf(...strip(i=>-w(i)-.07,i=>-w(i)),.16,mE,'ggravel');
   const T=[[-5.1,43.66],[-2.25,43.66],[-2.25,47.15],[3.3,47.15],[2.7,48.92],[-.06,48.92],[-.06,51.9],[-2,50.6],[-4.4,47.2]];surf(T,THREE.ShapeUtils.triangulateShape(T.map(p=>new THREE.Vector2(...p)),[]).flat(),.05,mG,'ggravel');
   const L=[],C=['#b5a78f','#c6b89f','#9d917c','#d1c6b1','#8c8373'],peb=(x,y)=>{const s=.075*(.6+r()*.8);L.push({x,y,h:.085,a:r()*6,s:[s,s*.6,s*(.7+r()*.6)],c:pick(C)})};
   for(let k=0;k<5200;k++){const i=r()*N|0,p=off(i,(r()*2-1)*(w(i)-.06));peb(p[0],p[1])}
   for(let k=0;k<2400;k++){const x=-5.05+r()*7.7,y=43.8+r()*5.1;if(x>-2.35&&y<47.25||x<-4.6&&y>46.5||x>-.1&&y>48.85)continue;peb(x,y)}
   inst(new THREE.OctahedronGeometry(1,0),L,'ggravel');S.children[S.children.length-1].castShadow=false;
   for(let s=.95;s<len-2.2;s+=2.25){const p=cv.getPointAt(s/len),t=cv.getTangentAt(s/len),b=new THREE.Mesh(new THREE.BoxGeometry(2.6,.11,1.85),M.oslab);b.position.set(p.x,.105,-p.z);b.rotation.y=-Math.atan2(t.x,t.z);b.castShadow=b.receiveShadow=true;b.userData.k='gstone';S.add(b);STONES.push([p.x,p.z])}}
  st1(14.8,65.7);st1(16.4,67.4);
  // a table for four, metal frames, no loose cushions; 24c adds an umbrella, about 8 ft, for the summer sun
  const cx=10,cy=58.6,chair=(x,y,th)=>{const g=new THREE.Group(),b=(sx,sh,sd,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sh,sd),mF);m.position.set(px,py,pz);g.add(m)};b(1.5,.12,1.5,0,1.5,0);b(1.5,1.1,.1,0,2.2,-.7);for(const p of [-.65,.65])for(const q of [-.65,.65])b(.09,1.5,.09,p,.75,q);g.position.set(x,0,-y);g.rotation.y=th;S.add(g);tag(g,'gpatio')};
  box(cx-1.9,cx+1.9,cy-1.4,cy+1.4,2.35,2.5,mT,'gpatio');for(const a of [-1.6,1.6])for(const b of [-1.1,1.1])box(cx+a-.08,cx+a+.08,cy+b-.08,cy+b+.08,.1,2.35,mF,'gpatio');
  for(const a of [-1,1]){chair(cx+a,cy-2.4,Math.PI);chair(cx+a,cy+2.4,0)}
  {const u=new THREE.Mesh(new THREE.ConeGeometry(4,1.35,8,1,true),mk('#efe6d4',{side:THREE.DoubleSide}));u.position.set(cx,8.35,-cy);S.add(u);tag(u,'gumb');const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,9.1,10),mF);p.position.set(cx,4.6,-cy);S.add(p);tag(p,'gumb')}
  for(const [x,y] of [[3.2,51.95],[13.3,64.75]]){box(x-.12,x+.12,y-.12,y+.12,0,1.5,M.black,'gpatio');box(x-.13,x+.13,y-.13,y+.13,1.27,1.37,M.obulb,'gpatio');pool(x+.9,y-(y>60?1.2:-.6),2.8,.1,GM.poolS,GL)}
 },GP);
 {const s=new Set(GL);for(let i=GP.length;i--;)if(s.has(GP[i]))GP.splice(i,1)}
 // 24c: clipped evergreen hedge about 5 ft tall, on the Douglas and driveway sides, with a 3 ft way in
 grab(()=>{const leaf=[],G=['#2f5228','#3a6130','#345a2c','#456d38','#4d7540'],HT=5,core=mk('#26431f');
  for(const [a,b,c,d] of BEDS){box(a,b,c,d,.01,.1,mM,'gbed');box(a+.3,b-.3,c+.2,d-.2,.1,HT-.2,core,'ggrass');
   for(const [p,q,u,v] of [[a-.06,a,c-.06,d+.06],[b,b+.06,c-.06,d+.06],[a,b,c-.06,c],[a,b,d,d+.06]])if(!BEDS.some(z=>z[0]<(p+q)/2&&z[1]>(p+q)/2&&z[2]<(u+v)/2&&z[3]>(u+v)/2)&&!(p===2.7&&d>60))box(p,q,u,v,0,.24,M.black,'gbed');
   const W=b-a-.5,L=d-c-.3,put=(x,y,h)=>{const s=.17+r()*.12;leaf.push({x,y,h,a:r()*6,t:r()*3,s:[s,s*.85,s],c:pick(G)})};
   for(let i=0,n=Math.round(2*(W+L)*HT*7);i<n;i++){const t=r()*2*(W+L),h=.2+r()*(HT-.35);if(t<L)put(a+.25,c+.15+t,h);else if(t<2*L)put(b-.25,c+.15+t-L,h);else if(t<2*L+W)put(a+.25+t-2*L,c+.15,h);else put(a+.25+t-2*L-W,d-.15,h)}
   for(let i=0,n=Math.round(W*L*10);i<n;i++)put(a+.25+r()*W,c+.15+r()*L,HT-.18+r()*.1)}
  inst(new THREE.IcosahedronGeometry(1,0),leaf,'ggrass')},GB);
 // phase 1 guide for this spot: outline, and drainage away from both walls
 grab(()=>{const mO=new THREE.MeshBasicMaterial({color:'#ffffff'}),mD=new THREE.MeshBasicMaterial({color:'#27d3e6'}),dash=(a,b,m,w,s)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/s));for(let i=0;i<n;i++){const t=(i+.32)/n,q=new THREE.Mesh(new THREE.BoxGeometry(l/n*.64,.05,w),m);q.position.set(a[0]+(b[0]-a[0])*t+(b[0]-a[0])/n*.16,.2,-(a[1]+(b[1]-a[1])*t+(b[1]-a[1])/n*.16));q.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);q.userData.k='gguide';S.add(q)}};
  const P=[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]];P.forEach((p,i)=>dash(p,P[(i+1)%4],mO,.22,1.5));
  for(const [a,b] of [[[14.5,54.5],[9.5,59]],[[9.5,59],[5,63]]]){dash(a,b,mD,.2,.9);const c=new THREE.Mesh(new THREE.ConeGeometry(.45,1.1,4),mD);c.position.set(b[0],.24,-b[1]);c.rotation.order='YXZ';c.rotation.set(0,Math.atan2(b[1]-a[1],b[0]-a[0]),-Math.PI/2);c.userData.k='gguide';S.add(c)}},GG);
 // roof drainage with this option: the garage pipe goes past the patio to the lawn by the driveway instead
 const PB=[[17.3,65.5],[12.6,68.2],[9.2,75]],mP=new THREE.MeshBasicMaterial({color:'#2f86f0'}),mW=new THREE.MeshBasicMaterial({color:'#ffffff'});
 grab(()=>{for(let i=0;i<2;i++){const a=PB[i],b=PB[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=new THREE.Mesh(new THREE.BoxGeometry(l+.15,.06,.3),mP);q.position.set((a[0]+b[0])/2,.27,-(a[1]+b[1])/2);q.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);q.userData.k='dpipe';S.add(q)}
  for(const [R,h,m] of [[.95,.2,mW],[.68,.24,mP]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(R,R,.07,24),m);q.position.set(PB[2][0],h,-PB[2][1]);q.userData.k='dout';S.add(q)}},DB);
 const DA=window.__drain.DR.filter(m=>/^d(pipe|out)$/.test(m.userData.k)&&m.position.x>5&&m.position.x<17.2&&-m.position.z>60);
 const DA2=window.__drain.DR.filter(m=>/^d(pipe|out)$/.test(m.userData.k)&&m.position.x<2.5&&-m.position.z>40&&-m.position.z<49),PB2=[[3.25,47.45],[-2.6,47.4],[-10.9,43.2]],DB2=[];
 grab(()=>{for(let i=0;i<2;i++){const a=PB2[i],b=PB2[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=new THREE.Mesh(new THREE.BoxGeometry(l+.15,.06,.3),mP);q.position.set((a[0]+b[0])/2,.27,-(a[1]+b[1])/2);q.rotation.y=Math.atan2(b[1]-a[1],b[0]-a[0]);q.userData.k='dpipe';S.add(q)}
  for(const [R,h,m] of [[.95,.2,mW],[.68,.24,mP]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(R,R,.07,24),m);q.position.set(PB2[2][0],h,-PB2[2][1]);q.userData.k='dout';S.add(q)}},DB2);
 const MB=[];S.traverse(m=>{if(m.isMesh&&/^(mail|laddr)$/.test(m.userData.k)&&m.position.x<-5&&Math.abs(m.position.z+22.7)<.6)MB.push([m,m.position.x,m.position.z])});
 // what the corner gives up: its patio, screen bed, and the path along Channing with its lights (the side yard walk stays)
 const kk=m=>{let k='';m.traverse(o=>{k=k||o.userData.k||''});return k};
 const CP=S.children.filter(m=>{const k=kk(m);return /^(ypave|ypatio|zumb|zscreen|zgrass|zguide)$/.test(k)||(k==='obol')||(k==='opath'&&m.position.x<37.5)||(m.userData.glow&&Math.abs(-m.position.z+7.2)<.05&&m.position.x>0&&m.position.x<30)}).concat(window.__y.YP);
 const YPG=S.children.filter(m=>m.userData.glow&&!GL.includes(m)&&m.position.x<-7&&m.position.x>-25&&-m.position.z>.5&&-m.position.z<15);
 const L7=window.__land;window.__land=()=>{L7();const pro=!!CONC[st.c].pro,g=pro&&!!st.gpat,pat=g&&st.out!==false&&!st.rent;
  if(g){CP.forEach(m=>m.visible=false);YPG.forEach(m=>m.visible=false)}
  GP.forEach(m=>m.visible=pat);GB.forEach(m=>m.visible=pat&&(st.plant||m.userData.k!=='ggrass'));GL.forEach(m=>m.visible=pat&&st.dusk);GG.forEach(m=>m.visible=g&&!!st.rent&&!!st.guide);
  const dr=pro&&!!st.drain;DB.forEach(m=>m.visible=dr&&g);DA.forEach(m=>m.visible=dr&&!g);DB2.forEach(m=>m.visible=dr&&pat);DA2.forEach(m=>m.visible=dr&&!pat);for(const [m,x,z] of MB)m.position.set(pat?x-3.6:x,m.position.y,pat?z-.7:z)};
 window.__g={GP,GB,GG,GL,DB,DA,CP,PT,BEDS,STONES,PB,PB2,DA2,DB2,MB}}
window.__land();
window.__ext={st,apply,go,show,setOn,on:()=>on,views:Object.keys(VIEWS),group:S,LK,LSX};
}