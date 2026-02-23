import React, { useState } from 'react';
import { DollarSign, CreditCard, Zap, CheckCircle, XCircle } from 'lucide-react';

export const RechargeAgent: React.FC = () => {
  const [experience, setExperience] = useState<'yes' | 'no' | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'usdt' | 'epay' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!experience || !paymentMethod) {
      alert('Please select both Experience and Payment Method');
      return;
    }

    // In a real app, this would submit to an API
    alert(`Form submitted!\nExperience: ${experience}\nPayment Method: ${paymentMethod}`);
  };

  return (
    <div className="space-y-6">
      {/* Gradient Banner Card */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/90 to-primary/60 text-white shadow-lg">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative p-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Recharge Agent</h1>
              <p className="text-white/90">Apply to become a recharge agent</p>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h3 className="font-semibold mb-2">Agent Benefits:</h3>
            <ul className="space-y-1 text-sm text-white/90">
              <li>• Earn competitive commissions on every transaction</li>
              <li>• Access to premium support and resources</li>
              <li>• Flexible working hours and remote opportunities</li>
              <li>• Growth potential and career advancement</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Experience Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Experience</h3>
            <p className="text-gray-600 mb-4">Do you have experience in the recharge industry?</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label 
                className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  experience === 'yes' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="experience"
                  value="yes"
                  checked={experience === 'yes'}
                  onChange={() => setExperience('yes')}
                  className="sr-only"
                />
                <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">
                  {experience === 'yes' && <CheckCircle className="w-4 h-4" />}
                </div>
                <div>
                  <span className="font-medium">Yes</span>
                  <p className="text-sm text-gray-600">I have relevant experience</p>
                </div>
              </label>

              <label 
                className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  experience === 'no' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="experience"
                  value="no"
                  checked={experience === 'no'}
                  onChange={() => setExperience('no')}
                  className="sr-only"
                />
                <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">
                  {experience === 'no' && <XCircle className="w-4 h-4" />}
                </div>
                <div>
                  <span className="font-medium">No</span>
                  <p className="text-sm text-gray-600">I'm new to this industry</p>
                </div>
              </label>
            </div>
          </div>

          {/* Payment Method Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
            <p className="text-gray-600 mb-4">Select your preferred payment method for commissions</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label 
                className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'usdt' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="usdt"
                  checked={paymentMethod === 'usdt'}
                  onChange={() => setPaymentMethod('usdt')}
                  className="sr-only"
                />
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <span className="font-medium text-lg">USDT</span>
                  <p className="text-sm text-gray-600">Tether (USDT) cryptocurrency</p>
                </div>
                <div className="ml-auto">
                  {paymentMethod === 'usdt' && <CheckCircle className="w-6 h-6 text-primary" />}
                </div>
              </label>

              <label 
                className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'epay' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="epay"
                  checked={paymentMethod === 'epay'}
                  onChange={() => setPaymentMethod('epay')}
                  className="sr-only"
                />
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <span className="font-medium text-lg">EPAY</span>
                  <p className="text-sm text-gray-600">Electronic payment system</p>
                </div>
                <div className="ml-auto">
                  {paymentMethod === 'epay' && <CheckCircle className="w-6 h-6 text-primary" />}
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={!experience || !paymentMethod}
              className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};