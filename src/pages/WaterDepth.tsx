import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const WaterDepth = () => {
  const [activeTab, setActiveTab] = useState("aim");
  const [waterDepth, setWaterDepth] = useState(2);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [allDepthsRun, setAllDepthsRun] = useState(false);

  const calculateTemperature = (depth: number) => {
    const Tmax = 60;
    const k = 2;
    return Tmax - k * depth;
  };

  const calculateTempDifference = (depth: number) => {
    const waterTemp = calculateTemperature(depth);
    const ambientTemp = 30;
    return waterTemp - ambientTemp;
  };

  const handleRun = () => {
    setIsRunning(true);
    setHasRun(true);
    setAllDepthsRun(false);
    setTimeout(() => setIsRunning(false), 1000);
  };

  const handleRunAll = () => {
    setIsRunning(true);
    setHasRun(true);
    setAllDepthsRun(true);
    setTimeout(() => setIsRunning(false), 2000);
  };

  const handleReset = () => {
    setWaterDepth(2);
    setIsRunning(false);
    setHasRun(false);
    setAllDepthsRun(false);
  };

  const calculateEvaporation = (depth: number) => {
    const waterTemp = calculateTemperature(depth);
    const tempDiff = calculateTempDifference(depth);
    const rho = 1000; // kg/m³
    const A = 1; // m²
    const d_m = depth / 1000; // convert mm to m
    const m = rho * A * d_m; // mass in kg (equals depth for 1m² area)
    const Cp = 4186; // J/kg°C
    const Q_evap = m * Cp * tempDiff / 1000; // kJ
    const h_fg = 2260; // kJ/kg
    const m_evap = Q_evap / h_fg; // kg
    return {
      waterMass: m,
      heatGained: Q_evap,
      evaporated: m_evap
    };
  };

  const allDepthsData = [2, 4, 6, 8, 10].map(depth => {
    const results = calculateEvaporation(depth);
    return {
      depth,
      temperature: calculateTemperature(depth),
      tempDiff: calculateTempDifference(depth),
      waterMass: results.waterMass,
      heatGained: results.heatGained,
      evaporation: results.evaporated
    };
  });

  const chartData = allDepthsData.map(d => ({
    depth: d.depth,
    temperature: d.temperature,
    evaporation: d.evaporation
  }));

  const waterTemp = calculateTemperature(waterDepth);
  const tempDiff = calculateTempDifference(waterDepth);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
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
            <p className="text-sm mt-1 opacity-90">Impact of Water Depth on Distilled Water Output</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[hsl(var(--blue-header))] border-t border-white/20">
        <div className="max-w-7xl mx-auto px-8 flex gap-4 py-3">
          <Link to="/">
            <Button variant="secondary" className="bg-white/90 hover:bg-white text-[hsl(var(--blue-header))]">
              Experiment 1: Water Depth
            </Button>
          </Link>
          <Link to="/materials">
            <Button variant="ghost" className="text-white hover:bg-white/10">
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

      {/* Content */}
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
              <p className="text-gray-700 leading-relaxed">
                To investigate the impact of water depth on the distilled water output in a solar still system and determine the optimal depth for maximum efficiency.
              </p>
            </TabsContent>

            <TabsContent value="objective" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-4">Objective</h2>
              <div className="border-l-4 border-[hsl(var(--border-blue))] pl-4 mb-6 bg-blue-50 p-4">
                <p className="text-gray-800">
                  To determine the optimal water depth in a solar still that gives maximum freshwater output by using energy balance and heat transfer principles.
                </p>
              </div>
              <p className="text-gray-700 mb-4">This experiment will help us understand:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>The relationship between water depth and temperature in a solar still</li>
                <li>How water depth affects the rate of evaporation</li>
                <li>The optimal water depth for maximum distilled water production</li>
                <li>Application of heat transfer principles in solar distillation</li>
              </ul>
            </TabsContent>

            <TabsContent value="theory" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Background Theory</h2>
              <p className="text-gray-700 mb-6">
                Water output from a solar still depends on the evaporation rate, which is governed by:
              </p>
              
              <div className="bg-gray-100 p-6 rounded-lg mb-6 text-center">
                <div className="text-lg">
                  <em>m</em><sub>evap</sub> = <em>Q</em><sub>evap</sub> / <em>h</em><sub>fg</sub>
                </div>
              </div>

              <div className="mb-6">
                <p className="font-semibold mb-2">Where:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li><em>m</em><sub>evap</sub> = mass of water evaporated (kg)</li>
                  <li><em>Q</em><sub>evap</sub> = useful heat gained by water (W)</li>
                  <li><em>h</em><sub>fg</sub> = latent heat of vaporization (~2260 kJ/kg)</li>
                </ul>
              </div>

              <h3 className="text-xl font-bold mb-4">Key Factors Affecting Distillation:</h3>
              <p className="text-gray-700 mb-4">
                The water depth in a solar still affects the distillation process in several ways:
              </p>

              <ol className="list-decimal list-inside space-y-4 text-gray-700">
                <li className="ml-4">
                  <strong>Thermal mass effect:</strong> Deeper water has higher thermal mass, requiring more energy to heat up, resulting in lower average temperatures.
                </li>
                <li className="ml-4">
                  <strong>Temperature gradient:</strong> Water temperature can be estimated using: <em>T</em><sub>w</sub> = <em>T</em><sub>max</sub> − <em>k</em> · <em>d</em> where <em>T</em><sub>max</sub> is the maximum temperature at minimal depth, <em>d</em> is the water depth in mm, and <em>k</em> is a constant (approximately 2°C/mm).
                </li>
                <li className="ml-4">
                  <strong>Heat storage:</strong> While deeper water stores more heat, it also reduces the peak temperature needed for rapid evaporation.
                </li>
              </ol>
            </TabsContent>

            <TabsContent value="procedure" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Step-by-Step Procedure</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Step 1: Assume Constants and Conditions</h3>
                  <ul className="list-none space-y-1 text-gray-700 ml-4">
                    <li>Basin area <em>A</em> = 1 m²</li>
                    <li>Solar radiation <em>I</em> = 500 W / m²</li>
                    <li>Duration of sunshine <em>t</em> = 8 hours = 28800 s</li>
                    <li>Heat loss coefficient <em>U</em> = 10 W / m² · K</li>
                    <li>Ambient temperature <em>T</em><sub>a</sub> = 30 °C</li>
                    <li>Average water temperature depends on depth</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 2: Choose Water Depths to Analyze</h3>
                  <p className="text-gray-700 ml-4">
                    Evaluate water depths: 2 mm, 4 mm, 6 mm, 8 mm, 10 mm<br />
                    Steps: 1 mm = 1e-3 m, 2 mm = 2e-3 m, etc.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 3: Estimate Water Temperature Based on Depth</h3>
                  <p className="text-gray-700 ml-4 mb-2">Use this empirical relation:</p>
                  <div className="bg-gray-100 p-4 rounded-lg text-center mb-2">
                    <em>T</em><sub>w</sub> = <em>T</em><sub>max</sub> − <em>k</em> · <em>d</em>
                  </div>
                  <div className="ml-4 text-gray-700">
                    <p className="mb-2"><strong>Where:</strong></p>
                    <ul className="list-none space-y-1">
                      <li><em>T</em><sub>max</sub> = 60 °C (at low depth)</li>
                      <li><em>d</em> = water depth in mm</li>
                      <li><em>k</em> = 2 °C/mm</li>
                    </ul>
                    <p className="mt-3 mb-2"><strong>Examples:</strong></p>
                    <ul className="list-disc list-inside space-y-1">
                      <li><em>d</em> = 2 ⇒ <em>T</em><sub>w</sub> = 60 − 2(2) = 56 °C</li>
                      <li><em>d</em> = 10 ⇒ <em>T</em><sub>w</sub> = 60 − 2(10) = 40 °C</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 4: Calculate Useful Heat for Evaporation</h3>
                  <div className="bg-gray-100 p-4 rounded-lg text-center mb-2">
                    <em>Q</em><sub>evap</sub> = <em>m</em> · <em>C</em><sub>p</sub> · Δ<em>T</em>
                  </div>
                  <div className="ml-4 text-gray-700">
                    <p className="mb-2"><strong>Where:</strong></p>
                    <ul className="list-none space-y-1">
                      <li><em>m</em> = <em>ρ</em> · <em>A</em> · <em>d</em></li>
                      <li><em>C</em><sub>p</sub> = 4186 J / kg °C</li>
                      <li>Δ<em>T</em> = <em>T</em><sub>w</sub> − <em>T</em><sub>a</sub></li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 5: Estimate Mass of Water Evaporated</h3>
                  <div className="bg-gray-100 p-4 rounded-lg text-center mb-2">
                    <em>m</em><sub>evap</sub> = <em>Q</em><sub>evap</sub> / <em>h</em><sub>fg</sub>
                  </div>
                  <p className="text-gray-700 ml-4">
                    Use <em>h</em><sub>fg</sub> = 2.26 × 10⁶ J / kg
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="experiment" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Interactive Experiment</h2>
              <p className="text-gray-700 mb-6">
                In this interactive simulation, you can investigate how water depth affects the distilled water output in a solar still. Adjust the water depth and observe the changes in water temperature, heat gained, and evaporation rate.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Controls */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-6">Experiment Controls</h3>
                  
                  <div className="mb-6">
                    <label className="block font-semibold mb-3">
                      Water Depth: {waterDepth} mm
                    </label>
                    <Slider
                      value={[waterDepth]}
                      onValueChange={(value) => setWaterDepth(value[0])}
                      min={1}
                      max={10}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>1 mm</span>
                      <span>10 mm</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={handleRun}
                      className="w-full bg-[hsl(var(--blue-header))] hover:bg-[hsl(var(--blue-dark))]"
                      disabled={isRunning}
                    >
                      Test {waterDepth} mm
                    </Button>
                    <Button
                      onClick={handleRunAll}
                      className="w-full"
                      disabled={isRunning}
                    >
                      Test All Depths
                    </Button>
                    <Button
                      onClick={handleReset}
                      variant="destructive"
                      className="w-full bg-[hsl(var(--red-button))] hover:bg-red-600"
                    >
                      Reset Experiment
                    </Button>
                  </div>
                </div>

                {/* Visualization */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-6">Solar Still Visualization</h3>
                  
                  <div className="bg-gray-200 rounded-lg p-6 mb-6 relative h-64">
                    {/* Sun */}
                    <div className="absolute top-4 right-8 w-12 h-12 bg-[hsl(var(--yellow-sun))] rounded-full"></div>
                    
                    {/* Temperature Display */}
                    <div className="absolute top-4 left-4 bg-[hsl(var(--light-blue-water))] px-3 py-1 rounded text-sm font-semibold">
                      {waterTemp.toFixed(1)}°C
                    </div>
                    
                    {/* Basin */}
                    <div className="absolute bottom-8 left-8 right-8">
                      {/* Water level */}
                      <div 
                        className="bg-[hsl(var(--blue-water))] rounded-sm transition-all duration-300"
                        style={{ height: `${waterDepth * 4}px` }}
                      ></div>
                      {/* Basin container */}
                      <div className="h-2 bg-gray-400 rounded-b-md"></div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p><strong>Water depth:</strong> {waterDepth} mm</p>
                    <p><strong>Water temperature:</strong> {waterTemp.toFixed(1)}°C</p>
                    <p><strong>Temperature difference:</strong> {tempDiff.toFixed(1)}°C</p>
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
                          <TableHead>Depth (mm)</TableHead>
                          <TableHead>Water Temp (°C)</TableHead>
                          <TableHead>Water Mass (kg)</TableHead>
                          <TableHead>ΔT (°C)</TableHead>
                          <TableHead>Heat Gained (kJ)</TableHead>
                          <TableHead>Evaporated Water (kg)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(allDepthsRun ? allDepthsData : [allDepthsData.find(d => d.depth === waterDepth)]).filter(Boolean).map((row) => (
                          <TableRow key={row.depth}>
                            <TableCell className="font-medium">{row.depth}</TableCell>
                            <TableCell>{row.temperature.toFixed(1)}</TableCell>
                            <TableCell>{row.waterMass.toFixed(2)}</TableCell>
                            <TableCell>{row.tempDiff.toFixed(1)}</TableCell>
                            <TableCell>{row.heatGained.toFixed(2)}</TableCell>
                            <TableCell>{row.evaporation.toFixed(4)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-bold text-lg mb-4">Results Analysis</h3>
                    <div className="flex gap-4 mb-4">
                      <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded font-medium">
                        Water Yield
                      </button>
                    </div>
                    <div className="bg-white border rounded-lg p-4 mb-6">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="depth" label={{ value: 'Water Depth (mm)', position: 'insideBottom', offset: -5 }} />
                          <YAxis label={{ value: 'Evaporated Water (kg)', angle: -90, position: 'insideLeft' }} />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="temperature" stroke="#87ceeb" name="Water Temperature" />
                          <Line type="monotone" dataKey="evaporation" stroke="#3b82f6" name="Evaporated Water" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 className="font-bold mb-2">Conclusion:</h4>
                    <p className="text-gray-800">
                      Based on the experiment results, the optimal water depth for maximum distilled water output is approximately <strong>8 mm</strong>.
                    </p>
                    <p className="text-gray-700 mt-2 text-sm">
                      This demonstrates the balance between having enough water mass to absorb solar energy and maintaining a high enough temperature for effective evaporation.
                    </p>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                    <h4 className="font-bold mb-2">Discussion</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      <strong>Why does shallow water (2mm) give better results?</strong><br/>
                      Shallow water heats up faster and reaches higher temperatures, increasing the evaporation rate. The thermal mass is lower, so less energy is required to heat the water.
                    </p>
                    <p className="text-gray-700 text-sm">
                      <strong>Why does deep water (10mm) cause a drop in yield?</strong><br/>
                      Deeper water has more thermal mass, requiring more energy to heat up. This results in lower average temperatures and reduced evaporation rates.
                    </p>
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[hsl(var(--footer-bg))] text-white py-4 text-center text-sm">
        <p>© 2025 - Solar Still Experiment - Developed By Students at VIT, Pune</p>
      </footer>
    </div>
  );
};

export default WaterDepth;
