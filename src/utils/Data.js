import { User } from "lucide-react";
import SVGIcons from "./SVGIcons";
import BankIcon from "../assets/images/icons/bank.svg";
import PaypalIcon from "../assets/images/icons/paypal.svg";
import FigmaIcon from "../assets/images/icons/figma.svg";

export const mainMenu = [
    { to: "/", icon: SVGIcons.Home, label: "Dashboard" },
    { to: "/insight", icon: SVGIcons.Insight, label: "Insight" },
    { to: "/invoices", icon: SVGIcons.Invoices, label: "Invoices" },
    { to: "/products", icon: SVGIcons.Products, label: "Products" },
    { to: "/reimburse", icon: SVGIcons.Reimburse, label: "Reimburse" },
    { to: "/inbox", icon: SVGIcons.Inbox, label: "Inbox" },
    { to: "/people-teams", icon: SVGIcons.Inbox, label: "People & Teams" },
];

export const preferences = [
    { to: "/settings", icon: SVGIcons.Settings, label: "Settings" },
    { to: "/help-center", icon: SVGIcons.HelpCenter, label: "Help & Center" },
];


export const notifications = [
    { id: 1, title: "New Invoice Received", desc: "Invoice #1024 from Acme Corp", time: "2 min ago", unread: true },
    { id: 2, title: "Payment Completed", desc: "Transfer of $2,000 was successful", time: "1 hour ago", unread: true },
    { id: 3, title: "New Team Member", desc: "Sarah joined People & Teams", time: "3 hours ago", unread: false },
    { id: 4, title: "System Update", desc: "Platform maintenance scheduled", time: "Yesterday", unread: false },
];

export const profileMenu = [
    { icon: User, label: "My Profile", to: "/settings" },
    { icon: SVGIcons.Invoices, label: "Billing", to: "/invoices" },
    { icon: SVGIcons.Settings, label: "Settings", to: "/settings" },
    { icon: SVGIcons.HelpCenter, label: "Help & Support", to: "/help-center" },
];


export const spendData = [
    { label: "Employees Salary", value: 8000, color: "#EB7CA6" },
    { label: "Material Supplies", value: 2130, color: "#F7A7C8" },
    { label: "Company tax", value: 1510, color: "#4B27B8" },
    { label: "Maintenance system", value: 2245, color: "#46B2A8" },
    { label: "Development System", value: 4385, color: "#57A8F9" },
    { label: "Production Tools", value: 1000, color: "#98A5FF" },
];

export const transactions = [
    {
        id: 1,
        name: "Bank Transfer",
        icon: BankIcon,
        iconBg: "bg-green-400/10",
        date: "Jan 01, 2022",
        amount: "$2,000.00",
        status: "Completed",
        statusDotsBg: "bg-green-300/30",
    },
    {
        id: 2,
        name: "Paypal Account",
        icon: PaypalIcon,
        iconBg: "bg-blue-400",
        date: "Jan 04, 2022",
        amount: "$2,000.00",
        status: "Pending",
        statusDotsBg: "bg-yellow-500/10",
    },
    {
        id: 3,
        name: "Bank Transfer",
        icon: FigmaIcon,
        iconBg: "bg-gray-400",
        date: "Jan 06, 2022",
        amount: "$2,000.00",
        status: "On Hold",
        statusDotsBg: "bg-red-500/30",
    },
];