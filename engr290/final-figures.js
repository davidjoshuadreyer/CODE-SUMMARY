// Original line drawings, with state numbers shared by the questions and solutions.
(() => {
  const label = (x,y,t,klass='',align='middle') =>
    `<text x="${x}" y="${y}" class="${klass}" text-anchor="${align}">${t}</text>`;
  const state = (x,y,n) => label(x,y,n,'station');
  const path = (d,klass='') => `<path class="${klass}" d="${d}"/>`;
  const arrow = d => `<path d="${d}" marker-end="url(#point)"/>`;
  const box = (x,y,w,h,t) => `<rect class="device" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`+label(x+w/2,y+h/2+6,t);
  const frame = (alt,h,inside,w=470) =>
    `<figure><svg role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="point" markerWidth="7" markerHeight="7" refX="6.5" refY="3.5" orient="auto-start-reverse"><path d="M0 0 7 3.5 0 7 1.6 3.5Z" fill="currentColor" stroke="none"/></marker>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 6 0" stroke="currentColor" stroke-width=".9"/></pattern></defs>
      ${inside}</svg></figure>`;
  function piston(steam) {
    return frame('Loaded piston and cylinder with a removable pin. Heat crosses the cylinder wall.',214,
      path('M149 34 V170 H317 V34','thick')+
      '<path d="M150 70H316V86H150Z" fill="url(#hatch)"/>'+
      path('M178 70V53H288V70 M206 53V36H260V53','device')+
      arrow('M233 5 V30')+label(246,19,'Load','small','start')+
      path('M296 75H346V81H296Z','device')+
      label(366,68,'Pin')+path('M358 69L346 77','fine')+
      arrow('M58 130H171')+label(89,117,steam?'Heat in':'50.0 kJ')+
      label(233,111,steam?'Water':'Air')+label(233,134,steam?'200 kPa':'400 kPa')+
      label(233,156,steam?'x₁ = 0.20':'0.200 m³')+
      label(233,199,'Initial position','small'),440);
  }
  function machine(turbine,extra=false) {
    const device = turbine ? 'M168 56 L306 23 V169 L168 136 Z' : 'M168 23 L306 56 V136 L168 169 Z';
    return frame(turbine?'Steam turbine producing shaft work with heat transfer across the casing.':extra?'Air compressor driven by a 400 kW shaft with heat transfer through the casing.':'Insulated air compressor with a 100 mm discharge pipe.',202,
      path(device,'device')+path('M22 84H168 M22 108H168 M306 84H448 M306 108H448','fine')+
      arrow('M28 96H145')+arrow('M324 96H445')+
      state(152,75,1)+state(320,75,2)+label(237,102,turbine?'Turbine':'Compressor')+
      label(79,48,turbine?'3 MPa':'80 kPa')+label(79,70,turbine?'400°C':extra?'20°C':'25°C')+
      label(79,132,turbine?'160 m/s':'Air')+
      label(393,48,turbine?'100°C':extra?'800 kPa':'500 kPa')+label(393,70,turbine?'x₂ = 1':'D = 100 mm')+
      label(393,132,extra?'20 m/s':'100 m/s')+(extra ? label(393,154,'200°C') : '')+
      (turbine?arrow('M237 40V5')+label(249,19,'540 kJ/kg','small','start')+label(237,187,'Surface at 350 K'):
        arrow('M237 191V154')+label(251,187,extra?'400 kW':'Shaft power','small','start')));
  }
  function cooling(heatPump) {
    return frame('Flow from 1 through the compressor to 2, condenser to 3, expansion valve to 4, evaporator to 1.',249,
      box(152,36,166,42,'Condenser')+box(152,173,166,42,'Evaporator')+
      path('M78 104H118L78 146H118Z','device')+label(58,131,'Valve')+
      path('M339 105H407L390 146H356Z','device')+label(373,131,'C')+
      arrow('M318 194H373V147')+arrow('M373 104V57H319')+
      arrow('M152 57H98V103')+arrow('M98 147V194H151')+
      state(387,190,1)+state(386,63,2)+state(84,63,3)+state(84,200,4)+
      arrow('M235 36V6')+arrow('M235 241V216')+arrow('M461 125H402')+
      label(248,18,heatPump?'To air':'Heat out','small','start')+label(248,239,'Heat in','small','start')+
      label(434,113,'Work','small')+label(235,122,'R-134a')+label(235,144,'C = compressor','small'));
  }
  function exchanger() {
    return frame('Counterflow exchanger. Air flows left to right, and steam enters from the right and leaves as liquid on the left.',184,
      path('M113 21H357V158H113Z','device')+path('M22 45H448M22 68H448M22 111H448M22 134H448','fine')+
      arrow('M28 56H441')+arrow('M441 122H28')+
      [181,235,289].map(x=>arrow(`M${x} 104V76`)).join('')+
      state(99,39,1)+state(371,39,2)+state(371,155,3)+state(99,155,4)+
      label(49,36,'17°C')+label(421,36,'52°C')+label(235,40,'Air')+
      label(49,155,'Liquid')+label(421,155,'Steam')+label(235,151,'Water'));
  }
  function mixer() {
    return frame('Water and steam enter one open feedwater heater. A single stream exits.',191,
      box(168,29,134,132,'')+label(235,91,'Mixing')+label(235,114,'chamber')+
      arrow('M17 58H167')+arrow('M17 132H167')+arrow('M302 95H452')+
      label(79,45,'4 kg/s, 45°C')+label(79,120,'0.5 kg/s, 250°C')+
      state(152,48,1)+state(152,122,2)+state(319,86,3)+label(393,83,'Outlet')+label(235,183,'600 kPa'));
  }
  function plant(ideal, temperature=false) {
    return frame('Simple Rankine cycle with pump from 1 to 2, boiler to 3, turbine to 4, and condenser to 1.',242,
      box(157,27,156,41,'Boiler')+box(157,176,156,41,'Condenser')+
      '<circle class="device" cx="87" cy="122" r="31"/>'+label(87,128,'Pump')+
      path('M355 97L427 78V166L355 147Z','device')+label(391,128,'Turbine')+
      arrow('M157 196H87V154')+arrow('M87 90V47H156')+
      arrow('M313 47H391V87')+arrow('M391 157V196H314')+
      arrow('M10 122H55')+arrow('M427 122H464')+
      state(73,202,1)+state(73,52,2)+state(405,52,3)+state(405,202,4)+
      label(235,113,temperature?'2 MPa, 500°C':ideal?'6 MPa, 500°C':'5.70 MPa, 580°C')+
      label(235,138,ideal?'Ideal turbine':'ηₜ = 85%')+label(235,237,temperature?'80°C at pump inlet':'10 kPa')+
      label(235,18,temperature?'Heat in':ideal?'20 MW net':'40 MW at turbine','small'));
  }
  function sixStatePlant() {
    const point = (x,y,n) => `<circle class="state-dot" cx="${x}" cy="${y}" r="10.5"/>`+state(x,y+5,n);
    return frame('Assignment 4 steam loop. State 1 is 10 kPa and 40°C. The pump discharges at 6 MPa at 2. The boiler receives water at 5.9 MPa and 35°C at 3 and delivers steam at 5.8 MPa and 600°C at 4. At 5 the turbine receives steam at 5.7 MPa and 580°C. It exhausts at 12 kPa at 6. Cooling water flows from 20°C to 30°C.',290,
      box(24,37,122,52,'Boiler')+
      '<circle class="device" cx="184" cy="221" r="36"/>'+label(184,227,'Pump')+
      path('M393 73L489 43V146L393 116Z','device')+label(440,100,'Turbine')+
      box(352,184,148,74,'Condenser')+
      arrow('M352 221H221')+arrow('M148 221H85V90')+
      arrow('M146 63H355V94H392')+arrow('M443 132V183')+
      arrow('M489 94H591')+label(542,82,'40 MW')+label(542,119,'ηₜ = 85%','small')+
      arrow('M586 201H501')+arrow('M500 240H586')+
      label(549,190,'20°C')+label(549,263,'30°C')+label(547,224,'Water','small')+
      point(283,221,1)+label(284,202,'10 kPa')+label(283,249,'40°C')+
      point(115,221,2)+label(109,249,'6 MPa')+
      point(85,149,3)+label(105,145,'5.9 MPa','','start')+label(105,167,'35°C','','start')+
      point(211,63,4)+label(211,40,'5.8 MPa')+label(211,94,'600°C')+
      point(355,63,5)+label(355,21,'5.7 MPa')+label(355,42,'580°C')+
      point(443,159,6)+label(422,164,'12 kPa','','end'),610);
  }
  function pv() {
    return frame('Pressure stays at 200 kPa as volume rises from 0.178 to 1.549 cubic metres per kilogram. At fixed volume pressure then falls to 100 kPa.',236,
      arrow('M64 184V16') + arrow('M64 184H438') +
      label(67,11,'p (kPa)','small') + label(423,223,'v (m³/kg)','small') +
      label(38,55,'200') + label(38,122,'100') +
      path('M64 50H97V184 M64 117H357V184','dashed') +
      arrow('M97 50H245') + path('M245 50H357V117','thick') + arrow('M357 50V93') +
      '<g fill="currentColor"><circle cx="97" cy="50" r="3"/><circle cx="357" cy="50" r="3"/><circle cx="357" cy="117" r="3"/></g>' +
      state(97,39,1) + state(357,39,2) + state(371,122,3) + label(97,206,'0.178') + label(357,206,'1.549'));
  }
  function adjacentCompressor(steam) {
    return frame(steam?'Steam compressor with motor input and heat transfer.':'Insulated air compressor with specified motor input.',206,
      path('M165 23L305 56V136L165 169Z','device')+path('M20 84H165 M20 108H165 M305 84H450 M305 108H450','fine')+
      arrow('M26 96H145')+arrow('M325 96H444')+arrow('M235 200V154')+
      state(150,75,1)+state(322,75,2)+label(235,102,'Compressor')+
      label(81,48,steam?'50°C':'50 kPa')+label(81,70,steam?'Sat. vapour':'20°C')+
      label(81,135,steam?'0.0100 kg/s':'Air')+label(392,70,steam?'800 kPa':'400 kPa')+
      label(392,135,steam?'200°C':'')+label(248,193,steam?'6.00 kW':'5.00 kW','small','start'));
  }
  function lockedCylinder(){
    return frame('Fixed air volume under a pinned piston. Both trials start at 800 kPa.',214,
      path('M149 34V180H317V34','thick')+'<path d="M150 62H316V80H150Z" fill="url(#hatch)"/>'+
      path('M295 66H351V76H295Z','device')+label(373,62,'Pin')+path('M365 62L349 69','fine')+
      label(233,107,'Air at 100°C')+label(233,132,'800 kPa')+label(233,156,'8000 cm³')+label(233,205,'Initial state','small'));
  }
  const drawings = {pv,fixed:lockedCylinder,tempPlant:()=>plant(true,true),massCompressor:()=>adjacentCompressor(false),steamCompressor:()=>adjacentCompressor(true),air:()=>piston(false),steam:()=>piston(true),compressor:()=>machine(false),turbine:()=>machine(true),extra:()=>machine(false,true),
    heatPump:()=>cooling(true),fridge:()=>cooling(false), exchanger, mixer, sixStatePlant, plant:()=>plant(false), ideal:()=>plant(true)};
  window.finalFigure = name => drawings[name]();
})();
