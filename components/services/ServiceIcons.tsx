import type { ComponentType } from "react";

function ClaimsIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="#1278C1" />
      <path d="M9 7h6" stroke="#1278C1" />
      <path d="M9 12l2 2 4-4" stroke="#8FC642" />
      <path d="M9 17h4" stroke="#1278C1" />
    </svg>
  );
}

function RetailPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" stroke="#1278C1" />
      <path d="M9.5 12l1.8 1.8 3.7-3.8" stroke="#8FC642" />
    </svg>
  );
}

function GroupPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" stroke="#1278C1" />
      <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" stroke="#1278C1" />
      <circle cx="16.5" cy="9" r="2.5" stroke="#8FC642" />
      <path d="M16.5 14c2.2 0 4 1.6 4 4" stroke="#8FC642" />
    </svg>
  );
}

function AccidentPolicyIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#1278C1" />
      <path d="M12 9v6M9 12h6" stroke="#8FC642" />
    </svg>
  );
}

function CriticalIllnessIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="#1278C1" />
      <path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2" stroke="#8FC642" />
    </svg>
  );
}

function SmeVerificationIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="7" width="16" height="13" rx="2" stroke="#1278C1" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="#1278C1" />
      <path d="M9.5 13.5l1.8 1.8 3.7-3.8" stroke="#8FC642" />
    </svg>
  );
}

function BillVerificationIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h9l4 4v14H6V3z" stroke="#1278C1" />
      <path d="M15 3v4h4" stroke="#1278C1" />
      <circle cx="11.5" cy="13.5" r="2.5" stroke="#8FC642" />
      <path d="M13.5 15.5l2 2" stroke="#8FC642" />
    </svg>
  );
}

const iconMap: Record<string, ComponentType> = {
  "01": ClaimsIcon,
  "02": RetailPolicyIcon,
  "03": GroupPolicyIcon,
  "04": AccidentPolicyIcon,
  "05": CriticalIllnessIcon,
  "06": SmeVerificationIcon,
  "07": BillVerificationIcon,
};

export function getServiceIcon(number: string): ComponentType {
  return iconMap[number] ?? ClaimsIcon;
}
