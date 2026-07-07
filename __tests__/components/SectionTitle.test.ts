/**
 * Unit tests for SectionTitle component
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionTitle from '@/components/common/SectionTitle.vue'

describe('SectionTitle', () => {
  it('renders the title text', () => {
    const wrapper = mount(SectionTitle, {
      props: { title: '如意数据中枢' },
    })

    expect(wrapper.text()).toContain('如意数据中枢')
  })

  it('renders the section bar and dot elements', () => {
    const wrapper = mount(SectionTitle, {
      props: { title: '测试标题' },
    })

    expect(wrapper.find('.section-title__bar').exists()).toBe(true)
    expect(wrapper.find('.section-title__dot').exists()).toBe(true)
    expect(wrapper.find('.section-title__line').exists()).toBe(true)
  })
})
