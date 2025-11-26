import DashboardIcon from "@mui/icons-material/Dashboard";
import Person3OutlinedIcon from "@mui/icons-material/Person3Outlined";
import LocalGroceryStoreOutlinedIcon from "@mui/icons-material/LocalGroceryStoreOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import InsertChartOutlinedOutlinedIcon from "@mui/icons-material/InsertChartOutlinedOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";

const sideBar = [
  {
    title: "MAIN",
    iconDetails: [{ icon: DashboardIcon, iconText: "Dashboard" }],
  },
  {
    title: "LISTS",
    iconDetails: [
      { icon: Person3OutlinedIcon, iconText: "Customers" },
      { icon: LocalGroceryStoreOutlinedIcon, iconText: "Products" },
      { icon: CreditCardOutlinedIcon, iconText: "Orders" },
    ],
  },
  {
    title: "CHARTS",
    iconDetails: [
      { icon: InsertChartOutlinedOutlinedIcon, iconText: "Stats" },
      { icon: NotificationsActiveOutlinedIcon, iconText: "Notifications" },
    ],
  },
  {
    title: "SERVICE",
    iconDetails: [
      { icon: DnsOutlinedIcon, iconText: "System Health" },
      { icon: SettingsOutlinedIcon, iconText: "Settings" },
    ],
  },
  {
    title: "USER INTERFACE",
    iconDetails: [
      { icon: ManageAccountsOutlinedIcon, iconText: "Profile" },
      { icon: CalendarMonthOutlinedIcon, iconText: "Calendar" },
      { icon: DiamondOutlinedIcon, iconText: "Helper" },
      { icon: ExitToAppOutlinedIcon, iconText: "Logout" },
    ],
  },
];

export default sideBar;
