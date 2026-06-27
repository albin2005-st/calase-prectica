'use client'

import { useTheme } from '@/context/theme-context'
import styles from '@/app/page.module.css'

const lessons = [
  {
    title: 'Estado compartido',
    description:
      'El valor theme vive en un solo lugar y cualquier componente lo puede leer.',
  },
  {
    title: 'Sin prop drilling',
    description:
      'No hace falta pasar props desde page hasta cada tarjeta o botón.',
  },
  {
    title: 'Cambio global',
    description:
      'Al cambiar el tema, toda la interfaz reacciona al mismo contexto.',
  },
]

export default function ThemeDemo() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.badge}>React Context + Next.js</span>
          <h1>ThemeContext para explicar estado global en clase</h1>
          <p>
            Este ejemplo muestra c&oacute;mo varios componentes consumen el mismo
            contexto sin depender de props intermedias.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton} onClick={toggleTheme}>
              Cambiar a tema {theme === 'light' ? 'oscuro' : 'claro'}
            </button>
            <div className={styles.statusCard}>
              <span className={styles.statusLabel}>Tema activo</span>
              <strong>{theme === 'light' ? 'Claro' : 'Oscuro'}</strong>
            </div>
          </div>
        </section>

        <section className={styles.grid}>
          {lessons.map((lesson) => (
            <article key={lesson.title} className={styles.card}>
              <h2>{lesson.title}</h2>
              <p>{lesson.description}</p>
            </article>
          ))}
        </section>

        <section className={styles.footerNote}>
          <p>
            Idea para la clase: primero mu&eacute;strales el bot&oacute;n
            funcionando, luego abre el provider y finalmente el hook
            <code> useTheme()</code>.
          </p>
        </section>
      </main>
    </div>
  )
}
