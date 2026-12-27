import { NextApiRequest, NextApiResponse } from 'next/types'
import { allowCors } from '../../utils/allow-cors'
import { GraphQLClient } from 'graphql-request'
import { DEFAULT_DRIVE_ID } from '../../utils/constants'
import { profileDisplayName } from '../../lib/profile-identity'
import { profileAvatarUrl } from '../../utils/profile-avatar-url'

const SWITCHBOARD_ENDPOINT =
  process.env.NEXT_PUBLIC_SWITCHBOARD_ENDPOINT || 'https://switchboard.renown.vetra.io/graphql'

const GET_PROFILE_QUERY = `
    query ($input: RenownUsersInput!) {
        renownUsers(input: $input) {
            createdAt
            documentId
            ethAddress
            updatedAt
            userImage
            username
            displayName
            handle
            avatar
        }
    }
`

interface RenownUsersInput {
  driveId?: string
  phids?: string[]
  ethAddresses?: string[]
  usernames?: string[]
}

interface Profile {
  createdAt: string
  documentId: string
  ethAddress: string
  updatedAt: string
  userImage?: string | null
  username?: string | null
  displayName?: string | null
  handle?: string | null
  avatar?: string | null
}

/** The profile with `name` and `avatarUrl`: what renown.id shows, ready to use and never empty. */
function present({ avatar, ...profile }: Profile) {
  return {
    ...profile,
    name: profileDisplayName({
      displayName: profile.displayName ?? null,
      handle: profile.handle ?? null,
      username: profile.username ?? null,
      ethAddress: profile.ethAddress,
      documentId: profile.documentId,
    }),
    avatarUrl: profileAvatarUrl({ ...profile, avatar }),
  }
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const body = req.body

    if (!body.id && !body.ethAddress && !body.username) {
      res.status(400).json({ error: 'Either id, ethAddress, or username is required' })
      return
    }

    // Use user-specific drive when querying by ethAddress
    let driveId = body.driveId
    if (!driveId && body.ethAddress) {
      driveId = `renown-${body.ethAddress.toLowerCase()}`
    } else if (!driveId) {
      driveId = DEFAULT_DRIVE_ID
    }

    const input: RenownUsersInput = {
      driveId,
      ...(body.id && { phids: [body.id] }),
      ...(body.ethAddress && { ethAddresses: [body.ethAddress.toLowerCase()] }),
      ...(body.username && { usernames: [body.username] }),
    }

    try {
      const client = new GraphQLClient(SWITCHBOARD_ENDPOINT)
      const data = await client.request<{ renownUsers: Profile[] }>(GET_PROFILE_QUERY, { input })

      // Return first result or null
      const profile = data.renownUsers.length > 0 ? present(data.renownUsers[0]) : null
      res.status(200).json({ profile })
    } catch (e) {
      console.error('Failed to fetch profile:', e)
      res.status(500).json({ error: 'Failed to fetch profile' })
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' })
  }
}

export default allowCors(handler)
