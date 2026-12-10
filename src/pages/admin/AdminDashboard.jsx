import React, { useState, useEffect } from "react";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  Gift, 
  Package, 
  Building2, 
  Briefcase, 
  TrendingUp, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Bell, 
  Plus, 
  FileText, 
  Users,
  User,
  LogOut,
  Menu,
  Search,
  X,
  PieChart,
  ShoppingBag,
  MessageSquare
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userData, setUserData] = useState({
    name: "Merry Berry",
    role: "Admin",
    notifications: 3,
    email: "alex.johnson@example.com",
    profileImg: ""
  });

  // Sidebar menu items from array
  const menuItems = [
    { id: 1, label: "Offers", path: "/dashboard/offers", icon: <Gift size={20} /> },
    { id: 2, label: "Products", path: "/dashboard/products", icon: <Package size={20} /> },
    { id: 3, label: "Franchise", path: "/dashboard/franchise", icon: <Building2 size={20} /> },
    { id: 4, label: "Careers", path: "/dashboard/careers", icon: <Briefcase size={20} /> },
  ];


  // Toggle sidebar collapse
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Toggle search
  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  // Check if current route is dashboard home
  const isDashboardHome = location.pathname === "/dashboard";

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

    const handleLogout = () => {
  sessionStorage.removeItem("authenticated"); // ✅ Clear session
  navigate("/", { replace: true }); // ✅ Navigate to login
  window.location.reload(); // ✅ Refresh the page
};


  return (
    <div
      className="flex h-dvh bg-gray-50"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMobileMenuOpen(false);
      }}
    >
      {/* Mobile menu button */}
      <button 
        className="fixed left-3 top-3 z-50 grid size-11 place-items-center rounded-lg bg-amber-500 text-white shadow-md lg:hidden"
        type="button"
        aria-label={isMobileMenuOpen ? "Close dashboard menu" : "Open dashboard menu"}
        aria-expanded={isMobileMenuOpen}
        aria-controls="dashboard-sidebar"
        onClick={toggleMobileMenu}
      >
        {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 touch-none bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div id="dashboard-sidebar" className={`${isCollapsed ? "lg:w-20" : "lg:w-64"} ${isMobileMenuOpen ? "visible translate-x-0" : "invisible -translate-x-full"} fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto overscroll-contain border-r border-gray-200 bg-white pt-14 text-gray-800 shadow-lg motion-safe:transition-transform lg:visible lg:relative lg:translate-x-0 lg:pt-0`}>
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          {!isCollapsed && (
            <h2 className="text-2xl font-bold flex items-center">
              <span className="bg-amber-500 text-white p-1 rounded mr-2">
                <ShoppingBag size={20} />
              </span>
              <span className="text-sm">Merry Berry</span>
            </h2>
          )}
          {isCollapsed && (
            <div className="bg-amber-500 text-white p-2 rounded mx-auto">
              <ShoppingBag size={20} />
            </div>
          )}
          <button 
            onClick={toggleSidebar}
            className="hidden rounded-full p-2 text-gray-500 lg:block"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        
        <nav className="flex-1 p-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full text-left flex items-center p-3 rounded-lg mb-2 transition ${
                  isActive 
                    ? "bg-amber-100 text-amber-700 shadow-sm border border-amber-200" 
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                <span className={`flex items-center justify-center ${isActive ? "text-amber-600" : "text-gray-500"}`}>
                  {item.icon}
                </span>
                <span className={`ml-3 font-medium ${isCollapsed ? "lg:hidden" : ""}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        {/* User profile section */}
        {!isCollapsed && (
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center font-bold text-amber-700">
                <User size={18} />
              </div>
              <div className="ml-3">
                <p className="font-semibold">{userData.name}</p>
                <p className="text-sm text-gray-500">{userData.role}</p>
              </div>
            </div>
            <button 
            onClick={handleLogout} 
            className="w-full mt-4 flex items-center text-gray-500 hover:text-amber-600 p-2 rounded-lg text-sm font-medium hover:bg-amber-50 transition">
              <LogOut size={16} className="mr-2" />
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* Page Content */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-gray-50 px-3 pb-4 pt-17 sm:px-5 lg:p-6">
          {!isDashboardHome && (
            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-2 shadow-sm sm:p-4 lg:p-6">
              <Outlet />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;