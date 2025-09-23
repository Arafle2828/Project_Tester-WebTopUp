'use client';

import React from 'react';
import GameForm from '@/components/GameForm';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <GameForm />
      </div>
    </div>
  );
}