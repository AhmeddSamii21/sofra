import React, { useState, useEffect } from 'react';
import { demoTransactions, rewards, pointsRules } from '../data/points';

const PointsPage: React.FC = () => {
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [redeemedRewards, setRedeemedRewards] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Calculate points from saved orders
    const savedOrders = localStorage.getItem('طلباتي');
    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders);
        if (Array.isArray(orders)) {
          const totalSpent = orders.reduce((sum: number, order: any) => sum + order.total, 0);
          const calculatedPoints = Math.floor(totalSpent / pointsRules.conversionRate);
          setTotalPoints(calculatedPoints);
        }
      } catch (error) {
        console.error('Error parsing saved orders:', error);
        setTotalPoints(120);
      }
    } else {
      // Use demo balance if no orders found
      setTotalPoints(120);
    }

    // Load redeemed rewards from localStorage
    const savedRedeemed = localStorage.getItem('نقاطي');
    if (savedRedeemed) {
      try {
        const redeemed = JSON.parse(savedRedeemed);
        if (Array.isArray(redeemed)) {
          setRedeemedRewards(new Set(redeemed));
        }
      } catch (error) {
        console.error('Error parsing redeemed rewards:', error);
      }
    }
  }, []);

  const handleRedeemReward = (rewardId: string) => {
    if (totalPoints >= rewards.find(r => r.id === rewardId)?.pointsRequired!) {
      const newRedeemed = new Set(redeemedRewards);
      newRedeemed.add(rewardId);
      setRedeemedRewards(newRedeemed);
      localStorage.setItem('نقاطي', JSON.stringify(Array.from(newRedeemed)));
    }
  };

  const isRewardRedeemed = (rewardId: string) => {
    return redeemedRewards.has(rewardId);
  };

  const canRedeemReward = (rewardId: string) => {
    const reward = rewards.find(r => r.id === rewardId);
    return reward && totalPoints >= reward.pointsRequired;
  };

  const calculatePointsValue = (points: number) => {
    return Math.floor(points / pointsRules.pointsToValue) * pointsRules.pointsToValue;
  };

  return (
    <div className="points-container">
      <div className="points-balance-card">
        <h2 className="balance-title">رصيدك النقاطي</h2>
        <div className="balance-amount">
          <span className="points-number">{totalPoints}</span>
          <span className="points-label">نقطة</span>
        </div>
        <div className="balance-value">
          <span className="value-number">{calculatePointsValue(totalPoints)}</span>
          <span className="value-label">جنيه خصم</span>
        </div>
        <div className="balance-note">
          {localStorage.getItem('طلباتي') ? 'بناءً على طلباتك السابقة' : 'رصيد تجريبي'}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">آخر المعاملات</h3>
        <div className="transactions-list">
          {demoTransactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <span className="order-number">{transaction.orderNumber}</span>
                <span className="transaction-date">{transaction.date}</span>
              </div>
              <div className={`transaction-points ${transaction.type}`}>
                {transaction.type === 'earned' ? '+' : ''}{transaction.points} نقطة
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">الجوائز المتاحة للاستبدال</h3>
        <div className="rewards-grid">
          {rewards.map((reward) => (
            <div key={reward.id} className="reward-card">
              <div className="reward-header">
                <h4 className="reward-name">{reward.name}</h4>
                <span className="reward-points">{reward.pointsRequired} نقطة</span>
              </div>
              <p className="reward-description">{reward.description}</p>
              <button
                className={`reward-button ${isRewardRedeemed(reward.id) ? 'redeemed' : ''}`}
                onClick={() => handleRedeemReward(reward.id)}
                disabled={!canRedeemReward(reward.id) || isRewardRedeemed(reward.id)}
              >
                {isRewardRedeemed(reward.id) ? 'تم الاستبدال' : 'استبدال'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">ازاي تكسب نقاط؟</h3>
        <div className="steps-list">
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
              <h4 className="step-title">اكسب نقطة لكل 10 جنيه</h4>
              <p className="step-description">لكل 10 جنيه تنفقها تكسب نقطة واحدة</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4 className="step-title">استبدلها بخصم</h4>
              <p className="step-description">استبدل نقاطك بخصومات مجانية على طلباتك القادمة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="example-section">
        <div className="example-card">
          <h4 className="example-title">مثال:</h4>
          <p className="example-text">
            طلب بقيمة <span className="example-amount">245 جنيه</span> earns <span className="example-points">24 نقطة</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PointsPage;