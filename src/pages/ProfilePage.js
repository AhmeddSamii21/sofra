import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import PinIcon from '../components/icons/PinIcon';
const ProfilePage = () => {
    // User profile state
    const [userProfile, setUserProfile] = useState({
        name: '',
        phone: '',
        area: '',
        defaultAddress: ''
    });
    // Addresses state
    const [addresses, setAddresses] = useState([]);
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);
    const [newAddress, setNewAddress] = useState({
        name: '',
        phone: '',
        area: '',
        address: '',
        isDefault: false
    });
    // Orders state
    const [orders, setOrders] = useState([]);
    // Subscriptions state
    const [subscriptions, setSubscriptions] = useState([]);
    // Favorites state
    const [favorites, setFavorites] = useState({
        chefIds: [],
        dishes: []
    });
    // Load data from localStorage on component mount
    useEffect(() => {
        // Load user profile
        const savedProfile = localStorage.getItem('الملف_الشخصي');
        if (savedProfile) {
            setUserProfile(JSON.parse(savedProfile));
        }
        // Load addresses
        const savedAddresses = localStorage.getItem('عناويني');
        if (savedAddresses) {
            setAddresses(JSON.parse(savedAddresses));
        }
        // Load orders
        const savedOrders = localStorage.getItem('طلباتي');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
        // Load subscriptions
        const savedSubscriptions = localStorage.getItem('اشتراكاتي');
        if (savedSubscriptions) {
            setSubscriptions(JSON.parse(savedSubscriptions));
        }
        // Load favorites
        const savedFavorites = localStorage.getItem('favorites') ?? localStorage.getItem('المفضلة');
        if (savedFavorites) {
            try {
                setFavorites(JSON.parse(savedFavorites));
            }
            catch {
                setFavorites({ chefIds: [], dishes: [] });
            }
        }
    }, []);
    // Save user profile to localStorage
    const saveUserProfile = (profile) => {
        setUserProfile(profile);
        localStorage.setItem('الملف_الشخصي', JSON.stringify(profile));
    };
    // Save addresses to localStorage
    const saveAddresses = (addressList) => {
        setAddresses(addressList);
        localStorage.setItem('عناويني', JSON.stringify(addressList));
    };
    // Handle profile form changes
    const handleProfileChange = (field, value) => {
        saveUserProfile({
            ...userProfile,
            [field]: value
        });
    };
    // Handle phone validation
    const validatePhone = (phone) => {
        return /^\d{11}$/.test(phone) && phone.startsWith('01');
    };
    // Handle address form changes
    const handleAddressChange = (field, value) => {
        setNewAddress({
            ...newAddress,
            [field]: value
        });
    };
    // Add new address
    const addAddress = () => {
        if (!newAddress.name || !newAddress.phone || !newAddress.area || !newAddress.address) {
            return;
        }
        if (!validatePhone(newAddress.phone)) {
            return;
        }
        const address = {
            ...newAddress,
            id: Date.now().toString()
        };
        const updatedAddresses = [...addresses, address];
        // If this is set as default, remove default from other addresses
        if (newAddress.isDefault) {
            updatedAddresses.forEach(addr => {
                addr.isDefault = addr.id === address.id;
            });
        }
        saveAddresses(updatedAddresses);
        setNewAddress({
            name: '',
            phone: '',
            area: '',
            address: '',
            isDefault: false
        });
        setShowAddAddressForm(false);
    };
    // Delete address
    const deleteAddress = (id) => {
        const updatedAddresses = addresses.filter(addr => addr.id !== id);
        // If we're deleting the default address, make the first one default
        if (addresses.find(addr => addr.id === id)?.isDefault && updatedAddresses.length > 0) {
            updatedAddresses[0].isDefault = true;
        }
        saveAddresses(updatedAddresses);
    };
    // Set default address
    const setDefaultAddress = (id) => {
        const updatedAddresses = addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === id
        }));
        saveAddresses(updatedAddresses);
    };
    return (_jsx("div", { className: "profile-page", children: _jsxs("div", { className: "profile-container", children: [_jsxs("div", { className: "page-header", children: [_jsx("h1", { children: "\u062D\u0633\u0627\u0628\u064A" }), _jsx("p", { children: "\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0648\u0639\u0646\u0627\u0648\u064A\u0646\u0643 \u0648\u0637\u0644\u0628\u0627\u062A\u0643 \u0648\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A\u0643 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F" })] }), _jsxs("section", { className: "profile-section", children: [_jsx("h2", { children: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A" }), _jsxs("div", { className: "profile-form", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "name", children: "\u0627\u0644\u0627\u0633\u0645" }), _jsx("input", { type: "text", id: "name", value: userProfile.name, onChange: (e) => handleProfileChange('name', e.target.value), className: "form-input" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "phone", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { type: "tel", id: "phone", value: userProfile.phone, onChange: (e) => handleProfileChange('phone', e.target.value), className: "form-input", placeholder: "01123456789" }), userProfile.phone && !validatePhone(userProfile.phone) && (_jsx("p", { className: "form-error", children: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0631\u0642\u0645 \u0645\u0643\u0648\u0646\u0627\u064B \u0645\u0646 11 \u0631\u0642\u0645\u064B\u0627 \u0648\u064A\u0628\u062F\u0623 \u0628\u0640 01" }))] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "area", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsx("input", { type: "text", id: "area", value: userProfile.area, onChange: (e) => handleProfileChange('area', e.target.value), className: "form-input" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address", children: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A" }), _jsx("textarea", { id: "address", value: userProfile.defaultAddress, onChange: (e) => handleProfileChange('defaultAddress', e.target.value), className: "form-textarea", rows: 3, placeholder: "\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646\u0643 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A" })] })] })] }), _jsxs("section", { className: "profile-section", children: [_jsxs("div", { className: "section-header", children: [_jsx("h2", { children: "\u0639\u0646\u0627\u0648\u064A\u0646\u064A" }), _jsx("button", { onClick: () => setShowAddAddressForm(!showAddAddressForm), className: "add-address-btn", children: showAddAddressForm ? 'إلغاء' : 'إضافة عنوان' })] }), showAddAddressForm && (_jsxs("div", { className: "address-form", children: [_jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address-name", children: "\u0627\u0644\u0627\u0633\u0645" }), _jsx("input", { type: "text", id: "address-name", value: newAddress.name, onChange: (e) => handleAddressChange('name', e.target.value), className: "form-input" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address-phone", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { type: "tel", id: "address-phone", value: newAddress.phone, onChange: (e) => handleAddressChange('phone', e.target.value), className: "form-input", placeholder: "01123456789" })] })] }), _jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address-area", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsx("input", { type: "text", id: "address-area", value: newAddress.area, onChange: (e) => handleAddressChange('area', e.target.value), className: "form-input" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address-is-default", children: "\u0627\u062C\u0639\u0644\u0647\u0627 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A" }), _jsx("input", { type: "checkbox", id: "address-is-default", checked: newAddress.isDefault, onChange: (e) => handleAddressChange('isDefault', e.target.checked), className: "form-checkbox" })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "address-details", children: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644" }), _jsx("textarea", { id: "address-details", value: newAddress.address, onChange: (e) => handleAddressChange('address', e.target.value), className: "form-textarea", rows: 3, placeholder: "\u0623\u062F\u062E\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644" })] }), _jsx("button", { onClick: addAddress, className: "submit-button", disabled: !newAddress.name || !newAddress.phone || !newAddress.area || !newAddress.address, children: "\u062D\u0641\u0638 \u0627\u0644\u0639\u0646\u0648\u0627\u0646" })] })), addresses.length > 0 && (_jsx("div", { className: "addresses-list", children: addresses.map((address) => (_jsxs("div", { className: "address-card", children: [_jsxs("div", { className: "address-header", children: [_jsx("h3", { children: address.name }), address.isDefault && (_jsx("span", { className: "default-badge", children: "\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A" }))] }), _jsxs("div", { className: "address-details", children: [_jsx("p", { className: "address-phone", children: address.phone }), _jsx("p", { className: "address-area", children: address.area }), _jsx("p", { className: "address-text", children: address.address })] }), _jsxs("div", { className: "address-actions", children: [!address.isDefault && (_jsx("button", { onClick: () => setDefaultAddress(address.id), className: "set-default-btn", children: "\u0627\u062C\u0639\u0644\u0647 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627" })), _jsx("button", { onClick: () => deleteAddress(address.id), className: "delete-address-btn", children: "\u062D\u0630\u0641" })] })] }, address.id))) })), addresses.length === 0 && !showAddAddressForm && (_jsxs("div", { className: "empty-state", children: [_jsx("p", { children: "\u0644\u0645 \u062A\u0642\u0645 \u0628\u0625\u0636\u0627\u0641\u0629 \u0623\u064A \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0639\u062F" }), _jsx("button", { onClick: () => setShowAddAddressForm(true), className: "add-address-btn", children: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646 \u062C\u062F\u064A\u062F" })] }))] }), _jsxs("section", { className: "profile-section", children: [_jsx("h2", { children: "\u0637\u0644\u0628\u0627\u062A\u064A" }), orders.length > 0 ? (_jsx("div", { className: "orders-summary", children: orders.slice(-3).map((order) => (_jsxs("div", { className: "order-summary-card", children: [_jsxs("div", { className: "order-header", children: [_jsxs("span", { className: "order-number", children: ["\u0637\u0644\u0628 #", order.number] }), _jsx("span", { className: "order-status", children: order.status })] }), _jsxs("div", { className: "order-details", children: [_jsx("p", { className: "order-date", children: new Date(order.createdAt).toLocaleDateString('ar-EG') }), _jsxs("p", { className: "order-total", children: [order.total ?? order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0), " \u062C\u0646\u064A\u0647"] })] })] }, order.id))) })) : (_jsx("div", { className: "empty-state", children: _jsx("p", { children: "\u0644\u0645 \u062A\u0642\u0645 \u0628\u0637\u0644\u0628 \u0623\u064A \u0634\u064A\u0621 \u0628\u0639\u062F" }) }))] }), _jsxs("section", { className: "profile-section", children: [_jsx("h2", { children: "\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A\u064A" }), subscriptions.length > 0 ? (_jsx("div", { className: "subscriptions-summary", children: subscriptions.map((subscription) => (_jsxs("div", { className: "subscription-card", children: [_jsxs("div", { className: "subscription-header", children: [_jsx("h3", { children: subscription.name }), _jsx("span", { className: `status-badge ${subscription.status === 'active' ? 'active' : 'inactive'}`, children: subscription.status === 'active' ? 'نشط' : 'غير نشط' })] }), _jsxs("div", { className: "subscription-details", children: [_jsxs("p", { className: "subscription-price", children: [subscription.price, " \u062C\u0646\u064A\u0647/\u0623\u0633\u0628\u0648\u0639"] }), _jsxs("p", { className: "subscription-date", children: ["\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643: ", new Date(subscription.startDate).toLocaleDateString('ar-EG')] }), subscription.status === 'active' && (_jsxs("p", { className: "next-billing", children: ["\u0627\u0644\u062A\u062C\u062F\u064A\u062F \u0627\u0644\u062A\u0627\u0644\u064A: ", new Date(subscription.nextBillingDate).toLocaleDateString('ar-EG')] }))] })] }, subscription.id))) })) : (_jsx("div", { className: "empty-state", children: _jsx("p", { children: "\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u0623\u064A \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0646\u0634\u0637\u0629" }) }))] }), _jsxs("section", { className: "profile-section", children: [_jsx("h2", { children: "\u0645\u0641\u0636\u0644\u0627\u062A\u064A" }), favorites.dishes.length > 0 ? (_jsxs("div", { className: "favorites-summary", children: [_jsxs("p", { className: "favorites-count", children: ["\u0644\u062F\u064A\u0643 ", favorites.dishes.length, " \u0637\u0628\u0642 \u0645\u0641\u0636\u0644"] }), _jsxs("div", { className: "favorites-list", children: [favorites.dishes.slice(0, 5).map((dish, index) => (_jsxs("div", { className: "favorite-item", children: [_jsx(PinIcon, {}), _jsx("span", { children: dish.dishName })] }, index))), favorites.dishes.length > 5 && (_jsxs("p", { className: "more-favorites", children: ["\u0648 ", favorites.dishes.length - 5, " \u0637\u0628\u0642 \u0622\u062E\u0631"] }))] })] })) : (_jsx("div", { className: "empty-state", children: _jsx("p", { children: "\u0644\u0645 \u062A\u0642\u0645 \u0628\u0625\u0636\u0627\u0641\u0629 \u0623\u064A \u0623\u0637\u0628\u0627\u0642 \u0645\u0641\u0636\u0644\u0629 \u0628\u0639\u062F" }) }))] })] }) }));
};
export default ProfilePage;
