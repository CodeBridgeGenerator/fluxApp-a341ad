import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleStorefrontPage from "../components/app_components/StorefrontPage/SingleStorefrontPage";
import StorefrontProjectLayoutPage from "../components/app_components/StorefrontPage/StorefrontProjectLayoutPage";
import SingleCategoryPage from "../components/app_components/CategoryPage/SingleCategoryPage";
import CategoryProjectLayoutPage from "../components/app_components/CategoryPage/CategoryProjectLayoutPage";
import SingleProductPage from "../components/app_components/ProductPage/SingleProductPage";
import ProductProjectLayoutPage from "../components/app_components/ProductPage/ProductProjectLayoutPage";
import SingleCartPage from "../components/app_components/CartPage/SingleCartPage";
import CartProjectLayoutPage from "../components/app_components/CartPage/CartProjectLayoutPage";
import SingleCheckoutPage from "../components/app_components/CheckoutPage/SingleCheckoutPage";
import CheckoutProjectLayoutPage from "../components/app_components/CheckoutPage/CheckoutProjectLayoutPage";
import SingleOrderPage from "../components/app_components/OrderPage/SingleOrderPage";
import OrderProjectLayoutPage from "../components/app_components/OrderPage/OrderProjectLayoutPage";
import SinglePromoSectionPage from "../components/app_components/PromoSectionPage/SinglePromoSectionPage";
import PromoSectionProjectLayoutPage from "../components/app_components/PromoSectionPage/PromoSectionProjectLayoutPage";
import SingleUserDetailsPage from "../components/app_components/UserDetailsPage/SingleUserDetailsPage";
import UserDetailProjectLayoutPage from "../components/app_components/UserDetailsPage/UserDetailProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/storefront/:singleStorefrontId" exact element={<SingleStorefrontPage />} />
<Route path="/storefront" exact element={<StorefrontProjectLayoutPage />} />
<Route path="/category/:singleCategoryId" exact element={<SingleCategoryPage />} />
<Route path="/category" exact element={<CategoryProjectLayoutPage />} />
<Route path="/product/:singleProductId" exact element={<SingleProductPage />} />
<Route path="/product" exact element={<ProductProjectLayoutPage />} />
<Route path="/cart/:singleCartId" exact element={<SingleCartPage />} />
<Route path="/cart" exact element={<CartProjectLayoutPage />} />
<Route path="/checkout/:singleCheckoutId" exact element={<SingleCheckoutPage />} />
<Route path="/checkout" exact element={<CheckoutProjectLayoutPage />} />
<Route path="/order/:singleOrderId" exact element={<SingleOrderPage />} />
<Route path="/order" exact element={<OrderProjectLayoutPage />} />
<Route path="/promoSection/:singlePromoSectionId" exact element={<SinglePromoSectionPage />} />
<Route path="/promoSection" exact element={<PromoSectionProjectLayoutPage />} />
<Route path="/userDetails/:singleUserDetailsId" exact element={<SingleUserDetailsPage />} />
<Route path="/userDetails" exact element={<UserDetailProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
