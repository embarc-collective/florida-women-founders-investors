import React from 'react';
import Layout from '../components/layout';
import SEO from '../components/seo';
import { Link } from 'gatsby';
import { css } from '@emotion/core';

const heroCard = css`
  max-width: 960px;
  margin: 0 auto 2rem auto;
  padding: 2rem;
  border-radius: 14px;
  background: linear-gradient(135deg, #f7fffc 0%, #ffffff 100%);
  border: 1px solid #d7efe8;
`

const infoRow = css`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.25rem;
`

const infoTile = css`
  flex: 1 1 260px;
  background: #ffffff;
  border: 1px solid #e5ecea;
  border-radius: 12px;
  padding: 1rem;
`

const embedWrap = css`
  max-width: 1100px;
  margin: 0 auto;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #c5dfd8;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.08);
`

const IndexPage = () => {
  return(
    <Layout>
      <SEO title="Home" />
      <section css={heroCard}>
        <h1>A directory of women investors and founders in Florida</h1>
        <p>
          This list highlights Florida-based women co-founders of technology or tech-enabled
          startups and women working in investment roles across institutional or corporate funds
          and angel networks.
        </p>
        <div css={infoRow}>
          <div css={infoTile}>
            Need a quick walkthrough page? Open the <Link to="/live-demo">live demo</Link>.
          </div>
          <div css={infoTile}>
            If there&apos;s a founder we didn&apos;t surface, you can <Link to="/add-founder">add a founder</Link>.
          </div>
          <div css={infoTile}>
            If there&apos;s an investor we didn&apos;t surface, you can <Link to="/add-investor">add an investor</Link>.
          </div>
        </div>
      </section>
      <section css={embedWrap}>
        <iframe
          title="airtable-embed"
          src="https://airtable.com/embed/shrqDuaRFZy94LntR?backgroundColor=transparent"
          frameBorder="0"
          width="100%"
          height="900"
          style={{ background: '#89e1cf', border: '0' }}
        />
      </section>
    </Layout>
  )
}

export default IndexPage;
