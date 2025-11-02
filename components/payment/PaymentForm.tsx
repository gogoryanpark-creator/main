'use client';

import { useState } from 'react';
import { CreditCard, Banknote, Smartphone } from 'lucide-react';

interface PaymentFormProps {
  campaignId: string;
  amount: number;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
}

export default function PaymentForm({ campaignId, amount, onPaymentSuccess, onPaymentError }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'bank_transfer' | 'mobile'>('credit_card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    bankAccount: '',
    phoneNumber: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignId,
          amount,
          paymentMethod,
          ...formData
        })
      });

      const result = await response.json();

      if (response.ok) {
        onPaymentSuccess(result.paymentId);
      } else {
        onPaymentError(result.error || '결제 처리 중 오류가 발생했습니다.');
      }
    } catch (error) {
      onPaymentError('네트워크 오류가 발생했습니다.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  const platformFee = Math.round(amount * 0.05); // 5% 플랫폼 수수료
  const totalAmount = amount + platformFee;

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">결제 정보</h2>
      
      {/* 결제 금액 정보 */}
      <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">캠페인 금액</span>
          <span className="font-medium">{formatCurrency(amount)}</span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">플랫폼 수수료 (5%)</span>
          <span className="font-medium">{formatCurrency(platformFee)}</span>
        </div>
        <div className="border-t pt-2">
          <div className="flex justify-between items-center">
            <span className="text-base sm:text-lg font-bold text-gray-900">총 결제 금액</span>
            <span className="text-base sm:text-lg font-bold text-blue-600">{formatCurrency(totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* 결제 방법 선택 */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">결제 방법</h3>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setPaymentMethod('credit_card')}
            className={`p-3 sm:p-4 border-2 rounded-lg text-center transition-colors ${
              paymentMethod === 'credit_card'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <CreditCard className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2" />
            <span className="text-xs sm:text-sm font-medium">신용카드</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('bank_transfer')}
            className={`p-3 sm:p-4 border-2 rounded-lg text-center transition-colors ${
              paymentMethod === 'bank_transfer'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Banknote className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2" />
            <span className="text-xs sm:text-sm font-medium">계좌이체</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('mobile')}
            className={`p-3 sm:p-4 border-2 rounded-lg text-center transition-colors ${
              paymentMethod === 'mobile'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2" />
            <span className="text-xs sm:text-sm font-medium">모바일결제</span>
          </button>
        </div>
      </div>

      {/* 결제 폼 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {paymentMethod === 'credit_card' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카드 번호
              </label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                placeholder="1234 5678 9012 3456"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  만료일
                </label>
                <input
                  type="text"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  placeholder="MM/YY"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={formData.cvv}
                  onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                  placeholder="123"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카드 소유자명
              </label>
              <input
                type="text"
                value={formData.cardholderName}
                onChange={(e) => setFormData({ ...formData, cardholderName: e.target.value })}
                placeholder="홍길동"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </>
        )}

        {paymentMethod === 'bank_transfer' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              계좌번호
            </label>
            <input
              type="text"
              value={formData.bankAccount}
              onChange={(e) => setFormData({ ...formData, bankAccount: e.target.value })}
              placeholder="123-456-789012"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        )}

        {paymentMethod === 'mobile' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              휴대폰 번호
            </label>
            <input
              type="text"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              placeholder="010-1234-5678"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        )}

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium text-sm sm:text-base hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? '결제 처리 중...' : `${formatCurrency(totalAmount)} 결제하기`}
        </button>
      </form>

      {/* 보안 정보 */}
      <div className="mt-4 sm:mt-6 text-center">
        <p className="text-[10px] sm:text-xs text-gray-500">
          🔒 SSL 암호화로 안전하게 처리됩니다
        </p>
      </div>
    </div>
  );
}
