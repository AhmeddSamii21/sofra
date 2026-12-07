import React, { useState, useEffect } from 'react';
import { demoTransactions, rewards, pointsRules } from '../data/points';
import './PointsPage.css';

const PointsPage: React.FC = () => {
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [redeemedRewards, setRedeemedRewards] = useState<Set<string>>(new Set());
  const [transactions] = useState(demoTransactions);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  useEffect(() => {
    // Calculate points from saved orders with enhanced validation
    const savedOrders = localStorage.getItem('طلباتي');
    let calculatedPoints = 0;
    
    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders);
        if (Array.isArray(orders) && orders.length > 0) {
          const totalSpent = orders.reduce((sum: number, order: any) => {
            const orderTotal = typeof order.total === 'number' ? order.total : 0;
            return sum + (orderTotal >= 0 ? orderTotal : 0);
          }, 0);
          calculatedPoints = Math.floor(totalSpent / pointsRules.conversionRate);
        }
      } catch (error) {
        console.error('Error parsing saved orders:', error);
        calculatedPoints = 120;
      }
    }
    
    // Ensure points is always a valid number and not negative
    calculatedPoints = Math.max(0, isNaN(calculatedPoints) ? 120 : calculatedPoints);
    
    // Check if there's a saved balance in localStorage
    const savedBalance = localStorage.getItem('رصيد_النقاط');
    if (savedBalance) {
      try {
        const balance = parseInt(savedBalance, 10);
        if (!isNaN(balance) && balance >= 0) {
          setTotalPoints(balance);
          return; // Use saved balance if it exists
        }
      } catch (error) {
        console.error('Error parsing saved balance:', error);
      }
    }
    
    // Also calculate from transactions if they exist
    const savedTransactions = localStorage.getItem('معاملات_النقاط');
    if (savedTransactions) {
      try {
        const loadedTransactions = JSON.parse(savedTransactions);
        if (Array.isArray(loadedTransactions)) {
          const earnedPoints = loadedTransactions
            .filter(t => t.type === 'earned')
            .reduce((sum, t) => sum + t.points, 0);
          const spentPoints = Math.abs(loadedTransactions
            .filter(t => t.type === 'spent')
            .reduce((sum, t) => sum + t.points, 0));
          calculatedPoints = Math.max(0, earnedPoints - spentPoints);
        }
      } catch (error) {
        console.error('Error calculating points from transactions:', error);
      }
    }
    
    setTotalPoints(calculatedPoints);

    // Load redeemed rewards from localStorage with enhanced validation
    const savedRedeemed = localStorage.getItem('نقاطي');
    if (savedRedeemed) {
      try {
        const redeemed = JSON.parse(savedRedeemed);
        if (Array.isArray(redeemed)) {
          setRedeemedRewards(new Set(redeemed));
        }
      } catch (error) {
        console.error('Error parsing redeemed rewards:', error);
        // Reset to empty set if there's an error
        setRedeemedRewards(new Set());
      }
    }
  }, []);

  const handleRedeemReward = (rewardId: string) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) return;
    
    if (totalPoints >= reward.pointsRequired && !isRewardRedeemed(rewardId)) {
      // Deduct points from total balance
      const newPoints = totalPoints - reward.pointsRequired;
      
      // Add to redeemed rewards
      const newRedeemed = new Set(redeemedRewards);
      newRedeemed.add(rewardId);
      
      // Save to localStorage
      try {
        localStorage.setItem('نقاطي', JSON.stringify(Array.from(newRedeemed)));
        localStorage.setItem('رصيد_النقاط', newPoints.toString());
      } catch (error) {
        console.error('Error saving data to localStorage:', error);
        return;
      }
      
      // Update state
      setTotalPoints(newPoints);
      setRedeemedRewards(newRedeemed);
      
      // Save balance to localStorage
      try {
        localStorage.setItem('رصيد_النقاط', newPoints.toString());
      } catch (error) {
        console.error('Error saving balance to localStorage:', error);
      }
      
      // Show success message
      setSuccessMessage(`تم استبدال ${reward.name} بنجاح!`);
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
      
      // Add transaction for the redemption
      const newTransaction = {
        id: `transaction-${Date.now()}`,
        orderNumber: `REWARD-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        points: -reward.pointsRequired,
        type: 'spent' as const
      };
      
      // Update transactions
      const updatedTransactions = [newTransaction, ...transactions];
      localStorage.setItem('معاملات_النقاط', JSON.stringify(updatedTransactions));
    }
  };

  const isRewardRedeemed = (rewardId: string) => {
    return redeemedRewards.has(rewardId);
  };

  const canRedeemReward = (rewardId: string) => {
    const reward = rewards.find(r => r.id === rewardId);
    return reward && totalPoints >= reward.pointsRequired && !isRewardRedeemed(rewardId);
  };

  const calculatePointsValue = (points: number) => {
    const validPoints = Math.max(0, isNaN(points) ? 0 : points);
    return Math.floor(validPoints / pointsRules.pointsToValue) * pointsRules.pointsToValue;
  };

  return (
    <div className="points-container">
      {/* Success Message */}
      {showSuccess && (
        <div className={`success-message ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark-mode' : ''}`}>
          {successMessage}
        </div>
      )}
      
      <div className={`points-balance-card ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark-mode' : ''}`}>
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
          {localStorage.getItem('رصيد_النقاط') ? 'رصيدك الفعلي' : 
           localStorage.getItem('طلباتي') ? 'بناءً على طلباتك السابقة' : 'رصيد تجريبي'}
        </div>
      </div>

      <div className="points-section">
        <h3 className="section-title">آخر المعاملات</h3>
        <div className="transactions-list">
          {transactions.map((transaction) => (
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