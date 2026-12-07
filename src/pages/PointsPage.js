import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { demoTransactions, rewards, pointsRules } from '../data/points';
import './PointsPage.css';
const PointsPage = () => {
    const [totalPoints, setTotalPoints] = useState(0);
    const [redeemedRewards, setRedeemedRewards] = useState(new Set());
    const [transactions] = useState(demoTransactions);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    useEffect(() => {
        // Calculate points from saved orders with enhanced validation
        const savedOrders = localStorage.getItem('طلباتي');
        let calculatedPoints = 0;
        if (savedOrders) {
            try {
                const orders = JSON.parse(savedOrders);
                if (Array.isArray(orders) && orders.length > 0) {
                    const totalSpent = orders.reduce((sum, order) => {
                        const orderTotal = typeof order.total === 'number' ? order.total : 0;
                        return sum + (orderTotal >= 0 ? orderTotal : 0);
                    }, 0);
                    calculatedPoints = Math.floor(totalSpent / pointsRules.conversionRate);
                }
            }
            catch (error) {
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
            }
            catch (error) {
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
            }
            catch (error) {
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
            }
            catch (error) {
                console.error('Error parsing redeemed rewards:', error);
                // Reset to empty set if there's an error
                setRedeemedRewards(new Set());
            }
        }
    }, []);
    const handleRedeemReward = (rewardId) => {
        const reward = rewards.find(r => r.id === rewardId);
        if (!reward)
            return;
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
            }
            catch (error) {
                console.error('Error saving data to localStorage:', error);
                return;
            }
            // Update state
            setTotalPoints(newPoints);
            setRedeemedRewards(newRedeemed);
            // Save balance to localStorage
            try {
                localStorage.setItem('رصيد_النقاط', newPoints.toString());
            }
            catch (error) {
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
                type: 'spent'
            };
            // Update transactions
            const updatedTransactions = [newTransaction, ...transactions];
            localStorage.setItem('معاملات_النقاط', JSON.stringify(updatedTransactions));
        }
    };
    const isRewardRedeemed = (rewardId) => {
        return redeemedRewards.has(rewardId);
    };
    const canRedeemReward = (rewardId) => {
        const reward = rewards.find(r => r.id === rewardId);
        return reward && totalPoints >= reward.pointsRequired && !isRewardRedeemed(rewardId);
    };
    const calculatePointsValue = (points) => {
        const validPoints = Math.max(0, isNaN(points) ? 0 : points);
        return Math.floor(validPoints / pointsRules.pointsToValue) * pointsRules.pointsToValue;
    };
    return (_jsxs("div", { className: "points-container", children: [showSuccess && (_jsx("div", { className: `success-message ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark-mode' : ''}`, children: successMessage })), _jsxs("div", { className: `points-balance-card ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark-mode' : ''}`, children: [_jsx("h2", { className: "balance-title", children: "\u0631\u0635\u064A\u062F\u0643 \u0627\u0644\u0646\u0642\u0627\u0637\u064A" }), _jsxs("div", { className: "balance-amount", children: [_jsx("span", { className: "points-number", children: totalPoints }), _jsx("span", { className: "points-label", children: "\u0646\u0642\u0637\u0629" })] }), _jsxs("div", { className: "balance-value", children: [_jsx("span", { className: "value-number", children: calculatePointsValue(totalPoints) }), _jsx("span", { className: "value-label", children: "\u062C\u0646\u064A\u0647 \u062E\u0635\u0645" })] }), _jsx("div", { className: "balance-note", children: localStorage.getItem('رصيد_النقاط') ? 'رصيدك الفعلي' :
                            localStorage.getItem('طلباتي') ? 'بناءً على طلباتك السابقة' : 'رصيد تجريبي' })] }), _jsxs("div", { className: "points-section", children: [_jsx("h3", { className: "section-title", children: "\u0622\u062E\u0631 \u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062A" }), _jsx("div", { className: "transactions-list", children: transactions.map((transaction) => (_jsxs("div", { className: "transaction-item", children: [_jsxs("div", { className: "transaction-info", children: [_jsx("span", { className: "order-number", children: transaction.orderNumber }), _jsx("span", { className: "transaction-date", children: transaction.date })] }), _jsxs("div", { className: `transaction-points ${transaction.type}`, children: [transaction.type === 'earned' ? '+' : '', transaction.points, " \u0646\u0642\u0637\u0629"] })] }, transaction.id))) })] }), _jsxs("div", { className: "points-section", children: [_jsx("h3", { className: "section-title", children: "\u0627\u0644\u062C\u0648\u0627\u0626\u0632 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644" }), _jsx("div", { className: "rewards-grid", children: rewards.map((reward) => (_jsxs("div", { className: "reward-card", children: [_jsxs("div", { className: "reward-header", children: [_jsx("h4", { className: "reward-name", children: reward.name }), _jsxs("span", { className: "reward-points", children: [reward.pointsRequired, " \u0646\u0642\u0637\u0629"] })] }), _jsx("p", { className: "reward-description", children: reward.description }), _jsx("button", { className: `reward-button ${isRewardRedeemed(reward.id) ? 'redeemed' : ''}`, onClick: () => handleRedeemReward(reward.id), disabled: !canRedeemReward(reward.id) || isRewardRedeemed(reward.id), children: isRewardRedeemed(reward.id) ? 'تم الاستبدال' : 'استبدال' })] }, reward.id))) })] }), _jsxs("div", { className: "points-section", children: [_jsx("h3", { className: "section-title", children: "\u0627\u0632\u0627\u064A \u062A\u0643\u0633\u0628 \u0646\u0642\u0627\u0637\u061F" }), _jsxs("div", { className: "steps-list", children: [_jsxs("div", { className: "step-item", children: [_jsx("div", { className: "step-number", children: "1" }), _jsxs("div", { className: "step-content", children: [_jsx("h4", { className: "step-title", children: "\u0627\u0637\u0644\u0628" }), _jsx("p", { className: "step-description", children: "\u0627\u0637\u0644\u0628 \u0627\u0644\u0637\u0639\u0627\u0645 \u0627\u0644\u0645\u0641\u0636\u0644 \u0644\u062F\u064A\u0643 \u0645\u0646 \u0633\u0641\u0631\u0629" })] })] }), _jsxs("div", { className: "step-item", children: [_jsx("div", { className: "step-number", children: "2" }), _jsxs("div", { className: "step-content", children: [_jsx("h4", { className: "step-title", children: "\u0627\u0643\u0633\u0628 \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 10 \u062C\u0646\u064A\u0647" }), _jsx("p", { className: "step-description", children: "\u0644\u0643\u0644 10 \u062C\u0646\u064A\u0647 \u062A\u0646\u0641\u0642\u0647\u0627 \u062A\u0643\u0633\u0628 \u0646\u0642\u0637\u0629 \u0648\u0627\u062D\u062F\u0629" })] })] }), _jsxs("div", { className: "step-item", children: [_jsx("div", { className: "step-number", children: "3" }), _jsxs("div", { className: "step-content", children: [_jsx("h4", { className: "step-title", children: "\u0627\u0633\u062A\u0628\u062F\u0644\u0647\u0627 \u0628\u062E\u0635\u0645" }), _jsx("p", { className: "step-description", children: "\u0627\u0633\u062A\u0628\u062F\u0644 \u0646\u0642\u0627\u0637\u0643 \u0628\u062E\u0635\u0648\u0645\u0627\u062A \u0645\u062C\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 \u0637\u0644\u0628\u0627\u062A\u0643 \u0627\u0644\u0642\u0627\u062F\u0645\u0629" })] })] })] })] }), _jsx("div", { className: "example-section", children: _jsxs("div", { className: "example-card", children: [_jsx("h4", { className: "example-title", children: "\u0645\u062B\u0627\u0644:" }), _jsxs("p", { className: "example-text", children: ["\u0637\u0644\u0628 \u0628\u0642\u064A\u0645\u0629 ", _jsx("span", { className: "example-amount", children: "245 \u062C\u0646\u064A\u0647" }), " earns ", _jsx("span", { className: "example-points", children: "24 \u0646\u0642\u0637\u0629" })] })] }) })] }));
};
export default PointsPage;
