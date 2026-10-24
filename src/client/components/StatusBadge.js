import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const StatusBadge = ({ status, label }) => {
    const styles = {
        DEMO: 'bg-[#fff2e1] text-[#b97a37] border-[#fce3c7]',
        LOCAL: 'bg-[#eaf1ff] text-[#6585b1] border-[#d8e5fc]',
        'PENDING SETUP': 'bg-[#faedf3] text-[#ad5278] border-[#f4d5e3]',
        LIVE: 'bg-[#eaf7f1] text-[#348b6d] border-[#c8ebd8]',
        'RATE-LIMITED': 'bg-[#fef2f2] text-[#991b1b] border-[#fecaca]',
    };
    return (_jsxs("span", { className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase border ${styles[status]}`, children: [_jsx("span", { className: `w-1.5 h-1.5 rounded-full ${status === 'LIVE'
                    ? 'bg-[#348b6d]'
                    : status === 'DEMO'
                        ? 'bg-[#b97a37]'
                        : status === 'LOCAL'
                            ? 'bg-[#6585b1]'
                            : 'bg-[#ad5278]'}` }), label || status] }));
};
