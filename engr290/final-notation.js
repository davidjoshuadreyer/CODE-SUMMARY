// Only stated inputs and unit conversions belong here. Lookups and calculated
// answers stay in the property tables and the worked solution respectively.
(() => {
  'use strict';
  const m = String.raw;
  const gas = ['R','Air gas constant','0.287 kJ/(kg·K)'];
  const cp = ['c_p','Specific heat at fixed p','1.00 kJ/(kg·K)'];
  const cv = ['c_v','Specific heat at fixed V','0.717 kJ/(kg·K)'];
  const k = ['k','Specific heat ratio','1.40'];
  const efficiency = [m`\eta_c`,'Compressor efficiency (c)','80%','0.80'];
  const diameter = ['D_2','Outlet diameter','100 mm','0.100 m'];
  const liquidH = ['h_3','Condenser exit enthalpy','88.61 kJ/kg'];
  const inlet = '1 is the inlet and 2 is the outlet.';
  const compression = inlet+' The subscript 2s means an ideal isentropic outlet at the discharge pressure.';
  const cylinder = '1 is the starting state. Each test has its own final state 2.';
  const cooling = '1 enters the compressor, 2 enters the condenser, 3 enters the valve and 4 enters the evaporator.';
  const rankine = '1 enters the pump, 2 enters the boiler, 3 enters the turbine and 4 enters the condenser. 4s is the ideal turbine exit.';
  const inputs = {
    a1: [cylinder, 'Use ideal air. Start both parts from the same state.', [
      ['p_1','Initial pressure','400 kPa'], ['V_1','Initial volume','0.200 m³'], ['T_1','Initial temperature','0°C','273.15 K'],
      ['Q','Heat added','+50.0 kJ'], gas, cp, cv
    ]],
    a1x: [cylinder, 'The piston stays locked. Use ideal air with constant specific heats.', [
      ['p_1','Initial pressure','800 kPa'], ['V_1','Fixed volume','8000 cm³','0.008 m³'], ['T_1','Initial temperature','100°C','373.15 K'],
      ['p_{2a}','Final pressure (a)','200 kPa'], ['p_{2b}','Final pressure (b)','3000 kPa'], gas, cv
    ]],
    b1: ['1 is the initial mixture, 2 is where the pin is inserted and 3 is the final state.',
      'Pressure is fixed from 1 to 2. Volume is fixed from 2 to 3. Neglect changes in speed and elevation.', [
      ['m','Water mass','1.00 kg'], ['p_1=p_2','Heating pressure','200 kPa'], ['x_1','Initial vapour quality','20%','0.20'],
      ['T_2','Temperature at locking','400°C'], ['p_3','Final pressure','100 kPa']
    ]],
    a2: [compression, 'Insulated with negligible inlet speed and elevation change. Define efficiency using enthalpy changes.', [
      ['p_1','Inlet pressure','80 kPa'], ['T_1','Inlet temperature','25°C','298.15 K'], ['p_2','Outlet pressure','500 kPa'],
      diameter, ['C_2','Outlet speed','100 m/s'], efficiency, k, gas, cp
    ]],
    a2x: [inlet, 'Steady flow. Neglect inlet speed and elevation change.', [
      ['p_1','Inlet pressure','80 kPa'], ['T_1','Inlet temperature','20°C','293.15 K'], [m`\dot W_{\rm in}`,'Shaft power in','400 kW'],
      ['p_2','Outlet pressure','800 kPa'], ['T_2','Outlet temperature','200°C','473.15 K'], ['C_2','Outlet speed','20 m/s'],
      diameter, ['T_b','Boundary temperature (c)','300 K'], gas, cp
    ]],
    a2y: [compression, 'Ideal air in an insulated compressor. Neglect changes in speed and elevation.', [
      ['p_1','Inlet pressure','50 kPa'], ['T_1','Inlet temperature','20°C','293.15 K'], ['p_2','Outlet pressure','400 kPa'],
      [m`\dot W_{\rm ideal}`,'Motor input (a)','5.00 kW'], efficiency, k, gas, cp
    ]],
    a2z: [inlet, 'Saturated vapour enters. Neglect changes in speed and elevation.', [
      ['T_1','Inlet temperature','50°C'], ['x_1','Inlet quality','1'], [m`\dot m`,'Steam mass flow','0.0100 kg/s'],
      ['p_2','Outlet pressure','800 kPa','0.80 MPa'], ['T_2','Outlet temperature','200°C'],
      [m`\dot W_{\rm in}`,'Shaft power in','6.00 kW'], ['T_b','Boundary temperature (b)','270 K']
    ]],
    b2: [inlet, 'Steady flow with negligible elevation change. The shaft rating applies to part (c).', [
      ['p_1','Inlet pressure','3 MPa'], ['T_1','Inlet temperature','400°C'], ['C_1','Inlet speed','160 m/s'],
      ['T_2','Outlet temperature','100°C'], ['x_2','Saturated vapour at exit','1'], ['C_2','Outlet speed','100 m/s'],
      [m`w_{\rm out}`,'Shaft work per kg','540 kJ/kg'], ['T_b','Casing temperature','350 K'],
      [m`\dot W_{\rm out}`,'Shaft power (c)','2.70 MW','2700 kW']
    ]],
    a3: [cooling+' The air subscripts i and o mean in and out.',
      'Insulated compressor. Take s₃ ≈ s<sub>f</sub> at 28°C. Neglect line losses, heat loss to the room and changes in speed and elevation.', [
      ['p_1','Compressor inlet pressure','0.32 MPa'], ['T_1','Compressor inlet temperature','6°C'],
      ['p_2','Discharge pressure','1.40 MPa'], ['T_2','Discharge temperature','75°C'],
      ['T_3','Liquid temperature','28°C'], liquidH,
      ['p_a','Air pressure','100 kPa'], ['T_{a,i}','Air inlet temperature','20°C','293.15 K'], ['T_{a,o}','Air outlet temperature','50°C','323.15 K'],
      [m`\dot V_a`,'Inlet air volume flow','0.42 m³/s'], ['R_a','Air gas constant','0.287 kJ/(kg·K)'], ['c_{p,a}','Air specific heat','1.005 kJ/(kg·K)']
    ]],
    b3: [cooling, 'Ideal refrigeration cycle. Neglect pressure drops and changes in speed and elevation.', [
      ['T_1','Compressor inlet','−10°C'], ['x_1','Saturated vapour','1'], [m`\dot m`,'Refrigerant mass flow','5.00 kg/min','5/60 kg/s'],
      ['T_3','Condenser outlet','28°C'], ['x_3','Saturated liquid','0'], liquidH,
      [m`1\,\mathrm{TR}`,'One ton of refrigeration','3.52 kW']
    ]],
    a4: ['Air goes from 1 to 2. Steam enters at 3 and liquid leaves at 4.',
      'The exchanger is insulated. Use the supplied reference entropies at equal air pressure. Neglect changes in speed and elevation.', [
      ['T_1','Air inlet','17°C'], ['h_1','Inlet air enthalpy','290.16 kJ/kg'], [m`s_1^\circ`,'Inlet air entropy reference','1.66802 kJ/(kg·K)'],
      ['T_2','Air outlet','52°C'], ['h_2','Outlet air enthalpy','325.31 kJ/kg'], [m`s_2^\circ`,'Outlet air entropy reference','1.78249 kJ/(kg·K)'],
      ['p_1=p_2','Air pressure','100 kPa'], ['p_3=p_4','Steam-side pressure','100 kPa'], ['x_3','Saturated vapour in','1'], ['x_4','Saturated liquid out','0']
    ]],
    b4: ['1 is the liquid inlet, 2 the steam inlet and 3 the mixed outlet.',
      'Steady, insulated mixing. Use saturated-liquid values at the same temperature for compressed liquid. Neglect changes in speed and elevation.', [
      ['T_1','Water inlet temperature','45°C'], [m`\dot m_1`,'Water mass flow','4.00 kg/s'],
      ['T_2','Steam inlet temperature','250°C'], [m`\dot m_2`,'Steam mass flow','0.500 kg/s'],
      ['p_1=p_2=p_3','Common pressure','600 kPa']
    ]],
    a5: [rankine+' The in and out subscripts here refer to the cooling water.',
      'Ideal pump. Use v₁ = v<sub>f</sub>(T₁) and h₁ ≈ h<sub>f</sub>(T₁). Neglect boiler and condenser pressure losses.', [
      ['p_1','Pump inlet pressure','10 kPa'], ['T_1','Pump inlet temperature','40°C'],
      ['p_3','Turbine inlet pressure','5.70 MPa','5700 kPa'], ['T_3','Turbine inlet temperature','580°C'],
      [m`\dot W_t`,'Turbine power','40 MW','40 000 kW'], [m`\eta_t`,'Turbine efficiency','85%','0.85'],
      [m`C_{\max}`,'Inlet speed limit (b)','10 m/s'], [m`T_{\rm in}`,'Cooling water in (c)','20°C'], [m`T_{\rm out}`,'Cooling water out (c)','30°C'],
      ['c_{p,w}','Water specific heat','4.18 kJ/(kg·K)']
    ]],
    b5: [rankine, 'Ideal pump and turbine. Include pump work. Neglect changes in speed and elevation.', [
      ['p_1=p_4','Low pressure','10 kPa'], ['p_2=p_3','High pressure','6.00 MPa','6000 kPa'],
      ['T_3','Turbine inlet temperature','500°C'], ['x_1','Saturated liquid at pump','0'],
      [m`\dot W_{\rm net}`,'Net plant power','20.0 MW','20 000 kW']
    ]],
    c1: ['Pump 1 → 2 · Boiler 3 → 4 · Turbine 5 → 6 · Condenser 6 → 1. State 6s is the ideal exhaust.',
      'Use saturated-liquid enthalpies at 40°C and 35°C. Neglect pump work for the assignment. Interpolate at 580°C for the turbine inlet.', [
      ['p_1','Pump inlet','10 kPa'],['T_1','Pump inlet','40°C'],['p_2','Pump outlet','6 MPa','6000 kPa'],
      ['p_3','Boiler inlet','5.9 MPa'],['T_3','Boiler inlet','35°C'],['p_4','Boiler outlet','5.8 MPa'],
      ['T_4','Boiler outlet','600°C'],['p_5','Turbine inlet','5.7 MPa'],['T_5','Turbine inlet','580°C'],
      ['p_6','Turbine exhaust','12 kPa'],[m`\dot W_t`,'Turbine power','40 MW','40 000 kW'],[m`\eta_t`,'Turbine efficiency','85%','0.85'],
      [m`C_{\max}`,'Pipe speed limit','10 m/s'],[m`T_{\rm in}`,'Cooling water in','20°C'],[m`T_{\rm out}`,'Cooling water out','30°C'],
      ['c_{p,w}','Water specific heat','4.18 kJ/(kg·K)']
    ]],
    a5x: [rankine, 'Ideal pump and turbine. Use v₁ = v<sub>f</sub>(T₁). Ignore pressure drops and changes in speed and elevation.', [
      ['T_1','Pump inlet temperature','80°C','353.15 K'], ['x_1','Saturated liquid at pump','0'],
      ['p_2=p_3','High pressure','2.00 MPa','2000 kPa'], ['T_3','Turbine inlet temperature','500°C','773.15 K']
    ]]
  };

  inputs.c2=inputs.a5x;
  // Reuse the same definitions in the short step keys, the full legend and print.
  const heat = 'kJ/(kg·K)', energy = 'kJ/kg', rate = 'kg/s', entropy = 'kW/K';
  const terms = {
    p:['p','Pressure','kPa or MPa'], V:['V','Total volume','m³'], v:['v','Specific volume','m³/kg'],
    t:['t','Celsius temperature','°C'], T:['T','Temperature','°C or K'], Tb:['T_b','Boundary temperature','K'],
    m:['m','Mass','kg'], R:['R','Specific gas constant',heat], cp:['c_p','Specific heat at constant pressure',heat],
    cv:['c_v','Specific heat at constant volume',heat], k:['k','Specific heat ratio, cₚ/cᵥ'],
    Q:['Q','Heat transferred','kJ'], W:['W_b','Boundary work','kJ'], W12:['W_{12}','Work from 1 to 2','kJ'], Q12:['Q_{12}','Heat from 1 to 2','kJ'],
    W23:['W_{23}','Work from 2 to 3','kJ'], Q23:['Q_{23}','Heat from 2 to 3','kJ'],
    DS:[m`\Delta S`,'Total entropy change','kJ/K'], ds:[m`\Delta s`,'Specific entropy change',heat],
    x:['x','Vapour quality by mass','0–1'], h:['h','Specific enthalpy',energy], s:['s','Specific entropy',heat], u:['u','Specific internal energy',energy],
    f:['y_f','Saturated liquid property'], g:['y_g','Saturated vapour property'], fg:['y_{fg}','Vapour minus liquid property'],
    T2s:['T_{2s}','Isentropic outlet temperature','K'], s2s:['s_{2s}','Isentropic outlet entropy',heat],
    D:['D','Pipe diameter','m'], A:['A','Flow area','m²'], C:['C','Flow speed','m/s'],
    md:[m`\dot m`,'Mass flow rate',rate], vd:[m`\dot V`,'Volume flow rate','m³/s'],
    ec:[m`\eta_c`,'Compressor isentropic efficiency','0–1'],
    ke:[m`\Delta ke`,'Change in kinetic energy per kg',energy],
    Wmin:[m`\dot W_{\min}`,'Minimum power input','kW'], Wi:[m`\dot W_{\rm in}`,'Power input','kW'],
    Wact:[m`\dot W_{\rm actual}`,'Actual power input','kW'], Wid:[m`\dot W_{\rm ideal}`,'Ideal power input','kW'],
    Qd:[m`\dot Q`,'Heat transfer rate','kW'], Sg:[m`\dot S_{\rm gen}`,'Entropy production rate',entropy],
    Tmax:[m`T_{b,\max}`,'Highest boundary temperature','K'],
    q:['q','Heat per kg',energy], wo:[m`w_{\rm out}`,'Shaft work out per kg',energy], Wo:[m`\dot W_{\rm out}`,'Shaft power out','kW'],
    sg:[m`s_{\rm gen}`,'Entropy produced per kg',heat],
    frac:['f','Interpolation fraction','0–1'], z:['z','Known lookup value'], y:['y','Property to interpolate'],
    LH:['L,H','Lower and upper bracket rows'], Ts:[m`T_{\rm sat}`,'Saturation temperature','°C'], ps:[m`p_{\rm sat}`,'Saturation pressure','MPa'],
    va:[m`\dot V_a`,'Inlet air volume flow','m³/s'], ma:[m`\dot m_a`,'Air mass flow',rate], mr:[m`\dot m_r`,'Refrigerant mass flow',rate],
    ms:[m`\dot m_s`,'Steam mass flow',rate], mw:[m`\dot m_{\rm cw}`,'Cooling water mass flow',rate],
    Ra:['R_a','Air gas constant',heat], cpa:['c_{p,a}','Air specific heat',heat], cpw:['c_{p,w}','Water specific heat',heat],
    Ta:['T_{a,i},T_{a,o}','Air in and out','K'], Tw:[m`T_{\rm in},T_{\rm out}`,'Cooling water in and out','°C'],
    QH:[m`\dot Q_H`,'Heating rate','kW'], QL:[m`\dot Q_L`,'Cooling rate','kW'], Wc:[m`\dot W_c`,'Compressor power','kW'],
    COPR:[m`\mathrm{COP}_R`,'Refrigerator coefficient of performance'], COPH:[m`\mathrm{COP}_{HP}`,'Heat pump coefficient of performance'],
    Sc:[m`\dot S_{\rm gen,c}`,'Compressor entropy production rate',entropy], Sv:[m`\dot S_{\rm gen,v}`,'Valve entropy production rate',entropy],
    Scond:[m`\dot S_{\rm gen,cond}`,'Condenser entropy production rate',entropy],
    dhAir:[m`\Delta h_a`,'Air enthalpy change per kg',energy], dsAir:[m`\Delta s_a`,'Air entropy change per kg',heat],
    sRef:[m`s^\circ`,'Ideal-gas reference entropy',heat], ratio:['r','Steam mass per kg of air','kg/kg'],
    wi:[m`w_{\rm in}`,'Work input per kg',energy],
    wp:['w_p','Pump work in per kg',energy], wt:['w_t','Turbine work out per kg',energy], wn:[m`w_{\rm net}`,'Net work per kg',energy],
    x4s:['x_{4s}','Ideal exhaust quality','0–1'], h4s:['h_{4s}','Ideal exhaust enthalpy',energy],
    x6s:['x_{6s}','Ideal exhaust quality','0–1'], h6s:['h_{6s}','Ideal exhaust enthalpy',energy],
    qB:['q_B','Boiler heat added per kg',energy],
    et:[m`\eta_t`,'Turbine isentropic efficiency','0–1'], eth:[m`\eta_{\rm th}`,'Thermal efficiency','0–1'],
    e0:[m`\eta_0`,'Efficiency ignoring pump work','0–1'], eC:[m`\eta_{\rm Carnot}`,'Carnot efficiency limit','0–1'],
    Wt:[m`\dot W_t`,'Turbine power','kW or MW'], Wn:[m`\dot W_{\rm net}`,'Net plant power','kW or MW'],
    Dmin:[m`D_{\min}`,'Minimum inside diameter','m'], Cmax:[m`C_{\max}`,'Speed limit','m/s'],
    Qin:[m`\dot Q_{\rm in}`,'Boiler heat input rate','kW or MW'], Qout:[m`\dot Q_{\rm out}`,'Condenser heat rejection rate','kW or MW']
  };
  // Each row follows the guide steps in order. Lead with the symbols to explain
  // under the formula. The remaining entries are also in the full question key.
  const lookup = 'frac z y LH';
  const pump = 'wp v h p T f', exit = 'x4s h4s s h f g fg', cop = 'COPR COPH Wc QH QL';
  const keys = {
    a1: ['m V R T t p','W cp Q V p T m','cv W p Q T m','DS cv T m'],
    a1x:['m V R p T','cv Q p T m','W DS cv T m'],
    b1:['x v h f g fg p','W12 Q12 m p v h','v x f g','u W23 Q23 x f fg m'],
    a2:['T2s k s2s T p s','A C md D v p R T','ke Wmin C md cp T2s T','ec Wi T2s md cp T ke'],
    a2x:['v md D C T p R','ke Qd Wi cp md T C','ds Sg Tb T p Qd R cp md'],
    a2y:['T2s k T p','md vd Wid cp R T T2s p','ec Wact Wid T T2s'],
    a2z:['h s g T p','Qd Wi md h','Sg Tb Qd md s','Tmax Qd md s'],
    b2:['h s g p T','q wo ke C h','sg Tb q s','md Wo Qd wo q'],
    a3:[lookup+' p h s T','ma mr QH va Ra cpa Ta p h','Wc COPH COPR QH QL mr h',
      'x h s f g fg','Sc Sv Scond s mr ma cpa Ta'],
    b3:[lookup+' g h s T','ps h T p f','s z h LH p','Wc QL md h',cop],
    a4:['dhAir dsAir sRef h s T p','ratio ms ma h f g fg dhAir','Sg ratio dsAir ma s f g fg','wi sg dhAir dsAir'],
    b4:['h s f T p','md h','Ts h f g',lookup+' T s h','Sg md s'],
    a5:[pump,lookup+' h v s T p',exit,'et eth wt wp h4s h x f fg','ms Wt Dmin Cmax v wt','mw ms cpw Tw h'],
    a5x:[pump,'s p h T','x eth wp h s f g fg','e0 eC T h'],
    c1:['h T f p','qB h p',lookup+' h s v T','x6s h6s s h f g fg','et wt eth h6s h qB','ms Dmin Cmax Wt v wt','mw ms cpw Tw h','wp v eth p f T qB'],
    c2:[pump,'s h p T','x eth wn qB wp h s f g fg','eC T eth'],
    b5:['s p h T',exit+' x wt',pump,'wn eth Wn ms wt wp h','Qin Qout ms h']
  };
  const inline = tex => katex.renderToString(tex,{displayMode:false,throwOnError:true});
  const item = ([tex,name,value,other]) =>
    `<div class="datum"><dt>${name}</dt><dd><span>${inline(tex+'=')} ${value}</span>${other ? ` <span class="equiv">(${other})</span>` : ''}</dd></div>`;
  const entry = ([tex,name,unit]) =>
    `<div class="definition"><dt>${inline(tex)}</dt><dd>${name}${unit ? ` <span>${unit}</span>` : ''}</dd></div>`;

  function render(id){
    const [states,conditions,values]=inputs[id];
    const steps=keys[id].map(row=>row.split(' ').map(key=>terms[key]));
    const all=[...new Set(steps.flat())];
    const givens=`<dl class="known-grid">${values.map(item).join('')}</dl>`;
    const definitions=`<dl class="symbol-grid">${all.map(entry).join('')}</dl>`;
    const stepLegends=steps.map(group=>group.slice(0,3).map(([tex,name])=>
      `<span>${inline(tex)} ${name}</span>`).join(''));
    return {states,conditions,givens,definitions,stepLegends};
  }
  window.finalNotation = {render};
})();
