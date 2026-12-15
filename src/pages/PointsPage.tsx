import React, { useState } from 'react';
import { demoTransactions, rewards, pointsRules, type PointsTransaction, getRedeemableDiscount } from '../data/points';
import './PointsPage.css';

const TRANSACTIONS_KEY = 'معاملات_النقاط';
const REDEEMED_KEY = 'نقاطي';

const loadTransactions = (): PointsTransaction[] => {
  try {
    const saved = localStorage.getItem(TRANSACTIONS_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : null;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter(
        (item): item is PointsTransaction =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.orderNumber === 'string' &&
          typeof item.date === 'string' &&
          typeof item.points === 'number',
      );
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return demoTransactions;
};

const loadRedeemed = (): Set<string> => {
  try {
    const saved = localStorage.getItem(REDEEMED_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : null;
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return new Set();
};

const formatTransactionDate = (value: string): string => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

const PointsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<PointsTransaction[]>(loadTransactions);
  const [redeemedRewards, setRedeemedRewards] = useState<Set<string>>(loadRedeemed);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const totalPoints = Math.max(
    0,
    transactions.reduce((sum, transaction) => sum + transaction.points, 0),
  );

  const isRewardRedeemed = (rewardId: string) => redeemedRewards.has(rewardId);

  const canRedeemReward = (rewardId: string) => {
    const reward = rewards.find((item) => item.id === rewardId);
    return Boolean(reward && totalPoints >= reward.pointsRequired && !isRewardRedeemed(rewardId));
  };

  const handleRedeemReward = (rewardId: string) => {
    const reward = rewards.find((item) => item.id === rewardId);
    if (!reward) return;

    if (isRewardRedeemed(rewardId)) {
      setMessageType('error');
      setMessage('تم استبدال هذه الجائزة بالفعل.');
      return;
    }

    if (totalPoints < reward.pointsRequired) {
      setMessageType('error');
      setMessage(`تحتاج ${reward.pointsRequired - totalPoints} نقطة إضافية لاستبدال هذه الجائزة.`);
      return;
    }

    const newTransaction: PointsTransaction = {
      id: `reward-${Date.now()}`,
      orderNumber: `استبدال - ${reward.name}`,
      date: new Date().toISOString(),
      points: -reward.pointsRequired,
      type: 'أنفقت',
    };
    const updatedTransactions = [newTransaction, ...transactions];
    const newRedeemed = new Set(redeemedRewards);
    newRedeemed.add(rewardId);

    try {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updatedTransactions));
      localStorage.setItem(REDEEMED_KEY, JSON.stringify(Array.from(newRedeemed)));
    } catch {
      setMessageType('error');
      setMessage('تعذر حفظ الاستبدال، حاول مرة أخرى.');
      return;
    }

    setTransactions(updatedTransactions);
    setRedeemedRewards(newRedeemed);
    setMessageType('success');
    setMessage(`تم استبدال ${reward.name} بنجاح.`);
  };

  const redeemableDiscount = getRedeemableDiscount(totalPoints);

  return (
    <div className="points-container">
      {message && (
        <div className={`success-message ${messageType === 'error' ? 'error-mode' : ''}`} role="status">
          {message}
        </div>
      )}

      <div className="points-balance-card">
        <h2 className="balance-title">رصيدك من النقاط</h2>
        <div className="balance-amount">
          <span className="points-number">{totalPoints}</span>
          <span className="points-label">نقطة</span>
        </div>
        <div className="balance-value">
          <span className="value-number">{redeemableDiscount}</span>
          <span className="value-label">جنيه خصم متاح</span>
        </div>
        <div className="balance-note">الخصم المعروض هو ما يمكن شراؤه فعلياً برصيدك الحالي (مثال: 25 نقطة = خصم 10 جنيه)</div>
      </div>

      <div className="points-section">
        <h3 className="section-title">آخر المعاملات</h3>
        <div className="transactions-list sf-stagger">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <span className="order-number">{transaction.orderNumber}</span>
                <span className="transaction-date">{formatTransactionDate(transaction.date)}</span>
              </div>
              <div className={`transaction-points ${transaction.type}`}>
                <span dir="ltr">{transaction.points > 0 ? '+' : ''}{transaction.points} نقطة</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">الجوائز المتاحة للاستبدال</h3>
        <div className="rewards-grid sf-stagger">
          {rewards.map((reward) => (
            <div key={reward.id} className="reward-card">
              <div className="reward-header">
                <h4 className="reward-name">{reward.name}</h4>
                <span className="reward-points">{reward.pointsRequired} نقطة</span>
              </div>
              <p className="reward-description">{reward.description}</p>
              <button
                type="button"
                className={`reward-button ${isRewardRedeemed(reward.id) ? 'redeemed' : ''} ${!canRedeemReward(reward.id) && !isRewardRedeemed(reward.id) ? 'unavailable' : ''}`}
                onClick={() => handleRedeemReward(reward.id)}
                disabled={isRewardRedeemed(reward.id)}
              >
                {isRewardRedeemed(reward.id)
                  ? 'تم الاستبدال'
                  : canRedeemReward(reward.id)
                    ? 'استبدال'
                    : `تحتاج ${reward.pointsRequired} نقطة`}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">كيف تكسب نقاط؟</h3>
        <div className="steps-list sf-stagger">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4 className="step-title">اطلب</h4>
              <p className="step-description">اطلب الطعام المفضل لديك من سفرة</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4 className="step-title">اكسب نقطة لكل {pointsRules.conversionRate} جنيه</h4>
              <p className="step-description">لكل {pointsRules.conversionRate} جنيه تنفقها تكسب نقطة واحدة</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4 className="step-title">استبدلها بخصم</h4>
              <p className="step-description">استبدل نقاطك بخصومات حقيقية على طلباتك القادمة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="example-section">
        <div className="example-card">
          <h4 className="example-title">مثال:</h4>
          <p className="example-text">
            طلب بقيمة <span className="example-amount">245 جنيه</span> يكسب{' '}
            <span className="example-points">24 نقطة</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PointsPage;
