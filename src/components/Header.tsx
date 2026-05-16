import React from 'react';

interface HeaderProps {
  currentPage: 'closet' | 'recommend';
  onPageChange: (page: 'closet' | 'recommend') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={() => onPageChange('closet')}>
          <span className="logo-icon">👔</span>
          <span className="logo-text">TomorrowFit</span>
        </div>
        <nav className="nav">
          <button
            className={`nav-btn ${currentPage === 'closet' ? 'active' : ''}`}
            onClick={() => onPageChange('closet')}
          >
            我的衣橱
          </button>
          <button
            className={`nav-btn ${currentPage === 'recommend' ? 'active' : ''}`}
            onClick={() => onPageChange('recommend')}
          >
            明日推荐
          </button>
        </nav>
      </div>
    </header>
  );
};
