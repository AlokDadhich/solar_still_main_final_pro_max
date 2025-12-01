import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const CoverInclination = () => {
  const [activeTab, setActiveTab] = useState("aim");
  const [inclination, setInclination] = useState(30);
  const [hasRun, setHasRun] = useState(false);

  const runExperiment = () => {
    setHasRun(true);
  };

  const runAllAngles = () => {
    setHasRun(true);
  };

  const resetExperiment = () => {
    setHasRun(false);
    setInclination(30);
  };

  const calculateResults = (angle: number) => {
    const G = 600; // Base solar radiation W/m²
    const G_effective = G * Math.cos(angle * Math.PI / 180);
    const condensation_factor = 1 + 0.01 * angle;
    const net_yield = G_effective * condensation_factor;

    return {
      angle,
      G_effective: G_effective.toFixed(1),
      condensation_factor: condensation_factor.toFixed(2),
      net_yield: net_yield.toFixed(1)
    };
  };

  const allAngles = [10, 20, 30, 40, 50, 60];
  const chartData = allAngles.map(angle => {
    const results = calculateResults(angle);
    return {
      angle,
      effectiveRadiation: parseFloat(results.G_effective),
      netYield: parseFloat(results.net_yield)
    };
  });

  const tableData = [
    { angle: 10, effective: "590.4", condensation: "1.10", yield: "649.4" },
    { angle: 20, effective: "563.8", condensation: "1.20", yield: "676.6" },
    { angle: 30, effective: "519.6", condensation: "1.30", yield: "675.5" },
    { angle: 40, effective: "459.6", condensation: "1.40", yield: "643.5" },
    { angle: 50, effective: "385.7", condensation: "1.50", yield: "578.5" },
    { angle: 60, effective: "300.0", condensation: "1.60", yield: "480.0" }
  ];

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
            <p className="text-sm mt-1 opacity-90">Effect of Inclination Angle of Glass Cover on Freshwater Yield</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[hsl(var(--blue-header))] border-t border-white/20">
        <div className="max-w-7xl mx-auto px-8 flex gap-4 py-3">
          <Link to="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Experiment 1: Water Depth
            </Button>
          </Link>
          <Link to="/materials">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Experiment 2: Basin Materials
            </Button>
          </Link>
          <Link to="/inclination">
            <Button variant="secondary" className="bg-white/90 hover:bg-white text-[hsl(var(--blue-header))]">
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
              <p className="text-lg text-gray-700">
                To investigate the effect of glass cover inclination angle on the efficiency and freshwater yield of a solar still, and to determine the optimal angle for maximum water production.
              </p>
            </TabsContent>

            <TabsContent value="objective" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Objective</h2>
              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 mb-6">
                <p className="text-gray-800">
                  To understand how the inclination angle of the transparent cover (glass) affects the rate of condensation and water output of a solar still.
                </p>
                <p className="text-gray-800 mt-2">
                  To find the optimum inclination angle for maximum freshwater yield theoretically.
                </p>
              </div>
              <p className="text-gray-700 mb-4 font-semibold">This experiment will help us understand:</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>The relationship between inclination angle and effective solar radiation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>How inclination angle affects condensation and water collection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>The trade-off between solar energy collection and condensate runoff</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>The optimal inclination angle for maximum freshwater production</span>
                </li>
              </ul>
            </TabsContent>

            <TabsContent value="theory" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Background Theory</h2>
              <p className="text-gray-700 mb-6">
                In a solar still, the inclination angle (θ) of the glass cover plays a crucial role in determining the overall efficiency and freshwater yield:
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-yellow-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-3">Evaporation Side</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Higher temperatures promote more evaporation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>A flatter cover (small θ) allows more solar energy trapping, leading to increased evaporation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>The effective solar radiation decreases with increasing angle according to:</span>
                    </li>
                  </ul>
                  <p className="text-center font-mono bg-white p-3 rounded mt-3">
                    G<sub>effective</sub> = G × cos(θ)
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-3">Condensation Side</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Steeper glass surface (higher θ) improves the runoff of condensed water droplets, preventing re-evaporation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Steeper surfaces also stay slightly cooler by natural convection, improving condensation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>The condensation efficiency improves with angle:</span>
                    </li>
                  </ul>
                  <p className="text-center font-mono bg-white p-3 rounded mt-3">
                    Condensation Factor = 1 + 0.01 × θ
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-bold text-lg mb-3">The Trade-off:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span><strong>Too flat (small angle):</strong> More solar radiation enters the still, but condensed water droplets don't slide down efficiently and may re-evaporate or block incoming light</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span><strong>Too steep (large angle):</strong> Better condensate collection, but significantly reduced solar radiation entering the still</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span><strong>Optimal angle:</strong> Balances these competing factors to maximize freshwater yield</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-bold text-lg mb-4">Net Yield Calculation:</h3>
              <p className="text-gray-700 mb-4">
                The net freshwater yield can be estimated as a product of evaporation and condensation factors:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-center font-mono bg-white p-3 rounded mb-4">
                  Net Yield ∝ G<sub>effective</sub> × Condensation Factor
                </p>
                <p className="text-center font-mono bg-white p-3 rounded">
                  Net Yield ∝ G × cos(θ) × (1 + 0.01 × θ)
                </p>
              </div>
              <p className="text-gray-700 mt-4">
                This relationship creates a curve with a maximum value at some intermediate angle, typically between 20° and 40° depending on location and other factors.
              </p>
            </TabsContent>

            <TabsContent value="procedure" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Step-by-Step Procedure</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Step 1: Define Constants and Parameters</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-1 text-sm">
                    <p>Solar radiation (G) = 600 W/m²</p>
                    <p>Average vapor temperature = 50°C</p>
                    <p>Ambient temperature = 30°C</p>
                    <p>Basin area = 1 m²</p>
                    <p>Condensation heat transfer coefficient (h<sub>c</sub>) = 10 W/m²K</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 2: Select Inclination Angles to Test</h3>
                  <p className="text-gray-700">
                    Test a range of inclination angles: 10°, 20°, 30°, 40°, 50°, 60°
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 3: Calculate Effective Solar Radiation</h3>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    G<sub>effective</sub> = G × cos(θ)
                  </p>
                  <p className="text-sm text-gray-600">Example for θ = 30°:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    G<sub>effective</sub> = 600 × cos(30°) = 600 × 0.866 = 519.6 W/m²
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 4: Calculate Condensation Factor</h3>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    Condensation Factor = 1 + 0.01 × θ
                  </p>
                  <p className="text-sm text-gray-600">Example for θ = 30°:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    Condensation Factor = 1 + 0.01 × 30 = 1.3
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 5: Calculate Net Yield</h3>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded mb-2">
                    Net Yield ∝ G<sub>effective</sub> × Condensation Factor
                  </p>
                  <p className="text-sm text-gray-600">Example for θ = 30°:</p>
                  <p className="text-center font-mono bg-gray-50 p-3 rounded text-sm">
                    Net Yield ∝ 519.6 × 1.3 = 675.48
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Step 6: Compare Results</h3>
                  <p className="text-gray-700 mb-3">
                    Compare the calculations for all angles and compare the results to determine which angle provides the highest yield.
                  </p>
                  <h4 className="font-semibold mb-2">Sample Observation Table:</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Inclination Angle (°)</TableHead>
                        <TableHead>G<sub>effective</sub> (W/m²)</TableHead>
                        <TableHead>Condensation Factor</TableHead>
                        <TableHead>Net Yield (Relative Units)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>10</TableCell>
                        <TableCell>590.4</TableCell>
                        <TableCell>1.10</TableCell>
                        <TableCell>649.4</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>30</TableCell>
                        <TableCell>519.6</TableCell>
                        <TableCell>1.30</TableCell>
                        <TableCell>675.5</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>60</TableCell>
                        <TableCell>300.0</TableCell>
                        <TableCell>1.60</TableCell>
                        <TableCell>480.0</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="experiment" className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Interactive Experiment</h2>
              <p className="text-gray-700 mb-6">
                In this interactive simulation, you can investigate how the inclination angle of the glass cover affects the freshwater yield in a solar still. Adjust the angle and observe the trade-offs between effective solar radiation intake, condensation factors, and net yield.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Controls */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Experiment Controls</h3>
                  <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Inclination Angle: {inclination}°
                      </label>
                      <Slider
                        value={[inclination]}
                        onValueChange={(value) => setInclination(value[0])}
                        min={10}
                        max={60}
                        step={10}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-3">
                      <Button 
                        onClick={runExperiment}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Test {inclination}°
                      </Button>
                      <Button 
                        onClick={runAllAngles}
                        className="w-full"
                      >
                        Test All Angles
                      </Button>
                      <Button 
                        onClick={resetExperiment}
                        variant="destructive"
                        className="w-full"
                      >
                        Reset Experiment
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Visualization */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Solar Still Visualization</h3>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="relative h-48 flex items-center justify-center">
                      <svg width="300" height="180" viewBox="0 0 300 180">
                        {/* Base */}
                        <rect x="50" y="140" width="200" height="20" fill="#8b4513" />
                        {/* Water */}
                        <rect x="60" y="135" width="180" height="5" fill="#4a9eff" />
                        {/* Glass cover */}
                        <line 
                          x1="60" 
                          y1="135" 
                          x2={60 + 180 * Math.cos(inclination * Math.PI / 180)} 
                          y2={135 - 180 * Math.sin(inclination * Math.PI / 180)} 
                          stroke="#87ceeb" 
                          strokeWidth="3"
                          opacity="0.7"
                        />
                        {/* Sun */}
                        <circle cx="250" cy="30" r="20" fill="#ffd700" />
                        {/* Sun rays */}
                        <line x1="230" y1="50" x2={60 + 90 * Math.cos(inclination * Math.PI / 180)} y2={135 - 90 * Math.sin(inclination * Math.PI / 180)} stroke="#ffd700" strokeWidth="2" opacity="0.5" />
                      </svg>
                    </div>
                    <div className="mt-4 text-sm text-center space-y-1">
                      <p>Inclination Angle: {inclination}°</p>
                      <p>Effective radiation: {calculateResults(inclination).G_effective} W/m²</p>
                      <p>Condensation factor: {calculateResults(inclination).condensation_factor}</p>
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
                          <TableHead>Angle (°)</TableHead>
                          <TableHead>Effective Radiation (W/m²)</TableHead>
                          <TableHead>Condensation Factor</TableHead>
                          <TableHead>Net Yield (Relative Units)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tableData.map((row) => (
                          <TableRow key={row.angle}>
                            <TableCell className="font-medium">{row.angle}</TableCell>
                            <TableCell>{row.effective}</TableCell>
                            <TableCell>{row.condensation}</TableCell>
                            <TableCell>{row.yield}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-bold text-lg mb-4">Results Analysis</h3>
                    <div className="bg-white border rounded-lg p-4 mb-6">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="angle" label={{ value: 'Inclination Angle (°)', position: 'insideBottom', offset: -5 }} />
                          <YAxis label={{ value: 'Net Yield', angle: -90, position: 'insideLeft' }} />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="effectiveRadiation" stroke="#ffa500" name="Effective Radiation" />
                          <Line type="monotone" dataKey="netYield" stroke="#3b82f6" name="Net Yield" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h4 className="font-bold mb-2">Conclusion</h4>
                    <p className="text-gray-800">
                      Based on the experiment results, the optimal inclination angle for maximum freshwater yield is approximately <strong>20°-30°</strong>.
                    </p>
                    <p className="text-gray-700 mt-2 text-sm">
                      This demonstrates the balance between maximizing solar radiation capture and ensuring efficient water droplet runoff decreases as the angle gets steeper; conversely, steeper angles reduce condensate runoff issues while also reducing energy input.
                    </p>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                    <h4 className="font-bold mb-2">Discussion</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      <strong>Why does a very flat (&lt;10°) give poor results despite more heating?</strong><br/>
                      A very flat plate silver maximum water is solar; but the condensed water droplets don't slide down efficiently. They merely remain on the glass and they try to evaporate or block incoming sunlight, reducing cup of efficiency.
                    </p>
                    <p className="text-gray-700 text-sm mb-2">
                      <strong>Why expose angles excessively (&gt;50°) cause a significant drop in yield?</strong><br/>
                      While steeper angles improve drainage and promote faster slide-down of droplets, they significantly reduce the effective solar radiation entering the still. The cosine effect causes drastic loss of potential yield as the angle gets too steep.
                    </p>
                    <p className="text-gray-700 text-sm">
                      <strong>How would the optimum angle change if the solar still was located at a polar vs equatorial location?</strong><br/>
                      Closer to the equator, the sun is directly overhead (nearly vertical), so a flatter, glass cover (smaller angle), brings the natural effect would be less pronounced. The optimal angle would itself shift with latitude, solar access at particular latitudes, and seasonal variations in solar elevations over the still.
                    </p>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4">
                    <h4 className="font-bold mb-2">Discussion Questions:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                      <li>Why does a very flat (&lt;10°) give your results despite more heating?</li>
                      <li>Why also low slopes (&gt;50°) cause a significant drop in yield?</li>
                      <li>How would the optimum angle change if the solar still was located in the equatorial?</li>
                      <li>What angle Surfaces radiation angle select; can they significant these yield without for water yield?</li>
                      <li>In the right seasonal orientation angle &lt; angle that affects the optimal inclination angle?</li>
                    </ol>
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

export default CoverInclination;
