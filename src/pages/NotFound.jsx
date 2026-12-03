import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section
      style={{
        minHeight: '65vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '140px 20px 80px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '560px' }}>
        <p
          style={{
            fontSize: '0.875rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#B79A6B',
            fontWeight: 600,
            marginBottom: '12px',
          }}
        >
          404 — Page Not Found
        </p>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '16px', color: '#24211E' }}>
          We couldn&apos;t find that page
        </h1>
        <p style={{ color: '#5A5550', lineHeight: 1.6, marginBottom: '28px' }}>
          The link may be outdated or moved. Explore our interior contracting services, wholesale material supply catalog, or request a quote in Lucknow.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              backgroundColor: '#24211E',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Back to Home
          </Link>
          <Link
            to="/interior-work"
            style={{
              border: '1px solid #24211E',
              color: '#24211E',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Interior Work
          </Link>
          <Link
            to="/material-supply"
            style={{
              border: '1px solid #24211E',
              color: '#24211E',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Material Supply
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
