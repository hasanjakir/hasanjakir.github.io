export const publications = [
  {
    type: "journal",
    title: "A capacitive bridge-type superconducting fault current limiter to improve the transient performance of DFIG/PV/SG-based hybrid power system",
    authors: "Jakir Hasan, Md. Rashidul Islam, Md. Rabiul Islam, Abbas Z. Kouzani, M. A. Parvez Mahmud",
    journal: "IEEE Transactions on Applied Superconductivity, Vol. 31, No. 8",
    year: "2021",
    logo: "ieee-logo.png",
    abstract: "This paper proposes a capacitive bridge-type superconducting fault current limiter (CB-SFCL) to address the most concerning issue with the grid connected hybrid power system by improving the transient performance. The hybrid system incorporates a doubly fed induction generator (DFIG) based wind farm, a solar photovoltaic (PV) system and a synchronous generator (SG) based power system. The CB-SFCL incorporates a high temperature superconductor (HTS) along with a power capacitor to provide adequate reactive power support before and after the fault. The capacitor is kept inactive during normal operation by a control circuit to ensure seamless operation. During fault, the capacitor gets connected in series with the HTS and suppress the fault current. The performance of the CB-SFCL is investigated by proper graphical and mathematical analyses and conclusions are obtained by comparing them with that of the conventional bridge-type superconducting fault current limiter (BSFCL) and the capacitive bridge-type fault current limiter (CBFCL). The analyses support the theoretical superiority of the CB-SFCL over the BSFCL and the CBFCL by a satisfying margin.",
    link: "https://doi.org/10.1109/TASC.2021.3094422"
  },

  {
  type: "journal",
  title: "Performance improvement of DFIG-based wind farms using NARMA-L2 controlled bridge-type flux coupling non-superconducting fault current limiter",
  authors: "Md. Rashidul Islam, Jakir Hasan, Md. Mahmudul Hasan, Md. Najmul Huda, Mohammad Ashraf Hossain Sadi, Ahmed AbuHussein",
  journal: "IET Generation, Transmission & Distribution, Vol. 14, No. 26",
  year: "2020",
  logo: "iet-logo.png",
  abstract: "Doubly-fed induction generators (DFIGs) have drawn prominent interest in the field of wind power generation, but they are vulnerable to grid faults. Grid codes mandate DFIGs to employ a sort of fault ride-through (FRT) technique during faults. Fault current limiters (FCLs) always help to augment the FRT capability of DFIGs and a non-linear controller boosts their performances. In this study, a non-linear auto-regressive moving average-L2 (NARMA-L2) controller-based bridge-type flux coupling non-superconducting FCL (BFC-NSFCL) is proposed to enhance the FRT capability of the wind farm. The authors analysed the performance of the proposed NARMA-L2-based BFC-NSFCL (NL2-BFC-NSFCL) against that of the conventionally used series dynamic braking resistor (SDBR), bridge-type FCL (BFCL), and proportional–integral (PI) controller-based BFC-NSFCL (PI-BFC-NSFCL). They tested the performance of the NL2-BFC-NSFCL through multiple temporary and permanent fault scenarios and carried out the mathematical and graphical analysis in MATLAB/Simulink platform. They found that the proposed NL2-BFC-NSFCL's performance surpasses the performances of the SDBR, the BFCL, and the PI-BFC-NSFCL. Moreover, the NL2-BFC-NSFCL has faster system recovery capability after the occurrence of any fault than other competitors.",
  link: "https://doi.org/10.1049/iet-gtd.2019.1917"
  },

  {
  type: "journal",
  title: "Double integral sliding mode controller based bridge-type flux-coupling non-superconducting fault current limiter to protect DFIG-based multi-machine power system under transient-state",
  authors: "Md. Rashidul Islam, Md Arafat Hossain, Jakir Hasan, Tushar Kanti Roy, Mohammad Ashraf Hossain Sadi",
  journal: "International Journal of Electrical Power & Energy Systems, Vol. 142, Part A",
  year: "2022",
  logo: "elsevier-logo.png",
  abstract: "This paper proposes a double-integral sliding mode controller (DISMC) based bridge-type flux-coupling non-superconducting fault current limiter (BFC-NSFCL) to enhance the fault ride-through (FRT) capability of a DFIG-based wind farm connected to a multi-machine power system. At first, a complete modeling of the BFC-NSFCL is derived to understand its behavior during the normal and fault period more accurately. Then, the DISMC is designed based on that dynamic model obeying the double-integral theory, along with the single-integral sliding mode controller (SISMC) and non-integral sliding mode controller (NISMC) for comparison purpose. Finally, the performance of the DISMC in controlling the BFC-NSFCL has been analyzed and verified by comparing with that of the SISMC and the NISMC. The DISMC removes the chattering problems induced by the traditional SMCs and improves the transient performance by reducing the overshoot and steady-state error by implementing double-integral action. All the graphical and mathematical analyzes favor the DISMC based BFC-NSFCL under symmetrical and unsymmetrical fault (both temporary and permanent) scenarios.",
  link: "https://doi.org/10.1016/j.ijepes.2022.108271"
  },  

  {
    type: "journal",
    title: "Transient performance improvement of DFIG‐based wind farm by H‐bridge fault current limiter",
    authors: 'Md. Arafat Hossain, Jakir Hasan, Arghya Das Upadhay, Md. Yah-Ya Ul Haque, Md. Rashidul Islam',
    journal: "Applied Research, Volume 3, Issue 3",
    year: "2024",
    citations: 0,
    abstract: "Despite the unique advantages a doubly fed induction generator (DFIG) offers to the grid-integrated renewable energy systems, they have a limitation of being susceptible to grid fault as their stator windings are directly connected to the grid. The fault current limiters (FCLs) provide a sustainable solution by enhancing the fault ride-through capability and thus it improve the transient performance of a DFIG. In this work, a multi-inductor-based H-bridge fault current limiter (HBFCL) is proposed to augment the transient performance of a DFIG. The operational efficacy of the HBFCL is evaluated through the administration of both symmetrical and asymmetrical fault scenarios. The effectiveness of the HBFCL is further investigated by comparing the performance of the HBFCL with that of the bridge-type series dynamic braking resistor (BSDBR). Both the graphical and numerical interpretations of the simulation result assert that the HBFCL improves the transient performance of a DFIG-based wind farm and outweighs the performance of the BSDBR in all aspects.",
    link: "https://doi.org/10.1002/appl.202300078"
  },
  {
    type: "journal",
    title: "Protecting DFIG‐based multi‐machine power system under transient‐state by nonlinear adaptive backstepping controller‐based capacitive BFCL",
    authors: "Md Arafat Hossain, Md Rashidul Islam, Md Yah‐Ya Ul Haque, Jakir Hasan, Tushar Kanti Roy, Mohammad Ashraf Hossain Sadi",
    journal: "IET Generation, Transmission & Distribution, Volume 16, Issue 22",
    year: "2022",
    citations: 0,
    abstract: "The invention of doubly-fed induction generator (DFIG) brings the wind energy one step ahead as renewable power generation. But the performance of the grid-connected DFIGs are greatly affected by grid disturbances as their stator windings are interfaced to the grid directly. Different fault current limiters are capable of improving fault ride through capability during short circuit faults. Nonlinear controller based fault current limiters (FCLs) are superior to deal with the nonlinearity of the power systems. This paper proposes a nonlinear adaptive backstepping controller (ABSC) based capacitive bridge-type FCL (CBFCL) to enhance the fault ride through capability of a DFIG-based wind farm connected to a multi-machine power system. At first, a complete modelling of the CBFCL is derived to understand its behaviour during the normal and fault period more accurately. Then, the ABSC is designed based on that dynamic model, along with the backstepping controller (BSC) and sliding mode controller (SMC) for comparison purpose. Finally, the performance of the ABSC to control the CBFCL has been analysed and verified by comparing with that of the BSC and the sliding mode controller. All the graphical and mathematical analyses favour the ABSC based CBFCL under symmetrical and asymmetrical fault (both temporary and permanent) scenarios.",
    link: "https://doi.org/10.1049/gtd2.12617"
  },
  {
    type: "journal",
    title: "Low-voltage ride through capability augmentation of DFIG-based wind farms using series-parallel resonance-type fault current limiter",
    authors: "Md. Yah-Ya Ul Haque, Jakir Hasan, Md. Rashidul Islam, Md. Rabiul Islam",
    journal: "Wind (MDPI), Vol. 1, No. 1",
    year: "2021",
    citations: 0,
    abstract: "The introduction of doubly fed induction generators (DFIGs) has facilitated the utilization of wind energy to a great extent and constituted distributed generation (DG) systems in remote places. Therefore, long transmission lines are required to interconnect with the utility grid and, consequently, different short-circuit faults interrupt this transmission. Use of different fault current limiters (FCLs) minimizes the effect of faults and allows normal operation with minimum interruption in power flow. In this study, a series-parallel resonance-type fault current limiter (SPRFCL) is presented for enhancing the low-voltage ride-through (LVRT) capability of DFIG-based wind farms. The SPRFCL preserves the nominal voltage and power quality within the permissible limit during normal operation and during disturbances irrespective of the type of fault. The effectiveness of the proposed SPRFCL is validated by simulating both symmetrical and asymmetrical faults. Alongside the SPRFCL, two state-of-the-art FCLs—the parallel resonance-type fault current limiter (PRFCL) and the capacitive bridge-type fault current limiter (CBFCL)—are considered to investigate and compare the relative performances. Several graphical and numerical studies assure the efficacy of the proposed SPRFCL in wind farm application in multiple aspect. Moreover, the stunning total harmonic distortion (THD) values with the proposed technique signifies the excellency over its competitors. Additionally, the sub-synchronous resonance (SSR) analysis confirms the supremacy of SPRFCL for series compensated lines.",
    link: "https://doi.org/10.3390/wind1010002"
  },
  {
    type: "journal",
    title: "Nonlinear backstepping controller design for bridge-type fault current limiter to enhance the transient performance of hybrid power systems",
    authors: "Md. Rashidul Islam, Arghya Das Upadhay, Tushar Kanti Roy, Jakir Hasan, M. A. Parvez Mahmud",
    journal: "International Transactions on Electrical Energy Systems (Wiley), Vol. 31, No. 11",
    year: "2021",
    citations: 0,
    abstract: "A nonlinear backstepping control scheme is proposed in this work for a bridge type fault current limiter (BFCL) in a hybrid power system for enhancing its transient performance. The hybrid power system has the provision to supply AC loads connected to the main grid and local DC loads. The DC-side of that system is coupled with AC-side through a bidirectional converter having power exchange capability between both AC- and DC-sides. The AC-side is coupled with the main grid through transmission lines and the BFCL is placed on the transmission line, where the faults are considered, as the transmission line is the most vulnerable point. The dynamical model of the BFCL is used to design the nonlinear backstepping controller (BSC) where the control input is derived in a way that it can ensure as well as enhance the transient performance of that hybrid power system. Lyapunov stability theory is used to theoretically demonstrate the stability of the BFCL using the proposed BSC. Theoretical findings guarantee the system stability, and simulation studies clearly indicate the superiority of the proposed BSC based BFCL (BSC-BFCL), both graphically and numerically over an existing nonlinear sliding mode controller (SMC) for the BFCL (SMC-BFCL), for symmetrical and unsymmetrical fault scenarios (both temporary and permanent type). In addition, percentage overshoot and settling time analyses suggest the lesser deviation of system responses during transients from their ideal values and quicker stability, respectively. Moreover, the astonishing total harmonic distortion (THD) values with the proposed technique signify the excellency over its competitors in every aspect.",
    link: "https://doi.org/10.1002/2050-7038.13097"
  },

  {
    type: "journal",
    title: "Transient performance augmentation of DFIG based wind farms by nonlinear control of flux-coupling-type superconducting fault current limiter",
    authors: "Md. Rashidul Islam, Jakir Hasan, Md. Rabiul Islam, Abbas Z. Kouzani, M. A. Parvez Mahmud",
    journal: "IEEE Transactions on Applied Superconductivity, Vol. 31, No. 8",
    year: "2021",
    citations: 0,
    abstract: "Any fault related to grid is a matter of great concern for doubly fed induction generator (DFIG) based power system as DFIG's stator windings are connected to the grid directly. To augment the transient performance of the DFIGs, superconducting fault current limiter (SFCL) is a certified device. To boost the performance of a flux-coupling-type SFCL (FC-SFCL) by ensuing the adaptive use of fault current limiting impedance based on fault severity, rather involving the full impedance unnecessarily, a nonlinear controller (NC) for FC-SFCL (NC-FC-SFCL) is presented in this paper. Reason behind choosing a straightforward NC for this work is to have simple implementation capability with the full flavor of a nonlinear controller. Effectiveness of the NC-FC-SFCL is compared with conventionally controlled FC-SFCL for various fault scenarios. Simulation results suggest that, NC-FC-SFCL can improve the overall fault ride through (FRT) capability which is verified both graphically and numerically. Additionally, this effective use of the fault current limiting impedance guarantees better transient sub-synchronous resonance (SSR) performance, and exhibits better total harmonic distortion responses.",
    link: "https://doi.org/10.1109/TASC.2021.3091061"
  },
  {
    type: "journal",
    title: "Negative imaginary theory-based proportional resonant controller for voltage control of three-phase islanded microgrid",
    authors: "Md. Yah-Ya Ul Haque, Jakir Hasan, Md. Rashidul Islam, Md. Rafiqul Islam Sheikh",
    journal: "Journal of Control, Automation and Electrical Systems (Springer), Vol. 32, No. 1",
    year: "2021",
    citations: 0,
    abstract: "This paper demonstrates the design of robust proportional resonant (PR) controller using negative imaginary (NI) theorem for voltage control of three-phase islanded microgrid (MG) application. While operating MG as the islanded mode, different types of random and unknown load dynamics affect the MG. These loads eventually deteriorate the proper execution of MG-inducing disturbances in voltage and current. Therefore, to improve the performance of the three-phase MG, a simple, second-order controller is designed with the combination of NI theory and PR (NI–PR) controller. This controller is capable of providing higher level of damping as well as excellent stability properties. The stability and effectiveness of this controller are examined through imposing uncertainties, in terms of several load dynamics as well as different fault conditions. The comparison with respect to linear quadratic regulator and model predictive controller also ascertains the robustness of the designed controller. The NI–PR controller and the system are simulated in MATLAB/SIMULINK platform.",
    link: "https://doi.org/10.1007/s40313-020-00631-7"
  },

{
  type: "journal",
  title: "Neuro fuzzy logic controlled parallel resonance type fault current limiter to improve the fault ride through capability of DFIG based wind farm",
  authors: "Md. Rashidul Islam, Jakir Hasan, Md. Rezaur Rahman Shipon, Mohammad Ashraf Hossain Sadi, Ahmed Abuhussein, Tushar Kanti Roy",
  journal: "IEEE Access, Vol. 8",
  year: "2020",
  citations: 0,
  abstract: "Doubly fed induction generators (DFIGs) are vulnerable to grid related electrical faults. Standards require DFIGs to be disconnected from the grid unless augmented with a fault ride through (FRT) capability. A fault current limiter (FCL) can enhance the overall stability of wind farms and allow them to maintain grid-code requirements. In this paper, a neuro fuzzy logic controlled parallel resonance type fault current limiter (NFLC-PRFCL) is proposed to enhance the FRT capability of the DFIG based wind farm. Theoretical and graphical analysis of the proposed method are carried out by MATLAB/Simulink software. The performance of the NFLC-PRFCL is compared with other documented FCL devices, e.g., the bridge type fault current limiter (BFCL) and the series dynamic braking resistor (SDBR). The performance of the NFLC-PRFCL is also compared with that of the existing fuzzy logic controlled parallel resonance fault current limiter (FLC-PRFCL). From the simulation results, it is found that the NFLC-PRFCL outperforms its competitors and enables the DFIG to maintain a near-seamless performance during various fault events.",
  link: "https://doi.org/10.1109/ACCESS.2020.3000462"
},
{
  type: "journal",
  title: "Fault ride through capability improvement of DFIG based wind farm using nonlinear controller based bridge-type flux coupling non-superconducting fault current limiter",
  authors: "Md. Rashidul Islam, Md. Najmul Huda, Jakir Hasan, Mohammad Ashraf Hossain Sadi, Ahmed AbuHussein, Tushar Kanti Roy, M. A. Parvez Mahmud",
  journal: "Energies (MDPI), Vol. 13, No. 7",
  year: "2020",
  citations: 0,
  abstract: "High penetration of Doubly Fed Induction Generator (DFIG) into existing power grid can attribute complex issues as they are very sensitive to the grid faults. In addition, Fault Ride Through (FRT) is one of the main requirements of the grid code for integrating Wind Farms (WFs) into the power grid. In this work, to enhance the FRT capability of the DFIG based WFs, a Bridge-Type Flux Coupling Non-Superconducting Fault Current Limiter (BFC-NSFCL) is proposed. The effectiveness of the proposed BFC-NSFCL is evaluated through performance comparison with that of the Bridge-Type Fault Current Limiter (BFCL) and Series Dynamic Braking Resistor (SDBR). Moreover, a dynamic nonlinear controller is also proposed for controlling the operation of the BFC-NSFCL. Extensive simulations are carried out in the MATLAB/SIMULINK environment for both symmetrical and unsymmetrical temporary as well as permanent faults. Based on the simulation results and different numerical analysis, it is found that the proposed nonlinear controller based BFC-NSFCL is very effective in enhancing the FRT capability of the WF. Also, the BFC-NSFCL outperforms the conventional BFCL and SDBR by maintaining a near-seamless performance during various grid fault situations.",
  link: "https://doi.org/10.3390/en13071696"
},

{
    type: "conference",
    title: "Implementation of capacitive bridge-type superconducting fault current limiter to improve the FRT capability of DFIG based wind generator",
    authors: "Jakir Hasan, Md. Rashidul Islam, Md. Rabiul Islam, Abbas Z. Kouzani, M. A. Parvez Mahmud",
    journal: "Proceedings 2020 IEEE International Conference on Applied Superconductivity and Electromagnetic Devices (ASEMD), China",
    year: "2020",
    citations: 0,
    abstract: "This paper proposes a nonlinear control-based flux coupling superconducting fault current limiter (NC-FC-SFCL) to enhance the transient performances of doubly fed induction generator (DFIG) based wind power system. This nonlinear control helps to utilize the fault limiting impedance of flux coupling superconducting fault current limiter (FC-SFCL) adaptively which suits the nonlinear dynamics of the power system more appropriately. This proposed NC-FC-SFCL's efficacy is compared with conventionally controlled FC-SFCL and it is found that the NC-FC-SFCL is superior in each aspect than the FC-SFCL.",
    link: "https://doi.org/10.1109/ASEMD49065.2020.9276093"
  },
  {
    type: "conference",
    title: "Optimized Use of Flux Coupling Superconducting Fault Current Limiter to Improve the Performance of DFIG Based Wind Power Generation System",
    authors: "Md. Rashidul Islam, Jakir Hasan, Md. Rabiul Islam, Abbas Z. Kouzani, M. A. Parvez Mahmud",
    journal: "Proceedings 2020 IEEE International Conference on Applied Superconductivity and Electromagnetic Devices (ASEMD), China",
    year: "2020",
    citations: 0,
    abstract: "This paper proposes a nonlinear control-based flux coupling superconducting fault current limiter (NC-FC-SFCL) to enhance the transient performances of doubly fed induction generator (DFIG) based wind power system. This nonlinear control helps to utilize the fault limiting impedance of flux coupling superconducting fault current limiter (FC-SFCL) adaptively which suits the nonlinear dynamics of the power system more appropriately. This proposed NC-FC-SFCL's efficacy is compared with conventionally controlled FC-SFCL and it is found that the NC-FC-SFCL is superior in each aspect than the FC-SFCL.",
    link: "https://doi.org/10.1109/ASEMD49065.2020.9276093"
  },
  {
    type: "conference",
    title: "Enhancement of FRT Capability of DFIG Based Wind Farm by a Hybrid Superconducting Fault Current Limiter With Bias Magnetic Field",
    authors: "Md Rashidul Islam, Dhrubo Das Abir, Md Rabiul Islam, Jakir Hasan, Md Najmul Huda, Kashem M Muttaqi, Danny Sutanto",
    journal: "2020 IEEE International Conference on Power Electronics, Smart Grid and Renewable Energy (PESGRE2020), India",
    year: "2020",
    citations: 0,
    abstract: "Doubly fed induction generators (DFIGs) have some enthralling features which made them one of the most popular choices in power system. However, any kind of system abnormalities will directly affect the DFIGs as their stator windings are directly linked to the grid. To comply with the grid code, every DFIG based wind farms are required to ride through the fault keeping the healthy part of the system undisturbed. So, fault ride through (FRT) capability improvement is a mandatory requirement for every DFIG based wind farms. Superconducting fault current limiters (SFCLs) have been popular for decades in this regard. In this paper, a new hybrid superconducting fault current limiter (HSFCL) with bias magnetic field is put forth. The HSFCL is designed by combining a double split reactor with a high temperature superconducting (HTS) magnet which is non-inductive. For the validation, its performance has been compared with that of bridge-type fault current limiter (BFCL) and series dynamic braking resistor (SDBR). MATLAB/Simulink environment is used to perform the simulations. It has been found that, the proposed HSFCL outperforms both BFCL and SDBR.",
    link: "https://doi.org/10.1109/PESGRE45664.2020.9070632"
  },
  {
    type: "conference",
    title: "Fault ride through capability improvement of DFIG based wind farms using active power controlled bridge type fault current limiter",
    authors: "Md Rashidul Islam, Jakir Hasan, Md Najmul Huda, Mohammad Ashraf Hossain Sadi",
    journal: "Proceedings 2019 North American Power Symposium (NAPS), USA",
    year: "2019",
    citations: 0,
    abstract: "Doubly fed induction generators (DFIGs) provide some intriguing features which made them one of the most popular choices in power system. However, since the stator windings of a DFIG are attached to the grid, they are severely affected by faults. To comply with the grid code, a DFIG must stay connected to the grid during faults for a stable operation of the power system. Hence, the requirement of fault ride through (FRT) capability improvement is mandatory for every DFIG based wind farms. Bridge type fault current limiters (BFCLs) are one of the newest additions to solve the issues with FRT capability. There are several existing schemes to control a BFCL. However, no attempt had been taken to use the active power of the DFIG for controlling the BFCL. In this paper, a new control scheme using the active power of the system is proposed. Later, the system responses for different control schemes have been compared. Simulations have been carried out in Matlab/Simulink environment. It has been found that, the proposed control of BFCL using active power provides better FRT capability improvement than other existing schemes.",
    link: "https://doi.org/10.1109/NAPS46351.2019.9000292"
  },
  {
    type: "conference",
    title: "Fault ride through capability enhancement of DFIG based wind farm using advanced converter topology",
    authors: "Md Rashidul Islam, Md Najmul Huda, Md Mahmudul Hasan, Jakir Hasan, Dhrubo Das Abir",
    journal: "2019 International Conference on Computer, Communication, Chemical, Materials and Electronic Engineering (IC4ME2), Bangladesh",
    year: "2019",
    citations: 0,
    abstract: "In last few years, the most accepted and prominent choice in wind farm technology is Doubly Fed Induction Generators (DFIGs). But it is vulnerable to faults, especially which relate to grid, as its stator winding is directly attached to the grid. For uninterrupted supply of power, the DFIG requires to be connected to the grid during the faults according to the grid code. Hence, improving the Fault Ride Through (FRT) capability is one of the major concerns to ensure the stable operation of DFIG based wind farms. This paper is focused on the performance of various converter-inverter topologies for transient stability analysis of DFIG. Thus far, two level and three level neutral point clamped converter-inverter topologies have been implemented in FRT analysis. However, the analysis has not yet been performed for the two newly introduced advanced topologies i.e. flying capacitor and Zsource model. Simulations had been executed using PSCAD/EMTDC simulation platform. The effect of different converter-inverter topologies on the terminal voltage and the DC-link voltage were demonstrated and compared. Simulation results show that flying capacitor model outperforms all the other converter-inverter topologies by all aspects.",
    link: "https://doi.org/10.1109/IC4ME247184.2019.9036554"
  }
];

export const profile = {
  name: "Jakir Hasan",
  avatar: "/images/avatar.png", // cartoon avatar shown next to the name in the header
  role: "PhD Student · Power Electronics",
  lab: "Spellman High Voltage Power Electronics Lab",
  university: "Stony Brook University",
  advisor: "Prof. Fang Luo",
  address: "Suffolk Hall, Stony Brook University",
  summary:
    "I work on power electronics, building on five years of industry experience designing permanent-magnet motors and their electronic drives, and earlier research on fault current limiters for grid resilience.",
  photo: "/images/profile.jpg", // original; also used for link previews
  photoCutout: "/images/profile-cutout.webp", // background removed; light mode
  photoDark: "/images/profile-dark.jpg", // same photo, blacks tinted to match the dark-mode background
  email: "", // add your email to show "Email me" / "Send email" buttons
  cv: "", // e.g. "/cv.pdf" — add the file to /public to show a "Download CV" button
  scholar: "https://scholar.google.com/citations?user=5R9jesAAAAAJ&hl=en",
}

export const news = [
  {
    date: "Aug 2026",
    text: "Started my PhD at the Spellman High Voltage Power Electronics Lab, Stony Brook University, under Prof. Fang Luo.",
  },
  {
    date: "2024",
    text: "H-bridge fault current limiter paper published in Applied Research.",
  },
  {
    date: "2021",
    text: "First-author paper on a capacitive bridge-type superconducting fault current limiter published in IEEE Transactions on Applied Superconductivity.",
    link: "https://doi.org/10.1109/TASC.2021.3094422",
  },
  {
    date: "Aug 2021",
    text: "Joined Walton Hi-Tech Industries as an R&D Engineer in motor and drive design.",
  },
]

export const research = {
  current:
    "At Stony Brook, I work mainly on power electronics in the Spellman High Voltage Power Electronics Lab. My industry background in PMSM design, drive hardware and firmware, and lab validation shapes my approach to converter design, which I aim to keep practical, cost-aware and tested on real hardware.",
  previous:
    "My earlier research focused on making power grids more resilient through hardware-based and intelligent control. Using MATLAB/Simulink, I developed fault current limiters (FCLs) coordinated with nonlinear, adaptive and hybrid control schemes. Compared with conventional methods, these designs improved transient response and fault ride-through capability and reduced harmonic distortion. This work resulted in more than 16 peer-reviewed publications and presentations at international conferences.",
}

export const researchAreas = [
  "Power Electronics",
  "Motor Drive Systems",
  "Electric Machine Design",
  "Power System Transient Stability",
  "Fault Current Limiters",
];

export const education = [
  {
    degree: "PhD in Electrical Engineering",
    institution: "Stony Brook University, New York",
    year: "Aug 2026 – Present",
    description: "Spellman High Voltage Power Electronics Lab, Suffolk Hall · Advisor: Prof. Fang Luo",
    logo: "/logos/stony-brook.png",
  },
  {
    degree: "B.Sc. in Electrical and Electronic Engineering",
    institution: "Rajshahi University of Engineering & Technology (RUET)",
    year: "Jan 2015 – Sep 2019",
    description: "CGPA 3.62 / 4.00 · Ranked 14th in class",
    thesisLink: "/thesis.pdf",
    logo: "/logos/ruet.png",
  },
];

export const work = [
  {
    designation: "Graduate Researcher",
    organization: "Spellman High Voltage Power Electronics Lab, Stony Brook University",
    year: "Aug 2026 – Present",
    logo: "/logos/stony-brook.png",
    bullets: ["PhD research in power electronics under Prof. Fang Luo."],
  },
  {
    designation: "Research & Development Engineer, Motor and Drive Design",
    organization: "Walton Hi-Tech Industries PLC",
    year: "Aug 2021 – Aug 2026",
    logo: "/walton-logo.png",
    bullets: [
      "Designed and optimized permanent magnet synchronous motors (PMSMs) and induction motors for refrigerator hermetic compressors, using FEA in ANSYS RMxprt, ANSYS Maxwell, Motor-CAD and SPEED to reach cost-effective designs with better thermal and harmonic performance.",
      "Designed and optimized both the hardware (PCBA) and firmware of PMSM electronic drivers, improving control precision and operating efficiency in compressor applications.",
      "Supervised validation and testing in the Electrical Lab with dynamometers, precision three-phase power analyzers, mixed-signal oscilloscopes and DAQ systems, including test automation and test data analysis, to ensure performance and regulatory compliance.",
    ],
    skills: ["ANSYS Maxwell", "Motor-CAD", "RMxprt", "SPEED", "PCBA design", "Embedded firmware"],
  },
];

export const projects = [
  {
    kicker: "Industry · Walton Hi-Tech",
    title: "Low-cost, high-performance hermetic compressor",
    description:
      "Developing a new refrigerator compressor that costs less to build while matching the performance of top-tier products. Covers the full motor-drive system: PMSM design with FEA, drive electronics and firmware, and validation on the dynamometer.",
    technologies: ["PMSM design", "FEA", "Motor drives", "Cost optimization"],
  },
  {
    kicker: "Research · RUET",
    title: "Fault current limiters for grid resilience",
    description:
      "Bridge-type superconducting and non-superconducting fault current limiters, coordinated with sliding-mode, NARMA-L2 and other nonlinear controllers, to protect wind (DFIG), PV and hybrid power systems during faults.",
    technologies: ["MATLAB/Simulink", "Nonlinear control", "Renewable integration"],
  },
];

export const navigationItems = [
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const socialLinks = [
  { name: "Google Scholar", href: "https://scholar.google.com/citations?user=5R9jesAAAAAJ&hl=en", icon: "scholar" },
  { name: "ResearchGate", href: "https://www.researchgate.net/profile/Jakir-Hasan", icon: "rg" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/hasanjakir", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/hasanjakir", icon: "github" },
  { name: "Facebook", href: "https://facebook.com/ShyPsy", icon: "facebook" },
];
