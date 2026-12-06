import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Component } from 'vue'
import { Alert, AlertDescription, AlertTitle } from '../components/alert'
import { AlertDialogFooter, AlertDialogHeader } from '../components/alert-dialog'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/card'
import { DialogFooter, DialogHeader } from '../components/dialog'
import { FieldDescription, FieldError } from '../components/field'
import { SheetFooter, SheetHeader } from '../components/sheet'
import { Skeleton } from '../components/skeleton'
import { Spinner } from '../components/spinner'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '../components/table'

// [name, component, default tag, supports asChild]
const parts = [
  ['Card', Card, 'div', true],
  ['CardAction', CardAction, 'div', true],
  ['CardContent', CardContent, 'div', true],
  ['CardDescription', CardDescription, 'p', true],
  ['CardFooter', CardFooter, 'div', true],
  ['CardHeader', CardHeader, 'div', true],
  ['CardTitle', CardTitle, 'h3', true],
  ['Alert', Alert, 'div', false],
  ['AlertTitle', AlertTitle, 'div', true],
  ['AlertDescription', AlertDescription, 'div', true],
  ['Skeleton', Skeleton, 'div', false],
  ['Spinner', Spinner, 'span', false],
  ['FieldDescription', FieldDescription, 'p', true],
  ['FieldError', FieldError, 'div', true],
  ['DialogHeader', DialogHeader, 'div', true],
  ['DialogFooter', DialogFooter, 'div', false],
  ['SheetHeader', SheetHeader, 'div', true],
  ['SheetFooter', SheetFooter, 'div', true],
  ['AlertDialogHeader', AlertDialogHeader, 'div', true],
  ['AlertDialogFooter', AlertDialogFooter, 'div', true],
] as const

describe('polymorphic parts', () => {
  it.each(parts)('%s renders <%s> by default and accepts `as`', (_name, component, tag) => {
    const w = mount(component as Component, { slots: { default: 'x' } })
    expect(w.element.tagName).toBe(tag.toUpperCase())
    const other = 'section'
    expect(mount(component as Component, { props: { as: other }, slots: { default: 'x' } }).element.tagName).toBe(other.toUpperCase())
  })

  it.each(parts.filter(p => p[3]))('%s merges onto its child with `asChild`', (_name, component) => {
    const w = mount(component as Component, {
      props: { asChild: true },
      slots: { default: '<a href="/x" class="mine">link</a>' },
    })
    expect(w.element.tagName).toBe('A')
    expect(w.classes()).toContain('mine')
    expect(w.attributes('data-slot')).toBeTruthy()
  })

  it('lets CardTitle set the heading level', () => {
    expect(mount(CardTitle, { props: { as: 'h2' } }).element.tagName).toBe('H2')
  })

  it('keeps the table parts on their default elements and renders them with `as`', () => {
    const table = [
      [TableBody, 'tbody'],
      [TableFooter, 'tfoot'],
      [TableHeader, 'thead'],
      [TableRow, 'tr'],
      [TableHead, 'th'],
      [TableCell, 'td'],
      [TableCaption, 'caption'],
    ] as const
    for (const [component, tag] of table) {
      expect(mount(component as Component).element.tagName).toBe(tag.toUpperCase())
      expect(mount(component as Component, { props: { as: 'div' } }).element.tagName).toBe('DIV')
    }
    expect(mount(Table, { props: { caption: 'c' } }).find('table').exists()).toBe(true)
  })
})
