
import { useSelector } from 'react-redux';
import { NavLink, useLocation } from 'react-router-dom';
import CONSTANTS from '../constants.json';
import {
  FaFileLines,
  FaFile,
} from 'react-icons/fa6';
import { AiFillProduct } from 'react-icons/ai';

// const Sidebar = ({ toggleSidebar }) => {
//   const { pathname } = useLocation();
//   const { userRole } = useSelector((state) => state.userDetailsSlice.details);

//   const isPathActive = (paths) => paths.some((p) => pathname.includes(p));

//   // 👇 Move this INSIDE the component so it re-evaluates on userRole change
//   const getMenuItems = () => [

//     {
//       to: '/home/my-properties',
//       paths: ['/home/my-properties'],
//       label: CONSTANTS.SIDEBAR.PROPERTY_LISTING,
//       icon: AiFillProduct,
//       show: true,
//     },

//     // {
//     //   to: '/home/my-properties',
//     //   paths: ['/my-properties'],
//     //   label: CONSTANTS.SIDEBAR.Auth_PROPERTY_LISTING,
//     //   icon: AiFillProduct,
//     //   show: userRole=="0",
//     // },
//     // {
//     //   to: '/home/my-properties',
//     //   paths: ['/home/my-properties'],
//     //   label: CONSTANTS.SIDEBAR.PROPERTY_LISTING,
//     //   icon: AiFillProduct,
//     //   show: userRole==='0' && userRole==='2',
//     // },
//    {
//       to: '/home/my-bookings',
//       paths: [ '/home/my-bookings'],
//       label: CONSTANTS.SIDEBAR.MY_BOOKING,
//       icon: AiFillProduct,
//       show: userRole==='2' ,
//     },
//      {
//       to: '/home/all-bookings',
//       paths: [ '/home/all-bookings'],
//       label: CONSTANTS.SIDEBAR.BOOKING,
//       icon: AiFillProduct,
//       show: userRole==='0' ,
//     },
//     //  {
//     //   to: '/home/book-my-bookings',
//     //   paths: ['/home/book-my-bookings'],
//     //   label: CONSTANTS.SIDEBAR.MY_BOOKING,
//     //   icon: AiFillProduct,
//     //   show: userRole==='2',
//     // },

//     ];

//   return (
//     <div className="m-0 py-4 px-3 flex flex-col h-full justify-between">
//       <div className="flex flex-col gap-3 justify-center">
//         {getMenuItems()
//           .filter(item => item.show)
//           .map(({ to, paths, label, icon: Icon }, index) => {
//             const isActive = isPathActive(paths);
//             const activeClass = isActive
//               ? 'bg-primary text-white'
//               : 'hover:bg-gray-100';

//             return (
//               <NavLink
//                 key={index}
//                 to={to}
//                 className={`block rounded-md py-2 ${activeClass} ${toggleSidebar ? 'px-1' : 'px-4'}`}
//               >
//                 <div className={`flex items-center gap-2 ${toggleSidebar ? 'justify-center' : ''}`}>
//                   <Icon className={`text-lg ${isActive ? 'text-white' : 'text-primary'}`} />
//                   <div className={`${toggleSidebar ? 'hidden' : 'block'} transition-all duration-300`}>
//                     {label}
//                   </div>
//                 </div>
//               </NavLink>
//             );
//           })}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;







  const Sidebar = ({ toggleSidebar }) => {
    const { pathname } = useLocation();
    const { userRole } = useSelector((state) => state.userDetailsSlice.details);

    const isPathActive = (paths) => paths.some((p) => pathname.includes(p));

    // ✅ Compute menu items dynamically on each render
    const getMenuItems = () => [
      {
        to: "/home/my-properties",
        paths: ["/home/my-properties"],
        label: CONSTANTS.SIDEBAR.PROPERTY_LISTING,
        icon: AiFillProduct,
        show: true,
      },
      {
        to: "/home/my-bookings",
        paths: ["/home/my-bookings"],
        label: CONSTANTS.SIDEBAR.MY_BOOKING,
        icon: AiFillProduct,
        show: userRole === "2",
      },



        {
        to: "/home/create-properties",
        paths: ["/home/create-properties"],
        label: CONSTANTS.SIDEBAR.CREATE_PROPERTY,
        icon: AiFillProduct,
        show: userRole === "0",
      },


      {
        to: "/home/all-bookings",
        paths: ["/home/all-bookings"],
        label: CONSTANTS.SIDEBAR.BOOKING,
        icon: AiFillProduct,
        show: userRole === "0",
      },
    ];

    return (
      <div className="m-0 py-4 px-3 flex flex-col h-full justify-between">
        <div className="flex flex-col gap-3 justify-center">
          {getMenuItems()
            .filter((item) => item.show)
            .map(({ to, paths, label, icon: Icon }, index) => {
              const isActive = isPathActive(paths);
              const activeClass = isActive ? "bg-primary text-white" : "hover:bg-gray-100";

              return (
                <NavLink
                  key={index}
                  to={to}
                  className={`block rounded-md py-2 ${activeClass} ${toggleSidebar ? "px-1" : "px-4"}`}
                >
                  <div className={`flex items-center gap-2 ${toggleSidebar ? "justify-center" : ""}`}>
                    <Icon className={`text-lg ${isActive ? "text-white" : "text-primary"}`} />
                    <div className={`${toggleSidebar ? "hidden" : "block"} transition-all duration-300`}>
                      {label}
                    </div>
                  </div>
                </NavLink>
              );
            })}
        </div>
      </div>
    );
  };

export default Sidebar;
