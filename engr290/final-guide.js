// The same steps drive the study panel and the four-side reference. Table indexes
// refer to the current question's rows in final-questions.js. No computed answers.
(() => {
  'use strict';
  const m = String.raw;
  const step = (kind, table, title, note, ...math) => ({kind, table, title, note, math});
  const read = (...args) => step('read', ...args);
  const flow = (...args) => step('flow', ...args);
  const energy = (...args) => step('energy', ...args);
  const check = (...args) => step('check', ...args);
  const blend = m`f=\frac{z-z_L}{z_H-z_L},\quad y=y_L+f(y_H-y_L)`;
  const area = m`A=\frac{\pi D^2}{4},\quad \dot m=\frac{AC}{v}=\frac{pAC}{RT}`;
  const kinetic = m`\Delta ke=\frac{C_2^2-C_1^2}{2000}`;
  const valve = m`h_4=h_3,\quad x_4=\frac{h_4-h_f}{h_{fg}}`;
  const pump = m`w_p=v_1(p_2-p_1),\quad h_2=h_1+w_p`;
  const quality = m`x_{4s}=\frac{s_3-s_f}{s_{fg}},\quad h_{4s}=h_f+x_{4s}h_{fg}`;
  const efficiency = m`w_{\rm net}=w_t-w_p,\quad \eta_{\rm th}=\frac{w_{\rm net}}{h_3-h_2}`;
  const guides = {
    a1: [
      read(0,'Find the air mass','Use kPa, m³ and kelvin. Start both cases at the original state.',
        m`T_1=t_1+273.15,\qquad m=\frac{p_1V_1}{R T_1}`),
      energy(0,'(a) Let the piston move','Pressure stays fixed. Use the given specific heat at constant pressure.',
        m`T_2=T_1+\frac{Q}{m c_p},\quad V_2=V_1\frac{T_2}{T_1}`,
        m`W_b=p_1(V_2-V_1)`),
      energy(0,'(b) Lock the piston','Restart at state 1. Volume stays fixed and boundary work vanishes.',
        m`W_b=0,\quad T_2=T_1+\frac{Q}{m c_v}`,
        m`p_2=p_1\,T_2/T_1`),
      check(0,'(c) Find the entropy change','Use the locked case and kelvin. Multiply by mass for the whole sample.',
        m`\Delta S=m c_v\ln(T_2/T_1)`)
    ],
    b1: [
      read(0,'(a) Start with wet steam','Read the 200 kPa row. Apply the same quality to volume and enthalpy.',
        m`v_1=v_f+x_1(v_g-v_f),\quad h_1=h_f+x_1h_{fg}`),
      energy(1,'(a) Heat at fixed pressure','Read state 2 at 200 kPa and 400°C. Heat enters when enthalpy increases.',
        m`W_{12}=mp_1(v_2-v_1),\quad Q_{12}=m(h_2-h_1)`),
      read(0,'(b) Check the final phase','The pin fixes v₃ at v₂. Use the 100 kPa row. Compute quality only inside the saturation dome.',
        m`v_f\le v_3\le v_g\ \Longrightarrow\ x_3=\frac{v_3-v_f}{v_g-v_f}`),
      energy(0,'(c) Cool at fixed volume','Use internal energy. On a p–v plot go right at fixed pressure, then down at fixed volume.',
        m`u_3=u_f+x_3u_{fg},\quad W_{23}=0`,
        m`Q_{23}=m(u_3-u_2)`)
    ],
    a2: [
      read(0,'(a) Find the ideal exit','Minimum power for insulated compression means reversible operation. Use absolute temperatures.',
        m`s_{2s}=s_1,\quad T_{2s}=T_1(p_2/p_1)^{(k-1)/k}`),
      flow(0,'(a) Find the outlet mass flow','Convert diameter to metres. Use outlet pressure, speed and ideal exit temperature together.',
        area),
      energy(0,'(b) Calculate minimum power','Use speeds in m/s. The factor 2000 gives kJ/kg. Ignore inlet speed here.',
        kinetic, m`\dot W_{\min}=\dot m\,[c_p(T_{2s}-T_1)+\Delta ke]`),
      check(0,'(c) Correct for efficiency','Divide the ideal temperature rise by compressor efficiency. Keep the same mass flow and exit speed.',
        m`T_2=T_1+\frac{T_{2s}-T_1}{\eta_c}`,
        m`\dot W_{\rm in}=\dot m\,[c_p(T_2-T_1)+\Delta ke]`)
    ],
    a1x: [
      read(0,'Start at the original state','Convert cm³ to m³ by dividing by one million. Use kelvin and kPa.',
        m`m=\frac{p_1V_1}{RT_1}`),
      energy(0,'(a) and (b) Use constant volume','Repeat for each final pressure. The initial temperature stays the same.',
        m`T_2=T_1(p_2/p_1),\quad Q=mc_v(T_2-T_1)`),
      check(0,'(c) Check work and entropy','The piston cannot move. Use kelvin for the temperature ratio.',
        m`W_b=0,\quad \Delta S=m c_v\ln(T_2/T_1)`)
    ],
    a2y: [
      read(0,'(a) Find the ideal outlet','Reversible insulated compression keeps entropy constant. Use kelvin.',
        m`T_{2s}=T_1(p_2/p_1)^{(k-1)/k}`),
      flow(0,'(a) and (b) Find both flows','Divide the input power by the work per kilogram. Use inlet properties for the volume flow.',
        m`\dot m=\frac{\dot W_{\rm in}}{c_p(T_{2s}-T_1)},\quad\dot V_1=\dot m\frac{RT_1}{p_1}`),
      energy(0,'(c) Correct for losses','Keep the mass flow fixed. Divide the ideal work by the compressor efficiency.',
        m`T_2=T_1+\frac{T_{2s}-T_1}{\eta_c},\quad\dot W_{\rm actual}=\frac{\dot W_{\rm ideal}}{\eta_c}`)
    ],
    a2z: [
      read(0,'Read saturated vapour','Use the g columns in A-4 at the inlet temperature. Use A-6 at 0.80 MPa and 200°C for the outlet.',
        m`h_1=h_g,\qquad s_1=s_g`),
      energy(1,'(a) Find the heat rate','Take heat into the steam as positive. The motor supplies work to the steam.',
        m`\dot Q=\dot m(h_2-h_1)-\dot W_{\rm in}`),
      check(1,'(b) Find entropy production','Keep the sign of the heat rate. Use the supplied boundary temperature in kelvin.',
        m`\dot S_{\rm gen}=\dot m(s_2-s_1)-\dot Q/T_b`),
      check(0,'(c) Find the limit','Both the heat rate and entropy change are negative. The upper bound occurs at zero entropy production.',
        m`T_{b,\max}=\frac{|\dot Q|}{\dot m(s_1-s_2)}`)
    ],
    a5x: [
      read(0,'(a) Use the condenser temperature','At saturated liquid conditions one row gives pressure, v₁ and h₁. Convert the high pressure to kPa.',
        pump),
      read(1,'(b) Locate state 3','Read h₃ and s₃ at the boiler outlet. The ideal turbine has constant entropy.',
        m`s_4=s_3,\quad p_4=p_1`),
      energy(0,'(b) Use the wet exit','Use the 80°C row for the exhaust limits. The turbine work is its enthalpy drop.',
        m`x_4=\frac{s_3-s_f}{s_{fg}},\quad h_4=h_f+x_4h_{fg}`,
        m`\eta_{\rm th}=\frac{h_3-h_4-w_p}{h_3-h_2}`),
      check(0,'(c) Compare with two limits','Set pump work to zero for the first comparison. Use kelvin for the second.',
        m`\eta_0=\frac{h_3-h_4}{h_3-h_1},\quad\eta_{\rm Carnot}=1-\frac{T_1}{T_3}`)
    ],
    a2x: [
      flow(0,'(a) Use the measured outlet','Use metres, kPa and kelvin. Evaluate the specific volume at the outlet.',
        m`v_2=RT_2/p_2,\quad \dot m=\frac{\pi D_2^2 C_2}{4v_2}`),
      energy(0,'(b) Include the motor input','Take heat into the compressor as positive. A negative result means heat leaves.',
        kinetic, m`\dot Q=\dot m[c_p(T_2-T_1)+\Delta ke]-\dot W_{\rm in}`),
      check(0,'(c) Account for both ratios','Use the boundary temperature for the heat term. Keep the sign of the heat transfer.',
        m`\Delta s=c_p\ln(T_2/T_1)-R\ln(p_2/p_1)`,
        m`\dot S_{\rm gen}=\dot m\,\Delta s-\dot Q/T_b`)
    ],
    b2: [
      read(1,'(a) Locate the inlet and exit','Use A-6 at 3 MPa and 400°C for the inlet. Switch to A-4 at 100°C for the saturated vapour exit.',
        m`h_2=h_g,\quad s_2=s_g`),
      energy(0,'(a) Balance heat and work','Take shaft work out as positive. Keep the sign of the speed change. A negative q means heat leaves.',
        kinetic, m`q=w_{\rm out}+h_2-h_1+\Delta ke`),
      check(0,'(b) Find entropy production','Use the surface temperature in kelvin for the heat transfer. Keep the sign of q.',
        m`s_{\rm gen}=s_2-s_1-q/T_b\ge0`),
      flow(1,'(c) Convert to rates','Convert the power to kW. Dividing by kJ/kg gives kg/s.',
        m`\dot m=\dot W_{\rm out}/w_{\rm out},\qquad\dot Q=\dot m q`)
    ],
    a3: [
      read(2,'Read the two compressor states','In A-13 use 6°C at 0.32 MPa and 75°C at 1.40 MPa. At each pressure set z = T and interpolate both h and s.',
        blend),
      flow(0,'(a) Balance the condenser','Use inlet air temperature in kelvin. The heat gained by air equals the heat released by R-134a.',
        m`\dot m_a=\frac{p_a\dot V_a}{R_a T_{a,i}},\quad \dot Q_H=\dot m_a c_{p,a}(T_{a,o}-T_{a,i})`,
        m`\dot m_r=\frac{\dot Q_H}{h_2-h_3}`),
      energy(2,'(b) Find input power and COP','Use the condenser load for heating. Cooling removes one compressor input less.',
        m`\dot W_c=\dot m_r(h_2-h_1)`,
        m`\mathrm{COP}_{HP}=\frac{\dot Q_H}{\dot W_c},\quad\mathrm{COP}_{R}=\mathrm{COP}_{HP}-1`),
      read(1,'(c) Cross the throttle','Use s₃ ≈ s<sub>f</sub> at 28°C in A-11. For state 4 use the 0.32 MPa row in A-12.',
        valve, m`s_4=s_f+x_4(s_g-s_f)`),
      check(2,'(c) Balance entropy by device','Include both streams for the condenser. Use K in the air ratio. Each result must be nonnegative.',
        m`\dot S_{\rm gen,c}=\dot m_r(s_2-s_1)`, m`\dot S_{\rm gen,v}=\dot m_r(s_4-s_3)`,
        m`\dot S_{\rm gen,cond}=\dot m_r(s_3-s_2)+\dot m_a c_{p,a}\ln\frac{T_{a,o}}{T_{a,i}}`)
    ],
    b3: [
      read(1,'(a) Read saturated vapour','At −10°C, interpolate between −12 and −8°C for h₁ and s₁. Take the vapour column.',
        blend),
      read(0,'(a) Fix the high pressure','Saturated liquid at 28°C fixes the condenser pressure. The throttle conserves enthalpy.',
        m`p_2=p_3=p_{\rm sat}(T_3),\quad h_4=h_3`),
      read(2,'(a) Interpolate the compressor exit','At both 0.70 and 0.80 MPa, set z = s₁ and find y = h. Then use z = p₂ between those two h values.',
        m`s_2=s_1,\quad h=h_L+\frac{z-z_L}{z_H-z_L}(h_H-h_L)`),
      energy(2,'(b) Calculate the two rates','Divide kg/min by 60. Divide cooling kW by 3.52 for tons of refrigeration.',
        m`\dot W_c=\dot m(h_2-h_1),\quad\dot Q_L=\dot m(h_1-h_4)`),
      check(0,'(c) Compare the two COPs','The heat pump also delivers the compressor work to the heated space.',
        m`\mathrm{COP}_R=\frac{\dot Q_L}{\dot W_c},\quad\mathrm{COP}_{HP}=1+\mathrm{COP}_R`)
    ],
    a4: [
      read(0,'Read the air properties','Use one kilogram of air as the basis. The pressures are equal, so the pressure correction to entropy is zero.',
        m`\Delta h_a=h_2-h_1,\qquad \Delta s_a=s_2^\circ-s_1^\circ`),
      flow(1,'(a) Find the steam-to-air ratio','Steam condenses from saturated vapour to saturated liquid. Divide air heat gain by steam heat release at 100 kPa.',
        m`r=\frac{\dot m_s}{\dot m_a}=\frac{\Delta h_a}{h_g-h_f}=\frac{\Delta h_a}{h_{fg}}`),
      check(1,'(b) Include both entropy changes','Steam loses entropy, so its contribution is negative. Keep the ratio unrounded.',
        m`\frac{\dot S_{\rm gen}}{\dot m_a}=\Delta s_a+r(s_f-s_g)=\Delta s_a-rs_{fg}`),
      energy(0,'(c) Replace the steam with a paddle','The duct is insulated and shaft work brings in no entropy. Compare per kg of air in both cases.',
        m`w_{\rm in}=\Delta h_a,\qquad s_{\rm gen}=\Delta s_a`)
    ],
    b4: [
      read(0,'Read the two inlet states','Use the liquid row at 45°C in A-4. For steam use A-6 at 600 kPa and 250°C. Record h and s for both.',
        m`h_1\simeq h_f(T_1),\quad s_1\simeq s_f(T_1)`),
      flow(2,'(a) Mix by mass','The streams leave together. Weight enthalpies by the inlet flow rates.',
        m`\dot m_3=\dot m_1+\dot m_2,\quad h_3=\frac{\dot m_1h_1+\dot m_2h_2}{\dot m_3}`),
      read(1,'(b) Identify the outlet phase','Compare h₃ with the two saturation limits at 600 kPa. Inside the dome use the saturation temperature.',
        m`h_3<h_f \Rightarrow \text{compressed liquid}`,
        m`h_f\le h_3\le h_g \Rightarrow T_3=T_{\rm sat}`),
      read(0,'(b) Interpolate the liquid properties','For compressed liquid use z = h₃ between the 115 and 120°C rows. Reuse the fraction for y = T and s.',
        blend),
      check(0,'(c) Find entropy production','Subtract both inlet rates from the outlet rate. An insulated mixer has no external heat term.',
        m`\dot S_{\rm gen}=\dot m_3s_3-\dot m_1s_1-\dot m_2s_2`)
    ],
    a5: [
      read(0,'(a) Start at the pump','Read v and h in the 40°C liquid row. Use kPa for the pressure rise. This practice cycle neglects pipe losses.',
        m`v_1\simeq v_f(T_1),\quad h_1\simeq h_f(T_1)`, pump),
      read(2,'(a) Interpolate the turbine inlet','Interpolate to 580°C separately at 5 and 6 MPa. Then interpolate to 5.70 MPa. Repeat for h₃, s₃ and v₃.',
        blend),
      energy(1,'(a) Find the ideal turbine exit','Use the 10 kPa row. If s₃ lies between the saturated values, use the wet-steam relations.',
        quality),
      energy(1,'(a) Correct for turbine efficiency','Multiply the ideal drop by efficiency. Find actual quality from enthalpy, then use net work for efficiency.',
        m`w_t=\eta_t(h_3-h_{4s}),\quad h_4=h_3-w_t`,
        m`x_4=\frac{h_4-h_f}{h_{fg}},\quad \eta_{\rm th}=\frac{w_t-w_p}{h_3-h_2}`),
      flow(2,'(b) Size the inlet pipe','The MW rating is for the turbine. Convert it to kW. Use inlet specific volume and the limiting speed.',
        m`\dot m_s=\frac{\dot W_t}{w_t},\qquad D_{\min}=\sqrt{\frac{4\dot m_s v_3}{\pi C_{\max}}}`),
      check(0,'(c) Balance the condenser','Include cooling down to state 1. The cooling water absorbs the steam’s entire enthalpy drop.',
        m`\dot m_{\rm cw}=\frac{\dot m_s(h_4-h_1)}{c_{p,w}(T_{\rm out}-T_{\rm in})}`)
    ],
    b5: [
      read(1,'(a) Read the turbine inlet','Use the 6 MPa, 500°C row for h₃ and s₃. The ideal turbine preserves entropy.',
        m`s_4=s_3,\qquad p_4=p_1`),
      energy(0,'(a) Expand to condenser pressure','Look up the 10 kPa saturation row. For an ideal turbine the actual and isentropic outlets coincide.',
        quality, m`x_4=x_{4s},\quad h_4=h_{4s},\quad w_t=h_3-h_4`),
      energy(0,'(a) Include the pump work','Here state 1 is saturated liquid. Use h<sub>f</sub> and v<sub>f</sub> from the same 10 kPa row. Convert the high pressure to kPa.',
        pump),
      flow(1,'(b) Use the net power rating','Convert net power to kW. The pump consumes part of the turbine output.',
        efficiency, m`\dot m_s=\dot W_{\rm net}/w_{\rm net}`),
      check(0,'(c) Check the heat rates','Subtract rejected heat from the boiler heat to recover net power. Divide kW by 1000 to report MW.',
        m`\dot Q_{\rm in}=\dot m_s(h_3-h_2),\quad\dot Q_{\rm out}=\dot m_s(h_4-h_1)`)
    ]
  };
  guides.c1 = [
    read(0,'(a) Look up the liquid states','Use 40°C at the pump and 35°C at the boiler. The assignment neglects pump work. Keep the 6 MPa pump discharge for the exam variation.',
      m`h_1\simeq h_f(40^\circ\mathrm C),\quad h_3\simeq h_f(35^\circ\mathrm C)`),
    read(2,'(a) Calculate boiler heat','At 600°C, interpolate h between 5 and 6 MPa for the 5.8 MPa boiler outlet. The turbine inlet is a different state.',
      m`h_4=h_{5\,\rm MPa}+0.8(h_{6\,\rm MPa}-h_{5\,\rm MPa})`,
      m`q_B=h_4-h_3`),
    read(2,'(a) Interpolate at the turbine inlet','Find h, s and v at 580°C for each pressure. Then move 70% of the way from 5 to 6 MPa.',
      m`f_{5\,\rm MPa}=\frac{580-500}{600-500},\quad f_{6\,\rm MPa}=\frac{580-550}{600-550}`,
      m`y_5=y_{5\,\rm MPa}+0.7(y_{6\,\rm MPa}-y_{5\,\rm MPa})`),
    energy(1,'(a) Find the ideal exhaust','At 12 kPa, interpolate 40% of the way from 10 to 15 kPa for each saturation property. Use s₆ₛ = s₅.',
      m`x_{6s}=\frac{s_5-s_f}{s_{fg}},\quad h_{6s}=h_f+x_{6s}h_{fg}`),
    energy(1,'(a) Apply the 85% efficiency','Multiply the ideal drop by the turbine efficiency. Keep the actual exit enthalpy for part (d).',
      m`w_t=0.85(h_5-h_{6s}),\quad h_6=h_5-w_t`,
      m`\eta_{\rm th}\simeq w_t/q_B`),
    flow(2,'(b–c) Find steam flow and diameter','Use the turbine power in kW. Match the inlet specific volume to the 10 m/s limit.',
      m`\dot m_s=\frac{40\,000}{w_t},\qquad D_{\min}=\sqrt{\frac{4\dot m_s v_5}{\pi C_{\max}}}`),
    check(0,'(d) Balance the condenser','The steam stream runs from 6 to 1. Use the cooling water temperature rise of 10°C.',
      m`\dot m_{\rm cw}=\frac{\dot m_s(h_6-h_1)}{4.18(30-20)}`),
    check(0,'If the exam includes pump work','Read v₁ at 40°C. Use the pressure just after the pump and the same boiler heat.',
      m`w_p=v_1(6000-10),\quad \eta_{\rm th}=\frac{w_t-w_p}{q_B}`)
  ];
  guides.c2 = [
    read(0,'(a) Use the 80°C row','Read p₁, v₁ and h₁ from A-4. The ideal pump raises the pressure to 2000 kPa.',pump),
    read(1,'(a) Locate the turbine inlet','Read h₃ and s₃ at 2 MPa and 500°C. The ideal turbine maintains constant entropy.',
      m`s_4=s_3,\qquad p_4=p_1`),
    energy(0,'(a) Find the exhaust and efficiency','Return to the 80°C row. Use the mixture quality to get h₄ and subtract the pump work.',
      m`x_4=\frac{s_3-s_f}{s_{fg}},\quad h_4=h_f+x_4h_{fg}`,
      m`w_{\rm net}=h_3-h_4-w_p,\quad \eta_{\rm th}=\frac{w_{\rm net}}{h_3-h_2}`),
    check(0,'(b) Compare with Carnot','Use kelvin. Subtract the Rankine percentage from the Carnot percentage to compare.',
      m`\eta_{\rm Carnot}=1-\frac{80+273.15}{500+273.15}`)
  ];
  window.finalGuide = {
    guides, blend,
    hints: [
      ['Piston and cylinder','Free piston → constant pressure. Locked piston → constant volume.'],
      ['Turbines and compressors','Identify the shaft direction and check whether the speed changes.'],
      ['Refrigeration and heat pumps','The packet gives h₃ = 88.61 kJ/kg. Look for liquid R-134a at 28°C.'],
      ['Heat exchangers and mixing','The four supplied air values match 290 K and 325 K. Keep the two streams separate.'],
      ['Simple Rankine cycle','The packet specifies v₁ = v<sub>f</sub> at T₁. Start with the pump inlet.']
    ],
    // Subjective estimates for the closest practice problem in each exam slot.
    // The remainder of each 100% covers other setups, including hybrids.
    estimates: [
      {
        cases: {a1:[45,'Air, free and locked piston'], b1:[30,'Water, piston with a stop'], a1x:[5,'Rigid air cylinder']},
        why:'The outline names both constant pressure and constant volume. A1 combines Assignment 3 Q1 and Q4. B1 adds a stop to the Week 7B steam example. Extra 1x covers only fixed volume.'
      },
      {
        cases: {a2:[25,'Air compressor power'], b2:[20,'Steam turbine heat loss'], a2x:[10,'Air compressor heat loss'], a2y:[10,'Air compressor mass flow'], a2z:[5,'Steam compressor heat loss']},
        why:'Assignment 3 Q3 favours A2 and Week 10A supports B2. The extras come from exercises next to the assigned compressor problem. No numerical clue picks a device or tells us which quantity to find.'
      },
      {
        cases: {b3:[40,'Ideal refrigerator'], a3:[35,'Heat pump and air flow']},
        why:'Both fit h₃ = 88.61 kJ/kg for liquid R-134a at 28°C. B3 matches Moran and Shapiro 10.3. A3 follows the Week 10A heat pump with a change of refrigerant. The small difference is a judgement call.'
      },
      {
        cases: {a4:[65,'Steam heating air'], b4:[5,'Steam and water mixer']},
        why:'All four air properties match 290 K and 325 K. A published steam-to-air problem uses both temperatures. B4 has no air stream. The heat source and the paddle-wheel comparison are still guesses.'
      },
      {
        cases: {a5:[35,'Subcooled pump inlet'], a5x:[35,'Ideal cycle, 80°C inlet'], b5:[10,'Ideal cycle, net power']},
        why:'The v₁ = v<sub>f</sub>(T₁) clue fits both a subcooled inlet and a saturated liquid at a given temperature. Paper C practises the same two setups as A5 and 5x. Their estimates refer to the setup, including variations.'
      }
    ],
    variants: {
      c1:'Boiler 3–4 · turbine 5–6 · condenser 6–1. For the final’s pump hint use v₁ ≈ v<sub>f</sub>(40°C).',
      c2:'Four states. Saturated liquid at 80°C fixes both the low pressure and v₁. The final’s pump hint applies directly.',
      b1:'Heat at constant pressure, then pin the piston. The second process starts where the first one ends.',
      b2:'Heat can cross the turbine casing. Use its surface temperature in the entropy balance.',
      b4:'Mixing alternative. The two inlets join at one outlet. The supplied air values apply to Paper A.',
      b5:'Ideal alternative. Saturated liquid at 10 kPa fixes T₁, so the pressure table gives the same v₁.',
      a1x:'The pin holds volume constant in both trials. Restart from the same initial state each time.',
      a2y:'The shaft power is known. The unknown is the mass flow at the specified pressure ratio.',
      a2z:'This compressor exchanges heat. Look up water properties at both states.',
      a5x:'Saturated liquid at 80°C gives both the pressure and the specific volume at the pump inlet.',
      a2x:'The motor input is given. Use the energy balance to find the heat transfer.'
    }
  };
})();
