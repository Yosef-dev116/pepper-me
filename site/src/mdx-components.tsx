import type { MDXComponents } from 'mdx/types'
import { Exchange } from '@/components/Exchange'
import { Pre } from '@/components/mdx-code'
import { Table } from '@/components/mdx-table'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: Pre,
    table: Table,
    Exchange,
    ...components,
  }
}
