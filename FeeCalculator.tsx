import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, IndianRupee, HelpCircle, ArrowRight, Target, Flame } from 'lucide-react';
import { PRICING_PLANS } from '../data';
import { PricingPlan } from '../types';

interface FeeCalculatorProps {
  onSelectPlanDemo: (planName: string) => void;
}

export default function FeeCalculator({ onSelectPlanDemo }: FeeCalculatorProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('standard');
  const [targetBoard, setTargetBoard] = useState<'CBSE' | 'ICSE' | 'State Board'>('CBSE');
  const [isAnnualPayment, setIsAnnualPayment] = useState<boolean>(false);

  const getPlanDetails = () => {
    return PRICING_PLANS.find(p => p.id === selectedPlan) || PRICING_PLANS[1];
  };

  const currentPlan = getPlanDetails();
  
  // Custom formula pricing modifiers
  const calculateEffectivePrice = (plan: PricingPlan) => {
    let base = plan.price;
    // Premium board support adds a small markup on Basic, or we can keep it strictly literal as specified in the pricing
    // BUT we can provide a "Yearly Savings Off" discount (e.g. 20% discount on Annual booking!) - a very standard coaching practice:
    if (isAnnualPayment) {
      base = Math.round(base * 0.82); // 18% savings for annual commitment
    }
    return base;
  };

  const costPerClass = Math.round(calculateEffectivePrice(currentPlan) / currentPlan.classesCount);

  return (
    <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col lg:flex-row gap-8 items-stretch" id="fee-calc-block">
      
      {/* Plan picker panel */}
      <div className="flex-1 space-y-6" id="fee-calc-config">
        <div>
          <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest">Interactive Calculator</span>
          <h3 className="text-2xl font-black text-gray-900 mt-1">Customize Your Plan</h3>
          <p className="text-xs text-gray-500 mt-1">Select the frequency of tuition classes that fits your child's weekly schedule.</p>
        </div>

        {/* Annual Contract discount toggle */}
        <div className="flex bg-white border border-gray-100 p-1.5 rounded-xl justify-between items-center" id="billing-cycle-toggle">
          <span className="text-xs font-semibold text-gray-700 pl-3">Billing Cycle</span>
          <div className="flex gap-1" id="cycle-buttons">
            <button
              id="cycle-monthly"
              type="button"
              onClick={() => setIsAnnualPayment(false)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                !isAnnualPayment 
                  ? 'bg-gray-900 text-white' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              id="cycle-annual"
              type="button"
              onClick={() => setIsAnnualPayment(true)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                isAnnualPayment 
                  ? 'bg-emerald-600 text-white' 
                  : 'text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              <span>Stay/Annual</span>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase">Save 18%</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="plans-grid">
          {PRICING_PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            const actualPrice = calculateEffectivePrice(plan);

            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative p-5 rounded-2xl border text-left flex flex-col justify-between transition-all group ${
                  isSelected 
                    ? 'bg-white border-2 border-emerald-500 shadow-md ring-4 ring-emerald-500/5' 
                    : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-xs'
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 right-4 bg-emerald-600 text-white text-[9px] uppercase font-black px-2 py-1 rounded-full flex items-center gap-0.5">
                    <Flame size={10} />
                    Popular
                  </span>
                )}
                
                <div className="space-y-1.5" id={`plan-meta-${plan.id}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {plan.name}
                  </span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xl font-extrabold text-gray-900">₹{actualPrice}</span>
                    <span className="text-[10px] text-gray-400">/{plan.frequency}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">({plan.classesCount} Classes / Month)</p>
                </div>

                <div className="pt-3 flex justify-between items-center w-full border-t border-gray-50 mt-4" id={`plan-select-status-${plan.id}`}>
                  <span className="text-[10px] font-semibold text-gray-500">
                    ₹{Math.round(actualPrice / plan.classesCount)} / Class
                  </span>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    isSelected ? 'bg-emerald-600 text-white' : 'border border-gray-300'
                  }`}>
                    {isSelected && <Check size={11} strokeWidth={3} />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Pricing Breakdown details summary */}
      <div className="w-full lg:w-80 bg-white border border-gray-150 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden" id="fee-calc-summary">
        {/* Dynamic visual tag badge */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none" />

        <div className="space-y-5" id="summary-content">
          <div className="pb-3 border-b border-gray-100" id="summary-header">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Selected Tier Summary</span>
            <span className="text-xl font-bold text-gray-900">{currentPlan.name}</span>
          </div>

          {/* Breakdown stat badges */}
          <div className="grid grid-cols-2 gap-3" id="summary-stats-grid">
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100" id="stat-total-classes">
              <span className="text-[10px] text-gray-400 font-semibold block">Total Classes</span>
              <span className="text-lg font-black text-gray-800">{currentPlan.classesCount} Sessions</span>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100" id="stat-cost-class">
              <span className="text-[10px] text-gray-400 font-semibold block">Cost Per Class</span>
              <span className="text-lg font-black text-gray-800">₹{costPerClass}</span>
            </div>
          </div>

          {/* High-level feature lists */}
          <div className="space-y-2 mt-2" id="summary-features">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Features Included:</span>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1" id="summary-features-list">
              {currentPlan.features.map((feature, idx) => (
                <div key={idx} className="flex gap-2 items-start" id={`sum-feature-${idx}`}>
                  <Check className="text-emerald-500 shrink-0 mt-0.5" size={13} strokeWidth={3} />
                  <span className="text-[11px] font-medium text-gray-600 leading-tight">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-gray-100" id="summary-footer">
          <button
            onClick={() => onSelectPlanDemo(currentPlan.name)}
            className="w-full py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5 group"
          >
            <span>Lock Plan & Book Demo</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

    </div>
  );
}
