"use client";

import { forwardRef, useImperativeHandle, useCallback } from "react";
import type { AnimatedIconHandle, AnimatedIconProps } from "@/types/animated-icons";
import { motion, useAnimate } from "framer-motion";

// Plug Connected Icon - for integrations/connections
export const PlugConnectedIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(".plug-upper-part", { y: 2, x: -2 }, { duration: 0.35, ease: "easeOut" });
      animate(".plug-lower-leg", { opacity: 0 }, { duration: 0.35, ease: "easeOut" });
      animate(".plug-lower-part", { y: -2, x: 2 }, { duration: 0.35, ease: "easeOut" });
    }, [animate]);

    const stop = useCallback(async () => {
      animate(
        ".plug-upper-part, .plug-lower-leg, .plug-lower-part",
        { y: 0, x: 0, opacity: 1 },
        { duration: 0.3, ease: "easeInOut" }
      );
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        onHoverStart={start}
        onHoverEnd={stop}
      >
        <motion.path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.path
          d="M7 12l5 5l-1.5 1.5a3.536 3.536 0 1 1 -5 -5l1.5 -1.5z"
          className="plug-lower-part"
        />
        <motion.path
          d="M17 12l-5 -5l1.5 -1.5a3.536 3.536 0 1 1 5 5l-1.5 1.5z"
          className="plug-upper-part"
        />
        <motion.path d="M3 21l2.5 -2.5" className="plug-lower-part" />
        <motion.path d="M18.5 5.5l2.5 -2.5" className="plug-upper-part" />
        <motion.path d="M10 11l-2 2" className="plug-lower-part plug-lower-leg" />
        <motion.path d="M13 14l-2 2" className="plug-lower-part plug-lower-leg" />
      </motion.svg>
    );
  }
);
PlugConnectedIcon.displayName = "PlugConnectedIcon";

// Gear Icon - for workflows/settings
export const GearIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = () => {
      animate(".gear-body", { scale: [1, 1.02, 1] }, { duration: 0.6 });
      animate(".gear-center", { scale: [1, 1.1, 1] }, { duration: 0.3, ease: "easeOut" });
      animate(".gear-rotator", { rotate: 360 }, { duration: 0.9, ease: "easeInOut" });
    };

    const stop = () => {
      animate(".gear-rotator", { rotate: 0 }, { duration: 0.2 });
      animate(".gear-center", { scale: 1 }, { duration: 0.2 });
      animate(".gear-body", { scale: 1 }, { duration: 0.2 });
    };

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.g className="gear-rotator" style={{ transformOrigin: "50% 50%" }}>
          <motion.circle className="gear-center" cx="16" cy="16" r="5" />
          <motion.path
            className="gear-body"
            d="m30,17.5v-3l-3.388-1.355c-.25-.933-.617-1.815-1.089-2.633l1.436-3.351-2.121-2.121-3.351,1.436c-.817-.472-1.7-.838-2.633-1.089l-1.355-3.388h-3l-1.355,3.388c-.933.25-1.815.617-2.633,1.089l-3.351-1.436-2.121,2.121 1.436,3.351c-.472.817-.838,1.7-1.089,2.633l-3.388,1.355v3l3.388,1.355c.25.933.617,1.815,1.089,2.633l-1.436,3.351 2.121,2.121 3.351-1.436c.817.472 1.7.838 2.633,1.089l1.355,3.388h3l1.355-3.388c.933-.25 1.815-.617 2.633-1.089l3.351,1.436 2.121-2.121-1.436-3.351c.472-.817.838-1.7 1.089-2.633l3.388-1.355Z"
          />
        </motion.g>
      </motion.svg>
    );
  }
);
GearIcon.displayName = "GearIcon";

// Shield Check Icon - for security
export const ShieldCheckIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(".shield-body", { scale: [1, 1.05, 1] }, { duration: 0.35, ease: "easeOut" });
      await animate(
        ".shield-check",
        { pathLength: [0, 1], opacity: [0, 1] },
        { duration: 0.3, ease: "easeInOut" }
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(".shield-body", { scale: 1 }, { duration: 0.2 });
      animate(".shield-check", { pathLength: 1, opacity: 1 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.path
          className="shield-body"
          style={{ transformOrigin: "50% 50%" }}
          d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06"
        />
        <motion.path
          className="shield-check"
          d="M15 19l2 2l4 -4"
          initial={{ pathLength: 1, opacity: 1 }}
        />
      </motion.svg>
    );
  }
);
ShieldCheckIcon.displayName = "ShieldCheckIcon";

// Send Icon - for contact/submit
export const SendIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        ".send-icon",
        { x: [0, 24], y: [0, -24], opacity: [1, 0] },
        { duration: 0.25, ease: "easeIn" }
      );
      await animate(".send-icon", { x: -24, y: 24 }, { duration: 0 });
      await animate(
        ".send-icon",
        { x: [-24, 0], y: [24, 0], opacity: [0, 1] },
        { duration: 0.25, ease: "easeOut" }
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(".send-icon", { x: 0, y: 0, opacity: 1 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.g className="send-icon" style={{ transformOrigin: "center" }}>
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M10 14l11 -11" />
          <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
        </motion.g>
      </motion.svg>
    );
  }
);
SendIcon.displayName = "SendIcon";

// Checked Icon - for features/checkmarks
export const CheckedIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = async () => {
      await animate("svg", { scale: 1.1 }, { duration: 0.1, ease: "easeInOut" });
      await animate(".check-icon", { pathLength: 0 }, { duration: 0.1, ease: "easeInOut" });
      await animate(".check-icon", { pathLength: 1 }, { duration: 0.4, ease: "easeInOut" });
      await animate("svg", { scale: 1 }, { duration: 0.2, ease: "easeInOut" });
    };

    const stop = () => {
      animate("svg", { scale: 1 }, { duration: 0.2 });
      animate(".check-icon", { pathLength: 1 }, { duration: 0.2 });
    };

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.div ref={scope} onHoverStart={start} onHoverEnd={stop}>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`cursor-pointer ${className}`}
        >
          <motion.path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
          <motion.path d="M9 12l2 2l4 -4" className="check-icon" />
        </motion.svg>
      </motion.div>
    );
  }
);
CheckedIcon.displayName = "CheckedIcon";

// Clock Icon - for time/scheduling
export const ClockIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = async () => {
      await animate(".clock-hands", { rotate: 360 }, { duration: 1, ease: "easeInOut" });
    };

    const stop = async () => {
      await animate(".clock-hands", { rotate: 0 }, { duration: 1, ease: "easeInOut" });
    };

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${className} cursor-pointer`}
        onHoverStart={() => start()}
        onHoverEnd={() => stop()}
      >
        <motion.path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" className="clock-body" />
        <motion.path
          d="M12 7v5l3 3"
          className="clock-hands"
          style={{ transformOrigin: "12px 12px" }}
        />
      </motion.svg>
    );
  }
);
ClockIcon.displayName = "ClockIcon";

// Chart Bar Icon - for analytics/ROI
export const ChartBarIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(() => {
      animate(".bar-1", { scaleY: [0, 1] }, { duration: 0.3, ease: "easeOut" });
      animate(".bar-2", { scaleY: [0, 1] }, { duration: 0.3, ease: "easeOut", delay: 0.1 });
      animate(".bar-3", { scaleY: [0, 1] }, { duration: 0.3, ease: "easeOut", delay: 0.2 });
      animate(".base-line", { scaleX: [1, 1.05, 1] }, { duration: 0.4, ease: "easeInOut" });
    }, [animate]);

    const stop = useCallback(() => {
      animate(".bar-1, .bar-2, .bar-3", { scaleY: 1 }, { duration: 0.2, ease: "easeInOut" });
      animate(".base-line", { scaleX: 1 }, { duration: 0.2, ease: "easeInOut" });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        onHoverStart={start}
        onHoverEnd={stop}
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.path
          d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"
          className="bar-1"
          style={{ transformOrigin: "6px 20px" }}
        />
        <motion.path
          d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"
          className="bar-2"
          style={{ transformOrigin: "12px 20px" }}
        />
        <motion.path
          d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"
          className="bar-3"
          style={{ transformOrigin: "18px 20px" }}
        />
        <motion.path d="M4 20h14" className="base-line" style={{ transformOrigin: "11px 20px" }} />
      </motion.svg>
    );
  }
);
ChartBarIcon.displayName = "ChartBarIcon";

// Users Icon - for teams/clients
export const UsersIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(".user-primary", { y: -2, scale: 1.05 }, { duration: 0.3, ease: "easeOut" });
      animate(".user-secondary", { x: 1, opacity: 0.8 }, { duration: 0.3, ease: "easeOut" });
    }, [animate]);

    const stop = useCallback(async () => {
      animate(".user-primary", { y: 0, scale: 1 }, { duration: 0.25, ease: "easeInOut" });
      animate(".user-secondary", { x: 0, opacity: 1 }, { duration: 0.25, ease: "easeInOut" });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        onHoverStart={start}
        onHoverEnd={stop}
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.g className="user-primary" style={{ transformOrigin: "9px 12px" }}>
          <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
          <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
        </motion.g>
        <motion.g className="user-secondary">
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
        </motion.g>
      </motion.svg>
    );
  }
);
UsersIcon.displayName = "UsersIcon";

// Simple Check Icon (no circle) - for feature lists
export const CheckIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = async () => {
      await animate(".check-path", { pathLength: 0 }, { duration: 0.1 });
      await animate(".check-path", { pathLength: 1 }, { duration: 0.3, ease: "easeOut" });
    };

    const stop = () => {
      animate(".check-path", { pathLength: 1 }, { duration: 0.2 });
    };

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
      >
        <motion.path d="M5 12l5 5l10 -10" className="check-path" />
      </motion.svg>
    );
  }
);
CheckIcon.displayName = "CheckIcon";

// Mail Filled Icon - for inbox/email
export const MailFilledIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        ".mail-open",
        { rotateX: -60, transformOrigin: "50% 0%" },
        { duration: 0.5, ease: "easeInOut" }
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(
        ".mail-open",
        { rotateX: 0, transformOrigin: "50% 0%" },
        { duration: 0.5, ease: "easeInOut" }
      );
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${className} cursor-pointer`}
        style={{ perspective: "1000px" }}
        onHoverStart={start}
        onHoverEnd={stop}
      >
        <motion.path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
        <motion.path d="M3 7l9 6l9 -6" className="mail-open" />
      </motion.svg>
    );
  }
);
MailFilledIcon.displayName = "MailFilledIcon";

// Layers Icon - for documents/files
export const LayersIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = async () => {
      await animate(".top-layer", { y: -3 }, { duration: 0.3, ease: [0.4, 0, 0.2, 1] });
      await animate(".mid-layer", { y: -1.5 }, { duration: 0.2, ease: [0.4, 0, 0.2, 1] });
    };

    const stop = async () => {
      animate(".top-layer", { y: 0 }, { duration: 0.3, ease: [0.4, 0, 0.2, 1] });
      animate(".mid-layer", { y: 0 }, { duration: 0.2, ease: [0.4, 0, 0.2, 1] });
    };

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.path d="M12 2l9 4.5l-9 4.5l-9 -4.5z" className="top-layer" />
        <motion.path d="M3 11l9 4.5l9 -4.5" className="mid-layer" />
        <motion.path d="M3 16l9 4.5l9 -4.5" />
      </motion.svg>
    );
  }
);
LayersIcon.displayName = "LayersIcon";

// Alert Triangle Icon - for warnings
export const AlertTriangleIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(".alert-body", { scale: [1, 1.05, 1] }, { duration: 0.4, ease: "easeOut" });
      animate(".exclamation", { y: [0, -2, 0, -1, 0] }, { duration: 0.5, ease: "easeInOut" });
    }, [animate]);

    const stop = useCallback(() => {
      animate(".alert-body", { scale: 1 }, { duration: 0.2 });
      animate(".exclamation", { y: 0 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.path className="alert-body" style={{ transformOrigin: "12px 12px" }} d="M12 9v4" />
        <motion.path
          className="alert-body"
          style={{ transformOrigin: "12px 12px" }}
          d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"
        />
        <motion.path className="exclamation" d="M12 16h.01" />
      </motion.svg>
    );
  }
);
AlertTriangleIcon.displayName = "AlertTriangleIcon";

// Calendar Icon - for scheduling
export const CalendarIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(".calendar-body", { scale: [1, 1.02, 1] }, { duration: 0.3, ease: "easeOut" });
      animate(".calendar-dots", { opacity: [1, 0, 1] }, { duration: 0.4, ease: "easeInOut" });
    }, [animate]);

    const stop = useCallback(() => {
      animate(".calendar-body", { scale: 1 }, { duration: 0.2 });
      animate(".calendar-dots", { opacity: 1 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.g className="calendar-body" style={{ transformOrigin: "12px 12px" }}>
          <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" />
          <path d="M16 3v4" />
          <path d="M8 3v4" />
          <path d="M4 11h16" />
        </motion.g>
        <motion.g className="calendar-dots">
          <path d="M8 15h.01" />
          <path d="M12 15h.01" />
          <path d="M16 15h.01" />
        </motion.g>
      </motion.svg>
    );
  }
);
CalendarIcon.displayName = "CalendarIcon";

// File Output Icon - for documents/export
export const FileOutputIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        ".arrow-out",
        { x: [0, 4], opacity: [1, 0] },
        { duration: 0.25, ease: "easeIn" }
      );
      await animate(".arrow-out", { x: -4 }, { duration: 0 });
      await animate(
        ".arrow-out",
        { x: [-4, 0], opacity: [0, 1] },
        { duration: 0.25, ease: "easeOut" }
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(".arrow-out", { x: 0, opacity: 1 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
        <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
        <motion.g className="arrow-out">
          <path d="M9 15h6" />
          <path d="M12.5 17.5l2.5 -2.5l-2.5 -2.5" />
        </motion.g>
      </motion.svg>
    );
  }
);
FileOutputIcon.displayName = "FileOutputIcon";

// Zap/Lightning Icon - for speed/power
export const ZapIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      animate(
        ".zap-bolt",
        { scale: [1, 1.15, 1], opacity: [1, 0.7, 1] },
        { duration: 0.3, ease: "easeOut" }
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(".zap-bolt", { scale: 1, opacity: 1 }, { duration: 0.2 });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.path
          className="zap-bolt"
          style={{ transformOrigin: "12px 12px" }}
          d="M13 2L3 14h9l-1 8l10-12h-9l1-8z"
        />
      </motion.svg>
    );
  }
);
ZapIcon.displayName = "ZapIcon";

// Arrow Right Icon - for navigation/CTA
export const ArrowRightIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }, ref) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(".arrow-right", { x: 3 }, { duration: 0.2, ease: "easeOut" });
    }, [animate]);

    const stop = useCallback(() => {
      animate(".arrow-right", { x: 0 }, { duration: 0.2, ease: "easeInOut" });
    }, [animate]);

    useImperativeHandle(ref, () => ({ startAnimation: start, stopAnimation: stop }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`cursor-pointer ${className}`}
        style={{ overflow: "visible" }}
      >
        <motion.g className="arrow-right">
          <path d="M5 12h14" />
          <path d="M12 5l7 7l-7 7" />
        </motion.g>
      </motion.svg>
    );
  }
);
ArrowRightIcon.displayName = "ArrowRightIcon";
