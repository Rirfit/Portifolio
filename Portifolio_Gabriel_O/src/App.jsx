// App.jsx (React + Vite + JavaScript)
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const content = {
  pt: {
    description:
      'Focado em backend, arquitetura de sistemas e performance. Interesse forte em hardware, otimização e experiências digitais eficientes.',
    projects: 'Projetos',
    contact: 'Contato',
    skills: 'Skills',
    projectsTitle: 'Projetos',
    duration: 'Duração',
    tools: 'Ferramentas',
    open: 'Abrir projeto'
  },
  en: {
    description:
      'Focused on backend development, system architecture and performance. Strong interest in hardware, optimization and clean digital experiences.',
    projects: 'Projects',
    contact: 'Contact',
    skills: 'Skills',
    projectsTitle: 'Projects',
    duration: 'Duration',
    tools: 'Tools',
    open: 'Open project'
  }
}

const skills = ['Kotlin', 'Spring Boot', 'MongoDB', 'React', 'JavaScript', 'Hardware', 'Performance']

const projects = [
  {
    title: 'Condominium App',
    pt: 'Sistema para moradores e porteiros com backend robusto.',
    en: 'System for residents and gatekeepers with robust backend.',
    duration: '3 meses',
    tools: ['Kotlin', 'Spring Boot', 'MongoDB'],
    link: '#'
  },
  {
    title: 'Hardware Optimization',
    pt: 'Estudos e práticas de otimização de PCs.',
    en: 'PC optimization studies and practices.',
    duration: 'Contínuo',
    tools: ['BIOS', 'Benchmark', 'Tuning'],
    link: '#'
  },
  {
    title: 'Automation Tools',
    pt: 'Ferramentas para produtividade e automação.',
    en: 'Tools for productivity and automation.',
    duration: '1 mês',
    tools: ['JavaScript', 'Node'],
    link: '#'
  }
]

export default function App() {
  const [lang, setLang] = useState('pt')
  const [selected, setSelected] = useState(null)
  const t = content[lang]

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={styles.header}
        >
          <div style={styles.langToggle}>
            <button onClick={() => setLang('pt')} style={styles.button}>PT</button>
            <button onClick={() => setLang('en')} style={styles.buttonOutline}>EN</button>
          </div>

          <div style={styles.hero}>
            <h1 style={styles.title}>
              Gabriel <span style={{ color: '#888' }}>de Oliveira</span>
            </h1>

            <p style={styles.text}>{t.description}</p>

            <div>
              <button style={styles.button}>{t.projects}</button>
              <button style={styles.buttonOutline}>{t.contact}</button>
            </div>
          </div>
        </motion.div>

        {/* SKILLS */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.skills}</h2>
          <div style={styles.flex}>
            {skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                style={styles.tag}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.projectsTitle}</h2>
          <div style={styles.grid}>
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                onClick={() => setSelected(p)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -8 }}
                style={{ ...styles.card, cursor: 'pointer' }}
              >
                <h3>{p.title}</h3>
                <p style={{ color: '#aaa' }}>{p[lang]}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            style={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              style={styles.modal}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{selected.title}</h2>
              <p style={{ color: '#aaa' }}>{selected[lang]}</p>

              <p><strong>{t.duration}:</strong> {selected.duration}</p>

              <div>
                <strong>{t.tools}:</strong>
                <div style={styles.flex}>
                  {selected.tools.map((tool) => (
                    <span key={tool} style={styles.tag}>{tool}</span>
                  ))}
                </div>
              </div>

              <button style={{ ...styles.button, marginTop: 20 }} onClick={() => window.open(selected.link)}>
                {t.open}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0a0a, #111)',
    color: 'white',
    fontFamily: 'sans-serif',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center'
  },
  container: {
    width: '100%',
    maxWidth: 1100,
    display: 'flex',
    flexDirection: 'column',
    gap: 60
  },
  header: { display: 'flex', flexDirection: 'column', gap: 30 },
  langToggle: { display: 'flex', gap: 10 },
  hero: { display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 600 },
  title: { fontSize: '3rem', lineHeight: 1.2 },
  text: { color: '#ccc', lineHeight: 1.6 },
  section: { display: 'flex', flexDirection: 'column', gap: 20 },
  sectionTitle: { fontSize: '1.5rem' },
  button: {
    padding: '10px 15px',
    marginRight: 10,
    background: '#222',
    border: 'none',
    borderRadius: 10,
    color: 'white',
    cursor: 'pointer'
  },
  buttonOutline: {
    padding: '10px 15px',
    background: 'transparent',
    border: '1px solid #444',
    borderRadius: 10,
    color: 'white',
    cursor: 'pointer'
  },
  flex: { display: 'flex', flexWrap: 'wrap', gap: 12 },
  tag: {
    padding: '6px 12px',
    background: '#111',
    border: '1px solid #333',
    borderRadius: 12
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 24
  },
  card: {
    background: '#111',
    padding: 20,
    borderRadius: 16,
    border: '1px solid #222'
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  modal: {
    background: '#111',
    border: '1px solid #222',
    borderRadius: 16,
    padding: 30,
    maxWidth: 500,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 15
  }
}
