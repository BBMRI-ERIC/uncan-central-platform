import logoMaster from '@/assets/brand/logos/uncan-connect-logo-master.png'
import logoDarkBg from '@/assets/brand/logos/uncan-connect-logo-dark-bg.png'
import euLockup from '@/assets/brand/logos/uncan-connect-eu-lockup.png'
import euEmblem from '@/assets/brand/logos/funded-by-eu-emblem.png'

/** UNCAN-Connect logos and the EU emblem. Never recolour, resize relative to each other or redraw. */
export const logos = {
  /** Purple wordmark, transparent; on white and light-purple grounds. */
  master: logoMaster,
  /** Yellow wordmark, transparent; on dark-purple and other dark grounds. */
  darkBg: logoDarkBg,
  /** Project logo beside the EU emblem, white ground; page header on light grounds. */
  euLockup,
  /** "Funded by the European Union" emblem, white ground; always next to the project logo. */
  euEmblem,
} as const

/** Mandatory EU visibility texts; reproduce verbatim on every output. */
export const euFundingStatement =
  "This project has received funding from the European Union's Horizon Europe research and innovation programme under Grant Agreement No. 101215206."

export const euDisclaimer =
  '"Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or European Health and Digital Executive Agency (HADEA). Neither the European Union nor the granting authority can be held responsible for them."'
