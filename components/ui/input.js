import React from 'react';
export default function Input({ className = '', ...props }) {
  return <input className={`w-full border rounded-xl px-3 py-2 outline-none focus:ring focus:ring-orange-200 ${className}`} {...props} />;
}
