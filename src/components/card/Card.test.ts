import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '.'

describe('Card', () => {
  it('composes all parts with data-slot markers', () => {
    const w = mount({
      components: { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle },
      template: `
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardDescription>Desc</CardDescription>
            <CardAction>Act</CardAction>
          </CardHeader>
          <CardContent>Body</CardContent>
          <CardFooter>Foot</CardFooter>
        </Card>`,
    })
    for (const slot of ['card', 'card-header', 'card-title', 'card-description', 'card-action', 'card-content', 'card-footer']) {
      expect(w.find(`[data-slot="${slot}"]`).exists(), slot).toBe(true)
    }
    expect(w.find('h3').text()).toBe('Title')
    expect(w.find('[data-slot="card"]').classes()).toContain('bg-card')
  })

  it('merges custom classes', () => {
    expect(mount(Card, { props: { class: 'py-2' } }).classes()).toContain('py-2')
  })

  it('is opaque by default', () => {
    const w = mount(Card)
    expect(w.attributes('data-glass')).toBeUndefined()
    expect(w.classes()).toContain('bg-card')
  })

  it('glass replaces the opaque surface and keeps consumer overrides last', () => {
    const w = mount(Card, { props: { glass: true } })
    expect(w.attributes('data-glass')).toBe('')
    for (const cls of ['bg-(color:--elf-glass-bg)', 'border-(color:--elf-glass-border)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(w.classes(), cls).toContain(cls)
    expect(w.classes()).not.toContain('bg-card')
    expect(w.classes()).not.toContain('shadow-sm')
    expect(mount(Card, { props: { glass: true, class: 'bg-red-500' } }).classes()).toContain('bg-red-500')
  })
})
