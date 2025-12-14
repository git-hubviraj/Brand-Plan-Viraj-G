import React, { useState } from 'react';
import { BrandData } from '../types';
import { InputSection } from './InputSection';
import { Icons } from './Icons';

interface BrandFormProps {
  formData: BrandData;
  setFormData: React.Dispatch<React.SetStateAction<BrandData>>;
  onSubmit: () => void;
  isGenerating: boolean;
}

export const BrandForm: React.FC<BrandFormProps> = ({ formData, setFormData, onSubmit, isGenerating }) => {
  const [openSection, setOpenSection] = useState<string>('product');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isProductComplete = !!formData.productName && !!formData.indication;
  const isMarketComplete = !!formData.targetAudience && !!formData.competitors;
  const isStrategyComplete = !!formData.uniqueSellingPoints && !!formData.keyChallenges;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Brand Parameters</h2>
        <p className="text-sm text-slate-500 mb-6">Input your product details to generate a strategic plan.</p>
      </div>

      <InputSection 
        title="Product Profile" 
        icon={<Icons.Beaker className="w-5 h-5" />}
        isOpen={openSection === 'product'}
        onToggle={() => setOpenSection(openSection === 'product' ? '' : 'product')}
        isComplete={isProductComplete}
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Brand Name</label>
            <input 
              type="text" 
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="e.g. CardiaFlow"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Molecule / Class</label>
              <input 
                type="text" 
                name="moleculeType"
                value={formData.moleculeType}
                onChange={handleChange}
                placeholder="e.g. SGLT2 Inhibitor"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Indication</label>
              <input 
                type="text" 
                name="indication"
                value={formData.indication}
                onChange={handleChange}
                placeholder="e.g. Type 2 Diabetes"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </InputSection>

      <InputSection 
        title="Market Landscape" 
        icon={<Icons.Target className="w-5 h-5" />}
        isOpen={openSection === 'market'}
        onToggle={() => setOpenSection(openSection === 'market' ? '' : 'market')}
        isComplete={isMarketComplete}
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Target Audience</label>
            <textarea 
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleChange}
              rows={2}
              placeholder="e.g. Endocrinologists, PCPs, Cardiologists"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Key Competitors</label>
            <textarea 
              name="competitors"
              value={formData.competitors}
              onChange={handleChange}
              rows={2}
              placeholder="e.g. Jardiance, Farxiga"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Current Market Status</label>
            <select 
              name="marketStatus"
              value={formData.marketStatus}
              onChange={(e) => setFormData({...formData, marketStatus: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="">Select status...</option>
              <option value="Pre-launch">Pre-launch (Launch Planning)</option>
              <option value="Launch Phase">Launch Phase (0-12 months)</option>
              <option value="Growth Phase">Growth Phase</option>
              <option value="Mature/Maintenance">Mature / LOE approaching</option>
            </select>
          </div>
        </div>
      </InputSection>

      <InputSection 
        title="Strategic Context" 
        icon={<Icons.BrainCircuit className="w-5 h-5" />}
        isOpen={openSection === 'strategy'}
        onToggle={() => setOpenSection(openSection === 'strategy' ? '' : 'strategy')}
        isComplete={isStrategyComplete}
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Unique Selling Proposition (USP)</label>
            <textarea 
              name="uniqueSellingPoints"
              value={formData.uniqueSellingPoints}
              onChange={handleChange}
              rows={3}
              placeholder="e.g. Only once-daily oral option with demonstrated CV benefit..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Key Challenges</label>
            <textarea 
              name="keyChallenges"
              value={formData.keyChallenges}
              onChange={handleChange}
              rows={3}
              placeholder="e.g. Generic pressure, high copay barriers..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </InputSection>

      <button
        onClick={onSubmit}
        disabled={!isProductComplete || isGenerating}
        className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99]
          ${!isProductComplete || isGenerating 
            ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
            : 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:shadow-teal-500/30'}`}
      >
        {isGenerating ? (
          <>
            <Icons.RefreshCw className="w-5 h-5 animate-spin" />
            Developing Strategy...
          </>
        ) : (
          <>
            <Icons.Stethoscope className="w-5 h-5" />
            Generate Brand Plan
          </>
        )}
      </button>
    </div>
  );
};
