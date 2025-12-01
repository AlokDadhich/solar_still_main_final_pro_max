import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

type Material = "galvanized" | "mild" | "stainless";

const materials = {
  galvanized: {
    name: "Galvanized Iron",
    absorptivity: 0.85,
    conductivity: 52,
    emissivity: 0.28,
    color: "bg-gray-500"
  },
  mild: {
    name: "Mild Steel",
    absorptivity: 0.75,
    conductivity: 43,
    emissivity: 0.79,
    color: "bg-slate-600"
  },
  stainless: {
    name: "Stainless Steel",
    absorptivity: 0.65,
    conductivity: 16.3,
    emissivity: 0.27,
    color: "bg-gray-400"
  }
};

const BasinMaterials = () => {
  const [activeTab, setActiveTab] = useState("aim");
  const [selectedMaterial, setSelectedMaterial] = useState<Material>("galvanized");
  const [hasRun, setHasRun] = useState(false);
  const [customAbsorptivity, setCustomAbsorptivity] = useState(0.95);
  const [customConductivity, setCustomConductivity] = useState(50);
  const [customEmissivity, setCustomEmissivity] = useState(0.14);
  const [hasCustom, setHasCustom] = useState(false);
  const [activeChart, setActiveChart] = useState("water");

  const runExperiment = () => {
    setHasRun(true);
  };

  const resetExperiment = () => {
    setHasRun(false);
    setSelectedMaterial("galvanized");
    setHasCustom(false);
  };

  const testCustomMaterial = () => {
    setHasCustom(true);
    setHasRun(true);
  };

  const calculateResults = (material: Material | "custom") => {
    let absorptivity, conductivity, emissivity;
    
    if (material === "custom") {
      absorptivity = customAbsorptivity;
      conductivity = customConductivity;
      emissivity = customEmissivity;
    } else {
      const mat = materials[material];
      absorptivity = mat.absorptivity;
      conductivity = mat.conductivity;
      emissivity = mat.emissivity;
    }

    const I = 600;
    const A = 1;
    const t = 3600;
    
    const Q_abs = absorptivity * I * A * t / 1000;
    const f_cond = 0.05 + 0.0005 * conductivity;
    const f_rad = 0.1 + 0.4 * emissivity;
    const f_total = f_cond + f_rad;
    const Q_useful = Q_abs * (1 - f_total);
    const h_fg = 2260;
    const m_water = Q_useful / h_fg;

    return {
      Q_abs: Q_abs.toFixed(2),
      f_cond: f_cond.toFixed(3),
      f_rad: f_rad.toFixed(3),
      Q_useful: Q_useful.toFixed(2),
      m_water: m_water.toFixed(4)
    };
  };

  const chartData = [
    {
      material: "Galvanized Iron",
      yield: parseFloat(calculateResults("galvanized").m_water),
      absorbed: parseFloat(calculateResults("galvanized").Q_abs),
      useful: parseFloat(calculateResults("galvanized").Q_useful),
      conductionLoss: parseFloat(calculateResults("galvanized").f_cond),
      radiationLoss: parseFloat(calculateResults("galvanized").f_rad)
    },
    {
      material: "Mild Steel",
      yield: parseFloat(calculateResults("mild").m_water),
      absorbed: parseFloat(calculateResults("mild").Q_abs),
      useful: parseFloat(calculateResults("mild").Q_useful),
      conductionLoss: parseFloat(calculateResults("mild").f_cond),
      radiationLoss: parseFloat(calculateResults("mild").f_rad)
    },
    {
      material: "Stainless Steel",
      yield: parseFloat(calculateResults("stainless").m_water),
      absorbed: parseFloat(calculateResults("stainless").Q_abs),
      useful: parseFloat(calculateResults("stainless").Q_useful),
      conductionLoss: parseFloat(calculateResults("stainless").f_cond),
      radiationLoss: parseFloat(calculateResults("stainless").f_rad)
    },
    ...(hasCustom ? [{
      material: "Custom Material",
      yield: parseFloat(calculateResults("custom").m_water),
      absorbed: parseFloat(calculateResults("custom").Q_abs),
      useful: parseFloat(calculateResults("custom").Q_useful),
      conductionLoss: parseFloat(calculateResults("custom").f_cond),
      radiationLoss: parseFloat(calculateResults("custom").f_rad)
    }] : [])
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-[hsl(var(--blue-header))] text-white py-6 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded">
              <img 
                src="/logo.png" 
                alt="Dassault Systemes" 
                className="h-12 w-auto"
              />
            </div>
          </div>
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold">Solar Still Experiment</h1>
            <p className="text-sm mt-1 opacity-90">How Material Properties Affect Solar Still Performance</p>
          </div>
        </div>
      </header>

      <nav className="bg-[hsl(var(--blue-header))] border-t border-white/20">
        <div className="max-w-7xl mx-auto px-8 flex gap-4 py-3">
          <Link to="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Experiment 1: Water Depth
            </Button>
          </Link>
          <Link to="/materials">
            <Button variant="secondary" className="bg-white/90 hover:bg-white text-[hsl(var(--blue-header))]">
              Experiment 2: Basin Materials
            </Button>
          </Link>
          <Link to="/inclination">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Experiment 3: Cover Inclination
            </Button>
          </Link>
        </div>
      </nav>

      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              <TabsTrigger value="aim">Aim</TabsTrigger>
              <TabsTrigger value="objective">Objective</TabsTrigger>
              <TabsTrigger value="theory">Theory</TabsTrigger>
              <TabsTrigger value="procedure">Procedure</TabsTrigger>
              <TabsTrigger value="experiment">Experiment</TabsTrigger>
            </TabsList>

            <TabsContent value="aim" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-4">Aim</h2>
              <p className="text-lg text-gray-700">
                To study and compare the performance of different basin materials in a solar still and determine which material provides the best thermal efficiency for freshwater production.
              </p>
            </TabsContent>

            <TabsContent value="objective" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Objective</h2>
              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 mb-6">
                <p className="text-gray-800 font-medium">
                  To compare the theoretical water output of a solar still made from three different basin materials — Galvanized Iron (G.I), Mild Steel (M.S), and Stainless Steel (S.S) — using material thermal properties.
                </p>
              </div>
              <p className="text-gray-700 mb-4 font-semibold">This experiment will help us understand:</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>How absorptivity affects the amount of solar energy captured</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>The role of thermal conductivity in heat transfer to water</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>How emissivity affects heat loss through radiation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>The overall impact of material properties on distilled water output</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Selection criteria for optimal basin materials in solar still design</span>
                </li>
              </ul>
            </TabsContent>

            <TabsContent value="theory" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Background Theory</h2>
              <p className="text-gray-700 mb-6">
                The performance of a solar still depends on the thermal properties of the basin material, which affect energy absorption, transfer, and losses:
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">Absorptivity (α)</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    The fraction of incident solar radiation absorbed by the material. Higher absorptivity means more energy is captured.
                  </p>
                  <p className="text-center font-mono bg-white p-2 rounded">
                    Q<sub>abs</sub> = α · I · A · t
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">Thermal Conductivity (k)</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    The ability of a material to conduct heat. Higher conductivity allows faster heat transfer to the water but can also lead to higher conduction losses.
                  </p>
                  <p className="text-center font-mono bg-white p-2 rounded text-sm">
                    f<sub>cond</sub> = 0.05 + 0.0005 · k
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">Emissivity (ε)</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    The ability of a material to emit thermal radiation. Lower emissivity reduces radiative heat losses from the basin.
                  </p>
                  <p className="text-center font-mono bg-white p-2 rounded text-sm">
                    f<sub>rad</sub> = 0.1 + 0.4 · ε
                  </p>
                </div>
              </div>

              <h3 className="font-bold text-lg mb-4">Material Properties Table:</h3>
              <Table className="mb-8">
                <TableHeader>
                  <TableRow>
                    <TableHead>Material</TableHead>
                    <TableHead>Absorptivity (α)</TableHead>
                    <TableHead>Thermal Conductivity (k) W/m·K</TableHead>
                    <TableHead>Emissivity (ε)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Galvanized Iron</TableCell>
                    <TableCell>0.85</TableCell>
                    <TableCell>52</TableCell>
                    <TableCell>0.28</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mild Steel</TableCell>
                    <TableCell>0.75</TableCell>
                    <TableCell>43</TableCell>
                    <TableCell>0.79</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Stainless Steel</TableCell>
                    <TableCell>0.65</TableCell>
                    <TableCell>16.3</TableCell>
                    <TableCell>0.27</TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <h3 className="font-bold text-lg mb-4">Water Yield Calculation:</h3>
              <p className="text-gray-700 mb-4">The water yield from a solar still can be calculated using:</p>
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div>
                  <p className="font-semibold mb-2">1. Calculate absorbed energy:</p>
                  <p className="text-center font-mono bg-white p-3 rounded">
                    Q<sub>abs</sub> = α · I · A · t
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-2">2. Calculate loss factors:</p>
                  <p className="text-center font-mono bg-white p-3 rounded">
                    f<sub>cond</sub> = 0.05 + 0.0005 · k<br/>
                    f<sub>rad</sub> = 0.1 + 0.4 · ε
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-2">3. Calculate useful energy:</p>
                  <p className="text-center font-mono bg-white p-3 rounded">
                    Q<sub>useful</sub> = Q<sub>abs</sub> · (1 − f<sub>cond</sub> − f<sub>rad</sub>)
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-2">4. Calculate water yield:</p>
                  <p className="text-center font-mono bg-white p-3 rounded">
                    m<sub>water</sub> = Q<sub>useful</sub> / h<sub>fg</sub>
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="procedure" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Step-by-Step Procedure</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Step 1: Define Constants and Conditions</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-1 text-sm">
                    <p>Solar radiation I = 600 W/m²</p>
                    <p>Exposure time t = 3600 s (1 hour)</p>
                    <p>Surface area A = 1 m²</p>
                    <p>Temperature difference ΔT = 10°C</p>
                    <p>Latent heat h<sub>fg</sub> = 2.26 × 10⁶ J/kg</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 2: Calculate Absorbed Energy</h3>
                  <p className="text-gray-700 mb-2">For each material, calculate the absorbed solar energy:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    Q<sub>abs</sub> = α · I · A · t
                  </p>
                  <p className="text-sm text-gray-600">Example for Galvanized Iron (α = 0.85):</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    Q<sub>abs</sub> = 0.85 × 600 × 1 × 3600 = 1,836,000 J
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 3: Estimate Loss Factors</h3>
                  <p className="text-gray-700 mb-2">Calculate conduction and radiation loss factors:</p>
                  <div className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    <p>f<sub>cond</sub> = 0.05 + 0.0005 · k</p>
                    <p>f<sub>rad</sub> = 0.1 + 0.4 · ε</p>
                  </div>
                  <p className="text-sm text-gray-600">Example for Galvanized Iron (k = 52, ε = 0.28):</p>
                  <div className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    <p>f<sub>cond</sub> = 0.05 + 0.0005 × 52 = 0.076</p>
                    <p>f<sub>rad</sub> = 0.1 + 0.4 × 0.28 = 0.212</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 4: Calculate Useful Energy</h3>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    Q<sub>useful</sub> = Q<sub>abs</sub> · (1 − f<sub>cond</sub> − f<sub>rad</sub>)
                  </p>
                  <p className="text-sm text-gray-600">Example for Galvanized Iron:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    Q<sub>useful</sub> = 1,836,000 × (1 − 0.076 − 0.212) = 1,307,232 J
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 5: Calculate Water Yield</h3>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    m<sub>water</sub> = Q<sub>useful</sub> / h<sub>fg</sub>
                  </p>
                  <p className="text-sm text-gray-600">Example for Galvanized Iron:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    m<sub>water</sub> = 1,307,232 / (2.26 × 10⁶) = 0.5784 kg = 0.5784 L
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 6: Compare Results</h3>
                  <p className="text-gray-700">
                    Compare the calculations for all three materials and compare the results to determine which material provides the highest water yield.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="experiment" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Interactive Experiment</h2>
              <p className="text-gray-700 mb-6">
                In this interactive simulation, you can investigate how different basin materials affect the distillate output in a solar still. Compare the performance of different materials, use different water levels, solar energy intensities, times, and water yield.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-4">Experiment Controls</h3>
                  <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Select a Material for Simulation:</label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => setSelectedMaterial("galvanized")}
                          className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                            selectedMaterial === "galvanized"
                              ? "border-blue-600 bg-blue-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                        >
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-8 h-8 bg-gray-500 rounded"></div>
                            <span className="text-sm font-medium">G.I</span>
                          </div>
                        </button>
                        <button
                          onClick={() => setSelectedMaterial("mild")}
                          className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                            selectedMaterial === "mild"
                              ? "border-blue-600 bg-blue-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                        >
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-8 h-8 bg-slate-600 rounded"></div>
                            <span className="text-sm font-medium">M.S</span>
                          </div>
                        </button>
                        <button
                          onClick={() => setSelectedMaterial("stainless")}
                          className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                            selectedMaterial === "stainless"
                              ? "border-blue-600 bg-blue-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                        >
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-8 h-8 bg-gray-400 rounded"></div>
                            <span className="text-sm font-medium">S.S</span>
                          </div>
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button 
                        onClick={runExperiment}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Run Experiment
                      </Button>
                      <Button 
                        onClick={resetExperiment}
                        variant="destructive"
                        className="flex-1"
                      >
                        Reset
                      </Button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4">Material Properties</h3>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-16 h-16 ${materials[selectedMaterial].color} rounded-lg`}></div>
                    </div>
                    <h4 className="text-center font-bold mb-4">{materials[selectedMaterial].name}</h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>Properties of {materials[selectedMaterial].name}:</strong></p>
                      <p>Absorptivity (α): {materials[selectedMaterial].absorptivity}</p>
                      <p>Thermal Conductivity (k): {materials[selectedMaterial].conductivity} W/m·K</p>
                      <p>Emissivity (ε): {materials[selectedMaterial].emissivity}</p>
                    </div>
                  </div>
                </div>
              </div>

              {hasRun && (
                <>
                  <div className="mt-8">
                    <h3 className="font-bold text-lg mb-4">Experiment Results</h3>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Material</TableHead>
                          <TableHead>Absorbed Energy (kJ)</TableHead>
                          <TableHead>Conduction Loss Factor</TableHead>
                          <TableHead>Radiation Loss Factor</TableHead>
                          <TableHead>Useful Energy (kJ)</TableHead>
                          <TableHead>Water Yield (L)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Galvanized Iron</TableCell>
                          <TableCell>{calculateResults("galvanized").Q_abs}</TableCell>
                          <TableCell>{calculateResults("galvanized").f_cond}</TableCell>
                          <TableCell>{calculateResults("galvanized").f_rad}</TableCell>
                          <TableCell>{calculateResults("galvanized").Q_useful}</TableCell>
                          <TableCell>{calculateResults("galvanized").m_water}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Mild Steel</TableCell>
                          <TableCell>{calculateResults("mild").Q_abs}</TableCell>
                          <TableCell>{calculateResults("mild").f_cond}</TableCell>
                          <TableCell>{calculateResults("mild").f_rad}</TableCell>
                          <TableCell>{calculateResults("mild").Q_useful}</TableCell>
                          <TableCell>{calculateResults("mild").m_water}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Stainless Steel</TableCell>
                          <TableCell>{calculateResults("stainless").Q_abs}</TableCell>
                          <TableCell>{calculateResults("stainless").f_cond}</TableCell>
                          <TableCell>{calculateResults("stainless").f_rad}</TableCell>
                          <TableCell>{calculateResults("stainless").Q_useful}</TableCell>
                          <TableCell>{calculateResults("stainless").m_water}</TableCell>
                        </TableRow>
                        {hasCustom && (
                          <TableRow>
                            <TableCell className="font-medium">Custom Material</TableCell>
                            <TableCell>{calculateResults("custom").Q_abs}</TableCell>
                            <TableCell>{calculateResults("custom").f_cond}</TableCell>
                            <TableCell>{calculateResults("custom").f_rad}</TableCell>
                            <TableCell>{calculateResults("custom").Q_useful}</TableCell>
                            <TableCell>{calculateResults("custom").m_water}</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-bold text-lg mb-4">Results Analysis</h3>
                    <div className="bg-white border rounded-lg p-4 mb-6">
                      <div className="flex gap-4 mb-4">
                        <button 
                          onClick={() => setActiveChart("water")}
                          className={`px-4 py-2 rounded font-medium ${
                            activeChart === "water" 
                              ? "bg-blue-100 text-blue-700" 
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          Water Yield
                        </button>
                        <button 
                          onClick={() => setActiveChart("energy")}
                          className={`px-4 py-2 rounded font-medium ${
                            activeChart === "energy" 
                              ? "bg-blue-100 text-blue-700" 
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          Energy Distribution
                        </button>
                        <button 
                          onClick={() => setActiveChart("loss")}
                          className={`px-4 py-2 rounded font-medium ${
                            activeChart === "loss" 
                              ? "bg-blue-100 text-blue-700" 
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          Loss Factors
                        </button>
                      </div>
                      <ResponsiveContainer width="100%" height={300}>
                        {activeChart === "water" && (
                          <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="material" />
                            <YAxis label={{ value: 'Water Yield (L)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="yield" fill="#3b82f6" name="Water Yield (L)" />
                          </BarChart>
                        )}
                        {activeChart === "energy" && (
                          <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="material" />
                            <YAxis label={{ value: 'Energy (kJ)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="absorbed" fill="#f59e0b" name="Absorbed Energy (kJ)" />
                            <Bar dataKey="useful" fill="#10b981" name="Useful Energy (kJ)" />
                          </BarChart>
                        )}
                        {activeChart === "loss" && (
                          <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="material" />
                            <YAxis label={{ value: 'Loss Factors', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="conductionLoss" fill="#ef4444" name="Conduction Loss" />
                            <Bar dataKey="radiationLoss" fill="#8b5cf6" name="Radiation Loss" />
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 className="font-bold mb-2">Conclusion</h4>
                    <p className="text-gray-800">
                      Based on the experiment results, the best material for solar still construction is <strong>Galvanized Iron</strong>, which produces the highest water yield.
                    </p>
                    <p className="text-gray-700 mt-2 text-sm">
                      This demonstrates the importance of selecting materials with high absorptivity, good thermal conductivity, and low emissivity for optimal solar still performance.
                    </p>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                    <h4 className="font-bold mb-2">Advanced: Custom Material</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      What if we coat the basin with black paint (α = 0.95, ε = 0.9)? Try experimenting with a custom material to see how it would perform.
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Absorptivity (α): {customAbsorptivity.toFixed(2)}
                        </label>
                        <Slider
                          value={[customAbsorptivity]}
                          onValueChange={(value) => setCustomAbsorptivity(value[0])}
                          min={0}
                          max={1}
                          step={0.01}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>0</span>
                          <span>0.5</span>
                          <span>1</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Thermal Conductivity (k): {customConductivity} W/m·K
                        </label>
                        <Slider
                          value={[customConductivity]}
                          onValueChange={(value) => setCustomConductivity(value[0])}
                          min={1}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>1</span>
                          <span>50</span>
                          <span>100</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Emissivity (ε): {customEmissivity.toFixed(2)}
                        </label>
                        <Slider
                          value={[customEmissivity]}
                          onValueChange={(value) => setCustomEmissivity(value[0])}
                          min={0}
                          max={1}
                          step={0.01}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>0</span>
                          <span>0.5</span>
                          <span>1</span>
                        </div>
                      </div>
                    </div>

                    <Button 
                      onClick={testCustomMaterial}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Test Custom Material
                    </Button>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 mt-4">
                    <h4 className="font-bold mb-2">Discussion Questions:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                      <li>Why does Galvanized Iron produce the most water despite having moderate thermal conductivity?</li>
                      <li>How does the balance between absorptivity and emissivity affect the overall efficiency?</li>
                      <li>What role does thermal conductivity play in both heat transfer and heat loss?</li>
                      <li>How would the tradeoff between radiation and conduction losses impact the optimal design of a solar still?</li>
                      <li>What material properties would you prioritize if designing a solar still for a hot, arid climate?</li>
                      <li>How might seasonal variations and sun angle affect the optimal material selection?</li>
                    </ol>
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <footer className="bg-[hsl(var(--footer-bg))] text-white py-4 text-center text-sm">
        <p>© 2025 - Solar Still Experiment - Developed By Students at VIT, Pune</p>
      </footer>
    </div>
  );
};

export default BasinMaterials;