import React, { useState } from 'react';
import { Play, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function LangChainVsLangGraphDemo() {
  const [scenario, setScenario] = useState('langchain');
  const [step, setStep] = useState(0);
  const [results, setResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  // Scenario: Math Problem Solver
  const mathProblem = "What is 15% of 847? Then multiply that result by 3.";

  const runLangChain = async () => {
    setIsRunning(true);
    setStep(0);
    setResults([]);

    const steps = [
      { action: "Calculate 15% of 847", result: "127.05", correct: true },
      { action: "Multiply by 3", result: "381.15", correct: true },
      { action: "Return final answer", result: "381.15", correct: true }
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setStep(i + 1);
      setResults(prev => [...prev, steps[i]]);
    }

    setIsRunning(false);
  };

  const runLangChainWithError = async () => {
    setIsRunning(true);
    setStep(0);
    setResults([]);

    const steps = [
      { action: "Calculate 15% of 847", result: "12.05", correct: false, note: "ERROR: Wrong calculation!" },
      { action: "Multiply by 3", result: "36.15", correct: false, note: "Uses wrong number from step 1" },
      { action: "Return final answer", result: "36.15", correct: false, note: "Final answer is wrong!" }
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setStep(i + 1);
      setResults(prev => [...prev, steps[i]]);
    }

    setIsRunning(false);
  };

  const runLangGraph = async () => {
    setIsRunning(true);
    setStep(0);
    setResults([]);

    const steps = [
      { action: "Calculate 15% of 847", result: "12.05", correct: false },
      { action: "Verify calculation", result: "Incorrect! Expected ~127", correct: false, note: "❌ Verification failed" },
      { action: "Retry: Calculate 15% of 847", result: "127.05", correct: true, note: "🔄 Trying again" },
      { action: "Verify calculation", result: "Correct!", correct: true, note: "✓ Verification passed" },
      { action: "Multiply by 3", result: "381.15", correct: true },
      { action: "Verify multiplication", result: "Correct!", correct: true, note: "✓ Verification passed" },
      { action: "Return final answer", result: "381.15", correct: true }
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep(i + 1);
      setResults(prev => [...prev, steps[i]]);
    }

    setIsRunning(false);
  };

  const reset = () => {
    setStep(0);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            LangChain vs LangGraph: The Real Difference
          </h1>
          <p className="text-xl text-gray-600">
            What happens when your AI makes a mistake?
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-2">Problem to Solve:</h2>
          <p className="text-2xl font-mono bg-blue-50 p-4 rounded-lg text-blue-900">
            {mathProblem}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => { setScenario('langchain'); reset(); }}
            className={`p-6 rounded-xl transition border-2 ${
              scenario === 'langchain'
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <CheckCircle className="mx-auto mb-2 text-green-600" size={32} />
            <h3 className="font-bold text-lg mb-1">LangChain</h3>
            <p className="text-sm text-gray-600">Everything works perfectly</p>
          </button>

          <button
            onClick={() => { setScenario('langchain-error'); reset(); }}
            className={`p-6 rounded-xl transition border-2 ${
              scenario === 'langchain-error'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <XCircle className="mx-auto mb-2 text-red-600" size={32} />
            <h3 className="font-bold text-lg mb-1">LangChain</h3>
            <p className="text-sm text-gray-600">AI makes a mistake</p>
          </button>

          <button
            onClick={() => { setScenario('langgraph'); reset(); }}
            className={`p-6 rounded-xl transition border-2 ${
              scenario === 'langgraph'
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <AlertCircle className="mx-auto mb-2 text-indigo-600" size={32} />
            <h3 className="font-bold text-lg mb-1">LangGraph</h3>
            <p className="text-sm text-gray-600">AI makes a mistake but recovers</p>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {scenario === 'langchain' && 'LangChain: Perfect Scenario'}
              {scenario === 'langchain-error' && 'LangChain: With Error'}
              {scenario === 'langgraph' && 'LangGraph: Self-Correcting'}
            </h2>
            <button
              onClick={() => {
                if (scenario === 'langchain') runLangChain();
                else if (scenario === 'langchain-error') runLangChainWithError();
                else runLangGraph();
              }}
              disabled={isRunning}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition font-semibold"
            >
              <Play size={20} />
              Run Workflow
            </button>
          </div>

          <div className="space-y-3 min-h-[400px]">
            {results.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border-2 transition-all ${
                  item.correct
                    ? 'border-green-300 bg-green-50'
                    : 'border-red-300 bg-red-50'
                } ${idx === results.length - 1 ? 'animate-pulse' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-semibold text-lg mb-1">{item.action}</div>
                    <div className="font-mono text-xl mb-1">{item.result}</div>
                    {item.note && (
                      <div className={`text-sm font-medium ${
                        item.correct ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {item.note}
                      </div>
                    )}
                  </div>
                  {item.correct ? (
                    <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                  ) : (
                    <XCircle className="text-red-600 flex-shrink-0" size={24} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {!isRunning && results.length > 0 && (
            <div className={`mt-6 p-6 rounded-xl ${
              scenario === 'langchain'
                ? 'bg-green-100 border-2 border-green-300'
                : scenario === 'langchain-error'
                ? 'bg-red-100 border-2 border-red-300'
                : 'bg-indigo-100 border-2 border-indigo-300'
            }`}>
              <h3 className="font-bold text-lg mb-2">What Happened?</h3>
              {scenario === 'langchain' && (
                <p className="text-gray-800">
                  <strong>✓ Perfect execution!</strong> LangChain ran each step once in sequence. 
                  This works great when everything goes right.
                </p>
              )}
              {scenario === 'langchain-error' && (
                <p className="text-gray-800">
                  <strong>✗ Error propagated!</strong> LangChain made a mistake in step 1, 
                  but had no way to verify or retry. The wrong answer carried through to the end. 
                  <strong> It can't loop back to fix mistakes.</strong>
                </p>
              )}
              {scenario === 'langgraph' && (
                <p className="text-gray-800">
                  <strong>✓ Self-corrected!</strong> LangGraph made the same mistake, but the 
                  "verify" node caught it and <strong>looped back to retry</strong>. Only after 
                  verification passed did it continue. This is impossible with LangChain's 
                  linear flow.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">LangChain</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>One-way street:</strong> A → B → C → Done</li>
              <li>• <strong>No loops:</strong> Can't go back to retry</li>
              <li>• <strong>No verification:</strong> Assumes everything works</li>
              <li>• <strong>Best for:</strong> Simple, reliable tasks</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-600">LangGraph</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>Flexible paths:</strong> Can loop and branch</li>
              <li>• <strong>Self-correcting:</strong> Verify → Retry if needed</li>
              <li>• <strong>Conditional logic:</strong> Make decisions mid-flow</li>
              <li>• <strong>Best for:</strong> Complex agents, error handling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}