import type { Account } from './accountTypes'

const companies = [
  ['Northstar Digital', 'IT Services', 'Active'],
  ['BluePeak Systems', 'Software', 'Active'],
  ['Cedarstone Finance', 'Finance', 'Inactive'],
  ['Everwell Health', 'Healthcare', 'Active'],
  ['Brightpath Learning', 'Education', 'Active'],
  ['Ironwood Manufacturing', 'Manufacturing', 'Inactive'],
  ['Urban Basket Co.', 'Retail', 'Active'],
  ['Meridian Connect', 'Telecommunications', 'Active'],
  ['Summit Advisory', 'Consulting', 'Inactive'],
  ['CloudHarbor Labs', 'Software', 'Active'],
  ['Greenline Logistics', 'Other', 'Active'],
  ['Atlas Infotech', 'IT Services', 'Inactive'],
  ['Silver Fern Medical', 'Healthcare', 'Active'],
  ['Redwood Capital', 'Finance', 'Active'],
  ['Openway Academy', 'Education', 'Inactive'],
  ['Cobalt Components', 'Manufacturing', 'Active'],
  ['Market & Main', 'Retail', 'Inactive'],
  ['Pioneer Networks', 'Telecommunications', 'Active'],
  ['Clearview Partners', 'Consulting', 'Active'],
  ['Lighthouse Data', 'Software', 'Inactive'],
  ['TerraNova Energy', 'Other', 'Active'],
  ['Pixel & Pine', 'IT Services', 'Active'],
  ['Oakwell Insurance', 'Finance', 'Inactive'],
  ['Kindred Clinics', 'Healthcare', 'Active'],
  ['Fieldstone College', 'Education', 'Active'],
  ['ForgeWorks Group', 'Manufacturing', 'Active'],
  ['Everyday Goods', 'Retail', 'Inactive'],
  ['SignalBridge', 'Telecommunications', 'Active'],
  ['Westward Strategy', 'Consulting', 'Inactive'],
  ['NovaStack', 'Software', 'Active'],
  ['Harbor & Hill', 'Other', 'Inactive'],
  ['Keystone Support', 'IT Services', 'Active'],
  ['Juniper Credit', 'Finance', 'Active'],
  ['WellSpring Collective', 'Healthcare', 'Inactive'],
  ['NextChapter Institute', 'Education', 'Active'],
  ['Alloy & Assembly', 'Manufacturing', 'Inactive'],
  ['Cornerstone Market', 'Retail', 'Active'],
  ['Orbit Telecom', 'Telecommunications', 'Inactive'],
  ['Mosaic Consulting', 'Consulting', 'Active'],
  ['BrightCloud Works', 'Software', 'Active'],
  ['BlueRiver Freight', 'Other', 'Active'],
  ['Crownpoint Digital', 'IT Services', 'Inactive'],
] as const

const regions = ['London', 'Toronto', 'Singapore', 'Dublin', 'Austin', 'Pune']

export const mockAccounts: Account[] = companies.map(([name, industry, status], index) => {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  return {
    id: `account-${String(index + 1).padStart(3, '0')}`,
    name,
    email: `hello@${slug}.example`,
    phone: index % 2 === 0
      ? `+1 (202) 555-${String(1000 + index).slice(-4)}`
      : `+91 90000 ${String(10000 + index).slice(-5)}`,
    website: `www.${slug}.example`,
    industry,
    status,
    remark: `${regions[index % regions.length]} office · ${index % 3 === 0 ? 'Priority account' : 'Quarterly review'}`,
  }
})
