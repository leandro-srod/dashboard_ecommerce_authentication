import { Outlet } from 'react-router-dom';
import AdminHeader from './AdminHeader';
import './AdminLayout.css'; 

function AdminLayout() {
  return (
    <>
      <AdminHeader />
      <div className="main-content">
        <Outlet />
      </div>
    </>
  );
}

export default AdminLayout;