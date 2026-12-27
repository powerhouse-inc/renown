import { expect, test } from '@playwright/test'
import { fixtureStub, STUB_SWITCHBOARD_URL } from './support/stub-switchboard-client'

// POST /api/profile: other apps show people with its `name` and `avatarUrl`.

const BASE = {
  username: null,
  userImage: null,
  displayName: null,
  handle: null,
  avatar: null,
  createdAt: null,
  updatedAt: null,
}
const UPLOADED = '0xa1a1000000000000000000000000000000000001'
const EXTERNAL = '0xa1a1000000000000000000000000000000000002'
const BARE = '0xa1a1000000000000000000000000000000000003'

const PROFILES = [
  {
    ...BASE,
    documentId: 'doc-api-1',
    ethAddress: UPLOADED,
    displayName: 'Ada',
    handle: 'ada',
    userImage: 'https://img.example/old.png',
    avatar: `attachment://v1:${'ab'.repeat(32)}`,
  },
  {
    ...BASE,
    documentId: 'doc-api-2',
    ethAddress: EXTERNAL,
    username: 'bob.eth',
    userImage: 'https://img.example/bob.png',
  },
  {
    ...BASE,
    documentId: 'doc-api-3',
    ethAddress: BARE,
    username: '0xa1a1...0003',
    userImage: 'javascript:alert(1)',
  },
]

test.beforeAll(async () => {
  for (const profile of PROFILES) {
    await fixtureStub({
      match: 'renownUsers',
      variables: profile.ethAddress,
      response: { data: { renownUsers: [profile] } },
    })
  }
})

test('sends the name and the uploaded picture, and keeps the older fields', async ({ request }) => {
  const { profile } = await (
    await request.post('/api/profile', { data: { ethAddress: UPLOADED } })
  ).json()
  expect(profile).toMatchObject({
    documentId: 'doc-api-1',
    ethAddress: UPLOADED,
    username: null,
    userImage: 'https://img.example/old.png',
    displayName: 'Ada',
    handle: 'ada',
    name: 'Ada',
  })
  expect(profile.avatarUrl).toBe(
    `${STUB_SWITCHBOARD_URL}/api/@powerhousedao/renown-package/media/doc-api-1/avatar?v=abababababab`,
  )
  expect(profile).not.toHaveProperty('avatar')
})

test('sends the external picture without an upload', async ({ request }) => {
  const { profile } = await (
    await request.post('/api/profile', { data: { ethAddress: EXTERNAL } })
  ).json()
  expect(profile).toMatchObject({ name: 'bob.eth', avatarUrl: 'https://img.example/bob.png' })
})

test('sends the short address and a generated picture for a profile with neither', async ({
  request,
}) => {
  const { profile } = await (
    await request.post('/api/profile', { data: { ethAddress: BARE } })
  ).json()
  expect(profile.name).toBe('0xa1a1…0003')
  expect(profile.avatarUrl).toMatch(/^data:image\/svg\+xml,/)
})
