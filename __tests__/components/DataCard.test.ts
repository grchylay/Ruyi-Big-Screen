/**
 * Unit tests for DataCard component
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import DataCard from '@/components/common/DataCard.vue'

describe('DataCard', () => {
  it('renders the label correctly', () => {
    const wrapper = mount(DataCard, {
      props: {
        label: '测试指标',
        value: 12345,
      },
    })

    expect(wrapper.text()).toContain('测试指标')
  })

  it('renders the value with formatting', () => {
    const wrapper = mount(DataCard, {
      props: {
        label: '营收',
        value: 1234567,
        format: 'currency',
      },
    })

    // Should show currency-formatted value
    expect(wrapper.find('.data-card__number').exists()).toBe(true)
  })

  it('shows trend indicator when trend prop is provided', () => {
    const wrapper = mount(DataCard, {
      props: {
        label: '增长率',
        value: 0.15,
        trend: 0.15,
        format: 'percent',
      },
    })

    expect(wrapper.find('.data-card__trend').exists()).toBe(true)
  })

  it('does not show trend when trend prop is undefined', () => {
    const wrapper = mount(DataCard, {
      props: {
        label: '数量',
        value: 5000,
      },
    })

    expect(wrapper.find('.data-card__trend').exists()).toBe(false)
  })

  it('shows unit when provided', () => {
    const wrapper = mount(DataCard, {
      props: {
        label: '时间',
        value: 142,
        unit: 'ms',
      },
    })

    expect(wrapper.text()).toContain('ms')
  })
})
