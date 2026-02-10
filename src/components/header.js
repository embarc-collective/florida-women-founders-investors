import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import React from 'react';
import Headroom from 'react-headroom';
import Button from './button';


export const PureHeader = ({ siteTitle, backgroundColor, children }) => (
  <div
    style={{
      backgroundColor: backgroundColor,
      marginBottom: `2rem`,
      alignItems: `flex-end`,
      justifyContent: `space-between`,
      flexWrap: `wrap`,
      display: `flex`,
      borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
    }}
  >
    
    <div
      style={{
        margin: `0`,
        padding: `1.45rem 1.0875rem`,
      }}
    >
      <Link
          to="/"
          style={{
            color: `#3b383f`,
            textDecoration: `none`,
          }}
      >
        <h2 style={{ marginBottom: '1rem' }}>
            {siteTitle}
        </h2>
      </Link>
    </div>
    <div style={{
      margin: `0`,
      padding: `1rem`,
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.25rem',
      alignItems: 'flex-end',
    }}>
      {children}
      
    </div>
  </div>
)

export const Header = ({ siteTitle, backgroundColor }) => (
  <Headroom>
    <PureHeader siteTitle={siteTitle} backgroundColor={backgroundColor}>
      <Button text="Live Demo" url="/live-demo" use_border={false} theme="primary" link={true} new_tab={false} type="line" />
      <Button text="Add a Founder" url="/add-founder" use_border={false} theme="primary" link={true} new_tab={false} type="line" />
      <Button text="Add an Investor" url="/add-investor" use_border={false} theme="primary" link={true} new_tab={false} type="line" />
    </PureHeader>
  </Headroom>
)

Header.propTypes = {
  siteTitle: PropTypes.string,
  backgroundColor: PropTypes.string,
}

Header.defaultProps = {
  siteTitle: ``,
  backgroundColor: ``
}

export default Header
