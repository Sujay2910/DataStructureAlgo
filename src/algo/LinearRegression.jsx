import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Scatter } from "recharts";

export default function LinearRegressionVisualizer() {
  const [weights, setWeights] = useState({ w: 0, b: 0 });
  const [stepsLog, setStepsLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Python");

  const data = [
    { x: 1, y: 2 },
    { x: 2, y: 3 },
    { x: 3, y: 6 },
    { x: 4, y: 8 }
  ];

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Gradient Descent Visualization
  const runLinearRegression = async () => {
    setIsRunning(true);
    setStepsLog([]);
    let w = 0,
      b = 0;
    const lr = 0.01;
    for (let epoch = 1; epoch <= 5; epoch++) {
      let dw = 0,
        db = 0;
      setStepsLog((prev) => [...prev, `Epoch ${epoch}: Compute gradients`]);
      await sleep(800);
      for (let point of data) {
        let y_pred = w * point.x + b;
        let error = y_pred - point.y;
        dw += error * point.x;
        db += error;
        setStepsLog((prev) => [
          ...prev,
          `Point (${point.x},${point.y}): y_pred=${y_pred.toFixed(
            2
          )}, error=${error.toFixed(2)}`
        ]);
        await sleep(500);
      }
      dw /= data.length;
      db /= data.length;
      w -= lr * dw;
      b -= lr * db;
      setWeights({ w, b });
      setStepsLog((prev) => [
        ...prev,
        `Update weights: w=${w.toFixed(2)}, b=${b.toFixed(2)}`
      ]);
      await sleep(1000);
    }
    setStepsLog((prev) => [
      ...prev,
      `✅ Training Completed! Final line: y=${w.toFixed(2)}x + ${b.toFixed(2)}`
    ]);
    setIsRunning(false);
  };

  // Regression Line (y = wx + b) points for chart
  const regressionLine = [
    { x: 0, y: weights.b },
    { x: 5, y: weights.w * 5 + weights.b }
  ];

  const programs = {
    Python: `# Simple Linear Regression
X = [1,2,3,4]
Y = [2,3,6,8]
w = 0; b = 0
lr = 0.01
for epoch in range(5):
    dw=0; db=0
    for x,y in zip(X,Y):
        y_pred = w*x+b
        error = y_pred - y
        dw += error*x; db += error
    dw/=len(X); db/=len(X)
    w -= lr*dw; b -= lr*db
print(w,b)`,
    C: `// Linear Regression in C
#include <stdio.h>
int main(){
    double X[]={1,2,3,4}, Y[]={2,3,6,8};
    double w=0, b=0, lr=0.01;
    for(int epoch=0;epoch<5;epoch++){
        double dw=0, db=0;
        for(int i=0;i<4;i++){
            double y_pred = w*X[i]+b;
            double error = y_pred - Y[i];
            dw+=error*X[i]; db+=error;
        }
        dw/=4; db/=4;
        w-=lr*dw; b-=lr*db;
    }
    printf("w=%lf, b=%lf", w,b);
}`,
    CPP: `#include <bits/stdc++.h>
using namespace std;
int main(){
    double X[]={1,2,3,4}, Y[]={2,3,6,8}, w=0, b=0, lr=0.01;
    for(int epoch=0;epoch<5;epoch++){
        double dw=0, db=0;
        for(int i=0;i<4;i++){
            double y_pred=w*X[i]+b;
            double error=y_pred-Y[i];
            dw+=error*X[i]; db+=error;
        }
        dw/=4; db/=4;
        w-=lr*dw; b-=lr*db;
    }
    cout<<"w="<<w<<", b="<<b;
}`,
    Java: `public class LinearRegression {
    public static void main(String[] args){
        double[] X={1,2,3,4}, Y={2,3,6,8};
        double w=0,b=0,lr=0.01;
        for(int epoch=0;epoch<5;epoch++){
            double dw=0,db=0;
            for(int i=0;i<4;i++){
                double y_pred=w*X[i]+b;
                double error=y_pred-Y[i];
                dw+=error*X[i]; db+=error;
            }
            dw/=4; db/=4;
            w-=lr*dw; b-=lr*db;
        }
        System.out.println("w="+w+", b="+b);
    }
}`
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">
          Linear Regression Visualization
        </h1>

        {/* Info Panel */}
        <div className="border p-4 rounded-lg bg-gray-100">
          <h2 className="text-xl font-semibold mb-2">About Linear Regression</h2>
          <p>It fits a line y = wx + b that minimizes error on training data.</p>
          <ul className="list-disc ml-5">
            <li>Step-by-step weight updates via Gradient Descent</li>
            <li>Learning rate determines update size</li>
            <li>Converges to best-fit line</li>
          </ul>
        </div>

        {/* Graph Visualization */}
        <div className="border p-4 rounded-lg bg-white">
          <h2 className="text-xl font-semibold mb-4 text-center">Graph</h2>
          <LineChart width={600} height={400} data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="x" type="number" domain={[0, 5]} />
            <YAxis domain={[0, 10]} />
            <Tooltip />
            <Scatter data={data} fill="red" name="Training Data" />
            <Line
              type="linear"
              dataKey="y"
              data={regressionLine}
              stroke="#007bff"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
          </LineChart>
        </div>

        {/* Run button */}
        <div className="text-center">
          <button
            className={`px-6 py-2 rounded text-white ${
              isRunning ? "bg-gray-400" : "bg-blue-500"
            }`}
            onClick={runLinearRegression}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run Linear Regression"}
          </button>
        </div>

        {/* Step Panel */}
        <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto">
          <h2 className="font-bold mb-2">Step-by-Step</h2>
          <ul className="list-disc ml-5">
            {stepsLog.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Language Buttons */}
        <div className="flex gap-4 mt-4 justify-center">
          {["Python", "C", "CPP", "Java"].map((lang) => (
            <button
              key={lang}
              className={`px-4 py-2 rounded ${
                selectedLang === lang
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300"
              }`}
              onClick={() => setSelectedLang(lang)}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Code Display */}
        <div className="border p-4 rounded-lg bg-black text-green-400 p-4 rounded-lg overflow-x-auto font-mono whitespace-pre-wrap ">
          {programs[selectedLang]}
        </div>
      </div>
      <Footer />
    </>
  );
}
