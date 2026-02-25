import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const MaiaTextLogo = ({ className = "text-4xl" }) => (_jsxs("div", { className: `flex flex-col items-center ${className}`, children: [_jsxs("div", { className: "maia-logo-neon font-black italic tracking-[0.1em] leading-none select-none flex gap-1", children: [_jsx("span", { className: "text-white", children: "M" }), _jsx("span", { className: "text-white", children: "A" }), _jsx("span", { className: "text-[#22c55e]", children: "I" }), _jsx("span", { className: "text-white", children: "A" })] }), _jsx("div", { className: "font-black italic tracking-[0.4em] text-white/60 text-[0.3em] uppercase mt-2 whitespace-nowrap select-none", children: "MASTER CONTROL" })] }));
export const LogoAnimation = ({ onComplete }) => {
    const [phase, setPhase] = useState('intro');
    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase('break'), 2800),
            setTimeout(() => setPhase('complete'), 4200),
            setTimeout(() => onComplete(), 5500)
        ];
        return () => timers.forEach(t => clearTimeout(t));
    }, [onComplete]);
    return (_jsx("div", { className: "fixed inset-0 flex items-center justify-center bg-transparent z-[100] overflow-hidden", children: _jsxs(AnimatePresence, { mode: "wait", children: [phase === 'intro' && (_jsxs(motion.div, { initial: { scale: 0.3, opacity: 0, filter: 'blur(30px)' }, animate: { scale: 1, opacity: 1, filter: 'blur(0px)' }, exit: { opacity: 0, scale: 1.5, filter: 'blur(60px)' }, transition: { duration: 2.4, ease: [0.19, 1, 0.22, 1] }, className: "flex flex-col items-center", children: [_jsx(MaiaTextLogo, { className: "text-7xl mb-12" }), _jsx(motion.p, { initial: { opacity: 0, letterSpacing: '4em' }, animate: { opacity: 1, letterSpacing: '1.5em' }, className: "mt-12 text-white text-[12px] font-black uppercase text-center tracking-[1.5em]", children: "INITIALIZING CORE" })] }, "intro")), phase === 'break' && (_jsxs(motion.div, { className: "relative w-full h-full flex items-center justify-center", children: [[...Array(150)].map((_, i) => (_jsx(motion.div, { initial: { opacity: 1, scale: 1, x: 0, y: 0 }, animate: {
                                    x: (Math.random() - 0.5) * 6000,
                                    y: (Math.random() - 0.5) * 6000,
                                    rotate: Math.random() * 5000,
                                    scale: 0,
                                    opacity: 0
                                }, transition: { duration: 2.8, ease: [0.19, 1, 0.22, 1] }, className: "absolute w-20 h-0.5 bg-[#22c55e]/60 shadow-[0_0_25px_#22c55e]" }, i))), _jsx(motion.div, { initial: { scale: 0, opacity: 0 }, animate: { scale: 2, opacity: 0.2 }, className: "text-white text-[12rem] font-black italic tracking-tighter select-none", children: "MAIA" })] }, "break")), phase === 'complete' && (_jsxs(motion.div, { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, className: "flex flex-col items-center gap-12", children: [_jsx(MaiaTextLogo, { className: "text-6xl" }), _jsxs("div", { className: "flex flex-col items-center gap-4", children: [_jsx("span", { className: "text-[#22c55e] font-black text-[16px] uppercase tracking-[1.2em] animate-pulse", children: "ERP GESTION EMPRESARIAL" }), _jsx("div", { className: "w-[300px] h-1 bg-white/10 rounded-full overflow-hidden mt-6 border border-[#22c55e]/20", children: _jsx(motion.div, { initial: { width: 0 }, animate: { width: '100%' }, transition: { duration: 1.2 }, className: "h-full bg-[#22c55e] shadow-[0_0_25px_#22c55e]" }) })] })] }, "complete"))] }) }));
};
