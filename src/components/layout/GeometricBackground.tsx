import React from 'react';

export const GeometricBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none will-change-transform">
      {/* Animated geometric shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-green-400/10 rounded-full blur-xl animate-pulse-slow will-change-transform"></div>
      <div className="absolute top-1/4 right-20 w-24 h-24 bg-gradient-to-br from-green-400/10 to-cyan-400/10 rounded-lg rotate-45 animate-pulse-slow will-change-transform" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/3 left-1/4 w-40 h-40 bg-gradient-to-br from-cyan-400/5 to-green-400/5 rounded-full blur-2xl animate-pulse-slow will-change-transform" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-br from-green-400/10 to-cyan-400/10 rounded-lg rotate-12 animate-pulse-slow will-change-transform" style={{ animationDelay: '3s' }}></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2322d3ee%22 fill-opacity=%220.02%22%3E%3Ccircle cx=%227%22 cy=%227%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] dark:bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2322d3ee%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%227%22 cy=%227%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      
      {/* Floating geometric elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-96 h-96 bg-gradient-to-br from-cyan-400/5 to-green-400/5 rounded-full blur-3xl animate-pulse-slow will-change-transform"></div>
      </div>
      
      {/* Corner accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-green-400/10 to-transparent rounded-full blur-2xl"></div>
    </div>
  );
};