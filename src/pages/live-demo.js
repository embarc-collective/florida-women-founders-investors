import React, { useMemo, useState } from 'react';
import { css } from '@emotion/core';
import Layout from '../components/layout';
import SEO from '../components/seo';

const controls = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1rem 0 1.5rem 0;
`

const input = css`
  flex: 1 1 280px;
  min-height: 44px;
  border: 1px solid #c7d3cf;
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
  font-size: 1rem;
`

const select = css`
  min-height: 44px;
  border: 1px solid #c7d3cf;
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
  background: #fff;
  font-size: 1rem;
`

const statRow = css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.75rem;
  margin: 1rem 0 1.25rem 0;
`

const stat = css`
  border-radius: 10px;
  border: 1px solid #d8e7e2;
  background: #f8fdfb;
  padding: 0.8rem 0.9rem;
`

const cards = css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.9rem;
`

const card = css`
  border-radius: 12px;
  border: 1px solid #d9e7e3;
  background: #fff;
  padding: 1rem;
`

const seed = [
  { name: 'Avery Collins', role: 'Founder', city: 'Miami', sector: 'HealthTech', stage: 'Seed' },
  { name: 'Maya Rivera', role: 'Investor', city: 'Tampa', sector: 'FinTech', stage: 'Series A' },
  { name: 'Jordan Lee', role: 'Founder', city: 'Orlando', sector: 'ClimateTech', stage: 'Pre-Seed' },
  { name: 'Nina Patel', role: 'Investor', city: 'Jacksonville', sector: 'B2B SaaS', stage: 'Seed' },
  { name: 'Camila Brooks', role: 'Founder', city: 'Fort Lauderdale', sector: 'EdTech', stage: 'Series A' },
  { name: 'Elena Harris', role: 'Investor', city: 'Miami', sector: 'HealthTech', stage: 'Growth' },
];

const LiveDemoPage = () => {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return seed.filter(person => {
      const roleOk = role === 'All' || person.role === role;
      const queryOk = !q || `${person.name} ${person.city} ${person.sector} ${person.stage}`.toLowerCase().includes(q);
      return roleOk && queryOk;
    });
  }, [query, role]);

  const founderCount = filtered.filter(person => person.role === 'Founder').length;
  const investorCount = filtered.filter(person => person.role === 'Investor').length;
  const cities = new Set(filtered.map(person => person.city)).size;

  return (
    <Layout>
      <SEO title="Live Demo" />
      <h1>Live Demo: Dynamic Directory Preview</h1>
      <p>
        This demo page updates instantly as you search and filter. It is useful for presentations
        and stakeholder walkthroughs.
      </p>

      <section css={controls}>
        <input
          css={input}
          type="text"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search by name, city, sector, or stage"
          aria-label="Search directory"
        />
        <select css={select} value={role} onChange={event => setRole(event.target.value)} aria-label="Filter by role">
          <option value="All">All roles</option>
          <option value="Founder">Founders</option>
          <option value="Investor">Investors</option>
        </select>
      </section>

      <section css={statRow}>
        <div css={stat}><strong>Visible profiles:</strong> {filtered.length}</div>
        <div css={stat}><strong>Founders:</strong> {founderCount}</div>
        <div css={stat}><strong>Investors:</strong> {investorCount}</div>
        <div css={stat}><strong>Cities represented:</strong> {cities}</div>
      </section>

      <section css={cards}>
        {filtered.map(person => (
          <article css={card} key={person.name}>
            <h3 style={{ marginBottom: '0.45rem' }}>{person.name}</h3>
            <p style={{ marginBottom: '0.3rem' }}><strong>{person.role}</strong> in {person.city}</p>
            <p style={{ marginBottom: '0.3rem' }}>{person.sector}</p>
            <p style={{ marginBottom: 0 }}>Stage: {person.stage}</p>
          </article>
        ))}
      </section>
    </Layout>
  );
};

export default LiveDemoPage;
