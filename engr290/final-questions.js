// Practice questions and source-based exercises use the December handout's tables.
(() => {
  const m = String.raw;
  const link = (url,label) => `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
  const d2l = (id,label) => link(`https://online.camosun.ca/d2l/le/content/347881/viewContent/${id}/View`,label);
  const homework = (a,n) => `<a href="assignment-${a}-solutions.html#q${n}" target="_blank" rel="noopener">Assignment ${a}, Q${n} ↗</a>`;
  const packet = d2l(5506286,'Final tables, p. 1');
  const air = ['Air · constant specific heats',['R (kJ/kg·K)','cₚ (kJ/kg·K)','cᵥ (kJ/kg·K)','k'],['0.287','1.00','0.717','1.40']];
  const liquid = ['A-4 · Saturated water by temperature',['T (°C)','v<sub>f</sub> (m³/kg)','h<sub>f</sub> (kJ/kg)','s<sub>f</sub> (kJ/kg·K)'],
    ['40','0.001008','167.57','0.5725'],['45','0.001010','188.45','0.6387'],['115','0.001056','482.48','1.4739'],['120','0.001060','503.71','1.5276']];
  const sat = ['A-5 · Saturated water by pressure',['p (kPa)','T (°C)','v<sub>f</sub> (m³/kg)','h<sub>f</sub>','h<sub>fg</sub>','s<sub>f</sub>','s<sub>fg</sub>'],
    ['10','45.81','0.001010','191.83','2392.8','0.6493','7.5009']];
  const hot = ['A-6 · Superheated water',['p (MPa)','T (°C)','v (m³/kg)','h (kJ/kg)','s (kJ/kg·K)'],
    ['5.0','500','0.06857','3433.8','6.9759'],['5.0','600','0.07869','3666.5','7.2589'],
    ['6.0','500','0.05665','3422.2','6.8803'],['6.0','550','0.06101','3540.6','7.0288'],['6.0','600','0.06525','3658.4','7.1677']];
  const refLiquid = ['A-11 · Saturated R-134a',['T (°C)','p (MPa)','h<sub>f</sub> (kJ/kg)','s<sub>f</sub> (kJ/kg·K)'],['28','0.72675','88.61','0.3302']];
  const a = [
    {
      topic:'Piston and cylinder',figure:'air',
      stem:'The cylinder shown contains 0.200 m³ of air at 400 kPa and 0°C. A total of 50.0 kJ of heat is transferred to the air. Assume that the air behaves as an ideal gas.',
      parts:[
        'If the piston moves freely at constant pressure, calculate the final temperature and volume of the air and the work done by the air.',
        'Starting again at the initial conditions, the piston is now held in place by a pin. For the same heat input, calculate the final temperature, pressure and work.',
        'For the process in (b), determine the change in entropy of the air.'
      ],
      given:'Use R = 0.287, c<sub>p</sub> = 1.00 and c<sub>v</sub> = 0.717 kJ/(kg·K).',
      tables:[air],
      steps:[
        ['Find the mass common to both cases','Use absolute temperature. A kPa·m³ is a kJ, so the pressure and volume units already agree with R.',
          m`m=\frac{p_1 V_1}{R T_1}=\frac{400(0.200)}{0.287(273.15)}=1.02049\ \mathrm{kg}`],
        ['(a) Allow the piston to rise','At constant pressure with only boundary work, the heat input equals the enthalpy increase. Use the course’s rounded specific heats.',
          m`T_2=273.15+\frac{50.0}{1.02049(1.00)}=322.15\ \mathrm K`,
          m`\boxed{T_2=49.0^\circ\mathrm C}\quad V_2=0.200\,\frac{322.15}{273.15}=\boxed{0.2359\ \mathrm{m^3}}`,
          m`W_b=p(V_2-V_1)=400(0.235875-0.200)=\boxed{14.35\ \mathrm{kJ}}`],
        ['(b) Return to the initial state and fix the volume','There is no displacement, so all 50 kJ increase internal energy. The pressure ratio equals the absolute temperature ratio.',
          m`\boxed{W_b=0}\quad T_2=273.15+\frac{50.0}{1.02049(0.717)}=341.49\ \mathrm K`,
          m`\boxed{T_2=68.3^\circ\mathrm C}\quad p_2=400\,\frac{341.49}{273.15}=\boxed{500.1\ \mathrm{kPa}}`],
        ['(c) Calculate the entropy change','The volume term vanishes. The question asks for the whole air sample, so include its mass.',
          m`\Delta S=mc_v\ln\frac{T_2}{T_1}`,
          m`=1.02049(0.717)\ln\frac{341.49}{273.15}=\boxed{0.163\ \mathrm{kJ/K}}`]
      ],
      check:'The fixed piston gives the higher final temperature because it allows no work out. Do not carry the end state of part (a) into part (b).',
      source:`${homework(3,1)} supplies the free-piston data. In Schaum’s Thermodynamics for Engineers, 4th edition, the matching problem 4.60 is followed by a fixed-volume air problem, 4.61. The pin and entropy calculation combine the second constraint in the final instructions with the rigid-container method in ${homework(3,4)}. See ${d2l(5506257,'Week 9A, slide 28')} for the rounded air properties.`
    },
    {
      topic:'Air compressor',figure:'compressor',
      stem:'An insulated air compressor takes in air at 80 kPa and 25°C. The air leaves at 500 kPa through a 100 mm diameter pipe at a speed of 100 m/s. Neglect the inlet velocity and the change in elevation.',
      parts:[
        'Determine the discharge temperature and mass flow rate for reversible operation.',
        'Calculate the minimum power required to drive the compressor.',
        'A second compressor has an isentropic efficiency of 80%. For the same inlet state, discharge pressure and mass flow, calculate its discharge temperature and power input. The outlet is resized to maintain 100 m/s.'
      ],
      given:'For air take k = 1.40, R = 0.287 kJ/(kg·K) and c<sub>p</sub> = 1.00 kJ/(kg·K). Use enthalpy changes to define compressor efficiency.',
      tables:[air],
      steps:[
        ['(a) Locate the reversible discharge state','An adiabatic and reversible compression is isentropic. Use the ideal-gas relation with absolute temperatures.',
          m`T_{2s}=T_1\left(\frac{p_2}{p_1}\right)^{(k-1)/k}`,
          m`=298.15\left(\frac{500}{80}\right)^{0.4/1.4}=\boxed{503.3\ \mathrm K}`],
        ['Find the flow at the outlet','Convert the diameter to metres. Use density at the same point where the area and velocity are specified.',
          m`A_2=\frac{\pi(0.100)^2}{4}=0.007854\ \mathrm{m^2}`,
          m`\dot m=\frac{500(0.007854)(100)}{0.287(503.30)}=\boxed{2.719\ \mathrm{kg/s}}`],
        ['(b) Include the outlet kinetic energy','Dividing the squared speed by 2 gives J/kg. Divide by 1000 again to use kJ/kg.',
          m`\dot W_{\min}=\dot m\left[c_p(T_{2s}-T_1)+\frac{C_2^2}{2000}\right]`,
          m`=2.7186\left[1.00(503.30-298.15)+5\right]=\boxed{571.3\ \mathrm{kW}}`],
        ['(c) Hold mass flow fixed for the second compressor','Divide the ideal enthalpy rise by the compressor efficiency. Add the kinetic term after applying the efficiency.',
          m`T_{2a}=298.15+\frac{503.30-298.15}{0.80}=\boxed{554.6\ \mathrm K}`,
          m`\dot W_a=2.7186[1.00(554.59-298.15)+5]=\boxed{710.8\ \mathrm{kW}}`]
      ],
      check:'A real compressor needs more input than the reversible compressor. At constant discharge pressure the hotter air has a lower density, which explains the larger outlet required in (c).',
      source:`${homework(3,3)} matches the problem data in ${link('https://kchsz.sjf.stuba.sk/download/AFCH/AFCH_knihy/Thermodynamics_demystified.pdf#page=108','Thermodynamics Demystified, chapter 4, problem 22')}. Part (c) is a new efficiency variation. For a turbine version try Paper B, question 2.`
    },
    {
      topic:'Heat pump',figure:'heatPump',
      stem:'In the heat pump shown, R-134a enters an insulated compressor at 0.32 MPa and 6°C and leaves at 1.40 MPa and 75°C. Liquid leaves the condenser at 28°C. Air enters the condenser at 100 kPa and 20°C at a rate of 0.42 m³/s and leaves at 50°C.',
      parts:[
        'Determine the rate of heat transfer to the air and the mass flow rate of refrigerant.',
        'Calculate the compressor power and the coefficients of performance for heating and refrigeration.',
        'Calculate the rate of entropy production in the compressor, the expansion valve and the condenser separately.'
      ],
      given:'Take h<sub>3</sub> = 88.61 kJ/kg and s<sub>3</sub> ≈ s<sub>f</sub> at 28°C. For air use R = 0.287 and c<sub>p</sub> = 1.005 kJ/(kg·K). Neglect pressure drops, heat loss to the room and changes in kinetic and potential energy.',
      tables:[
        refLiquid,
        ['A-12 · Saturated R-134a by pressure',['p (MPa)','h<sub>f</sub> (kJ/kg)','h<sub>fg</sub> (kJ/kg)','s<sub>f</sub>','s<sub>g</sub>'],['0.32','53.31','195.35','0.2089','0.9177']],
        ['A-13 · R-134a vapour',['p (MPa)','T (°C)','h (kJ/kg)','s (kJ/kg·K)'],['0.32','2.48 (sat.)','248.66','0.9177'],['0.32','10','255.65','0.9427'],['1.40','70','295.31','0.9658'],['1.40','80','307.10','0.9997']]
      ],
      steps:[
        ['Interpolate the compressor states','Use the saturation row and 10°C at 0.32 MPa. At 1.40 MPa the discharge temperature is halfway between 70 and 80°C. Enthalpies are in kJ/kg and entropies in kJ/(kg·K).',
          m`f=\frac{6-2.48}{10-2.48}=0.46809`,
          m`h_1=248.66+f(255.65-248.66)=251.932`,
          m`s_1=0.9177+f(0.9427-0.9177)=0.92940`,
          m`h_2=\frac{295.31+307.10}{2}=301.205`,
          m`s_2=\frac{0.9658+0.9997}{2}=0.98275`],
        ['(a) Balance energy across the condenser','Use the inlet air volume flow to find its mass flow. The refrigerant releases exactly the energy the air gains.',
          m`\dot m_a=\frac{100(0.42)}{0.287(293.15)}=0.4992\ \mathrm{kg/s}`,
          m`\dot Q_H=0.4992(1.005)(50-20)=\boxed{15.05\ \mathrm{kW}}`,
          m`\dot m_r=\frac{15.051}{301.205-88.61}=\boxed{0.07080\ \mathrm{kg/s}}`],
        ['(b) Find the power and both COPs','The useful heat for the refrigerator is the heat absorbed at the evaporator. It is smaller than the condenser duty by the compressor input.',
          m`\dot W_c=0.0707965(301.205-251.932)=\boxed{3.49\ \mathrm{kW}}`,
          m`\mathrm{COP}_{HP}=\frac{15.051}{3.4884}=\boxed{4.31}`,
          m`\mathrm{COP}_R=\mathrm{COP}_{HP}-1=\boxed{3.31}`],
        ['(c) Locate the valve outlet','An adiabatic throttle conserves enthalpy. Use the saturation data at 0.32 MPa to find the quality, then the outlet entropy.',
          m`h_4=h_3=88.61,\quad s_3\simeq s_f(28^\circ\mathrm C)=0.3302`,
          m`x_4=\frac{88.61-53.31}{195.35}=0.18070`,
          m`s_4=0.2089+x_4(0.9177-0.2089)=0.33698`],
        ['Apply three separate entropy balances','Each control volume is insulated from the room. Include both the air and refrigerant for the condenser. Keep extra digits because the two contributions nearly cancel.',
          m`\dot S_{\mathrm{gen,c}}=0.0707965(0.98275-0.92940)`,
          m`=\boxed{0.00378\ \mathrm{kW/K}}`,
          m`\dot S_{\mathrm{gen,v}}=0.0707965(0.33698-0.3302)`,
          m`=\boxed{0.000480\ \mathrm{kW/K}}`,
          m`\dot S_{\mathrm{gen,cond}}=\dot m_a c_{p,a}\ln\frac{323.15}{293.15}+\dot m_r(s_3-s_2)`,
          m`=0.048882-0.046198=\boxed{0.00268\ \mathrm{kW/K}}`]
      ],
      check:'All three entropy production rates are positive. The two coefficients of performance differ by one.',
      source:`${packet} gives h₃ = 88.61 kJ/kg. That matches R-134a liquid at 28°C. ${d2l(5506261,'Week 10A, example 6.8')} uses R-22 at the same liquid temperature. This R-134a version draws on ${link('https://www.sfu.ca/~mbahrami/ENSC%20388/Assignments/A6/Assignment6_problems.pdf','SFU, problem 2')}. The clue alone leaves several cycles possible.`
    },
    {
      topic:'Heat exchanger',figure:'exchanger',
      stem:'An air stream is heated from 17°C to 52°C at a constant pressure of 100 kPa. In the counterflow heat exchanger shown, saturated water vapour enters at 100 kPa and leaves as saturated liquid at the same pressure. The unit is insulated from the surroundings.',
      parts:[
        'How many kilograms of steam are required per kilogram of air?',
        'Determine the entropy produced in the heat exchanger per kilogram of air.',
        'If the same change in air temperature is obtained by a paddle wheel in an insulated duct, calculate the work input and the entropy produced per kilogram of air. Which process produces less entropy?'
      ],
      given:'Neglect changes in kinetic and potential energy. For the air, h<sub>1</sub> = 290.16 and h<sub>2</sub> = 325.31 kJ/kg. Take s<sub>1</sub> = 1.66802 and s<sub>2</sub> = 1.78249 kJ/(kg·K).',
      tables:[
        ['Air · supplied properties',['State','T (K)','h (kJ/kg)','s° (kJ/kg·K)'],['1','290','290.16','1.66802'],['2','325','325.31','1.78249']],
        ['A-5 · Saturated water',['p (kPa)','h<sub>f</sub>','h<sub>fg</sub>','h<sub>g</sub>','s<sub>f</sub>','s<sub>fg</sub>','s<sub>g</sub>'],['100','417.46','2258.0','2675.5','1.3026','6.0568','7.3594']]
      ],
      steps:[
        ['(a) Balance the two streams','Choose a control volume around the whole exchanger. Heat transferred internally cancels. Steam gives up its latent heat as the air gains enthalpy.',
          m`\dot m_a(h_2-h_1)=\dot m_s(h_3-h_4)`,
          m`r=\frac{\dot m_s}{\dot m_a}=\frac{325.31-290.16}{2258.0}=\boxed{0.01557\ \frac{\mathrm{kg\ steam}}{\mathrm{kg\ air}}}`],
        ['(b) Account for the entropy lost by the steam','At constant air pressure the supplied entropy difference can be used directly. The steam passes from vapour to liquid, so its entropy change is negative.',
          m`\frac{\dot S_{\rm gen}}{\dot m_a}=(s_2^\circ-s_1^\circ)+r(s_4-s_3)`,
          m`=(1.78249-1.66802)-0.0155669(6.0568)`,
          m`=\boxed{0.02018\ \mathrm{kJ/(kg_{air}\,K)}}`],
        ['(c) Draw a new boundary around the duct','The air is the only mass stream. Shaft work raises the air enthalpy. The insulated wall passes no entropy by heat transfer.',
          m`w_{\rm in}=325.31-290.16=\boxed{35.15\ \mathrm{kJ/kg}}`,
          m`s_{\rm gen}=1.78249-1.66802=\boxed{0.11447\ \mathrm{kJ/(kg\,K)}}`]
      ],
      check:'The exchanger produces less entropy. Both results must be nonnegative. If you get 0.11447 for the exchanger, you counted only the air.',
      source:`All four air values in ${packet} match the 290 and 325 K rows of ${d2l(5350197,'Table A-17')}. The steam conditions and paddle wheel are plausible practice choices drawn from a ${link('https://www.mhtlab.uwaterloo.ca/courses/me354/tutorials/pdffiles/Winter07_tut/ME354-Tut2_w07.pdf','Waterloo tutorial')}. The air values do not specify the other stream.`
    },
    {
      topic:'Simple Rankine cycle',figure:'plant',
      stem:'In the simple Rankine cycle shown, water enters the pump at 10 kPa and 40°C. Steam enters the turbine at 5.70 MPa and 580°C. The turbine develops 40 MW and has an isentropic efficiency of 85%. Assume an ideal pump and neglect pressure drops in the boiler and condenser.',
      parts:[
        'Calculate the quality of the steam leaving the turbine and the thermal efficiency of the cycle.',
        'Determine the mass flow rate of steam and the minimum inside diameter of the turbine inlet pipe if the velocity is limited to 10 m/s.',
        'How much cooling water is required per second if it enters the condenser at 20°C and leaves at 30°C?'
      ],
      given:'Take v<sub>1</sub> = v<sub>f</sub> at T<sub>1</sub>. Use the saturated-liquid approximation for inlet enthalpy and c<sub>p</sub> = 4.18 kJ/(kg·K) for the cooling water.',
      tables:[liquid.slice(0,3),sat,hot],
      steps:[
        ['(a) Account for the pump','At 10 kPa water boils at 45.81°C. State 1 is a compressed liquid, so use the saturated-liquid row at 40°C. Convert 5.70 MPa to 5700 kPa.',
          m`w_p=v_1(p_2-p_1)=0.001008(5700-10)=5.7355\ \mathrm{kJ/kg}`,
          m`h_2=167.57+5.7355=173.306\ \mathrm{kJ/kg}`],
        ['Interpolate at the turbine inlet','In A-6, first interpolate to 580°C in each pressure block. The 5 MPa block spans 500–600°C. The 6 MPa block spans 550–600°C. Apply the fractions to h, s and v.',
          m`h_{5}=3433.8+0.8(3666.5-3433.8)=3619.96`,
          m`h_{6}=3540.6+0.6(3658.4-3540.6)=3611.28`,
          m`h_3=3619.96+0.70(3611.28-3619.96)=3613.884`,
          m`s_3=7.20230+0.70(7.11214-7.20230)=7.139188`,
          m`v_3=0.076666+0.70(0.063554-0.076666)=0.067488\ \mathrm{m^3/kg}`],
        ['Find the ideal and actual turbine exits','At 10 kPa the ideal exhaust is wet steam. Use the efficiency on the ideal enthalpy drop before calculating the actual quality.',
          m`x_{4s}=\frac{7.139188-0.6493}{7.5009}=0.86521`,
          m`h_{4s}=191.83+0.865215(2392.8)=2262.12`,
          m`w_t=0.85(3613.884-2262.115)=1149.00\ \mathrm{kJ/kg}`,
          m`h_4=3613.884-1149.003=2464.88\ \mathrm{kJ/kg}`,
          m`x_4=\frac{2464.88-191.83}{2392.8}=\boxed{0.9500}`],
        ['Calculate cycle efficiency','Boiler heat runs from the pump discharge to the turbine inlet. Subtract pump consumption from turbine output.',
          m`\eta_{\rm th}=\frac{w_t-w_p}{h_3-h_2}=\frac{1149.00-5.7355}{3613.884-173.306}=\boxed{33.23\%}`],
        ['(b) Size the inlet pipe','The stated power belongs to the turbine. Use the specific volume at its inlet for the flow area.',
          m`\dot m_s=\frac{40\,000}{1149.003}=\boxed{34.81\ \mathrm{kg/s}}`,
          m`D_{\min}=\sqrt{\frac{4(34.813)(0.067488)}{\pi(10)}}=\boxed{0.547\ \mathrm m}`],
        ['(c) Balance the condenser','The steam cools from 4 to 1, including the subcooling at the end.',
          m`\dot m_{\rm cw}=\frac{\dot m_s(h_4-h_1)}{c_{p,w}(T_{\rm out}-T_{\rm in})}`,
          m`=\frac{34.813(2464.88-167.57)}{4.18(30-20)}=\boxed{1913\ \mathrm{kg/s}}`]
      ],
      check:'The actual turbine exhaust has higher enthalpy than the ideal exhaust. This plant produces just under 40 MW net after driving the pump.',
      source:`${packet} explicitly directs you to use v₁ = v<sub>f</sub>(T₁). ${homework(4,2)} has a subcooled inlet, a specified turbine efficiency and a pipe-size question. Here the pressure losses are removed, so use the two specified pressures throughout. The answers change accordingly.`
    }
  ];
  const b = [
    {
      topic:'Piston with a stop',figure:'steam',sketch:'pv',
      stem:'A cylinder contains 1.00 kg of water at 200 kPa with a quality of 20%. Heat is added at constant pressure until the temperature reaches 400°C. A pin is then inserted to prevent piston movement. Heat is removed until the pressure drops to 100 kPa.',
      parts:[
        'Determine the work done by the water and the heat transferred during the constant-pressure process.',
        'Determine the phase and quality, if applicable, at the end of the constant-volume process.',
        'Calculate the work and heat transfer during the second process. Sketch both processes on a p–v diagram.'
      ],
      given:'State the direction of each heat transfer. Neglect kinetic and potential energy changes.',
      tables:[
        ['A-5 · Saturated water',['p (kPa)','v<sub>f</sub>','v<sub>g</sub>','u<sub>f</sub>','u<sub>fg</sub>','h<sub>f</sub>','h<sub>fg</sub>'],['100','0.001043','1.6940','417.36','2088.7','417.46','2258.0'],['200','0.001061','0.8857','504.49','2025.0','504.70','2201.9']],
        ['A-6 · Superheated water',['p (kPa)','T (°C)','v (m³/kg)','u (kJ/kg)','h (kJ/kg)'],['200','400','1.5493','2966.7','3276.6']]
      ],
      steps:[
        ['(a) Find the initial mixture properties','At 200 kPa, state 1 is a saturated mixture. State 2 at 400°C is superheated.',
          m`v_1=0.001061+0.20(0.8857-0.001061)=0.17799\ \mathrm{m^3/kg}`,
          m`h_1=504.70+0.20(2201.9)=945.08\ \mathrm{kJ/kg}`],
        ['Find the first-stage work and heat','At constant pressure the boundary work equals pressure times volume change. Heat input equals the enthalpy increase for this process.',
          m`W_{12}=200(1)(1.5493-0.17799)=\boxed{274.3\ \mathrm{kJ\ out}}`,
          m`Q_{12}=1(3276.6-945.08)=\boxed{2331.5\ \mathrm{kJ\ in}}`],
        ['(b) Use the volume trapped by the pin','At 100 kPa the specific volume lies between the two saturation limits. The final state is a wet mixture.',
          m`v_3=v_2=1.5493\ \mathrm{m^3/kg}`,
          m`x_3=\frac{1.5493-0.001043}{1.6940-0.001043}=\boxed{0.9145}`],
        ['(c) Apply the closed-system first law','No volume change means zero boundary work. Use internal energy here. On a p–v plot draw a horizontal arrow to the right at 200 kPa followed by a vertical arrow down to 100 kPa.',
          m`u_3=417.36+0.914528(2088.7)=2327.54\ \mathrm{kJ/kg}`,
          m`\boxed{W_{23}=0}\quad Q_{23}=1(2327.54-2966.7)=\boxed{-639.2\ \mathrm{kJ}}`]
      ],
      check:'639.2 kJ leaves the water during cooling. The vertical segment encloses no area under the p–v path.',
      source:`The first stage follows ${d2l(5506259,'Week 7B, example 3.1')}. Locking the piston adds the second constraint specified in the final instructions.`
    },
    {
      topic:'Steam turbine',figure:'turbine',
      stem:'Steam enters a turbine at 3 MPa and 400°C with a velocity of 160 m/s. It leaves as saturated vapour at 100°C with a velocity of 100 m/s. The shaft delivers 540 kJ for each kilogram of steam passing through the turbine. Heat transfer takes place at an average surface temperature of 350 K.',
      parts:[
        'Calculate the heat transferred per kilogram of steam. State its direction.',
        'Determine the entropy produced per kilogram of steam.',
        'If the turbine delivers 2.70 MW, calculate the mass flow rate and the rate of heat transfer.'
      ],
      given:'Assume steady operation and neglect elevation changes.',
      tables:[
        ['A-4 · Saturated water',['T (°C)','h<sub>f</sub>','h<sub>g</sub>','s<sub>f</sub>','s<sub>g</sub>'],['100','419.04','2676.1','1.3069','7.3549']],
        ['A-6 · Superheated water',['p (MPa)','T (°C)','h (kJ/kg)','s (kJ/kg·K)'],['3','400','3230.9','6.9212']]
      ],
      steps:[
        ['(a) Select the exit properties','Use A-6 for the inlet. At the outlet use the saturated vapour column in the temperature table at 100°C. Keep the kinetic term in kJ/kg.',
          m`h_1=3230.9,\quad h_2=2676.1\ \mathrm{kJ/kg}`,
          m`\Delta ke=\frac{100^2-160^2}{2000}=-7.8\ \mathrm{kJ/kg}`],
        ['Balance energy per kilogram','Take heat into the turbine and work out as positive. The negative result means that the turbine loses heat.',
          m`q=w_{\rm out}+h_2-h_1+\Delta ke`,
          m`=540+2676.1-3230.9-7.8=\boxed{-22.6\ \mathrm{kJ/kg}}`],
        ['(b) Apply the entropy balance','Use the casing temperature in the heat-transfer term. Keep the negative sign on q.',
          m`s_{\rm gen}=s_2-s_1-\frac{q}{T_b}`,
          m`=7.3549-6.9212-\frac{-22.6}{350}=\boxed{0.4983\ \mathrm{kJ/(kg\,K)}}`],
        ['(c) Convert to rates','Convert MW to kW before dividing by specific work.',
          m`\dot m=\frac{2700}{540}=\boxed{5.00\ \mathrm{kg/s}}`,
          m`\dot Q=5.00(-22.6)=\boxed{-113\ \mathrm{kW}}`]
      ],
      check:'The outgoing heat carries entropy away, so the entropy generated inside the turbine exceeds the increase in steam entropy.',
      source:`${d2l(5506261,'Week 10A, example 6.6')} supplies the inlet, exit and boundary data. The last part adds a shaft rating to test the conversion from specific quantities to rates.`
    },
    {
      topic:'Ideal refrigerator',figure:'fridge',
      stem:'An ideal vapour-compression refrigerator uses R-134a at a flow rate of 5.00 kg/min. Saturated vapour enters the compressor at −10°C. Saturated liquid leaves the condenser at 28°C. The refrigerant passes through an expansion valve before entering the evaporator.',
      parts:[
        'Determine the enthalpy of the refrigerant at the compressor discharge and at the evaporator inlet.',
        'Calculate the compressor power and the refrigeration capacity in kW and in tons of refrigeration.',
        'Determine the coefficient of performance of the refrigerator. What would the coefficient of performance be if the same unit were used as a heat pump?'
      ],
      given:'Take h<sub>3</sub> = 88.61 kJ/kg. One ton of refrigeration is 3.52 kW. Neglect pressure drops and changes in kinetic and potential energy.',
      tables:[
        refLiquid,
        ['A-11 · Saturated R-134a vapour',['T (°C)','h<sub>g</sub> (kJ/kg)','s<sub>g</sub> (kJ/kg·K)'],['−12','240.15','0.9267'],['−8','242.54','0.9239']],
        ['A-13 · R-134a vapour',['p (MPa)','T (°C)','h (kJ/kg)','s (kJ/kg·K)'],['0.70','30','265.37','0.9197'],['0.70','40','275.93','0.9539'],['0.80','Sat.','264.15','0.9066'],['0.80','40','273.66','0.9374']]
      ],
      steps:[
        ['(a) Locate the inlet and condenser pressure','At −10°C the inlet properties are midway between the two saturated vapour rows. Use the saturation pressure at 28°C for the high side.',
          m`h_1=\frac{240.15+242.54}{2}=241.345\ \mathrm{kJ/kg}`,
          m`s_1=\frac{0.9267+0.9239}{2}=0.9253\ \mathrm{kJ/(kg\,K)}`,
          m`p_2=p_3=0.72675\ \mathrm{MPa},\quad s_2=s_1`],
        ['Interpolate first in entropy, then in pressure','Find h at s = 0.9253 within each pressure block. Throttling through the valve leaves the enthalpy unchanged.',
          m`h_{0.7}=265.37+\frac{0.9253-0.9197}{0.9539-0.9197}(275.93-265.37)=267.099`,
          m`h_{0.8}=264.15+\frac{0.9253-0.9066}{0.9374-0.9066}(273.66-264.15)=269.924`,
          m`h_2=267.099+0.2675(269.924-267.099)`,
          m`\boxed{h_2=267.85\ \mathrm{kJ/kg}}\quad\boxed{h_4=h_3=88.61\ \mathrm{kJ/kg}}`],
        ['(b) Use the flow in kg/s','The compressor consumes work from 1 to 2. The evaporator absorbs heat from 4 to 1.',
          m`\dot W_c=\frac{5}{60}(267.855-241.345)=\boxed{2.21\ \mathrm{kW}}`,
          m`\dot Q_L=\frac{5}{60}(241.345-88.61)=\boxed{12.73\ \mathrm{kW}}`,
          m`\frac{12.728}{3.52}=\boxed{3.62\ \mathrm{tons}}`],
        ['(c) Change the useful output','For heating, the useful energy is the condenser heat rejection.',
          m`\mathrm{COP}_R=\frac{12.728}{2.209}=\boxed{5.76}`,
          m`\mathrm{COP}_{HP}=1+\mathrm{COP}_R=\boxed{6.76}`]
      ],
      check:'The condenser rejects about 14.94 kW. Rounding the compressor discharge enthalpy to 267.9 kJ/kg can give a refrigeration COP of 5.75.',
      source:`Moran and Shapiro, 5th edition, problem 10.3 uses these two temperatures and this flow rate. This ideal cycle also fits h₃ in ${packet}. Compare ${link('https://resources.saylor.org/wwwresources/archived/site/wp-content/uploads/2013/01/ME103-6.3_Assesment_Answers.pdf#page=11','Saylor, set 7, p. 11')} and the different pressures in ${homework(4,3)}. Only a specified saturated liquid fixes the high pressure from temperature alone.`
    },
    {
      topic:'Mixing chamber',figure:'mixer',
      stem:'In an open feedwater heater, water at 45°C enters at the rate of 4.00 kg/s and is mixed with steam at 250°C entering at the rate of 0.500 kg/s. All three streams are at 600 kPa. The heater is well insulated and operates at steady state.',
      parts:[
        'Calculate the mass flow rate and specific enthalpy at the outlet.',
        'Determine the condition and temperature of the water leaving the heater.',
        'Calculate the rate of entropy production in the heater.'
      ],
      given:'Use saturated-liquid properties at the same temperature for compressed liquid. Neglect changes in velocity and elevation.',
      tables:[
        liquid,
        ['A-5 · Saturated water',['p (kPa)','T (°C)','h<sub>f</sub> (kJ/kg)','h<sub>g</sub> (kJ/kg)'],['600','158.85','670.56','2756.8']],
        ['A-6 · Superheated water',['p (kPa)','T (°C)','h (kJ/kg)','s (kJ/kg·K)'],['600','250','2957.2','7.1816']]
      ],
      steps:[
        ['(a) Combine the two inlets','The streams mix directly. Balance mass first, then divide the total incoming enthalpy rate by the outgoing mass flow.',
          m`\dot m_3=4.00+0.500=\boxed{4.50\ \mathrm{kg/s}}`,
          m`h_3=\frac{4(188.45)+0.5(2957.2)}{4.5}=\boxed{496.09\ \mathrm{kJ/kg}}`],
        ['(b) Check the phase before interpolating','At 600 kPa the saturated liquid has h = 670.56 kJ/kg. The lower outlet value means compressed liquid. Interpolate in the saturated-liquid temperature table.',
          m`f=\frac{496.089-482.48}{503.71-482.48}=0.64102`,
          m`T_3=115+0.64102(120-115)=\boxed{118.2^\circ\mathrm C}`],
        ['(c) Interpolate entropy with the same fraction','For the insulated chamber, entropy production equals the outgoing entropy flow minus both inlet flows.',
          m`s_3=1.4739+0.64102(1.5276-1.4739)=1.50832`,
          m`\dot S_{\rm gen}=4.5(1.50832)-4(0.6387)-0.5(7.1816)`,
          m`=\boxed{0.642\ \mathrm{kW/K}}`]
      ],
      check:'The outlet is warmer than the incoming liquid and cooler than the 158.85°C saturation temperature. Calculating quality here would give a negative value.',
      source:`This is the mixing alternative from ${d2l(5506261,'Week 10A, example 5.15')}. ${homework(3,7)} changes which flow is unknown. Paper A is the closer match to the supplied air data for question 4.`
    },
    {
      topic:'Ideal Rankine cycle',figure:'ideal',
      stem:'The ideal Rankine cycle shown operates between 6.00 MPa and 10 kPa. Steam enters the turbine at 500°C. Saturated liquid leaves the condenser. The plant supplies 20.0 MW of net power.',
      parts:[
        'Determine the steam quality at the turbine exit and the work required by the pump per kilogram of water.',
        'Calculate the thermal efficiency and the mass flow rate of steam.',
        'Calculate the rates of heat addition in the boiler and heat rejection in the condenser.'
      ],
      given:'Assume steady flow. Include the pump work. Neglect kinetic and potential energy changes.',
      tables:[sat,[hot[0],hot[1],hot[4]]],
      steps:[
        ['(a) Expand the steam isentropically','Read h₃ and s₃ at 6 MPa and 500°C. The ideal turbine preserves entropy. At 10 kPa the outlet is in the two-phase region.',
          m`x_4=\frac{s_3-s_f}{s_{fg}}=\frac{6.8803-0.6493}{7.5009}=\boxed{0.8307}`,
          m`h_4=191.83+0.83070(2392.8)=2179.53\ \mathrm{kJ/kg}`],
        ['Calculate the pump work','The pump inlet is saturated liquid at 10 kPa. Use kPa for both pressures.',
          m`w_p=0.001010(6000-10)=\boxed{6.050\ \mathrm{kJ/kg}}`,
          m`h_2=191.83+6.0499=197.88\ \mathrm{kJ/kg}`],
        ['(b) Use the net rating','Subtract pump work from the turbine work before using the 20 MW rating.',
          m`w_{\rm net}=3422.2-2179.53-6.0499=1236.62\ \mathrm{kJ/kg}`,
          m`\eta_{\rm th}=\frac{1236.62}{3422.2-197.88}=\boxed{38.35\%}`,
          m`\dot m_s=\frac{20\,000}{1236.62}=\boxed{16.17\ \mathrm{kg/s}}`],
        ['(c) Cross-check the heat rates','Multiply the specific enthalpy differences by steam flow. Divide kW by 1000 to get MW.',
          m`\dot Q_{\rm in}=\frac{16.1731(3422.2-197.88)}{1000}=\boxed{52.15\ \mathrm{MW}}`,
          m`\dot Q_{\rm out}=\frac{16.1731(2179.53-191.83)}{1000}=\boxed{32.15\ \mathrm{MW}}`]
      ],
      check:'The heat-rate difference is 20.00 MW. If the 20 MW label referred to turbine output alone, the flow would be 16.09 kg/s.',
      source:`${homework(4,1)} gives these boiler and condenser conditions. Moving the 20 MW label from the turbine to net plant output changes which work belongs in the denominator. See also ${d2l(5506264,'Week 11B, example 6.1')}.`
    }
  ];
  const extra = {
    topic:'Compressor heat transfer',figure:'extra',
    stem:'A motor supplies 400 kW to the compressor shown. Air is drawn in at 80 kPa and 20°C. At the outlet, the air is at 800 kPa and 200°C and flows at 20 m/s through a pipe of inside diameter 100 mm.',
    parts:[
      'Determine the mass flow rate of air.',
      'Calculate the rate of heat transfer between the compressor and its surroundings and indicate its direction.',
      'If heat transfer occurs at an average boundary temperature of 300 K, determine the rate of entropy production.'
    ],
    given:'Assume steady operation with negligible inlet velocity and elevation change. For air use c<sub>p</sub> = 1.00 and R = 0.287 kJ/(kg·K).',
    tables:[air],
    steps:[
      ['(a) Find the outlet specific volume and mass flow','The outlet temperature is given. Use it directly with the outlet pressure and area.',
        m`v_2=\frac{RT_2}{p_2}=\frac{0.287(473.15)}{800}=0.16974\ \mathrm{m^3/kg}`,
        m`\dot m=\frac{\pi(0.100)^2(20)}{4(0.16974)}=\boxed{0.9254\ \mathrm{kg/s}}`],
      ['(b) Balance the energy rates','Take both shaft input and incoming heat as positive. The motor supplies more power than the stream gains, so heat leaves through the casing.',
        m`\dot Q+\dot W_{\rm in}=\dot m\left[c_p(T_2-T_1)+\frac{C_2^2}{2000}\right]`,
        m`\dot Q=0.9254[1.00(200-20)+0.20]-400`,
        m`=\boxed{-233.2\ \mathrm{kW}}`],
      ['(c) Include the change of pressure','Use kelvins in the temperature ratio. The air loses entropy while the compressor generates entropy.',
        m`s_2-s_1=1.00\ln\frac{473.15}{293.15}-0.287\ln\frac{800}{80}`,
        m`=-0.18211\ \mathrm{kJ/(kg\,K)}`,
        m`\dot S_{\rm gen}=0.9254(-0.18211)-\frac{-233.24}{300}`,
        m`=\boxed{0.609\ \mathrm{kW/K}}`]
    ],
    check:'The air gains about 166.8 kW and 233.2 kW leaves as heat. Together they account for all 400 kW supplied by the motor.',
    source:`${homework(3,3)} matches problem 22 in ${link('https://kchsz.sjf.stuba.sk/download/AFCH/AFCH_knihy/Thermodynamics_demystified.pdf#page=108','Thermodynamics Demystified, chapter 4')}. This variant uses the data from the very next problem, 23. It supplies power and asks for heat transfer. The entropy part is new practice based on ${d2l(5506261,'Week 10A')}.`
  };
  // Short optional drills use the adjacent exercise data and original follow-up parts.
  const book = (assignment, question, match, neighbour) =>
    `${homework(assignment,question)} corresponds to problem ${match} in ${link('https://studylib.net/doc/26095417/-schaum-s-outlines--merle-c.-potter--craig-w.-somerton---...', 'Schaum’s Thermodynamics for Engineers, 4th edition')}. This practice adapts the adjacent problem ${neighbour}.`;
  const neighbours = {
    a1x: {
      topic:'Rigid air cylinder', figure:'fixed',
      stem:'A pin holds a piston in place. The air initially occupies 8000 cm³ at 800 kPa and 100°C. Consider two separate tests, each starting at this state. Treat air as an ideal gas with constant specific heats.',
      parts:[
        'For a final pressure of 200 kPa, find the final temperature in K and the heat transferred. State the direction of heat transfer.',
        'Repeat for a final pressure of 3000 kPa.',
        'Determine the boundary work and the entropy change of the air for each test.'
      ],
      given:'Use R = 0.287 and c<sub>v</sub> = 0.717 kJ/(kg·K).',
      tables:[air],
      steps:[
        ['Find the fixed mass','One cubic metre contains a million cubic centimetres. Use the initial state for both tests.',
          m`m=\frac{(800)(0.00800)}{(0.287)(373.15)}=0.0597606\ \mathrm{kg}`],
        ['(a) Cool the air','The volume is fixed. Use the pressure ratio to find the absolute temperature.',
          m`T_2=373.15(200/800)=\boxed{93.29\ \mathrm K}`,
          m`Q=(0.0597606)(0.717)(93.2875-373.15)`,
          m`=\boxed{-11.99\ \mathrm{kJ}}\quad\text{(heat out)}`],
        ['(b) Heat the original sample','Return to the same initial state.',
          m`T_2=373.15(3000/800)=\boxed{1399.31\ \mathrm K}`,
          m`Q=(0.0597606)(0.717)(1399.31-373.15)`,
          m`=\boxed{43.97\ \mathrm{kJ}}\quad\text{(heat in)}`],
        ['(c) Compare the entropy changes','The boundary is stationary in both tests. The absolute temperature ratio equals the pressure ratio.',
          m`\boxed{W_b=0}\qquad\Delta S=m c_v\ln(p_2/p_1)`,
          m`\Delta S_a=\boxed{-0.0594\ \mathrm{kJ/K}}\quad\Delta S_b=\boxed{0.0566\ \mathrm{kJ/K}}`]
      ],
      check:'Heat leaves when the pressure drops. The air can lose entropy as it cools. A negative entropy change of the air is different from negative entropy production.',
      source:book(3,1,'4.60','4.61')+' The pair switches from constant pressure to constant volume. The entropy comparison is additional practice.'
    },
    a2x:extra,
    a2y:{
      topic:'Compressor mass flow',figure:'massCompressor',
      stem:'Air enters an insulated compressor at 50 kPa and 20°C. The discharge pressure is 400 kPa. A 5.00 kW motor drives the compressor. Assume ideal-gas behaviour and neglect changes in velocity and elevation.',
      parts:[
        'For reversible operation, calculate the exit temperature and the maximum mass flow rate.',
        'Determine the inlet volume flow rate.',
        'The same mass flow is required with a compressor of isentropic efficiency 80%. Determine the new outlet temperature and power required.'
      ],
      given:'Take k = 1.40, R = 0.287 kJ/(kg·K) and c<sub>p</sub> = 1.00 kJ/(kg·K).',
      tables:[air],
      steps:[
        ['(a) Find the reversible outlet','Use kelvin. The ideal compression gives the smallest work per kilogram at the specified pressure.',
          m`T_{2s}=293.15(400/50)^{0.4/1.4}=\boxed{531.03\ \mathrm K}`,
          m`\dot m=\frac{5.00}{1.00(531.026-293.15)}=\boxed{0.02102\ \mathrm{kg/s}}`],
        ['(b) Use the density at the inlet','Volume flow depends on the position in the compressor.',
          m`\dot V_1=\frac{\dot m R T_1}{p_1}=\frac{0.0210194(0.287)(293.15)}{50}`,
          m`=\boxed{0.03537\ \mathrm{m^3/s}}`],
        ['(c) Hold the mass flow fixed','Divide the ideal rise by efficiency. The higher required power exceeds the original motor rating.',
          m`T_2=293.15+\frac{531.026-293.15}{0.80}=\boxed{590.49\ \mathrm K}`,
          m`\dot W_{\rm in}=\frac{5.00}{0.80}=\boxed{6.25\ \mathrm{kW}}`]
      ],
      check:'At fixed mass flow the 80% compressor needs 25% more power than the ideal compressor.',
      source:book(3,3,'4.93','4.92')+' The volume flow and efficiency parts are extra practice.'
    },
    a2z:{
      topic:'Steam compressor',figure:'steamCompressor',
      stem:'Saturated water vapour at 50°C enters a compressor at 0.0100 kg/s. Steam leaves at 800 kPa and 200°C. The compressor receives 6.00 kW of shaft power. Neglect velocity and elevation changes.',
      parts:[
        'Determine the heat transfer rate and its direction.',
        'If heat crosses the boundary at a uniform temperature of 270 K, find the entropy production rate.',
        'For the same inlet, outlet and shaft power, find the highest uniform boundary temperature consistent with the second law.'
      ],
      tables:[
        ['A-4 · Saturated water vapour',['T (°C)','p (kPa)','h<sub>g</sub>','s<sub>g</sub>'],['50','12.349','2592.1','8.0763']],
        ['A-6 · Superheated water',['p (MPa)','T (°C)','h','s'],['0.80','200','2839.3','6.8158']]
      ],
      steps:[
        ['(a) Read the two states','Use the vapour column in A-4 at 50°C. At 0.80 MPa the saturation temperature is 170.43°C, so use A-6 at 200°C.',
          m`\dot Q=\dot m(h_2-h_1)-\dot W_{\rm in}`,
          m`=0.0100(2839.3-2592.1)-6.00=\boxed{-3.528\ \mathrm{kW}}`],
        ['(b) Retain the negative heat rate','Heat leaves the steam. Entropy leaves with that heat.',
          m`\dot S_{\rm gen}=0.0100(6.8158-8.0763)-\frac{-3.528}{270}`,
          m`=\boxed{0.000462\ \mathrm{kW/K}}`],
        ['(c) Find the limiting temperature','At the upper bound the entropy carried out by heat exactly offsets the entropy decrease of the steam.',
          m`0\le -0.012605+\frac{3.528}{T_b}`,
          m`T_{b,\max}=\frac{3.528}{0.012605}=\boxed{279.89\ \mathrm K}`]
      ],
      check:'Heat leaves at 3.528 kW. At a higher boundary temperature it carries away less entropy per unit of heat.',
      source:book(3,3,'4.93','4.94')+' The original asks for heat transfer. The two entropy parts extend the exercise using the Week 10A balance.'
    },
    a5x:{
      topic:'Rankine efficiency',figure:'tempPlant',
      stem:'An ideal Rankine cycle has saturated liquid water leaving the condenser at 80°C. The pump raises the pressure to 2.00 MPa. The boiler outlet temperature is 500°C. Neglect pressure drops and changes in kinetic and potential energy.',
      parts:[
        'Find the condenser pressure and the pump work per kilogram of water.',
        'Determine the quality at the turbine outlet and the thermal efficiency of the cycle. Include the pump work.',
        'Compare with the efficiency obtained by neglecting pump work and with the Carnot efficiency between the same temperature limits.'
      ],
      given:'Use v<sub>1</sub> = v<sub>f</sub> at T<sub>1</sub>.',
      tables:[
        ['A-4 · Saturated water',['T (°C)','p (kPa)','v<sub>f</sub>','h<sub>f</sub>','h<sub>fg</sub>','s<sub>f</sub>','s<sub>fg</sub>'],['80','47.39','0.001029','334.91','2308.8','1.0753','6.5369']],
        ['A-6 · Superheated water',['p (MPa)','T (°C)','h','s'],['2.00','500','3467.6','7.4317']]
      ],
      steps:[
        ['(a) Use the temperature row','All liquid properties at state 1 and both mixture limits at state 4 come from the 80°C row.',
          m`p_1=p_4=\boxed{47.39\ \mathrm{kPa}}`,
          m`w_p=0.001029(2000-47.39)=\boxed{2.009\ \mathrm{kJ/kg}}`,
          m`h_2=334.91+2.009=336.919\ \mathrm{kJ/kg}`],
        ['(b) Expand at constant entropy','Read the turbine inlet in A-6. The exit entropy lies inside the saturation dome.',
          m`x_4=\frac{7.4317-1.0753}{6.5369}=\boxed{0.9724}`,
          m`h_4=334.91+0.972388(2308.8)=2579.96\ \mathrm{kJ/kg}`],
        ['Balance the full cycle','Subtract the pump input from the turbine work and use the pump outlet for boiler heat.',
          m`\eta=\frac{3467.6-2579.96-2.009}{3467.6-336.919}=\boxed{28.29\%}`],
        ['(c) Compare the approximations','Neglecting pump work sets h₂ equal to h₁. The Carnot limit uses absolute temperatures.',
          m`\eta_{w_p=0}=\frac{3467.6-2579.96}{3467.6-334.91}=\boxed{28.33\%}`,
          m`\eta_{\rm Carnot}=1-\frac{353.15}{773.15}=\boxed{54.32\%}`]
      ],
      check:'The pump correction changes the efficiency by about 0.05 percentage points. The Rankine efficiency is below the Carnot limit.',
      source:book(4,1,'9.2','9.1')+' This version includes pump work so you can practise the specific-volume hint.'
    }
  };
  // Both C questions practise final Q5. Preserve the six state numbers in the
  // assignment and the four numbers in the ideal cycle, including in the guides.
  const c = [
    {
      topic:'Assignment 4 · Q2', origin:'Assignment 4, Question 2', figure:'sixStatePlant',
      hint:5, setup:'a5',
      stem:'The steam turbine in the Rankine cycle shown delivers 40 MW with an isentropic efficiency of 85%. Cooling water enters the condenser at 20°C and leaves at 30°C. Use the pressures and temperatures marked on the diagram.',
      parts:[
        'Calculate the thermal efficiency of the cycle.',
        'Find the mass flow rate of steam.',
        'Determine the minimum inside diameter of the turbine inlet pipe for a maximum steam speed of 10 m/s.',
        'Find the mass flow rate of cooling water through the condenser.'
      ],
      given:'Use c<sub>p,w</sub> = 4.18 kJ/(kg·K). Follow the assignment convention of neglecting pump work and using saturated-liquid enthalpies at the stated liquid temperatures. Interpolate the turbine inlet properties at 580°C.',
      tables:[
        [liquid[0],liquid[1],['35','0.001006','146.68','0.5053'],liquid[2]],
        [sat[0],sat[1],sat[2],['15','53.97','0.001014','225.94','2373.1','0.7549','7.2536']],
        hot
      ],
      steps:[
        ['(a) Keep the boiler and turbine inlets separate','A-4 gives the liquid enthalpies at the pump inlet (1) and boiler inlet (3). At the boiler outlet (4), interpolate in A-6 at 600°C from 5 to 6 MPa.',
          m`h_1\simeq h_f(40^\circ\mathrm C)=167.57,\qquad h_3\simeq h_f(35^\circ\mathrm C)=146.68`,
          m`h_4=3666.5+0.8(3658.4-3666.5)=3660.02`,
          m`q_B=h_4-h_3=3513.34\ \mathrm{kJ/kg}`],
        ['Find the turbine inlet at 5.7 MPa and 580°C','For h, s and v, interpolate to 580°C within each A-6 pressure block. The lower temperature row is 500°C at 5 MPa and 550°C at 6 MPa.',
          m`f_{5\,\rm MPa}=\frac{580-500}{600-500}=0.8,\quad f_{6\,\rm MPa}=\frac{580-550}{600-550}=0.6`,
          m`h_{5\,\rm MPa}=3433.8+0.8(3666.5-3433.8)=3619.96`,
          m`h_{6\,\rm MPa}=3540.6+0.6(3658.4-3540.6)=3611.28`,
          m`h_5=3619.96+0.7(3611.28-3619.96)=3613.884\ \mathrm{kJ/kg}`,
          m`s_5=7.20230+0.7(7.11214-7.20230)=7.139188\ \mathrm{kJ/(kg{\cdot}K)}`,
          m`v_5=0.076666+0.7(0.063554-0.076666)=0.0674876\ \mathrm{m^3/kg}`],
        ['Find the ideal turbine exhaust at 12 kPa','Use the turbine outlet pressure at 6. The 10 kPa label is downstream at the pump. Apply the same A-5 fraction to all four saturation properties.',
          m`f=\frac{12-10}{15-10}=0.4,\qquad s_{6s}=s_5`,
          m`s_f=0.69154,\quad s_{fg}=7.40198,\quad h_f=205.474,\quad h_{fg}=2384.92`,
          m`x_{6s}=\frac{7.139188-0.69154}{7.40198}=0.871071`,
          m`h_{6s}=205.474+x_{6s}(2384.92)=2282.91\ \mathrm{kJ/kg}`],
        ['Apply the turbine efficiency','The actual turbine delivers 85% of the ideal enthalpy drop. The assignment neglects pump work when calculating cycle efficiency.',
          m`w_t=0.85(h_5-h_{6s})=1131.33\ \mathrm{kJ/kg}`,
          m`h_6=h_5-w_t=2482.55\ \mathrm{kJ/kg}`,
          m`\eta_{\rm th}\simeq\frac{w_t}{q_B}=\frac{1131.33}{3513.34}=\boxed{32.20\%}`],
        ['(b) Steam flow','The 40 MW label is on the turbine shaft. Divide the power in kW by the specific turbine work.',
          m`\dot m_s=\frac{\dot W_t}{w_t}=\frac{40\,000}{1131.33}=\boxed{35.36\ \mathrm{kg/s}}`],
        ['(c) Minimum pipe diameter','The pipe feeds the turbine at 5. Use its specific volume and the 10 m/s limit from the typed question.',
          m`D_{\min}=\sqrt{\frac{4\dot m_s v_5}{\pi C_{\max}}}=\sqrt{\frac{4(35.3566)(0.0674876)}{\pi(10)}}=\boxed{0.551\ \mathrm m}`],
        ['(d) Cooling-water flow','Steam loses energy from 6 to 1. The separate cooling stream gains that energy as its temperature rises by 10°C.',
          m`\dot m_{\rm cw}=\frac{\dot m_s(h_6-h_1)}{c_{p,w}(T_{\rm out}-T_{\rm in})}`,
          m`=\frac{35.3566(2482.55-167.57)}{4.18(30-20)}=\boxed{1958\ \mathrm{kg/s}}`],
        ['Exam variation · include ideal pump work','If pump work is required, read v₁ at 40°C. Pump discharge is 6 MPa. Keep the boiler heat from states 3 and 4, since the feed line also loses heat.',
          m`w_p=0.001008(6000-10)=6.038\ \mathrm{kJ/kg}`,
          m`\eta_{\rm th}=\frac{1131.33-6.038}{3513.34}=\boxed{32.03\%}`]
      ],
      check:'The posted key uses 600°C to approximate the 580°C inlet. Its rounded checks are 33%, 34.7 kg/s, 0.541 m and 1942 kg/s. The typed correction uses 10 m/s for the diameter. The handwritten 100 m/s gives a different diameter. The answers above interpolate at 580°C using the final tables.',
      source:`${d2l(5506269,'Assignment 4, Q2')} adapts Potter &amp; Scott 6.36. The original pressures and the six states from the ${d2l(5506271,'instructor’s solution')} are retained. Compare <a href="#a5">Paper A Q5</a>, which neglects the pressure drops.`
    },
    {
      topic:'Potter & Scott 6.2', origin:'Potter & Scott, Problem 6.2', figure:'tempPlant',
      hint:5, setup:'a5x',
      stem:'A steam power plant operates on a Rankine cycle. Water leaves the condenser at 80°C. The pump raises the pressure to 2.00 MPa and steam leaves the boiler at 500°C.',
      parts:[
        'Find the maximum possible thermal efficiency of this Rankine cycle.',
        'Compare it with the efficiency of a Carnot engine operating between the same temperature limits.'
      ],
      given:'For maximum efficiency, assume an ideal pump and turbine, no pressure losses and saturated liquid at the pump inlet. Include pump work. Use v<sub>1</sub> = v<sub>f</sub> at T<sub>1</sub>.',
      tables:neighbours.a5x.tables,
      steps:[
        ['(a) Find the low pressure and pump work','State 1 is saturated liquid. From A-4 at 80°C, read the pressure, specific volume and liquid enthalpy. Convert 2 MPa to 2000 kPa.',
          m`p_1=p_4=47.39\ \mathrm{kPa},\qquad v_1=0.001029\ \mathrm{m^3/kg}`,
          m`w_p=v_1(p_2-p_1)=0.001029(2000-47.39)=2.009\ \mathrm{kJ/kg}`,
          m`h_2=h_1+w_p=334.91+2.009=336.919\ \mathrm{kJ/kg}`],
        ['Expand through the ideal turbine','A-6 gives the boiler outlet properties at 2 MPa and 500°C. Entropy stays constant through the ideal turbine. Use the 80°C row of A-4 at the exhaust.',
          m`h_3=3467.6\ \mathrm{kJ/kg},\qquad s_4=s_3=7.4317\ \mathrm{kJ/(kg{\cdot}K)}`,
          m`x_4=\frac{s_3-s_f}{s_{fg}}=\frac{7.4317-1.0753}{6.5369}=0.97239`,
          m`h_4=334.91+0.972388(2308.8)=2579.96\ \mathrm{kJ/kg}`],
        ['Calculate the Rankine efficiency','Subtract pump work from turbine work. Boiler heat starts at the pump discharge.',
          m`w_{\rm net}=3467.6-2579.96-2.009=885.63\ \mathrm{kJ/kg}`,
          m`q_B=3467.6-336.919=3130.68\ \mathrm{kJ/kg}`,
          m`\eta_{\rm th}=\frac{w_{\rm net}}{q_B}=\frac{885.63}{3130.68}=\boxed{28.29\%}`],
        ['(b) Compare with Carnot','Convert both temperatures to kelvin. The Rankine boiler adds much of its heat below 500°C, so the average heat-addition temperature is lower.',
          m`\eta_{\rm Carnot}=1-\frac{80+273.15}{500+273.15}=\boxed{54.32\%}`,
          m`\eta_{\rm Carnot}-\eta_{\rm th}\simeq\boxed{26.03\ \text{percentage points}}`]
      ],
      check:'The Rankine efficiency must be lower than the Carnot limit. Neglecting pump work gives about 28.33%.',
      source:`Adapted from ${link('https://books.google.ca/books?id=1yInEQAAQBAJ&q=%22condenser%20outlet%20temperature%22','Potter &amp; Scott, Thermal Sciences, p. 217, problem 6.2')}. The original asks for the two efficiencies. <a href="#a5x">Extra 5x</a> also asks for the effect of neglecting pump work.`
    }
  ];
  window.writtenFinal = {a,b,c,extra,neighbours};
})();
