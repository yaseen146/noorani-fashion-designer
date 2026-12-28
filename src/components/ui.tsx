import { useId, type ReactNode, type ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
type Variant = { variant?: 'primary' | 'outline' | 'text' }
export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ComponentProps<'button'> & Variant) {
  return (
    <button
      type="button"
      className={'btn ' + variant + ' ' + className}
      {...props}
    />
  )
}
export function ButtonLink({
  variant = 'primary',
  className = '',
  ...props
}: ComponentProps<'a'> & Variant) {
  return <a className={'btn ' + variant + ' ' + className} {...props} />
}
export function RouteLink({
  variant = 'primary',
  ...props
}: ComponentProps<typeof Link> & Variant) {
  return <Link className={'btn ' + variant} {...props} />
}
export function Container({ children }: { children: ReactNode }) {
  return <div className="wrap">{children}</div>
}
export function Section({ children, ...props }: ComponentProps<'section'>) {
  return (
    <section className="section" {...props}>
      <Container>{children}</Container>
    </section>
  )
}
export function SectionHeading({ children, ...props }: ComponentProps<'h2'>) {
  return (
    <h2 className="display" {...props}>
      {children}
    </h2>
  )
}
export function Accordion({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <details>
      <summary>{title}</summary>
      {children}
    </details>
  )
}
export function CategoryFilter({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
  label: string
}) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((o) => (
        <Button
          key={o.id}
          variant={value === o.id ? 'primary' : 'outline'}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </Button>
      ))}
    </div>
  )
}
export function Feedback({
  state,
  children,
}: {
  state: 'loading' | 'empty' | 'error'
  children?: ReactNode
}) {
  const { t } = useTranslation()
  return (
    <p role={state === 'error' ? 'alert' : 'status'}>{children ?? t(state)}</p>
  )
}
export function Card({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <article aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      {children}
    </article>
  )
}
