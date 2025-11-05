import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, useMemo } from 'react';
import { useSelector } from 'react-redux';
import PropertiesListing from '../pages/properties/properties_listing';
import SignUpPage from '../pages/customer/signup';
import CustomerLoginPage from '../pages/customer/customerLogin';
import IndexPage from '../pages/indexPage';
import { use } from 'react';
import BookProperties from '../pages/bookings/BookProperties';
import SuccessPage from '../components/Payment/SuccessPage';
import Failed from '../components/Payment/Failed';
import MyBookings from '../pages/bookings/Mybookings';
import AllBookings from '../pages/bookings/AllBookings';
import CreatePropertyPage from '../pages/properties/Create_properties';
const PublicOutlet = lazy(() => import('./PublicOutlet'));
const PrivateOutlet = lazy(() => import('./PrivateOutlet'));
const HomePage = lazy(() => import('../pages/home/HomePage'));
const LoginPage = lazy(() => import('../pages/login/LoginPage'));
const ResetPassword = lazy(() => import('../components/ResetPassword'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const NotFoundPage = lazy(() => import('../pages/notFound/NotFoundPage'));


import OrderReportPage from '../pages/orderReport/OrderReportPage';
import UtilitiesPage from '../pages/orderReport/UtilitiesPage';
import Signup_Page from '../pages/login/SignupPage';
import WelcomePage from '../pages/WelcomePage/WelcomePage';


const RouterComponent = () => {
  const { userRole, accessToken } =
    useSelector((state) => state.userDetailsSlice.details || {});

  const isAuthenticated = !!accessToken;

  const router = useMemo(() => {
    return createBrowserRouter([
      {
        path: "/",
        element: isAuthenticated ? (
          <Navigate to="/home/index" replace />
        ) : (
          <Navigate to="/login" replace />
        ),
      },
      { path: "/signup", element: <PublicOutlet />, children: [{ path: "", element: <Signup_Page /> }] },


      { path: "/sign-up", element: <PublicOutlet />, children: [{ path: "", element: <SignUpPage /> }] },
      { path: "/login", element: <PublicOutlet />, children: [{ path: "", element: <LoginPage /> }] },
      { path: "/reset-password", element: <PublicOutlet />, children: [{ path: "", element: <ResetPassword /> }] },

      {
        path: "/home",
        element: <PrivateOutlet />,
        children: [
          {
            element: <HomePage />,
            children: [
              { index: true, element: <DashboardPage /> },
                            { path: "index", element: <WelcomePage /> },
            ],
          },
        ],
      },

      { path: "/success", element: <SuccessPage /> },
      { path: "/failed", element: <Failed /> },

      { path: "*", element: <NotFoundPage /> },
    ]);
  }, [userRole, accessToken]);

  return router;
};

export default RouterComponent;
