import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
const ProfileLayout = () => {
  return (
    <div className="flex gap-6 pt-6">
      {/* Sidebar */}
      <div className="w-1/4">
        <nav className="flex flex-col border rounded-md divide-y">
          <NavLink
            to=""
            end
            className={({ isActive }) =>
              `px-4 py-2 hover:bg-blue-400 ${
                isActive ? "bg-blue-400 font-semibold" : ""
              }`
            }
          >
            Account Info
          </NavLink>
          <NavLink
            to="orders"
            className={({ isActive }) =>
              `px-4 py-2 hover:bg-blue-400 ${
                isActive ? "bg-blue-400 font-semibold" : ""
              }`
            }
          >
            Orders
          </NavLink>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
};
export default ProfileLayout
