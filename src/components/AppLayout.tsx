import { useState } from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

const AppLayout = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex">
      <AppSidebar />
      <div className="flex-1 ml-20 lg:ml-64 flex flex-col transition-all duration-300">
        <AppHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto animate-fade-in">
          <Outlet context={{ searchQuery }} />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
