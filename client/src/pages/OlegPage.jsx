import React from 'react';
import ImageLoader from '../components/ImageLoader';

export default function OlegPage() {


  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <ImageLoader />
    </div>
  );
}