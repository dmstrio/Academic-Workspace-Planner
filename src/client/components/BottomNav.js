import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export const BottomNav = ({ currentTab, onSelectTab, onQuickAdd, }) => {
    const tabs = [
        {
            id: 'dashboard',
            label: 'Home',
            icon: (_jsx("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" }) })),
        },
        {
            id: 'calendar',
            label: 'Calendar',
            icon: (_jsxs("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }), _jsx("path", { d: "M16 3v4M8 3v4M3 10h18" })] })),
        },
        {
            id: 'tasks',
            label: 'Tasks',
            icon: (_jsx("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "M9 6h12M9 12h12M9 18h12M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" }) })),
        },
        {
            id: 'presentations',
            label: 'Present',
            icon: (_jsxs("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("rect", { x: "3", y: "3", width: "18", height: "13", rx: "2" }), _jsx("path", { d: "M12 16v5m-5 0 5-5 5 5M7 12l3-3 3 2 4-5" })] })),
        },
        {
            id: 'settings',
            label: 'More',
            icon: (_jsxs("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }), _jsx("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }), _jsx("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }), _jsx("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" })] })),
        },
    ];
    return (_jsxs(_Fragment, { children: [_jsx("button", { onClick: onQuickAdd, "aria-label": "Add new item", className: "lg:hidden fixed right-5 bottom-24 w-12 h-12 rounded-2xl bg-[#d46e97] text-white flex items-center justify-center shadow-lg hover:bg-[#aa456d] transition-transform active:scale-95 z-30", children: _jsx("svg", { className: "w-6 h-6", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: _jsx("path", { d: "M12 5v14M5 12h14" }) }) }), _jsx("nav", { className: "lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#f0e2e8] flex justify-around items-center pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] z-20", children: tabs.map((tab) => {
                    const active = currentTab === tab.id;
                    return (_jsxs("button", { onClick: () => onSelectTab(tab.id), className: `flex flex-col items-center gap-1 flex-1 py-1 transition-colors ${active ? 'text-[#bd5881] font-bold' : 'text-[#a18a98]'}`, children: [tab.icon, _jsx("span", { className: "text-[10px] tracking-tight", children: tab.label })] }, tab.id));
                }) })] }));
};
