'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

interface NewsItem {
  id: string
  title: string
  description: string
  source: string
  category: string
  publishedAt: string
  url: string
}

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['all', 'technology', 'business', 'science', 'health', 'entertainment', 'sports']

  const mockNews: NewsItem[] = [
    {
      id: '1',
      title: 'AI Breakthrough: New Language Model Achieves Human-Level Understanding',
      description: 'Researchers announce significant advancement in natural language processing capabilities, marking a new era in AI development.',
      source: 'Tech Times',
      category: 'technology',
      publishedAt: '2025-11-19T10:30:00Z',
      url: '#'
    },
    {
      id: '2',
      title: 'Global Markets Rally on Economic Recovery Signs',
      description: 'Stock markets worldwide see significant gains as economic indicators point to sustained growth and recovery.',
      source: 'Financial News',
      category: 'business',
      publishedAt: '2025-11-19T09:15:00Z',
      url: '#'
    },
    {
      id: '3',
      title: 'Scientists Discover Promising Cancer Treatment Method',
      description: 'New research reveals a breakthrough approach to targeting cancer cells with minimal side effects.',
      source: 'Medical Journal',
      category: 'health',
      publishedAt: '2025-11-19T08:45:00Z',
      url: '#'
    },
    {
      id: '4',
      title: 'Quantum Computing Reaches New Milestone',
      description: 'Scientists achieve quantum supremacy with a system capable of solving complex problems in seconds.',
      source: 'Science Daily',
      category: 'science',
      publishedAt: '2025-11-19T07:20:00Z',
      url: '#'
    },
    {
      id: '5',
      title: 'Championship Finals Draw Record-Breaking Audience',
      description: 'Historic sports event captivates millions of viewers worldwide with stunning performance.',
      source: 'Sports Network',
      category: 'sports',
      publishedAt: '2025-11-19T06:00:00Z',
      url: '#'
    },
    {
      id: '6',
      title: 'Blockbuster Film Breaks Box Office Records',
      description: 'Latest release from acclaimed director shatters opening weekend expectations globally.',
      source: 'Entertainment Weekly',
      category: 'entertainment',
      publishedAt: '2025-11-19T05:30:00Z',
      url: '#'
    },
    {
      id: '7',
      title: 'Revolutionary Electric Vehicle Launch Announced',
      description: 'Major automaker unveils next-generation EV with unprecedented range and charging capabilities.',
      source: 'Auto News',
      category: 'technology',
      publishedAt: '2025-11-18T22:00:00Z',
      url: '#'
    },
    {
      id: '8',
      title: 'International Climate Agreement Reached',
      description: 'World leaders commit to ambitious carbon reduction targets in landmark environmental accord.',
      source: 'Global Times',
      category: 'science',
      publishedAt: '2025-11-18T20:15:00Z',
      url: '#'
    }
  ]

  useEffect(() => {
    setTimeout(() => {
      setNews(mockNews)
      setLoading(false)
    }, 800)
  }, [])

  const filteredNews = news.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))

    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    return `${Math.floor(diffHours / 24)}d ago`
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>📰 NewsAgent</h1>
          <p className={styles.subtitle}>Your AI-powered news aggregator</p>
        </header>

        <div className={styles.controls}>
          <input
            type="text"
            placeholder="Search news..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className={styles.categories}>
            {categories.map(category => (
              <button
                key={category}
                className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading latest news...</p>
          </div>
        ) : (
          <div className={styles.newsGrid}>
            {filteredNews.length === 0 ? (
              <p className={styles.noResults}>No news articles found</p>
            ) : (
              filteredNews.map(item => (
                <article key={item.id} className={styles.newsCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.category}>{item.category}</span>
                    <span className={styles.time}>{formatDate(item.publishedAt)}</span>
                  </div>
                  <h2 className={styles.newsTitle}>{item.title}</h2>
                  <p className={styles.newsDescription}>{item.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.source}>{item.source}</span>
                    <button className={styles.readMore}>Read more →</button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  )
}
