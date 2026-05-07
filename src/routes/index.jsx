import { createBrowserRouter } from 'react-router-dom';
import LayoutAdmin from '../layout/LayoutAdmin';
import LayoutDefault from '../layout/LayoutDefault';

import { ChuyenBay } from '../pages/Admin/ChuyenBay';
import { AddChuyenBay } from '../pages/Admin/ChuyenBay/AddChuyenBay';
import Error from '../pages/Error';
import Home from '../pages/Home';

import React from 'react';
import ChiTietHoaDonPage from '../pages/admin/ChiTietHoaDon/index.jsx';
import ChucVu from '../pages/admin/ChucVu/index.jsx';
import AddChucVu from '../pages/Admin/ChucVu/AddChucVu.jsx';
import Dashboard from '../pages/admin/dashboard/index.jsx';
import HoaDonPage from '../pages/admin/HoaDon/index.jsx';
import HoaDonAdd from '../pages/admin/HoaDon/HoaDonAdd.jsx';
import KhachHangPage from '../pages/Admin/KhachHang/index.jsx';
import KhachHangEdit from '../pages/Admin/KhachHang/KhachHangEdit.jsx';
import ThemKhachHang from '../pages/Admin/KhachHang/ThemKhachHang.jsx';
import LoaiHoaDonPage from '../pages/admin/LoaiHoaDon/index.jsx';
import LoaiHoaDonAdd from '../pages/admin/LoaiHoaDon/LoaiHoaDonAdd.jsx';
import LoaiHoaDonEdit from '../pages/admin/LoaiHoaDon/LoaiHoaDonEdit.jsx';
import AddForm from '../pages/admin/ManageRoute/AddForm.jsx';
import EditForm from '../pages/admin/ManageRoute/EditForm.jsx';
import RouteTable from '../pages/admin/ManageRoute/RouteTable.jsx';
import MayBayPage from '../pages/admin/MayBay/index.jsx';
import MayBayEdit from '../pages/admin/MayBay/MayBayEdit.jsx';
import AddMayBayForm from '../pages/admin/MayBay/ThemMayBay.jsx';
import AddMerchandise from '../pages/admin/Merchandise/MerchandiseAddForm.jsx';
import EditMerchandise from '../pages/admin/Merchandise/MerchandiseEditForm.jsx';
import MerchandiseTable from '../pages/admin/Merchandise/MerchandiseTable.jsx';
import NhanVien from '../pages/admin/NhanVien/index.jsx';
import AddComponent from '../pages/Admin/NhanVien/AddComponent.jsx';
import PhuongThucTTPage from '../pages/admin/PhuongThucThanhToan/index.jsx';
import PhuongThucThanhToanAdd from '../pages/admin/PhuongThucThanhToan/PhuongThucThanhToanAdd.jsx';
import PhuongThucThanhToanEdit from '../pages/admin/PhuongThucThanhToan/PhuongThucThanhToanEdit.jsx';
import RuleAdd from '../pages/Admin/QuyDinh/RuleAdd.jsx';
import RuleEdit from '../pages/Admin/QuyDinh/RuleEdit.jsx';
import RuleTable from '../pages/Admin/QuyDinh/RuleTable.jsx';
import Quyen from '../pages/admin/Quyen/index.jsx';
import QuyenEdit from '../pages/Admin/Quyen/QuyenEdit.jsx';
import QuyenListOverall from '../pages/Admin/Quyen/QuyenListOverall.jsx';
import QuyenThem from '../pages/Admin/Quyen/QuyenThem.jsx';
import SanBayPage from '../pages/admin/SanBay/index.jsx';
import SanBayEdit from '../pages/admin/SanBay/SanBayEdit.jsx';
import ThemSanBay from '../pages/admin/SanBay/ThemSanBay.jsx';
import TaiKhoanPage from '../pages/admin/TaiKhoan/index.jsx';
import TaiKhoanAdd from '../pages/admin/TaiKhoan/TaiKhoanAdd.jsx';
import TaiKhoanEdit from '../pages/admin/TaiKhoan/TaiKhoanEdit.jsx';
import VeListOverall from '../pages/Admin/Ve/VeListOverall.jsx';
import FlightPopup from '../pages/Flight/FlightPopup.jsx';
import FlightResults from '../pages/Flight/FlightResult.jsx';
import FlightDetails from '../pages/FlightDetails/index.jsx';
import ForgotPassword from '../pages/ForgotPassword/index.jsx';
import Login from '../pages/Login/index.jsx';
import Post from '../pages/Post/index.jsx';
import Register from '../pages/Register/index.jsx';
import ResetPassword from '../pages/ResetPassword/index.jsx';
import UsersPage from '../pages/UserPage/index.jsx';
import CheckBookingPage from '../pages/UserPage/CheckBooking.jsx';
// import EditVe from '../pages/Admin/Ve/EditVe';
import DanhGia from '../components/DanhGia/index.jsx';
import { XemChuyenBay } from '../pages/Admin/ChuyenBay/XemChuyenBay.jsx';
import DanhGiaPage from '../pages/Admin/DanhGia/index.jsx';
import EditVe from '../pages/Admin/Ve/EditVe.jsx';
import Ve from '../pages/Admin/Ve/index.jsx';
import InfoAccount from '../pages/UserPage/InfoAccount.jsx';
import LichSuBay from '../pages/UserPage/LichSuBay.jsx';
import ProtectedRoute from '../components/ProtectedRoute/index.jsx';
import ThongTinCaNhanAdmin from '../pages/Admin/ThongTinCaNhan/ThongTinCaNhanAdmin.jsx';
import ProtectedRouteHome from '../components/ProtectedRouteHome/index.jsx';
import ThongKe from '../pages/Admin/ThongKe/index.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRouteHome><LayoutDefault /></ProtectedRouteHome>, // Hiển thị Layout cho các route này
    errorElement: <Error />, // Hiển thị NotFound khi có lỗi
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'post/:id?',
        element: <Post />,
      },
      {
        path: 'post/:postId?/:userId?',
        element: <Post />,
      },

      {
        path: 'flightResult',
        element: <FlightResults />,
      },

      {
        path: 'flightPopup',
        element: <FlightPopup />,
      },

      {
        path: 'flightDetails',
        element: <FlightDetails />,
      },
      {
        path: '/cmt',
        element: <DanhGia />,
      },
      {
        path: '/my_profile',
        element: <UsersPage />,
        children: [
          {
            index: true,
            element: <InfoAccount></InfoAccount>,
          },
          {
            path: 'account',
            element: <InfoAccount></InfoAccount>,
          },
          { path: 'lichsubay', element: <LichSuBay></LichSuBay> },
          { path: 'checkbooking', element: <CheckBookingPage /> },
        ],
      },
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },

  {
    path: '/register',
    element: <Register />,
  },

  {
    path: '/forgot_password',
    element: <ForgotPassword></ForgotPassword>,
  },
  {
    path: '/reset_password',
    element: <ResetPassword></ResetPassword>,
  },
  {
    path: '/admin',
    element: <ProtectedRoute><LayoutAdmin /></ProtectedRoute>,
    errorElement: <Error />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'dashboard', element: <Dashboard /> },

      // Thêm route cấp 2: "/admin/quanlinhanvien"
      {
        path: 'quanlinhanvien',
        // element: <QuanLiNhanVien />,  // Component quản lý nhân viên (cấp 2)
        children: [
          // Route cấp 3: "/admin/quanlinhanvien/nhanvien"
          {
            path: 'nhanvien',
            element: null,
            errorElement: <Error />,
            children: [
              { index: true, element: <NhanVien /> },
              {
                path: 'add',
                element: <AddComponent />,
              },
              {
                path: 'edit/:id?',
                element: <AddComponent />,
              },
            ],
          },
          // Bạn có thể thêm các route khác cùng cấp như:
          {
            path: 'chucvu',
            element: null,
            errorElement: <Error />,
            children: [
              { index: true, element: <ChucVu /> },
              {
                path: 'add',
                element: <AddChucVu />,
              },
              {
                path: 'edit/:id?',
                element: <AddChucVu />,
              },
            ],
          },
        ],
      },

      {
        path: 'quyen',
        element: <Quyen />,
        children: [
          { index: true, element: <QuyenListOverall /> },
          {
            path: 'add',
            element: <QuyenThem></QuyenThem>,
          },
          {
            path: 'edit/:idQuyen',
            element: <QuyenEdit></QuyenEdit>,
          },
        ],
      },
      // maybay
      { path: 'maybay', element: <MayBayPage /> },
      { path: 'thongke', element: <ThongKe /> },
      { path: 'maybay/add', element: <AddMayBayForm /> },
      { path: 'maybay/edit/:idMayBay', element: <MayBayEdit /> },
      // sanbay
      { path: 'sanbay', element: <SanBayPage /> },
      { path: 'sanbay/add', element: <ThemSanBay /> },
      { path: 'sanbay/edit/:idSanBay', element: <SanBayEdit /> },
      // danhgia
      { path: 'danhgia', element: <DanhGiaPage /> },
      // khachhang
      { path: 'customers', element: <KhachHangPage /> },
      { path: 'customer/edit/:idKhachHang', element: <KhachHangEdit /> },
      { path: 'customer/add', element: <ThemKhachHang /> },
      //Hang Hoa
      { path: 'merchandise', element: <MerchandiseTable /> },

      {
        path: 'merchandise/add',
        element: <AddMerchandise />,
      },
      {
        path: 'merchandise/editMerchandise/:idHangHoa',
        element: <EditMerchandise />,
      },

      //Chuyen Bay
      {
        path: 'chuyenbay',
        element: null,
        errorElement: <Error />,
        children: [
          { index: true, element: <ChuyenBay /> },
          {
            path: 'add',
            element: <AddChuyenBay />,
          },
          {
            path: 'edit/:id?',
            element: <AddChuyenBay />,
          },
        ],
      },

      {
        path: 'xemchuyenbay',
        element: <XemChuyenBay />,
      },

      //TuyenBay
      {
        path: 'route',
        element: <RouteTable />,
      },

      {
        path: 'route/add',
        element: <AddForm />,
      },

      { path: 'route/editRoute/:idTuyenBay', element: <EditForm /> },
      {
        path: 'rule',
        element: <RuleTable />,
      },
      {
        path: 'rule/add',
        element: <RuleAdd />,
      },
      {
        path: 'rule/edit/:idRule',
        element: <RuleEdit />,
      },
      {
        path: 'pttt',
        element: <PhuongThucTTPage />, // Hiển thị danh sách pttt
      },
      {
        path: 'pttt/add',
        element: <PhuongThucThanhToanAdd />,
      },
      {
        path: 'pttt/edit/:idPTTT',
        element: <PhuongThucThanhToanEdit />,
      },
      {
        path: 'hoadon',
        element: <HoaDonPage />,
      },
      {
        path: 'hoadon/add',
        element: <HoaDonAdd />,
      },
      {
        path: 'hoadon/chitiet/:idHoaDon',
        element: <ChiTietHoaDonPage />,
      },
      {
        path: 'loaihoadon',
        element: <LoaiHoaDonPage />,
      },
      {
        path: 'loaihoadon/add',
        element: <LoaiHoaDonAdd />,
      },
      {
        path: 'loaihoadon/edit/:idLoaiHD',
        element: <LoaiHoaDonEdit />,
      },
      {
        path: 'taikhoan',
        element: <TaiKhoanPage />,
      },
      {
        path: 'taikhoan/add',
        element: <TaiKhoanAdd />,
      },
      {
        path: 'taikhoan/edit/:idTaiKhoan',
        element: <TaiKhoanEdit />,
      },

      {
        path: 've',
        element: <Ve></Ve>,
        children: [
          { index: true, element: <VeListOverall /> },
          {
            path: 'edit/:idVe',
            element: <EditVe></EditVe>,
          }
        ],
      },
      {
        path: 'my_profile',
        element: <ThongTinCaNhanAdmin></ThongTinCaNhanAdmin>
      },
    ],
  },
]);
