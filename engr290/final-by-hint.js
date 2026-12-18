// Both the on-screen hint and the two-sided copy sheet use these same steps.
// Only the blue line in each heading is from the course. All cases are practice.
(() => {
  'use strict';
  const t = String.raw;
  const hints = [
    {
      name:'Piston and cylinder',
      clue:'Constant pressure and constant volume',
      cases:[
        ['a1','Air · two tests from 0°C',t`p_1=400\ \mathrm{kPa},\ V_1=0.200\ \mathrm{m^3},\ T_1=0^\circ\mathrm C,\ Q=50\ \mathrm{kJ}`,[
          ['Mass',t`m=\frac{400(0.200)}{0.287(273.15)}`,'1.0205 kg'],
          ['Free piston',t`T_2=273.15+\frac{50}{m(1.00)}\quad\to\quad V_2=0.200\frac{T_2}{273.15}`,'322.15 K · 0.2359 m³'],
          ['Work out',t`W_b=400(V_2-0.200)`,'14.35 kJ'],
          ['Pin · restart',t`W_b=0\quad T_2=273.15+\frac{50}{m(0.717)}\quad\to\quad p_2=400\frac{T_2}{273.15}`,'341.49 K · 500.1 kPa'],
          ['Entropy',t`\Delta S=m(0.717)\ln\!\left(T_2/273.15\right)`,'0.163 kJ/K']
        ]],
        ['b1','Steam · pin after heating',t`m=1\ \mathrm{kg},\ x_1=0.20,\ 200\ \mathrm{kPa}\ \to\ 400^\circ\mathrm C\ \to\ 100\ \mathrm{kPa}`,[
          ['A-5 · 200 kPa',t`v_1=v_f+0.2(v_g-v_f)\quad h_1=504.7+0.2(2201.9)`,'0.1780 m³/kg\n945.1 kJ/kg'],
          ['A-6 · 400°C',t`W_{12}=200(1.5493-v_1)\quad Q_{12}=3276.6-h_1`,'274.3 kJ · 2331.5 kJ'],
          ['Pin · 100 kPa',t`W_{23}=0\quad x_3=\frac{1.5493-v_f}{1.6940-v_f}\quad Q_{23}=417.36+2088.7x_3-2966.7`,'0.9145 · −639.2 kJ']
        ]]
      ]
    },
    {
      name:'Shaft power and heat loss',
      clue:'Turbines and compressors',
      cases:[
        ['a2','Insulated air compressor',t`80\to500\ \mathrm{kPa},\ 25^\circ\mathrm C,\ D_2=0.100\ \mathrm m,\ C_2=100\ \mathrm{m/s}`,[
          ['Ideal outlet',t`T_{2s}=298.15(500/80)^{0.4/1.4}`,'503.3 K'],
          ['Outlet flow',t`\dot m=\frac{500\,\pi(0.100)^2(100)}{4(0.287)T_{2s}}`,'2.719 kg/s'],
          ['Min. power',t`\dot W_{\min}=\dot m\,[1.00(T_{2s}-298.15)+100^2/2000]`,'571.3 kW'],
          ['80% efficient',t`T_2=298.15+\frac{T_{2s}-298.15}{0.80}\;\to\; \dot W_{\rm in}=\dot m\,(T_2-298.15+5)`,'554.6 K · 710.8 kW']
        ]],
        ['b2','Steam turbine · heat loss',t`3\ \mathrm{MPa},\ 400^\circ\mathrm C\to100^\circ\mathrm C\ (x_2=1),\ w_{\rm out}=540\ \mathrm{kJ/kg}`,[
          ['A-6 → A-4',t`q=540+2676.1-3230.9+\frac{100^2-160^2}{2000}`,'−22.6 kJ/kg'],
          ['Wall · 350 K',t`s_{\rm gen}=7.3549-6.9212-\frac{q}{350}`,'0.4983 kJ/(kg K)'],
          ['2.70 MW out',t`\dot m=2700/540\quad\to\quad\dot Q=\dot m\,q`,'5 kg/s · −113 kW']
        ]]
      ]
    },
    {
      name:'Refrigerator or heat pump',
      clue:t` h_3=88.61\ \mathrm{kJ/kg}`,
      start:t`\text{Valve}\ \to\ h_4=h_3=88.61`,
      cases:[
        ['b3','Ideal R-134a refrigerator',t`{-10}^\circ\mathrm C\ \text{sat. vapour},\ \allowbreak 28^\circ\mathrm C\ \text{sat. liquid},\ \dot m=5/60\ \mathrm{kg/s}`,[
          ['A-11',t`{-10}^\circ\mathrm C\to h_1=241.345,\ s_1=0.9253\qquad 28^\circ\mathrm C\to p_2=p_{\rm sat}`,'0.72675 MPa'],
          ['A-13 · s₂ = s₁',t`h_2=267.099+\frac{0.72675-0.70}{0.80-0.70}(269.924-267.099)`,'267.85 kJ/kg'],
          ['Power · cooling',t`\dot W_c=\frac{5}{60}(h_2-h_1)\qquad\dot Q_L=\frac{5}{60}(h_1-88.61)`,'2.21 kW · 12.73 kW'],
          ['COP · tons',t`\mathrm{COP}_R=\dot Q_L/\dot W_c\qquad\mathrm{COP}_{HP}=1+\mathrm{COP}_R\qquad\mathrm{TR}=\dot Q_L/3.52`,'5.76 · 6.76 · 3.62 TR']
        ]],
        ['a3','R-134a heat pump',t`0.32\ \mathrm{MPa},6^\circ\mathrm C\to1.40\ \mathrm{MPa},75^\circ\mathrm C\qquad\dot V_a=0.42\ \mathrm{m^3/s}`,[
          ['Air · 20 → 50°C',t`\dot m_a=\frac{100(0.42)}{0.287(293.15)}\quad\to\quad\dot Q_H=\dot m_a(1.005)(50-20)`,'0.499 kg/s · 15.05 kW'],
          ['A-13 · h₁, h₂',t`\dot m_r=\frac{\dot Q_H}{301.205-88.61}\quad\to\quad\dot W_c=\dot m_r(301.205-251.932)`,'0.0708 kg/s · 3.49 kW'],
          ['Both COPs',t`\mathrm{COP}_{HP}=\dot Q_H/\dot W_c\qquad\mathrm{COP}_R=\mathrm{COP}_{HP}-1`,'4.31 · 3.31'],
          ['A-12 · 0.32 MPa',t`x_4=(88.61-53.31)/195.35\quad s_4=0.2089+0.7088x_4`,'0.1807 · 0.33698'],
          ['Comp. · valve',t`\dot S_{\rm gen,c}=\dot m_r(0.98275-0.92940)\quad\dot S_{\rm gen,v}=\dot m_r(s_4-0.3302)`,'0.00378 · 0.000480\nkW/K'],
          ['Condenser',t`\dot S_{\rm gen}=\dot m_a(1.005)\ln(323.15/293.15)+\dot m_r(0.3302-0.98275)`,'0.00268 kW/K']
        ]]
      ]
    },
    {
      name:'Air heated from 17°C to 52°C',
      clue:t`h_1=290.16,\ h_2=325.31\qquad s_1=1.66802,\ s_2=1.78249`,
      cases:[
        ['a4','Equal air pressures',t`\Delta h_a=325.31-290.16=35.15\qquad\Delta s_a=1.78249-1.66802=0.11447`,[
          ['Steam · 100 kPa',t`r=\frac{\dot m_s}{\dot m_a}=\frac{35.15}{h_3-h_4}\quad\xrightarrow{\ g\to f,\ \mathrm{A-5}\ }\quad\frac{35.15}{2258}`,'0.01557 kg/kg air'],
          ['Both streams',t`\dot S_{\rm gen}/\dot m_a=0.11447+r(s_4-s_3)=0.11447-r(6.0568)`,'0.02018 kJ/(kg K)'],
          ['Paddle only',t`w_{\rm in}=35.15\ \mathrm{kJ/kg}\quad s_{\rm gen}=0.11447\ \mathrm{kJ/(kg\,K)}`,'Less with steam']
        ]]
      ]
    },
    {
      name:'Simple Rankine cycle',
      clue:t`v_1=v_f(T_1)`,
      start:t` T_1\to\text{A-4 liquid row}\to v_f,h_f`,
      cases:[
        ['a5','Ideal pump · 85% turbine',t`10\ \mathrm{kPa},40^\circ\mathrm C\quad\to\quad5.70\ \mathrm{MPa},580^\circ\mathrm C\qquad\dot W_t=40\ \mathrm{MW}`,[
          ['A-4 · 40°C',t`w_p=0.001008(5700-10)\quad\to\quad h_2=167.57+w_p`,'5.736 · 173.31 kJ/kg'],
          ['A-6 · 5, 6 MPa',t`\begin{aligned}f_5&=\tfrac{580-500}{600-500}\quad f_6=\tfrac{580-550}{600-550}\\y_3&=y_5+0.70(y_6-y_5)\ (h,s,v)\end{aligned}`,'h₃ = 3613.884\ns₃ = 7.139188\nv₃ = 0.067488'],
          ['A-5 · 10 kPa',t`x_{4s}=\frac{s_3-0.6493}{7.5009}\quad\to\quad h_{4s}=191.83+2392.8x_{4s}`,'0.8652 · 2262.12 kJ/kg'],
          ['Turbine',t`w_t=0.85(h_3-h_{4s})\quad h_4=h_3-w_t\quad x_4=\frac{h_4-191.83}{2392.8}`,'1149 kJ/kg · x₄ = 0.950'],
          ['Cycle · flow',t`\eta_{\rm th}=\frac{w_t-w_p}{h_3-h_2}\qquad\dot m_s=\frac{40\,000}{w_t}`,'33.23% · 34.81 kg/s'],
          ['Pipe · cooling',t`D_{\min}=\sqrt{\frac{4\dot m_s v_3}{\pi(10)}}\qquad\dot m_{\rm cw}=\frac{\dot m_s(h_4-167.57)}{4.18(30-20)}`,'0.547 m · 1913 kg/s']
        ]]
      ]
    }
  ];
  const math = tex => katex.renderToString('\\displaystyle '+tex,{throwOnError:true});
  function render(n) {
    const {name,clue,start,cases}=hints[n-1];
    return `<section class="hint-copy" aria-label="Hint ${n}">
      <div class="hint-top">
        <h3><span>Hint ${n}</span>${name}</h3>
        <div class="hint-clue"><b>${n<3?'Topic':'D2L'}</b> ${n<3?clue:math(clue)}</div>
        ${start?`<div class="hint-start">${math(start)}</div>`:''}
      </div>
      ${cases.map(([id,label,values,steps])=>`<div class="hint-case">
        <div class="hint-if">
          <a href="https://tesselate.ca/engr290/final-practice.html#${id}">${id.toUpperCase()}</a>
          <b>${label}</b><span>${math(values)}</span>
        </div>
        <ol>${steps.map(([cue,eq,result])=>`<li>
          <span class="hint-action">${cue}</span>
          <span class="hint-equation">${math(eq)}</span>
          <span class="hint-result">${result}</span>
        </li>`).join('')}</ol>
      </div>`).join('')}
    </section>`;
  }
  window.finalByHint={render};
})();
