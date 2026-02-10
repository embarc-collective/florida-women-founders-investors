import React from 'react';
import Layout from '../components/layout';
import SEO from '../components/seo';
import { Link } from 'gatsby';
import { css } from '@emotion/core';

const pageWrap = css`
  max-width: 960px;
  margin: 0 auto;
`

const headingCard = css`
  margin-bottom: 1rem;
  padding: 1.25rem 1.5rem;
  border-radius: 12px;
  border: 1px solid #e6ebe9;
  background: #fff;
`

const embedWrap = css`
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #d4ddd9;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
`

const Form = () => {
  return(
    <Layout>
      <SEO title="Add an investor" />
      <div css={pageWrap}>
        <div css={headingCard}>
          <h1>Add an investor</h1>
          <p>Submit an investor profile so the Florida ecosystem stays searchable and useful.</p>
        </div>
        <div css={embedWrap}>
          <iframe
            title="airtable-form"
            className="airtable-form-embed"
            src="https://airtable.com/embed/shrfpmdpPNdq3O66d?backgroundColor=orange"
            frameBorder="0"
            width="100%"
            height="900"
            style={{ background: '#ffc730', border: '0' }}
          />
        </div>
        <div style={{ marginTop: '1rem' }}>
          <Link to="/">Back to directory</Link>
        </div>
      </div>
    </Layout>
  )
}

export default Form;
