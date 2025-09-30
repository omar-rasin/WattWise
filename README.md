# WattWise BD  

**Track your energy use. Save money. Protect the planet.**

---

## 🚀 About the App

WattWise BD is a **frontend-only web app** built to empower users in Bangladesh to **estimate their monthly electricity bills** based on individual appliances and usage habits.  
By selecting appliances and entering how many hours per day they run, users can instantly see:  

- **Projected daily / monthly electricity cost** (in BDT)  
- **Estimated CO₂ emissions**  
- A cumulative “bill preview” to help plan and optimize consumption  

The mission is simple yet meaningful: help people become **energy-aware** and **cost-efficient**, reducing waste and fostering more sustainable habits in everyday life.

---

## 🛠️ How It Was Built

As someone deeply comfortable with modern frontend tooling, I built WattWise BD using:

- **React / Next.js** – for a slick, component-based architecture  
- **React hooks & state management** – to maintain real-time interactivity  
- **CSS / styled components (or modular CSS)** – to keep the layout minimal, clean, and responsive  
- **Client-side calculations only** – no backend or database; all logic runs in the browser  
- **Local data & constants** – power consumption values, cost factors, emission factors, all bundled within the app  
- **Responsive & accessible design** – mobile-first layout, legible typography, intuitive interactions  

I treated each component (input fields, result cards, summary totals) as reusable, well-separated modules, ensuring maintainability and clarity. I prioritized performance, minimizing re-renders and keeping computation light even on modest devices.

---

## 📋 Functionalities & User Flow

1. **Landing Page**  
   - Sky-blue background, elegant blue cursive branding  
   - “Start Exploring” button transitions users into the calculator interface  
   - A snapshot of typical appliance power ratings is shown to build trust  

2. **Calculator Interface**  
   - List of appliances (e.g. ACs, LED bulbs, fan, refrigerator, desktop PC, etc.)  
   - Input: hours of use per day (slider or number input)  
   - Real-time feedback: for each appliance, and total, show:
     - Estimated **monthly electricity cost (BDT)**
     - Estimated **monthly CO₂ emissions**  
   - Option to reset or adjust  
   - Clear layout: labels, units, explanatory tooltips  

3. **Summary & Insights**  
   - A “grand total” card summarizing costs and emissions  
   - Gentle suggestions (text) on reducing usage or switching to efficient appliances  

---

## 📊 Data Sources & Power Consumption

I carefully compiled **power consumption estimates** for common Bangladeshi household appliances by researching reliable technical datasheets, international energy guides, and regional appliance specs. Wherever exact figures were unavailable, I used widely recognized averages (e.g. inverter AC specs, LED bulb wattages, fan and desktop PC typical draws) and cross-checked with manufacturer data.

In addition, I used the **current BDT electricity rate** (≈ 8.95 Tk per kWh) and a **CO₂ emission factor** per kWh (≈ 0.504 kg CO₂) aligned with energy and climate research estimates for Bangladesh’s grid.  

The result: realistic, locally relevant estimates that users can trust to guide their energy decisions.

---

## 🎯 Purpose & Vision

I built WattWise BD not just as a technical showcase but as a **tool for positive change**.  

I strongly believe that when individuals see **how much electricity they might be paying—and how much carbon they’re emitting—they’ll think twice before leaving appliances running**. My vision is for households across Bangladesh to use this app to:

- Reduce unnecessary energy use  
- Lower monthly bills  
- Cultivate mindful habits that cumulatively benefit the environment  

I want college admission officers and future collaborators to see this as more than code: it’s an expression of purpose, skill, and responsibility. I am confident in the structure, logic, and user experience I’ve built, and I'm eager to expand it further with more appliances, time-of-use tariffs, or community-shared benchmarks.

---

Thank you for exploring WattWise BD. Together, we can make every watt count.  
