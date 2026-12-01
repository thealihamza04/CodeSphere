import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import AppRoutes from './AppRoutes.jsx'
import techStackTerms from './Data/TechStack.js'
import handleInsultsData from './Data/HandleInsults.json'
import uiElements from './Data/UIElements.js'
import chartTypes from './Data/ChartTypes.js'
import diagramTypes from './Data/DiagramTypes.js'
import storageDevices from './Data/StorageDevices.js'
import businessSoftware from './Data/BusinessSoftware.js'
import companyTypes from './Data/CompanyTypes.js'
import preconSoftware from './Data/PreconstructionSoftware.js'
import cloudPlatforms from './Data/CloudPlatforms.js'

const SITE = 'https://codes-sphere.vercel.app'

export function render(url = '/') {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>,
  )
}

// Page-specific structured data baked into the prerendered HTML, so answer engines
// and AI crawlers see it without running JavaScript.
export const pageJsonLd = {
  '/handle-insults': {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    name: 'Handle Insults & Bullies Like a Pro',
    url: `${SITE}/handle-insults`,
    mainEntity: handleInsultsData.Situations.map((situation) => ({
      '@type': 'Question',
      name: `How do I respond to ${situation.Title.toLowerCase()}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: [
          `Example: ${situation.Example.replace(/"/g, '')}`,
          ...situation.Scripts.map(
            (script) => `${script.Name}: "${script.Line}"${script.Note ? ` ${script.Note}` : ''}`,
          ),
        ].join(' '),
      },
    })),
  },
  '/tech-stack': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Tech Stack A–Z',
    url: `${SITE}/tech-stack`,
    description: `An A–Z index of ${techStackTerms.length} libraries, frameworks and developer tools.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: techStackTerms.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: techStackTerms.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.term,
      })),
    },
  },
  '/ui-elements': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UI Elements Gallery',
    url: `${SITE}/ui-elements`,
    description: `A visual gallery of ${uiElements.length} common UI elements, each with a preview and a one-line explanation.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: uiElements.length,
      itemListElement: uiElements.map((el, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: el.name,
        description: el.brief,
      })),
    },
  },
  '/charts': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Chart Types',
    url: `${SITE}/charts`,
    description: `A visual guide to ${chartTypes.length} chart and graph types and when to use each.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: chartTypes.length,
      itemListElement: chartTypes.map((chart, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: chart.name,
        description: `${chart.brief} Best for: ${chart.bestFor}.`,
      })),
    },
  },
  '/diagrams': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Diagram Types',
    url: `${SITE}/diagrams`,
    description: `A visual guide to ${diagramTypes.length} diagram types used to explain concepts, and when to use each.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: diagramTypes.length,
      itemListElement: diagramTypes.map((diagram, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: diagram.name,
        description: `${diagram.brief} Best for: ${diagram.bestFor}.`,
      })),
    },
  },
  '/storage': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Storage Devices',
    url: `${SITE}/storage`,
    description: `A visual guide to ${storageDevices.length} storage devices and services, and what each is best for.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: storageDevices.length,
      itemListElement: storageDevices.map((device, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: device.name,
        description: `${device.brief} Best for: ${device.bestFor}.`,
      })),
    },
  },
  '/business-software': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Business Software',
    url: `${SITE}/business-software`,
    description: `${businessSoftware.length} kinds of software companies run on, with common tools by company size.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: businessSoftware.length,
      itemListElement: businessSoftware.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        description: `${item.brief} Small companies: ${item.small.join(', ')}. Medium: ${item.medium.join(', ')}. Large: ${item.large.join(', ')}.`,
      })),
    },
  },
  '/company-types': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Types of Companies',
    url: `${SITE}/company-types`,
    description: `${companyTypes.length} types of companies, with examples and what working at each is like.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: companyTypes.length,
      itemListElement: companyTypes.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        description: `${item.brief} Examples: ${item.examples}.`,
      })),
    },
  },
  '/preconstruction-software': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Preconstruction Software',
    url: `${SITE}/preconstruction-software`,
    description: `Software used in construction preconstruction across ${preconSoftware.length} categories.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: preconSoftware.length,
      itemListElement: preconSoftware.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        description: `${item.brief} Tools: ${item.tools.join(', ')}.`,
      })),
    },
  },
  '/cloud-platforms': {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Cloud Platforms',
    url: `${SITE}/cloud-platforms`,
    description: `${cloudPlatforms.length} cloud platforms and what each is best for.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: cloudPlatforms.length,
      itemListElement: cloudPlatforms.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        description: `${item.brief} Best for: ${item.bestFor}.`,
      })),
    },
  },
  '/rag': {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    name: 'Retrieval-Augmented Generation (RAG) Architecture Guide',
    headline: 'Retrieval-Augmented Generation (RAG) Architecture Guide',
    url: `${SITE}/rag`,
    description: 'Comprehensive architectural guide to Retrieval-Augmented Generation (RAG): data ingestion, document chunking, vector embeddings, hybrid retrieval, cross-encoder reranking, and grounded LLM generation.',
    author: {
      '@type': 'Person',
      name: 'Ali Hamza',
      url: 'https://github.com/thealihamza04',
    },
    publisher: {
      '@type': 'Organization',
      name: 'CodeSphere',
      url: `${SITE}/`,
    },
    inLanguage: 'en-US',
    keywords: [
      'Retrieval-Augmented Generation',
      'RAG Architecture',
      'Vector Database',
      'Embeddings',
      'Semantic Search',
      'Cross-Encoder Reranking',
      'Hybrid Retrieval',
      'BM25',
      'Grounded LLM Generation',
    ],
  },
}
