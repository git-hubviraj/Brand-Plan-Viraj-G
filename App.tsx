import React, { useState } from 'react';
import { BrandForm } from './components/BrandForm';
import { PlanDisplay } from './components/PlanDisplay';
import { Icons } from './components/Icons';
import { BrandData, GenerationStatus } from './types';
import { generateBrandPlan } from './services/geminiService';

const InitialBrandData: BrandData = {
  productName: '',
  moleculeType: '',
  indication: '',
  targetAudience: '',
  competitors: '',
  marketStatus: '',
  uniqueSellingPoints: '',
  keyChallenges: ''
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<BrandData>(InitialBrandData);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [generatedPlan, setGeneratedPlan] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleGenerate = async () => {
    setStatus(GenerationStatus.LOADING);
    setErrorMessage('');
    setGeneratedPlan('');
    
    try {
      const result = await generateBrandPlan(formData);
      setGeneratedPlan(result);
      setStatus(GenerationStatus.SUCCESS);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || 'Failed to generate plan. Please try again.');
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-teal-600 to-emerald-500 p-2 rounded-lg text-white">
              <Icons.Briefcase className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-700 to-emerald-600">
              PharmaStrategist AI
            </h1>
          </div>
          <div className="text-xs font-medium text-slate-400 border px-2 py-1 rounded border-slate-200">
            Powered by Gemini 3.0 Pro
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <BrandForm 
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleGenerate}
              isGenerating={status === GenerationStatus.LOADING}
            />

            {status === GenerationStatus.ERROR && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-fadeIn">
                <Icons.ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{errorMessage}</p>
              </div>
            )}
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-8 xl:col-span-9 min-h-[600px] relative">
            {status === GenerationStatus.LOADING ? (
              <div className="absolute inset-0 bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center p-8 text-center shadow-sm">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-slate-100 border-t-teal-500 rounded-full animate-spin mb-4"></div>
                  <Icons.BrainCircuit className="w-6 h-6 text-teal-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[calc(50%+8px)]" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Analyzing Market Data...</h3>
                <p className="text-slate-500 max-w-md">
                  Our AI is synthesizing your inputs with pharmaceutical frameworks to build a robust strategic plan for {formData.productName || 'your product'}.
                </p>
                <div className="mt-8 flex gap-2 text-xs text-slate-400">
                  <span className="animate-pulse">SWOT Analysis</span> • 
                  <span className="animate-pulse delay-75">Strategic Imperatives</span> • 
                  <span className="animate-pulse delay-150">Tactical Roadmap</span>
                </div>
              </div>
            ) : status === GenerationStatus.SUCCESS && generatedPlan ? (
              <PlanDisplay content={generatedPlan} productName={formData.productName} />
            ) : (
              <div className="h-full bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                <Icons.FileText className="w-16 h-16 mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-slate-500">No Plan Generated Yet</h3>
                <p className="max-w-sm mt-2">Fill out the brand parameters on the left and click "Generate Brand Plan" to see your strategy here.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} PharmaStrategist AI. For internal planning purposes only.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;