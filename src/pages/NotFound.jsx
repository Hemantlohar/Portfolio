import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/Icons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found');
  return (
    <div className="fade-in page-section">
      <div className="container not-found">
        <div className="not-found-code" aria-hidden="true">
          404
        </div>
        <span className="eyebrow">Page Missing</span>
        <h1 className="section-heading">
          Page not found<span className="accent-mark">.</span>
        </h1>
        <p className="body-copy not-found-copy">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeftIcon size={16} />
            <span>Back Home</span>
          </Link>
          <Link to="/#projects" className="btn btn-secondary">
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
