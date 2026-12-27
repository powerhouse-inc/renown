import { mediaUrl, mediaVersion, packageRoutesBase } from '../services/media'
import { identiconDataUrl } from './identicon'

interface PicturedProfile {
  documentId: string
  /** attachment://v1:<sha256> of the uploaded avatar, if the profile has one. */
  avatar?: string | null
  /** External image, such as an ENS avatar or a legacy URL. */
  userImage?: string | null
  ethAddress?: string | null
}

/**
 * The picture renown.id shows for a profile, as one URL another app can load:
 * the uploaded avatar (from the switchboard, which serves it), else the
 * external image, else the generated identicon.
 */
export function profileAvatarUrl({
  documentId,
  avatar,
  userImage,
  ethAddress,
}: PicturedProfile): string {
  if (mediaVersion(avatar)) return mediaUrl(documentId, 'avatar', packageRoutesBase(), avatar)
  if (userImage && /^https?:\/\//i.test(userImage)) return userImage
  return identiconDataUrl(ethAddress || documentId)
}
